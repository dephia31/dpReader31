import { buildZip } from "./assets/zip-lite.js";
import { processRgbaForEink } from "./assets/eink-image.js";
import { convertBookToEpub, extractBookMetadata, parseTitleAuthorFromFilename } from "./assets/epub-engine.js?v=4";
import { mountSdTransferPanel } from "./assets/sd-transfer.js?v=4";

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
  const enTitle = "E-Ink EPUB Optimizer & TXT/DOCX/CBZ to EPUB Converter for Metalio Plus | dpReader";
  const enDesc = "Optimize EPUBs for Metalio Plus and convert TXT, MD, HTML, DOCX, and CBZ manga to E-Ink EPUB locally in your browser: strip bloated fonts/CSS, normalize Vietnamese NFC, and compress 684×1216 Baseline JPEGs.";
  const enUrl = "https://dpreader.pages.dev/epub-tools?lang=en";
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
  for (const id of ["nav-brand", "nav-home", "nav-epub-self", "nav-lockscreen-link", "nav-font-mixer", "nav-voices-link", "nav-cta"]) {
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
  const tIn = document.getElementById("opt-title");
  const aIn = document.getElementById("opt-author");
  if (tIn) tIn.placeholder = "Leave blank = keep original / filename";
  if (aIn) aIn.placeholder = "Leave blank = keep original / dpReader";
}

initLanguage();

const PRESETS = {
  metalio: {
    res: "684x1216", dither: "gray16", quality: 82,
    stripFonts: true, cleanCss: true, inlineStyles: true, nfc: true,
    baselineJpeg: true, rotateWide: false, autoContrast: false, autoCover: true,
  },
  ultralight: {
    res: "684x1216", dither: "gray4-fs", quality: 78,
    stripFonts: true, cleanCss: true, inlineStyles: true, nfc: true,
    baselineJpeg: true, rotateWide: false, autoContrast: false, autoCover: true,
  },
  manga: {
    res: "684x1216", dither: "atkinson", quality: 84,
    stripFonts: true, cleanCss: true, inlineStyles: true, nfc: true,
    baselineJpeg: true, rotateWide: true, autoContrast: true, autoCover: true,
  },
  color: {
    res: "900x1600", dither: "keep-color", quality: 85,
    stripFonts: true, cleanCss: false, inlineStyles: false, nfc: true,
    baselineJpeg: true, rotateWide: false, autoContrast: false, autoCover: true,
  },
};

const els = {
  dropZone: document.getElementById("epub-drop-zone"),
  fileInput: document.getElementById("epub-file-input"),
  res: document.getElementById("opt-resolution"),
  dither: document.getElementById("opt-dither"),
  quality: document.getElementById("opt-quality"),
  qualityVal: document.getElementById("opt-quality-val"),
  title: document.getElementById("opt-title"),
  author: document.getElementById("opt-author"),
  coverFile: document.getElementById("opt-cover-file"),
  stripFonts: document.getElementById("opt-strip-fonts"),
  cleanCss: document.getElementById("opt-clean-css"),
  inlineStyles: document.getElementById("opt-inline-styles"),
  nfc: document.getElementById("opt-nfc"),
  baselineJpeg: document.getElementById("opt-baseline-jpeg"),
  rotateWide: document.getElementById("opt-rotate-wide"),
  autoContrast: document.getElementById("opt-autocontrast"),
  autoCover: document.getElementById("opt-auto-cover"),
  btnProcess: document.getElementById("btn-process-all"),
  btnSendAllSd: document.getElementById("btn-send-all-sd"),
  btnZip: document.getElementById("btn-download-zip"),
  btnClear: document.getElementById("btn-clear-queue"),
  sdMount: document.getElementById("sd-transfer-mount"),
  queueBody: document.getElementById("epub-queue-body"),
  progWrap: document.getElementById("epub-progress-wrap"),
  progLabel: document.getElementById("epub-progress-label"),
  progPct: document.getElementById("epub-progress-pct"),
  progBar: document.getElementById("epub-progress-bar"),
};

/** @type {Array<{id: number, file: File, status: string, title: string, author: string, metaEdited: boolean, outputBytes: Uint8Array|null, outName: string, stats: any, error: string, copiedPath?: string}>} */
let queue = [];
let nextId = 1;

function syncSingleBookMetaInputs() {
  if (queue.length === 1) {
    els.title.value = queue[0].title || "";
    els.author.value = queue[0].author || "";
  } else {
    els.title.value = "";
    els.author.value = "";
  }
}

els.title.addEventListener("input", () => {
  if (queue.length === 1) {
    queue[0].title = els.title.value;
    queue[0].metaEdited = true;
    const rowTitle = els.queueBody.querySelector(`[data-meta-title="${queue[0].id}"]`);
    if (rowTitle && rowTitle.value !== els.title.value) rowTitle.value = els.title.value;
  }
});
els.author.addEventListener("input", () => {
  if (queue.length === 1) {
    queue[0].author = els.author.value;
    queue[0].metaEdited = true;
    const rowAuthor = els.queueBody.querySelector(`[data-meta-author="${queue[0].id}"]`);
    if (rowAuthor && rowAuthor.value !== els.author.value) rowAuthor.value = els.author.value;
  }
});

let sdCtrl = null;
sdCtrl = mountSdTransferPanel(els.sdMount, {
  english,
  defaultKind: "books",
  showCompanionQuick: false,
  showAutoCopyAfterProcess: true,
  onStateChange: () => renderQueue(),
});

function formatBytes(n) {
  if (!Number.isFinite(n)) return "0 B";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function applyPreset(name) {
  const p = PRESETS[name];
  if (!p) return;
  document.querySelectorAll(".preset-card").forEach((b) => {
    b.classList.toggle("active", b.dataset.preset === name);
  });
  if ([...els.res.options].some((o) => o.value === p.res)) {
    els.res.value = p.res;
  } else {
    els.res.value = "800x1422";
  }
  els.dither.value = p.dither;
  els.quality.value = String(p.quality);
  els.qualityVal.textContent = `${p.quality}%`;
  els.stripFonts.checked = p.stripFonts;
  els.cleanCss.checked = p.cleanCss;
  els.inlineStyles.checked = p.inlineStyles;
  els.nfc.checked = p.nfc;
  els.baselineJpeg.checked = p.baselineJpeg;
  els.rotateWide.checked = p.rotateWide;
  els.autoContrast.checked = p.autoContrast;
  els.autoCover.checked = p.autoCover;
}

document.querySelectorAll(".preset-card").forEach((btn) => {
  btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
});

els.quality.addEventListener("input", () => {
  els.qualityVal.textContent = `${els.quality.value}%`;
});

function addFiles(fileList) {
  const validExt = /\.(epub|txt|md|markdown|html?|docx|cbz)$/i;
  const added = [];
  for (const file of fileList) {
    if (!validExt.test(file.name)) continue;
    const base = file.name.replace(/\.[^.]+$/, "");
    const guessed = parseTitleAuthorFromFilename(file.name);
    const item = {
      id: nextId++,
      file,
      status: "queued",
      title: guessed.title,
      author: guessed.author,
      metaEdited: false,
      outputBytes: null,
      outName: `${base}_eink.epub`,
      stats: null,
      error: "",
    };
    queue.push(item);
    added.push(item);
  }
  syncSingleBookMetaInputs();
  renderQueue();

  for (const item of added) {
    item.file.arrayBuffer().then(async (buf) => {
      const meta = await extractBookMetadata(item.file.name, new Uint8Array(buf));
      if (!queue.includes(item) || item.metaEdited) return;
      item.title = meta.title || item.title;
      item.author = meta.author || item.author;
      syncSingleBookMetaInputs();
      renderQueue();
    }).catch(() => {});
  }
}

els.dropZone.addEventListener("click", (e) => {
  if (e.target === els.fileInput) return;
  els.fileInput.click();
});
els.dropZone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    els.fileInput.click();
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
  if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
});
els.fileInput.addEventListener("change", () => {
  if (els.fileInput.files?.length) addFiles(els.fileInput.files);
  els.fileInput.value = "";
});

function triggerDownload(bytes, fileName, mime = "application/epub+zip") {
  const blob = new Blob([bytes], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1000);
}

function renderQueue() {
  els.btnProcess.disabled = queue.length === 0;
  els.btnClear.disabled = queue.length === 0;
  const doneItems = queue.filter((q) => q.status === "done" && q.outputBytes);
  els.btnZip.hidden = doneItems.length < 2;
  if (els.btnSendAllSd) {
    els.btnSendAllSd.hidden = !Boolean(sdCtrl?.session?.connected) || doneItems.length === 0;
  }

  if (queue.length === 0) {
    els.queueBody.innerHTML = `<tr><td colspan="5" style="color:var(--text-muted);text-align:center;padding:22px">${
      english ? "No files queued yet. Drop or select books above." : "Chưa có tệp nào. Hãy kéo thả hoặc chọn sách ở Bước 1."
    }</td></tr>`;
    return;
  }

  els.queueBody.innerHTML = "";
  for (const item of queue) {
    const tr = document.createElement("tr");
    const tdName = document.createElement("td");
    const nameTitle = document.createElement("strong");
    nameTitle.textContent = item.file.name;
    tdName.appendChild(nameTitle);

    const metaRow = document.createElement("div");
    metaRow.className = "q-meta-row";
    const inpTitle = document.createElement("input");
    inpTitle.type = "text";
    inpTitle.className = "q-meta-input";
    inpTitle.dataset.metaTitle = String(item.id);
    inpTitle.value = item.title || "";
    inpTitle.placeholder = english ? "Book title" : "Tên sách";
    inpTitle.addEventListener("input", () => {
      item.title = inpTitle.value;
      item.metaEdited = true;
      if (queue.length === 1) els.title.value = inpTitle.value;
    });
    const inpAuthor = document.createElement("input");
    inpAuthor.type = "text";
    inpAuthor.className = "q-meta-input";
    inpAuthor.dataset.metaAuthor = String(item.id);
    inpAuthor.value = item.author || "";
    inpAuthor.placeholder = english ? "Author" : "Tác giả";
    inpAuthor.addEventListener("input", () => {
      item.author = inpAuthor.value;
      item.metaEdited = true;
      if (queue.length === 1) els.author.value = inpAuthor.value;
    });
    metaRow.append(inpTitle, inpAuthor);
    tdName.appendChild(metaRow);

    const tdSize = document.createElement("td");
    if (item.outputBytes) {
      const saved = Math.round((1 - item.outputBytes.byteLength / Math.max(1, item.file.size)) * 100);
      const badge = saved >= 0 ? `(-${saved}%)` : `(+${Math.abs(saved)}%)`;
      tdSize.innerHTML = `${formatBytes(item.file.size)} → <strong>${formatBytes(item.outputBytes.byteLength)}</strong> <small style="color:var(--success-color)">${badge}</small>`;
    } else {
      tdSize.textContent = formatBytes(item.file.size);
    }

    const tdInfo = document.createElement("td");
    if (item.stats) {
      tdInfo.textContent = english
        ? `${item.stats.chaptersCount} ch · ${item.stats.imagesProcessed} img · ${item.stats.fontsRemoved} fonts removed`
        : `${item.stats.chaptersCount} chương · ${item.stats.imagesProcessed} ảnh · xóa ${item.stats.fontsRemoved} font`;
    } else if (item.error) {
      tdInfo.textContent = item.error;
    } else {
      tdInfo.textContent = "—";
    }

    const tdStatus = document.createElement("td");
    const pill = document.createElement("span");
    pill.className = "stat-pill " + (item.status === "done" ? "" : item.status === "error" ? "err" : "wait");
    pill.textContent =
      item.status === "done" ? (english ? "Done" : "Xong") :
      item.status === "processing" ? (english ? "Working..." : "Đang xử lý...") :
      item.status === "error" ? (english ? "Error" : "Lỗi") :
      (english ? "Queued" : "Chờ");
    tdStatus.appendChild(pill);

    const tdAction = document.createElement("td");
    const wrap = document.createElement("div");
    wrap.style.display = "flex";
    wrap.style.gap = "6px";
    wrap.style.flexWrap = "wrap";
    wrap.style.alignItems = "center";

    if (item.outputBytes) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn";
      btn.style.minHeight = "34px";
      btn.style.padding = "5px 11px";
      btn.textContent = english ? "⬇ Save .epub" : "⬇ Tải .epub";
      btn.addEventListener("click", () => triggerDownload(item.outputBytes, item.outName));
      wrap.appendChild(btn);

      if (Boolean(sdCtrl?.session?.connected)) {
        const sdBtn = document.createElement("button");
        sdBtn.type = "button";
        sdBtn.className = "btn btn-primary";
        sdBtn.style.minHeight = "34px";
        sdBtn.style.padding = "5px 11px";
        sdBtn.textContent = item.copiedPath
          ? (english ? "✓ Sent" : "✓ Đã chép")
          : (english ? "📤 Copy to SD" : "📤 Chép vào thẻ");
        sdBtn.addEventListener("click", async () => {
          try {
            const res = await sdCtrl.session.writeFile(item.outName, item.outputBytes, {
              overwrite: sdCtrl.isOverwriteEnabled(),
            });
            item.copiedPath = res.path;
            sdCtrl.setFeedback(
              english ? `✓ Copied ${res.finalName} to ${sdCtrl.session.currentPath}` : `✓ Đã chép ${res.finalName} vào ${sdCtrl.session.currentPath}`,
              "ok",
            );
            await sdCtrl.refreshDir();
            renderQueue();
          } catch (err) {
            sdCtrl.setFeedback(err?.message || String(err), "err");
          }
        });
        wrap.appendChild(sdBtn);
      }
    }

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-row-del";
    delBtn.textContent = "✕";
    delBtn.title = english ? "Remove from queue" : "Xóa khỏi hàng đợi";
    delBtn.setAttribute("aria-label", delBtn.title);
    delBtn.disabled = item.status === "processing";
    delBtn.addEventListener("click", () => {
      queue = queue.filter((q) => q.id !== item.id);
      syncSingleBookMetaInputs();
      renderQueue();
    });
    wrap.appendChild(delBtn);
    tdAction.appendChild(wrap);

    tr.append(tdName, tdSize, tdInfo, tdStatus, tdAction);
    els.queueBody.appendChild(tr);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function decodeImageBitmap(bytes, mime) {
  const blob = new Blob([bytes], { type: mime });
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob);
    } catch {
      // Fallback below
    }
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}

function canvasToBytes(canvas, mime, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) return reject(new Error("Canvas encoding failed"));
        resolve(new Uint8Array(await blob.arrayBuffer()));
      },
      mime,
      quality,
    );
  });
}

function getTargetDimensions() {
  const val = els.res.value;
  if (val === "orig") return null;
  const [w, h] = val.split("x").map(Number);
  return { maxW: w, maxH: h };
}

function makeImageProcessor() {
  const dims = getTargetDimensions();
  const mode = els.dither.value;
  const quality = Number(els.quality.value) / 100;
  const forceJpeg = els.baselineJpeg.checked;
  const rotateWide = els.rotateWide.checked;
  const autoContrast = els.autoContrast.checked;

  return async (bytes, mime) => {
    let bmp;
    try {
      bmp = await decodeImageBitmap(bytes, mime);
    } catch {
      return { bytes, mime, ext: mime === "image/png" ? "png" : "jpg", rotated: false };
    }

    const srcW = bmp.width;
    const srcH = bmp.height;
    const shouldRotate = rotateWide && srcW > srcH * 1.15;
    let targetW = shouldRotate ? srcH : srcW;
    let targetH = shouldRotate ? srcW : srcH;

    if (dims) {
      const scale = Math.min(1, dims.maxW / targetW, dims.maxH / targetH);
      targetW = Math.max(1, Math.round(targetW * scale));
      targetH = Math.max(1, Math.round(targetH * scale));
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetW, targetH);

    ctx.save();
    if (shouldRotate) {
      ctx.translate(targetW / 2, targetH / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(bmp, -targetH / 2, -targetW / 2, targetH, targetW);
    } else {
      ctx.drawImage(bmp, 0, 0, targetW, targetH);
    }
    ctx.restore();
    if (typeof bmp.close === "function") bmp.close();

    const imgData = ctx.getImageData(0, 0, targetW, targetH);
    const processed = processRgbaForEink(imgData.data, targetW, targetH, {
      mode,
      autoContrast,
    });
    imgData.data.set(processed);
    ctx.putImageData(imgData, 0, 0);

    const outMime = forceJpeg || mime !== "image/png" ? "image/jpeg" : "image/png";
    const outExt = outMime === "image/png" ? "png" : "jpg";
    const outBytes = await canvasToBytes(canvas, outMime, quality);
    return { bytes: outBytes, mime: outMime, ext: outExt, rotated: shouldRotate };
  };
}

async function generateMinimalCover(title, author) {
  const w = 684;
  const h = 1216;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, w - 84, h - 84);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, 56, w - 112, h - 112);

  ctx.fillStyle = "#111111";
  ctx.textAlign = "center";
  ctx.font = "700 44px Georgia, 'Times New Roman', serif";

  const words = String(title || "Untitled").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > w - 160 && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  const startY = Math.max(280, Math.round(h * 0.4 - (lines.length * 56) / 2));
  lines.slice(0, 8).forEach((ln, idx) => {
    ctx.fillText(ln, w / 2, startY + idx * 58);
  });

  ctx.beginPath();
  ctx.moveTo(w / 2 - 90, startY + Math.min(8, lines.length) * 58 + 30);
  ctx.lineTo(w / 2 + 90, startY + Math.min(8, lines.length) * 58 + 30);
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = "italic 26px Georgia, 'Times New Roman', serif";
  ctx.fillStyle = "#333333";
  ctx.fillText(author || "dpReader", w / 2, startY + Math.min(8, lines.length) * 58 + 86);

  ctx.font = "600 18px ui-monospace, monospace";
  ctx.fillStyle = "#555555";
  ctx.fillText("DPREADER E-INK EDITION", w / 2, h - 98);

  const bytes = await canvasToBytes(canvas, "image/jpeg", 0.85);
  return { bytes, mime: "image/jpeg" };
}

els.btnProcess.addEventListener("click", async () => {
  if (queue.length === 0) return;
  els.btnProcess.disabled = true;
  els.btnClear.disabled = true;
  els.progWrap.style.display = "block";

  let coverBytes = null;
  let coverMime = "image/jpeg";
  if (els.coverFile.files?.length) {
    const cf = els.coverFile.files[0];
    coverBytes = new Uint8Array(await cf.arrayBuffer());
    coverMime = cf.type === "image/png" ? "image/png" : "image/jpeg";
  }

  const imageProcessor = makeImageProcessor();
  const opts = {
    stripFonts: els.stripFonts.checked,
    stripFontFaces: els.cleanCss.checked,
    stripFontFamily: els.cleanCss.checked,
    stripFontSize: els.cleanCss.checked,
    stripColors: els.cleanCss.checked,
    stripInlineStyles: els.inlineStyles.checked,
    normalizeNfc: els.nfc.checked,
    generateCover: els.autoCover.checked,
    overrideTitle: queue.length === 1 ? els.title.value.trim() : "",
    overrideAuthor: queue.length === 1 ? els.author.value.trim() : "",
    language: english ? "en" : "vi",
    coverBytes,
    coverMime,
  };

  for (let i = 0; i < queue.length; i++) {
    const item = queue[i];
    item.status = "processing";
    item.error = "";
    renderQueue();
    const pct = Math.round((i / queue.length) * 100);
    els.progLabel.textContent = `${english ? "Processing" : "Đang xử lý"} ${item.file.name} (${i + 1}/${queue.length})`;
    els.progPct.textContent = `${pct}%`;
    els.progBar.style.width = `${pct}%`;

    try {
      const buf = new Uint8Array(await item.file.arrayBuffer());
      const itemOpts = {
        ...opts,
        overrideTitle: item.title.trim() || opts.overrideTitle,
        overrideAuthor: item.author.trim() || opts.overrideAuthor,
      };
      const res = await convertBookToEpub(item.file.name, buf, itemOpts, imageProcessor, generateMinimalCover);
      item.outputBytes = res.bytes;
      item.stats = res.stats;
      item.status = "done";
      if (sdCtrl.session.connected && sdCtrl.isAutoCopyEnabled()) {
        try {
          const wRes = await sdCtrl.session.writeFile(item.outName, item.outputBytes, {
            overwrite: sdCtrl.isOverwriteEnabled(),
          });
          item.copiedPath = wRes.path;
        } catch (err) {
          sdCtrl.setFeedback(err?.message || String(err), "err");
        }
      }
    } catch (err) {
      item.status = "error";
      item.error = err?.message || String(err);
    }
    renderQueue();
  }

  els.progLabel.textContent = english ? "Completed!" : "Hoàn tất!";
  els.progPct.textContent = "100%";
  els.progBar.style.width = "100%";
  els.btnProcess.disabled = false;
  els.btnClear.disabled = false;
  if (sdCtrl.session.connected && sdCtrl.isAutoCopyEnabled()) {
    const copiedCount = queue.filter((q) => q.copiedPath).length;
    if (copiedCount > 0) {
      sdCtrl.setFeedback(
        english
          ? `✓ Auto-copied ${copiedCount} EPUB(s) to ${sdCtrl.session.currentPath}`
          : `✓ Đã tự động chép ${copiedCount} sách vào ${sdCtrl.session.currentPath}`,
        "ok",
      );
      await sdCtrl.refreshDir();
    }
  }
});

els.btnSendAllSd?.addEventListener("click", async () => {
  const doneItems = queue.filter((q) => q.status === "done" && q.outputBytes);
  if (!sdCtrl.session.connected || doneItems.length === 0) return;
  const res = await sdCtrl.session.writeFilesBatch(
    doneItems.map((q) => ({ name: q.outName, bytes: q.outputBytes })),
    { overwrite: sdCtrl.isOverwriteEnabled() },
  );
  doneItems.forEach((q) => {
    const hit = res.written.find((w) => w.sourceName === q.outName || w.finalName === q.outName);
    if (hit) q.copiedPath = hit.path || sdCtrl.session.currentPath;
  });
  if (res.failed.length > 0) {
    sdCtrl.setFeedback(
      english
        ? `Copied ${res.written.length}, failed ${res.failed.length}: ${res.failed[0].error}`
        : `Đã chép ${res.written.length} tệp, lỗi ${res.failed.length}: ${res.failed[0].error}`,
      "err",
    );
  } else {
    sdCtrl.setFeedback(
      english
        ? `✓ Copied ${res.written.length} EPUB(s) to ${sdCtrl.session.currentPath}`
        : `✓ Đã chép ${res.written.length} sách vào ${sdCtrl.session.currentPath}`,
      "ok",
    );
  }
  await sdCtrl.refreshDir();
  renderQueue();
});

els.btnZip.addEventListener("click", async () => {
  const doneItems = queue.filter((q) => q.status === "done" && q.outputBytes);
  if (doneItems.length === 0) return;
  const zipBytes = await buildZip(
    doneItems.map((item) => ({ name: item.outName, data: item.outputBytes, store: true })),
  );
  triggerDownload(zipBytes, "dpReader-eink-books.zip", "application/zip");
});

els.btnClear.addEventListener("click", () => {
  queue = [];
  els.progWrap.style.display = "none";
  syncSingleBookMetaInputs();
  renderQueue();
});
