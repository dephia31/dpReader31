## dpReader 2.4.3 · Metalio 4.7 (ESP32-S31) · Unified (Standard & Plus)

- **Kiểu nét chữ mặc định mới `dpMetal Core Crystal`** — Chuyển mặc định sang **`dpMetal Core Crystal`** (tự chuyển một lần cho máy nâng cấp từ bản cũ, vẫn đổi lại tùy ý sau đó) cho nền trắng trong, chữ đen sắc nét và ít bóng mờ hơn. Mô tả của cả 5 kiểu nét chữ cũng được viết lại gần gũi, dễ hiểu hơn.
- **Tùy chỉnh *Độ đen mực* 4 mức & gọn bảng *Độ đậm chữ*** — Thêm lựa chọn độ đen lõi chữ **Gốc / Nhẹ / Vừa / Sâu** trong *Độ đậm chữ* cho nhóm `dpMetal Core` mà không làm nới hay lem nét. Gỡ bỏ công tắc *Tự tăng đậm mức 2 khi đèn sáng cao* để cài đặt gọn hơn (bản sao lưu cũ vẫn tương thích).
- **Hạ trần đèn nền mặc định về 10% & Tự đo VCOM chuẩn hơn** — Mở rộng trần đèn nền thành 4 mức (`10% / 20% / 30% / 40%`), mặc định **Mức 0 (10% · Chuẩn)** giúp giảm xám nền và tiết kiệm khoảng một nửa dòng đèn. Nâng cấp **Tự đo VCOM** bằng phép đo hai phía hội tụ chính xác theo từng màn hình.
- **Ưu tiên hiển thị tên sách theo metadata** — Tủ sách, Trang Chính, Màn hình khóa, Phiếu sách và thanh tiêu đề đọc sách nay ưu tiên lấy tên sách từ metadata (EPUB/MOBI/AZW3/XTC); giữ nguyên tên bạn tự sửa và tự lùi về tên tệp (bỏ đuôi) nếu không có metadata. Hỗ trợ đầy đủ tên sách và tác giả tiếng Việt dài không bị mất chữ.
- **Tiết kiệm pin hơn khi đọc & quét Tủ sách nhanh hơn** — Tối ưu nhịp nghỉ cảm ứng, vào chế độ ngủ nhẹ sớm hơn sau mỗi lần lật trang, gom tác vụ lưu nền để giảm số lần đánh thức máy và bỏ ghi tệp cache rời thừa khi quét Tủ sách.
- **New default `dpMetal Core Crystal` text style** — Switched the default style to **`dpMetal Core Crystal`** (one-time migration for existing installs; freely changeable afterward) for a brighter white background, crisp dark text, and less ghosting, alongside friendlier descriptions across all 5 styles.
- **4-level *Ink darkness* & cleaner *Weight* settings** — Added **Original / Light / Medium / Deep** core ink darkness for the `dpMetal Core` group without widening font strokes, and safely removed the *Auto Tier-2 bold boost* toggle while preserving older backup compatibility.
- **10% default frontlight ceiling & smarter Auto VCOM** — Expanded frontlight ceiling to 4 levels (`10% / 20% / 30% / 40%`), defaulting to **Level 0 (10%)** to cut background graying and frontlight power use roughly in half. Upgraded **Auto VCOM** with two-sided bracketing tuned to each panel.
- **Metadata-first book titles** — Bookshelf, Home, Lock screen, Book ticket, and Reader now prioritize embedded metadata titles (EPUB/MOBI/AZW3/XTC), keeping custom renames and falling back to clean filenames with safe UTF-8 truncation for long Vietnamese titles and authors.
- **Better reading battery life & faster Bookshelf scan** — Tuned touch idle polling, entered light sleep sooner after each page turn, coalesced background saves, and avoided redundant cache writes during Bookshelf refresh.

Firmware source commit `9d52d8184ba17926b1b6269678f11aadefea86e3`.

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

Firmware source commit `f4ae6148c2fc5d959435f5822fe828fffdae4f65`.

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

Firmware source commit `82f4f3647f08d37c4c630def268fd813f39a12f6`.

## dpReader 2.0.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Lật trang EPUB** — Máy ưu tiên thao tác chạm, phím bấm và nút lật trang Bluetooth khi đang chuẩn bị chương tiếp theo.
- **Đọc từ thẻ nhớ** — Máy tận dụng dữ liệu chương đã lưu để tránh đọc lại từ thẻ khi không cần thiết.
- **Trang chủ, Tủ sách và Tập tin** — Máy tải bìa theo từng lượt, bỏ qua bìa bị lỗi và hạn chế kiểm tra lại dung lượng thẻ khi danh sách đứng yên.
- **EPUB page turns** — Touch, button and Bluetooth page turns take priority while the reader prepares the next chapter.
- **Memory card access** — The reader reuses saved chapter data to avoid unnecessary card reads.
- **Home, Bookshelf and Files** — The reader loads covers in small batches, skips unreadable covers and avoids repeated storage checks while the file list is idle.

Firmware source commit `d34ab0a8d80c146cc8444ea6d43f81939cfd1749`.

## dpReader 2.0.8 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nhãn Đã hoàn thành & đồng bộ Tủ sách / Readest**: Hiển thị nhãn **Đã hoàn thành** trong Tủ sách cho sách đọc từ `99,99%` trở lên, đồng bộ nhất quán giữa Trang chủ, Tủ sách và mini-app **Readest Sync 1.0.10** (sửa lỗi lúc hiện 100%, lúc hiện 0%).
- **Ngày tháng tiếng Anh trên giao diện Shadow**: Tự động hiển thị ngày tháng theo định dạng tiếng Anh (ví dụ `SUN, DEC 13`) trên giao diện Trang chủ **Shadow** khi chuyển ngôn ngữ hệ thống sang English.
- **Tăng tốc hiển thị & tiết kiệm pin hơn**: Tối ưu dựng chữ và đổ bóng sắc nét trên **Shadow**, tăng tốc chuyển trang và giảm hao pin chờ / Bluetooth / đọc giọng AI (`dpVTTS`).
- **Completed badges & Bookshelf / Readest sync**: Shows **Completed** badges in Bookshelf for books read `>= 99.99%` and keeps Home, Bookshelf, and **Readest Sync 1.0.10** progress consistently synced (fixing alternating 100%/0% display).
- **English dates on Shadow Home**: Automatically formats dates in English (e.g., `SUN, DEC 13`) on **Shadow** Home when the UI language is set to English.
- **Faster rendering & longer battery life**: Sharper, faster **Shadow** typography and shadow drawing, snappier page turns, and lower standby/Bluetooth/`dpVTTS` power draw.

Firmware source commit `1eecc3fb3e702d1e82e6768d04d0087c0ca88501`.

## dpReader 2.0.7 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Cải thiện độ nét Cài đặt nhanh, giao diện Shadow & font sách**: Nâng cấp chữ trên bảng **Cài đặt nhanh** sắc nét và to hơn; làm dịu nét chữ đậm trên giao diện Trang chủ **Shadow**; khắc phục lỗi font sách bị mảnh nét (giữ đúng độ đậm chuẩn của các font đa nét như Merriweather).
- **Sửa hiển thị Chế độ tối & cảm ứng xoay ngang 270°**: Khắc phục lỗi thiếu nét phần dưới màn hình ở **Chế độ tối** và lỗi lệch vùng chạm **Cài đặt nhanh** khi xoay ngang 270°; sửa tự động cập nhật bìa sách gần đây và đồng hồ trên Trang chủ.
- **Tối ưu đọc sách, Giọng đọc AI & Readest Sync 1.0.8**: Dựng bìa sách tự động nhanh hơn, xử lý chuẩn ký tự đặc biệt; tăng tốc độ phản hồi **Giọng đọc AI (dpVTTS)** trên bản Plus; cập nhật **Readest Sync 1.0.8** hỗ trợ đồng bộ đầy đủ danh sách sách nhiều trang.
- **Ổn định Bluetooth, tiết kiệm pin & bảo vệ dữ liệu**: Cải thiện độ ổn định **nút bấm lật trang Bluetooth** và âm thanh Bluetooth (Plus); mở khóa mượt và tiết kiệm pin chờ hơn; tăng cường an toàn lưu cài đặt, sao lưu, **Truyền sách Wi-Fi**, **dpStore** và cập nhật **OTA**; bấm **Quay lại** có thể đóng nhanh hộp thoại đang kết nối mạng.
- **Sharper Quick Settings, balanced Shadow Home & accurate book fonts**: Renders **Quick Settings** with crisper, slightly larger system text; softens bold weight on **Shadow** Home; fixes variable fonts (such as Merriweather) rendering thinner than expected.
- **Night Mode & 270° landscape touch fixes**: Fixes **Night Mode** rendering on the lower half of the screen and **Quick Settings** touch alignment in 270° landscape; fixes recent-book cover updates and minute-by-minute Home clock refresh.
- **Smoother reading, AI Voice & Readest Sync 1.0.8**: Faster auto-generated covers and cleaner special-character handling; more responsive **AI Voice Reading (dpVTTS)** on Plus; updates **Readest Sync to 1.0.8** with full multi-page library sync.
- **Bluetooth stability, battery life & data safety**: More reliable **Bluetooth page-turners** and Bluetooth audio (Plus); smoother wake-up and better standby battery life; safer settings/backup storage, **Wi-Fi Transfer**, **dpStore**, and **OTA** updates; **Back** now cleanly dismisses active network dialogs.

Firmware source commit `e2052804dbfae6fd58125efbd0f425bb3832033c`.

## dpReader 2.0.6 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tối ưu hóa giao diện hệ thống**: Làm mượt và đen sâu nét chữ trên toàn bộ giao diện Cài đặt, Tập tin, Tủ sách và các trang con (16 mức xám sắc nét thay vì răng cưa); đồng bộ lại cỡ chữ tiêu đề `"Cài đặt"` và tinh chỉnh nhẹ cỡ chữ các dòng tiêu đề cho cân đối, dễ đọc hơn.
- **Phản hồi nhanh hơn trong menu đọc sách**: Tăng tốc độ đáp ứng khi chạm các mục cài đặt và công cụ ngay trong lúc đọc sách.
- **Kiểu màn hình khóa mới `Nguyên bản tràn viền`**: Hiển thị trọn vẹn ảnh bìa sách đang đọc ở 16 mức xám nguyên bản (không chữ, không khung phủ) trong mục *Bìa sách đang đọc*, rút ngắn thời gian vào màn hình khóa và tự động dựng bìa thay thế cho sách TXT/EPUB không có bìa.
- **System UI optimization**: Delivers smoother, crisper, and deeper black 16-level grayscale system typography across Settings, Files, Bookshelf, and sub-pages; aligns the root Settings header size and refines bold heading sizes for cleaner readability.
- **Snappier reader menu tap response**: Speeds up touch responsiveness across all in-reader bottom menu sheets.
- **New `Pure Full Cover` lock screen style**: Displays the current book cover full-screen in native 16-level grayscale (no text or overlay card) with faster lock-screen entry and automatic cover fallback for TXT/coverless books.

Firmware source commit `38ef0cce9400f0c868137de00ca5b17fbd780228`.

## dpReader 2.0.5 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nét chữ mặc định mới `dpMetal spBold` & `dpMetal DarkS`**: Đặt **`dpMetal spBold`** làm kiểu nét chữ mặc định ban đầu (nét đậm sắc, chuyển trang êm mắt và vẫn giữ tốc độ lật nhanh); thay thế `dpMetal Dark` bằng **`dpMetal DarkS`** giúp chữ đen sâu sắc nét, nền sạch dịu mắt và lật trang mượt hơn; sửa lỗi chọn `dpMetal White` bị quay về mặc định sau khi khởi động lại.
- **Nâng cấp hiệu ứng lật trang `Sóng Nhanh` và `Sóng Trắng Vỗ Bờ`**: Làm mịn làn sóng chuyển trang tự nhiên hơn và cân chỉnh độ sắc nét viền chữ khi lật trang.
- **Sửa lỗi làm mới toàn trang và chữ in đậm trên `Shadow`**: Khắc phục tình trạng tự động làm mới mỗi 8 trang khi bật đèn nền cao dù đã chọn chu kỳ khác (như 20 trang, 30 trang hoặc Tắt); sửa lỗi nhòe chữ đen in đậm trên giao diện Trang chủ **Shadow** và tối ưu bộ nhớ khi vẽ.
- **Ổn định Tủ sách & Kho ứng dụng**: Ngăn hiện tượng đứng/chậm Tủ sách khi tải ảnh bìa nhanh liên tiếp và mở rộng bộ đệm tiêu đề mạng cho **Kho ứng dụng (`dpStore`)**.
- **New default `dpMetal spBold` & `dpMetal DarkS`**: Sets **`dpMetal spBold`** as the new default text style (crisp bold ink with gentle transitions and fast turns); replaces `dpMetal Dark` with **`dpMetal DarkS`** for deep crisp black ink on a clean background; fixes `dpMetal White` reverting after reboot.
- **Upgraded `Fast Wave` & `White Wave` page turns**: Delivers smoother, more natural wave motion across the page with sharper glyph edges during turns.
- **Fixes 8-page forced refresh & `Shadow` bold text blur**: Respects the chosen full-refresh interval (e.g., 20, 30, or Off) at high frontlight levels; fixes blurry bold black text on the **Shadow** Home theme and moves its temporary buffer to PSRAM.
- **Bookshelf & `dpStore` stability**: Prevents Bookshelf stalls during rapid cover loading and increases HTTP header buffer capacity in **App Store (`dpStore`)**.

Firmware source commit `eddab84f601a9b83b26d6909153173764bc3c616`.

## dpReader 2.0.4 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tối ưu tốc độ chuyển trang & tải ảnh bìa trên Tủ sách**: Tăng tốc rõ rệt thao tác lật trang và tải ảnh bìa trong **Tủ sách** nhờ tận dụng cache ảnh bìa 96 bìa trên RAM, luồng làm mới nhanh vi sai (giữ cố định thanh điều hướng đáy), hoãn ghi bộ đệm khi lật nhiều trang liên tiếp và nạp lại đầy đủ ảnh bìa khi từ sách quay về Tủ sách — vẫn giữ nguyên độ sắc nét ảnh bìa và không chạy ngầm gây hao pin.
- **Công suất đèn nền 3 mức**: Hỗ trợ tùy chọn **Công suất đèn** (nổi bật trong *Cài đặt → Hiển thị → Đèn nền & Rung*) với 3 mức **Mức 0 (Mặc định)**, **Mức 1 (Sáng hơn)** và **Mức 2 (Sáng mạnh)** giúp tăng độ sáng tối đa khi đọc ban ngày mà vẫn giữ ánh sáng dịu mắt ở mức thấp ban đêm.
- **Faster Bookshelf page turns & cover loading**: Noticeably speeds up **Bookshelf** paging and cover rendering by reusing a 96-cover RAM raster cache, switching shelf turns to the differential fast-page refresh path (keeping the bottom dock steady), debouncing pack writes during rapid paging, and reliably reloading covers when returning from a book — preserving full cover sharpness with zero extra background battery drain.
- **3-level Frontlight Power**: Includes **Frontlight power** (highlighted in *Settings → Display → Light & Haptic*) with **Level 0 (Default)**, **Level 1 (Brighter)**, and **Level 2 (Maximum)** for brighter daytime reading while retaining the gentle low-end night curve.

Firmware source commit `19f04927cce3fe1e73f93b3f65b7af74402e14b6`.

## dpReader 2.0.3 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Tăng mức sáng đèn nền với 3 mức Công suất đèn**: Thêm tùy chọn **Công suất đèn** (nổi bật nền đen chữ trắng trong *Cài đặt → Hiển thị → Đèn nền & Rung*) với 3 mức **Mức 0 (Mặc định)**, **Mức 1 (Sáng hơn)** và **Mức 2 (Sáng mạnh)** giúp đọc ban ngày rõ nét hơn, vẫn giữ nguyên đường cong gamma dịu mắt ở mức sáng thấp.
- **Tối ưu tốc độ quay về Trang chủ & tinh gọn Cài đặt**: Cache nền giao diện **Shadow**, tối ưu dựng bóng đổ/ảnh bìa, bỏ đọc tệp thừa và tăng tốc CPU + chuẩn bị nguồn màn hình sớm khi chuyển từ *Cài đặt / Tập tin / Tủ sách* về **Trang chủ** giúp thao tác mượt mà hơn hẳn. Làm nổi bật mục **Giao diện**, chuyển sang trang danh sách kèm chú thích ngắn, lồng chọn phong cách **Shadow** (*Khung cửa sổ / Nắng chiều*) vào ngay trong mục Shadow và tinh gọn trang **Đèn nền & Rung**.
- **Higher frontlight brightness with 3 Power Levels**: Adds **Frontlight power** (highlighted black-and-white card in *Settings → Display → Light & Haptic*) with **Level 0 (Default)**, **Level 1 (Brighter)**, and **Level 2 (Maximum)** for brighter daytime readability while preserving the gentle low-end gamma curve at night.
- **Faster return to Home & streamlined Settings UI**: Caches the **Shadow** background in PSRAM, optimizes shadow/cover rendering, skips redundant flash reads, and boosts CPU + display power preparation when returning to **Home** from *Settings / Files / Bookshelf* for noticeably snappier navigation. Highlights **Theme** in *Personalization*, moves theme selection to a descriptive list with **Shadow** style selection nested inside, and streamlines **Light & Haptic**.

Firmware source commit `e73e66c9ab77e75298eb52031765d913ae2e5e57`.

## dpReader 2.0.2 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Khắc phục sạc chậm ~1W & ổn định dòng sạc**: Sửa thứ tự ghi cặp thanh ghi dòng sạc để đạt mức sạc chuẩn ổn định, tự khôi phục giới hạn dòng sạc khi cắm cáp nếu bị trôi và bổ sung thông tin bộ sạc vào tệp nhật ký lỗi.
- **Nâng cấp giao diện `Shadow` (`Khung cửa sổ` & `Nắng chiều`)**: Hiển thị thêm dòng **`Đã đọc X cuốn sách`** (tính cho sách đã đọc `≥ 99%`) trên cả hai phong cách `Shadow`; cân đối lại khoảng trống và đẩy cụm **Đọc gần đây** xuống gọn gàng ở **Khung cửa sổ**; bổ sung khối trích dẫn in đậm nghiêng mặc định theo **Chữ ký thanh trạng thái** và tăng đậm bóng đổ bìa sách ở **Nắng chiều**.
- **Công tắc bật/tắt chữ ký thanh trạng thái**: Thêm tùy chọn **Hiện chữ ký thanh trạng thái** trong *Cài đặt → Cá nhân hóa*, đồng bộ ẩn/hiện chữ ký trên thanh trạng thái, khối trích dẫn ở **Shadow — Nắng chiều** và **Nhật Ký**.
- **Stable full-speed charging (fixes ~1W slow-charge)**: Fixes charger register-pair write ordering to keep full charging current, automatically restores drifted charging limits while plugged in, and adds charger diagnostics to exported device logs.
- **Refined `Shadow` Home themes (`Window` & `Afternoon Sun`)**: Adds a **`X books finished`** counter (`≥ 99%` read) to both `Shadow` styles; rebalances spacing and lowers the **Recently Read** shelf cleanly on **Window**; adds a bold-italic quote block linked to the status bar signature and a deeper hero cover shadow on **Afternoon Sun**.
- **Status bar signature toggle**: Adds **Show status bar signature** in *Settings → Personalization*, controlling the status bar, **Shadow — Afternoon Sun** quote block, and **Journal** fallback signature.

Firmware source commit `2b89ee587e51fcaf65bf930fa8e4a393d6b54423`.

## dpReader 2.0.1 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Hai giao diện Trang chủ mới (`Shadow` & `Nhật Ký`) và bộ mặc định mới**: Bổ sung giao diện **Shadow** (gồm 2 phong cách **Khung cửa sổ** và **Nắng chiều** tùy chọn trong *Cá nhân hóa*) và giao diện **Nhật Ký** (tiện ích nhanh, tủ sách và kệ sách đọc gần đây). Cài mới hoặc khôi phục cài đặt gốc trên bản Đầy đủ/Plus sẽ dùng mặc định **Shadow — Khung cửa sổ**, Tủ sách **Ảnh Bìa Lớn** và Màn hình khóa **Ghép bìa — Đặt Lệch** (người dùng vẫn tự do đổi lại trong Cài đặt).
- **Màn hình khóa mới `Ghép bìa — Đặt Lệch` & tăng tốc tải ảnh bìa**: Thêm kiểu màn hình khóa **Đặt Lệch** (ghép bìa lộn xộn hỗ trợ ngẫu nhiên ảnh bìa, đặt cuốn đang đọc nổi bật phía trên, dải đen đáy hiển thị tên người dùng, `%` pin lúc khóa, số sách, tên sách, thanh tiến độ và tùy chọn ẩn/hiện chữ ký). Tăng tốc đáng kể tốc độ tải ảnh bìa ở Tủ sách lẫn màn hình khóa mà không làm hao thêm pin, đồng thời khắc phục lỗi vỡ hạt/đảo màu ảnh bìa.
- **Thiết kế mới trang Tập tin & nâng cỡ chữ toàn hệ thống**: Làm mới trang **Tập tin** cho mọi giao diện — chạm trực tiếp ô thẻ nhớ để duyệt tập tin, thêm 4 lối tắt nhanh (**Sách**, **Ảnh**, **Font**, **Lockscreen**), nút **Tiện Ích** và khu truyền tệp rõ ràng; đổi nút Tập tin trên thanh dock mặc định thành **Kho tiện ích**; nâng cỡ chữ dễ đọc trên trang Tập tin, Cài đặt và các giao diện Trang chủ.
- **Tối ưu hiển thị chữ đọc sách & tiết kiệm pin khi bật đèn nền**: Khôi phục nét chữ **dpMetal White** ở vị trí đầu danh sách (mặc định vẫn là **dpMetal Bold**); tự cân bằng cỡ chữ hiển thị giữa các phông chữ khác nhau để giãn dòng hài hòa hơn; cải thiện căn đều hai bên giảm khoảng trống thưa giữa các từ; bật **Ngủ nhẹ tự động** khi đọc có đèn nền (không nhấp nháy đèn) giúp kéo dài thời lượng pin ban đêm.
- **Two new Home themes (`Shadow` & `Journal`) and refreshed defaults**: Adds the **Shadow** Home theme (with **Window** and **Afternoon Sun** styles in *Personalization*) and the **Journal** Home theme (quick utilities, bookshelf, and recent reads). Fresh installs and factory resets on Full/Plus now default to **Shadow — Window**, **Large Covers** bookshelf, and **Asymmetric Collage** lock screen (fully customizable anytime in Settings).
- **New `Asymmetric Collage` lock screen & faster, sharper book covers**: Adds the **Asymmetric Collage** lock style (randomized scattered covers behind the current book, dark bottom gradient showing user name, lock-time battery `%`, book count, title, progress bar, and optional signature). Significantly speeds up bookshelf and collage cover loading with no extra battery drain, and fixes cover graininess/inversion issues.
- **Redesigned Files hub & larger system typography**: Refreshes **Files** across all themes with direct tap-to-browse SD card, 4 quick folder shortcuts (**Books**, **Pictures**, **Fonts**, **Lockscreen**), a **Utilities** button, and clearer file transfer options; swaps the default dock shortcut to **App Store**; enlarges text across Files, Settings, and Home themes for easier reading.
- **Smoother reading typography & better frontlight battery life**: Restores **dpMetal White** as the first text style option (keeping **dpMetal Bold** as default), normalizes visual font sizing for balanced line spacing across different typefaces, improves justified text alignment to avoid wide word gaps, and enables flicker-free **Auto Light Sleep** with the frontlight on for longer night-reading battery life.

Firmware source commit `0435aade938e9d0a62f776ead995b02abddbb37b`.

## dpReader 2.0.0 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Nâng cấp nét chữ `dpMetal Dark` đen sâu bền tương phản & làm rõ menu lật trang**: Nâng cấp thuật toán hiển thị **`dpMetal Dark`** giúp nét chữ đậm đặc, đen sâu và giữ độ tương phản tốt ngay cả khi bật đèn nền sáng cao; đổi nhãn mục **"Hiệu ứng lật trang"** thành **"Lật Trang & Làm Mới"** kèm mô tả tốc độ lật trực quan, dễ hiểu hơn.
- **Lật trang mượt sau khi qua chương, sửa vuốt về Trang chủ & tinh chỉnh cỡ tiêu đề chương**: Cắt bỏ độ khựng khi lật trang đầu tiên ngay sau khi vừa chuyển chương bằng cách dời thao tác lưu tiến độ sang lúc dừng đọc hoặc thoát sách; sửa lỗi vuốt từ cạnh dưới lên để về Trang chủ đôi khi bị nhận nhầm thành lật trang; tự động giảm cỡ chữ số chương và tiêu đề chương hài hòa hơn khi cỡ chữ đọc lớn (`≥ 50 px`).
- **Đo phần trăm pin ổn định khi cắm sạc & thức dậy**: Khắc phục tình trạng phần trăm pin bị nhảy tăng/giảm bất thường khi cắm hoặc rút cáp USB, hoặc ngay sau khi đánh thức máy từ chế độ ngủ.
- **Thanh vuốt đáy kiểu iOS ở Kho ứng dụng & nâng cấp `Readest Sync`**: Bổ sung thanh ngang chỉ dẫn ở cạnh dưới màn hình cho **Kho ứng dụng (`dpStore`)** và toàn bộ **Mini App** (vuốt từ dưới lên để quay về nhanh), căn giữa gọn nút **Làm mới** trên Kho ứng dụng; nâng cấp **`Readest Sync` (`v1.0.7`)** với thanh điều hướng 4 nút (`Đầu / Trước / Sau / Cuối`), bộ lọc đa tiêu chí, nhãn sách đã hoàn thành và hiển thị đúng phần trăm tiến độ trực tiếp từ đám mây Readest.
- **Upgraded `dpMetal Dark` contrast & clearer Page Turn menu**: Upgrades **`dpMetal Dark`** for deeper black strokes that stay crisp under high frontlight brightness, and renames **"Page Turn Effect"** to **"Page Turn & Refresh"** with plain, user-friendly speed descriptions.
- **Stutter-free chapter transitions, swipe-up Home fix & refined chapter headings**: Eliminates the brief stutter on the first turn after crossing into a new chapter by deferring progress saves until idle/exit, prevents bottom swipe-up Home gestures from accidentally turning a page first, and scales chapter numbers and titles down harmoniously at larger font sizes (`≥ 50 px`).
- **Rock-solid battery percentage on USB plug-in and wake**: Eliminates sudden battery `%` jumps when plugging/unplugging USB power or waking from sleep.
- **iOS-style swipe-up exit bar for `dpStore`/mini-apps & `Readest Sync` upgrade**: Adds a bottom home-indicator bar to **App Store (`dpStore`)** and all **mini-apps** (swipe up to exit) and centers the store **Refresh** label; upgrades **`Readest Sync` (`v1.0.7`)** with 4-button pagination (`First / Prev / Next / Last`), multi-criteria sorting/filtering, completed-book labels, and true cloud reading progress.

Firmware source commit `5dc81a712c00a564a1304b4829a3491dfdbf64d1`.

## dpReader 1.9.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Ngủ nhẹ liền mạch khi đọc sách, tiết kiệm pin hơn đáng kể**: Bỏ hẳn mốc tự đánh thức kiểm tra USB mỗi 5 giây khi máy đang ngủ nhẹ trên trang đọc tĩnh, giúp CPU nghỉ liên tục cho tới khi lật trang, chạm màn hình hoặc tới hạn tự khóa.
- **Tự động cập nhật phần trăm pin & biểu tượng sạc theo thời gian thực**: Khi cắm sạc, máy tự đo và làm mới cục bộ phần trăm pin cùng tia sét sạc trên Trang chủ (kể cả giao diện Ticket / I Love Book), các màn hình hệ thống, thanh trạng thái trên và chân trang đọc sách mà không làm hao thêm pin khi dùng pin bình thường.
- **Ổn định đồng bộ đo pin khi sạc & hiển thị chân trang**: Sửa lệch nhịp lấy mẫu pin khi đang cắm sạc, ngắt ngay chu kỳ sạc khi rút cáp để vào ngủ nhẹ tức thì, và bảo đảm cỡ chữ chân trang đọc sách luôn chuẩn xác khi làm mới cục bộ.
- **Uninterrupted Light Sleep while reading for longer battery life**: Removes the 5-second USB wake poll during Light Sleep on static reading pages so the device stays asleep continuously until a page turn, touch/key input, or auto-lock timeout.
- **Live battery percentage & charging icon updates while plugged in**: Automatically samples and partially refreshes battery `%` and the charging bolt icon across Home (including Ticket / I Love Book), system screens, and the reader top status bar and footer while charging, with zero extra refreshes on battery.
- **Charging gauge sync & reader footer stability**: Fixes charging-interval alignment, immediately returns to uncapped Light Sleep on unplug, and ensures consistent reader font scaling during partial footer/status updates.

Firmware source commit `cd242f7fd5f8c1a79840a3de67cb8012155bf9a0`.

## dpReader 1.9.8 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Ngủ nhẹ thông minh khi đọc sách & tối ưu pin sâu hơn**: Tự động vào chế độ ngủ nhẹ tiết kiệm pin lúc dừng đọc trên trang tĩnh, tự tắt ngủ nhẹ khi đang phát sách nói `dpVTTS` hoặc dùng âm thanh Bluetooth để không gián đoạn, và tự ngắt Wi-Fi Trợ lý AI sau 60 giây nghỉ (giải phóng hoàn toàn RAM, cache và Wi-Fi ngay khi thoát hoặc khóa máy).
- **Tiêu đề chương tách 2 dòng căn giữa & gọn đường dẫn dòng**: Tự động tách phần số chương (ví dụ `Chương 100 :`) lên dòng trên căn giữa và tên chương xuống dòng dưới căn giữa cho cả sách EPUB lẫn TXT, ẩn đường dẫn dòng trên các dòng tiêu đề chương mà vẫn giữ nguyên 100% vị trí đồng bộ **KoSync**.
- **Nâng cấp Night Mode & ổn định toàn hệ thống**: Bổ sung sóng hiển thị **Night Mode** dịu mắt, tối ưu phản hồi cảm ứng và khắc phục triệt để các lỗi rò rỉ tài nguyên nhỏ trên toàn hệ thống.
- **Kế thừa trọn bộ nâng cấp từ bản 1.9.7**: Bao gồm mở/thoát sách tức thì, lật trang & chuyển chương siêu mượt, bảng **Cài đặt nhanh** mới (2 thanh kéo độ sáng/ấm ngang kèm nút bật/tắt đèn riêng và biểu tượng Night Mode), chữ đen sắc nét, 4 mức giãn đoạn theo dòng và sửa lỗi con lăn Bluetooth.
- **Smart Auto Light Sleep while reading & deeper battery savings**: Automatically enters Light Sleep on static reading pages, pauses Light Sleep during `dpVTTS` or Bluetooth audio playback so audio never stutters, and turns off idle AI Assistant Wi-Fi after 60 seconds (fully freeing RAM, font cache, and Wi-Fi on AI exit or screen lock).
- **Centered two-line chapter headings & cleaner reading guides**: Intelligently splits chapter numbers (e.g., `Chapter 100 :`) onto a centered top line and chapter titles onto a centered line below for both EPUB and TXT books, hides dashed/dotted reading guides under chapter headings, and keeps **KoSync** offsets 100% intact.
- **Upgraded Night Mode & system-wide reliability**: Refines the gentler **Night Mode** waveform, improves touch responsiveness, and resolves small resource-leak edge cases across the firmware.
- **Includes everything from 1.9.7**: Retains instant book open/close, ultra-smooth page and chapter turns, the redesigned **Quick Settings** panel (horizontal brightness/warmth sliders, dedicated channel toggles, Night Mode icon), deeper black text, 4 line-based paragraph spacing stops, and the BLE scroll-wheel fix.

Firmware source commit `9558fa5e16a2e91333e930e449d1718255c5fbc2`.

## dpReader 1.9.7 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Mở/thoát sách tức thì & lật trang mượt tuyệt đối**: Cắt bỏ các thao tác ghi thẻ nhớ không cần thiết khi mở/đóng sách, dời lưu dữ liệu sang lúc máy nghỉ và giữ sẵn bố cục các chương lân cận trong bộ nhớ giúp lật trang cũng như chuyển chương qua lại liền mạch, không khựng.
- **Tối ưu pin sâu hơn & thiết kế mới bảng Cài đặt nhanh**: Loại bỏ vòng lặp chờ ngầm khi đọc sách và gộp ghi tiến độ để máy nghỉ hoàn toàn trên trang tĩnh; làm mới **Cài đặt nhanh** với 2 thanh kéo độ sáng/ánh sáng ấm nằm ngang kèm nút bật/tắt đèn riêng, biểu tượng mặt trăng **Night Mode**, và hiển thị đồng bộ viên pin kèm `%` trên thanh trạng thái, chân trang và giao diện **I Love Book**.
- **Nâng cấp Night Mode, chữ đen sắc nét, giãn đoạn theo dòng & con lăn Bluetooth**: Tích hợp sóng màn hình **Night Mode** dịu mắt, tối ưu độ đen đặc của nét chữ và tinh gọn menu **Cài đặt phông chữ**, chuẩn hóa 4 mức giãn đoạn (`Không`, `1/2 dòng`, `1 dòng`, `2 dòng`, tương thích đồng bộ KOSync) và sửa lỗi con lăn Bluetooth lật nhầm hướng.
- **Instant book open/close & ultra-smooth page/chapter turns**: Eliminates redundant SD card writes during book open/close, defers metadata persistence to idle time, and keeps adjacent chapter layouts ready in memory for instant, stutter-free page and chapter navigation.
- **Deeper battery savings & redesigned Quick Settings**: Removes background reader spin-waits and coalesces progress checkpoints so the device rests completely on static pages; redesigns **Quick Settings** with horizontal brightness/warmth sliders, dedicated channel power buttons, a moon **Night Mode** icon, and unified battery `%` + capsule icon across the status bar, reader footer, and **I Love Book**.
- **Upgraded Night Mode, deeper black text, line-based paragraph spacing & BLE wheel fix**: Adds a gentler **Night Mode** waveform, sharpens deep-black glyph rendering with a flattened **Font Settings** menu, enforces 4 line-based paragraph spacing stops (`None`, `1/2 line`, `1 line`, `2 lines`, KOSync-safe), and fixes BLE scroll-wheel page-turn reversals.

Firmware source commit `9a1f527a76c918e34c2bc838f4eebaaa0c3a476b`.

## dpReader 1.9.6 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Pin chính xác, mượt mà & hết sụt ảo 40% → 6–7%**: Nâng cấp thuật toán đo pin 3 tầng riêng cho cell cao áp `4.40 V`, khắc phục triệt để lỗi phần trăm pin tụt ảo từ khoảng 40% xuống 6–7% và kẹt 99% khi sạc đầy; phần trăm pin giảm đều theo mức dùng thực tế đến 0%.
- **Vào Tập tin tức thì, đóng Quick Settings mượt & mở/đóng sách nhanh hơn**: Mở mục **Tập tin** từ Trang chủ không còn độ trễ quét thẻ nhớ, chạm thanh điều hướng dưới Trang chủ ăn ngay từ lần đầu, đóng **Quick Settings** mượt mà không chớp xóa trắng, và rút ngắn thời gian mở/đóng sách trong khi vẫn giữ thông báo *Đang mở sách…* / *Đang đóng sách…*.
- **Tối ưu ổn định & tiết kiệm pin hệ thống**: Bảo toàn tiến độ sách khi khóa/ngủ máy từ **Trợ lý AI**, tự động làm mới danh sách Tập tin sau khi rút cáp USB chép sách, dọn sạch Wi-Fi khi thoát truyền sách/kho ứng dụng, và sửa lỗi hiển thị phông chữ biến thiên tiếng Việt.
- **Accurate battery gauge (no 40% → 6–7% cliff or 99% plateau)**: Upgrades to a 3-layer HV `4.40 V` fuel gauge that eliminates sudden drops below 40% and 99% full-charge plateaus for smooth, realistic discharge down to 0%.
- **Instant Files entry, smooth Quick Settings close & faster book open/close**: Opens **Files** instantly from Home, makes bottom-nav taps respond on first touch, removes the white flash when closing **Quick Settings**, and speeds up book open/close while keeping the *Opening book…* / *Closing book…* notices.
- **System stability & idle power refinements**: Preserves reading progress when locking from **AI Assistant**, refreshes Files automatically after USB copy, tears down Wi-Fi cleanly on transfer/store exit, and fixes Vietnamese variable-font rendering.

Firmware source commit `f60175e82d99129ee34e97d4c0a5b6d23bf469b3`.

## dpReader 1.9.5 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Thống kê toàn sách, thời gian đọc xong `~` & chân trang linh hoạt**: Hiển thị số trang toàn sách (`Số trang / toàn sách`) theo nhịp đọc thực tế và thời gian ước tính đọc xong có tiền tố `~` trên chân trang cũng như bảng Thống kê; cho phép đặt tối đa 2 mục ở **Bên trái**, **Bên phải** và **Ở giữa** (khi tắt **Tên chương**).
- **Mặc định nét chữ `dpMetal Bold` & sửa thanh trạng thái đè Trợ lý AI**: Bật sẵn **`dpMetal Bold`** làm chế độ nét chữ mặc định (có thể tùy chỉnh lại trong Cài đặt phông chữ) và khắc phục lỗi thanh trạng thái đè lên phần đầu màn hình **Trợ lý AI** khi vừa mở.
- **Nghe `dpVTTS` mượt hơn, biểu tượng tai nghe Bluetooth & tiết kiệm pin**: Tinh chỉnh bộ đệm phát và xung nhịp giúp **`dpVTTS`** (bản Plus) chạy mượt mà không vấp, thêm biểu tượng tai nghe lên thanh trạng thái khi kết nối tai nghe Bluetooth (tự ngắt sau 5 phút không nghe), và tối ưu giấc ngủ rảnh / chờ cảm ứng để giảm hao pin.
- **Whole-book page count, `~` reading time & flexible footer**: Adds real-pace whole-book page count and `~`-prefixed estimated time left in both the footer and Book Stats; allows up to 2 items on the **Left**, **Right**, and **Center** (when **Chapter title** is off).
- **Default `dpMetal Bold` & AI status bar fix**: Sets crisp **`dpMetal Bold`** as the default text style (customizable anytime in Font Settings) and fixes the status bar overlapping the top of the **AI Assistant** screen.
- **Smoother `dpVTTS`, Bluetooth headphones icon & deeper power savings**: Smooths **`dpVTTS`** audio buffering and clock scaling (Plus), adds a status-bar headphones icon for active Bluetooth audio (auto-disconnecting after 5 minutes idle), and cuts idle background battery drain.

Firmware source commit `4068a42b6929492ce79043d2e7d4409a2ac9c4cb`.

## dpReader 1.9.4 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **27 khung viền trang & lồng thanh trên/dưới vào khung**: Bổ sung **16 khung viền khắc gỗ** đa thể loại (8 mẫu kinh dị/giật gân sắc nét cùng 8 mẫu mới: Tiên hiệp, Kiếm hiệp, Kỳ ảo, Steampunk, Trinh thám, Lãng mạn, Hàng hải, Cung đình) tràn sát mép màn hình, giữ nguyên viền khi lật trang, kèm công tắc lồng thanh trạng thái và chân trang mảnh bo tròn vào bên trong khung.
- **Xoay màn hình đọc 4 hướng (`0° / 90° / 180° / 270°`) & tận dụng trọn trang ngang**: Chọn trực tiếp hướng xoay trong **Cài đặt đọc**, tự động nạp phông và xoay nhanh mượt mà; chế độ đọc ngang `90° / 270°` hiển thị thêm dòng chữ sát lề dưới và căn giữa dọc cân đối phần trống còn lại.
- **Kẻ Ô vở khớp lề chữ, mở menu nhanh & tăng ổn định**: Căn lưới **Ô vở** thẳng hàng theo lề nội dung và độ giãn dòng; cải thiện độ nhạy khi mở menu đọc/cài đặt phông chữ từ thao tác vuốt, cùng nhiều tinh chỉnh ổn định hệ thống và chẩn đoán pin.
- **27 page borders & nested bars**: Adds **16 crisp multi-genre woodcut borders** (8 sharpened horror/thriller and 8 new themes: Xianxia, Wuxia, Fantasy, Steampunk, Detective, Romance, Nautical, Imperial) flush to the screen edges, preserves borders across every page turn, and adds a toggle to nest the status bar and slim rounded footer inside the frame.
- **4-way book rotation (`0° / 90° / 180° / 270°`) & fuller landscape pages**: Adds direct rotation selection in **Reading Settings** with smooth quick-rotate; landscape `90° / 270°` fits an extra line of text into the lower space and centers remaining slack vertically.
- **Margin-aligned notebook grid, faster menus & stability refinements**: Aligns **Notebook Grid** cells to text margins and line spacing, speeds up reader and font menu opening after swipes, and includes broad system stability and battery diagnostic improvements.

Firmware source commit `179ac2519bdcd31362842836a2369fcd443fa66e`.

## dpReader 1.9.3 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Kho tiện ích `dpStore` mặc định trên Trang chủ & chạm mở ngay 1 lần**: Ghim sẵn biểu tượng **Kho tiện ích** ở ô đầu tiên của mục **Tiện Ích** ngoài Trang chủ (có thể ghim thêm tiện ích con ra Trang chủ hoặc tùy chỉnh lại bất kỳ lúc nào), đồng thời khắc phục lỗi phải chạm 2 lần mới mở biểu tượng khi máy đang nghỉ.
- **Tiện ích `Lịch Âm` & `Readest Sync`**: Tích hợp sẵn **Lịch Âm** (tra cứu âm dương lịch Việt Nam, ngày giờ Hoàng Đạo với chữ số ngày âm/dương cỡ lớn cân đối) và **Readest Sync** (đăng nhập nhanh bằng mã QR để tải sách EPUB từ đám mây Readest và đồng bộ tiến trình đọc hai chiều; có ghi chú rõ việc dùng cấu hình đồng bộ Readest để dễ đổi lại khi cần).
- **Trợ lý AI lưu nhiều cấu hình & menu Phông chữ tiện hơn**: Cho phép lưu riêng cấu hình và khóa API cho từng nhà cung cấp AI (Gemini, Groq với mẫu điền sẵn `openai/gpt-oss-120b`, OpenRouter, OpenAI, Tùy chỉnh) để chuyển đổi nhanh mà không phải nhập lại; đưa hai mục **Khung viền trang** và **Chữ cái đầu đoạn lớn** ra ngay trang chính **Cài đặt phông chữ**, đồng thời tối ưu tiết kiệm pin và phản hồi mượt mà.
- **`dpStore` on Home with single-tap launch**: Pins **App Store** (`dpStore`) as the default first slot in the Home **Utilities** card (customizable anytime) and fixes the idle wake issue so tapping a Home utility icon opens it on the very first tap.
- **Built-in `Lunar Calendar` & `Readest Sync` mini-apps**: Includes **Lunar Calendar** (Vietnamese lunisolar dates, zodiac hours and large balanced date numbers) and **Readest Sync** (QR sign-in to download EPUBs from Readest cloud and sync progress two-way, with clear sync configuration notes).
- **Multi-preset AI persistence & streamlined Font Settings**: Saves separate configurations and API keys per AI provider (Gemini, Groq prefilled with `openai/gpt-oss-120b`, OpenRouter, OpenAI, Custom) for instant switching; moves **Page Border** and **Drop Cap** directly into the main **Font Settings** menu, alongside battery and responsiveness optimizations.

Firmware source commit `3ee208b7c1f1fad6e0486b83d73338b525d450c0`.

## dpReader 1.9.2 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Khung viền trang sách sắc nét & tùy chỉnh lề tới khung**: Bổ sung mục **Khung viền trang** trong **Tùy chỉnh** với 8 mẫu khung nghệ thuật đen đậm sắc nét (mặc định **Vân mây Như Ý**, có thể đổi hoặc tắt viền bất cứ lúc nào), cho phép chỉnh riêng **Lề trái / phải** và **Lề trên / dưới** từ nội dung sách tới khung viền mà vẫn giữ tốc độ lật trang nhanh và không bị ảnh minh họa che mất viền.
- **Chữ `dpMetal Bold` đồng nhất & căn thẳng thanh trạng thái**: Giữ độ đậm nét chữ **dpMetal Bold** ổn định ở mọi mức đèn nền (`0%–100%`) khi tắt tự tăng độ đậm mức 2; căn thẳng hàng tên sách với đồng hồ và pin trên thanh trạng thái trang đọc (kể cả khi xoay ngang).
- **Đọc sách nói `dpVTTS` `0.9x` & tiết kiệm pin âm thanh Bluetooth (bản Plus)**: Đổi mức tốc độ đọc `0.75x` thành **`0.9x`** tự nhiên dễ nghe hơn; khắc phục kẹt trạng thái và tự giải phóng kết nối chờ Bluetooth khi hủy quét/kết nối hoặc rời màn hình âm thanh để tiết kiệm pin lúc máy nghỉ.
- **Crisp page borders & adjustable inner margins**: Adds **Page Border** under **Customize** with 8 sharp, dark artistic borders (default **Ruyi Cloud**, switchable or removable anytime) plus independent horizontal and vertical inner margin controls while keeping fast page turns and protecting borders from full-bleed images.
- **Consistent `dpMetal Bold` & aligned status bar**: Keeps **dpMetal Bold** stroke weight uniform across all frontlight levels (`0%–100%`) when the tier-2 boost is off, and aligns the book title cleanly with the clock and battery indicators on the reader status bar (in both portrait and landscape).
- **`0.9x` `dpVTTS` speed & lower idle Bluetooth power drain (Plus)**: Replaces the `0.75x` reading speed with a more natural **`0.9x`**, and releases idle Bluetooth audio links when cancelling scan/connect or leaving the audio settings screen.

Firmware source commit `dc148c51cf931f394220f59544ec06e14f5f6d71`.

## dpReader 1.9.1 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Đọc & lật trang ổn định, tiết kiệm pin**: Khắc phục triệt để lỗi tự khởi động lại khi mở sách, đổi độ đậm và lật trang liên tục lúc máy hạ xung tiết kiệm điện hoặc thức dậy từ chế độ ngủ nhẹ.
- **Tùy chọn độ đậm chữ theo đèn nền**: Thêm công tắc trong bảng **Độ đậm chữ** để bật/tắt tự động tăng độ đậm chữ mức 2 khi bật đèn nền sáng cao (hỗ trợ lưu trong Sao lưu & Khôi phục).
- **Âm thanh `dpVTTS` & Bluetooth ổn định sau ngủ sâu (bản Plus)**: Khắc phục lỗi mất tiếng khi phát sách nói sau thời gian máy ngủ sâu; làm lớn chữ khung hướng dẫn cài gói giọng đọc kèm mã QR tải nhanh Voices.
- **Làm mới trang Mạng WiFi, Đầu đọc USB & Báo lỗi Web Flash**: Đồng bộ khung viền đen sắc nét trên các trang **Mạng WiFi**, nới thoáng bố cục trang **Đầu đọc USB**, và nâng cấp mục **Góp ý & Báo lỗi** trên Web Flash (nhập email nhận phản hồi từ dev & đính kèm nhiều tệp log máy).
- **Rock-solid reading & page turns with power savings**: Fixes restarts when opening books, toggling text weight, or turning pages continuously while scaling CPU clock or waking from Light Sleep.
- **Frontlight Tier-2 boldness toggle**: Adds a toggle inside **Text Boldness** to enable or disable automatic level-2 boldness boost under bright frontlight (included in Settings Backup & Restore).
- **Reliable `dpVTTS` audio & Bluetooth after Deep Sleep (Plus)**: Fixes silent playback after Deep Sleep and enlarges the Voices setup guide with a quick QR link.
- **Refreshed Wi-Fi, USB Reader & Web Flash Feedback**: Unifies crisp black borders on **Wi-Fi Network** screens, adds generous padding on **USB Reader**, and upgrades Web Flash **Feedback & Bug Report** with a required reply email and multi-file log attachment.

Firmware source commit `1abd679e330c134d2a0bb2e9a650572418fb123b`.

## dpReader 1.9.0 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Chữ viết & gạch chân rõ nét, không mờ dần**: Khắc phục hiện tượng chữ và gạch chân bị mờ dần hoặc răng cưa khi đọc lâu; làm đậm nét gạch chân ghi chú đã lưu và đường dẫn đọc.
- **Gạch chân đoạn đang phát `dpVTTS` (bản Plus)**: Thay thanh dọc lề trái bằng đường gạch chân liền mạch dưới từng dòng của đoạn văn đang đọc.
- **Tiết kiệm pin khi nghe sách & chờ rảnh**: Tự ngắt kết nối tai nghe Bluetooth khi dừng đọc hoặc khóa máy, hạ xung CPU khi phát `dpVTTS` / Nghe bỏ túi, tối ưu Wi-Fi Trợ lý AI khi rảnh và loại bỏ tác vụ nền dư thừa.
- **Crisp, fade-free reading & sharper underlines**: Fixes progressive fading and jagged edges over consecutive page turns, and darkens saved highlight underlines and reading-guide lines.
- **Continuous paragraph underline for `dpVTTS` (Plus)**: Replaces the left margin bar with a continuous underline beneath each line of the currently spoken paragraph.
- **Battery & idle optimizations**: Disconnects Bluetooth audio on TTS stop/lock, enables dynamic CPU scaling during `dpVTTS` / Pocket Listen, skips AI Wi-Fi startup when no key is configured and drops idle AI Wi-Fi to Modem-Sleep, and removes unnecessary idle wakeups.

Firmware source commit `bd741b49401ab9f23c5e91e4827322af7cba5b32`.

## dpReader 1.8.9 · Metalio 4.7 (ESP32-S31) · Standard & Plus

- **Đọc sách ngoại tuyến trên bản Plus**: Hỗ trợ đọc sách tiếng Việt và tiếng Anh qua loa ngoài và tai nghe Bluetooth, kèm bảng điều khiển phát, hẹn giờ tắt và tải bộ giọng đọc Voices trên trang Web Flash.
- **Hiển thị chữ mới**: Bổ sung kiểu chữ **dpMetal Dark 2** nét đều, sắc nét và làm mới **dpMetal Bold** đậm đẹp hơn trong khi vẫn giữ tốc độ lật trang nhanh.
- **Trợ lý AI & Góp ý**: Giữ kết nối Wi-Fi ổn định trong suốt phiên trợ lý AI, bổ sung hỏi đáp AI bằng giọng nói trên bản Plus và làm mới giao diện trang **Góp ý & Báo lỗi**.
- **Chuyển đổi phiên bản OTA tự động**: Máy đang chạy **Full** tự động nâng cấp lên **Plus**; máy đang chạy **Love Book** tự động chuyển sang **Standard** và giữ nguyên giao diện **I Love Book**.
- **Offline TTS on Plus**: Reads Vietnamese and English books offline over speaker and Bluetooth headphones, with playback controls, sleep timer, and downloadable voice packs on Web Flash.
- **New typography**: Adds crisp, balanced **dpMetal Dark 2** and refreshes **dpMetal Bold** for bolder strokes while keeping page turns fast.
- **AI Assistant & Feedback**: Keeps Wi-Fi stable throughout AI sessions, adds voice AI on Plus, and refreshes the **Feedback & Bug Report** screen.
- **Automatic OTA edition migration**: Existing **Full** devices migrate automatically to **Plus**, and **Love Book** devices migrate to **Standard** while preserving the **I Love Book** home layout.

Firmware source commit `23f24b67c10b0018c5b77c4ac43df6dd45d9f7c9`.

## dpReader 1.8.8 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Thêm mục **Góp ý & Báo lỗi** trực tuyến (tự động đính kèm nhật ký khi cần) và trang **Giới thiệu Firmware** kèm mã QR mở nhanh Web Flash `dpreader.pages.dev`; gom nhóm **Bảo Trì - Báo Lỗi** gọn gàng hơn.
- Chữ và đường khung trên các trang **Cài đặt** và **Tập tin** đen đậm, sắc nét hơn; khắc phục dứt điểm lỗi nháy và kẹt trắng màn hình khi điều hướng Cài đặt.
- Cải tiến thao tác đọc sách: chế độ lật trang trái/phải dùng 1/4 mép trái cho trang trước, hỗ trợ vuốt sang phải (kể cả vuốt chéo) để lùi trang, và vẫn bấm được 3 nút cảm ứng mặt trước khi bật Khóa cảm ứng.
- **Tủ sách** và **Tập tin** lưu đệm danh sách & bìa để mở lại tức thì, siêu tiết kiệm pin; bổ sung thống kê đọc sách trong ngày, hỗ trợ tay lật trang Bluetooth **JX-11** và tăng tốc kiểm tra/tải bản cập nhật OTA qua Cloudflare Pages.
- Adds online **Feedback & Bug Report** (with optional diagnostic log upload) and an **About Firmware** page with a quick Web Flash QR code (`dpreader.pages.dev`), organizing tools under **Maintenance - Bug Report**.
- Makes **Settings** and **Files** text and borders crisper and darker black, and fixes white-screen / black-white flash lockups when navigating Settings.
- Refines reading controls: left/right tap mode reserves the left 1/4 for previous page, right/diagonal-right swipes turn back, and the 3 front capacitive keys stay active under Touch Lock.
- Caches **Library** and **Files** listings for instant reopening and lower battery drain, adds today's reading stats, supports the **JX-11** Bluetooth page turner, and speeds up OTA updates via Cloudflare Pages.

Firmware source commit `3269a000f7be6d8c23bea4febbcbf6fca5548351`.

## dpReader 1.8.6 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Mức pin được cập nhật từ bộ đo pin, kể cả khi đang dừng ở một trang sách.
- Duy trì chế độ tự ngắt sạc khi khóa màn hình.
- Battery readings come from the fuel gauge and update while a book page is open.
- Automatic charge termination stays enabled while the screen is locked.

Firmware source commit `ceb677fd4534c5d4a35eba27a30b19851344154b`.

## dpReader 1.8.5 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Sạc pin nhanh & báo % pin chính xác hơn**: Cải thiện tốc độ, độ ổn định khi sạc pin và hiển thị mức phần trăm pin sát với điện áp thực tế.
- **Mượt mà & phản hồi nhanh hơn**: Lật trang êm và nhanh hơn (kể cả chế độ tối), mở sách, chuyển chương, duyệt kệ sách và tương tác trợ lý AI mượt hơn.
- **Tiết kiệm pin & gọn nhẹ hơn**: Giảm tiêu hao pin khi đọc sách, chờ rảnh và khóa màn hình; đồng thời dọn dẹp mã nguồn thừa giúp hệ thống vận hành ổn định hơn.
- **(EN) Faster charging & accurate battery percentage**: Improved charging speed and stability with more accurate battery level reporting.
- **(EN) Smoother & more responsive experience**: Faster, smoother page turns (including dark mode) plus quicker book opening, chapter switching, bookshelf browsing, and AI assistant replies.
- **(EN) Better battery life & cleaner system**: Lower power drain while reading, idle, or locked, alongside codebase cleanup for improved everyday reliability.

Firmware source commit `5d790ba57f85aa3c1abeb456f8dfcacdb875def9`.

## dpReader 1.8.4 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Giữ độ đậm chữ & hiển thị e-ink sắc nét hơn**: Khắc phục lỗi chữ bị mảnh sau khi đóng/mở sách hoặc sau khi máy ngủ dậy, tinh chỉnh hiển thị chữ 4 mức xám và giữ đường cong đèn nền dịu mắt ở mức thấp.
- **Sửa thao tác Cài đặt & màn hình Chào mừng**: Khắc phục chạm bật/tắt AI trong Cài đặt và hiển thị đúng màn hình Chào mừng sau khi khôi phục cài đặt gốc.
- **Ổn định hệ thống & tiết kiệm pin**: Sửa lỗi văng máy (crash), tối ưu thu hồi bộ nhớ phông chữ và loại bỏ các vòng lặp chờ gây hao pin ngầm khi tháo thẻ nhớ, dùng trang chuyển BLE hoặc mất kết nối Wi-Fi.
- **(EN) Consistent text boldness & crisper e-ink text**: Fixes thin-stroke regression after reopening books or waking from sleep, refines 4-level grayscale text rendering, and keeps the soft low-brightness frontlight curve.
- **(EN) Settings & Welcome screen fixes**: Fixes the Settings AI touch toggle and restores the Welcome screen after factory reset.
- **(EN) System stability & battery savings**: Fixes crash bugs, improves font cache reclamation, and removes background spin loops on SD removal, BLE page turners, or offline AI requests.

Firmware source commit `43f4df3e69331034a7ffa6f4e8b0f9c5166f1dc5`.

## dpReader 1.8.3 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Trợ lý AI đọc sách**: Giải nghĩa, tóm tắt từ đầu sách tới trang đang đọc và hỏi đáp trực tiếp ngay khi đọc; gắn sẵn vào nút AI và Menu thao tác nhanh, kèm hướng dẫn lấy API key trên máy và qua trình duyệt.
- **Tối ưu tốc độ mở sách, đóng sách và chuyển chương**: Mở lại sách và lật sang chương kế tiếp gần như tức thì nhờ bộ nhớ đệm bố cục chương v2 và chuẩn bị trước chương kế; đóng sách mượt hơn.
- **Cải thiện thao tác & độ ổn định**: Hàng nút trên Tủ sách (`Làm mới`, `Lọc`, `Tìm kiếm`, `Thêm sách`) nhạy hơn; nâng độ tin cậy khi lưu tiến độ đọc.
- **(EN) AI Reading Assistant**: In-book explanations, story recaps from the start of the book to your current page, and interactive Q&A; mapped by default to the AI button and Quick Actions with an on-device & web API key guide.
- **(EN) Faster book opening, closing, and chapter turns**: Near-instant book reopening and chapter transitions via chapter layout cache v2 and next-chapter pre-layout, plus faster book closing.
- **(EN) More responsive UI & reliability**: Larger hit areas for the top Bookshelf buttons and improved reading progress persistence.

Firmware source commit `d84c85a30a4341d260ad0d7e2cf320925798b841`.
