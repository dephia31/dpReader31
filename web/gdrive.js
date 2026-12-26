(() => {
  "use strict";

  const GOOGLE_CLIENT_ID = "526658306731-5chtc4vvfj6n94l8gkblg8df8vp43k2t.apps.googleusercontent.com";
  const GOOGLE_API_KEY = "AIzaSyAAoK_6WJCOVuY49CppFT4tp0EL8qSF-rU";
  const GOOGLE_APP_ID = "526658306731";
  const GOOGLE_SCOPE = "https://www.googleapis.com/auth/drive.file";
  const WORKER_BASE = "https://dpreader-feedback.dephia31.workers.dev";

  const SUPPORTED_EXT = [".epub", ".txt", ".prc", ".mobi", ".azw", ".azw3", ".xtc", ".xtch"];
  const MAX_FILES = 50;

  const I18N = {
    vi: {
      toggle: "EN",
      title: "Chọn sách từ Google Drive",
      subtitle: "Chọn các tệp sách (.epub, .mobi, .azw3, .txt, .prc, .xtc) trên Google Drive để gửi sang máy đọc sách dpReader. Token truy cập chỉ dùng tạm thời để máy tải tệp về thẻ nhớ.",
      codeLabel: "Mã ghép nối trên máy đọc sách",
      checkBtn: "Kiểm tra",
      pickBtn: "Đăng nhập Google & Chọn sách",
      pickAgainBtn: "Chọn lại tệp khác",
      sendBtn: "Gửi sách sang dpReader",
      sendingBtn: "Đang gửi...",
      privacyNote: "Quyền truy cập: chỉ các tệp bạn chủ động chọn (drive.file).",
      privacyLink: "Chính sách bảo mật",
      errInvalidCode: "Mã ghép nối gồm đúng 6 ký tự.",
      errExpired: "Mã ghép nối đã hết hạn hoặc đã được sử dụng. Hãy tạo mã mới trên máy đọc sách.",
      errNetwork: "Không kết nối được máy chủ ghép nối. Vui lòng thử lại.",
      okReady: "Mã hợp lệ! Bấm nút bên dưới để đăng nhập Google và chọn sách.",
      okAlreadyDone: "Phiên này đã nhận sách. Nếu muốn chọn thêm, hãy tạo mã QR mới trên máy.",
      errGoogleLoad: "Đang tải thư viện Google, vui lòng thử lại sau vài giây.",
      errAuth: "Đăng nhập Google chưa hoàn tất.",
      warnSkipped: "Đã bỏ qua {n} tệp không phải định dạng sách hỗ trợ.",
      warnNoValid: "Chưa có tệp sách hợp lệ nào được chọn (.epub, .mobi, .azw3, .txt, .prc, .xtc, .xtch).",
      okPicked: "Đã chọn {n} sách. Bấm \"Gửi sách sang dpReader\" để chuyển sang máy.",
      okSent: "Đã gửi {n} sách sang máy đọc sách! Bạn có thể quay lại máy dpReader để tải về.",
      errSend: "Gửi danh sách thất bại ({msg}). Vui lòng thử lại.",
    },
    en: {
      toggle: "VI",
      title: "Pick Books from Google Drive",
      subtitle: "Select ebook files (.epub, .mobi, .azw3, .txt, .prc, .xtc) from your Google Drive to send to dpReader. The temporary access token is used only for downloading the files to your SD card.",
      codeLabel: "Pairing code shown on your reader",
      checkBtn: "Verify",
      pickBtn: "Sign in with Google & Pick Books",
      pickAgainBtn: "Choose Different Files",
      sendBtn: "Send Books to dpReader",
      sendingBtn: "Sending...",
      privacyNote: "Scope: only files you explicitly select (drive.file).",
      privacyLink: "Privacy Policy",
      errInvalidCode: "Pairing code must be exactly 6 characters.",
      errExpired: "Pairing code has expired or was already used. Please generate a new QR on your reader.",
      errNetwork: "Unable to reach pairing server. Please try again.",
      okReady: "Code verified! Tap below to sign in with Google and select your books.",
      okAlreadyDone: "Books were already sent for this code. Generate a new QR on your reader to pick more.",
      errGoogleLoad: "Google libraries are still loading. Please try again in a moment.",
      errAuth: "Google sign-in was cancelled or failed.",
      warnSkipped: "Skipped {n} unsupported file(s).",
      warnNoValid: "No supported ebook files selected (.epub, .mobi, .azw3, .txt, .prc, .xtc, .xtch).",
      okPicked: "Selected {n} book(s). Tap \"Send Books to dpReader\" to continue.",
      okSent: "Sent {n} book(s) to your reader! Return to dpReader to download them.",
      errSend: "Failed to send list ({msg}). Please try again.",
    },
  };

  let lang = (navigator.language || "vi").toLowerCase().startsWith("en") ? "en" : "vi";
  let sessionValid = false;
  let accessToken = "";
  let tokenExpiresIn = 3500;
  let userEmail = "";
  let pickedFiles = [];
  let pickerApiLoaded = false;

  const $ = (id) => document.getElementById(id);
  const elCode = $("pairCode");
  const elCheck = $("checkBtn");
  const elPick = $("pickBtn");
  const elSend = $("sendBtn");
  const elBanner = $("statusBanner");
  const elSkipped = $("skippedBanner");
  const elFileList = $("fileList");
  const elLang = $("langToggle");

  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.vi[key] || key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        s = s.replace(`{${k}}`, String(v));
      }
    }
    return s;
  }

  function applyLang() {
    document.documentElement.lang = lang;
    elLang.textContent = t("toggle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = t(k);
    });
    if (pickedFiles.length > 0) {
      elPick.textContent = t("pickAgainBtn");
    }
  }

  function showBanner(el, kind, msg) {
    if (!msg) {
      el.className = "banner";
      el.textContent = "";
      return;
    }
    el.className = `banner show ${kind}`;
    el.textContent = msg;
  }

  function normalizeCode(raw) {
    return String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  }

  function formatSize(bytes) {
    const n = Number(bytes) || 0;
    if (n <= 0) return "";
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function isSupportedFileName(name) {
    const low = String(name || "").toLowerCase();
    return SUPPORTED_EXT.some((ext) => low.endsWith(ext));
  }

  function renderFileList() {
    elFileList.innerHTML = "";
    if (pickedFiles.length === 0) {
      elFileList.style.display = "none";
      elSend.style.display = "none";
      return;
    }
    for (const f of pickedFiles) {
      const li = document.createElement("li");
      const nameSpan = document.createElement("span");
      nameSpan.className = "file-name";
      nameSpan.textContent = f.name;
      const sizeSpan = document.createElement("span");
      sizeSpan.className = "file-size";
      sizeSpan.textContent = formatSize(f.size);
      li.appendChild(nameSpan);
      li.appendChild(sizeSpan);
      elFileList.appendChild(li);
    }
    elFileList.style.display = "block";
    elSend.style.display = "inline-flex";
    elSend.disabled = false;
    elPick.textContent = t("pickAgainBtn");
  }

  async function checkSession() {
    const code = normalizeCode(elCode.value);
    elCode.value = code;
    sessionValid = false;
    elPick.disabled = true;
    showBanner(elSkipped, "", "");
    if (code.length !== 6) {
      showBanner(elBanner, "err", t("errInvalidCode"));
      return;
    }
    try {
      const resp = await fetch(`${WORKER_BASE}/v1/gdrive/session/status?code=${encodeURIComponent(code)}`);
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.status === "pending") {
        sessionValid = true;
        elPick.disabled = false;
        showBanner(elBanner, "ok", t("okReady"));
      } else if (resp.ok && data.status === "ready") {
        showBanner(elBanner, "warn", t("okAlreadyDone"));
      } else {
        showBanner(elBanner, "err", t("errExpired"));
      }
    } catch {
      showBanner(elBanner, "err", t("errNetwork"));
    }
  }

  function ensurePickerLoaded() {
    return new Promise((resolve, reject) => {
      if (pickerApiLoaded && window.google && window.google.picker) {
        resolve();
        return;
      }
      if (!window.gapi) {
        reject(new Error("gapi missing"));
        return;
      }
      window.gapi.load("picker", {
        callback: () => {
          pickerApiLoaded = true;
          resolve();
        },
        onerror: () => reject(new Error("picker load failed")),
      });
    });
  }

  async function openGooglePicker() {
    if (!sessionValid) {
      await checkSession();
      if (!sessionValid) return;
    }
    if (!window.google || !window.google.accounts || !window.google.accounts.oauth2 || !window.gapi) {
      showBanner(elBanner, "warn", t("errGoogleLoad"));
      return;
    }
    try {
      await ensurePickerLoaded();
    } catch {
      showBanner(elBanner, "warn", t("errGoogleLoad"));
      return;
    }

    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: GOOGLE_SCOPE,
      callback: async (tokenResp) => {
        if (!tokenResp || tokenResp.error || !tokenResp.access_token) {
          showBanner(elBanner, "err", t("errAuth"));
          return;
        }
        accessToken = tokenResp.access_token;
        tokenExpiresIn = Number(tokenResp.expires_in) || 3500;
        userEmail = "";

        const view = new window.google.picker.DocsView(window.google.picker.ViewId.DOCS)
          .setIncludeFolders(true)
          .setSelectFolderEnabled(false);

        const picker = new window.google.picker.PickerBuilder()
          .setDeveloperKey(GOOGLE_API_KEY)
          .setAppId(GOOGLE_APP_ID)
          .setOAuthToken(accessToken)
          .setOrigin(window.location.origin)
          .enableFeature(window.google.picker.Feature.MULTISELECT_ENABLED)
          .addView(view)
          .setLocale(lang === "en" ? "en" : "vi")
          .setCallback((data) => {
            if (data.action !== window.google.picker.Action.PICKED) return;
            const docs = Array.isArray(data.docs) ? data.docs : [];
            const valid = [];
            let skipped = 0;
            for (const d of docs) {
              const name = d.name || "";
              const size = Number(d.sizeBytes) || 0;
              if (!isSupportedFileName(name)) {
                skipped += 1;
                continue;
              }
              if (valid.length >= MAX_FILES) {
                skipped += 1;
                continue;
              }
              valid.push({
                id: d.id,
                name,
                size,
                mimeType: d.mimeType || "",
              });
            }
            pickedFiles = valid;
            renderFileList();
            if (skipped > 0) {
              showBanner(elSkipped, "warn", t("warnSkipped", { n: skipped }));
            } else {
              showBanner(elSkipped, "", "");
            }
            if (valid.length === 0) {
              showBanner(elBanner, "warn", t("warnNoValid"));
            } else {
              showBanner(elBanner, "ok", t("okPicked", { n: valid.length }));
            }
          })
          .build();
        picker.setVisible(true);
      },
    });
    tokenClient.requestAccessToken({ prompt: "" });
  }

  async function sendPickedFiles() {
    const code = normalizeCode(elCode.value);
    if (code.length !== 6 || !accessToken || pickedFiles.length === 0) return;
    elSend.disabled = true;
    elSend.textContent = t("sendingBtn");
    try {
      const resp = await fetch(`${WORKER_BASE}/v1/gdrive/session/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          access_token: accessToken,
          expires_in: tokenExpiresIn,
          email: userEmail,
          files: pickedFiles,
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.ok) {
        sessionValid = false;
        elPick.disabled = true;
        elSend.style.display = "none";
        showBanner(elBanner, "ok", t("okSent", { n: pickedFiles.length }));
      } else {
        elSend.disabled = false;
        elSend.textContent = t("sendBtn");
        showBanner(elBanner, "err", t("errSend", { msg: data.error || `HTTP ${resp.status}` }));
      }
    } catch {
      elSend.disabled = false;
      elSend.textContent = t("sendBtn");
      showBanner(elBanner, "err", t("errNetwork"));
    }
  }

  elLang.addEventListener("click", () => {
    lang = lang === "vi" ? "en" : "vi";
    applyLang();
  });
  elCheck.addEventListener("click", checkSession);
  elPick.addEventListener("click", openGooglePicker);
  elSend.addEventListener("click", sendPickedFiles);
  elCode.addEventListener("input", () => {
    elCode.value = normalizeCode(elCode.value);
  });

  applyLang();

  const params = new URLSearchParams(window.location.search);
  const initialCode = normalizeCode(params.get("code") || "");
  if (initialCode) {
    elCode.value = initialCode;
    checkSession();
  }
})();
