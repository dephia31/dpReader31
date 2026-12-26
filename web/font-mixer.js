import { buildZip } from "./assets/zip-lite.js";
import { mountSdTransferPanel } from "./assets/sd-transfer.js?v=4";
import {
  FONT_STYLE_SLOTS,
  sanitizeFontFamilyName,
  buildFamilyFileName,
  guessSlotFromFilename,
  detectFontFormat,
  readSfntNameInfo,
  rewriteSfntNames,
  readSfntVerticalRatio,
  computeFirmwarePreviewMetrics,
} from "./assets/font-family-tools.js?v=2";

const url = new URL(window.location.href);
const english = url.searchParams.get("lang") === "en";

function initLanguage() {
  for (const language of ["vi", "en"]) {
    const link = document.getElementById(`language-${language}`);
    if (!link) continue;
    const dest = new URL(url);
    if (language === "en") dest.searchParams.set("lang", "en");
    else dest.searchParams.delete("lang");
    link.href = dest.href;
    if (english === (language === "en")) link.setAttribute("aria-current", "page");
  }
  if (!english) return;
  document.documentElement.lang = "en";
  const enTitle = "E-Ink Font Family Mixer (Regular, Bold, Italic, Bold Italic) | dpReader";
  const enDesc = "Combine 1–4 .ttf/.otf fonts into one dpReader Font Family for Metalio Plus with automatic filename & internal font metadata rewriting and live E-Ink preview.";
  const enUrl = "https://dpreader.pages.dev/font-mixer?lang=en";
  document.title = enTitle;
  const setMeta = (selector, attr, val) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, val);
  };
  setMeta('link[rel="canonical"]', "href", enUrl);
  setMeta('meta[name="description"]', "content", enDesc);
  setMeta('meta[property="og:url"]', "content", enUrl);
  setMeta('meta[property="og:locale"]', "content", "en_US");
  setMeta('meta[property="og:title"]', "content", enTitle);
  setMeta('meta[property="og:description"]', "content", enDesc);
  setMeta('meta[name="twitter:title"]', "content", enTitle);
  setMeta('meta[name="twitter:description"]', "content", enDesc);
  for (const id of ["nav-brand", "nav-home", "nav-epub-link", "nav-lockscreen-link", "nav-font-mixer", "nav-voices-link", "nav-cta"]) {
    const el = document.getElementById(id);
    if (el) {
      const dest = new URL(el.getAttribute("href"), window.location.href);
      dest.searchParams.set("lang", "en");
      el.href = dest.pathname + dest.search + dest.hash;
    }
  }
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.getAttribute("data-en");
  });
}

initLanguage();

const els = {
  dropZone: document.getElementById("font-drop-zone"),
  bulkInput: document.getElementById("font-bulk-input"),
  slotInput: document.getElementById("font-slot-input"),
  slotList: document.getElementById("slot-list"),
  familyName: document.getElementById("inp-family-name"),
  familyWarn: document.getElementById("family-warn"),
  chkRewrite: document.getElementById("chk-rewrite-internal"),
  chkSubfolder: document.getElementById("chk-subfolder"),
  sdMount: document.getElementById("sd-transfer-mount"),
  btnSendSd: document.getElementById("btn-send-fonts-sd"),
  btnZip: document.getElementById("btn-download-zip"),
  btnClear: document.getElementById("btn-clear-fonts"),
  einkPage: document.getElementById("eink-page"),
  einkVirtual: document.getElementById("eink-virtual"),
  einkBody: document.getElementById("eink-body"),
  paperStyle: document.getElementById("opt-paper-style"),
  fontSize: document.getElementById("rng-font-size"),
  fontSizeVal: document.getElementById("val-font-size"),
  lineHeight: document.getElementById("rng-line-height"),
  lineHeightVal: document.getElementById("val-line-height"),
};

/** @type {Record<number, {origName:string, ext:string, format:string, bytes:Uint8Array, internalName:string, faceObj:any}>} */
const slots = {};
let pendingSlotTarget = 0;
let familyEditedByUser = false;
let regularVerticalRatio = 1.28;

let sdCtrl = null;
function syncExportButtons() {
  const filledCount = Object.keys(slots).length;
  const conn = Boolean(sdCtrl?.session?.connected);
  if (els.btnZip) els.btnZip.disabled = filledCount === 0;
  if (els.btnClear) els.btnClear.disabled = filledCount === 0;
  if (els.btnSendSd) els.btnSendSd.hidden = !conn || filledCount === 0;
}

sdCtrl = mountSdTransferPanel(els.sdMount, {
  english,
  defaultKind: "fonts",
  showFontsQuick: true,
  showCompanionQuick: false,
  showAutoCopyAfterProcess: false,
  onStateChange: syncExportButtons,
});

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function getEffectiveFamilyInfo() {
  const info = sanitizeFontFamilyName(els.familyName?.value || "", "MyMixFont");
  if (els.familyWarn) {
    if (info.reservedCollision) {
      els.familyWarn.hidden = false;
      els.familyWarn.textContent = english
        ? `Reserved online font name — auto-renamed to "${info.safeName}" to avoid conflicts.`
        : `Trùng tên font online mặc định — tự động đổi sang "${info.safeName}" để tránh xung đột.`;
    } else {
      els.familyWarn.hidden = true;
    }
  }
  return info;
}

async function applyPreviewFontFace(style, bytes) {
  const familyToken = `dpMixSlot${style}`;
  const prev = slots[style]?.faceObj;
  if (prev && typeof document.fonts?.delete === "function") {
    document.fonts.delete(prev);
  }
  if (typeof FontFace === "function" && typeof document.fonts?.add === "function") {
    try {
      const face = new FontFace(familyToken, bytes);
      await face.load();
      document.fonts.add(face);
      return face;
    } catch {
      return null;
    }
  }
  return null;
}

function refreshPreviewClasses() {
  if (!els.einkBody) return;
  els.einkBody.classList.toggle("has-slot-1", Boolean(slots[1]));
  els.einkBody.classList.toggle("has-slot-2", Boolean(slots[2]));
  els.einkBody.classList.toggle("has-slot-3", Boolean(slots[3]));
}

function buildFinalSlotBytes(style) {
  const entry = slots[style];
  if (!entry) return null;
  const info = getEffectiveFamilyInfo();
  const outName = buildFamilyFileName(info.safeName, style, entry.ext);
  const bytes = els.chkRewrite?.checked ? rewriteSfntNames(entry.bytes, info.safeName, style) : entry.bytes;
  return { outName, bytes, safeName: info.safeName };
}

function triggerDownload(bytes, name, mime = "application/octet-stream") {
  const blob = new Blob([bytes], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1000);
}

function renderSlots() {
  if (!els.slotList) return;
  const { safeName } = getEffectiveFamilyInfo();
  els.slotList.innerHTML = "";

  for (const meta of FONT_STYLE_SLOTS) {
    const entry = slots[meta.style];
    const card = document.createElement("div");
    card.className = "slot-card" + (entry ? " filled" : "");

    const infoCol = document.createElement("div");
    infoCol.className = "slot-info";

    const head = document.createElement("div");
    head.className = "slot-head";
    const title = document.createElement("strong");
    title.textContent = english ? meta.labelEn : meta.labelVi;
    const tag = document.createElement("span");
    tag.className = "slot-tag" + (meta.style === 0 ? "" : " opt");
    tag.textContent = meta.style === 0 ? (english ? "Required" : "Chính") : (english ? "Optional" : "Tùy chọn");
    head.append(title, tag);
    infoCol.appendChild(head);

    if (entry) {
      const fLine = document.createElement("div");
      fLine.className = "slot-file";
      const internalPart = entry.internalName ? ` (${entry.internalName})` : "";
      fLine.textContent = `${entry.origName}${internalPart} · ${formatBytes(entry.bytes.length)}`;
      const outLine = document.createElement("div");
      outLine.className = "slot-out";
      outLine.textContent = `→ ${buildFamilyFileName(safeName, meta.style, entry.ext)}`;
      infoCol.append(fLine, outLine);
    } else {
      const emptyLine = document.createElement("div");
      emptyLine.className = "slot-file";
      emptyLine.textContent = meta.style === 0
        ? (english ? "No font selected yet" : "Chưa chọn font")
        : (english ? "Empty (dpReader uses synthetic fallback)" : "Trống (máy tự giả lập từ Regular)");
      infoCol.appendChild(emptyLine);
    }

    const actCol = document.createElement("div");
    actCol.className = "slot-actions";

    const pickBtn = document.createElement("button");
    pickBtn.type = "button";
    pickBtn.className = "btn";
    pickBtn.textContent = entry ? (english ? "Replace" : "Đổi") : (english ? "Choose" : "Chọn font");
    pickBtn.addEventListener("click", () => {
      pendingSlotTarget = meta.style;
      els.slotInput.click();
    });
    actCol.appendChild(pickBtn);

    if (entry) {
      const dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "btn";
      dlBtn.textContent = "⬇";
      dlBtn.title = english ? "Download this renamed font" : "Tải riêng file font đã đổi tên";
      dlBtn.addEventListener("click", () => {
        const built = buildFinalSlotBytes(meta.style);
        if (built) triggerDownload(built.bytes, built.outName);
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger";
      delBtn.textContent = "✕";
      delBtn.title = english ? "Clear slot" : "Xóa";
      delBtn.addEventListener("click", () => {
        if (slots[meta.style]?.faceObj && typeof document.fonts?.delete === "function") {
          document.fonts.delete(slots[meta.style].faceObj);
        }
        delete slots[meta.style];
        if (meta.style === 0) {
          regularVerticalRatio = 1.28;
          applyFirmwareTypography();
        }
        refreshPreviewClasses();
        renderSlots();
        syncExportButtons();
      });
      actCol.append(dlBtn, delBtn);
    }

    card.append(infoCol, actCol);
    els.slotList.appendChild(card);
  }
  syncExportButtons();
}

async function assignFontFileToSlot(file, style) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const fmt = detectFontFormat(bytes, english);
  if (!fmt.ok) {
    sdCtrl?.setFeedback(fmt.error, "err");
    return false;
  }
  const nameInfo = readSfntNameInfo(bytes);
  const faceObj = await applyPreviewFontFace(style, bytes);
  slots[style] = {
    origName: file.name,
    ext: fmt.ext,
    format: fmt.format,
    bytes,
    internalName: nameInfo.family || "",
    faceObj,
  };

  if (style === 0) {
    regularVerticalRatio = readSfntVerticalRatio(bytes).ratio;
    applyFirmwareTypography();
  }
  if (!familyEditedByUser && (style === 0 || Object.keys(slots).length === 1)) {
    const inferred = sanitizeFontFamilyName(nameInfo.family || file.name, "MyMixFont");
    els.familyName.value = inferred.safeName;
  }
  refreshPreviewClasses();
  renderSlots();
  return true;
}

async function handleBulkFiles(fileList) {
  const arr = Array.from(fileList || []).filter((f) => /\.(ttf|otf)$/i.test(f.name));
  if (arr.length === 0) return;

  for (const file of arr) {
    let target = guessSlotFromFilename(file.name);
    if (slots[target]) {
      const free = FONT_STYLE_SLOTS.find((s) => !slots[s.style]);
      if (free) target = free.style;
    }
    await assignFontFileToSlot(file, target);
  }
}

els.dropZone.addEventListener("click", (e) => {
  if (e.target === els.bulkInput) return;
  els.bulkInput.click();
});
els.dropZone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    els.bulkInput.click();
  }
});
els.dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  els.dropZone.classList.add("dragover");
});
els.dropZone.addEventListener("dragleave", () => els.dropZone.classList.remove("dragover"));
els.dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  els.dropZone.classList.remove("dragover");
  if (e.dataTransfer?.files?.length) handleBulkFiles(e.dataTransfer.files);
});
els.bulkInput.addEventListener("change", () => {
  if (els.bulkInput.files?.length) handleBulkFiles(els.bulkInput.files);
  els.bulkInput.value = "";
});
els.slotInput.addEventListener("change", async () => {
  if (els.slotInput.files?.length) {
    await assignFontFileToSlot(els.slotInput.files[0], pendingSlotTarget);
  }
  els.slotInput.value = "";
});

els.familyName.addEventListener("input", () => {
  familyEditedByUser = true;
  renderSlots();
});

function updateVirtualScreenScale() {
  if (!els.einkPage || !els.einkVirtual) return;
  const w = els.einkPage.clientWidth || 304;
  els.einkVirtual.style.transform = `scale(${(w / 684).toFixed(5)})`;
}

function applyFirmwareTypography() {
  const m = computeFirmwarePreviewMetrics(
    els.fontSize?.value || 54,
    els.lineHeight?.value ?? -20,
    regularVerticalRatio,
  );
  if (els.einkBody) {
    els.einkBody.style.fontSize = `${m.cssFontSizePx.toFixed(2)}px`;
    els.einkBody.style.lineHeight = `${m.linePitchPx.toFixed(2)}px`;
  }
  if (els.fontSizeVal) els.fontSizeVal.textContent = `${m.bookPx} px`;
  if (els.lineHeightVal) {
    els.lineHeightVal.textContent = `${m.lineAdjustPercent > 0 ? "+" : ""}${m.lineAdjustPercent}%`;
  }
  document.querySelectorAll("[data-fw-px]").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.fwPx) === m.bookPx);
  });
}

if (typeof ResizeObserver === "function" && els.einkPage) {
  new ResizeObserver(updateVirtualScreenScale).observe(els.einkPage);
}
if (typeof window?.addEventListener === "function") {
  window.addEventListener("resize", updateVirtualScreenScale);
}

els.paperStyle.addEventListener("change", () => {
  (els.einkVirtual || els.einkPage).classList.toggle("grid-paper", els.paperStyle.value === "grid");
});
els.fontSize.addEventListener("input", applyFirmwareTypography);
els.lineHeight.addEventListener("input", applyFirmwareTypography);
document.querySelectorAll("[data-fw-px]").forEach((btn) => {
  btn.addEventListener("click", () => {
    els.fontSize.value = btn.dataset.fwPx;
    applyFirmwareTypography();
  });
});

els.btnClear.addEventListener("click", () => {
  for (const k of Object.keys(slots)) {
    if (slots[k]?.faceObj && typeof document.fonts?.delete === "function") {
      document.fonts.delete(slots[k].faceObj);
    }
    delete slots[k];
  }
  familyEditedByUser = false;
  regularVerticalRatio = 1.28;
  els.familyName.value = "MyMixFont";
  applyFirmwareTypography();
  refreshPreviewClasses();
  renderSlots();
});

els.btnZip.addEventListener("click", async () => {
  const entries = [];
  let safeName = "MyMixFont";
  for (const meta of FONT_STYLE_SLOTS) {
    const built = buildFinalSlotBytes(meta.style);
    if (!built) continue;
    safeName = built.safeName;
    const prefix = els.chkSubfolder.checked ? `${safeName}/` : "";
    entries.push({ name: `${prefix}${built.outName}`, data: built.bytes, store: false });
  }
  if (entries.length === 0) return;

  const guide = `dpReader Font Family: ${safeName}\n` +
    `Copy this folder/files into /sdcard/fonts/ on your Metalio Plus microSD card.\n` +
    `Files:\n` +
    entries.map((e) => `- ${e.name}`).join("\n") + "\n";
  entries.push({ name: `${els.chkSubfolder.checked ? `${safeName}/` : ""}HUONG_DAN_CAI_FONT.txt`, data: guide });

  const zipBytes = await buildZip(entries);
  triggerDownload(zipBytes, `${safeName}-dpReader-FontFamily.zip`, "application/zip");
});

els.btnSendSd?.addEventListener("click", async () => {
  if (!sdCtrl?.session?.connected) return;
  const batch = [];
  let safeName = "MyMixFont";
  for (const meta of FONT_STYLE_SLOTS) {
    const built = buildFinalSlotBytes(meta.style);
    if (!built) continue;
    safeName = built.safeName;
    batch.push({ name: built.outName, bytes: built.bytes });
  }
  if (batch.length === 0) return;

  try {
    if (els.chkSubfolder.checked && !sdCtrl.hasCustomNavigated()) {
      await sdCtrl.setRecommendedKind("fonts", safeName);
    }
    const res = await sdCtrl.session.writeFilesBatch(batch, { overwrite: sdCtrl.isOverwriteEnabled() });
    if (res.failed.length > 0) {
      sdCtrl.setFeedback(
        english ? `Copied ${res.written.length}, failed ${res.failed.length}` : `Đã chép ${res.written.length} file, lỗi ${res.failed.length}`,
        "err",
      );
    } else {
      sdCtrl.setFeedback(
        english
          ? `✓ Copied ${res.written.length} font file(s) to ${sdCtrl.session.currentPath}`
          : `✓ Đã chép ${res.written.length} tệp font vào ${sdCtrl.session.currentPath}`,
        "ok",
      );
    }
    await sdCtrl.refreshDir();
  } catch (err) {
    sdCtrl.setFeedback(err?.message || String(err), "err");
  }
});

renderSlots();
updateVirtualScreenScale();
applyFirmwareTypography();
