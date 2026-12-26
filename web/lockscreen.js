import { buildZip } from "./assets/zip-lite.js";
import { processRgbaForEink } from "./assets/eink-image.js";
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
  const enTitle = "Metalio Plus Lock Screen Image Cropper (684×1216) & E-Ink Dither Studio | dpReader";
  const enDesc = "Crop, preview, and optimize 684×1216 lock screens, transparent bookmark PNG frames, and 252×252 companion sprites for Metalio Plus with live E-Ink dithering right in your browser.";
  const enUrl = "https://dpreader.pages.dev/lockscreen?lang=en";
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
  for (const id of ["nav-brand", "nav-home", "nav-epub-link", "nav-lock-self", "nav-font-mixer", "nav-voices-link", "nav-cta"]) {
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
  const sig = document.getElementById("inp-signature");
  if (sig) sig.placeholder = "e.g. A book is a dream you hold in your hand...";
}

initLanguage();

const TARGETS = {
  wallpaper: { width: 684, height: 1216, square: false, forcePng: false, removeWhite: false, prefix: "dpReader_lock" },
  bookmark: { width: 684, height: 1216, square: false, forcePng: true, removeWhite: true, prefix: "dpReader_frame" },
  companion: { width: 252, height: 252, square: true, forcePng: true, removeWhite: false, prefix: "pose0" },
  avatar: { width: 128, height: 128, square: true, forcePng: false, removeWhite: false, prefix: "avatar" },
};

const els = {
  bezel: document.getElementById("metalio-bezel"),
  screenWrap: document.getElementById("screen-wrap"),
  canvas: document.getElementById("preview-canvas"),
  clockOverlay: document.getElementById("clock-overlay"),
  fileInput: document.getElementById("lock-file-input"),
  thumbStrip: document.getElementById("thumb-strip"),
  exportMeta: document.getElementById("export-meta"),
  btnPick: document.getElementById("btn-pick-images"),
  btnCover: document.getElementById("btn-fit-cover"),
  btnContain: document.getElementById("btn-fit-contain"),
  btnRotL: document.getElementById("btn-rot-left"),
  btnRotR: document.getElementById("btn-rot-right"),
  btnFlipX: document.getElementById("btn-flip-x"),
  btnCenter: document.getElementById("btn-center"),
  viewMode: document.getElementById("opt-view-mode"),
  padColor: document.getElementById("opt-pad-color"),
  zoom: document.getElementById("rng-zoom"),
  zoomVal: document.getElementById("val-zoom"),
  dither: document.getElementById("opt-dither"),
  brightness: document.getElementById("rng-brightness"),
  brightnessVal: document.getElementById("val-brightness"),
  contrast: document.getElementById("rng-contrast"),
  contrastVal: document.getElementById("val-contrast"),
  gamma: document.getElementById("rng-gamma"),
  gammaVal: document.getElementById("val-gamma"),
  sharpen: document.getElementById("rng-sharpen"),
  sharpenVal: document.getElementById("val-sharpen"),
  whiteWrap: document.getElementById("white-thresh-wrap"),
  whiteThresh: document.getElementById("rng-white-thresh"),
  whiteThreshVal: document.getElementById("val-white-thresh"),
  autoContrast: document.getElementById("chk-autocontrast"),
  invert: document.getElementById("chk-invert"),
  chkClock: document.getElementById("chk-clock-overlay"),
  format: document.getElementById("opt-format"),
  jpgQualityWrap: document.getElementById("jpg-quality-wrap"),
  jpgQuality: document.getElementById("rng-jpg-quality"),
  jpgQualityVal: document.getElementById("val-jpg-quality"),
  signature: document.getElementById("inp-signature"),
  companionPackWrap: document.getElementById("companion-pack-wrap"),
  companionPackInp: document.getElementById("inp-companion-pack"),
  sdMount: document.getElementById("sd-transfer-mount"),
  btnExportOne: document.getElementById("btn-export-one"),
  btnSendOneSd: document.getElementById("btn-send-one-sd"),
  btnSendAllSd: document.getElementById("btn-send-all-sd"),
  btnExportZip: document.getElementById("btn-export-zip"),
  btnApplyAll: document.getElementById("btn-apply-all"),
  btnReset: document.getElementById("btn-reset-tune"),
};

let currentTarget = "wallpaper";
/** @type {Array<{id:number, name:string, img:HTMLImageElement|HTMLCanvasElement, thumbUrl:string, panX:number, panY:number, zoom:number, rotate:number, flipX:boolean, fitMode:'cover'|'contain', tune:any}>} */
let items = [];
let activeIdx = 0;

let sdCtrl = null;
function syncSdButtons(sessionArg) {
  const conn = Boolean(sessionArg ? sessionArg.connected : sdCtrl?.session?.connected);
  if (els.btnSendOneSd) els.btnSendOneSd.hidden = !conn;
  if (els.btnSendAllSd) els.btnSendAllSd.hidden = !conn || items.length < 2;
}

sdCtrl = mountSdTransferPanel(els.sdMount, {
  english,
  defaultKind: "pictures",
  getDefaultTarget: () => (
    currentTarget === "companion"
      ? { kind: "companions", subFolder: els.companionPackInp?.value.trim() || "custom-pet" }
      : { kind: "pictures", subFolder: "" }
  ),
  showCompanionQuick: true,
  showAutoCopyAfterProcess: false,
  onStateChange: syncSdButtons,
});

async function syncCompanionFolderToSd() {
  if (currentTarget === "companion" && sdCtrl.session.connected && !sdCtrl.hasCustomNavigated()) {
    const sub = els.companionPackInp?.value.trim() || "custom-pet";
    await sdCtrl.setRecommendedKind("companions", sub);
  }
}

let companionInputTimer = null;
els.companionPackInp?.addEventListener("change", () => { void syncCompanionFolderToSd(); });
els.companionPackInp?.addEventListener("input", () => {
  clearTimeout(companionInputTimer);
  companionInputTimer = setTimeout(() => { void syncCompanionFolderToSd(); }, 350);
});

function defaultTune() {
  return {
    dither: "gray16",
    brightness: 0,
    contrast: 0,
    gamma: 100,
    sharpen: 15,
    whiteThresh: 238,
    autoContrast: false,
    invert: false,
    padColor: "#ffffff",
  };
}

function createDemoArtwork() {
  const c = document.createElement("canvas");
  c.width = 684;
  c.height = 1216;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 1216);
  grad.addColorStop(0, "#f2efe9");
  grad.addColorStop(0.6, "#d7d4cc");
  grad.addColorStop(1, "#33353b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 684, 1216);

  // Subtle geometric mountain/moon sample so preview looks rich immediately
  ctx.fillStyle = "#faf8f4";
  ctx.beginPath();
  ctx.arc(490, 290, 74, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#5b5e66";
  ctx.beginPath();
  ctx.moveTo(0, 820);
  ctx.lineTo(220, 640);
  ctx.lineTo(440, 780);
  ctx.lineTo(684, 610);
  ctx.lineTo(684, 1216);
  ctx.lineTo(0, 1216);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#222429";
  ctx.beginPath();
  ctx.moveTo(0, 930);
  ctx.lineTo(180, 810);
  ctx.lineTo(390, 920);
  ctx.lineTo(684, 770);
  ctx.lineTo(684, 1216);
  ctx.lineTo(0, 1216);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#18181b";
  ctx.textAlign = "center";
  ctx.font = "700 38px Georgia, serif";
  ctx.fillText("dpReader Metalio Plus", 342, 470);
  ctx.font = "22px sans-serif";
  ctx.fillStyle = "#3f4148";
  ctx.fillText(english ? "Drop or choose your photo below" : "Chọn hoặc kéo thả ảnh của bạn", 342, 514);
  return c;
}

function getTargetSpec() {
  return TARGETS[currentTarget] || TARGETS.wallpaper;
}

function computeBaseScale(item, targetW, targetH) {
  const rot90 = Math.abs(item.rotate % 180) === 90;
  const srcW = rot90 ? item.img.height : item.img.width;
  const srcH = rot90 ? item.img.width : item.img.height;
  return item.fitMode === "contain"
    ? Math.min(targetW / srcW, targetH / srcH)
    : Math.max(targetW / srcW, targetH / srcH);
}

function renderItemToCanvas(item, destCanvas, applyEink = true) {
  const spec = getTargetSpec();
  const W = spec.width;
  const H = spec.height;
  destCanvas.width = W;
  destCanvas.height = H;
  const ctx = destCanvas.getContext("2d", { willReadFrequently: true });

  if (spec.removeWhite) {
    ctx.clearRect(0, 0, W, H);
  } else {
    ctx.fillStyle = item.fitMode === "contain" ? item.tune.padColor : "#ffffff";
    ctx.fillRect(0, 0, W, H);
  }

  const scale = computeBaseScale(item, W, H) * (item.zoom / 100);
  ctx.save();
  ctx.translate(W / 2 + item.panX, H / 2 + item.panY);
  ctx.rotate((item.rotate * Math.PI) / 180);
  ctx.scale(item.flipX ? -scale : scale, scale);
  ctx.drawImage(item.img, -item.img.width / 2, -item.img.height / 2);
  ctx.restore();

  const sig = els.signature.value.trim();
  if (sig) {
    ctx.save();
    const padY = Math.round(H * 0.05);
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.fillRect(Math.round(W * 0.08), H - padY - Math.round(H * 0.055), Math.round(W * 0.84), Math.round(H * 0.05));
    ctx.fillStyle = "#111111";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `italic ${Math.max(12, Math.round(W * 0.036))}px Georgia, serif`;
    ctx.fillText(sig, W / 2, H - padY - Math.round(H * 0.03), Math.round(W * 0.78));
    ctx.restore();
  }

  if (!applyEink) return;

  const imgData = ctx.getImageData(0, 0, W, H);
  const mode = item.tune.dither === "gray16-bayer" ? "gray16" : item.tune.dither;
  const processed = processRgbaForEink(imgData.data, W, H, {
    mode,
    bayer16: item.tune.dither === "gray16-bayer",
    brightness: item.tune.brightness,
    contrast: item.tune.contrast,
    gamma: item.tune.gamma / 100,
    sharpen: item.tune.sharpen / 100,
    autoContrast: item.tune.autoContrast,
    invert: item.tune.invert,
    removeWhite: spec.removeWhite,
    whiteThreshold: item.tune.whiteThresh,
  });
  imgData.data.set(processed);
  ctx.putImageData(imgData, 0, 0);
}

let rafPending = false;
function schedulePreview() {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    drawPreview();
  });
}

function drawPreview() {
  const item = items[activeIdx];
  if (!item) return;
  const spec = getTargetSpec();
  const view = els.viewMode.value;

  if (view === "orig") {
    renderItemToCanvas(item, els.canvas, false);
  } else if (view === "eink") {
    renderItemToCanvas(item, els.canvas, true);
  } else {
    // 50/50 Split preview
    const origCanvas = document.createElement("canvas");
    renderItemToCanvas(item, origCanvas, false);
    renderItemToCanvas(item, els.canvas, true);
    const ctx = els.canvas.getContext("2d");
    const half = Math.floor(spec.width / 2);
    ctx.drawImage(origCanvas, 0, 0, half, spec.height, 0, 0, half, spec.height);
    ctx.fillStyle = "#ff3c50";
    ctx.fillRect(half - 1, 0, 2, spec.height);
  }

  els.exportMeta.textContent = english
    ? `Output: ${spec.width} × ${spec.height} px · ${els.format.value === "image/png" ? "PNG" : `JPEG ${els.jpgQuality.value}%`}`
    : `Kích thước xuất: ${spec.width} × ${spec.height} px · ${els.format.value === "image/png" ? "PNG" : `JPEG ${els.jpgQuality.value}%`}`;
}

function syncControlsFromActive() {
  const item = items[activeIdx];
  if (!item) return;
  const spec = getTargetSpec();
  els.bezel.classList.toggle("square-mode", spec.square);
  els.canvas.style.width = spec.square ? "252px" : "292px";
  els.clockOverlay.hidden = !els.chkClock.checked || spec.square;
  els.whiteWrap.hidden = !spec.removeWhite;

  if (spec.forcePng) {
    els.format.value = "image/png";
    els.format.disabled = true;
  } else {
    els.format.disabled = false;
  }
  els.jpgQualityWrap.hidden = els.format.value === "image/png";

  els.zoom.value = String(item.zoom);
  els.zoomVal.textContent = `${item.zoom}%`;
  els.dither.value = item.tune.dither;
  els.padColor.value = item.tune.padColor;
  els.brightness.value = String(item.tune.brightness);
  els.brightnessVal.textContent = String(item.tune.brightness);
  els.contrast.value = String(item.tune.contrast);
  els.contrastVal.textContent = String(item.tune.contrast);
  els.gamma.value = String(item.tune.gamma);
  els.gammaVal.textContent = (item.tune.gamma / 100).toFixed(2);
  els.sharpen.value = String(item.tune.sharpen);
  els.sharpenVal.textContent = `${item.tune.sharpen}%`;
  els.whiteThresh.value = String(item.tune.whiteThresh);
  els.whiteThreshVal.textContent = String(item.tune.whiteThresh);
  els.autoContrast.checked = item.tune.autoContrast;
  els.invert.checked = item.tune.invert;

  els.btnExportZip.hidden = items.length < 2;
  els.btnApplyAll.hidden = items.length < 2;
  if (els.companionPackWrap) els.companionPackWrap.hidden = currentTarget !== "companion";
  syncSdButtons();
}

function renderThumbs() {
  els.thumbStrip.innerHTML = "";
  if (items.length <= 1) return;
  items.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-item" + (idx === activeIdx ? " active" : "");
    btn.title = item.name;
    const im = document.createElement("img");
    im.src = item.thumbUrl;
    im.alt = item.name;
    btn.appendChild(im);
    btn.addEventListener("click", () => {
      activeIdx = idx;
      syncControlsFromActive();
      renderThumbs();
      schedulePreview();
    });
    els.thumbStrip.appendChild(btn);
  });
}

async function loadImageFiles(fileList) {
  const loaded = [];
  for (const file of fileList) {
    if (!file.type.startsWith("image/") && !/\.(jpe?g|png|webp|bmp|gif)$/i.test(file.name)) continue;
    const objUrl = URL.createObjectURL(file);
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = objUrl;
    }).catch(() => null);
    if (!img) {
      URL.revokeObjectURL(objUrl);
      continue;
    }
    loaded.push({
      id: Date.now() + Math.random(),
      name: file.name.replace(/\.[^.]+$/, ""),
      img,
      thumbUrl: objUrl,
      panX: 0,
      panY: 0,
      zoom: 100,
      rotate: 0,
      flipX: false,
      fitMode: "cover",
      tune: defaultTune(),
    });
  }
  if (loaded.length === 0) return;
  items.forEach((it) => { if (it.thumbUrl) URL.revokeObjectURL(it.thumbUrl); });
  items = loaded;
  activeIdx = 0;
  syncControlsFromActive();
  renderThumbs();
  schedulePreview();
}

// Target mode pills
document.querySelectorAll(".mode-pill").forEach((btn) => {
  btn.addEventListener("click", async () => {
    currentTarget = btn.dataset.target;
    document.querySelectorAll(".mode-pill").forEach((b) => b.classList.toggle("active", b === btn));
    if (currentTarget === "companion") {
      items.forEach((it) => { it.fitMode = "contain"; });
    }
    if (sdCtrl.session.connected && !sdCtrl.hasCustomNavigated()) {
      const kind = currentTarget === "companion" ? "companions" : "pictures";
      const sub = currentTarget === "companion" ? (els.companionPackInp?.value.trim() || "custom-pet") : "";
      await sdCtrl.setRecommendedKind(kind, sub);
    }
    syncControlsFromActive();
    schedulePreview();
  });
});

// Drag-to-pan on preview canvas
let dragState = null;
els.screenWrap.addEventListener("pointerdown", (e) => {
  const item = items[activeIdx];
  if (!item) return;
  els.screenWrap.setPointerCapture(e.pointerId);
  const rect = els.canvas.getBoundingClientRect();
  const scaleFactor = getTargetSpec().width / Math.max(1, rect.width);
  dragState = {
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    origPanX: item.panX,
    origPanY: item.panY,
    scaleFactor,
  };
});
els.screenWrap.addEventListener("pointermove", (e) => {
  if (!dragState || e.pointerId !== dragState.pointerId) return;
  const item = items[activeIdx];
  if (!item) return;
  item.panX = dragState.origPanX + (e.clientX - dragState.startX) * dragState.scaleFactor;
  item.panY = dragState.origPanY + (e.clientY - dragState.startY) * dragState.scaleFactor;
  schedulePreview();
});
const endDrag = (e) => {
  if (dragState && e.pointerId === dragState.pointerId) dragState = null;
};
els.screenWrap.addEventListener("pointerup", endDrag);
els.screenWrap.addEventListener("pointercancel", endDrag);

els.screenWrap.addEventListener("wheel", (e) => {
  e.preventDefault();
  const item = items[activeIdx];
  if (!item) return;
  item.zoom = Math.max(20, Math.min(400, item.zoom + (e.deltaY < 0 ? 6 : -6)));
  els.zoom.value = String(item.zoom);
  els.zoomVal.textContent = `${item.zoom}%`;
  schedulePreview();
}, { passive: false });

// Toolbar actions
els.btnPick.addEventListener("click", () => els.fileInput.click());
els.fileInput.addEventListener("change", () => {
  if (els.fileInput.files?.length) loadImageFiles(els.fileInput.files);
  els.fileInput.value = "";
});
els.screenWrap.addEventListener("dragover", (e) => e.preventDefault());
els.screenWrap.addEventListener("drop", (e) => {
  e.preventDefault();
  if (e.dataTransfer?.files?.length) loadImageFiles(e.dataTransfer.files);
});

els.btnCover.addEventListener("click", () => {
  const item = items[activeIdx];
  if (!item) return;
  item.fitMode = "cover";
  item.panX = 0;
  item.panY = 0;
  item.zoom = 100;
  syncControlsFromActive();
  schedulePreview();
});
els.btnContain.addEventListener("click", () => {
  const item = items[activeIdx];
  if (!item) return;
  item.fitMode = "contain";
  item.panX = 0;
  item.panY = 0;
  item.zoom = 100;
  syncControlsFromActive();
  schedulePreview();
});
els.btnRotL.addEventListener("click", () => {
  if (!items[activeIdx]) return;
  items[activeIdx].rotate = (items[activeIdx].rotate - 90) % 360;
  schedulePreview();
});
els.btnRotR.addEventListener("click", () => {
  if (!items[activeIdx]) return;
  items[activeIdx].rotate = (items[activeIdx].rotate + 90) % 360;
  schedulePreview();
});
els.btnFlipX.addEventListener("click", () => {
  if (!items[activeIdx]) return;
  items[activeIdx].flipX = !items[activeIdx].flipX;
  schedulePreview();
});
els.btnCenter.addEventListener("click", () => {
  if (!items[activeIdx]) return;
  items[activeIdx].panX = 0;
  items[activeIdx].panY = 0;
  schedulePreview();
});

// Sliders & inputs
const bindTune = (el, key, fmt = (v) => v, valEl = null) => {
  el.addEventListener("input", () => {
    const item = items[activeIdx];
    if (!item) return;
    const num = el.type === "checkbox" ? el.checked : (el.type === "range" ? Number(el.value) : el.value);
    item.tune[key] = num;
    if (valEl) valEl.textContent = fmt(num);
    schedulePreview();
  });
};

els.zoom.addEventListener("input", () => {
  const item = items[activeIdx];
  if (!item) return;
  item.zoom = Number(els.zoom.value);
  els.zoomVal.textContent = `${item.zoom}%`;
  schedulePreview();
});
bindTune(els.dither, "dither");
bindTune(els.padColor, "padColor");
bindTune(els.brightness, "brightness", (v) => String(v), els.brightnessVal);
bindTune(els.contrast, "contrast", (v) => String(v), els.contrastVal);
bindTune(els.gamma, "gamma", (v) => (v / 100).toFixed(2), els.gammaVal);
bindTune(els.sharpen, "sharpen", (v) => `${v}%`, els.sharpenVal);
bindTune(els.whiteThresh, "whiteThresh", (v) => String(v), els.whiteThreshVal);
bindTune(els.autoContrast, "autoContrast");
bindTune(els.invert, "invert");

els.viewMode.addEventListener("change", schedulePreview);
els.signature.addEventListener("input", schedulePreview);
els.chkClock.addEventListener("change", () => {
  els.clockOverlay.hidden = !els.chkClock.checked || getTargetSpec().square;
});
els.format.addEventListener("change", () => {
  els.jpgQualityWrap.hidden = els.format.value === "image/png";
  schedulePreview();
});
els.jpgQuality.addEventListener("input", () => {
  els.jpgQualityVal.textContent = `${els.jpgQuality.value}%`;
  schedulePreview();
});

els.btnApplyAll.addEventListener("click", () => {
  const cur = items[activeIdx];
  if (!cur) return;
  items.forEach((it, idx) => {
    if (idx !== activeIdx) it.tune = { ...cur.tune };
  });
});

els.btnReset.addEventListener("click", () => {
  const item = items[activeIdx];
  if (!item) return;
  item.tune = defaultTune();
  item.panX = 0;
  item.panY = 0;
  item.zoom = 100;
  item.rotate = 0;
  item.flipX = false;
  syncControlsFromActive();
  schedulePreview();
});

function canvasToBytes(canvas, mime, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) return reject(new Error("Export failed"));
        resolve(new Uint8Array(await blob.arrayBuffer()));
      },
      mime,
      quality,
    );
  });
}

function triggerDownload(bytes, name, mime) {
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

async function exportSingleItem(item, index = 0) {
  const spec = getTargetSpec();
  const mime = spec.forcePng ? "image/png" : els.format.value;
  const ext = mime === "image/png" ? "png" : "jpg";
  const quality = Number(els.jpgQuality.value) / 100;
  const off = document.createElement("canvas");
  renderItemToCanvas(item, off, true);
  const bytes = await canvasToBytes(off, mime, quality);
  const baseName = currentTarget === "companion"
    ? `pose${index}.${ext}`
    : `${item.name}_${spec.width}x${spec.height}.${ext}`;
  return { bytes, name: baseName, mime };
}

els.btnExportOne.addEventListener("click", async () => {
  const item = items[activeIdx];
  if (!item) return;
  const { bytes, name, mime } = await exportSingleItem(item, activeIdx);
  triggerDownload(bytes, name, mime);
});

els.btnExportZip.addEventListener("click", async () => {
  if (items.length === 0) return;
  const entries = [];
  for (let i = 0; i < items.length; i++) {
    const { bytes, name } = await exportSingleItem(items[i], i);
    entries.push({ name, data: bytes, store: true });
  }
  const zipBytes = await buildZip(entries);
  triggerDownload(zipBytes, `dpReader-${currentTarget}-images.zip`, "application/zip");
});

els.btnSendOneSd?.addEventListener("click", async () => {
  const item = items[activeIdx];
  if (!sdCtrl.session.connected || !item) return;
  try {
    await syncCompanionFolderToSd();
    const { bytes, name } = await exportSingleItem(item, activeIdx);
    const res = await sdCtrl.session.writeFile(name, bytes, { overwrite: sdCtrl.isOverwriteEnabled() });
    sdCtrl.setFeedback(
      english ? `✓ Sent ${res.finalName} to ${sdCtrl.session.currentPath}` : `✓ Đã gửi ${res.finalName} vào ${sdCtrl.session.currentPath}`,
      "ok",
    );
    await sdCtrl.refreshDir();
  } catch (err) {
    sdCtrl.setFeedback(err?.message || String(err), "err");
  }
});

els.btnSendAllSd?.addEventListener("click", async () => {
  if (!sdCtrl.session.connected || items.length === 0) return;
  await syncCompanionFolderToSd();
  const batch = [];
  for (let i = 0; i < items.length; i++) {
    const { bytes, name } = await exportSingleItem(items[i], i);
    batch.push({ name, bytes });
  }
  const res = await sdCtrl.session.writeFilesBatch(batch, { overwrite: sdCtrl.isOverwriteEnabled() });
  if (res.failed.length > 0) {
    sdCtrl.setFeedback(
      english ? `Sent ${res.written.length}, failed ${res.failed.length}` : `Đã gửi ${res.written.length} ảnh, lỗi ${res.failed.length}`,
      "err",
    );
  } else {
    sdCtrl.setFeedback(
      english ? `✓ Sent ${res.written.length} image(s) to ${sdCtrl.session.currentPath}` : `✓ Đã gửi ${res.written.length} ảnh vào ${sdCtrl.session.currentPath}`,
      "ok",
    );
  }
  await sdCtrl.refreshDir();
});

// Initialize with built-in sample preview
const sample = createDemoArtwork();
items = [{
  id: 1,
  name: "dpReader_sample",
  img: sample,
  thumbUrl: "",
  panX: 0,
  panY: 0,
  zoom: 100,
  rotate: 0,
  flipX: false,
  fitMode: "cover",
  tune: defaultTune(),
}];
syncControlsFromActive();
schedulePreview();
