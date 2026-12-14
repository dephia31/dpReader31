import { ESPLoader, Transport } from "./esptool-bundle.js";

const english = document.documentElement?.lang === "en";
const t = (vi, en) => english ? en : vi;

// DOM Elements
const browserWarning = document.getElementById("browser-warning");
const connectBtn = document.getElementById("connect-btn");
const disconnectBtn = document.getElementById("disconnect-btn");
const flashBtn = document.getElementById("flash-btn");
const deviceInfo = document.getElementById("device-info");
const chipNameEl = document.getElementById("chip-name");
const macAddrEl = document.getElementById("mac-address");
const baudRateSelect = document.getElementById("baud-rate");
const progressContainer = document.getElementById("progress-container");
const progressBarFill = document.getElementById("progress-bar-fill");
const progressPercent = document.getElementById("progress-percent");
const progressStatus = document.getElementById("progress-status");
const terminalEl = document.getElementById("terminal");
const clearTerminalBtn = document.getElementById("clear-terminal-btn");
const radioApp = document.getElementById("mode-app");
const radioFull = document.getElementById("mode-full");
const radioCustom = document.getElementById("mode-custom");
const customFileContainer = document.getElementById("custom-file-container");
const customFileInput = document.getElementById("custom-file");

let device = null;
let transport = null;
let esploader = null;
let isFlashing = false;
for (const id of ["language-vi", "language-en"]) {
  document.getElementById(id)?.addEventListener("click", event => {
    if (isFlashing) event.preventDefault();
  });
}
let editionReady = false;
const editionSelect = document.getElementById("firmware-edition");
const riskAccepted = document.getElementById("risk-accepted");
const flashReadiness = document.getElementById("flash-readiness");
function canonicalEdition(value) {
  if (value === "plus" || value === "love-book") return value;
  return "standard";
}
function versionMatchesEdition(version, edition) {
  const ed = canonicalEdition(edition);
  if (ed === "plus") return version.includes("-plus-vn");
  if (ed === "love-book") return version.includes("-love-vn");
  return !version.includes("-plus-vn") && !version.includes("-love-vn");
}
function automaticLayoutSelected() {
  const version = document.getElementById("release-version")?.value ?? "";
  const parts = /^(\d+)\.(\d+)\.(\d+)(?:-(?:plus|love))?-vn$/.exec(version);
  return version === "" || Boolean(parts && (+parts[1] > 1 || (+parts[1] === 1 &&
    (+parts[2] > 4 || (+parts[2] === 4 && +parts[3] >= 2)))));
}
function syncInstallationGuide() {
  const automatic = automaticLayoutSelected();
  const ed = canonicalEdition(editionSelect?.value);
  const version = document.getElementById("release-version")?.value ||
    (ed === "plus" ? "2.0.9-plus-vn" : ed === "love-book" ? "1.8.8-love-vn" : "2.0.9-vn");
  const archivedTransition = /^1\.4\.2(?:-(?:plus|love))?-vn$/.test(version);
  document.getElementById("flash-modes").hidden = archivedTransition;
  document.getElementById("legacy-downloads").hidden = automatic;
  for (const id of ["nvs256-guide", "nvs256-download"]) document.getElementById(id).hidden = !automatic;
  document.getElementById("usb-only-guide").hidden = !archivedTransition;
  document.getElementById("mode-full-description").textContent = automatic
    ? t("Ảnh 16 MB dành cho máy đang dùng 1.4.1 trở xuống, firmware khác hoặc cần cứu máy. Xóa dữ liệu trong máy, giữ thẻ SD.", "16 MB image for 1.4.1 or earlier, other firmware or recovery. Erases internal data and preserves the SD card.")
    : t("Cài đầy đủ phiên bản cũ trên máy có bố cục phân vùng tương thích.", "Full installation of an older release on a compatible partition layout.");
  document.getElementById("mode-app-description").textContent = automatic
    ? t("Dành cho máy đã dùng dpReader 1.4.2 trở lên với NVS 256 KiB. Giữ cài đặt và dữ liệu.", "For dpReader 1.4.2 and later with 256 KiB NVS. Keeps settings and data.")
    : t("Chỉ nạp ứng dụng trên máy đang dùng bố cục phân vùng cũ tương thích.", "Installs the application only on a compatible legacy partition layout.");
  if (automatic)
    document.getElementById("release-installer-download").href = `./${selectedReleaseFolder()}/dpReader-metalio47-${version}-USB.zip`;
}
function updateFlashReadiness() {
  flashBtn.disabled = !esploader || isFlashing || !riskAccepted.checked || (radioCustom.checked ? !customFileInput.files[0] : !editionReady);
  riskAccepted.disabled = isFlashing;
  flashReadiness.textContent = isFlashing ? t("Đang nạp, hãy giữ kết nối USB.", "Flashing. Keep the USB cable connected.")
    : !esploader ? t("Kết nối thiết bị và tích chấp nhận rủi ro để bắt đầu.", "Connect the device and accept the risks to continue.")
    : radioCustom.checked && !customFileInput.files[0] ? t("Chọn ảnh cài toàn phần .bin.", "Select a full installation .bin image.")
    : !radioCustom.checked && !editionReady ? t("Chưa có gói firmware hợp lệ cho lựa chọn này.", "No valid firmware package is available for this selection.")
    : !riskAccepted.checked ? t("Đã kết nối. Tích chấp nhận rủi ro để bật nút Bắt đầu nạp.", "Connected. Accept the risks to enable Start flashing.")
    : t("Đã kết nối và chấp nhận rủi ro. Sẵn sàng bắt đầu nạp.", "Connected and ready to flash.");
}
function resetRiskAgreement() {
  riskAccepted.checked = false;
  updateFlashReadiness();
}
riskAccepted.addEventListener("change", updateFlashReadiness);
updateFlashReadiness();

// Kiểm tra Web Serial API
if (!("serial" in navigator)) {
  browserWarning.style.display = "block";
  document.getElementById("browser-ok").style.display = "none";
  connectBtn.disabled = true;
}

// Custom Terminal Logger cho esptool-js
const terminal = {
  clean() {
    terminalEl.textContent = "";
  },
  writeLine(data) {
    terminalEl.textContent += data + "\n";
    terminalEl.scrollTop = terminalEl.scrollHeight;
  },
  write(data) {
    terminalEl.textContent += data;
    terminalEl.scrollTop = terminalEl.scrollHeight;
  }
};

clearTerminalBtn.addEventListener("click", () => terminal.clean());

// Changing a write target invalidates the previous risk acknowledgement.
document.querySelectorAll("input[name='flash-mode']").forEach(input => {
  input.addEventListener("change", () => {
    document.querySelectorAll(".radio-card").forEach(card => {
      card.classList.toggle("active", card.querySelector("input[type='radio']").checked);
    });
    customFileContainer.style.display = radioCustom.checked ? "block" : "none";
    resetRiskAgreement();
  });
});
customFileInput.addEventListener("change", resetRiskAgreement);

// Kết nối USB Serial
let isConnecting = false;
connectBtn.addEventListener("click", async () => {
  if (isConnecting) return;
  isConnecting = true;
  connectBtn.disabled = true;
  try {
    terminal.clean();
    terminal.writeLine(t("[*] Đang mở hộp thoại chọn cổng Serial...", "[*] Opening the serial port picker…"));
    device = await navigator.serial.requestPort({});
    terminal.writeLine(t("[+] Đã chọn cổng USB!", "[+] USB port selected."));

    transport = new Transport(device, true);
    const baudRate = parseInt(baudRateSelect.value, 10);

    esploader = new ESPLoader({
      transport: transport,
      baudrate: baudRate,
      terminal: terminal,
      romBaudrate: 115200
    });

    terminal.writeLine(t("[*] Đang đồng bộ hóa với Bootloader thiết bị...", "[*] Synchronizing with the bootloader…"));
    const chip = await esploader.main();
    terminal.writeLine(t(`[+] Kết nối thành công! Loại chip: ${chip}`, `[+] Connected. Chip: ${chip}`));

    let mac = t("Không xác định", "Unknown");
    try {
      mac = await esploader.chip.readMac(esploader);
    } catch (e) {
      console.warn("Không đọc được MAC:", e);
    }

    chipNameEl.textContent = chip || "ESP32-S31";
    macAddrEl.textContent = mac;
    deviceInfo.style.display = "grid";

    connectBtn.style.display = "none";
    disconnectBtn.style.display = "inline-flex";
    updateFlashReadiness();

  } catch (error) {
    if (transport) {
      try { await transport.disconnect(); } catch (_) {}
    } else if (device && device.opened) {
      try { await device.close(); } catch (_) {}
    }
    device = null;
    transport = null;
    esploader = null;
    connectBtn.style.display = "inline-flex";
    disconnectBtn.style.display = "none";
    updateFlashReadiness();
    terminal.writeLine(t(`[!] Lỗi kết nối: ${error.message || error}`, `[!] Connection error: ${error.message || error}`));
    console.error(error);
    alert(t(`Không thể kết nối với thiết bị: ${error.message || error}\n\nHướng dẫn: Hãy thử giữ nút Nguồn + AI khoảng 3 giây rồi nhả ra để vào chế độ BOOT và kết nối lại.`, `Could not connect: ${error.message || error}\n\nHold Power and AI for about 3 seconds, then release them and reconnect in BOOT mode.`));
  } finally {
    isConnecting = false;
    if (!esploader) connectBtn.disabled = false;
  }
});

// Ngắt kết nối
disconnectBtn.addEventListener("click", async () => {
  if (isFlashing) {
    if (!confirm(t("Quá trình nạp đang diễn ra. Bạn có chắc chắn muốn ngắt kết nối không?", "Flashing is in progress. Disconnect anyway?"))) return;
  }
  await disconnect();
});

async function disconnect() {
  try {
    if (transport) {
      await transport.disconnect();
    }
  } catch (e) {
    console.warn("Lỗi ngắt kết nối:", e);
  } finally {
    device = null;
    transport = null;
    esploader = null;
    isFlashing = false;
    deviceInfo.style.display = "none";
    connectBtn.style.display = "inline-flex";
    disconnectBtn.style.display = "none";
    resetRiskAgreement();
    progressContainer.style.display = "none";
    terminal.writeLine(t("[*] Đã ngắt kết nối thiết bị.", "[*] Device disconnected."));
  }
}

// Tự động kiểm tra và đồng bộ phiên bản mới nhất từ máy chủ
let currentReleaseInfo = null;

// 中文：只允许已归档版本入口，保持当前版与上一版可独立安装。
// English: Allow only archived versions so current and previous firmware install independently.
function selectedReleaseFolder() {
  const version = document.getElementById("release-version")?.value || "";
  const ed = canonicalEdition(editionSelect?.value);
  if (ed === "plus") return /^\d+\.\d+\.\d+-plus-vn$/.test(version) ? `releases/plus/${version}` : "releases/plus";
  if (ed === "love-book") return /^\d+\.\d+\.\d+-love-vn$/.test(version) ? `releases/love-book/${version}` : "releases/love-book";
  if (!version) return "releases/standard";
  const m = /^(\d+)\.(\d+)\.(\d+)-vn$/.exec(version);
  if (!m) return "releases/standard";
  const isStandardDir = +m[1] > 1 || (+m[1] === 1 && (+m[2] > 8 || (+m[2] === 8 && +m[3] >= 9)));
  return isStandardDir ? `releases/standard/${version}` : `releases/${version}`;
}
const releaseVersionSelect = document.getElementById("release-version");
let previousEdition = canonicalEdition(editionSelect?.value);
const releaseOptions = new Map();
function snapshotReleaseOptions() {
  return Array.from(releaseVersionSelect?.options || [], option => ({value: option.value, text: option.textContent}));
}
releaseOptions.set("standard", [
  {value: "", text: t("Mới nhất", "Latest")},
  {value: "2.0.8-vn", text: t("2.0.8-vn — bản chính thức trước", "2.0.8-vn — previous release")},
  {value: "2.0.7-vn", text: "2.0.7-vn"},
  {value: "2.0.6-vn", text: "2.0.6-vn"},
  {value: "2.0.5-vn", text: "2.0.5-vn"},
  {value: "2.0.4-vn", text: "2.0.4-vn"},
  {value: "2.0.3-vn", text: "2.0.3-vn"},
  {value: "2.0.2-vn", text: "2.0.2-vn"},
  {value: "2.0.1-vn", text: "2.0.1-vn"},
  {value: "2.0.0-vn", text: "2.0.0-vn"},
  {value: "1.9.9-vn", text: "1.9.9-vn"},
  {value: "1.9.8-vn", text: "1.9.8-vn"},
  {value: "1.9.7-vn", text: "1.9.7-vn"},
  {value: "1.9.6-vn", text: "1.9.6-vn"},
  {value: "1.9.5-vn", text: "1.9.5-vn"},
  {value: "1.9.4-vn", text: "1.9.4-vn"},
  {value: "1.9.3-vn", text: "1.9.3-vn"},
  {value: "1.9.2-vn", text: "1.9.2-vn"},
  {value: "1.9.1-vn", text: "1.9.1-vn"},
  {value: "1.9.0-vn", text: "1.9.0-vn"},
  {value: "1.8.9-vn", text: "1.8.9-vn"},
  {value: "1.8.8-vn", text: "1.8.8-vn"},
  {value: "1.8.6-vn", text: "1.8.6-vn"},
  {value: "1.8.5-vn", text: "1.8.5-vn"},
  {value: "1.8.4-vn", text: "1.8.4-vn"},
  {value: "1.8.3-vn", text: "1.8.3-vn"},
  {value: "1.8.2-vn", text: "1.8.2-vn"},
  {value: "1.8.1-vn", text: "1.8.1-vn"},
  {value: "1.8.0-vn", text: "1.8.0-vn"},
  {value: "1.7.9-vn", text: "1.7.9-vn"},
  {value: "1.7.8-vn", text: "1.7.8-vn"},
  {value: "1.7.7-vn", text: "1.7.7-vn"},
  {value: "1.7.6-vn", text: "1.7.6-vn"},
  {value: "1.7.5-vn", text: "1.7.5-vn"},
  {value: "1.7.0-vn", text: "1.7.0-vn"},
  {value: "1.6.9-vn", text: "1.6.9-vn"},
  {value: "1.6.8-vn", text: "1.6.8-vn"},
  {value: "1.6.7-vn", text: "1.6.7-vn"},
  {value: "1.6.6-vn", text: "1.6.6-vn"},
  {value: "1.5.1-vn", text: "1.5.1-vn"},
  {value: "1.5.0-vn", text: "1.5.0-vn"},
  {value: "1.4.9-vn", text: "1.4.9-vn"},
  {value: "1.4.8-vn", text: "1.4.8-vn"},
  {value: "1.4.7-vn", text: "1.4.7-vn"},
  {value: "1.4.6-vn", text: "1.4.6-vn"},
  {value: "1.4.5-vn", text: "1.4.5-vn"},
  {value: "1.4.4-vn", text: "1.4.4-vn"},
  {value: "1.4.3-vn", text: "1.4.3-vn"},
  {value: "1.4.2-vn", text: "1.4.2-vn"},
  {value: "1.4.1-vn", text: "1.4.1-vn"},
  {value: "1.3.9-vn", text: "1.3.9-vn"},
  {value: "1.3.8-vn", text: "1.3.8-vn"},
  {value: "1.3.7-vn", text: "1.3.7-vn"},
  {value: "1.3.5-vn", text: "1.3.5-vn"},
  {value: "1.3.4-vn", text: "1.3.4-vn"},
]);
releaseOptions.set("plus", [
  {value: "", text: t("Mới nhất", "Latest")},
  {value: "2.0.8-plus-vn", text: t("2.0.8-plus-vn — bản chính thức trước", "2.0.8-plus-vn — previous release")},
  {value: "2.0.7-plus-vn", text: "2.0.7-plus-vn"},
  {value: "2.0.6-plus-vn", text: "2.0.6-plus-vn"},
  {value: "2.0.5-plus-vn", text: "2.0.5-plus-vn"},
  {value: "2.0.4-plus-vn", text: "2.0.4-plus-vn"},
  {value: "2.0.3-plus-vn", text: "2.0.3-plus-vn"},
  {value: "2.0.2-plus-vn", text: "2.0.2-plus-vn"},
  {value: "2.0.1-plus-vn", text: "2.0.1-plus-vn"},
  {value: "2.0.0-plus-vn", text: "2.0.0-plus-vn"},
  {value: "1.9.9-plus-vn", text: "1.9.9-plus-vn"},
  {value: "1.9.8-plus-vn", text: "1.9.8-plus-vn"},
  {value: "1.9.7-plus-vn", text: "1.9.7-plus-vn"},
  {value: "1.9.6-plus-vn", text: "1.9.6-plus-vn"},
  {value: "1.9.5-plus-vn", text: "1.9.5-plus-vn"},
  {value: "1.9.4-plus-vn", text: "1.9.4-plus-vn"},
  {value: "1.9.3-plus-vn", text: "1.9.3-plus-vn"},
  {value: "1.9.2-plus-vn", text: "1.9.2-plus-vn"},
  {value: "1.9.1-plus-vn", text: "1.9.1-plus-vn"},
  {value: "1.9.0-plus-vn", text: "1.9.0-plus-vn"},
  {value: "1.8.9-plus-vn", text: "1.8.9-plus-vn"},
]);
releaseOptions.set("love-book", [
  {value: "", text: t("Mới nhất", "Latest")},
  {value: "1.5.1-love-vn", text: t("1.5.1-love-vn — bản chính thức trước", "1.5.1-love-vn — previous release")},
  {value: "1.5.0-love-vn", text: "1.5.0-love-vn"},
  {value: "1.4.9-love-vn", text: "1.4.9-love-vn"},
  {value: "1.4.8-love-vn", text: "1.4.8-love-vn"},
  {value: "1.4.7-love-vn", text: "1.4.7-love-vn"},
  {value: "1.4.6-love-vn", text: "1.4.6-love-vn"},
  {value: "1.4.5-love-vn", text: "1.4.5-love-vn"},
  {value: "1.4.4-love-vn", text: "1.4.4-love-vn"},
  {value: "1.4.3-love-vn", text: "1.4.3-love-vn"},
  {value: "1.4.2-love-vn", text: "1.4.2-love-vn"},
]);
releaseOptions.set(previousEdition, snapshotReleaseOptions());
function releaseSelectionChanged() {
  syncInstallationGuide();
  resetRiskAgreement();
  const folder = selectedReleaseFolder();
  document.getElementById("release-tf-download").href = `./${folder}/dpReader_metalio47_firmware.bin`;
  document.getElementById("release-usb-download").href = `./${folder}/dpReader_metalio47_full.bin`;
  editionReady = false;
  updateFlashReadiness();
  fetchLatestRelease();
}
releaseVersionSelect?.addEventListener("change", releaseSelectionChanged);
editionSelect?.addEventListener("change", () => {
  releaseOptions.set(previousEdition, snapshotReleaseOptions());
  previousEdition = canonicalEdition(editionSelect.value);
  if (releaseVersionSelect) {
    const options = releaseOptions.get(previousEdition) || [{value:"", text:t("Mới nhất", "Latest")}];
    releaseVersionSelect.replaceChildren(...options.map(item => {
      const option = document.createElement("option");
      option.value = item.value; option.textContent = item.text; return option;
    }));
    releaseVersionSelect.value = "";
  }
  releaseSelectionChanged();
});

async function fetchLatestRelease() {
  const requestedFolder = selectedReleaseFolder();
  const requestedVersion = document.getElementById("release-version")?.value || "";
  const latestVerName = document.getElementById("latest-version-name");
  const latestVerSize = document.getElementById("latest-version-size");
  const latestVerNotes = document.getElementById("latest-version-notes");

  try {
    let data = null;
    try {
      const res = await fetch(`./${requestedFolder}/metalio-s31-update.json?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) data = await res.json();
    } catch (_) {}

    if (!data || !data.version) {
      try {
        const rawRes = await fetch(`https://raw.githubusercontent.com/dephia31/dpReader31/main/${requestedFolder}/metalio-s31-update.json?t=${Date.now()}`, { cache: "no-store" });
        if (rawRes.ok) data = await rawRes.json();
      } catch (_) {}
    }

    if ((!data || !data.version) && canonicalEdition(editionSelect?.value) === "standard") {
      try {
        const selectedVer = document.getElementById("release-version")?.value;
        const folder = selectedReleaseFolder();
        const targetTag = (folder === "releases/standard" || folder === "releases") ? "latest" : `tags/v${selectedVer}`;
        const ghRes = await fetch(`https://api.github.com/repos/dephia31/dpReader31/releases/${targetTag}`);
        if (ghRes.ok) {
          const ghData = await ghRes.json();
          const manifestAsset = Array.isArray(ghData.assets)
            ? ghData.assets.find(a => a.name === "manifest.json" || a.name === "verification.json")
            : null;
          if (manifestAsset && manifestAsset.browser_download_url) {
            try {
              const mRes = await fetch(manifestAsset.browser_download_url, { cache: "no-store" });
              if (mRes.ok) data = await mRes.json();
            } catch (_) {}
          }
          if (!data || !data.version) {
            data = {
              version: (ghData.tag_name || "").replace(/^v/, ""),
              notes: ghData.body || t("Bản phát hành mới nhất từ GitHub Releases.", "Latest release from GitHub Releases."),
              size: ghData.assets && ghData.assets[0] ? ghData.assets[0].size : 0,
            };
          }
        }
      } catch (_) {}
    }

    if (requestedFolder !== selectedReleaseFolder()) return;
    if (data && (!requestedVersion || data.version === requestedVersion) && typeof data.version === "string" && /^\d+\.\d+\.\d+(?:-(?:plus|love))?-vn$/.test(data.version) && Number.isSafeInteger(data.size) && data.size > 0 && /^[a-f0-9]{64}$/i.test(data.sha256 || "") && versionMatchesEdition(data.version, editionSelect?.value)) {
      if (automaticLayoutSelected() && !data.usb_parts) throw new Error(t("Thiếu thông tin cài đặt NVS 256 KiB", "Missing 256 KiB NVS installation metadata."));
      editionReady = true;
      currentReleaseInfo = data;
      document.getElementById("release-installer-download").href = `./${requestedFolder}/dpReader-metalio47-${data.version}-USB.zip`;
      document.getElementById("release-tf-download").href = `./${requestedFolder}/dpReader_metalio47_firmware.bin`;
      if (latestVerName) latestVerName.textContent = `v${data.version}`;
      const notes = english && typeof data.notes_en === "string" && data.notes_en.trim()
        ? data.notes_en : data.notes;
      if (latestVerNotes) {
        latestVerNotes.textContent = typeof notes === "string" ? notes.split("\n")[0] || notes : "";
      }
      if (latestVerSize && data.size) {
        latestVerSize.textContent = `${(data.size / 1024 / 1024).toFixed(2)} MB`;
      }

      // Tự động đồng bộ và chọn đúng bản mới nhất trong dropdown
      if ((requestedFolder === "releases/standard" || requestedFolder === "releases" || requestedFolder === "releases/plus" || requestedFolder === "releases/love-book") && releaseVersionSelect) {
        const firstOpt = releaseVersionSelect.options[0];
        if (firstOpt && firstOpt.value === "") {
          firstOpt.textContent = t(`${data.version} — mới nhất`, `${data.version} — latest`);
        }
        if (data.previous_version) {
          if (releaseVersionSelect.options.length < 2) releaseVersionSelect.appendChild(document.createElement("option"));
          releaseVersionSelect.options[1].value = data.previous_version;
          releaseVersionSelect.options[1].textContent = t(`${data.previous_version} — bản chính thức trước`, `${data.previous_version} — previous release`);
        }
        // Đảm bảo option đầu tiên (mới nhất) được chọn khi vào trang
        if (!releaseVersionSelect.value) {
          releaseVersionSelect.selectedIndex = 0;
        }
      }
    } else {
      editionReady = false;
      currentReleaseInfo = null;
      if (latestVerName) latestVerName.textContent = t("Chưa phát hành", "Unavailable");
      if (latestVerSize) latestVerSize.textContent = "";
      if (latestVerNotes) latestVerNotes.textContent = t("Chưa có gói cho phiên bản đã chọn.", "No package is available for this release.");
    }
    document.getElementById("release-tf-download").hidden = !editionReady || (data && data.usb_only === true);
    document.getElementById("release-usb-download").hidden = !editionReady || automaticLayoutSelected();
    document.getElementById("release-installer-download").hidden = !editionReady || !automaticLayoutSelected();
    updateFlashReadiness();
  } catch (err) {
    if (requestedFolder !== selectedReleaseFolder()) return;
    editionReady = false;
    currentReleaseInfo = null;
    for (const id of ["release-tf-download", "release-usb-download", "release-installer-download"])
      document.getElementById(id).hidden = true;
    updateFlashReadiness();
    console.warn("Không thể tải thông tin release mới nhất:", err);
  }
}

fetchLatestRelease();

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Reset chip sau khi nạp. Hai lỗi riêng biệt gây ra "nạp xong không tự khởi động lại":
// 1) esptool-js KHÔNG có ESPLoader.hardReset() -> gọi hàm không tồn tại, TypeError bị nuốt vào catch.
// 2) HardReset của esptool-js chỉ nhả RTS mà không kéo xuống trước, nên khi RTS vốn đã ở mức nhả
//    (trạng thái USB-Serial/JTAG sau khi kết nối) thì không có xung EN nào: chip nằm lại trong stub.
// Phải kéo RTS xuống (EN thấp), giữ một nhịp, rồi để esptool-js nhả ra theo đúng thứ tự của chip.
// Two separate bugs cause "flashes fine but never reboots":
// 1) esptool-js has NO ESPLoader.hardReset() -> the call throws TypeError, swallowed by catch.
// 2) Its HardReset only releases RTS without asserting it first, so when RTS is already released
//    (USB-Serial/JTAG after connecting) no EN pulse happens and the chip stays in the flasher stub.
// Assert RTS (EN low), hold, then let esptool-js release it in the chip-specific order.
async function resetIntoApp() {
  // DTR cao = IO0 cao, để chip khởi động ứng dụng thay vì quay lại download mode.
  // DTR high keeps IO0 high so the chip boots the app instead of re-entering download mode.
  try {
    await transport.setDTR(false);
  } catch (e) {
    console.warn("Không đặt được DTR:", e);
  }

  // Xung EN giống esptool bản Python khi chip chạy trên USB nội bộ: kéo RTS xuống 200 ms rồi nhả,
  // chờ 800 ms cho thiết bị liệt kê lại trên USB.
  // Same EN pulse as the Python esptool on chips using the internal USB peripheral: assert RTS for
  // 200 ms, release, then wait 800 ms for the device to re-enumerate on USB.
  try {
    await transport.setRTS(true);
    await sleepMs(200);
    await transport.setRTS(false);
    await sleepMs(800);
    return true;
  } catch (e) {
    terminal.writeLine(t(`[!] Xung reset qua RTS lỗi: ${e.message || e}`, `[!] RTS reset failed: ${e.message || e}`));
    console.warn("Reset pulse failed:", e);
  }

  // Dự phòng: để esptool-js nhả theo thứ tự riêng của chip đã nhận diện.
  // Fallback: let esptool-js release in the detected chip's own order.
  try {
    await esploader.after("hard_reset");
    await sleepMs(800);
    return true;
  } catch (e) {
    console.warn("Fallback reset failed:", e);
    return false;
  }
}

// Sau reset, thiết bị USB-Serial/JTAG liệt kê lại nên phải nhả cổng; giữ nguyên log và thanh tiến trình.
// The device re-enumerates on USB-Serial/JTAG after reset, so release the port while keeping log and progress.
async function releasePortAfterFlash() {
  try {
    if (transport) await transport.disconnect();
  } catch (e) {
    console.warn("Không đóng được cổng sau khi nạp:", e);
  }
  transport = null;
  esploader = null;
  device = null;
  connectBtn.style.display = "inline-flex";
  disconnectBtn.style.display = "none";
  disconnectBtn.disabled = false;
  flashBtn.disabled = true;
  deviceInfo.style.display = "none";
}

// Convert ArrayBuffer sang Binary String cho esptool-js
function arrayBufferToBinaryString(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return binary;
}

// Tải file firmware từ đường dẫn URL (kèm fallback GitHub raw)
function withCacheBust(url, cacheKey) {
  if (!cacheKey) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${encodeURIComponent(String(cacheKey))}`;
}

async function fetchBinary(primaryUrl, fallbackUrl, cacheKey = "") {
  const url1 = withCacheBust(primaryUrl, cacheKey);
  const url2 = withCacheBust(fallbackUrl, cacheKey);
  terminal.writeLine(t(`[*] Đang tải firmware từ: ${url1}`, `[*] Downloading firmware from: ${url1}`));
  try {
    const res = await fetch(url1, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.arrayBuffer();
  } catch (err) {
    terminal.writeLine(t(`[!] Tải từ nguồn chính thất bại. Thử nguồn dự phòng: ${url2}`, `[!] Primary download failed. Trying the fallback: ${url2}`));
    const res2 = await fetch(url2, { cache: "no-store" });
    if (!res2.ok) throw new Error(`HTTP ${res2.status}`);
    return await res2.arrayBuffer();
  }
}

// 核对实际应用头和哈希，防止选择正确但下载了另一分支。/ Verify actual app identity/hash before any writes.
async function verifySelectedFirmware(buffer, appOffset, release, edition) {
  if (!release || !/^\d+\.\d+\.\d+(?:-(?:plus|love))?-vn$/.test(release.version)) throw new Error(t("Web Flash chỉ nhận bản chính thức, không nạp RC.", "Web Flash accepts official releases only."));
  const bytes = new Uint8Array(buffer);
  const app = bytes.subarray(appOffset, appOffset + release.size);
  const view = new DataView(app.buffer, app.byteOffset, app.byteLength);
  const field = offset => new TextDecoder().decode(app.subarray(offset, offset + 32)).split("\0")[0];
  if (app.length !== release.size || app.length < 288 || app[0] !== 0xe9 ||
      view.getUint16(12, true) !== 32 || view.getUint32(32, true) !== 0xabcd5432 ||
      field(48) !== release.version || field(80) !== "Kiikoread_Metalio_S31" ||
      !versionMatchesEdition(field(48), edition)) {
    throw new Error(t("Firmware không khớp bản Standard/Plus, phiên bản hoặc chip đã chọn.", "Firmware does not match the selected edition, version or chip."));
  }
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", app)), value => value.toString(16).padStart(2, "0")).join("");
  if (digest !== release.sha256.toLowerCase()) throw new Error(t("SHA-256 firmware không khớp. Đã dừng trước khi ghi.", "Firmware SHA-256 mismatch. Stopped before writing."));
}

// Validate exact partition geometry before any write, including archived releases.
function classifyS31Partitions(raw) {
  const data = new Uint8Array(raw);
  if (data.length !== 0x1000) throw new Error(t("Không đọc đủ bảng phân vùng.", "Could not read the complete partition table."));
  if (data.every(value => value === 255)) return "blank";
  const table = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const found = new Map();
  let offset = 0;
  for (; offset < data.length && table.getUint16(offset, true) === 0x50aa; offset += 32) {
    const label = String.fromCharCode(...data.subarray(offset + 12, offset + 28)).split("\0")[0];
    if (found.has(label) || table.getUint32(offset + 28, true) !== 0) return "unknown";
    found.set(label, [data[offset+2], data[offset+3], table.getUint32(offset+4,true), table.getUint32(offset+8,true)].join(","));
  }
  if (offset + 32 <= data.length && table.getUint16(offset,true) === 0xebeb) offset += 32;
  if (!data.subarray(offset).every(value => value === 255)) return "unknown";
  const common = {otadata:[1,0,0xd000,0x2000], phy_init:[1,1,0xf000,0x1000],
    ota_0:[0,16,0x10000,0x500000], ota_1:[0,17,0x510000,0x500000], coredump:[1,3,0xff0000,0x10000]};
  if (Object.entries(common).some(([name, shape]) => found.get(name) !== shape.join(","))) return "unknown";
  const legacyNvs = [1,2,0x9000,0x4000].join(",");
  if (found.size === 7 && found.get("nvs") === legacyNvs && found.get("storage") === [1,129,0xa10000,0x5e0000].join(",")) return "legacy";
  if (found.get("nvs") === [1,2,0xfb0000,0x40000].join(",") && found.get("storage") === [1,129,0xa10000,0x5a0000].join(",")) {
    if (found.size === 7) return "new";
    if (found.size === 8 && found.get("nvs_old") === legacyNvs) return "rc";
  }
  return "unknown";
}
async function validateCustomEspImage(data, offset, limit) {
  const invalid = () => new Error(t("Ảnh cài toàn phần bị thiếu hoặc hỏng dữ liệu firmware.", "The full installation image is incomplete or corrupt."));
  const end = Math.min(data.length, limit);
  if (offset + 24 > end) throw invalid();
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const segments = data[offset + 1], digestFlag = data[offset + 23];
  if (data[offset] !== 0xe9 || view.getUint16(offset + 12, true) !== 32 ||
      segments < 1 || segments > 16 || digestFlag > 1) throw invalid();
  let cursor = offset + 24, checksum = 0xef;
  for (let segment = 0; segment < segments; segment++) {
    if (cursor + 8 > end) throw invalid();
    const length = view.getUint32(cursor + 4, true);
    cursor += 8;
    if (length > end - cursor) throw invalid();
    for (let i = cursor; i < cursor + length; i++) checksum ^= data[i];
    cursor += length;
  }
  // ESP images place the XOR byte at the end of the next 16-byte block.
  const checksumAt = offset + Math.floor((cursor - offset) / 16) * 16 + 15;
  if (checksumAt >= end || data[checksumAt] !== checksum) throw invalid();
  if (digestFlag) {
    const digestAt = checksumAt + 1;
    if (digestAt + 32 > end) throw invalid();
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data.subarray(offset, digestAt)));
    if (!digest.every((value, i) => value === data[digestAt + i])) throw invalid();
  }
}
async function validateCustomFullImage(data) {
  if (data.length < 0x10000 + 288 || data.length > 0x1000000)
    throw new Error(t("Cần ảnh cài toàn phần ESP32-S31 tối đa 16 MB.", "Select a full ESP32-S31 installation image up to 16 MB."));
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const isS31Image = offset => data[offset] === 0xe9 && view.getUint16(offset + 12, true) === 32;
  if (!isS31Image(0x2000) || !isS31Image(0x10000) ||
      view.getUint32(0x10020, true) !== 0xabcd5432 ||
      !["new", "legacy", "rc"].includes(classifyS31Partitions(data.subarray(0x8000, 0x9000))))
    throw new Error(t("File không phải ảnh cài toàn phần S31 có bố cục dpReader tương thích.", "The file is not a full S31 image with a compatible dpReader layout."));
  await validateCustomEspImage(data, 0x2000, 0x8000);
  await validateCustomEspImage(data, 0x10000, 0x510000);
}

async function fetchVerifiedPart(name, part) {
  if (!part || !/^[a-f0-9]{32}$/i.test(part.md5 || "") || !Number.isSafeInteger(part.size) || part.size <= 0 || !/^[a-f0-9]{64}$/i.test(part.sha256))
    throw new Error(t(`Thiếu thông tin xác minh ${name}.`, `Missing verification metadata for ${name}.`));
  const folder = selectedReleaseFolder();
  const bytes = new Uint8Array(await fetchBinary(`./${folder}/${name}`, `https://raw.githubusercontent.com/dephia31/dpReader31/main/${folder}/${name}`, part.sha256));
  const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), n => n.toString(16).padStart(2,"0")).join("");
  if (bytes.length !== part.size || sha !== part.sha256.toLowerCase()) throw new Error(`Sai checksum ${name}.`);
  return bytes;
}
async function verifyFlashRegion({data,address,md5}) {
  if (!/^[a-f0-9]{32}$/i.test(md5 || "") ||
      (await esploader.flashMd5sum(address, data.length)).toLowerCase() !== md5.toLowerCase())
    throw new Error(t(`Kiểm tra lại sau khi ghi thất bại tại 0x${address.toString(16)}.`, `Verification failed after writing at 0x${address.toString(16)}.`));
}
// Match the entire sector against verified dpReader and CrossPoint tables.
// The stub returns a small checksum response instead of streaming flash data.
const S31_PARTITION_LAYOUTS = new Map([
  ["6ae59e64850377ee5470c854761551ea", "blank"],
  ["c2c89587cec31dfd42c20bf837b3eb29", "crosspoint"],
  ["9f56f6078cbd6aac217fb84f364246de", "legacy"],
  ["c8d9169209a600d053b83659b33e0bb2", "rc"],
  ["98fd72a61b5952a549dd2a6f48b7c6fa", "new"],
]);
async function probeS31Layout() {
  terminal.writeLine(t("[*] Đang kiểm tra bảng phân vùng trên thiết bị...", "[*] Checking the device partition table…"));
  let checksum;
  try {
    checksum = (await esploader.flashMd5sum(0x8000, 0x1000)).toLowerCase();
  } catch (error) {
    throw new Error(t(`Không đọc được checksum bảng phân vùng (${error.message || error}). Kết nối lại ở 115200 baud hoặc dùng bộ cài USB.`, `Could not read the partition table checksum (${error.message || error}). Reconnect at 115200 baud or use the USB installer.`));
  }
  terminal.writeLine(t(`[*] Checksum bảng phân vùng: ${checksum}`, `[*] Partition table checksum: ${checksum}`));
  return S31_PARTITION_LAYOUTS.get(checksum) || "unknown";
}
// Digests of the 16 MiB images assembled from the official 1.4.2 USB components.
const CLEAN_IMAGE_DIGESTS = new Map([
  ["1.4.2-vn", {sha256:"9a72c8876c144c7b516e0441aee9ec5e68a92e0af880d6b86d948c71bade8f4f", md5:"931de619005c692837839cb3de85fb98"}],
  ["1.4.2-love-vn", {sha256:"42b805d93ce4b9e78486afbe8ead7392b6c888021cf3c6b9a2429e7c0d26d4ea", md5:"ab7f46d09ee6e2f35c2891e26a59624a"}],
]);
async function prepareNvs256Install(release) {
  if (esploader.chip.CHIP_NAME !== "ESP32-S31" || !esploader.IS_STUB || await esploader.detectFlashSize() !== "16MB")
    throw new Error(t("Gói này chỉ dành cho Metalio 4.7 ESP32-S31 16 MB.", "This package requires a Metalio 4.7 with ESP32-S31 and 16 MB flash."));
  const fullInstall = release.usb_only === true || radioFull.checked;
  if (!fullInstall && await probeS31Layout() !== "new")
    throw new Error(t("Máy chưa có bố cục NVS 256 KiB. Hãy chọn ô Nạp toàn phần.", "This device does not have the 256 KiB NVS layout. Select Full install."));
  if (fullInstall && !confirm(t("Nạp toàn phần dpReader sẽ ghi lại toàn bộ 16 MB và xóa firmware cùng dữ liệu trong máy. Thẻ SD giữ nguyên. Bạn muốn tiếp tục?", "Full installation rewrites all 16 MB and erases firmware and data on the device. The SD card is preserved. Continue?"))) return null;

  const app = await fetchVerifiedPart(release.usb_only ? "web-firmware.bin" : "dpReader_metalio47_firmware.bin", release);
  await verifySelectedFirmware(app, 0, release, editionSelect?.value || "full");
  if (!fullInstall) {
    terminal.writeLine(t("[*] Đã nhận diện NVS 256 KiB. Chỉ nạp ứng dụng và giữ cài đặt.", "[*] 256 KiB NVS detected. Updating the application and keeping settings."));
    return {data:app, address:0x10000, md5:release.md5};
  }
  const storage = await fetchVerifiedPart("storage-empty.bin", release.usb_parts?.["storage-empty.bin"]);
  const partitions = await fetchVerifiedPart("partitions.bin", release.usb_parts?.["partitions.bin"]);
  const boot = await fetchVerifiedPart("bootloader.bin", release.usb_parts?.["bootloader.bin"]);
  const digests = release.usb_only ? CLEAN_IMAGE_DIGESTS.get(release.version) : release.clean_image;
  const table = new Uint8Array(0x1000).fill(255);
  if (partitions.length > table.length || storage.length !== 0x5a0000) throw new Error(t("Sai kích thước phân vùng.", "Invalid partition size."));
  table.set(partitions);
  if (!/^[a-f0-9]{32}$/.test(digests?.md5 || "") || classifyS31Partitions(table) !== "new" || boot.length > 0x6000 ||
      boot[0] !== 0xe9 || boot[12] !== 32 || boot[13] !== 0 || app.length > 0x500000)
    throw new Error(t("Các thành phần của ảnh cài toàn phần không hợp lệ.", "Invalid full installation image components."));

  const data = new Uint8Array(0x1000000).fill(255);
  data.set(boot, 0x2000);
  data.set(partitions, 0x8000);
  data.set(app, 0x10000);
  data.set(storage, 0xa10000);
  const sha256 = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", data)), n => n.toString(16).padStart(2, "0")).join("");
  if (sha256 !== digests.sha256) throw new Error(t("Sai checksum ảnh cài toàn phần.", "Full installation image checksum mismatch."));
  terminal.writeLine(t("[*] Nạp một ảnh cài sạch 16 MB từ 0x0.", "[*] Writing a 16 MB full installation image at 0x0."));
  return {data, address:0, md5:digests.md5};
}

// Bắt đầu nạp Flash
flashBtn.addEventListener("click", async () => {
  if (!esploader) {
    alert(t("Vui lòng kết nối máy đọc sách trước khi nạp!", "Connect the e-reader before flashing."));
    return;
  }

  if (isFlashing || (radioCustom.checked ? !customFileInput.files[0] : !editionReady)) return;
  if (!riskAccepted.checked) {
    updateFlashReadiness();
    riskAccepted.focus();
    return;
  }
  try {
    isFlashing = true;
    updateFlashReadiness();
    document.querySelectorAll("input[name='flash-mode']").forEach(input => input.disabled = true);
    customFileInput.disabled = true;
    if (releaseVersionSelect) releaseVersionSelect.disabled = true;
    if (editionSelect) editionSelect.disabled = true;
    flashBtn.disabled = true;
    disconnectBtn.disabled = true;
    progressContainer.style.display = "block";
    progressBarFill.style.width = "0%";
    progressBarFill.style.backgroundColor = "var(--accent-color)";
    progressPercent.textContent = "0%";
    progressStatus.textContent = t("Đang chuẩn bị tệp firmware...", "Preparing firmware…");

    let binaryData = null;
    let offset = 0x10000;
    let fileName = "";
    // Chế độ "Ứng dụng" phải đưa otadata về trạng thái trống để bootloader chọn ota_0 vừa ghi.
    // Nếu máy từng cập nhật OTA qua Wi-Fi, otadata có thể đang trỏ ota_1 và thiết bị sẽ khởi động lại
    // đúng bản cũ dù đã ghi xong bản mới vào ota_0.
    // App-only mode must clear otadata so the bootloader selects the freshly written ota_0.
    // A device that OTA'd over Wi-Fi may have otadata pointing at ota_1 and would boot the old image
    // even though the new one was written to ota_0.
    let clearOtadata = false;
    const timestamp = Date.now();

    let nvsImage = null;
    const customInstall = radioCustom.checked;
    if (customInstall) {
      const file = customFileInput.files[0];
      if (!file || !/\.bin$/i.test(file.name) || file.size > 0x1000000)
        throw new Error(t("Chọn ảnh cài toàn phần .bin tối đa 16 MB.", "Select a full installation .bin image up to 16 MB."));
      if (esploader.chip.CHIP_NAME !== "ESP32-S31" || !esploader.IS_STUB ||
          await esploader.detectFlashSize() !== "16MB")
        throw new Error(t("Nạp trắng yêu cầu kết nối Metalio ESP32-S31 16 MB.", "A full install requires a connected 16 MB Metalio ESP32-S31."));
      progressStatus.textContent = t(`Đang đọc tệp ${file.name}...`, `Reading ${file.name}…`);
      binaryData = new Uint8Array(await file.arrayBuffer());
      await validateCustomFullImage(binaryData);
      if (!confirm(t(`Nạp trắng "${file.name}" từ 0x0 sẽ xóa toàn bộ firmware, cài đặt và dữ liệu trong bộ nhớ máy. Thẻ SD giữ nguyên. Tiếp tục?`, `Writing "${file.name}" at 0x0 will erase all internal firmware, settings and data. The SD card is preserved. Continue?`))) {
        progressStatus.textContent = t("Đã hủy nạp trắng.", "Full installation cancelled.");
        return;
      }
      offset = 0;
    } else if (automaticLayoutSelected()) {
      if (!currentReleaseInfo?.usb_parts) throw new Error(t("Chưa có gói cài USB đã xác minh.", "No verified USB package is available."));
      nvsImage = await prepareNvs256Install(currentReleaseInfo);
      if (!nvsImage) { progressStatus.textContent = t("Đã hủy cài sạch.", "Full installation cancelled."); return; }
      binaryData = nvsImage.data;
      offset = nvsImage.address;
      clearOtadata = offset === 0x10000;
    } else if (radioApp.checked) {
      fileName = "dpReader_metalio47_firmware.bin";
      offset = 0x10000;
      clearOtadata = true;
      progressStatus.textContent = t("Đang tải firmware ứng dụng mới nhất...", "Downloading application firmware…");
      binaryData = await fetchBinary(
        `./${selectedReleaseFolder()}/${fileName}?t=${timestamp}`,
        `https://raw.githubusercontent.com/dephia31/dpReader31/main/${selectedReleaseFolder()}/${fileName}?t=${timestamp}`
      );
    } else if (radioFull.checked) {
      fileName = "dpReader_metalio47_full.bin";
      offset = 0x0;
      progressStatus.textContent = t("Đang tải firmware toàn diện (Full Flash)...", "Downloading the full installation image…");
      binaryData = await fetchBinary(
        `./${selectedReleaseFolder()}/${fileName}?t=${timestamp}`,
        `https://raw.githubusercontent.com/dephia31/dpReader31/main/${selectedReleaseFolder()}/${fileName}?t=${timestamp}`
      );
    }

    if (!nvsImage && !customInstall) await verifySelectedFirmware(binaryData, radioFull.checked ? 0x10000 : 0, currentReleaseInfo, editionSelect?.value || "full");
    if (!nvsImage && !customInstall) {
      if (esploader.chip.CHIP_NAME !== "ESP32-S31") throw new Error(t("Sai dòng thiết bị.", "Incompatible device."));
      const layout = await probeS31Layout();
      if (layout !== "legacy" && !(layout === "blank" && radioFull.checked))
        throw new Error(t("Bản cũ chỉ cài trên bố cục cũ. Chọn bản mới nhất để cập nhật máy dùng NVS 256 KiB.", "Older releases require the legacy layout. Select the latest release to update a device with 256 KiB NVS."));
    }
    const payloadSize = binaryData.byteLength;
    terminal.writeLine(t(`[+] Kích thước tệp: ${payloadSize.toLocaleString()} bytes`, `[+] File size: ${payloadSize.toLocaleString()} bytes`));
    terminal.writeLine(t(`[*] Vị trí ghi (Offset): 0x${offset.toString(16).toUpperCase()}`, `[*] Flash offset: 0x${offset.toString(16).toUpperCase()}`));
    terminal.writeLine(t("[*] Đang chuẩn bị dữ liệu và bắt đầu nạp...", "[*] Preparing data and starting the flash…"));

    const fileData = binaryData instanceof Uint8Array ? binaryData : new Uint8Array(binaryData);
    const fileArray = [nvsImage ?? { data: fileData, address: offset, md5: customInstall ? undefined : currentReleaseInfo?.md5 }];

    // Xoá otadata (ghi 0xFF) để bootloader chọn ota_0 vừa nạp. Nếu otadata còn trỏ ota_1 từ một lần
    // cập nhật Wi-Fi trước đó, máy sẽ khởi động lại đúng bản cũ dù bản mới đã ghi xong.
    // Clear otadata (write 0xFF) so the bootloader picks the freshly written ota_0. If otadata still
    // points at ota_1 from an earlier Wi-Fi update, the device reboots into the old image.
    if (clearOtadata) {
      terminal.writeLine(t("[*] Xoá otadata (0xD000) để khởi động vào phân vùng vừa nạp (ota_0)...", "[*] Clearing otadata (0xD000) to boot the newly written slot (ota_0)…"));
      fileArray.push({ data: new Uint8Array(0x2000).fill(0xff), address: 0xd000, md5: "84d04c9d6cc8ef35bf825d51a5277699" });
    }

    const startTime = Date.now();

    await esploader.writeFlash({
      fileArray: fileArray,
      flashSize: "keep",
      eraseAll: customInstall,
      compress: true,
      reportProgress: (fileIndex, written, total) => {
        const percent = Math.floor((written / total) * 100);
        const elapsedSec = (Date.now() - startTime) / 1000;
        const speedKB = elapsedSec > 0 ? (written / 1024 / elapsedSec).toFixed(1) : 0;
        
        progressBarFill.style.width = `${percent}%`;
        progressPercent.textContent = `${percent}%`;
        progressStatus.textContent = t(`Đang nạp: ${(written / 1024 / 1024).toFixed(2)} MB / ${(total / 1024 / 1024).toFixed(2)} MB (${speedKB} KB/s)`, `Flashing: ${(written / 1024 / 1024).toFixed(2)} MB / ${(total / 1024 / 1024).toFixed(2)} MB (${speedKB} KB/s)`);
      }
    });

    if (nvsImage) {
      progressStatus.textContent = t("Đang xác minh dữ liệu đã ghi...", "Verifying written data…");
      for (const region of fileArray) await verifyFlashRegion(region);
    }
    terminal.writeLine("=======================================================");
    terminal.writeLine(t("🎉 NẠP FIRMWARE THÀNH CÔNG RỰC RỠ!", "Firmware written successfully."));
    terminal.writeLine("=======================================================");
    terminal.writeLine(t("[*] Đang khởi động lại thiết bị (xung reset EN qua RTS)...", "[*] Restarting the device over RTS…"));

    progressBarFill.style.backgroundColor = "var(--success-color)";
    progressPercent.textContent = "100%";
    progressStatus.textContent = t("Đã ghi xong. Kiểm tra phiên bản sau khi thiết bị khởi động.", "Flash complete. Check the firmware version once the device restarts.");

    let resetOk = false;
    try {
      resetOk = await resetIntoApp();
      if (resetOk) terminal.writeLine(t("[+] Đã phát xung reset, thiết bị đang khởi động lại.", "[+] Reset sent. The device is restarting."));
    } catch (e) {
      terminal.writeLine(t(`[!] Không phát được xung reset: ${e.message || e}`, `[!] Could not send a reset: ${e.message || e}`));
      console.warn("Reset note:", e);
    }

    // Nhả cổng để thiết bị USB-Serial/JTAG liệt kê lại sau khi reset.
    await releasePortAfterFlash();

    if (resetOk) {
      alert(t("Đã ghi firmware. Kiểm tra phiên bản sau khi máy khởi động. Nếu máy còn ở BOOT, rút cáp và nhấn giữ nút Nguồn để khởi động lại.", "Firmware written. Check the version after startup. If the device is still in BOOT, unplug it and hold Power to restart."));
    } else {
      alert(t("🎉 Nạp firmware thành công!\n\nKhông tự reset được thiết bị. Hãy rút cáp USB và nhấn giữ nút Nguồn khoảng 3 giây để khởi động lại.", "Firmware written.\n\nThe device did not restart automatically. Unplug USB and hold Power for about 3 seconds to restart."));
    }

  } catch (err) {
    terminal.writeLine(t(`[!] LỖI TRONG QUÁ TRÌNH NẠP: ${err.message || err}`, `[!] FLASH ERROR: ${err.message || err}`));
    console.error(err);
    progressBarFill.style.backgroundColor = "var(--danger-color)";
    progressStatus.textContent = t(`Lỗi: ${err.message || err}`, `Error: ${err.message || err}`);
    alert(t(`Nạp thất bại: ${err.message || err}`, `Flashing failed: ${err.message || err}`));
  } finally {
    isFlashing = false;
    document.querySelectorAll("input[name='flash-mode']").forEach(input => input.disabled = false);
    customFileInput.disabled = false;
    resetRiskAgreement();
    if (releaseVersionSelect) releaseVersionSelect.disabled = false;
    if (editionSelect) editionSelect.disabled = false;
    // Sau khi nạp thành công cổng đã được nhả; chỉ bật lại nút khi còn kết nối.
    // After a successful flash the port is released; only re-enable the button while still connected.
    if (esploader) {
      updateFlashReadiness();
      disconnectBtn.disabled = false;
    }
  }
});

syncInstallationGuide();

// ---- Full Changelog Modal ----
const releaseInfoBanner = document.getElementById("release-info-banner");
const changelogModal = document.getElementById("changelog-modal");
const changelogModalBody = document.getElementById("changelog-modal-body");
const changelogModalSubtitle = document.getElementById("changelog-modal-subtitle");
const changelogGithubLink = document.getElementById("changelog-github-link");
const changelogTabSelected = document.getElementById("changelog-tab-selected");
const changelogTabAll = document.getElementById("changelog-tab-all");
const changelogCloseBtn = document.getElementById("changelog-modal-close");
const changelogDoneBtn = document.getElementById("changelog-modal-done");
let cachedReleaseNotes = null;
let activeChangelogTab = "selected";

function baseVersionOf(version) {
  return typeof version === "string"
    ? version.replace(/^v/, "").replace(/-(?:plus|love)?-?vn$/, "")
    : "";
}

function parseReleaseNotes(markdown) {
  const sections = [];
  let current = null;
  for (const rawLine of String(markdown || "").split(/\r?\n/)) {
    const line = rawLine.trim();
    const headingMatch = /^##\s+dpReader\s+(\d+\.\d+\.\d+)\b(.*)$/.exec(line);
    if (headingMatch) {
      current = { baseVersion: headingMatch[1], heading: line.slice(3), items: [], commit: "" };
      sections.push(current);
      continue;
    }
    if (!current || !line) continue;
    if (line.startsWith("- ")) {
      current.items.push(line.slice(2).trim());
    } else if (/^Firmware source commit\b/i.test(line)) {
      current.commit = line;
    }
  }
  return sections;
}

function hasVietnameseChars(text) {
  return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text);
}

function filterItemsByLanguage(items) {
  const viItems = [];
  const enItems = [];
  for (const item of items) {
    if (hasVietnameseChars(item)) viItems.push(item);
    else enItems.push(item);
  }
  if (viItems.length > 0 && enItems.length > 0) {
    return english ? enItems : viItems;
  }
  return items;
}

function renderInlineMarkdown(parent, text) {
  const tokens = String(text || "").split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  for (const tok of tokens) {
    if (!tok) continue;
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      const strong = document.createElement("strong");
      strong.textContent = tok.slice(2, -2);
      parent.appendChild(strong);
    } else if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      const code = document.createElement("code");
      code.textContent = tok.slice(1, -1);
      parent.appendChild(code);
    } else {
      parent.appendChild(document.createTextNode(tok));
    }
  }
}

function renderChangelogSection(section, isSelected) {
  const wrap = document.createElement("section");
  wrap.className = `changelog-section${isSelected ? " selected" : ""}`;
  const head = document.createElement("div");
  head.className = "changelog-section-head";
  const h4 = document.createElement("h4");
  h4.textContent = section.heading;
  head.appendChild(h4);
  if (isSelected) {
    const pill = document.createElement("span");
    pill.className = "changelog-selected-pill";
    pill.textContent = t("Đang chọn", "Selected");
    head.appendChild(pill);
  }
  wrap.appendChild(head);

  const items = filterItemsByLanguage(section.items);
  if (items.length > 0) {
    const ul = document.createElement("ul");
    ul.className = "changelog-list";
    for (const item of items) {
      const li = document.createElement("li");
      renderInlineMarkdown(li, item);
      ul.appendChild(li);
    }
    wrap.appendChild(ul);
  }
  if (section.commit) {
    const commitEl = document.createElement("div");
    commitEl.className = "changelog-commit";
    renderInlineMarkdown(commitEl, section.commit);
    wrap.appendChild(commitEl);
  }
  return wrap;
}

async function loadReleaseNotes() {
  if (cachedReleaseNotes) return cachedReleaseNotes;
  for (const url of [
    `./releases/RELEASE_NOTES.md?t=${Date.now()}`,
    `https://raw.githubusercontent.com/dephia31/dpReader31/main/releases/RELEASE_NOTES.md?t=${Date.now()}`,
  ]) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const parsed = parseReleaseNotes(await res.text());
        if (parsed.length > 0) {
          cachedReleaseNotes = parsed;
          return parsed;
        }
      }
    } catch (_) {}
  }
  return [];
}

function renderSelectedVersionMeta(container) {
  if (!currentReleaseInfo) return;
  const box = document.createElement("div");
  box.className = "changelog-meta-box";
  const lines = [
    `${t("Phiên bản", "Version")}: ${currentReleaseInfo.version}`,
    currentReleaseInfo.edition ? `${t("Nhánh", "Edition")}: ${currentReleaseInfo.edition}` : null,
    currentReleaseInfo.size ? `${t("Dung lượng", "Size")}: ${(currentReleaseInfo.size / 1024 / 1024).toFixed(2)} MB (${currentReleaseInfo.size} bytes)` : null,
    currentReleaseInfo.sha256 ? `SHA-256: ${currentReleaseInfo.sha256}` : null,
  ].filter(Boolean);
  box.textContent = lines.join("\n");
  box.style.whiteSpace = "pre-line";
  container.appendChild(box);
}

async function renderChangelogBody() {
  if (!changelogModalBody) return;
  changelogModalBody.replaceChildren();
  const loading = document.createElement("p");
  loading.textContent = t("Đang tải changelog đầy đủ…", "Loading full changelog…");
  changelogModalBody.appendChild(loading);

  const sections = await loadReleaseNotes();
  const selectedVer = currentReleaseInfo?.version || document.getElementById("release-version")?.value || "";
  const selectedBase = baseVersionOf(selectedVer);

  changelogModalBody.replaceChildren();
  if (activeChangelogTab === "selected") {
    const match = selectedBase ? sections.find(s => s.baseVersion === selectedBase) : null;
    if (match) {
      changelogModalBody.appendChild(renderChangelogSection(match, true));
    } else if (currentReleaseInfo) {
      const rawNotes = english && currentReleaseInfo.notes_en ? currentReleaseInfo.notes_en : currentReleaseInfo.notes;
      const fallbackItems = String(rawNotes || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      changelogModalBody.appendChild(renderChangelogSection({
        baseVersion: selectedBase,
        heading: `dpReader ${selectedVer}`,
        items: fallbackItems.length ? fallbackItems : [t("Xem chi tiết phát hành trên GitHub Releases.", "See full details on GitHub Releases.")],
        commit: "",
      }, true));
    } else {
      const empty = document.createElement("p");
      empty.textContent = t("Chưa có thông tin changelog cho phiên bản này.", "No changelog is available for this version.");
      changelogModalBody.appendChild(empty);
    }
    renderSelectedVersionMeta(changelogModalBody);
    return;
  }

  if (sections.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = t("Không tải được nhật ký phát hành. Vui lòng mở GitHub Releases.", "Could not load release notes. Please check GitHub Releases.");
    changelogModalBody.appendChild(empty);
    return;
  }
  for (const section of sections) {
    changelogModalBody.appendChild(renderChangelogSection(section, Boolean(selectedBase && section.baseVersion === selectedBase)));
  }
}

function setChangelogTab(tab) {
  activeChangelogTab = tab;
  if (changelogTabSelected) {
    changelogTabSelected.classList.toggle("active", tab === "selected");
    changelogTabSelected.setAttribute?.("aria-selected", String(tab === "selected"));
  }
  if (changelogTabAll) {
    changelogTabAll.classList.toggle("active", tab === "all");
    changelogTabAll.setAttribute?.("aria-selected", String(tab === "all"));
  }
  void renderChangelogBody();
}

function closeChangelogModal() {
  if (!changelogModal) return;
  changelogModal.hidden = true;
  if (typeof document.body === "object" && document.body) document.body.style.overflow = "";
  releaseInfoBanner?.focus?.();
}

function openChangelogModal(tab = "selected") {
  if (!changelogModal) return;
  const selectedVer = currentReleaseInfo?.version || document.getElementById("release-version")?.value || "2.0.9-plus-vn";
  const selectedBase = baseVersionOf(selectedVer);
  const sizeText = currentReleaseInfo?.size ? ` · ${(currentReleaseInfo.size / 1024 / 1024).toFixed(2)} MB` : "";
  if (changelogModalSubtitle) changelogModalSubtitle.textContent = `v${selectedVer.replace(/^v/, "")}${sizeText}`;
  if (changelogGithubLink) {
    changelogGithubLink.href = selectedBase
      ? `https://github.com/dephia31/dpReader31/releases/tag/v${selectedBase}-vn`
      : "https://github.com/dephia31/dpReader31/releases";
  }
  changelogModal.hidden = false;
  if (typeof document.body === "object" && document.body) document.body.style.overflow = "hidden";
  setChangelogTab(tab);
  changelogCloseBtn?.focus?.();
}

if (typeof document.addEventListener === "function") {
  releaseInfoBanner?.addEventListener("click", () => openChangelogModal("selected"));
  releaseInfoBanner?.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openChangelogModal("selected");
    }
  });
  changelogTabSelected?.addEventListener("click", () => setChangelogTab("selected"));
  changelogTabAll?.addEventListener("click", () => setChangelogTab("all"));
  changelogCloseBtn?.addEventListener("click", closeChangelogModal);
  changelogDoneBtn?.addEventListener("click", closeChangelogModal);
  changelogModal?.addEventListener("click", e => {
    if (e.target === changelogModal) closeChangelogModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && changelogModal && !changelogModal.hidden) closeChangelogModal();
  });
}
