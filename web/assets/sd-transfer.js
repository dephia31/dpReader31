/**
 * Direct Reader / SD Card transfer via browser File System Access API.
 * Core SdTransferSession has zero DOM dependencies so it runs in Node tests.
 */

const naturalCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

const FOLDER_RULES = {
  books: { aliases: ["books", "book"], defaultName: "books" },
  pictures: { aliases: ["pictures", "lockscreen"], defaultName: "pictures" },
  fonts: { aliases: ["fonts", "font"], defaultName: "fonts" },
  companions: { aliases: ["companions"], defaultName: "companions" },
};

const HIDDEN_NAMES = new Set([
  "system volume information",
  "$recycle.bin",
  "found.000",
]);

export function isFileSystemAccessSupported() {
  return typeof window !== "undefined" && typeof window.showDirectoryPicker === "function";
}

export function sanitizeFilename(name, fallback = "file") {
  let clean = String(name || "")
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, "_")
    .replace(/\s+/g, " ")
    .trim();
  clean = clean.replace(/^[.\s]+|[.\s]+$/g, "");
  if (!clean) return fallback;
  if (clean.length > 120) {
    const dot = clean.lastIndexOf(".");
    if (dot > 0 && clean.length - dot <= 16) {
      const ext = clean.slice(dot);
      clean = clean.slice(0, 120 - ext.length).trim() + ext;
    } else {
      clean = clean.slice(0, 120).trim();
    }
  }
  return clean || fallback;
}

function splitNameExt(fileName) {
  const dot = fileName.lastIndexOf(".");
  if (dot <= 0) return { base: fileName, ext: "" };
  return { base: fileName.slice(0, dot), ext: fileName.slice(dot) };
}

export class SdTransferSession {
  constructor() {
    this.rootHandle = null;
    this.pathStack = [];
  }

  get connected() {
    return Boolean(this.rootHandle && this.pathStack.length > 0);
  }

  get currentHandle() {
    return this.pathStack.length > 0 ? this.pathStack[this.pathStack.length - 1].handle : null;
  }

  get currentPath() {
    if (!this.connected) return "";
    return "/" + this.pathStack.map((s) => s.name).join("/");
  }

  get breadcrumbs() {
    return this.pathStack.map((s, index) => ({ name: s.name, index }));
  }

  async connect(pickerFn = null) {
    const pick = pickerFn || (typeof window !== "undefined" ? window.showDirectoryPicker : null);
    if (typeof pick !== "function") {
      throw new Error("File System Access API is not supported in this browser");
    }
    const handle = await pick({ id: "dpreader-sdcard", mode: "readwrite" });
    if (typeof handle.queryPermission === "function") {
      let perm = await handle.queryPermission({ mode: "readwrite" });
      if (perm !== "granted" && typeof handle.requestPermission === "function") {
        perm = await handle.requestPermission({ mode: "readwrite" });
      }
      if (perm !== "granted") {
        throw new Error("Write permission to the selected folder was denied");
      }
    }
    this.rootHandle = handle;
    this.pathStack = [{ name: handle.name || "SDCARD", handle }];
    return this.currentPath;
  }

  disconnect() {
    this.rootHandle = null;
    this.pathStack = [];
  }

  async listCurrentDir() {
    if (!this.connected) throw new Error("Not connected to a folder");
    const dirs = [];
    const files = [];
    for await (const [name, handle] of this.currentHandle.entries()) {
      const lower = name.toLowerCase();
      if (name.startsWith(".") || HIDDEN_NAMES.has(lower)) continue;
      if (handle.kind === "directory") dirs.push({ name, handle });
      else files.push({ name, handle });
    }
    dirs.sort((a, b) => naturalCollator.compare(a.name, b.name));
    files.sort((a, b) => naturalCollator.compare(a.name, b.name));
    return { dirs, files };
  }

  async enterDir(dirName) {
    if (!this.connected) throw new Error("Not connected");
    const lowerTarget = String(dirName).toLowerCase();
    for await (const [name, handle] of this.currentHandle.entries()) {
      if (handle.kind === "directory" && (name === dirName || name.toLowerCase() === lowerTarget)) {
        this.pathStack.push({ name, handle });
        return this.currentPath;
      }
    }
    throw new Error(`Directory not found: ${dirName}`);
  }

  navigateToDepth(index) {
    if (!this.connected) return "";
    const clamped = Math.max(0, Math.min(index, this.pathStack.length - 1));
    this.pathStack = this.pathStack.slice(0, clamped + 1);
    return this.currentPath;
  }

  goUp() {
    if (this.pathStack.length > 1) {
      this.pathStack.pop();
    }
    return this.currentPath;
  }

  async createSubfolder(folderName, enter = true) {
    if (!this.connected) throw new Error("Not connected");
    const clean = sanitizeFilename(folderName, "");
    if (!clean) throw new Error("Invalid folder name");
    const handle = await this.currentHandle.getDirectoryHandle(clean, { create: true });
    if (enter) {
      this.pathStack.push({ name: handle.name || clean, handle });
    }
    return handle;
  }

  async selectRecommendedFolder(kind, opts = {}) {
    if (!this.connected) throw new Error("Not connected");
    const rule = FOLDER_RULES[kind];
    if (!rule) throw new Error(`Unknown folder preset: ${kind}`);

    const rootLower = (this.rootHandle.name || "").toLowerCase();
    this.pathStack = [{ name: this.rootHandle.name || "SDCARD", handle: this.rootHandle }];
    let created = false;

    if (!rule.aliases.includes(rootLower)) {
      const existingDirs = new Map();
      for await (const [name, handle] of this.rootHandle.entries()) {
        if (handle.kind === "directory") {
          existingDirs.set(name.toLowerCase(), { name, handle });
        }
      }
      let match = null;
      for (const alias of rule.aliases) {
        if (existingDirs.has(alias)) {
          match = existingDirs.get(alias);
          break;
        }
      }
      if (match) {
        this.pathStack.push(match);
      } else {
        const handle = await this.rootHandle.getDirectoryHandle(rule.defaultName, { create: true });
        this.pathStack.push({ name: handle.name || rule.defaultName, handle });
        created = true;
      }
    }

    if (opts.subFolder) {
      const cleanSub = sanitizeFilename(opts.subFolder, "");
      if (cleanSub) {
        const subHandle = await this.currentHandle.getDirectoryHandle(cleanSub, { create: true });
        this.pathStack.push({ name: subHandle.name || cleanSub, handle: subHandle });
      }
    }

    return { path: this.currentPath, created };
  }

  async writeFile(fileName, bytes, opts = {}) {
    if (!this.connected) throw new Error("Not connected");
    const overwrite = opts.overwrite !== false;
    let finalName = sanitizeFilename(fileName, "output.bin");

    if (!overwrite) {
      const existingLower = new Set();
      for await (const [name] of this.currentHandle.entries()) {
        existingLower.add(name.toLowerCase());
      }
      if (existingLower.has(finalName.toLowerCase())) {
        const { base, ext } = splitNameExt(finalName);
        let n = 1;
        while (existingLower.has(`${base} (${n})${ext}`.toLowerCase())) {
          n++;
        }
        finalName = `${base} (${n})${ext}`;
      }
    }

    const fileHandle = await this.currentHandle.getFileHandle(finalName, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(bytes);
    await writable.close();

    return {
      finalName,
      bytesWritten: bytes.byteLength,
      path: `${this.currentPath}/${finalName}`,
    };
  }

  async writeFilesBatch(files, opts = {}) {
    const written = [];
    const failed = [];
    for (let i = 0; i < files.length; i++) {
      const item = files[i];
      opts.onProgress?.(i, files.length, item.name);
      try {
        const res = await this.writeFile(item.name, item.bytes, opts);
        written.push({ sourceName: item.name, ...res });
      } catch (err) {
        failed.push({ name: item.name, error: err?.message || String(err) });
      }
    }
    return { written, failed };
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/**
 * Mount an interactive Reader / SD Card connection & folder browser panel.
 */
export function mountSdTransferPanel(container, config) {
  if (!container) return null;
  const {
    english = false,
    defaultKind = "books",
    getDefaultTarget = null,
    showFontsQuick = false,
    showCompanionQuick = false,
    showAutoCopyAfterProcess = false,
    onStateChange = null,
  } = config || {};

  const session = new SdTransferSession();
  const supported = isFileSystemAccessSupported();
  let browserOpen = true;
  let customNavigated = false;

  container.innerHTML = `
    <div class="sd-panel">
      <div class="sd-top">
        <div class="sd-status-wrap">
          <span class="sd-status-pill" data-sd-pill>${english ? "Not connected to Reader / SD" : "Chưa kết nối máy / thẻ nhớ"}</span>
          <span class="sd-path-label" data-sd-path></span>
        </div>
        <div class="sd-top-actions">
          <button type="button" class="btn btn-primary" data-sd-connect>${english ? "🔌 Connect Reader / SD Card" : "🔌 Kết nối máy / Thẻ nhớ"}</button>
          <button type="button" class="btn" data-sd-disconnect hidden>${english ? "Disconnect" : "Ngắt kết nối"}</button>
        </div>
      </div>
      <p class="sd-hint" data-sd-hint>${
        supported
          ? (english
              ? "Insert your microSD card into your computer, or plug in USB-C and enable <strong>USB card reader</strong> on dpReader → click above to select the card drive."
              : "Cắm thẻ nhớ vào máy tính, hoặc cắm cáp USB-C rồi bật <strong>Đầu đọc USB</strong> trên máy đọc sách → bấm nút trên để chọn ổ thẻ nhớ.")
          : (english
              ? "⚠️ Your browser does not support direct SD folder access. Please use Chrome, Edge, Opera, or Brave (standard file download still works)."
              : "⚠️ Trình duyệt hiện tại chưa hỗ trợ ghi trực tiếp vào thẻ nhớ. Hãy dùng Chrome, Edge, Opera hoặc Brave (tải file về máy vẫn dùng bình thường).")
      }</p>

      <div class="sd-connected-body" data-sd-body hidden>
        <div class="sd-quick-row">
          <span class="sd-quick-label">${english ? "Destination:" : "Thư mục lưu:"}</span>
          ${showFontsQuick ? `<button type="button" class="btn sd-quick-btn" data-sd-kind="fonts">🔤 Fonts</button>` : ""}
          <button type="button" class="btn sd-quick-btn" data-sd-kind="books">📚 Books</button>
          <button type="button" class="btn sd-quick-btn" data-sd-kind="pictures">🖼 Pictures</button>
          ${showCompanionQuick ? `<button type="button" class="btn sd-quick-btn" data-sd-kind="companions">🐾 Companions</button>` : ""}
          <button type="button" class="btn sd-quick-btn" data-sd-toggle-browser>${english ? "📂 Browse Folders" : "📂 Duyệt thư mục"}</button>
        </div>

        <div class="sd-opts-row">
          <label><input type="checkbox" data-sd-overwrite checked> <span>${english ? "Overwrite if file exists" : "Ghi đè nếu trùng tên"}</span></label>
          ${showAutoCopyAfterProcess ? `<label><input type="checkbox" data-sd-autocopy checked> <span>${english ? "Auto-copy to SD after processing" : "Tự động chép vào thẻ sau khi xử lý xong"}</span></label>` : ""}
        </div>

        <div class="sd-browser" data-sd-browser>
          <div class="sd-browser-bar">
            <div class="sd-breadcrumbs" data-sd-crumbs></div>
            <div class="sd-browser-tools">
              <button type="button" class="btn" data-sd-up>${english ? "⬆ Up" : "⬆ Lên"}</button>
              <button type="button" class="btn" data-sd-refresh>${english ? "🔄 Refresh" : "🔄 Làm mới"}</button>
            </div>
          </div>
          <div class="sd-newdir-row">
            <input type="text" data-sd-newdir-input placeholder="${english ? "New folder name..." : "Tên thư mục mới..."}">
            <button type="button" class="btn" data-sd-newdir-btn>${english ? "+ Create Folder" : "+ Tạo thư mục"}</button>
          </div>
          <div class="sd-dir-list" data-sd-list></div>
        </div>
      </div>

      <div class="sd-feedback" data-sd-feedback role="status" aria-live="polite" hidden></div>
    </div>
  `;

  const elPill = container.querySelector("[data-sd-pill]");
  const elPath = container.querySelector("[data-sd-path]");
  const btnConnect = container.querySelector("[data-sd-connect]");
  const btnDisconnect = container.querySelector("[data-sd-disconnect]");
  const elHint = container.querySelector("[data-sd-hint]");
  const elBody = container.querySelector("[data-sd-body]");
  const elBrowser = container.querySelector("[data-sd-browser]");
  const btnToggleBrowser = container.querySelector("[data-sd-toggle-browser]");
  const elCrumbs = container.querySelector("[data-sd-crumbs]");
  const elList = container.querySelector("[data-sd-list]");
  const btnUp = container.querySelector("[data-sd-up]");
  const btnRefresh = container.querySelector("[data-sd-refresh]");
  const inpNewDir = container.querySelector("[data-sd-newdir-input]");
  const btnNewDir = container.querySelector("[data-sd-newdir-btn]");
  const chkOverwrite = container.querySelector("[data-sd-overwrite]");
  const chkAutoCopy = container.querySelector("[data-sd-autocopy]");
  const elFeedback = container.querySelector("[data-sd-feedback]");

  if (!supported) {
    btnConnect.disabled = true;
  }

  function setFeedback(msg, type = "ok") {
    if (!msg) {
      elFeedback.hidden = true;
      elFeedback.textContent = "";
      return;
    }
    elFeedback.hidden = false;
    elFeedback.className = `sd-feedback ${type}`;
    elFeedback.textContent = msg;
  }

  function updateQuickHighlight() {
    const pathLower = session.currentPath.toLowerCase();
    container.querySelectorAll("[data-sd-kind]").forEach((b) => {
      const k = b.dataset.sdKind;
      const aliases = FOLDER_RULES[k]?.aliases || [];
      const active = aliases.some((a) => pathLower.endsWith(`/${a}`) || pathLower.includes(`/${a}/`));
      b.classList.toggle("active", active);
    });
  }

  async function refreshDir() {
    if (!session.connected) return;
    elPath.textContent = session.currentPath;
    btnUp.disabled = session.breadcrumbs.length <= 1;
    updateQuickHighlight();

    elCrumbs.innerHTML = "";
    session.breadcrumbs.forEach((c, idx) => {
      if (idx > 0) {
        const sep = document.createElement("span");
        sep.className = "sd-crumb-sep";
        sep.textContent = "›";
        elCrumbs.appendChild(sep);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sd-crumb";
      btn.textContent = c.name;
      btn.addEventListener("click", async () => {
        customNavigated = true;
        session.navigateToDepth(c.index);
        await refreshDir();
        onStateChange?.(session);
      });
      elCrumbs.appendChild(btn);
    });

    try {
      const { dirs, files } = await session.listCurrentDir();
      elList.innerHTML = "";
      if (dirs.length === 0 && files.length === 0) {
        elList.innerHTML = `<div class="sd-dir-empty">${english ? "Empty folder — ready to receive files." : "Thư mục trống — sẵn sàng nhận tệp."}</div>`;
        return;
      }
      for (const d of dirs) {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "sd-dir-item is-dir";
        row.innerHTML = `<span>📁 ${escapeHtml(d.name)}</span><small>${english ? "Open →" : "Mở →"}</small>`;
        row.addEventListener("click", async () => {
          customNavigated = true;
          await session.enterDir(d.name);
          await refreshDir();
          onStateChange?.(session);
        });
        elList.appendChild(row);
      }
      for (const f of files.slice(0, 60)) {
        const row = document.createElement("div");
        row.className = "sd-dir-item is-file";
        row.innerHTML = `<span>📄 ${escapeHtml(f.name)}</span>`;
        elList.appendChild(row);
      }
      if (files.length > 60) {
        const more = document.createElement("div");
        more.className = "sd-dir-empty";
        more.textContent = english ? `+ ${files.length - 60} more files` : `+ ${files.length - 60} tệp khác`;
        elList.appendChild(more);
      }
    } catch (err) {
      setFeedback(err?.message || String(err), "err");
    }
  }

  function syncUiState(notify = true) {
    const conn = session.connected;
    elPill.className = `sd-status-pill ${conn ? "ok" : ""}`;
    elPill.textContent = conn
      ? (english ? "Connected ✓" : "Đã kết nối thẻ ✓")
      : (english ? "Not connected to Reader / SD" : "Chưa kết nối máy / thẻ nhớ");
    elPath.textContent = conn ? session.currentPath : "";
    btnConnect.hidden = conn;
    btnDisconnect.hidden = !conn;
    elHint.hidden = conn;
    elBody.hidden = !conn;
    elBrowser.hidden = !conn || !browserOpen;
    btnToggleBrowser.classList.toggle("active", browserOpen);
    if (notify) onStateChange?.(session);
  }

  async function setRecommendedKind(kind, subFolder = "") {
    if (!session.connected) return;
    customNavigated = false;
    try {
      await session.selectRecommendedFolder(kind, { subFolder });
      await refreshDir();
      syncUiState(true);
    } catch (err) {
      setFeedback(err?.message || String(err), "err");
    }
  }

  btnConnect.addEventListener("click", async () => {
    setFeedback("");
    try {
      await session.connect();
      customNavigated = false;
      const target = typeof getDefaultTarget === "function" ? getDefaultTarget() : null;
      await session.selectRecommendedFolder(target?.kind || defaultKind, { subFolder: target?.subFolder || "" });
      syncUiState(true);
      await refreshDir();
      setFeedback(
        english
          ? `Connected! Saving files to ${session.currentPath}`
          : `Đã kết nối! Thư mục nhận file mặc định: ${session.currentPath}`,
        "ok",
      );
    } catch (err) {
      if (err?.name === "AbortError") return;
      setFeedback(err?.message || String(err), "err");
    }
  });

  btnDisconnect.addEventListener("click", () => {
    session.disconnect();
    setFeedback("");
    syncUiState(true);
  });

  container.querySelectorAll("[data-sd-kind]").forEach((btn) => {
    btn.addEventListener("click", () => setRecommendedKind(btn.dataset.sdKind));
  });

  btnToggleBrowser.addEventListener("click", () => {
    browserOpen = !browserOpen;
    elBrowser.hidden = !session.connected || !browserOpen;
    btnToggleBrowser.classList.toggle("active", browserOpen);
  });

  btnUp.addEventListener("click", async () => {
    customNavigated = true;
    session.goUp();
    await refreshDir();
    onStateChange?.(session);
  });

  btnRefresh.addEventListener("click", () => refreshDir());

  const createNewDir = async () => {
    const name = inpNewDir.value.trim();
    if (!name) return;
    try {
      customNavigated = true;
      await session.createSubfolder(name, true);
      inpNewDir.value = "";
      await refreshDir();
      onStateChange?.(session);
    } catch (err) {
      setFeedback(err?.message || String(err), "err");
    }
  };
  btnNewDir.addEventListener("click", createNewDir);
  inpNewDir.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      createNewDir();
    }
  });

  syncUiState(false);

  return {
    session,
    setRecommendedKind,
    hasCustomNavigated: () => customNavigated,
    isOverwriteEnabled: () => Boolean(chkOverwrite?.checked),
    isAutoCopyEnabled: () => Boolean(chkAutoCopy?.checked),
    setFeedback,
    refreshDir,
  };
}
