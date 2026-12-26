(() => {
  const url = new URL(window.location.href);
  const english = url.searchParams.get("lang") === "en";
  for (const language of ["vi", "en"]) {
    const link = document.getElementById(`language-${language}`);
    const destination = new URL(url);
    if (language === "en") destination.searchParams.set("lang", "en");
    else destination.searchParams.delete("lang");
    link.href = destination.href;
    if (english === (language === "en")) link.setAttribute("aria-current", "page");
  }

  if (!english) return;
  document.documentElement.lang = "en";
  const enTitle = "dpReader Web Flasher — Custom Firmware for Metalio Plus";
  const enDesc = "Flash dpReader custom firmware over USB right in your browser for Metalio Plus (ESP32-S31): crisp dpMetal E-Ink text, 5 offline dpVTTS voices, EPUB optimizer & Font Mixer.";
  const enUrl = "https://dpreader.pages.dev/?lang=en";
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
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.dataset.en;
  });
  document.querySelectorAll("[data-en-html]").forEach((el) => {
    el.innerHTML = el.dataset.enHtml;
  });
  document.querySelectorAll("[data-en-alt]").forEach((el) => {
    el.alt = el.dataset.enAlt;
  });
  document.querySelectorAll("[data-en-caption]").forEach((el) => {
    el.dataset.caption = el.dataset.enCaption;
  });
  const copy = new Map(Object.entries({
  "dpReader Web Flash — Nạp Firmware Máy Đọc Sách Metalio Plus": "dpReader Web Flasher — Custom Firmware for Metalio Plus",
  "dpReader — Firmware & Công Cụ Máy Đọc Sách Metalio Plus": "dpReader — Firmware & E-Ink Tools for Metalio Plus",
  "MỘT KẾT NỐI. MỘT KHỞI ĐẦU MỚI.": "USB FIRMWARE INSTALLER",
  "Sẵn sàng cho chương tiếp theo.": "Install or update dpReader",
  "Trình nạp & Nâng cấp Firmware trực tiếp qua cổng USB cho máy đọc sách Metalio Plus (ESP32-S31)": "Flash firmware over USB on the Metalio Plus e-reader (ESP32-S31)",
  "⚠️ Trình duyệt của bạn chưa hỗ trợ Web Serial. Vui lòng mở trang này trên Google Chrome, Microsoft Edge, Opera hoặc Brave.": "⚠️ This browser does not support Web Serial. Open this page in Chrome, Edge, Opera or Brave.",
  "✓ Trình duyệt hỗ trợ nạp Web Serial trực tiếp": "✓ Web Serial is available",
  "Kết nối máy đọc sách qua cáp USB Type-C": "Connect the e-reader over USB-C",
  "Cắm cáp USB Type-C nối máy đọc sách với máy tính, sau đó bấm nút bên dưới và chọn cổng kết nối.": "Connect the reader to your computer using a USB-C data cable, then click the button below and select its port.",
  "🔌 Kết Nối Thiết Bị": "🔌 Connect device",
  "✕ Ngắt Kết Nối": "✕ Disconnect",
  "Trạng thái": "Status",
  "Đã kết nối ✓": "Connected ✓",
  "Loại Chip": "Chip",
  "Địa chỉ MAC": "MAC address",
  "Đang đọc...": "Reading…",
  "Thiết bị": "Device",
  "Lựa chọn phiên bản Firmware": "Select Firmware Version",
  "Plus (Khuyến nghị)": "Plus (Recommended)",
  "Đầy đủ tính năng đọc sách, tủ sách, giao diện và đồng bộ; bổ sung thêm âm thanh, tai nghe Bluetooth, đọc sách AI offline (": "Full reading, library, theme, and sync experience; adds audio, Bluetooth headphones, offline AI voice reading (",
  ") và Trợ lý AI giọng nói (": ") and voice AI Assistant (",
  ").": ").",
  "Standard": "Standard",
  "Gọn nhẹ, tập trung trọn vẹn vào trải nghiệm đọc sách, tủ sách, giao diện, truyền sách Wi-Fi, đồng bộ KOSync / OPDS và lật trang Bluetooth; không bao gồm âm thanh,": "Lightweight and focused on reading, bookshelf, themes, Wi-Fi transfer, KOSync / OPDS sync, and Bluetooth page turners; excludes audio,",
  "và": "and",
  "Phiên bản để nạp:": "Version to install:",
  "2.4.3-vn — mới nhất": "2.4.3-vn — latest",
  "2.4.2-vn — bản chính thức trước": "2.4.2-vn — previous official release",
  "1.0.5-vn — mới nhất": "1.0.5-vn — latest",
  "1.0.4-vn — bản chính thức trước": "1.0.4-vn — previous release",
  "1.0.2-vn — mới nhất": "1.0.2-vn — latest",
  "1.0.1-vn — bản chính thức trước": "1.0.1-vn — previous release",
  "1.0.1-vn — mới nhất": "1.0.1-vn — latest",
  "1.0.0-vn — bản chính thức trước": "1.0.0-vn — previous release",
  "1.0.0-vn — mới nhất": "1.0.0-vn — latest",
  "2.4.1-vn — bản chính thức trước": "2.4.1-vn — previous release",
  "2.4.1-vn — mới nhất": "2.4.1-vn — latest",
  "2.4.0-vn — bản chính thức trước": "2.4.0-vn — previous release",
  "2.4.0-vn — mới nhất": "2.4.0-vn — latest",
  "2.3.7-vn — bản chính thức trước": "2.3.7-vn — previous release",
  "2.3.7-vn — mới nhất": "2.3.7-vn — latest",
  "2.3.6-vn — bản chính thức trước": "2.3.6-vn — previous release",
  "2.3.6-vn — mới nhất": "2.3.6-vn — latest",
  "2.3.5-vn — bản chính thức trước": "2.3.5-vn — previous release",
  "2.3.5-vn — mới nhất": "2.3.5-vn — latest",
  "2.3.4-vn — bản chính thức trước": "2.3.4-vn — previous release",
  "2.3.4-vn — mới nhất": "2.3.4-vn — latest",
  "2.3.2-vn — bản chính thức trước": "2.3.2-vn — previous release",
  "2.3.2-vn — mới nhất": "2.3.2-vn — latest",
  "2.3.1-vn — bản chính thức trước": "2.3.1-vn — previous release",
  "2.3.1-vn — mới nhất": "2.3.1-vn — latest",
  "2.3.0-vn — bản chính thức trước": "2.3.0-vn — previous release",
  "2.3.0-plus-vn — mới nhất": "2.3.0-plus-vn — latest",
  "2.3.0-vn — mới nhất": "2.3.0-vn — latest",
  "2.1.9-plus-vn — bản chính thức trước": "2.1.9-plus-vn — previous release",
  "2.1.9-vn — bản chính thức trước": "2.1.9-vn — previous release",
  "2.1.9-plus-vn — mới nhất": "2.1.9-plus-vn — latest",
  "2.1.9-vn — mới nhất": "2.1.9-vn — latest",
  "2.1.5-plus-vn — bản chính thức trước": "2.1.5-plus-vn — previous release",
  "2.1.5-vn — bản chính thức trước": "2.1.5-vn — previous release",
  "2.1.5-plus-vn — mới nhất": "2.1.5-plus-vn — latest",
  "2.1.5-vn — mới nhất": "2.1.5-vn — latest",
  "2.1.4-plus-vn — bản chính thức trước": "2.1.4-plus-vn — previous release",
  "2.1.4-vn — bản chính thức trước": "2.1.4-vn — previous release",
  "2.1.4-plus-vn — mới nhất": "2.1.4-plus-vn — latest",
  "2.1.4-vn — mới nhất": "2.1.4-vn — latest",
  "2.1.3-plus-vn — bản chính thức trước": "2.1.3-plus-vn — previous release",
  "2.1.3-vn — bản chính thức trước": "2.1.3-vn — previous release",
  "2.1.3-plus-vn — mới nhất": "2.1.3-plus-vn — latest",
  "2.1.3-vn — mới nhất": "2.1.3-vn — latest",
  "2.1.2-plus-vn — mới nhất": "2.1.2-plus-vn — latest",
  "2.1.1-plus-vn — bản chính thức trước": "2.1.1-plus-vn — previous release",
  "2.1.2-vn — mới nhất": "2.1.2-vn — latest",
  "2.1.1-vn — bản chính thức trước": "2.1.1-vn — previous release",
  "2.1.1-plus-vn — mới nhất": "2.1.1-plus-vn — latest",
  "2.1.0-plus-vn — bản chính thức trước": "2.1.0-plus-vn — previous release",
  "2.1.1-vn — mới nhất": "2.1.1-vn — latest",
  "2.1.0-vn — bản chính thức trước": "2.1.0-vn — previous release",
  "2.1.0-plus-vn — mới nhất": "2.1.0-plus-vn — latest",
  "2.0.9-plus-vn — bản chính thức trước": "2.0.9-plus-vn — previous release",
  "2.1.0-vn — mới nhất": "2.1.0-vn — latest",
  "2.0.9-vn — bản chính thức trước": "2.0.9-vn — previous release",
  "2.0.9-plus-vn — mới nhất": "2.0.9-plus-vn — latest",
  "2.0.8-plus-vn — bản chính thức trước": "2.0.8-plus-vn — previous release",
  "2.0.9-vn — mới nhất": "2.0.9-vn — latest",
  "2.0.8-vn — bản chính thức trước": "2.0.8-vn — previous release",
  "2.0.8-plus-vn — mới nhất": "2.0.8-plus-vn — latest",
  "2.0.7-plus-vn — bản chính thức trước": "2.0.7-plus-vn — previous release",
  "2.0.8-vn — mới nhất": "2.0.8-vn — latest",
  "2.0.7-vn — bản chính thức trước": "2.0.7-vn — previous release",
  "2.0.7-plus-vn — mới nhất": "2.0.7-plus-vn — latest",
  "2.0.6-plus-vn — bản chính thức trước": "2.0.6-plus-vn — previous release",
  "2.0.7-vn — mới nhất": "2.0.7-vn — latest",
  "2.0.6-vn — bản chính thức trước": "2.0.6-vn — previous release",
  "2.0.6-vn — mới nhất": "2.0.6-vn — latest",
  "2.0.5-vn — bản chính thức trước": "2.0.5-vn — previous release",
  "2.0.5-vn — mới nhất": "2.0.5-vn — latest",
  "2.0.4-vn — bản chính thức trước": "2.0.4-vn — previous release",
  "2.0.4-vn — mới nhất": "2.0.4-vn — latest",
  "2.0.3-vn — bản chính thức trước": "2.0.3-vn — previous release",
  "2.0.3-vn — mới nhất": "2.0.3-vn — latest",
  "2.0.2-vn — mới nhất": "2.0.2-vn — latest",
  "2.0.1-vn — bản chính thức trước": "2.0.1-vn — previous release",
  "2.0.0-vn — bản chính thức trước": "2.0.0-vn — previous release",
  "1.9.9-vn — bản chính thức trước": "1.9.9-vn — previous release",
  "1.9.8-vn — bản chính thức trước": "1.9.8-vn — previous release",
  "1.9.7-vn — bản chính thức trước": "1.9.7-vn — previous release",
  "1.9.6-vn — mới nhất": "1.9.6-vn — latest",
  "1.9.5-vn — bản chính thức trước": "1.9.5-vn — previous release",
  "1.9.4-vn — bản chính thức trước": "1.9.4-vn — previous release",
  "1.9.3-vn — bản chính thức trước": "1.9.3-vn — previous release",
  "1.9.1-vn — bản chính thức trước": "1.9.1-vn — previous release",
  "1.5.5-vn — mới nhất": "1.5.5-vn — latest",
  "1.5.9-vn — bản chính thức trước": "1.5.9-vn — previous release",
  "Tải ứng dụng cập nhật qua thẻ TF": "Download the microSD update",
  "Tải bản đầy đủ cho USB": "Download the full USB image",
  "Tải bộ cài USB cho máy tính": "Download the desktop USB installer",
  "Phiên bản đã chọn:": "Selected version:",
  "📋 Xem đầy đủ changelog ›": "📋 View full changelog ›",
  "NHẬT KÝ PHÁT HÀNH FIRMWARE": "FIRMWARE RELEASE NOTES",
  "Changelog đầy đủ": "Full Changelog",
  "Phiên bản đang chọn": "Selected version",
  "Tất cả phiên bản": "All versions",
  "Mở trên GitHub Releases ↗": "Open on GitHub Releases ↗",
  "Đóng": "Close",
  "Đang tải...": "Loading…",
  "Đang kiểm tra thông tin bản phát hành mới nhất từ máy chủ...": "Checking release information…",
  "Nạp từ file .bin trên máy tính": "Flash a local .bin file",
  "Xóa toàn bộ flash trong máy rồi ghi ảnh cài toàn phần từ 0x0. Thẻ SD giữ nguyên.": "Erases internal flash and writes a full installation image at 0x0. Preserves the SD card.",
  "Chọn tệp .bin:": "Select a .bin file:",
  "Địa chỉ Offset (Hex):": "Offset (hex):",
  "Tốc độ nạp (Baud Rate):": "Baud rate:",
  "921,600 baud (Tốc độ cao)": "921,600 baud (high speed)",
  "230,400 baud (Ổn định khi cáp dài)": "230,400 baud (more stable with long cables)",
  "115,200 baud (Khuyến nghị cho ESP32-S31)": "115,200 baud (recommended for ESP32-S31)",
  "Tiến hành nạp Firmware": "Flash firmware",
  "Bắt đầu nạp firmware": "Start flashing firmware",
  "Xác nhận trước khi nạp": "Before flashing",
  "Nạp firmware có thể làm mất thiết lập hoặc dữ liệu, khiến thiết bị không khởi động nếu chọn sai gói hoặc quá trình bị gián đoạn. Hãy sao lưu cấu hình ra thẻ SD và giữ kết nối USB ổn định.": "Flashing can erase settings or data. An incompatible image or an interruption can leave the device unable to boot. Back up settings to the SD card and keep USB connected.",
  "Tôi đã đọc, hiểu và tự chịu trách nhiệm về các rủi ro khi nạp firmware vào thiết bị của mình.": "I understand and accept the risks of flashing this device.",
  "Kết nối thiết bị và tích chấp nhận rủi ro để bắt đầu.": "Connect the device and accept the risks to continue.",
  "Tiến trình nạp": "Flash progress",
  "Sẵn sàng...": "Ready…",
  "Nhật ký giao tiếp Serial:": "Serial log:",
  "Xóa log": "Clear log",
  "Sẵn sàng kết nối thiết bị qua Web Serial...": "Ready to connect over Web Serial…",
  "💡 Hướng dẫn & Khắc phục sự cố": "💡 Troubleshooting",
  "Trường hợp máy tính không nhận cổng USB hoặc nạp báo lỗi:": "If the computer cannot see the USB port or flashing fails:",
  "Đưa máy vào chế độ BOOT (Download Mode) thủ công:": "Enter BOOT (download mode) manually:",
  "Giữ phím": "Hold the",
  "bên hông trong khi nhấn giữ phím": "side button while holding",
  "Nguồn": "Power",
  "khoảng 3-5 giây rồi nhả cả hai ra (hoặc giữ phím AI rồi cắm cáp USB vào máy tính).": "for 3–5 seconds, then release both. You can also hold AI while plugging in USB.",
  "Kiểm tra cáp USB Type-C:": "Check the USB-C cable:",
  "Đảm bảo sử dụng cáp Type-C có đủ 4 chân dữ liệu (Data cable), tránh dùng cáp chỉ sạc.": "Use a USB-C cable that supports data.",
  "Quyền truy cập cổng Serial:": "Serial port permissions:",
  "Trên Linux, bạn có thể cần thêm người dùng vào nhóm": "On Linux, you may need to add your user to the",
  "). Trên macOS và Windows, trình duyệt sẽ tự động xin quyền truy cập.": "). On macOS and Windows, the browser prompts for access.",
  "ỦNG HỘ PHÁT TRIỂN": "SUPPORT THE PROJECT",
  "Yêu thích dpReader? Mời tác giả ly cà phê ☕": "Enjoying dpReader? Buy me a coffee!",
  "dpReader hoàn toàn miễn phí. Một chút ủng hộ của bạn giúp duy trì trang web và ra mắt đều đặn các bản cập nhật mới.": "dpReader is completely free. Optional tips help keep the website running and bring regular updates your way.",
  "Ko-fi": "Support on Ko-fi",
  "Dự án": "Project",
  "· Firmware Metalio Plus (ESP32-S31) · Mã nguồn mở Apache-2.0": "· Firmware for Metalio Plus (ESP32-S31) · Apache-2.0",
  "Giao diện Home": "Home layouts",
  "Shadow · Khung cửa sổ": "Shadow · Window",
  "Shadow · Nắng chiều": "Shadow · Afternoon Sun",
  "Nhật Ký": "Journal",
  "Đầy đủ": "Full",
  "💬 Góp ý & Báo lỗi Firmware": "💬 Firmware Feedback & Bug Report",
  "Vui lòng nhập email để nhóm phát triển (dev) có thể phản hồi, trao đổi thêm hoặc gửi bản sửa lỗi. Nếu có thể, vui lòng đính kèm thêm log máy từ thẻ nhớ (": "Please enter your email so the developer can reply, follow up, or send fix updates. If possible, please also attach your device log from the microSD card (",
  "hoặc": "or",
  ") để dev kiểm tra nhanh và chính xác nhất.": ") for faster and more accurate troubleshooting.",
  "Chủ đề": "Category",
  "Báo lỗi": "Bug report",
  "Góp ý tính năng": "Feature suggestion",
  "Pin / Bluetooth BLE": "Battery / Bluetooth BLE",
  "Hiển thị / Đọc sách": "Display / Reader",
  "Phiên bản trên máy": "Firmware version",
  "Email nhận phản hồi * (bắt buộc — để dev liên hệ hỗ trợ & phản hồi kết quả)": "Reply email * (required — so the developer can follow up & send fix updates)",
  "Nội dung mô tả": "Description",
  "Đính kèm log máy từ thẻ nhớ (nếu có thể, vui lòng đính kèm để xử lý nhanh hơn)": "Attach device log from microSD (please attach if possible for faster diagnosis)",
  "💡 Cách lấy log: vào": "💡 How to get logs: open",
  "Cài đặt → Bảo trì - Báo lỗi → Xuất nhật ký ra thẻ nhớ": "Settings → Maintenance → Export log to SD",
  "để lấy": "for",
  ", hoặc đính kèm file trong thư mục": ", or attach files from",
  "trên thẻ nhớ.": "on your microSD card.",
  "Gửi góp ý / báo lỗi": "Send feedback / report",
  "DPVTTS OFFLINE & TRỢ LÝ AI": "DPVTTS OFFLINE & AI ASSISTANT",
  "🔊 Tải bộ giọng đọc Voices & Hướng dẫn cài đặt AI": "🔊 Download Voices Pack & AI Setup Guide",
  "Tải trọn bộ 5 giọng đọc Tiếng Việt & Việt–Anh cùng 8 ngôn ngữ TTS quốc tế chạy offline trên máy, danh sách 7 gói ngôn ngữ giao diện và hướng dẫn cài API Key cho Trợ lý AI.": "Download 5 Vietnamese & VI–EN voices plus 8 foreign offline TTS languages, 7 UI language packs, and step-by-step AI Assistant API key guides.",
  "⬇ Tải trọn bộ Voices (.zip · 13.22 MB)": "⬇ Download Full Voices Pack (.zip · 13.22 MB)",
  "📖 Hướng dẫn làm Voices & Cài API AI →": "📖 Voices & AI API Guide →",
  "Tải lẻ nhanh:": "Quick single files:",
  "Ngọc Hà — Việt–Anh (2.5 MB)": "Ngoc Ha — VI–EN (2.5 MB)",
  "Minh Anh — Việt–Anh (2.5 MB)": "Minh Anh — VI–EN (2.5 MB)",
  "Quốc Bảo — Việt–Anh (2.5 MB)": "Quoc Bao — VI–EN (2.5 MB)",
  "Emma — Tiếng Anh (2.5 MB)": "Emma — English (2.5 MB)",
  "dpVoice — Việt–Anh (2.5 MB)": "dpVoice — VI–EN (2.5 MB)",
  "Từ điển Anh lex_en.bin (1.8 MB)": "English Lexicon lex_en.bin (1.8 MB)",
  "Giọng nước ngoài (8 ngôn ngữ) →": "Foreign voices (8 languages) →"
}));
  // Translate text nodes without replacing controls or changing firmware URLs.
  const nodes = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) {
    const node = nodes.currentNode;
    if (node.parentElement.closest("script, style")) continue;
    const value = node.nodeValue.trim();
    const translation = copy.get(value);
    if (translation !== undefined) node.nodeValue = node.nodeValue.replace(value, translation);
  }
  document.querySelectorAll("[data-vi-only]").forEach((el) => { el.hidden = true; });
  document.getElementById("language-switch").setAttribute("aria-label", "Page language");
  const voicesGuideLink = document.getElementById("voices-guide-link");
  if (voicesGuideLink) voicesGuideLink.href = "./voices.html?lang=en";
  const voicesForeignPill = document.getElementById("voices-foreign-pill");
  if (voicesForeignPill) voicesForeignPill.href = "./voices.html?lang=en#foreign-voices";
  const langsGuideLink = document.getElementById("langs-guide-link");
  if (langsGuideLink) langsGuideLink.href = "./voices.html?lang=en#ui-languages";
  const ttsIntlGuideLink = document.getElementById("tts-intl-guide-link");
  if (ttsIntlGuideLink) ttsIntlGuideLink.href = "./voices.html?lang=en#foreign-voices";
  for (const [id, dest] of [
    ["nav-voices", "./voices.html?lang=en"],
    ["nav-epub-tools", "./epub-tools.html?lang=en"],
    ["nav-lockscreen", "./lockscreen.html?lang=en"],
    ["nav-font-mixer", "./font-mixer.html?lang=en"],
    ["tool-epub-link", "./epub-tools.html?lang=en"],
    ["tool-lockscreen-link", "./lockscreen.html?lang=en"],
    ["tool-font-mixer-link", "./font-mixer.html?lang=en"],
  ]) {
    const el = document.getElementById(id);
    if (el) el.href = dest;
  }
  const fbVer = document.getElementById("fb-version");
  const fbEmail = document.getElementById("fb-email");
  const fbMsg = document.getElementById("fb-message");
  if (fbVer) fbVer.placeholder = "e.g. 2.4.3-vn";
  if (fbEmail) fbEmail.placeholder = "name@example.com";
  if (fbMsg) fbMsg.placeholder = "Describe the issue or share your suggestion…";
})();
