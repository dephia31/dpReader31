## dpReader 1.0.5 · Metalio 4 (ESP32-S3)

- **Khắc phục triệt để hiện tượng màn hình bị xám dần** — Giữ nền trang đọc sách, màn hình chính và màn hình khóa luôn trắng sạch, ổn định lâu hơn cả khi để yên máy chờ hay khi đổi qua lại các kiểu nét chữ.
- **Nâng cấp kiểu chữ B/W sắc nét dày đều và mượt hơn** — Nét chữ đậm rõ, đường cong tròn trịa, giảm răng cưa và hiển thị dấu tiếng Việt gọn gàng hơn hẳn.
- **Mở sách, vào menu đọc sách và tắt Cài đặt nhanh êm dịu hơn** — Bỏ chuỗi nháy đen kéo dài khi mở sách và loại bỏ tình trạng nháy đen thừa khi mở menu hay đóng Cài đặt nhanh.
- **Fixed gradual screen graying everywhere** — Keeps reading pages, Home, and Lock screens crisp and white when left idle or after switching text styles.
- **Upgraded Sharp B/W text for fuller, smoother strokes** — Delivers bolder, more even letterforms with smoother curves, reduced jagged edges, and cleaner Vietnamese accents.
- **Calmer book opening, reader menus, and Quick Settings** — Replaced the long multi-flash strobe when opening books with a single smooth refresh and eliminated unnecessary black flashes when using reader menus or closing Quick Settings.

## dpReader 1.0.4 · Metalio 4 (ESP32-S3)

- **Sửa lỗi báo thiếu bộ nhớ khi kiểm tra cập nhật qua Wi-Fi** — Giải phóng thêm nhiều bộ nhớ trống cho hệ thống, giúp kiểm tra và tải cập nhật OTA, mở Kho tiện ích (dpStore), tải font, tải ngôn ngữ, trợ lý AI và truyền sách qua Wi-Fi chạy mượt mà, ổn định hơn hẳn.
- **Giữ tốc độ Wi-Fi nhanh và ổn định khi tải** — Tối ưu kết nối mạng trong lúc tải cập nhật và tải sách để vừa nhanh vừa không bị hụt bộ nhớ.
- **Cân chỉnh lại bố cục màn hình Cập nhật hệ thống** — Tách rõ khoảng cách giữa mục *Phiên bản hiện tại* và *Giới thiệu Firmware* để dễ nhìn hơn.
- **Fixed out-of-memory error during Wi-Fi OTA update checks** — Freed substantial working memory across the system so checking and downloading OTA updates, browsing dpStore, downloading fonts/languages, using AI, and transferring books over Wi-Fi run smoothly and reliably.
- **Fast, steady Wi-Fi downloads without memory pressure** — Tuned active network sessions so downloads stay quick without running low on memory.
- **Cleaner System Update header spacing** — Improved horizontal spacing between *Current version* and *About Firmware* on the System Update card.

## dpReader 1.0.3 · Metalio 4 (ESP32-S3)

- **Chữ đọc sách mịn, đều nét hơn & thêm kiểu chữ Beauty Slow** — Nâng cấp cách hiển thị chữ trong trình đọc để nét chữ đậm đều, khoảng cách chữ tự nhiên và dễ đọc hơn (đặc biệt với các phông sách như Bookerly), đồng thời bổ sung tùy chọn kiểu chữ **Beauty Slow** siêu mịn cho những ai ưu tiên độ đẹp tối đa.
- **Khắc phục lỗi xám màn hình khi để yên & bỏ nháy lặp khi mở sách** — Trang sách giữ nền trắng sạch ổn định ngay cả khi dừng đọc lâu; mở máy từ chế độ ngủ vào thẳng sách hoặc mở sách từ Trang chủ nay chuyển trang gọn gàng, không còn nháy trắng đen nhiều lần.
- **Ưu tiên hiển thị đúng tên sách theo thông tin bên trong sách** — Toàn bộ Trang chủ, Tủ sách, thanh tiêu đề trình đọc và Màn hình khóa tự động lấy đúng tựa sách bên trong tệp thay vì chỉ hiện tên tệp thô (vẫn giữ tên bạn đã tự đổi).
- **Tăng tốc độ Wi-Fi & gọn gàng Menu thao tác nhanh** — Tối ưu kết nối Wi-Fi giúp tải cập nhật, truyền sách và tải tiện ích nhanh, ổn định hơn; loại bỏ các mục chỉnh đèn nền không dùng trên Metalio 4 và sắp xếp lại lưới nút Quick Menu cân đối hơn.
- **Smoother reading text & new Beauty Slow text style** — Improved book text rendering with more even strokes and natural letter spacing (especially noticeable on serif fonts like Bookerly), plus a new **Beauty Slow** style for maximum visual smoothness.
- **Fixed idle screen graying & eliminated repeated flashes** — Reading pages stay crisp and white even when left idle, and waking straight into a book or opening a book from Home now refreshes cleanly without repeated black-and-white flashing.
- **Shows real book titles everywhere** — Home, Bookshelf, the reader bar, and the Lock screen now prioritize each book's embedded title instead of the raw filename (while preserving any custom name you set).
- **Faster Wi-Fi & cleaner Quick Menu** — Boosted Wi-Fi speed and stability for updates, book transfers, and mini-app downloads; removed unused frontlight controls on Metalio 4 and balanced the Quick Menu grid.

## dpReader 1.0.2 · Metalio 4 (ESP32-S3)

- **Cập nhật thông tin Giới thiệu Firmware cho Metalio 4** — Hiển thị chính xác tên dòng máy Metalio 4 và danh sách tính năng dành riêng cho màn hình 3.97 inch nhỏ gọn.
- **Sẵn sàng kiểm tra nâng cấp OTA qua Wi-Fi** — Cho phép nâng cấp trực tiếp từ bản 1.0.1 lên 1.0.2 ngay trên máy mà không cần cắm cáp USB.
- **Updated About Firmware details for Metalio 4** — Shows accurate Metalio 4 model branding and feature details tailored to the compact 3.97-inch reader.
- **Ready for live Wi-Fi OTA update testing** — Enables direct over-the-air upgrades from 1.0.1 to 1.0.2 right on the device without a USB cable.

## dpReader 1.0.1 · Metalio 4 (ESP32-S3)

- **Bật cập nhật OTA trực tiếp qua Wi-Fi** — Giờ đây bạn có thể kiểm tra và nâng cấp phiên bản mới ngay trong *Cài đặt → Cập nhật hệ thống* mà không cần cắm cáp vào máy tính.
- **Kênh cập nhật riêng an toàn cho Metalio 4** — Tự động kiểm tra đúng phiên bản dành riêng cho Metalio 4, xác minh toàn vẹn trước khi cài đặt và tự giữ nguyên bản hiện tại nếu mạng bị gián đoạn.
- **Enabled direct Wi-Fi OTA updates** — Check for and install future updates right from *Settings → System Update* without needing a USB cable.
- **Dedicated, safe Metalio 4 update channel** — Verifies every download specifically for Metalio 4 and safely keeps your current firmware if the connection drops.

## dpReader 1.0.0 · Metalio 4 (ESP32-S3)

- **Phiên bản chính thức đầu tiên dành riêng cho Metalio 4 (3.97 inch)** — Tối ưu trọn vẹn cho màn hình 3.97 inch nhỏ gọn, mang trải nghiệm đọc sách tiếng Việt mượt mà và ổn định.
- **Hiển thị chữ sắc nét, ảnh bìa rõ ràng & chuyển trang nhanh** — Tinh chỉnh hiển thị chữ đều nét khi đọc sách, làm mới chuyển mục nhanh và dịu mắt hơn, hạn chế tối đa nháy màn hình khi mở menu hay cài đặt nhanh.
- **Đầy đủ giao diện Trang chủ, Tủ sách & kho tiện ích** — Hỗ trợ đầy đủ các giao diện Trang chủ (Shadow, Sơn Thủy, Nhật ký, I Love Book), hiển thị ảnh bìa sách, truyền sách Wi-Fi/USB, đồng bộ tiến độ đọc, Trợ lý AI và kho tiện ích mở rộng.
- **Hỗ trợ nạp trực tiếp qua Web Flash** — Tự nhận diện đúng máy Metalio 4 khi cắm cáp USB vào máy tính, cài đặt dễ dàng và tránh nạp nhầm phiên bản máy khác.
- **First official release dedicated to Metalio 4 (3.97-inch)** — Tailored specifically for the compact 3.97-inch display with a smooth, reliable reading experience.
- **Crisp text, clear book covers & faster page navigation** — Refined even text rendering for comfortable reading, faster and calmer transitions across tabs and menus, and minimal flicker when opening Quick Settings.
- **Full Home styles, Bookshelf & companion features** — Includes all Home layouts (Shadow, Sơn Thủy, Journal, I Love Book), book covers, Wi-Fi/USB transfer, reading sync, AI Assistant, and mini-apps.
- **Direct Web Flash support** — Automatically detects Metalio 4 over USB for easy browser installation without risking cross-model mistakes.

## dpReader 2.4.2 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Kiểu chữ mới `dpMetal Core Fast` (mặc định khi cài mới)** — Cân bằng giữa lật trang êm mắt, chữ đen rõ nét và ít lưu bóng mờ hơn. Menu *Kiểu nét chữ* cũng được thu gọn còn 4 lựa chọn dễ dùng (`dpMetal Core`, `dpMetal Core Fast`, `dpMetal`, `dpMetal spBold`); máy đang dùng kiểu cũ đã bỏ sẽ tự chuyển về `dpMetal Core`.
- **Giảm bóng mờ & chuyển về Trang chủ dịu mắt hơn** — `dpMetal Core` xóa chữ cũ sạch hơn sau mỗi lần lật trang. Khi thoát từ trình đọc về giao diện *Shadow Home*, màn hình chuyển mượt và bớt nháy hơn hẳn.
- **Thanh trên và dưới trình đọc `Nhỏ gọn`, hết nháy** — Chữ, biểu tượng và thanh tiến độ được thu gọn, sắc nét để bạn tập trung đọc hơn mà không đổi số trang. Có thể chuyển lại giữa *Nhỏ gọn* và *Đầy đủ* trong *Thanh trạng thái & Chân trang*, đồng thời khắc phục tình trạng thanh dưới nháy nhẹ khi lật trang.
- **Hiệu chuẩn màn hình dễ dàng và ổn định hơn** — Khi mở mục *Hiệu chuẩn màn hình*, máy tự kiểm tra mức gốc xuất xưởng (trên các máy có hỗ trợ) để làm mốc tham chiếu. Tính năng *Tự đo* cũng lấy nhiều lần đo và lọc bớt sai lệch để gợi ý ổn định hơn.
- **New `dpMetal Core Fast` text style (default for new installs)** — Balances gentle page turns, crisp dark text, and reduced ghosting. The *Text Style* menu is now streamlined to 4 clear options (`dpMetal Core`, `dpMetal Core Fast`, `dpMetal`, `dpMetal spBold`), and older removed selections automatically switch to `dpMetal Core`.
- **Cleaner pages & calmer return to *Shadow Home*** — `dpMetal Core` clears previous text more thoroughly on each turn, and leaving a book for *Shadow Home* now refreshes more smoothly with noticeably less flashing.
- **Compact, flicker-free reader bars** — The header, footer, and progress line are slimmer and crisper so you can stay focused without changing pagination. You can switch between *Compact* and *Full* in *Status & Footer*, and stray footer flashes during page turns are fixed.
- **Easier, steadier screen calibration** — Opening *Screen Calibration* automatically checks the factory reference value (on supported units), and *Auto measure* averages multiple readings to filter out spikes for steadier suggestions.

## dpReader 2.4.1 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Hiển thị `dpMetal Core` mịn, đều nét và giảm bóng mờ toàn hệ thống** — Tối ưu cách dựng chữ `dpMetal Core` (tắt làm phồng thân chữ nhân tạo, căn lưới nét dọc sắc gọn, khắc phục lỗi chữ `i` bị mập trên Merriweather) và đồng bộ lõi đen `16B` cho cả giao diện lẫn `dpMetal Core`, giúp nền trắng trong hơn, giảm hạt mực li ti và bóng mờ cũ.
- **Khôi phục VCOM mặc định `1650 mV` & cải thiện Tự đo VCOM** — Đưa mức VCOM mặc định trên Metalio 4.7 về `1650 mV`, cộng bù quang học cho tính năng **Tự đo VCOM** và bổ sung hướng dẫn tinh chỉnh `±50 mV` trực tiếp ở tab **Bóng mờ**.
- **Mini-App WebDAV mới, phân loại tab `dpStore` & hỗ trợ OPDS lớn** — Bổ sung ứng dụng **WebDAV** trên **dpStore** (hỗ trợ nhiều máy chủ HTTP/HTTPS, duyệt thư mục lớn và tải trực tiếp sách về thẻ nhớ), chia tab danh mục (`Đọc sách` / `Trò chơi`) trong **dpStore**, và mở rộng trình duyệt OPDS đọc tới `512` mục không bị cắt trang.
- **Bàn phím lớn dễ bấm (Telex/EN), Highlight kiểu Kobo & firmware nhẹ hơn** — Mở rộng kích thước phím kèm nút chuyển nhanh **Telex / EN** khi gõ tiếng Việt, đổi tô sáng sang dải băng kiểu Kobo kết hợp gạch chân rõ nét, và tối ưu bảng tra ngôn ngữ theo ID giúp giải phóng thêm hơn `70 KB` bộ nhớ.
- **Refined `dpMetal Core` rendering & cleaner UI/reader ink balance** — Removed artificial stem bloating and enabled vertical-stem grid snapping (fixes bloated `i` on Merriweather), unified the `16B` black core across UI and `dpMetal Core` with cliff-free 14-level anti-aliasing for cleaner whites and less ghosting and background grain.
- **Restored `1650 mV` default VCOM & calibrated auto-measure** — Restored the Metalio 4.7 default VCOM to `1650 mV`, added optical compensation to TPS65185 auto-measure, and updated the Calibration screen with clearer `±50 mV` Ghosting tab guidance.
- **New WebDAV mini-app, `dpStore` category tabs & large OPDS feeds** — Added the **WebDAV** mini-app in **dpStore** (multi-server HTTP/HTTPS, large folder browsing, direct downloads to microSD), added category tabs (`Reading` / `Game`) in **dpStore**, and expanded OPDS feed parsing up to `512` entries without truncation.
- **Larger Telex/EN keyboard, Kobo-style highlights & slimmer firmware** — Enlarged on-screen keys with a quick **Telex / EN** toggle for Vietnamese input, upgraded highlights to a Kobo-style ribbon with an underline, and switched UI lookups to indexed IDs saving over `70 KB` of flash.

## dpReader 2.4.0 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Chế độ chữ mới `dpMetal` & `dpMetal Solid`, vẫn giữ mặc định `dpMetal Core`** — Bổ sung 2 kiểu nét chữ mới với thuật toán xóa bóng mờ không nháy trắng màn hình, giữ nguyên tốc độ lật trang, độ đậm nét và hiệu ứng đóng menu êm ái; vẫn giữ mặc định **`dpMetal Core`** ở vị trí đầu để bạn tự do lựa chọn.
- **Chống bạc màu chữ Tủ sách & mượt mà khi mở mục lục** — Cải thiện độ đậm chữ và bìa sách khi duyệt nhiều trang **Tủ sách**; tối ưu tốc độ mở mục lục (TOC) phản hồi nhanh hơn.
- **Màn hình cập nhật OTA "Trà Nóng & Trang Sách"** — Làm mới giao diện cập nhật OTA và thẻ nhớ toàn màn hình (ẩn thanh trạng thái và thanh dock), cân đối lại logo `dpReader`, minh họa tách trà trên chồng sách, thanh tiến độ và nút hủy.
- **Tăng kích thước nút Làm mới trong `dpStore`** — Mở rộng kích thước hiển thị và vùng chạm góc trên phải của nút **Làm mới** trong Kho tiện ích để bấm dễ dàng và chính xác hơn.
- **Ổn định hệ thống & hoàn thiện 7 gói ngôn ngữ** — Khắc phục lỗi khôi phục sao lưu cũ sai mặc định nét chữ, xử lý nút nguồn/Back khi tải OTA, tối ưu độ mượt lật trang Tủ sách và quét mục lục, đồng thời bổ sung đầy đủ 64 chuỗi dịch còn thiếu cho cả 7 ngôn ngữ.
- **New `dpMetal` & `dpMetal Solid` text modes (`dpMetal Core` stays default)** — Adds two flash-free anti-ghosting text modes that keep the same page-turn speed, stroke weight, and smooth menu close while keeping **`dpMetal Core`** as the default at the top of Font Settings.
- **Prevents Bookshelf text fading & faster TOC opening** — Keeps text and covers crisp across Bookshelf pages and noticeably speeds up opening the Table of Contents.
- **"Tea & Books" full-screen OTA update screen** — Redesigns online OTA and SD card update screens without the status bar or bottom dock, featuring a balanced `dpReader` logo, teacup-on-books artwork, progress card, and cancel button.
- **Larger Refresh button & touch target in `dpStore`** — Enlarges both the visual pill and top-right touch hitbox of the **Refresh** button in the Mini-App Store for easier tapping.
- **Stability fixes & complete 7-language translations** — Fixes legacy backup text-mode fallback, OTA hardware Back handling, shelf page-turn responsiveness, and adds 64 missing translations across all 7 bundled language packs.

## dpReader 2.3.9 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Bạn đồng hành màn hình chính biết trò chuyện & mở nhanh `dpPet`** — Thú cưng trên màn hình chính hiện bong bóng lời thoại vui theo khung giờ khi chạm hoặc khi quay về từ trang đọc sách (có công tắc bật/tắt trong *Cài đặt → Màn hình chính*); nhấn giữ vào thú cưng để mở thẳng trò chơi **dpPet**.
- **Lịch Âm giao diện Hoàng Lịch mới** — Thiết kế lại hoàn toàn trang **Hôm nay** theo kiểu tờ lịch bloc treo tường khung sắc nét và lịch tháng khung liền đồng bộ, mở thẳng tờ lịch hôm nay ngay khi vào ứng dụng.
- **Mở rộng kho Mini-App: Google Drive, Kho Game & Nuôi Thú cưng (`dpPet`)** — Hỗ trợ tải sách trực tiếp từ Google Drive về thẻ nhớ qua mã QR, bộ trò chơi giải trí nhẹ nhàng và game nuôi thú cưng nhiều hình ảnh, hoạt ảnh, vật phẩm trang trí; tự động sao lưu và khôi phục tiến trình game trên thẻ nhớ.
- **Trải nghiệm Mini-App mượt mà & thông minh hơn** — Chạm trực tiếp vào thẻ ứng dụng để mở ngay, vuốt từ mép trái để quay lại, và tự động kiểm tra hiển thị thông báo nổi nhỏ khi có phiên bản Mini-App mới mà không gây giật lag.
- **Sửa lỗi phần trăm pin dừng ở 90–94% khi sạc đầy** — Khắc phục tình trạng đồng hồ pin cập nhật chậm hoặc dừng ở mức 90–94% dù đã cắm sạc đầy, giúp hiển thị 100% chính xác và ổn định hơn.
- **Interactive Home companion speech & quick `dpPet` shortcut** — Your Home screen companion now shows playful time-of-day speech bubbles on tap or when returning from a book (toggleable in *Settings → Home screen*); long-press the companion to jump straight into **dpPet**.
- **Redesigned Lunar Calendar** — Refreshed **Today** view styled like a classic wall bloc calendar paired with a unified full-frame month calendar, now opening straight to today's card on launch.
- **New Mini-Apps: Google Drive, Games Hub & Virtual Pet (`dpPet`)** — Download books from Google Drive to the microSD card via QR pairing, unwind with classic mini-games, or raise a virtual pet with outfits, animations, and decor; game progress backs up and restores automatically on the microSD card.
- **Smoother, smarter Mini-App experience** — Tap anywhere on a mini-app card to launch it, swipe from the left edge to go back, and get a lightweight floating pill whenever a mini-app update is available without slowing down the app.
- **Fixed battery percentage stalling at 90–94% when charging** — Resolved a fuel gauge reporting stall near full charge so the battery indicator reaches 100% accurately and reliably.

## dpReader 2.3.8 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Cải thiện hiển thị chữ `dpMetal Core`** — Lật trang sạch bóng mờ chữ cũ hơn và giảm hiện tượng khử răng cưa dễ thấy ở cuối mỗi lần dựng trang, vẫn giữ chữ đen sắc nét và tốc độ lật nhanh.
- **Thiết kế mới menu đọc sách** — Làm mới thanh tiêu đề gọn hơn với vòng tròn phần trăm tiến độ đọc; chuyển thanh công cụ dưới thành dạng dock nổi bo tròn tối giản với biểu tượng lớn cân đối.
- **Nâng cấp quản lý Wi-Fi** — Thêm mục **Wi-Fi đã lưu** (xem, đổi mật khẩu, quên từng mạng), giữ kết nối hiện tại khi mở màn hình Wi-Fi, hiển thị vạch sóng, báo rõ khi sai mật khẩu kèm nút **Đổi mật khẩu**, và tự ưu tiên mạng sóng mạnh nhất khi chuyển mạng dự phòng.
- **Gọn menu Cài đặt Kết nối** — Bỏ 2 mục Tự tắt Wi-Fi và Tự tắt Bluetooth ở menu ngoài; chuyển **Tự tắt Bluetooth** vào trong màn hình Bluetooth nằm cạnh nút **Bật Bluetooth**.
- **Chuyển trang mượt hơn** — Khắc phục tình trạng khựng 2–3 giây khi rời **Tủ sách** sang **Tập tin** hoặc **Cài đặt**, tăng tốc phản hồi chạm thanh điều hướng.
- **Improved `dpMetal Core` text rendering** — Cleaner page turns with less ghosting and less visible anti-aliasing flicker at the end of each refresh while keeping crisp black text and fast turns.
- **Redesigned reader menu** — More compact top header featuring a circular reading-progress ring, paired with a minimal rounded floating bottom dock with larger balanced icons.
- **Upgraded Wi-Fi manager** — Added **Saved Wi-Fi** (view, edit password, and forget individual networks), kept the active connection open when entering Wi-Fi settings, added signal bars, clearer wrong-password alerts with a quick **Change password** button, and automatic strongest-signal fallback switching.
- **Cleaner Connectivity menu** — Removed standalone Wi-Fi and Bluetooth auto-off rows from the main Connectivity list and moved **Bluetooth auto-off** right next to the **Enable Bluetooth** toggle.
- **Smoother tab switching** — Fixed the 2–3 second stall when leaving **Bookshelf** for **Files** or **Settings**, with snappier bottom navigation tap feedback.

## dpReader 2.3.7 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Nâng cấp kiểu chữ `dpMetal Core` mảnh sắc, cong mịn và lật trang không nháy** — Tinh chỉnh lại dạng sóng và độ mượt nét chữ để chữ thanh gọn, đồng đều với làm mới toàn trang và chuyển trang liền mạch không nháy trắng.
- **Nền trang đọc trắng sạch hơn** — Giảm hạt mực li ti đọng lại trên nền trắng khi lật trang, giúp trang sách trong và sáng rõ hơn.
- **Chống bạc màu chữ khi mở menu và thông báo** — Giữ độ đậm mực của trang sách ổn định khi mở hoặc đóng bảng cài đặt đọc, thanh công cụ, menu nhanh hay thông báo nổi.
- **Tự cân bằng cỡ phông hệ thống nhỏ và giữ ổn định bố cục màn đọc** — Tự động bù kích thước khi dùng phông hệ thống ngoài thân nhỏ; khóa cứng 100% thanh trạng thái & chân trang khi đọc và giữ bố cục thanh công cụ, bảng cài đặt đọc gọn đều khi tăng cỡ chữ hệ thống trên 100%.
- **Upgraded `dpMetal Core`: crisper, smoother strokes with blink-free turns** — Refines stroke rendering and waveform transitions for cleaner, evenly inked text matching full refreshes without a white pre-flash.
- **Cleaner, whiter reading background** — Reduces residual background micro-specks across page turns for a clearer page surface.
- **Prevents text fading around menus and notices** — Preserves page ink density when opening or closing reader panels, quick settings, or popup notices.
- **Auto-normalizes small system fonts and stabilizes reader UI** — Automatically balances undersized custom system fonts, locks the reader status bar and footer to 100%, and keeps reader toolbar and panel layouts clean at large system font sizes.

## dpReader 2.3.6 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Chữ đen sâu và đậm rõ hơn trên `dpMetal Core`** — Tăng cường độ đậm mực và độ tương phản lõi chữ trên cả lật trang thường lẫn làm mới toàn trang, giúp chữ đen chắc, nổi bật hơn trên nền giấy sáng khi bật đèn nền cao, đồng thời giữ nguyên kiểu chữ mảnh `dpMetal Core Thin` để bạn thoải mái lựa chọn.
- **Deeper, richer jet-black text on `dpMetal Core`** — Strengthens ink density and stroke core contrast across both partial page turns and full refreshes for crisper, darker text under brighter frontlights, while keeping `dpMetal Core Thin` unchanged as a lighter alternative.

## dpReader 2.3.5 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Tích hợp sẵn 9 ngôn ngữ giao diện** — Cài sẵn trọn bộ 9 ngôn ngữ (Tiếng Việt, Anh, Đức, Pháp, Bồ Đào Nha, Trung, Nhật, Hàn, Thái) trong firmware; các ngôn ngữ chữ Latinh dùng được ngay không cần mạng hay thẻ nhớ, còn chữ Trung, Nhật, Hàn, Thái hiển thị nút **Tải font** 1 chạm ngay trong *Cài đặt → Ngôn ngữ*.
- **Trang Chào mừng mới & lưu font phụ trong bộ nhớ máy** — Thiết kế lại trang Chào mừng liệt kê rõ các ngôn ngữ sẵn sàng ngoại tuyến và hướng dẫn thêm ngôn ngữ khác; hỗ trợ tải font phụ thẳng vào bộ nhớ trong máy kèm nút **Chép vào bộ nhớ máy** để đổi ngôn ngữ mượt mà kể cả khi không gắn thẻ nhớ (tự động cập nhật mini-app *Gói Ngôn Ngữ* lên v1.1.0).
- **9 built-in UI languages** — Bundles all 9 interface languages (Vietnamese, English, German, French, Portuguese, Chinese, Japanese, Korean, Thai) inside the firmware; Latin languages work immediately offline with no SD card, while Chinese, Japanese, Korean, and Thai offer a 1-tap **Download font** action right inside *Settings → Language*.
- **Updated Welcome screen & internal font storage** — Redesigns the Welcome screen to highlight offline-ready languages and how to add more; downloads supplementary fonts directly into internal storage with a **Copy to internal storage** button so they work without an SD card (includes *Language Fonts* mini-app v1.1.0).

## dpReader 2.3.4 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Khắc phục lỗi khuyết góc nét chữ trên dpMetal Core & Core Thin** — Bảo vệ các nét chữ mới khi chạm vùng chữ cũ đang xóa trong lúc lật trang, giúp các ký tự mảnh như i, ư, ô, T hiển thị trọn vẹn, sắc nét mà không làm nháy nền hay ảnh hưởng viền trang.
- **Nâng cấp kiểu chữ dpMetal Core Thin mảnh gọn, đen đặc nổi** — Tinh chỉnh lại độ tương phản để nét chữ thanh mảnh hơn rõ rệt nhưng vẫn giữ lõi mực đen sâu, nổi bật trên nền giấy trắng và đồng đều hơn giữa lật trang thường với làm mới toàn trang; đồng bộ mô tả trên đầy đủ 7 gói ngôn ngữ.
- **Fixes corner notches on dpMetal Core & Core Thin** — Protects overlapping strokes next to erased text during partial page turns so slender letters stay complete and crisp without background flicker or affecting static borders.
- **Refined dpMetal Core Thin: slimmer yet deeper jet-black** — Re-tunes contrast so strokes look noticeably finer while keeping a denser, high-contrast jet-black core that stays consistent across partial turns and full refreshes; updates descriptions across all 7 language packs.

## dpReader 2.3.3 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Tăng tương thích đồng bộ KOSync với máy chủ qua Cloudflare** — Chuẩn hóa định dạng gửi dữ liệu JSON cho đồng bộ tiến độ và đăng ký tài khoản, chấp nhận đầy đủ mã phản hồi thành công từ nhiều máy chủ KOSync khác nhau (như CrossPoint Sync, Techy-Notes, BookLore/Grimmory).
- **Hỗ trợ kết nối bảo mật TLS 1.3** — Nâng cấp ngăn xếp bảo mật HTTPS hỗ trợ đồng thời TLS 1.3 và TLS 1.2, cải thiện khả năng tương thích với các máy chủ và dịch vụ đám mây hiện đại.
- **Báo lỗi KOSync rõ ràng & nhật ký chẩn đoán kết nối** — Hiển thị chính xác mã lỗi HTTP khi đồng bộ tiến độ gặp sự cố thay vì báo nhầm chưa có dữ liệu; tự động ghi thêm mã phiên Cloudflare và đoạn phản hồi lỗi ngắn vào nhật ký máy để dễ kiểm tra khi cần hỗ trợ.
- **Improved KOSync compatibility with Cloudflare-proxied servers** — Aligns request payloads to standard `application/json`, omits unnecessary auth headers during registration, and accepts all `2xx` success responses across KOSync-compatible servers (such as CrossPoint Sync, Techy-Notes, and BookLore/Grimmory).
- **TLS 1.3 HTTPS support** — Enables TLS 1.3 alongside TLS 1.2 in the HTTPS stack for broader compatibility with modern servers and edge proxies.
- **Clearer KOSync error reporting & connection diagnostics** — Surfaces actual HTTP error codes when pulling reading progress fails instead of misreporting missing progress, and logs `CF-RAY` and sanitized error snippets into device logs for troubleshooting.

## dpReader 2.3.2 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Trợ lý AI XiaoZhi (mặc định đầu tiên, ghép nhanh 3 bước & đàm thoại giọng nói)** — Đặt **XiaoZhi** ngay vị trí đầu tiên trong Cài đặt Trợ lý AI; hỗ trợ ghép thiết bị nhanh trong 3 bước bằng mã 6 số và mã QR (không cần nhập tài khoản hay mật khẩu), hỗ trợ nhiều máy chủ (mặc định XiaoZhi Cloud, LAN tự host và tự thêm mới), mặc định phát trực tiếp giọng nói XiaoZhi và tự dự phòng sang giọng đọc `dpVTTS` khi ngoại tuyến hoặc gặp lỗi phát.
- **XiaoZhi hiểu ngữ cảnh sách đang đọc & hỗ trợ đầy đủ nút gợi ý** — Gửi ngữ cảnh cuốn sách đang mở và hỗ trợ tra cứu nhân vật tiếng Việt không phân biệt dấu giúp XiaoZhi tóm tắt truyện, giải thích tình tiết và trả lời chính xác câu hỏi về sách; hỗ trợ đầy đủ cả 3 nút câu hỏi gợi ý có sẵn, gõ câu hỏi trực tiếp bằng bàn phím, tóm tắt sách/chương và giải thích 1 chạm khi chọn đoạn văn.
- **Tinh gọn kiểu nét chữ & nền giấy sạch hơn** — Chuẩn hóa `dpMetal Core` và bổ sung kiểu chữ mảnh **`dpMetal Core Thin`**, đồng thời làm sạch nền giấy chống hạt không nháy màn hình khi lật trang.
- **Trang Chào mừng tiếng Việt & Nhật ký thay đổi trên máy** — Chuyển trang Chào mừng sang tiếng Việt kèm hướng dẫn tải thêm ngôn ngữ trong Kho ứng dụng hoặc Cài đặt; thay tab mã QR trang web trong *Giới thiệu Firmware* bằng tab **Nhật ký thay đổi** hiển thị đầy đủ các điểm mới có lật trang.
- **Tối ưu pin, sao lưu `Core Thin` & sửa lỗi ổn định** — Tự hủy tác vụ ghép và dừng âm thanh XiaoZhi khi khóa máy hoặc ngủ sâu, tự tắt Wi-Fi khi rảnh sau khi thoát màn hình ghép, giữ kết nối ổn định và phản hồi nhanh khi hủy yêu cầu; lưu và khôi phục đúng kiểu **`dpMetal Core Thin`** trong Sao lưu & Khôi phục; sửa lỗi nhập địa chỉ máy chủ XiaoZhi, kiểm tra cấu hình AI qua Web, hiển thị văn bản tiếng Việt an toàn và hoàn thiện đủ bản dịch cho cả 7 gói ngôn ngữ.
- **XiaoZhi AI Assistant (first preset, 3-step QR pairing & voice chat)** — Places **XiaoZhi** as the first AI option in AI Assistant settings; supports fast 3-step pairing with a 6-digit code and QR (no manual account or password entry), multiple servers (XiaoZhi Cloud, LAN/self-hosted, plus custom servers), native XiaoZhi voice playback by default, and automatic fallback to offline `dpVTTS` voices when offline or on playback error.
- **Book-aware XiaoZhi & full quick-question support** — Shares current book context and accent-insensitive Vietnamese character lookup with XiaoZhi for accurate story summaries and plot explanations, and unlocks all 3 starter question buttons, keyboard questions, book catch-up, and 1-tap passage explanations.
- **Refined text styles & cleaner paper background** — Consolidates `dpMetal Core` and introduces **`dpMetal Core Thin`**, with flashless anti-grain paper rendering for a cleaner reading background.
- **Vietnamese Welcome screen & on-device Changelog tab** — Updates the Welcome screen in Vietnamese with a hint for adding more languages from the App Store or Settings; replaces the website QR tab in *About Firmware* with a full paginated **Changelog** tab.
- **Power, `Core Thin` backup & stability fixes** — Stops XiaoZhi audio and cancels pairing cleanly on lock/sleep, turns off idle Wi-Fi after leaving pairing, keeps connections stable and responsive on cancel; preserves **`dpMetal Core Thin`** across Backup & Restore; fixes the XiaoZhi server URL input step, Web AI config checks, safe text truncation, and completes all 7 language packs.

## dpReader 2.3.1 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Lật trang mượt hơn & hết khựng 1–2 giây** — Tối ưu nạp font biến thiên (giữ sẵn bảng dữ liệu chữ trong bộ nhớ thay vì đọc lặp từ thẻ nhớ, dùng chung bảng cho chữ đậm/nghiêng) và sửa thứ tự cấu hình chip sạc giúp hết vòng lặp bận bus nền mỗi 30 giây khi đang đọc sách.
- **Sửa lỗi kết nối KOSync & cân đối lại trang Cài đặt KOSync** — Chuyển đồng bộ KOSync sang cơ chế chờ linh hoạt tối đa 30 giây (tự lặp khi máy chủ phản hồi chậm như Readest), mở rộng bộ đệm và phân biệt rõ thông báo quá thời gian; bố cục lại trang Cài đặt KOSync thoáng đều, không dính chữ/nút và hiển thị đủ nhiều dòng thông báo.
- **Ổn định Gói Ngôn Ngữ, Giọng Đọc TTS & Kho Mini-App** — Thêm nút **Tải thêm ngôn ngữ** ngay trong *Cài đặt → Ngôn ngữ* để mở thẳng mini-app Gói Ngôn Ngữ; tăng bộ nhớ ngăn xếp và đảm bảo tải font trước khi cài gói ngôn ngữ, sửa nút hủy/khóa máy khi đang tải và chống chọn gói thiếu font; nút **Tải tất cả** giọng đọc tự bù các tệp từ điển còn thiếu (`lex_eu.bin`, `lex_th.bin`, `lex_en.bin`) và tách riêng tên các bản giọng Đức/Pháp; sửa lỗi hiển thị báo lỗi & nút Làm mới trong Kho Mini-App, sửa luồng đổi tên sách từ Trang chủ và sửa lỗi đọc thông tin ngôn ngữ trong EPUB.
- **Bao gồm toàn bộ nâng cấp lớn từ bản 2.3.0** — Hợp nhất một bản firmware duy nhất và tách **Đọc Sách TTS** đa ngôn ngữ thành Mini-App (thêm 10 ngôn ngữ đọc mới: Đức, Pháp, Bồ Đào Nha, Tây Ban Nha, Indonesia, Hindi, Trung, Nhật, Hàn, Thái); ra mắt Mini-App **Gói Ngôn Ngữ** (7 ngôn ngữ giao diện kèm phông tương thích và hiển thị ngay chữ Trung cho tên sách/tác giả); thêm tùy chọn thanh tiến độ theo **Toàn sách** hoặc **Chương**; tối ưu dung lượng hệ thống, phông OTF, ảnh minh họa, khóa máy, USB, sao lưu và Trợ lý AI.
- **Smoother page turns without 1–2s stutters** — Maps multi-axis variable font `gvar` tables in PSRAM, shares mapped font tables across synthetic bold/italic variants, and fixes the charger limit register latch order to eliminate periodic 30-second background I2C retry storms.
- **KOSync reliability & balanced settings layout** — Moves KOSync requests to a 30-second retry-capable HTTP path (fixing timeouts on slower servers such as Readest) with larger buffers and clear timeout notices; rebalances the KOSync settings screen for clean spacing between text, buttons, and wrapped status messages.
- **Language Packs, TTS, Mini-App Store & reader stability fixes** — Adds a **Download more languages** button inside *Settings → Language* to open the Language Packs mini-app directly; doubles the Language Pack download stack, installs fonts before `.dpl` packs, enables prompt cancel/lock and prevents activating incomplete packs; fixes **Download all** and voice status checks so missing `lex_eu.bin`/`lex_th.bin`/`lex_en.bin` lexicons are automatically repaired and distinguishes DE/FR M/S voices; preserves Mini-App error dialogs and fixes the Hub refresh notice; fixes inline book rename returning from Home and fixes uninitialized EPUB `<dc:language>` parsing.
- **Includes all major 2.3.0 upgrades** — Unified single firmware with the multilingual **TTS Reader** mini-app (10 foreign reading languages), the **Language Packs** mini-app (7 UI languages with matching fonts and immediate Chinese title/author display), the **Whole book / Current chapter** footer progress bar option, and smaller flash footprint with OTF, illustration, sleep, USB, backup, and AI stability improvements.

## dpReader 2.3.0 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Hợp nhất một bản firmware duy nhất & Mini-App Đọc Sách TTS đa ngôn ngữ** — Gộp bản Chuẩn và Plus thành một bản `dpReader` duy nhất gọn nhẹ; phần nghe sách và tải giọng nói tách thành Mini-App **Đọc Sách TTS** trên Kho Mini-App, hỗ trợ thêm 10 ngôn ngữ đọc mới (Đức, Pháp, Bồ Đào Nha, Tây Ban Nha, Indonesia, Hindi, Trung, Nhật, Hàn, Thái) chia theo từng tab ngôn ngữ rõ ràng.
- **Gói Ngôn Ngữ giao diện hệ thống** — Ra mắt Mini-App **Gói Ngôn Ngữ** cho phép tải và đổi trực tiếp giao diện sang 7 ngôn ngữ mới (Đức, Pháp, Bồ Đào Nha, Trung, Nhật, Hàn, Thái), tự động tải kèm phông chữ tương thích và hiển thị ngay chữ Trung cho tên sách, tác giả.
- **Tùy chọn thanh tiến độ theo Toàn sách hoặc Chương** — Bổ sung tùy chọn cho thanh tiến độ ở chân trang hiển thị theo **Toàn sách** hoặc theo **Chương** đang đọc, trong khi chỉ số `%` tiến độ vẫn giữ chuẩn theo cả cuốn sách.
- **Tối ưu dung lượng & nâng cao độ ổn định** — Giải phóng đáng kể bộ nhớ hệ thống (giữ Lịch Âm cài sẵn, các tiện ích khác và thú cưng tải theo nhu cầu); sửa lỗi hiển thị phông OTF, nút đổi tên sách, bàn phím ký hiệu, quản lý tập tin, tăng tốc vẽ ảnh minh họa và ổn định hơn khi khóa máy, dùng USB, sao lưu hay dùng Trợ lý AI.
- **Single unified firmware & multilingual TTS Reader mini-app** — Merges Standard and Plus into one streamlined `dpReader` firmware; moves audiobook playback and voice downloads into the **TTS Reader** mini-app with 10 new foreign reading languages (German, French, Portuguese, Spanish, Indonesian, Hindi, Chinese, Japanese, Korean, Thai) organized into language tabs.
- **System UI Language Packs** — Introduces the **Language Packs** mini-app to download and switch the system UI into 7 new languages (German, French, Portuguese, Chinese, Japanese, Korean, Thai) with matching fonts and immediate Chinese title/author display.
- **Book or Chapter progress bar option** — Adds a footer setting to switch the reading progress bar between **Whole book** and **Current chapter**, while keeping the book progress `%` across the whole book.
- **Smaller footprint & stability improvements** — Frees substantial system space (keeps Lunar Calendar offline while moving other mini-apps and pets to on-demand downloads); fixes OTF font rendering, book rename, symbol keyboard, and file management, speeds up in-book illustrations, and improves stability for sleep, USB, backup, and AI Assistant.

## dpReader 2.2.0 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Chữ đen nét đồng đều & đèn nền trong hơn** — Giữ chữ hiển thị đen rõ và sắc nét ổn định trên toàn bộ giao diện, tủ sách, bảng ghi chú, từ điển, AI và trong trình đọc sách kể cả sau mỗi lần làm mới trang; đồng thời đèn nền trắng trong trẻo hơn, không ám vàng ở các mức sáng thấp.
- **Thiết kế lại Thẻ Sách (`Book Ticket`) & trang Thống kê sách** — Chạm vào sách trong Tủ sách mở ngay Thẻ Sách mới với con dấu trạng thái (*Chưa đọc* / *Đang đọc* / *Đã hoàn thành*), nút Yêu thích tích hợp và biểu đồ thời gian đọc 5 ngày gần đây đồng bộ theo từng cuốn; trang Thống kê đọc sách bổ sung nút xem danh sách sách đang đọc & đã hoàn thành, ẩn thanh trạng thái gọn gàng và đồng nhất kích thước ảnh bìa mục Đọc gần đây trên mọi giao diện Trang chủ.
- **Tủ sách, Tập tin & trải nghiệm đọc tiện dụng hơn** — Thêm mục lọc **Yêu thích** canh đều trên Tủ sách cùng thao tác vuốt mép trái xóa nhanh bộ lọc; bổ sung 8 khung trang sách hoa văn bo góc; Drop Cap giữ luôn dấu ngoặc kép mở đầu đoạn; cho phép vuốt xuống mở Cài đặt nhanh ở cả chế độ lật trang trên/dưới và tăng độ nhạy chạm/vuốt chỉnh đèn; mục **Tập tin** hỗ trợ duyệt và mở trực tiếp ảnh trong thư mục *Images* & *Lockscreen* (vuốt mép trái hoặc cạnh dưới lên để đóng ảnh); hoàn thiện bản dịch tiếng Anh trên toàn hệ thống và tối ưu độ ổn định.
- **Uniformly dark text & cleaner frontlight** — Keeps text consistently crisp and dark across menus, bookshelf, notes, dictionary, AI, and book pages even after page refreshes, with a cleaner, tint-free cool frontlight at low brightness levels.
- **Redesigned Book Ticket & Books Stats** — Tapping a book in Bookshelf opens the new Book Ticket with status stamps (*Unread* / *Reading* / *Completed*), inline Favorites toggle, and per-book 5-day reading time chart; Reading Statistics adds a Books Stats overview of currently reading and finished books, hides the status bar cleanly, and unifies Recently Read cover sizes across all Home themes.
- **Enhanced Bookshelf, Files & reading ergonomics** — Adds a **Favorites** tab in Bookshelf with a left-edge swipe to clear filters; adds 8 rounded patterned page borders; keeps opening quotes in Drop Caps; allows swipe-down Quick Settings in vertical page-turn mode with much more responsive frontlight sliders; lets **Files** browse and open images directly in *Images* & *Lockscreen* (swipe from left edge or bottom edge up to close); completes English UI translations and improves overall stability.

## dpReader 2.1.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tối ưu và làm đẹp các kiểu nét chữ & trải nghiệm đọc** — Nét chữ hiển thị mảnh mịn, đen đều, giảm răng cưa rõ rệt và lật trang êm mắt hơn mà không nháy màn hình; đồng thời đèn nền sáng đều hơn ở các mức thấp và ánh sáng trắng trong hơn khi tắt đèn vàng.
- **Nâng cấp bảng Ghi chú & Tô sáng** — Tổng hợp đầy đủ toàn bộ đoạn tô sáng và ghi chú của cả cuốn sách trong một danh sách duy nhất với 3 mục lọc (*Tất cả* / *Tô sáng* / *Ghi chú*), hỗ trợ chạm nhảy nhanh tới đúng chương và vị trí, xóa đồng bộ trực tiếp, cùng khung hiển thị rộng và cỡ chữ lớn dễ đọc hơn.
- **Mở rộng kho Phông trực tuyến lên 15 phông miễn phí** — Bổ sung thêm các phông chữ đẹp cho tiếng Việt, tiếng Trung và tiếng Nhật, sắp xếp gọn thành 3 trang (hỗ trợ bấm nút hoặc vuốt để chuyển trang) giúp tải và cài đặt nhanh ngay trên máy.
- **Refined text typography & gentler reading experience** — Polishes text rendering across reading styles for crisper, smoother, evenly black lettering and comfortable page turns without screen flashes, alongside more balanced low-level brightness and cleaner cool frontlight.
- **Upgraded Highlights & Notes list** — Browse every highlight and note across the entire book in one view with 3 filter tabs (*All* / *Highlights* / *Notes*), tap to jump straight to the matching chapter and passage, delete cleanly with sync, and read more comfortably with a taller panel and larger text.
- **Expanded Online Fonts catalog (15 free fonts)** — Adds curated free fonts for Vietnamese, Chinese, and Japanese organized across 3 paginated screens (with button and swipe navigation) for quick on-device download.

## dpReader 2.1.8 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Hỗ trợ thêm định dạng sách PRC, MOBI, AZW, AZW3 (không DRM) và XTC / XTCH** — Mở đọc trực tiếp, hiển thị ảnh bìa, mục lục và tìm kiếm đồng bộ trên Tủ sách, Tập tin, Màn hình khóa, Trang chủ và trang truyền sách Wi-Fi; riêng XTC/XTCH tự phóng to vừa màn hình và vẫn hiển thị ngay cả khi bật *Ẩn ảnh minh họa*.
- **Tách từ cuối dòng (Hyphenation) & Focus Reading** — Bổ sung tùy chọn **Tách từ cuối dòng** (*Tự động* / *Tiếng Anh* / *Tắt*, hỗ trợ nạp từ điển `.dic` trên thẻ nhớ) trong *Bố cục dàn trang* và công tắc **Focus Reading** (in đậm nửa đầu từ) ngay trong *Kiểu nét chữ*, đồng bộ đầy đủ với Sao lưu & Khôi phục.
- **Gọn nhẹ hệ thống & tối ưu độ ổn định** — Tái cấu trúc chia nhỏ mô-đun giao diện/kho tiện ích, tối ưu phân bổ bộ nhớ PSRAM, cải thiện độ ổn định xử lý ảnh, Bluetooth lật trang, phản hồi lỗi và đọc sách lâu dài.
- **New PRC, MOBI, AZW, AZW3 (DRM-free) & XTC / XTCH book formats** — Full reading, covers, TOC, and search support across Bookshelf, Files, Lock Screens, Home themes, and Wi-Fi Transfer; XTC/XTCH pages scale cleanly to fill the screen and remain visible even when *Hide illustrations* is enabled.
- **Hyphenation & Focus Reading** — Adds **Hyphenation** (*Auto* / *English* / *Off*, plus custom SD `.dic` support) under *Page Layout* and a **Focus Reading** toggle (bolds leading word halves) inside *Text Style*, both persisted in Backup & Restore.
- **Cleaner architecture & stability improvements** — Modularizes Settings/dpStore internals, refines PSRAM allocation and image dithering, and improves long-session reliability across Bluetooth page turners, feedback reporting, and book parsing.

## dpReader 2.1.7 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Màn hình trong trẻo hơn, giảm bóng mờ & hạn chế tối đa nháy màn hình** — Cân bằng điện tích xóa viền chữ không cần nháy đen và bỏ bơm trắng nền thừa giúp trang giấy sáng trong hơn; giảm mạnh tần suất làm mới nháy đen định kỳ (30 trang đọc, 24 lượt chuyển mục giao diện).
- **Chữ đen đều sắc nét & dàn trang đẹp hơn** — Khôi phục độ đen đồng đều cho tất cả kiểu nét chữ (*spBold*, *Core*, *Core Flash*, *DarkS*, *Đơn Sắc Gốc*), bổ sung cân chỉnh khoảng cách cặp chữ (kerning), cải thiện căn đều cân bằng, hạn chế tách tiêu đề cuối trang và tăng tốc vẽ chữ ở chế độ xoay ngang.
- **Đèn nền dịu mắt hơn** — Điều chỉnh đường cong sáng đèn nền tự nhiên hơn ở các mức đọc thông thường và ban đêm, vẫn giữ nguyên độ sáng tối đa khi cần.
- **Tối ưu pin, bộ nhớ & sửa lỗi ổn định** — Tiết kiệm pin tốt hơn ở vòng lặp chờ và đo pin chính xác hơn; giảm ghi thừa xuống thẻ nhớ/bộ nhớ trong; sửa lỗi khôi phục ảnh bookmark, lỗi tràn bộ nhớ khi tải toàn bộ giọng đọc (Plus), nâng độ ổn định cho Bluetooth lật trang, Trợ lý AI, ghi chú `My Clippings.txt` và `dpStore`.
- **Cleaner display with less ghosting & far fewer flashes** — DC-balanced flashless edge erasure and removal of redundant background white pumping keep pages cleaner and brighter, while reducing periodic full-refresh flashing (30 reading pages, 24 UI transitions).
- **Uniformly black, sharper text & refined layout** — Keeps every stroke style (*spBold*, *Core*, *Core Flash*, *DarkS*, *Mono*) crisp and evenly black, adds GPOS kerning, refines balanced justification with heading orphan protection, and speeds up landscape text rendering.
- **Gentler, more natural frontlight** — Perceptual brightness curve makes everyday and night brightness levels softer on the eyes while keeping full maximum brightness.
- **Better battery life, fewer writes & stability fixes** — Improved idle power and battery polling, reduced redundant storage writes, fixed PNG bookmark restore and bulk voice download memory safety (Plus), plus stability improvements across Bluetooth page turners, AI Assistant, `My Clippings.txt`, and `dpStore`.

## dpReader 2.1.6 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Hiển thị trong trẻo, giảm bóng mờ rõ rệt & giữ độ đen nét chữ** — Nền giấy trắng sạch hơn và giảm lưu ảnh khi lật trang, đóng menu hoặc quay về Trang chủ mà vẫn giữ độ đậm sắc nét của chữ.
- **Tách chuẩn các kiểu nét chữ & sửa nháy màn hình** — Khôi phục sự khác biệt rõ rệt giữa các kiểu nét chữ (*dpMetal Core*, *Core Flash*, *DarkS*, *spBold*...), loại bỏ nháy không cần thiết ở kiểu *Core* và khắc phục chớp trắng khi vuốt mở Tủ sách từ giao diện Cover / Sơn Thủy.
- **Mở Tủ sách tức thì & tối ưu ghi bộ nhớ** — Thoát sách về Trang chủ rồi bấm/vuốt vào Tủ sách phản hồi ngay lập tức thay vì khựng chờ; đồng thời gom và giảm mạnh số lần ghi dữ liệu đọc xuống bộ nhớ trong và thẻ nhớ giúp máy bền hơn và tiết kiệm pin hơn.
- **Đèn nền mượt hơn & tự nhận hiệu chỉnh màn hình (Plus)** — Tinh chỉnh đèn nền mịn hơn ở các mức sáng thấp khi đọc ban đêm; bản *Plus* tự động nhận thông số hiệu chỉnh màn hình gốc khi cài mới và mở rộng dải tinh chỉnh.
- **Cân chỉnh chân trang đọc sách** — Tăng cỡ chữ tên chương (`+3 px`) và kéo gần thanh tiến độ hơn ở chế độ thanh tiến độ mặc định; hạ nhẹ toàn bộ thanh chân trang xuống cân đối hơn ở chế độ **Thanh Đáy + Lồng khung** trên toàn bộ 47 mẫu khung viền.
- **Cleaner display with less ghosting & crisp text** — Brighter white paper background and reduced residual ghosting on page turns, menu dismissals, and returning Home, while keeping text dark and sharp.
- **Distinct text stroke styles & flicker fixes** — Restores clear distinction across text styles (*dpMetal Core*, *Core Flash*, *DarkS*, *spBold*, etc.), removes unnecessary flashing in *Core*, and fixes the white flash when swiping from Cover / Ink Home to Bookshelf.
- **Instant Bookshelf entry & fewer storage writes** — Opening Bookshelf right after closing a book responds immediately with no stall, while batched progress saving cuts internal flash and SD writes for longer storage life and better battery.
- **Smoother frontlight & auto factory calibration (Plus)** — Finer low-brightness steps for night reading, plus automatic factory display calibration import on *Plus* and a wider manual tuning range.
- **Refined reader footer layout** — Larger (`+3 px`), closer chapter titles above centered progress bars, and lower, better-balanced footer placement in **Bottom Bar + Nested Border** mode across all 47 page border styles.

## dpReader 2.1.5 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tủ sách mở tức thì & giữ bìa qua lần khởi động lại / cập nhật** — Lưu sẵn 6 trang ảnh bìa đầu tiên và tự động khôi phục từ thẻ nhớ sau khi khởi động lại hay nâng cấp firmware; dọn tệp cache cũ gọn gàng, hết khựng/nhảy trang khi lật trang 3–4 và phóng lớn nút **Xóa bộ lọc** dễ bấm hơn.
- **Hiển thị `dpMetal Core Flash`, ảnh bìa rõ nét & đèn nền dịu mắt hơn** — Thêm kiểu nét chữ **`dpMetal Core Flash`** giảm bóng mờ rõ rệt khi lật trang thường; cân bằng sắc độ ảnh bìa & màn hình khóa giúp ảnh tối đậm sâu mà ảnh sáng không bệt xám; lọc sạch tệp không phải sách khỏi màn hình khóa ghép bìa; tối ưu dải đèn vàng dịu ấm tự nhiên hơn, đồng bộ chân trang gọn gàng hơn và thêm bàn phím số nhập `%` trực tiếp trong Mục lục.
- **Trang chủ tràn viền & Cover Sơn thủy mới** — Ẩn thanh dock trên **Cover**, **new Home** và **I Love Book** để mở rộng vùng ảnh bìa/thống kê, hỗ trợ vuốt từ dưới lên hoặc phải qua trái mở Tủ sách mượt mà (bỏ Pop Menu cũ và hết nháy trắng); **Cover — Sơn thủy** nâng cấp đồng hồ lớn đậm cân tâm icon pin và hiển thị Thứ, ngày/tháng ở giữa.
- **Tự lưu ghi chú chuẩn Kindle, cập nhật từ thẻ SD & tối ưu hệ thống** — Tự động đồng bộ tô sáng & ghi chú ra `/sdcard/My Clippings.txt` (chuẩn Kindle) kèm nút xuất/khôi phục `.txt` trên trang Sao lưu cấu hình đã cân đối bố cục rõ ràng hơn; thêm màn hình **Cập nhật từ thẻ SD** có logo `dpReader` và thanh tiến trình; tối ưu tốc độ mở EPUB, pin chờ Deep Sleep và sửa nhiều lỗi ổn định.
- **Instant Bookshelf & persistent covers across restarts/updates** — Preloads the first 6 cover pages and restores them automatically from the SD card after restarts or firmware updates; cleans up stale cover caches, eliminates page-3/4 lag and double-skipping, and enlarges the **Clear filter** button.
- **`dpMetal Core Flash` text, richer covers & gentler warm frontlight** — Adds **`dpMetal Core Flash`** for noticeably cleaner regular page turns with minimal ghosting; balances adaptive cover/lock-screen tones so bright covers stay detailed without grey washout; excludes non-book files from collage lock screens; refines the warm frontlight curve, tightens footer alignment, and adds a direct `%` numeric keypad in TOC jump.
- **Dockless Home themes & refreshed Cover Ink header** — Hides the dock on **Cover**, **new Home**, and **I Love Book** for larger art and stats with smooth swipe-up / swipe-left transitions to Bookshelf (removing Pop Menu and swipe-up white flash); **Cover — Ink** features a larger bold clock centered on the battery icon and a centered weekday/date display.
- **Kindle-compatible clippings sync, SD update screen & system polish** — Auto-syncs highlights and notes to `/sdcard/My Clippings.txt` with one-tap export/restore on a rebalanced Backup & Restore screen; adds a branded `dpReader` **SD Update** progress screen; improves EPUB open speed, Deep Sleep standby, and overall stability.

## dpReader 2.1.4 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Kiểu nét chữ mặc định mới `dpMetal Core` & Căn đều cân bằng** — Ra mắt kiểu chữ `dpMetal Core` đen mịn, giảm răng cưa viền chữ (tự động chuyển một lần cho máy nâng cấp từ bản cũ), nâng độ đen cho các kiểu chữ còn lại và tinh gọn danh sách; bổ sung chế độ **Căn đều cân bằng** (mặc định) và chu kỳ làm mới toàn trang **15 trang**.
- **48 khung trang sách & ảnh bìa / màn hình khóa đậm nét hơn** — Mở rộng lên 48 mẫu khung đọc sách với **8 mẫu hoa văn chạy liên tục** ở đầu danh sách, cải thiện nét khung đơn và khung khắc gỗ; tăng chiều sâu tông màu cho ảnh bìa, ảnh minh họa và màn hình khóa, kèm dải mờ chuyển sắc mịn trên màn hình khóa kiểu bìa sách.
- **Đèn nền sáng hơn, mở Cài đặt nhanh hơn & điều khiển tiện hơn** — Nâng công suất 3 mức đèn nền sáng hơn; tăng tốc mở trang **Cài đặt** từ Trang chủ, Tủ sách và Tập tin; thêm công tắc bật/tắt vuốt mở **Cài đặt nhanh** trong *Điều khiển*, tăng nhẹ thời gian nhấn giữ tra từ / tô sáng và ổn định đo VCOM (mặc định `1650 mV`).
- **Nâng cấp đọc giọng nói AI (`dpVTTS` · Plus) & ổn định hệ thống** — Loa ngoài nghe trong rõ, hết rè và hết vang; gạch chân và tự lật trang bám sát câu đang đọc; thoát đọc phản hồi tức thì không đơ máy; đồng bộ tức thì danh sách giọng khi tải/xóa và xóa sạch tệp giọng trên thẻ nhớ; sửa lỗi giữ kết nối Bluetooth khi rảnh và nhiều lỗi nền khác.
- **New default `dpMetal Core` text & Balanced justify** — Introduces smooth, jet-black `dpMetal Core` as the default text style (with a one-time migration from older versions), deepens the remaining text styles, adds **Balanced justify** by default, and sets the default full-refresh interval to **15 pages**.
- **48 page borders & richer covers / lock screens** — Expands to 48 reading borders led by **8 continuous patterns** alongside crisper simple and woodcut frames; improves cover, illustration, and lock-screen contrast/tone plus a smoother gradient scrim on cover lock screens.
- **Brighter frontlight, faster Settings & smoother controls** — Upgrades all 3 frontlight power levels for higher brightness, significantly speeds up opening **Settings** from Home/Bookshelf/Files, adds a **Quick Settings** swipe toggle under *Controls*, slightly extends word-lookup hold time, and restores reliable `1650 mV` VCOM calibration.
- **Upgraded AI voice reading (`dpVTTS` · Plus) & system stability** — Cleaner, clearer speaker output without distortion or echo, tighter clause highlighting and auto page turns, instant stall-free stop, immediate voice-list sync and full SD file deletion, plus Bluetooth idle-release and runtime stability fixes.

## dpReader 2.1.3 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nâng cấp kiểu chữ `dpMetal spBold` đen đậm hơn** — Tăng độ đen lõi chữ cho kiểu `dpMetal spBold` giúp chữ sắc nét và dễ đọc hơn khi bật đèn nền (đặc biệt là đèn vàng), vẫn giữ nguyên trọn vẹn hình dáng nét chữ, độ ổn định màn hình và hiệu chuẩn VCOM của bản `2.1.2`.
- **Kênh cập nhật OTA riêng cho bản thử nghiệm RC** — Bổ sung kênh cập nhật OTA không công khai chỉ dành cho máy đang chạy bản thử nghiệm RC, luôn ưu tiên bản chính thức cùng phiên bản và tự động dọn sạch khi ra mắt bản chính thức.
- **Deeper `dpMetal spBold` text contrast** — Upgrades `dpMetal spBold` with a deeper, crisper black core that stays bold and legible under frontlight (especially warm light), while preserving exact stroke shapes and the proven `2.1.2` display stability and VCOM calibration.
- **Dedicated private OTA channel for RC test builds** — Adds an unlisted OTA channel visible only to devices running RC firmware, always prioritizing official releases of the same or newer version and cleaning itself up automatically upon official release.

## dpReader 2.1.2 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Hiển thị `dpMetal White` & trải nghiệm đọc sách** — Nâng cấp `dpMetal White` đen nét, giảm bóng mờ và hết chớp trắng khi lật trang thường; thêm giãn dòng `1/4 dòng`, sửa căn đều dòng thưa và sửa cắt cụt tên sách trên giao diện Trang chủ; nhớ trạng thái khóa cảm ứng trong trình đọc sách; đặt mặc định mới cỡ chữ `64 px`, làm mới mỗi `20 trang` và màn hình khóa *Thẻ đọc sách*.
- **Cài đặt nhanh (Quick Settings) tiện dụng hơn** — Thêm nút `-` / `+` tăng giảm 5% hai bên thanh độ sáng và nhiệt màu, thêm nút chọn nhanh *Độ sáng tối đa (Công suất đèn)*, phóng lớn chữ thông báo và cân đối khoảng cách bấm.
- **dpStore mini-app & Giọng đọc AI `dpVoice M` (Plus)** — Đưa *Giọng Đọc TTS* (`com.dpreader.voices` v1.1.0, tải danh sách động + phân trang 4 giọng/trang) và *Kho Thú Cưng* (`com.dpreader.companions` v1.0.0) lên `dpStore` kèm nút *Xóa* xác nhận 2 chạm; thêm giọng thứ 5 *dpVoice M · Song ngữ Việt-Anh* và hỗ trợ định dạng giọng mã hóa DPRV v1.
- **Sửa Deep Sleep & tối ưu hệ thống** — Khắc phục lỗi chậm nhận sách hoặc báo chưa có sách sau lần Deep Sleep đầu tiên, sửa lỗi nhấp nháy khi khởi động và tăng cường độ ổn định bộ nhớ, I/O, NVS và pin chờ.
- **Refined `dpMetal White` & reading ergonomics** — Deeper, crisper `dpMetal White` text with reduced ghosting and smoother regular page turns; adds `1/4 line` paragraph spacing, cleaner sparse-line justification, word-aware Home title wrapping, persistent reader touch lock, and updated defaults (`64 px` font size, `20-page` refresh, *Reading Ticket* lock screen).
- **Upgraded Quick Settings** — Adds `-` / `+` 5% step buttons beside brightness and warmth sliders, a quick *Max brightness (Frontlight power)* toggle, larger status text, and more comfortable tap spacing.
- **New dpStore mini-apps & `dpVoice M` (Plus)** — Adds *TTS Voices* (`com.dpreader.voices` v1.1.0 with dynamic catalog & 4/page pagination) and *Pet Store* (`com.dpreader.companions` v1.0.0) to `dpStore` with 2-tap delete; adds *dpVoice M · Bilingual VI-EN* and DPRV v1 encrypted voice support.
- **Deep Sleep & system stability fixes** — Fixes slow book detection after the first Deep Sleep wake, eliminates boot flicker, and hardens memory, I/O, NVS, and standby power management.

## dpReader 2.1.1 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Bạn đồng hành Kawaii & tải trực tuyến** — Tích hợp Bạn đồng hành Kawaii (mặc định bật, có công tắc Bật/Tắt trong Cài đặt; khi tắt sẽ trả về ô Tủ sách 3 cuốn trên *Nhật Ký*) trên 5 giao diện Trang chủ (*Nhật Ký*, *Pager*, *new Home*, *Shadow — Nắng chiều*, *Cover — Quỹ đạo*) và trang *Thống kê đọc sách*; hỗ trợ tải trực tiếp 13 nhân vật từ máy hoặc tự nạp từ thẻ nhớ.
- **Tải trực tiếp 4 giọng đọc AI Việt–Anh (Plus)** — Cho phép tải ngay 4 giọng đọc chất lượng cao (Ngọc Hà, Minh Anh, Quốc Bảo, Emma) cùng từ điển phát âm tiếng Anh vào thẻ nhớ ngay trong Cài đặt máy đọc sách.
- **Hiển thị `dpMetal`, hiệu chuẩn VCOM & sửa lỗi** — Nâng độ đen chữ `dpMetal`, cải thiện đo VCOM, bỏ các đường gạch trắng trên ảnh bìa *Cover — Quỹ đạo*, sửa lỗi chạm chú thích khi xoay ngang, tăng tốc Tủ sách và tối ưu pin chờ.
- **Kawaii Companion & on-device packs** — Adds the Kawaii Companion (enabled by default with an on/off toggle in Settings; restores the 3-book stack on *Journal* when off) across 5 Home themes (*Journal*, *Pager*, *new Home*, *Shadow — Chiaroscuro*, *Cover — Orbit*) and *Reading Stats*, with direct download of 13 packs or custom SD packs.
- **Direct on-device VI–EN AI voices (Plus)** — Download 4 high-quality AI voices (Ngoc Ha, Minh Anh, Quoc Bao, Emma) and the English lexicon directly from device Settings.
- **Display, VCOM & stability fixes** — Deeper `dpMetal` contrast, refined VCOM calibration, cleaner *Cover Orbit* without white lines, working landscape footnote taps, faster Bookshelf loading, and better standby battery life.

## dpReader 2.1.0 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Giao diện Trang chủ mới (`Cover` & `Pager`)** — Thêm giao diện **Cover** với 2 phong cách (*Quỹ đạo* hiển thị thống kê + biểu đồ 7 ngày, *Sơn thủy* tự thích ứng bìa sáng mờ sương hoặc bìa tối bo tròn góc dưới kèm bóng đổ mềm) và biến thể **Pager** (nhật ký đọc kiểu bưu thiếp kèm trích dẫn sách) trong nhóm *Nhật Ký*; gom gọn danh sách Giao diện thành 5 nhóm.
- **Màn hình khóa ghép bìa nền đen** — Các kiểu màn hình khóa ghép bìa chuyển sang nền đen đồng bộ (giữ nền trắng cho *Cổ điển* và *Nghiêng 8°*).
- **Phím tắt nút vật lý mới** — Cho phép gán **Bật / tắt cảm ứng**, **Xoay màn hình phải** và **Xoay màn hình trái** cho nút vật lý với thông báo đồng bộ trong cả Trang chủ lẫn lúc đọc sách.
- **New `Cover` & `Pager` Home themes** — Adds **Cover** (*Orbit* with stats & 7-day chart, *Ink* adapting to light mist or dark rounded-corner covers with drop shadow) and the **Pager** postcard theme with book excerpts under *Journal*, organized into 5 compact Home theme groups.
- **Black canvas for collage lock styles** — Collage lock styles now use a pure black canvas background (keeping white for *Classic* and *8° Tilt*).
- **New physical-button shortcuts** — Adds assignable **Toggle touch lock**, **Rotate screen right**, and **Rotate screen left** shortcuts with consistent status notices across Home and the reader.

## dpReader 2.0.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Lật trang EPUB** — Máy ưu tiên thao tác chạm, phím bấm và nút lật trang Bluetooth khi đang chuẩn bị chương tiếp theo.
- **Đọc từ thẻ nhớ** — Máy tận dụng dữ liệu chương đã lưu để tránh đọc lại từ thẻ khi không cần thiết.
- **Trang chủ, Tủ sách và Tập tin** — Máy tải bìa theo từng lượt, bỏ qua bìa bị lỗi và hạn chế kiểm tra lại dung lượng thẻ khi danh sách đứng yên.
- **EPUB page turns** — Touch, button and Bluetooth page turns take priority while the reader prepares the next chapter.
- **Memory card access** — The reader reuses saved chapter data to avoid unnecessary card reads.
- **Home, Bookshelf and Files** — The reader loads covers in small batches, skips unreadable covers and avoids repeated storage checks while the file list is idle.

## dpReader 2.0.8 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nhãn Đã hoàn thành & đồng bộ Tủ sách / Readest**: Hiển thị nhãn **Đã hoàn thành** trong Tủ sách cho sách đọc từ `99,99%` trở lên, đồng bộ nhất quán giữa Trang chủ, Tủ sách và mini-app **Readest Sync 1.0.10** (sửa lỗi lúc hiện 100%, lúc hiện 0%).
- **Ngày tháng tiếng Anh trên giao diện Shadow**: Tự động hiển thị ngày tháng theo định dạng tiếng Anh (ví dụ `SUN, DEC 13`) trên giao diện Trang chủ **Shadow** khi chuyển ngôn ngữ hệ thống sang English.
- **Tăng tốc hiển thị & tiết kiệm pin hơn**: Tối ưu dựng chữ và đổ bóng sắc nét trên **Shadow**, tăng tốc chuyển trang và giảm hao pin chờ / Bluetooth / đọc giọng AI (`dpVTTS`).
- **(EN) Completed badges & Bookshelf / Readest sync**: Shows **Completed** badges in Bookshelf for books read `>= 99.99%` and keeps Home, Bookshelf, and **Readest Sync 1.0.10** progress consistently synced (fixing alternating 100%/0% display).
- **(EN) English dates on Shadow Home**: Automatically formats dates in English (e.g., `SUN, DEC 13`) on **Shadow** Home when the UI language is set to English.
- **(EN) Faster rendering & longer battery life**: Sharper, faster **Shadow** typography and shadow drawing, snappier page turns, and lower standby/Bluetooth/`dpVTTS` power draw.

## dpReader 2.0.7 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Cải thiện độ nét Cài đặt nhanh, giao diện Shadow & font sách**: Nâng cấp chữ trên bảng **Cài đặt nhanh** sắc nét và to hơn; làm dịu nét chữ đậm trên giao diện Trang chủ **Shadow**; khắc phục lỗi font sách bị mảnh nét (giữ đúng độ đậm chuẩn của các font đa nét như Merriweather).
- **Sửa hiển thị Chế độ tối & cảm ứng xoay ngang 270°**: Khắc phục lỗi thiếu nét phần dưới màn hình ở **Chế độ tối** và lỗi lệch vùng chạm **Cài đặt nhanh** khi xoay ngang 270°; sửa tự động cập nhật bìa sách gần đây và đồng hồ trên Trang chủ.
- **Tối ưu đọc sách, Giọng đọc AI & Readest Sync 1.0.8**: Dựng bìa sách tự động nhanh hơn, xử lý chuẩn ký tự đặc biệt; tăng tốc độ phản hồi **Giọng đọc AI (dpVTTS)** trên bản Plus; cập nhật **Readest Sync 1.0.8** hỗ trợ đồng bộ đầy đủ danh sách sách nhiều trang.
- **Ổn định Bluetooth, tiết kiệm pin & bảo vệ dữ liệu**: Cải thiện độ ổn định **nút bấm lật trang Bluetooth** và âm thanh Bluetooth (Plus); mở khóa mượt và tiết kiệm pin chờ hơn; tăng cường an toàn lưu cài đặt, sao lưu, **Truyền sách Wi-Fi**, **dpStore** và cập nhật **OTA**; bấm **Quay lại** có thể đóng nhanh hộp thoại đang kết nối mạng.
- **(EN) Sharper Quick Settings, balanced Shadow Home & accurate book fonts**: Renders **Quick Settings** with crisper, slightly larger system text; softens bold weight on **Shadow** Home; fixes variable fonts (such as Merriweather) rendering thinner than expected.
- **(EN) Night Mode & 270° landscape touch fixes**: Fixes **Night Mode** rendering on the lower half of the screen and **Quick Settings** touch alignment in 270° landscape; fixes recent-book cover updates and minute-by-minute Home clock refresh.
- **(EN) Smoother reading, AI Voice & Readest Sync 1.0.8**: Faster auto-generated covers and cleaner special-character handling; more responsive **AI Voice Reading (dpVTTS)** on Plus; updates **Readest Sync to 1.0.8** with full multi-page library sync.
- **(EN) Bluetooth stability, battery life & data safety**: More reliable **Bluetooth page-turners** and Bluetooth audio (Plus); smoother wake-up and better standby battery life; safer settings/backup storage, **Wi-Fi Transfer**, **dpStore**, and **OTA** updates; **Back** now cleanly dismisses active network dialogs.

## dpReader 2.0.6 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tối ưu hóa giao diện hệ thống**: Làm mượt và đen sâu nét chữ trên toàn bộ giao diện Cài đặt, Tập tin, Tủ sách và các trang con (16 mức xám sắc nét thay vì răng cưa); đồng bộ lại cỡ chữ tiêu đề `"Cài đặt"` và tinh chỉnh nhẹ cỡ chữ các dòng tiêu đề cho cân đối, dễ đọc hơn.
- **Phản hồi nhanh hơn trong menu đọc sách**: Tăng tốc độ đáp ứng khi chạm các mục cài đặt và công cụ ngay trong lúc đọc sách.
- **Kiểu màn hình khóa mới `Nguyên bản tràn viền`**: Hiển thị trọn vẹn ảnh bìa sách đang đọc ở 16 mức xám nguyên bản (không chữ, không khung phủ) trong mục *Bìa sách đang đọc*, rút ngắn thời gian vào màn hình khóa và tự động dựng bìa thay thế cho sách TXT/EPUB không có bìa.
- **(EN) System UI optimization**: Delivers smoother, crisper, and deeper black 16-level grayscale system typography across Settings, Files, Bookshelf, and sub-pages; aligns the root Settings header size and refines bold heading sizes for cleaner readability.
- **(EN) Snappier reader menu tap response**: Speeds up touch responsiveness across all in-reader bottom menu sheets.
- **(EN) New `Pure Full Cover` lock screen style**: Displays the current book cover full-screen in native 16-level grayscale (no text or overlay card) with faster lock-screen entry and automatic cover fallback for TXT/coverless books.

## dpReader 2.0.5 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nét chữ mặc định mới `dpMetal spBold` & `dpMetal DarkS`**: Đặt **`dpMetal spBold`** làm kiểu nét chữ mặc định ban đầu (nét đậm sắc, chuyển trang êm mắt và vẫn giữ tốc độ lật nhanh); thay thế `dpMetal Dark` bằng **`dpMetal DarkS`** giúp chữ đen sâu sắc nét, nền sạch dịu mắt và lật trang mượt hơn; sửa lỗi chọn `dpMetal White` bị quay về mặc định sau khi khởi động lại.
- **Nâng cấp hiệu ứng lật trang `Sóng Nhanh` và `Sóng Trắng Vỗ Bờ`**: Làm mịn làn sóng chuyển trang tự nhiên hơn và cân chỉnh độ sắc nét viền chữ khi lật trang.
- **Sửa lỗi làm mới toàn trang và chữ in đậm trên `Shadow`**: Khắc phục tình trạng tự động làm mới mỗi 8 trang khi bật đèn nền cao dù đã chọn chu kỳ khác (như 20 trang, 30 trang hoặc Tắt); sửa lỗi nhòe chữ đen in đậm trên giao diện Trang chủ **Shadow** và tối ưu bộ nhớ khi vẽ.
- **Ổn định Tủ sách & Kho ứng dụng**: Ngăn hiện tượng đứng/chậm Tủ sách khi tải ảnh bìa nhanh liên tiếp và mở rộng bộ đệm tiêu đề mạng cho **Kho ứng dụng (`dpStore`)**.
- **(EN) New default `dpMetal spBold` & `dpMetal DarkS`**: Sets **`dpMetal spBold`** as the new default text style (crisp bold ink with gentle transitions and fast turns); replaces `dpMetal Dark` with **`dpMetal DarkS`** for deep crisp black ink on a clean background; fixes `dpMetal White` reverting after reboot.
- **(EN) Upgraded `Fast Wave` & `White Wave` page turns**: Delivers smoother, more natural wave motion across the page with sharper glyph edges during turns.
- **(EN) Fixes 8-page forced refresh & `Shadow` bold text blur**: Respects the chosen full-refresh interval (e.g., 20, 30, or Off) at high frontlight levels; fixes blurry bold black text on the **Shadow** Home theme and moves its temporary buffer to PSRAM.
- **(EN) Bookshelf & `dpStore` stability**: Prevents Bookshelf stalls during rapid cover loading and increases HTTP header buffer capacity in **App Store (`dpStore`)**.

## dpReader 2.0.4 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tối ưu tốc độ chuyển trang & tải ảnh bìa trên Tủ sách**: Tăng tốc rõ rệt thao tác lật trang và tải ảnh bìa trong **Tủ sách** nhờ tận dụng cache ảnh bìa 96 bìa trên RAM, luồng làm mới nhanh vi sai (giữ cố định thanh điều hướng đáy), hoãn ghi bộ đệm khi lật nhiều trang liên tiếp và nạp lại đầy đủ ảnh bìa khi từ sách quay về Tủ sách — vẫn giữ nguyên độ sắc nét ảnh bìa và không chạy ngầm gây hao pin.
- **Công suất đèn nền 3 mức**: Hỗ trợ tùy chọn **Công suất đèn** (nổi bật trong *Cài đặt → Hiển thị → Đèn nền & Rung*) với 3 mức **Mức 0 (Mặc định)**, **Mức 1 (Sáng hơn)** và **Mức 2 (Sáng mạnh)** giúp tăng độ sáng tối đa khi đọc ban ngày mà vẫn giữ ánh sáng dịu mắt ở mức thấp ban đêm.
- **(EN) Faster Bookshelf page turns & cover loading**: Noticeably speeds up **Bookshelf** paging and cover rendering by reusing a 96-cover RAM raster cache, switching shelf turns to the differential fast-page refresh path (keeping the bottom dock steady), debouncing pack writes during rapid paging, and reliably reloading covers when returning from a book — preserving full cover sharpness with zero extra background battery drain.
- **(EN) 3-level Frontlight Power**: Includes **Frontlight power** (highlighted in *Settings → Display → Light & Haptic*) with **Level 0 (Default)**, **Level 1 (Brighter)**, and **Level 2 (Maximum)** for brighter daytime reading while retaining the gentle low-end night curve.

## dpReader 2.0.3 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tăng mức sáng đèn nền với 3 mức Công suất đèn**: Thêm tùy chọn **Công suất đèn** (hiển thị nổi bật nền đen chữ trắng trong *Cài đặt → Hiển thị → Đèn nền & Rung*) với 3 mức **Mức 0 (Mặc định)**, **Mức 1 (Sáng hơn)** và **Mức 2 (Sáng mạnh)** giúp màn hình sáng rõ hơn đáng kể khi đọc ngoài trời hoặc ban ngày, vẫn giữ nguyên đường cong gamma dịu mắt ở mức sáng thấp.
- **Tối ưu tốc độ quay về Trang chủ & tinh gọn Cài đặt**: Cache nền giao diện **Shadow**, tối ưu dựng bóng đổ/ảnh bìa, bỏ đọc tệp thừa và tăng tốc CPU + chuẩn bị nguồn màn hình sớm khi chuyển từ *Cài đặt / Tập tin / Tủ sách* về **Trang chủ** giúp thao tác phản hồi nhanh và mượt hơn hẳn. Làm nổi bật mục **Giao diện**, chuyển sang trang danh sách kèm chú thích ngắn, lồng chọn phong cách **Shadow** (*Khung cửa sổ / Nắng chiều*) vào ngay trong mục Shadow và tinh gọn trang **Đèn nền & Rung**.
- **(EN) Higher frontlight brightness with 3 Power Levels**: Adds **Frontlight power** (highlighted black-and-white card in *Settings → Display → Light & Haptic*) with **Level 0 (Default)**, **Level 1 (Brighter)**, and **Level 2 (Maximum)** for much brighter daytime readability while preserving the gentle low-end gamma curve at night.
- **(EN) Faster return to Home & streamlined Settings UI**: Caches the **Shadow** background in PSRAM, optimizes shadow/cover rendering, skips redundant flash reads, and boosts CPU + display power preparation when returning to **Home** from *Settings / Files / Bookshelf* for noticeably snappier navigation. Highlights **Theme** in *Personalization*, moves theme selection to a descriptive list with **Shadow** style selection nested inside, and streamlines **Light & Haptic**.

## dpReader 2.0.2 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Khắc phục sạc chậm ~1W & ổn định dòng sạc**: Sửa thứ tự ghi cặp thanh ghi dòng sạc trên CX25601N để đạt mức sạc chuẩn ổn định, tự động khôi phục giới hạn dòng sạc khi cắm cáp nếu bị trôi và bổ sung thông tin chẩn đoán bộ sạc vào tệp nhật ký lỗi.
- **Nâng cấp giao diện `Shadow` (`Khung cửa sổ` & `Nắng chiều`)**: Hiển thị thêm dòng **`Đã đọc X cuốn sách`** (tính cho sách đã đọc `≥ 99%`) trên cả hai phong cách `Shadow`; cân đối lại khoảng trống và đẩy cụm **Đọc gần đây** xuống gọn gàng ở **Khung cửa sổ**; bổ sung khối trích dẫn in đậm nghiêng mặc định theo **Chữ ký thanh trạng thái** và tăng đậm bóng đổ bìa sách ở **Nắng chiều**.
- **Công tắc bật/tắt chữ ký thanh trạng thái**: Thêm tùy chọn **Hiện chữ ký thanh trạng thái** trong *Cài đặt → Cá nhân hóa*, đồng bộ ẩn/hiện chữ ký trên thanh trạng thái, khối trích dẫn ở **Shadow — Nắng chiều** và **Nhật Ký**.
- **(EN) Stable full-speed charging (fixes ~1W slow-charge)**: Fixes CX25601N register-pair write ordering to keep full charging current, automatically restores drifted charging limits while plugged in, and adds charger diagnostics to exported device logs.
- **(EN) Refined `Shadow` Home themes (`Window` & `Afternoon Sun`)**: Adds a **`X books finished`** counter (`≥ 99%` read) to both `Shadow` styles; rebalances spacing and lowers the **Recently Read** shelf cleanly on **Window**; adds a bold-italic quote block linked to the status bar signature and a deeper hero cover shadow on **Afternoon Sun**.
- **(EN) Status bar signature toggle**: Adds **Show status bar signature** in *Settings → Personalization*, controlling the status bar, **Shadow — Afternoon Sun** quote block, and **Journal** fallback signature.

## dpReader 2.0.1 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Hai giao diện Trang chủ mới (`Shadow` & `Nhật Ký`) và bộ mặc định mới**: Bổ sung giao diện **Shadow** (gồm 2 phong cách **Khung cửa sổ** và **Nắng chiều** tùy chọn trong *Cá nhân hóa*) và giao diện **Nhật Ký** (tiện ích nhanh, tủ sách và kệ sách đọc gần đây). Cài mới hoặc khôi phục cài đặt gốc trên bản Đầy đủ/Plus sẽ dùng mặc định **Shadow — Khung cửa sổ**, Tủ sách **Ảnh Bìa Lớn** và Màn hình khóa **Ghép bìa — Đặt Lệch** (người dùng vẫn tự do đổi lại trong Cài đặt).
- **Màn hình khóa mới `Ghép bìa — Đặt Lệch` & tăng tốc tải ảnh bìa**: Thêm kiểu màn hình khóa **Đặt Lệch** (ghép bìa lộn xộn hỗ trợ ngẫu nhiên ảnh bìa, đặt cuốn đang đọc nổi bật phía trên, dải đen đáy hiển thị tên người dùng, `%` pin lúc khóa, số sách, tên sách, thanh tiến độ và tùy chọn ẩn/hiện chữ ký). Tăng tốc đáng kể tốc độ tải ảnh bìa ở Tủ sách lẫn màn hình khóa mà không làm hao thêm pin, đồng thời khắc phục lỗi vỡ hạt/đảo màu ảnh bìa.
- **Thiết kế mới trang Tập tin & nâng cỡ chữ toàn hệ thống**: Làm mới trang **Tập tin** cho mọi giao diện — chạm trực tiếp ô thẻ nhớ để duyệt tập tin, thêm 4 lối tắt nhanh (**Sách**, **Ảnh**, **Font**, **Lockscreen**), nút **Tiện Ích** và khu truyền tệp rõ ràng; đổi nút Tập tin trên thanh dock mặc định thành **Kho tiện ích**; nâng cỡ chữ dễ đọc trên trang Tập tin, Cài đặt và các giao diện Trang chủ.
- **Tối ưu hiển thị chữ đọc sách & tiết kiệm pin khi bật đèn nền**: Khôi phục nét chữ **dpMetal White** ở vị trí đầu danh sách (mặc định vẫn là **dpMetal Bold**); tự cân bằng cỡ chữ hiển thị giữa các phông chữ khác nhau để giãn dòng hài hòa hơn; cải thiện căn đều hai bên giảm khoảng trống thưa giữa các từ; bật **Ngủ nhẹ tự động** khi đọc có đèn nền (không nhấp nháy đèn) giúp kéo dài thời lượng pin ban đêm.
- **(EN) Two new Home themes (`Shadow` & `Journal`) and refreshed defaults**: Adds the **Shadow** Home theme (with **Window** and **Afternoon Sun** styles in *Personalization*) and the **Journal** Home theme (quick utilities, bookshelf, and recent reads). Fresh installs and factory resets on Full/Plus now default to **Shadow — Window**, **Large Covers** bookshelf, and **Asymmetric Collage** lock screen (fully customizable anytime in Settings).
- **(EN) New `Asymmetric Collage` lock screen & faster, sharper book covers**: Adds the **Asymmetric Collage** lock style (randomized scattered covers behind the current book, dark bottom gradient showing user name, lock-time battery `%`, book count, title, progress bar, and optional signature). Significantly speeds up bookshelf and collage cover loading with no extra battery drain, and fixes cover graininess/inversion issues.
- **(EN) Redesigned Files hub & larger system typography**: Refreshes **Files** across all themes with direct tap-to-browse SD card, 4 quick folder shortcuts (**Books**, **Pictures**, **Fonts**, **Lockscreen**), a **Utilities** button, and clearer file transfer options; swaps the default dock shortcut to **App Store**; enlarges text across Files, Settings, and Home themes for easier reading.
- **(EN) Smoother reading typography & better frontlight battery life**: Restores **dpMetal White** as the first text style option (keeping **dpMetal Bold** as default), normalizes visual font sizing for balanced line spacing across different typefaces, improves justified text alignment to avoid wide word gaps, and enables flicker-free **Auto Light Sleep** with the frontlight on for longer night-reading battery life.

## dpReader 2.0.0 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nâng cấp nét chữ `dpMetal Dark` đen sâu bền tương phản & làm rõ menu lật trang**: Nâng cấp thuật toán hiển thị **`dpMetal Dark`** giúp nét chữ đậm đặc, đen sâu và giữ độ tương phản tốt ngay cả khi bật đèn nền sáng cao; đổi nhãn mục **"Hiệu ứng lật trang"** thành **"Lật Trang & Làm Mới"** kèm mô tả tốc độ lật trực quan, dễ hiểu hơn.
- **Lật trang mượt sau khi qua chương, sửa vuốt về Trang chủ & tinh chỉnh cỡ tiêu đề chương**: Cắt bỏ độ khựng khi lật trang đầu tiên ngay sau khi vừa chuyển chương bằng cách dời thao tác lưu tiến độ sang lúc dừng đọc hoặc thoát sách; sửa lỗi vuốt từ cạnh dưới lên để về Trang chủ đôi khi bị nhận nhầm thành lật trang; tự động giảm cỡ chữ số chương và tiêu đề chương hài hòa hơn khi cỡ chữ đọc lớn (`≥ 50 px`).
- **Đo phần trăm pin ổn định khi cắm sạc & thức dậy**: Khắc phục tình trạng phần trăm pin bị nhảy tăng/giảm bất thường khi cắm hoặc rút cáp USB, hoặc ngay sau khi đánh thức máy từ chế độ ngủ.
- **Thanh vuốt đáy kiểu iOS ở Kho ứng dụng & nâng cấp `Readest Sync`**: Bổ sung thanh ngang chỉ dẫn ở cạnh dưới màn hình cho **Kho ứng dụng (`dpStore`)** và toàn bộ **Mini App** (vuốt từ dưới lên để quay về nhanh), căn giữa gọn nút **Làm mới** trên Kho ứng dụng; nâng cấp **`Readest Sync` (`v1.0.7`)** với thanh điều hướng 4 nút (`Đầu / Trước / Sau / Cuối`), bộ lọc đa tiêu chí, nhãn sách đã hoàn thành và hiển thị đúng phần trăm tiến độ trực tiếp từ đám mây Readest.
- **(EN) Upgraded `dpMetal Dark` contrast & clearer Page Turn menu**: Upgrades **`dpMetal Dark`** for deeper black strokes that stay crisp under high frontlight brightness, and renames **"Page Turn Effect"** to **"Page Turn & Refresh"** with plain, user-friendly speed descriptions.
- **(EN) Stutter-free chapter transitions, swipe-up Home fix & refined chapter headings**: Eliminates the brief stutter on the first turn after crossing into a new chapter by deferring progress saves until idle/exit, prevents bottom swipe-up Home gestures from accidentally turning a page first, and scales chapter numbers and titles down harmoniously at larger font sizes (`≥ 50 px`).
- **(EN) Rock-solid battery percentage on USB plug-in and wake**: Eliminates sudden battery `%` jumps when plugging/unplugging USB power or waking from sleep.
- **(EN) iOS-style swipe-up exit bar for `dpStore`/mini-apps & `Readest Sync` upgrade**: Adds a bottom home-indicator bar to **App Store (`dpStore`)** and all **mini-apps** (swipe up to exit) and centers the store **Refresh** label; upgrades **`Readest Sync` (`v1.0.7`)** with 4-button pagination (`First / Prev / Next / Last`), multi-criteria sorting/filtering, completed-book labels, and true cloud reading progress.

## dpReader 1.9.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Ngủ nhẹ liền mạch khi đọc sách, tiết kiệm pin hơn đáng kể**: Bỏ hẳn mốc tự đánh thức kiểm tra USB mỗi 5 giây khi máy đang ngủ nhẹ trên trang đọc tĩnh, giúp CPU nghỉ liên tục cho tới khi lật trang, chạm màn hình hoặc tới hạn tự khóa.
- **Tự động cập nhật phần trăm pin & biểu tượng sạc theo thời gian thực**: Khi cắm sạc, máy tự đo và làm mới cục bộ phần trăm pin cùng tia sét sạc trên Trang chủ (kể cả giao diện Ticket / I Love Book), các màn hình hệ thống, thanh trạng thái trên và chân trang đọc sách mà không làm hao thêm pin khi dùng pin bình thường.
- **Ổn định đồng bộ đo pin khi sạc & hiển thị chân trang**: Sửa lệch nhịp lấy mẫu pin khi đang cắm sạc, ngắt ngay chu kỳ sạc khi rút cáp để vào ngủ nhẹ tức thì, và bảo đảm cỡ chữ chân trang đọc sách luôn chuẩn xác khi làm mới cục bộ.
- **(EN) Uninterrupted Light Sleep while reading for longer battery life**: Removes the 5-second USB wake poll during Light Sleep on static reading pages so the device stays asleep continuously until a page turn, touch/key input, or auto-lock timeout.
- **(EN) Live battery percentage & charging icon updates while plugged in**: Automatically samples and partially refreshes battery `%` and the charging bolt icon across Home (including Ticket / I Love Book), system screens, and the reader top status bar and footer while charging, with zero extra refreshes on battery.
- **(EN) Charging gauge sync & reader footer stability**: Fixes charging-interval alignment, immediately returns to uncapped Light Sleep on unplug, and ensures consistent reader font scaling during partial footer/status updates.

## dpReader 1.9.8 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Ngủ nhẹ thông minh khi đọc sách & tối ưu pin sâu hơn**: Tự động vào chế độ ngủ nhẹ tiết kiệm pin lúc dừng đọc trên trang tĩnh, tự tắt ngủ nhẹ khi đang phát sách nói `dpVTTS` hoặc dùng âm thanh Bluetooth để không gián đoạn, và tự ngắt Wi-Fi Trợ lý AI sau 60 giây nghỉ (giải phóng hoàn toàn RAM, cache và Wi-Fi ngay khi thoát hoặc khóa máy).
- **Tiêu đề chương tách 2 dòng căn giữa & gọn đường dẫn dòng**: Tự động tách phần số chương (ví dụ `Chương 100 :`) lên dòng trên căn giữa và tên chương xuống dòng dưới căn giữa cho cả sách EPUB lẫn TXT, ẩn đường dẫn dòng trên các dòng tiêu đề chương mà vẫn giữ nguyên 100% vị trí đồng bộ **KoSync**.
- **Nâng cấp Night Mode & ổn định toàn hệ thống**: Bổ sung sóng hiển thị **Night Mode** dịu mắt, tối ưu phản hồi cảm ứng và khắc phục triệt để các lỗi rò rỉ tài nguyên nhỏ trên toàn hệ thống.
- **Kế thừa trọn bộ nâng cấp từ bản 1.9.7**: Bao gồm mở/thoát sách tức thì, lật trang & chuyển chương siêu mượt, bảng **Cài đặt nhanh** mới (2 thanh kéo độ sáng/ấm ngang kèm nút bật/tắt đèn riêng và biểu tượng Night Mode), chữ đen sắc nét, 4 mức giãn đoạn theo dòng và sửa lỗi con lăn Bluetooth.
- **(EN) Smart Auto Light Sleep while reading & deeper battery savings**: Automatically enters Light Sleep on static reading pages, pauses Light Sleep during `dpVTTS` or Bluetooth audio playback so audio never stutters, and turns off idle AI Assistant Wi-Fi after 60 seconds (fully freeing RAM, font cache, and Wi-Fi on AI exit or screen lock).
- **(EN) Centered two-line chapter headings & cleaner reading guides**: Intelligently splits chapter numbers (e.g., `Chapter 100 :`) onto a centered top line and chapter titles onto a centered line below for both EPUB and TXT books, hides dashed/dotted reading guides under chapter headings, and keeps **KoSync** offsets 100% intact.
- **(EN) Upgraded Night Mode & system-wide reliability**: Refines the gentler **Night Mode** waveform, improves touch responsiveness, and resolves small resource-leak edge cases across the firmware.
- **(EN) Includes everything from 1.9.7**: Retains instant book open/close, ultra-smooth page and chapter turns, the redesigned **Quick Settings** panel (horizontal brightness/warmth sliders, dedicated channel toggles, Night Mode icon), deeper black text, 4 line-based paragraph spacing stops, and the BLE scroll-wheel fix.

## dpReader 1.9.7 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Mở/thoát sách tức thì & lật trang mượt tuyệt đối**: Cắt bỏ các thao tác ghi thẻ nhớ không cần thiết khi mở/đóng sách, dời lưu dữ liệu sang lúc máy nghỉ và giữ sẵn bố cục các chương lân cận trong bộ nhớ giúp lật trang cũng như chuyển chương qua lại liền mạch, không khựng.
- **Tối ưu pin sâu hơn & thiết kế mới bảng Cài đặt nhanh**: Loại bỏ vòng lặp chờ ngầm khi đọc sách và gộp ghi tiến độ để máy nghỉ hoàn toàn trên trang tĩnh; làm mới **Cài đặt nhanh** với 2 thanh kéo độ sáng/ánh sáng ấm nằm ngang kèm nút bật/tắt đèn riêng, biểu tượng mặt trăng **Night Mode**, và hiển thị đồng bộ viên pin kèm `%` trên thanh trạng thái, chân trang và giao diện **I Love Book**.
- **Nâng cấp Night Mode, chữ đen sắc nét, giãn đoạn theo dòng & con lăn Bluetooth**: Tích hợp sóng màn hình **Night Mode** dịu mắt, tối ưu độ đen đặc của nét chữ và tinh gọn menu **Cài đặt phông chữ**, chuẩn hóa 4 mức giãn đoạn (`Không`, `1/2 dòng`, `1 dòng`, `2 dòng`, tương thích đồng bộ KOSync) và sửa lỗi con lăn Bluetooth lật nhầm hướng.
- **(EN) Instant book open/close & ultra-smooth page/chapter turns**: Eliminates redundant SD card writes during book open/close, defers metadata persistence to idle time, and keeps adjacent chapter layouts ready in memory for instant, stutter-free page and chapter navigation.
- **(EN) Deeper battery savings & redesigned Quick Settings**: Removes background reader spin-waits and coalesces progress checkpoints so the device rests completely on static pages; redesigns **Quick Settings** with horizontal brightness/warmth sliders, dedicated channel power buttons, a moon **Night Mode** icon, and unified battery `%` + capsule icon across the status bar, reader footer, and **I Love Book**.
- **(EN) Upgraded Night Mode, deeper black text, line-based paragraph spacing & BLE wheel fix**: Adds a gentler **Night Mode** waveform, sharpens deep-black glyph rendering with a flattened **Font Settings** menu, enforces 4 line-based paragraph spacing stops (`None`, `1/2 line`, `1 line`, `2 lines`, KOSync-safe), and fixes BLE scroll-wheel page-turn reversals.

## dpReader 1.9.6 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Pin chính xác, mượt mà & hết sụt ảo 40% → 6–7%**: Nâng cấp thuật toán đo pin 3 tầng riêng cho cell cao áp `4.40 V`, khắc phục triệt để lỗi phần trăm pin tụt ảo từ khoảng 40% xuống 6–7% và kẹt 99% khi sạc đầy; phần trăm pin giảm đều theo mức dùng thực tế đến 0%.
- **Vào Tập tin tức thì, đóng Quick Settings mượt & mở/đóng sách nhanh hơn**: Mở mục **Tập tin** từ Trang chủ không còn độ trễ quét thẻ nhớ, chạm thanh điều hướng dưới Trang chủ ăn ngay từ lần đầu, đóng **Quick Settings** mượt mà không chớp xóa trắng, và rút ngắn thời gian mở/đóng sách trong khi vẫn giữ thông báo *Đang mở sách…* / *Đang đóng sách…*.
- **Tối ưu ổn định & tiết kiệm pin hệ thống**: Bảo toàn tiến độ sách khi khóa/ngủ máy từ **Trợ lý AI**, tự động làm mới danh sách Tập tin sau khi rút cáp USB chép sách, dọn sạch Wi-Fi khi thoát truyền sách/kho ứng dụng, và sửa lỗi hiển thị phông chữ biến thiên tiếng Việt.
- **(EN) Accurate battery gauge (no 40% → 6–7% cliff or 99% plateau)**: Upgrades to a 3-layer HV `4.40 V` fuel gauge that eliminates sudden drops below 40% and 99% full-charge plateaus for smooth, realistic discharge down to 0%.
- **(EN) Instant Files entry, smooth Quick Settings close & faster book open/close**: Opens **Files** instantly from Home, makes bottom-nav taps respond on first touch, removes the white flash when closing **Quick Settings**, and speeds up book open/close while keeping the *Opening book…* / *Closing book…* notices.
- **(EN) System stability & idle power refinements**: Preserves reading progress when locking from **AI Assistant**, refreshes Files automatically after USB copy, tears down Wi-Fi cleanly on transfer/store exit, and fixes Vietnamese variable-font rendering.

## dpReader 1.9.5 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Thống kê toàn sách, thời gian đọc xong `~` & chân trang linh hoạt**: Hiển thị số trang toàn sách (`Số trang / toàn sách`) theo nhịp đọc thực tế và thời gian ước tính đọc xong có tiền tố `~` trên chân trang cũng như bảng Thống kê; cho phép đặt tối đa 2 mục ở **Bên trái**, **Bên phải** và **Ở giữa** (khi tắt **Tên chương**).
- **Mặc định nét chữ `dpMetal Bold` & sửa thanh trạng thái đè Trợ lý AI**: Bật sẵn **`dpMetal Bold`** làm chế độ nét chữ mặc định (có thể tùy chỉnh lại trong Cài đặt phông chữ) và khắc phục lỗi thanh trạng thái đè lên phần đầu màn hình **Trợ lý AI** khi vừa mở.
- **Nghe `dpVTTS` mượt hơn, biểu tượng tai nghe Bluetooth & tiết kiệm pin**: Tinh chỉnh bộ đệm phát và xung nhịp giúp **`dpVTTS`** (bản Plus) chạy mượt mà không vấp, thêm biểu tượng tai nghe lên thanh trạng thái khi kết nối tai nghe Bluetooth (tự ngắt sau 5 phút không nghe), và tối ưu giấc ngủ rảnh / chờ cảm ứng để giảm hao pin.
- **(EN) Whole-book page count, `~` reading time & flexible footer**: Adds real-pace whole-book page count and `~`-prefixed estimated time left in both the footer and Book Stats; allows up to 2 items on the **Left**, **Right**, and **Center** (when **Chapter title** is off).
- **(EN) Default `dpMetal Bold` & AI status bar fix**: Sets crisp **`dpMetal Bold`** as the default text style (customizable anytime in Font Settings) and fixes the status bar overlapping the top of the **AI Assistant** screen.
- **(EN) Smoother `dpVTTS`, Bluetooth headphones icon & deeper power savings**: Smooths **`dpVTTS`** audio buffering and clock scaling (Plus), adds a status-bar headphones icon for active Bluetooth audio (auto-disconnecting after 5 minutes idle), and cuts idle background battery drain.

## dpReader 1.9.4 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **27 khung viền trang & lồng thanh trên/dưới vào khung**: Bổ sung **16 khung viền khắc gỗ** đa thể loại (8 mẫu kinh dị/giật gân sắc nét cùng 8 mẫu mới: Tiên hiệp, Kiếm hiệp, Kỳ ảo, Steampunk, Trinh thám, Lãng mạn, Hàng hải, Cung đình) tràn sát mép màn hình, giữ nguyên viền khi lật trang, kèm công tắc lồng thanh trạng thái và chân trang mảnh bo tròn vào bên trong khung.
- **Xoay màn hình đọc 4 hướng (`0° / 90° / 180° / 270°`) & tận dụng trọn trang ngang**: Chọn trực tiếp hướng xoay trong **Cài đặt đọc**, tự động nạp phông và xoay nhanh mượt mà; chế độ đọc ngang `90° / 270°` hiển thị thêm dòng chữ sát lề dưới và căn giữa dọc cân đối phần trống còn lại.
- **Kẻ Ô vở khớp lề chữ, mở menu nhanh & tăng ổn định**: Căn lưới **Ô vở** thẳng hàng theo lề nội dung và độ giãn dòng; cải thiện độ nhạy khi mở menu đọc/cài đặt phông chữ từ thao tác vuốt, cùng nhiều tinh chỉnh ổn định hệ thống và chẩn đoán pin.
- **(EN) 27 page borders & nested bars**: Adds **16 crisp multi-genre woodcut borders** (8 sharpened horror/thriller and 8 new themes: Xianxia, Wuxia, Fantasy, Steampunk, Detective, Romance, Nautical, Imperial) flush to the screen edges, preserves borders across every page turn, and adds a toggle to nest the status bar and slim rounded footer inside the frame.
- **(EN) 4-way book rotation (`0° / 90° / 180° / 270°`) & fuller landscape pages**: Adds direct rotation selection in **Reading Settings** with smooth quick-rotate; landscape `90° / 270°` fits an extra line of text into the lower space and centers remaining slack vertically.
- **(EN) Margin-aligned notebook grid, faster menus & stability refinements**: Aligns **Notebook Grid** cells to text margins and line spacing, speeds up reader and font menu opening after swipes, and includes broad system stability and battery diagnostic improvements.

## dpReader 1.9.3 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Kho tiện ích `dpStore` mặc định trên Trang chủ & chạm mở ngay 1 lần**: Ghim sẵn biểu tượng **Kho tiện ích** ở ô đầu tiên của mục **Tiện Ích** ngoài Trang chủ (có thể ghim thêm tiện ích con ra Trang chủ hoặc tùy chỉnh lại bất kỳ lúc nào), đồng thời khắc phục lỗi phải chạm 2 lần mới mở biểu tượng khi máy đang nghỉ.
- **Tiện ích `Lịch Âm` & `Readest Sync`**: Tích hợp sẵn **Lịch Âm** (tra cứu âm dương lịch Việt Nam, ngày giờ Hoàng Đạo với chữ số ngày âm/dương cỡ lớn cân đối) và **Readest Sync** (đăng nhập nhanh bằng mã QR để tải sách EPUB từ đám mây Readest và đồng bộ tiến trình đọc hai chiều; có ghi chú rõ việc dùng cấu hình đồng bộ Readest để dễ đổi lại khi cần).
- **Trợ lý AI lưu nhiều cấu hình & menu Phông chữ tiện hơn**: Cho phép lưu riêng cấu hình và khóa API cho từng nhà cung cấp AI (Gemini, Groq với mẫu điền sẵn `openai/gpt-oss-120b`, OpenRouter, OpenAI, Tùy chỉnh) để chuyển đổi nhanh mà không phải nhập lại; đưa hai mục **Khung viền trang** và **Chữ cái đầu đoạn lớn** ra ngay trang chính **Cài đặt phông chữ**, đồng thời tối ưu tiết kiệm pin và phản hồi mượt mà.
- **(EN) `dpStore` on Home with single-tap launch**: Pins **App Store** (`dpStore`) as the default first slot in the Home **Utilities** card (customizable anytime) and fixes the idle wake issue so tapping a Home utility icon opens it on the very first tap.
- **(EN) Built-in `Lunar Calendar` & `Readest Sync` mini-apps**: Includes **Lunar Calendar** (Vietnamese lunisolar dates, zodiac hours and large balanced date numbers) and **Readest Sync** (QR sign-in to download EPUBs from Readest cloud and sync progress two-way, with clear sync configuration notes).
- **(EN) Multi-preset AI persistence & streamlined Font Settings**: Saves separate configurations and API keys per AI provider (Gemini, Groq prefilled with `openai/gpt-oss-120b`, OpenRouter, OpenAI, Custom) for instant switching; moves **Page Border** and **Drop Cap** directly into the main **Font Settings** menu, alongside battery and responsiveness optimizations.

## dpReader 1.9.2 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Khung viền trang sách sắc nét & tùy chỉnh lề tới khung**: Bổ sung mục **Khung viền trang** trong **Tùy chỉnh** với 8 mẫu khung nghệ thuật đen đậm sắc nét (mặc định **Vân mây Như Ý**, có thể đổi hoặc tắt viền bất cứ lúc nào), cho phép chỉnh riêng **Lề trái / phải** và **Lề trên / dưới** từ nội dung sách tới khung viền mà vẫn giữ tốc độ lật trang nhanh và không bị ảnh minh họa che mất viền.
- **Chữ `dpMetal Bold` đồng nhất & căn thẳng thanh trạng thái**: Giữ độ đậm nét chữ **dpMetal Bold** ổn định ở mọi mức đèn nền (`0%–100%`) khi tắt tự tăng độ đậm mức 2; căn thẳng hàng tên sách với đồng hồ và pin trên thanh trạng thái trang đọc (kể cả khi xoay ngang).
- **Đọc sách nói `dpVTTS` `0.9x` & tiết kiệm pin âm thanh Bluetooth (bản Plus)**: Đổi mức tốc độ đọc `0.75x` thành **`0.9x`** tự nhiên dễ nghe hơn; khắc phục kẹt trạng thái và tự giải phóng kết nối chờ Bluetooth khi hủy quét/kết nối hoặc rời màn hình âm thanh để tiết kiệm pin lúc máy nghỉ.
- **(EN) Crisp page borders & adjustable inner margins**: Adds **Page Border** under **Customize** with 8 sharp, dark artistic borders (default **Ruyi Cloud**, switchable or removable anytime) plus independent horizontal and vertical inner margin controls while keeping fast page turns and protecting borders from full-bleed images.
- **(EN) Consistent `dpMetal Bold` & aligned status bar**: Keeps **dpMetal Bold** stroke weight uniform across all frontlight levels (`0%–100%`) when the tier-2 boost is off, and aligns the book title cleanly with the clock and battery indicators on the reader status bar (in both portrait and landscape).
- **(EN) `0.9x` `dpVTTS` speed & lower idle Bluetooth power drain (Plus)**: Replaces the `0.75x` reading speed with a more natural **`0.9x`**, and releases idle Bluetooth audio links when cancelling scan/connect or leaving the audio settings screen.

## dpReader 1.9.1 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Đọc & lật trang ổn định, tiết kiệm pin**: Khắc phục triệt để lỗi tự khởi động lại khi mở sách, đổi độ đậm và lật trang liên tục lúc máy hạ xung tiết kiệm điện hoặc thức dậy từ chế độ ngủ nhẹ.
- **Tùy chọn độ đậm chữ theo đèn nền**: Thêm công tắc trong bảng **Độ đậm chữ** để bật/tắt tự động tăng độ đậm chữ mức 2 khi bật đèn nền sáng cao (hỗ trợ lưu trong Sao lưu & Khôi phục).
- **Âm thanh `dpVTTS` & Bluetooth ổn định sau ngủ sâu (bản Plus)**: Khắc phục lỗi mất tiếng khi phát sách nói sau thời gian máy ngủ sâu; làm lớn chữ khung hướng dẫn cài gói giọng đọc kèm mã QR tải nhanh Voices.
- **Làm mới trang Mạng WiFi, Đầu đọc USB & Báo lỗi Web Flash**: Đồng bộ khung viền đen sắc nét trên các trang **Mạng WiFi**, nới thoáng bố cục trang **Đầu đọc USB**, và nâng cấp mục **Góp ý & Báo lỗi** trên Web Flash (nhập email nhận phản hồi từ dev & đính kèm nhiều tệp log máy).
- **(EN) Rock-solid reading & page turns with power savings**: Fixes restarts when opening books, toggling text weight, or turning pages continuously while scaling CPU clock or waking from Light Sleep.
- **(EN) Frontlight Tier-2 boldness toggle**: Adds a toggle inside **Text Boldness** to enable or disable automatic level-2 boldness boost under bright frontlight (included in Settings Backup & Restore).
- **(EN) Reliable `dpVTTS` audio & Bluetooth after Deep Sleep (Plus)**: Fixes silent playback after Deep Sleep and enlarges the Voices setup guide with a quick QR link.
- **(EN) Refreshed Wi-Fi, USB Reader & Web Flash Feedback**: Unifies crisp black borders on **Wi-Fi Network** screens, adds generous padding on **USB Reader**, and upgrades Web Flash **Feedback & Bug Report** with a required reply email and multi-file log attachment.

## dpReader 1.9.0 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Chữ viết & gạch chân rõ nét, không mờ dần**: Khắc phục hiện tượng chữ và gạch chân bị mờ dần hoặc răng cưa khi đọc nhiều trang liên tiếp; làm đậm nét gạch chân ghi chú đã lưu và đường dẫn đọc, đồng thời tăng tần suất làm sạch trang khi bật đèn nền sáng cao.
- **Gạch chân đoạn đang phát `dpVTTS` (bản Plus)**: Đổi đánh dấu đoạn văn đang đọc sang đường gạch chân liền mạch dưới từng dòng thay cho vạch dọc bên trái.
- **Tiết kiệm pin khi nghe đọc sách & chờ rảnh**: Tự ngắt kết nối tai nghe Bluetooth khi dừng đọc hoặc khóa máy, cho phép máy hạ xung nhịp khi phát `dpVTTS` / Nghe bỏ túi, tối ưu Wi-Fi Trợ lý AI khi rảnh (và không tự bật Wi-Fi khi chưa nhập API Key), chuyển các hộp thoại tĩnh sang chờ sự kiện, giải phóng tác vụ nền khi khóa máy/tháo thẻ, và dọn sạch cảnh báo lúc khởi động.
- **(EN) Crisp, fade-free reading & sharper underlines**: Fixes progressive fading and jagged glyph edges over consecutive page turns; darkens saved highlight underlines and reading-guide lines while keeping high-brightness page refreshes clean.
- **(EN) Continuous paragraph underline for `dpVTTS` (Plus)**: Replaces the left margin bar with a continuous underline beneath each line of the currently spoken paragraph.
- **(EN) Major battery & idle optimizations**: Disconnects Bluetooth headphones on TTS stop/lock, allows dynamic CPU scaling during `dpVTTS` / Pocket Listen, skips Wi-Fi startup when AI key is missing and drops idle AI Wi-Fi to Modem-Sleep, parks settled overlays on event-wait, frees background stacks on lock/unmount, and eliminates boot log warnings.

## dpReader 1.8.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Đọc sách bằng giọng nói tiếng Việt & tiếng Anh ngoại tuyến (dpVTTS, bản Plus)**: Nghe đọc sách trực tiếp trên máy không cần mạng Internet qua loa ngoài âm lượng lớn hơn hoặc tai nghe Bluetooth, hỗ trợ chỉnh tốc độ, hẹn giờ tắt, chuyển câu, đánh dấu đoạn đang đọc và chế độ nghe bỏ túi tắt màn hình.
- **Trợ lý AI đàm thoại giọng nói & giữ kết nối ổn định**: Bản Plus hỗ trợ nhấn giữ để hỏi AI bằng giọng nói và nghe AI đọc trả lời; cả Standard và Plus đều giữ Wi-Fi ổn định xuyên suốt phiên AI (tự tắt ngay khi thoát/khóa màn hình) và khắc phục lỗi khởi động lại khi hỏi từ đoạn đánh dấu trong sách.
- **Chữ đọc sách sắc nét hơn (dpMetal Dark 2 & Bold mới)**: Bổ sung chế độ **dpMetal Dark 2** nét đen đều không bệt, làm mới **dpMetal Bold** nét đậm hơn mà vẫn lật trang nhanh, cùng chu kỳ làm sạch trang thoáng hơn khi bật đèn nền sáng cao.
- **Cải thiện trang Góp ý & chuyển nhánh OTA tự động**: Nút **Gửi báo cáo** và hàng nút phân loại nổi bật nền đen chữ trắng, khung hướng dẫn mã QR rõ nét dễ đọc hơn; người dùng đang ở nhánh **Full** tự động cập nhật lên **Plus**, người dùng **Love Book** tự động cập nhật sang **Standard** (giữ nguyên giao diện I Love Book).
- **(EN) Offline Vietnamese & English Text-to-Speech (dpVTTS, Plus edition)**: Listen to books completely offline with boosted built-in speaker loudness or Bluetooth headphones, complete with speed controls, sleep timer, sentence skipping, active paragraph highlighting, and screen-off pocket listening.
- **(EN) Voice AI Assistant & smoother AI sessions**: Plus adds Push-to-Talk voice questions and spoken AI replies; both Standard and Plus keep Wi-Fi active throughout an AI session (tearing down immediately on exit/lock) and fix restarts when asking AI about highlighted passages.
- **(EN) Crisper book typography (dpMetal Dark 2 & refreshed Bold)**: Adds **dpMetal Dark 2** for even, crisp strokes without ink blotching, refreshes **dpMetal Bold** for darker strokes with fast page turns, and extends clean refresh intervals at high frontlight brightness.
- **(EN) Clearer Feedback UI & automatic OTA migration**: High-contrast black-on-white/inverted buttons and legible multi-line QR instructions on the Feedback page; existing **Full** devices update automatically to **Plus**, while **Love Book** devices migrate seamlessly to **Standard** (preserving the I Love Book home style).

## dpReader 1.8.8 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Thêm mục **Góp ý & Báo lỗi** trực tuyến (tự động đính kèm nhật ký khi cần) và trang **Giới thiệu Firmware** kèm mã QR mở nhanh Web Flash `dpreader.pages.dev`; gom nhóm **Bảo Trì - Báo Lỗi** gọn gàng hơn.
- Chữ và đường khung trên các trang **Cài đặt** và **Tập tin** đen đậm, sắc nét hơn; khắc phục dứt điểm lỗi nháy và kẹt trắng màn hình khi điều hướng Cài đặt.
- Cải tiến thao tác đọc sách: chế độ lật trang trái/phải dùng 1/4 mép trái cho trang trước, hỗ trợ vuốt sang phải (kể cả vuốt chéo) để lùi trang, và vẫn bấm được 3 nút cảm ứng mặt trước khi bật Khóa cảm ứng.
- **Tủ sách** và **Tập tin** lưu đệm danh sách & bìa để mở lại tức thì, siêu tiết kiệm pin; bổ sung thống kê đọc sách trong ngày, hỗ trợ tay lật trang Bluetooth **JX-11** và tăng tốc kiểm tra/tải bản cập nhật OTA qua Cloudflare Pages.
- Adds online **Feedback & Bug Report** (with optional diagnostic log upload) and an **About Firmware** page with a quick Web Flash QR code (`dpreader.pages.dev`), organizing tools under **Maintenance - Bug Report**.
- Makes **Settings** and **Files** text and borders crisper and darker black, and fixes white-screen / black-white flash lockups when navigating Settings.
- Refines reading controls: left/right tap mode reserves the left 1/4 for previous page, right/diagonal-right swipes turn back, and the 3 front capacitive keys stay active under Touch Lock.
- Caches **Library** and **Files** listings for instant reopening and lower battery drain, adds today's reading stats, supports the **JX-11** Bluetooth page turner, and speeds up OTA updates via Cloudflare Pages.

## dpReader 1.8.7 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Tinh chỉnh sắc độ và hiệu ứng lật trang chữ trong trình đọc; căn lại phần trăm pin, biểu tượng pin và đồng hồ. Đồng hồ và pin trên trang đọc được cập nhật cùng lần lật trang.
- Bố cục đọc mặc định gọn hơn với lề 12 px, giãn dòng −20%, giãn ký tự −1 px, giãn đoạn 10% và khoảng cách từ −3 px; giữ các tùy chọn đã lưu.
- Tăng vùng chạm thao tác AI, báo rõ khi hủy yêu cầu hoặc máy chủ phản hồi chậm và tăng thời gian chờ phản hồi. Tăng tương phản chữ ở trang Thống kê đọc sách.
- Refines reader text tones and page-turn effects, aligns battery and clock indicators, and updates the reading-page clock and battery together with page turns.
- Uses a more compact default reading layout: 12 px margins, −20% line spacing, −1 px character spacing, 10% paragraph spacing and −3 px word spacing; saved preferences are preserved.
- Enlarges AI action touch targets, clarifies cancellation and slow-server messages, and allows more response time. Increases text contrast on Reading Statistics.

## dpReader 1.8.6 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Mức pin lấy từ bộ đo pin và cập nhật cả khi đang dừng ở một trang sách. Máy duy trì chế độ tự ngắt sạc khi khóa màn hình.
- Battery readings come from the fuel gauge and update while a book page is open. Automatic charge termination stays enabled while the screen is locked.

## dpReader 1.8.5 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Sạc pin nhanh & báo % pin chính xác hơn**: Cải thiện tốc độ, độ ổn định khi sạc pin và hiển thị mức phần trăm pin sát với điện áp thực tế.
- **Mượt mà & phản hồi nhanh hơn**: Lật trang êm và nhanh hơn (kể cả chế độ tối), mở sách, chuyển chương, duyệt kệ sách và tương tác trợ lý AI mượt hơn.
- **Tiết kiệm pin & gọn nhẹ hơn**: Giảm tiêu hao pin khi đọc sách, chờ rảnh và khóa màn hình; đồng thời dọn dẹp mã nguồn thừa giúp hệ thống vận hành ổn định hơn.
- **(EN) Faster charging & accurate battery percentage**: Improved charging speed and stability with more accurate battery level reporting.
- **(EN) Smoother & more responsive experience**: Faster, smoother page turns (including dark mode) plus quicker book opening, chapter switching, bookshelf browsing, and AI assistant replies.
- **(EN) Better battery life & cleaner system**: Lower power drain while reading, idle, or locked, alongside codebase cleanup for improved everyday reliability.

## dpReader 1.8.4 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Chữ viết & hiển thị đọc sách**:
  - Giữ đúng độ đậm nét chữ đã chọn khi đóng/mở lại sách hoặc sau khi đánh thức máy.
  - Tinh chỉnh thuật toán hiển thị chữ 4 mức xám và bù nét theo đèn nền giúp chữ sắc nét, ít lem và ổn định hơn.
  - Giữ đường cong độ sáng đèn nền dịu mắt ở mức thấp.
- **Giao diện, AI & Cài đặt**:
  - Sửa thao tác chạm bật/tắt AI và điều hướng trong các màn hình Cài đặt.
  - Khôi phục hiển thị màn hình chào mừng sau khi đặt lại cài đặt gốc.
- **Ổn định hệ thống & pin**:
  - Khắc phục lỗi văng ứng dụng khi mở sách/phông chữ và tối ưu thu hồi bộ nhớ đệm.
  - Sửa các vòng lặp chờ gây hao pin ngầm khi tháo thẻ nhớ, dùng trang chuyển BLE hoặc rời phiên AI khi mất kết nối.

## dpReader 1.8.2 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Tự động Light Sleep khi đọc sách & cắt nguồn CPU động (S1)**: Máy tự vào Light Sleep và ngắt nguồn lõi CPU (`CONFIG_PM_POWER_DOWN_CPU_IN_LIGHT_SLEEP=y`, `light_sleep_enable = !recovering`) trong lúc đọc trang tĩnh, Trang chủ, menu đã ổn định (khi đèn nền tắt, Wi-Fi/BLE tắt, không USB MSC/VBUS/SOF), và trong giai đoạn Lock Light Sleep khi khóa máy. Dùng ngưỡng `80 ms` (`8` tick ở `100 Hz`, `wait_ms >= 80`) và chu kỳ kiểm tra cắm cáp USB `2000 ms` (`METALIO_USB_AUTO_SLEEP_POLL_MS`) để hạn chế ngủ vụn; đánh thức tức thì qua GPIO2/5/61.
- **Tạm ngắt USB PHY khi chạy pin (P2)**: Khi chạy pin và không có VBUS/SOF/`download_prepared`, `metalio_usb_runtime_power_sync()` tắt PAD PHY của USJ và USB SRAM (`metalio_usb_sleep_suspend()`), giữ clock APB cho tick hook `100 Hz`, và tự bật lại kèm cửa sổ `2 s` khi cắm cáp USB hoặc mở USB Storage.
- **Ổn định quét màn hình & giữ trọn sóng 22 pha**: Tái nạp xung CKV (`ckv_rmt_build_signal()`) vào `RMTMEM` và bật lại nguồn SRAM `LCD_CAM` `trans_buffer` trong `epd_lcd_set_active_clocks(true)` sau mỗi lần thức dậy từ Light Sleep; cân bằng chia dòng `7/15` Core 0 – `8/15` Core 1 trong `render_lcd.c`; hỗ trợ hạ PCLK thực tế về `12 MHz` và phục hồi tối đa một lần mỗi lệnh gọi khi underrun mà không tắt sóng đẩy thẳng 22 pha (`ripple_should_disable()`).
- **(EN) Automatic Reading Light Sleep & Dynamic CPU Power-Down (S1)**: Enables tickless Light Sleep with dynamic CPU retention (`CONFIG_PM_POWER_DOWN_CPU_IN_LIGHT_SLEEP=y`, `light_sleep_enable = !recovering`) during settled reading, Home, and menu waits (when frontlight, Wi-Fi, BLE, and USB are off), as well as during Lock Light Sleep. Uses an `80 ms` (`8`-tick at `100 Hz`, `wait_ms >= 80`) sleep threshold and `2000 ms` VBUS poll interval (`METALIO_USB_AUTO_SLEEP_POLL_MS`) to avoid micro-sleep churn, waking immediately on GPIO2/5/61.
- **(EN) USB PHY Suspend on Battery (P2)**: Powers down the USB Serial/JTAG PHY and SRAM via `metalio_usb_sleep_suspend()` on battery while keeping APB clock for the `100 Hz` tick hook, resuming automatically with a `2 s` grace window on VBUS attach or USB Storage entry.
- **(EN) Panel Scan Stability & Preserved 22-Phase Text Ripple**: Rebuilds RMT CKV timing (`ckv_rmt_build_signal()`) and restores `LCD_CAM` `trans_buffer` SRAM power in `epd_lcd_set_active_clocks(true)` after Light Sleep wake; rebalances dual-core row feeding (`7/15` Core 0 / `8/15` Core 1 in `render_lcd.c`); adds real `12 MHz` PCLK fallback with single-pass underrun recovery while keeping the 22-phase direct-drive text waveform enabled (`ripple_should_disable()`).

## dpReader 1.7.8 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Màn hình khóa ảnh trong suốt ngẫu nhiên**: Chọn một thư mục chứa ảnh PNG trong suốt trên thẻ nhớ để máy tự đổi hình trang trí mỗi lần khóa màn hình, vẫn giữ nguyên trang sách đang đọc phía sau.
- **Tra từ điển rõ ràng, dễ đọc hơn**: Tăng cỡ chữ nội dung, tô đậm và làm nổi bật các mục lớn; hiển thị đầy đủ hơn các ký tự phiên âm và ký hiệu từ điển; căn lề gọn gàng không tràn màn hình và tìm từ chính xác hơn.
- **Lật trang mượt hơn ở chế độ dpMetal Dark**: Giảm cảm giác nháy chữ khi lật trang và phản hồi chạm nhanh hơn.
- **Tiết kiệm pin và ổn định hơn**: Máy cài mới mặc định tự tắt nguồn sau 2 giờ khóa màn hình; khi khóa cảm ứng sẽ tránh chạm nhầm tốt hơn (vẫn kéo từ mép trên để mở Bảng điều khiển nhanh); lật sách, xem ảnh bìa, tải phông chữ và đồng bộ giờ ổn định hơn.
- **(EN) Random transparent PNG lock-screen stickers**: Pick a folder of transparent PNG images on your SD card to automatically rotate lock-screen artwork while keeping your current reading page visible behind it.
- **(EN) Clearer, easier-to-read dictionary popups**: Larger definition text, bold and larger section headings, fuller phonetic and dictionary symbols, cleaner page layout without overflow, and more reliable word lookups.
- **(EN) Smoother dpMetal Dark page turns**: Reduced end-of-turn flicker and quicker touch response.
- **(EN) Better battery life and everyday reliability**: New installations default to auto power-off after 2 hours on the lock screen; Touch Lock ignores accidental screen taps more reliably (top-edge swipe still opens Quick Settings); smoother book reading, cover viewing, online font downloads, and clock sync.

## dpReader 1.7.7 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Rút ngắn thời gian thức dậy từ Deep Sleep bằng cách bỏ lượt quét NVS và ghi `session` lên thẻ SD dư thừa, đồng thời chờ cảm ứng ổn định trong lúc khởi tạo bo. Thông báo “Đang thức…” dùng quét nhanh DU20. Bản Full dùng danh sách sách đã lưu để mở Trang chủ và cập nhật danh sách khi Trang chủ rảnh. Bộ cài toàn phần qua USB còn cập nhật bootloader để giảm kiểm tra khi thức dậy.
- Giảm công việc khi đọc và chờ. S31 hạ xung khi rảnh xuống 40 MHz, dùng Flash Deep Power-Down trong Light Sleep, bật chế độ tự giám sát của FT6336U và dùng `WIFI_PS_MAX_MODEM` khi Wi-Fi STA rảnh. Trình đọc lưu tiến độ định kỳ sau 12 lượt lật và giãn thời gian thử lại khi gặp lỗi thẻ SD. Máy cài mới bật mặc định Deep Sleep và tự tắt nguồn.
- `FLASH_FULL_IMAGE` tự chọn cổng USB khi chỉ kết nối một thiết bị.
- (EN) Shorten Deep Sleep wake by skipping redundant NVS scans and SD session writes and overlapping touch settling with board initialization. The wake notice uses fast DU20. Full opens Home from a saved book list and refreshes it when Home is idle. A full USB installation also updates the bootloader to reduce wake checks.
- (EN) Reduce work while reading and idle with 40 MHz idle DFS, flash Deep Power-Down in Light Sleep, FT6336U auto-monitor and `WIFI_PS_MAX_MODEM` when STA is idle. Save reading progress every 12 page turns and back off after SD errors. Deep Sleep and automatic power-off default to on for new installations.
- (EN) `FLASH_FULL_IMAGE` selects the USB port automatically when a single device is connected.

## dpReader 1.7.6 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Chọn một thư mục JPG, JPEG hoặc PNG trên thẻ SD làm nguồn ảnh khóa. Máy ưu tiên đổi ảnh mỗi lần khóa, tìm tiếp khi gặp ảnh hỏng và bỏ lựa chọn khi thư mục bị xóa trong Quản lý tệp.
- Phục hồi độ đen của trang chữ đầu tiên sau trang EPUB có minh họa. Ảnh giải mã lỗi không kích hoạt xóa trắng ở trang sau.
- Tăng cỡ chữ nội dung chú thích và định nghĩa từ điển lên 40 px. Tăng tốc tra chỉ mục StarDict thường và gzip.
- Kiểm tra ba mẫu điện áp mới cách nhau 15 giây trước khi tắt máy do pin yếu. Bỏ lượt đọc IC sạc dành cho quyết định tắt máy khi pin còn tốt.
- (EN) Select an SD card folder of JPG, JPEG or PNG files for the lock screen. Each lock prefers a different image, skips damaged files and clears the selection if the folder is deleted in File Manager.
- (EN) Refresh the first text page after an EPUB illustration to restore text contrast. A failed image decode no longer triggers a white clear on the following page.
- (EN) Increase footnote and dictionary definition text to 40 px and speed up plain and gzip StarDict index lookups.
- (EN) Require three fresh low-voltage samples 15 seconds apart before shutting down. Skip the shutdown-specific charger check while the battery is healthy.
