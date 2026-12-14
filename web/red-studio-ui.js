/* Red Studio · Interactive Showcase, Feature Gallery, Lightbox & Edition Quick-Select */
(() => {
  const SHOWCASE_DATA = {
    "shadow-window": {
      img: "assets/home-shadow-window.webp",
      titleVi: "Shadow Home · Khung cửa sổ (Mặc định)",
      titleEn: "Shadow Home · Window Light (Default)",
      descVi: "Giao diện mặc định trên bản Đầy đủ và Plus: nền tĩnh lưu cache PSRAM cho tốc độ quay về Home tức thì, ánh sáng khung cửa sổ dịu mắt, hiển thị ngày giờ song ngữ và dãy sách đọc gần đây.",
      descEn: "Default Home layout on Standard and Plus: PSRAM-cached static background for instant transitions, soft window-frame lighting, bilingual date header, and recent books strip.",
      chipsVi: ["Nền tĩnh PSRAM", "Ánh sáng cửa sổ", "Sách đọc gần đây", "Dock 4 tab"],
      chipsEn: ["PSRAM Static Cache", "Window Light", "Recent Books", "4-Tab Dock"]
    },
    "shadow-sunset": {
      img: "assets/home-shadow-sunset.webp",
      titleVi: "Shadow Home · Nắng chiều",
      titleEn: "Shadow Home · Afternoon Sun",
      descVi: "Biến thể Shadow tập trung vào tiến độ cỡ lớn, tổng số sách đã đọc xong (>= 99,99%) và khối trích dẫn chữ ký cá nhân theo phong cách tối giản.",
      descEn: "Shadow variant highlighting large reading percentage, finished book counter (>= 99.99%), and your personal status quote block.",
      chipsVi: ["Đếm sách hoàn thành", "Chữ ký trích dẫn", "Tiến độ cỡ lớn", "Bóng đổ mềm"],
      chipsEn: ["Completed Counter", "Status Quote", "Large Progress", "Soft Shadow"]
    },
    journal: {
      img: "assets/home-journal.webp",
      titleVi: "Giao diện Nhật Ký (Journal)",
      titleEn: "Journal Home",
      descVi: "Thiết kế kiểu sổ nhật ký đọc sách với lịch ngày trên đầu trang, thẻ Đọc tiếp nền đen tương phản cao, 4 ô tiện ích nhanh và thanh dock pill đen nổi.",
      descEn: "Reading-journal style with date badge, high-contrast Continue Reading card, 4 quick utility buttons, and floating pill dock.",
      chipsVi: ["Lịch ngày đầu trang", "4 ô Tiện ích", "Thẻ Tủ sách nổi", "Dock pill đen"],
      chipsEn: ["Date Badge", "4 Quick Utilities", "Shelf Preview Card", "Floating Pill Dock"]
    },
    full: {
      img: "assets/home-full.webp",
      titleVi: "Giao diện Đầy đủ (Dashboard & Tiện ích)",
      titleEn: "Full Home (Dashboard & Shortcuts)",
      descVi: "Trang chủ đa năng với thẻ Đọc tiếp, vòng mục tiêu phút đọc hôm nay, lưới 4 ô Tiện ích tùy biến (14 shortcut + ghim Mini-App trực tiếp) và dải sách đọc gần đây.",
      descEn: "All-in-one dashboard with Continue Reading card, daily reading goal ring, 4 customizable shortcut slots (14 actions + pinned Mini-Apps), and recent books strip.",
      chipsVi: ["Vòng mục tiêu ngày", "4 ô Tiện ích ghim", "Hồ sơ & Avatar", "Sách đọc gần đây"],
      chipsEn: ["Daily Goal Ring", "4 Pinned Utilities", "Profile & Avatar", "Recent Books"]
    },
    "new": {
      img: "assets/home-new.webp",
      titleVi: "New Home (Tối giản tập trung)",
      titleEn: "New Home (Focused Minimal)",
      descVi: "Đưa cuốn sách đang đọc ra chính giữa màn hình cùng nút Đọc tiếp nổi bật và dải chấm tiến độ 7 ngày trong tuần. Vuốt lên mở menu nhanh Mở sách / Truyền file / OPDS.",
      descEn: "Centers your current book with a prominent Continue Reading pill and a 7-day reading streak bar. Swipe up for quick Library, Transfer, and OPDS actions.",
      chipsVi: ["Bìa sách trung tâm", "Chuỗi đọc 7 ngày", "Tùy biến hiển thị", "Vuốt mở menu nhanh"],
      chipsEn: ["Centered Cover", "7-Day Streak", "Customizable View", "Swipe Quick Menu"]
    },
    love: {
      img: "assets/home-love-book.webp",
      titleVi: "I Love Book (Cổ điển không kệ sách)",
      titleEn: "I Love Book (Classic Direct Reader)",
      descVi: "Giữ trọn phong cách cổ điển tối giản: mở máy là đọc tiếp ngay, trình duyệt thư mục sách gọn nhẹ, không kệ sách phức tạp và dock đáy 2 nút thanh thoát.",
      descEn: "Classic distraction-free layout: jump straight into your book, lightweight folder browser, no heavy shelf chrome, and a clean 2-button bottom dock.",
      chipsVi: ["Vào đọc tức thì", "Duyệt thư mục gọn", "Dock 2 nút", "Chống phân tâm"],
      chipsEn: ["Direct-to-Reader", "Simple Folder Picker", "2-Button Dock", "Distraction-Free"]
    },
    library: {
      img: "assets/feature-library.webp",
      titleVi: "Tủ sách & Thống kê đọc chi tiết",
      titleEn: "Bookshelf & Reading Statistics",
      descVi: "Quét 1 lần lưu cache bền vững vào bộ nhớ máy & thẻ nhớ, hỗ trợ 4 kiểu kệ, nhãn Đã hoàn thành đồng bộ với Readest, lọc theo Tác giả/Thư mục và biểu đồ thời gian đọc 30 ngày.",
      descEn: "Scan once with persistent shelf cache, 4 layout styles, Completed badges synced with Readest, Author/Folder filters, and 30-day reading time charts.",
      chipsVi: ["4 kiểu Tủ sách", "Nhãn Đã hoàn thành", "Quản lý hàng loạt", "Biểu đồ Streak 30 ngày"],
      chipsEn: ["4 Shelf Styles", "Completed Badge", "Bulk Management", "30-Day Streak Chart"]
    }
  };

  const isEn = () => document.documentElement.lang === "en";

  /* 1. Showcase Tabs */
  const showcaseTabs = Array.from(document.querySelectorAll("[data-showcase-tab]"));
  const showcaseImg = document.getElementById("showcase-active-img");
  const showcaseTitle = document.getElementById("showcase-active-title");
  const showcaseDesc = document.getElementById("showcase-active-desc");
  const showcaseChips = document.getElementById("showcase-active-chips");

  const applyShowcase = (key) => {
    const item = SHOWCASE_DATA[key];
    if (!item || !showcaseImg) return;
    const en = isEn();
    showcaseTabs.forEach((btn) => {
      const active = btn.dataset.showcaseTab === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    showcaseImg.src = item.img;
    showcaseImg.alt = en ? item.titleEn : item.titleVi;
    showcaseImg.dataset.caption = en ? item.titleEn : item.titleVi;
    if (showcaseTitle) showcaseTitle.textContent = en ? item.titleEn : item.titleVi;
    if (showcaseDesc) showcaseDesc.textContent = en ? item.descEn : item.descVi;
    if (showcaseChips) {
      const list = en ? item.chipsEn : item.chipsVi;
      showcaseChips.innerHTML = list.map((c) => `<span>${c}</span>`).join("");
    }
  };

  showcaseTabs.forEach((btn) => {
    btn.addEventListener("click", () => applyShowcase(btn.dataset.showcaseTab));
  });
  if (showcaseTabs.length) applyShowcase("shadow-window");

  /* 2. Feature paired-image switcher (e.g. Library/Stats, Readest/Lunar) */
  document.querySelectorAll("[data-swap-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.swapTarget);
      if (!target) return;
      target.src = btn.dataset.swapSrc;
      const cap = isEn() ? (btn.dataset.swapCaptionEn || btn.dataset.swapCaptionVi) : btn.dataset.swapCaptionVi;
      if (cap) {
        target.alt = cap;
        target.dataset.caption = cap;
      }
      const group = btn.closest(".feature-media-col");
      if (group) {
        group.querySelectorAll("[data-swap-target]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
      }
    });
  });

  /* 3. Image Lightbox */
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const openLightbox = (img) => {
    if (!lightbox || !lightboxImg || !img) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "";
    if (lightboxCap) {
      lightboxCap.textContent = img.dataset.caption || img.alt || "";
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
      openLightbox(img);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* 4. Quick-select Edition CTA -> #firmware-edition + scroll to #flasher */
  const editionSelect = document.getElementById("firmware-edition");
  const flasherSection = document.getElementById("flasher");
  document.querySelectorAll("[data-pick-edition]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ed = btn.dataset.pickEdition;
      if (editionSelect && (ed === "standard" || ed === "plus")) {
        editionSelect.value = ed;
        editionSelect.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (flasherSection) {
        flasherSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
