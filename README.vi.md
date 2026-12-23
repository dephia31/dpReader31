<p align="center">
  <img src="web/assets/dpreader-logo-red-studio.png" width="220" alt="dpReader">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Tiếng Việt</strong>
</p>

<h1 align="center">dpReader — Trải nghiệm đọc sách sắc nét, nạp thẳng qua trình duyệt</h1>

<p align="center">
  Firmware mã nguồn mở tối ưu riêng cho <strong>Metalio 4.7</strong> (<code>ESP32-S31</code>, flash 16 MB): bản hợp nhất <strong>2.3.9</strong> hỗ trợ <strong>EPUB, TXT, PRC, MOBI, AZW3, XTC &amp; XTCH</strong>, chữ đen sâu <strong>dpMetal Core &amp; Core Thin</strong>, <strong>8 tiện ích Lua 5.4 dpStore</strong>, <strong>XiaoZhi AI</strong>, <strong>9 ngôn ngữ giao diện tích hợp sẵn</strong>, đọc sách ngoại tuyến <strong>dpVTTS</strong> và bộ công cụ <strong>Web Studio</strong> trực tuyến.
</p>

<p align="center">
  <a href="https://dpreader.pages.dev/"><img src="https://img.shields.io/badge/Web%20Flash-N%E1%BA%A1p%20ngay%20qua%20tr%C3%ACnh%20duy%E1%BB%87t-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Mở dpReader Web Flash"></a>
  <a href="https://dpreader.pages.dev/releases/RELEASE_NOTES.md"><img src="https://img.shields.io/badge/dpReader-2.3.9%20Unified-14131c?style=for-the-badge&amp;logo=github" alt="dpReader 2.3.9"></a>
  <a href="https://dpreader.pages.dev/epub-tools"><img src="https://img.shields.io/badge/Web%20Studio-EPUB%20%26%20Font%20Tools-3a3448?style=for-the-badge" alt="dpReader Web Studio"></a>
  <a href="https://dpreader.pages.dev/voices"><img src="https://img.shields.io/badge/Voices%20%26%20AI-H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn-2b2636?style=for-the-badge" alt="Hướng dẫn Voices & AI"></a>
</p>

<p align="center">
  <img src="web/assets/og-dpreader.png" width="840" alt="dpReader Firmware & Bộ Công Cụ E-Ink Trên Web">
</p>

| Trụ cột | Điểm nổi bật |
| :--- | :--- |
| **dpMetal + PIE SIMD** | Chữ đen sâu không nháy (`dpMetal Core` & `Core Thin`) trên Core 1, nền giấy sạch & dock nổi tối giản |
| **8 Mini-App `dpStore`** | Lịch Âm bloc mới, Google Drive, thú cưng `dpPet`, Kho 5 Game, Readest Sync, Đọc Sách TTS, Font & Thú Cưng |
| **XiaoZhi & Đa AI** | Ghép QR 3 bước kèm giọng nói & hiểu ngữ cảnh sách; Gemini, Groq, OpenRouter, OpenAI, Ollama (`0 RAM` khi tắt) |
| **9 Ngôn ngữ & Pin sâu** | 9 ngôn ngữ hệ thống sẵn có, 10+ ngôn ngữ đọc TTS offline, hạ xung 40 MHz & hiển thị sạc đầy 100% chính xác |

---

## Một bản Firmware hợp nhất duy nhất (`2.3.0+`)

Từ bản **`2.3.0`**, dpReader đã hợp nhất *Standard* và *Plus* thành **một bản firmware duy nhất (`-vn`)**. Cả máy Standard lẫn Plus cũ đều cập nhật lên dễ dàng:

- **Gọn nhẹ, nhiều chỗ trống hơn**: Giữ sẵn lõi đọc cốt lõi; các gói nặng (giọng đọc TTS đa ngôn ngữ, font chữ Trung/Nhật/Hàn/Thái và 15+ thú cưng Kawaii) tải theo nhu cầu từ **`dpStore`**.
- **Không tốn tài nguyên thừa**: Mini-App chưa cài hay tính năng đang tắt chiếm đúng `0 B` RAM và không chạy nền.
- **Tích hợp sẵn 9 ngôn ngữ giao diện**: Tiếng Việt, Anh, Đức, Pháp, Bồ Đào Nha (dùng ngay không cần mạng hay thẻ nhớ); chữ Trung, Nhật, Hàn, Thái tải font phụ 1 chạm lưu thẳng vào Flash máy.

---

## 6 giao diện Trang chủ E-Ink & Bạn đồng hành trò chuyện

Đổi giao diện tức thì tại **Cài đặt → Cá nhân hóa → Giao diện** — từ **Shadow Home** (mặc định) tới các giao diện không dock rộng thoáng và **I Love Book**:

| Shadow · Khung cửa sổ (Mặc định) | Shadow · Nắng chiều | Nhật Ký (Journal) |
| :---: | :---: | :---: |
| <img src="web/assets/home-shadow-window.webp" width="210" alt="Shadow Home · Khung cửa sổ (Mặc định)"> | <img src="web/assets/home-shadow-sunset.webp" width="210" alt="Shadow Home · Nắng chiều"> | <img src="web/assets/home-journal.webp" width="210" alt="Giao diện Nhật Ký"> |
| Nền tĩnh cache PSRAM quay về Home tức thì, ngày giờ song ngữ, dãy sách gần đây và dock 4 tab. | Tiến độ cỡ lớn, đếm số sách đã hoàn thành (`>= 99,99%`) và khối trích dẫn chữ ký cá nhân. | Lịch ngày đầu trang, thẻ Đọc tiếp tương phản cao, 4 ô tiện ích nhanh và dock pill nổi. |

| Giao diện Đầy đủ | New Home | I Love Book |
| :---: | :---: | :---: |
| <img src="web/assets/home-full.webp" width="210" alt="Giao diện Đầy đủ"> | <img src="web/assets/home-new.webp" width="210" alt="New Home"> | <img src="web/assets/home-love-book.webp" width="210" alt="I Love Book"> |
| Thẻ Đọc tiếp, vòng mục tiêu ngày, 4 ô Tiện ích tùy biến (14 phím tắt + ghim Mini-App). | Bìa sách trung tâm, nút Đọc tiếp nổi bật, chuỗi đọc 7 ngày và điều hướng vuốt không dock. | Cổ điển tối giản: mở máy vào đọc ngay, duyệt thư mục gọn nhẹ, tối đa diện tích đọc. |

- **Bạn đồng hành biết trò chuyện (`2.3.9`)**: Tải 15+ nhân vật Kawaii từ Kho Thú Cưng. Thú cưng trên Home hiện bong bóng lời thoại vui theo khung giờ khi chạm hoặc khi quay về từ trang sách (có công tắc bật/tắt trong *Cài đặt → Màn hình chính*).
- **Nhấn giữ mở nhanh**: Nhấn giữ vào thú cưng trên màn hình chính để vào thẳng trò chơi **`dpPet`** (hoặc mở đúng trang cài đặt trong `dpStore`).

---

## Chi tiết 8 trụ cột tính năng trên dpReader

### 01 · Hiển thị `dpMetal` & Menu đọc sách thiết kế mới

<p align="center">
  <img src="web/assets/feature-reader-dpmetal.webp" width="230" alt="Trình đọc dpMetal với khung viền khắc gỗ">
  <img src="web/assets/feature-reader-menu.webp" width="230" alt="Menu đọc sách mới với vòng tròn phần trăm và dock nổi tối giản">
</p>

Đẩy xung dựng trang qua **Core 1 RISC-V PIE SIMD** tối ưu cho tấm nền 4.7" 1216×684, kết hợp cache bảng font PSRAM và dựng trước chương kế tiếp:

- **Chữ đen sâu `dpMetal Core` & `Core Thin`**: Chuyển trang không nháy trắng, nền giấy sạch hạt mực, giảm bóng mờ, bảo vệ nét góc chữ, cân khoảng cách kerning, kèm 16 mức xám và Đơn Sắc (1-bit).
- **Menu đọc sách mới (`2.3.8`)**: Thanh tiêu đề gọn hơn với vòng tròn `%` tiến độ đọc; thanh công cụ đáy dạng dock nổi bo tròn tối giản với biểu tượng lớn cân đối.
- **Đọc đa định dạng**: Hỗ trợ **EPUB, TXT, PRC, MOBI, AZW, AZW3** (không DRM) và **XTC / XTCH** đồng bộ ảnh bìa, mục lục và tìm kiếm.
- **Dàn trang & đọc thoải mái**: **Focus Reading** (in đậm nửa đầu từ), **Tách từ cuối dòng (Hyphenation)** (*Tự động / Tiếng Anh / Tắt* + `.dic` riêng), **47 khung viền trang** (gồm 8 khung hoa văn bo góc), thanh tiến độ theo *Toàn sách / Chương*, xoay 360°, khóa cứng thanh trạng thái/chân trang 100% và tự bù cỡ phông hệ thống nhỏ.

### 02 · Tủ sách, Ghi chú & Từ điển offline

<p align="center">
  <img src="web/assets/feature-library.webp" width="220" alt="Tủ sách dpReader trên Metalio 4.7">
</p>

Tủ sách lưu sẵn 6 trang ảnh bìa qua lần khởi động lại/nâng cấp và chuyển tab tức thì (hết khựng 2–3s khi rời Tủ sách):

- **4 Kiểu Tủ sách & Yêu thích**: Ảnh bìa lớn, Lưới, Danh sách, Tối giản; tab **Yêu thích**, lọc Tác giả/Thư mục (vuốt mép trái xóa nhanh), Tìm kiếm, Quản lý hàng loạt và nhãn **Đã hoàn thành** (`>= 99,99%`).
- **Ghi chú toàn sách & `My Clippings.txt`**: Danh sách tổng hợp toàn bộ tô sáng/ghi chú với 3 mục lọc (*Tất cả / Tô sáng / Ghi chú*), chạm nhảy đúng trang và tự đồng bộ chuẩn Kindle `/sdcard/My Clippings.txt`.
- **Từ điển StarDict & Xem ảnh**: Nhấn giữ tra từ điển offline, mở chú thích chân trang, tìm kiếm toàn sách (có dấu & không dấu) và mở trực tiếp ảnh trong thư mục *Images* & *Lockscreen*.

### 03 · Thẻ Sách (`Book Ticket`) & Thống kê đọc sách

<p align="center">
  <img src="web/assets/feature-book-ticket.webp" width="220" alt="Thẻ Sách (Book Ticket) trên Metalio 4.7">
  <img src="web/assets/feature-stats.webp" width="220" alt="Thống kê đọc sách trên Metalio 4.7">
  <img src="web/assets/feature-books-stats.webp" width="220" alt="Thống kê sách (Books Stats) trên Metalio 4.7">
</p>

Chạm vào bất kỳ cuốn sách nào trong Tủ sách để mở **Thẻ Sách (`Book Ticket`)** kiểu vé cắt răng cưa với con dấu trạng thái và biểu đồ đọc 5 ngày — đồng bộ trực tiếp với **Thống kê đọc sách** và **Thống kê sách**:

- **Thẻ Sách (`Book Ticket`)**: Bìa sách, tiến độ %, chương hiện tại, tổng giờ đọc, thời lượng hôm nay, biểu đồ 5 ngày, nút Yêu thích và 3 thao tác **Đổi tên / Xóa tiến độ / Xóa tệp**.
- **Con dấu đóng chéo**: Tự động đóng dấu **ĐANG ĐỌC**, **ĐÃ HOÀN THÀNH** hoặc **CHƯA ĐỌC**; sách chưa mở hiện nút **Mở** trực quan.
- **Thống kê đọc & Thống kê sách**: Màn hình gọn gàng ẩn thanh trạng thái, vòng mục tiêu ngày (`5–180 phút/ngày`), biểu đồ 7 ngày và danh sách **Đang đọc / Đã hoàn thành** nhảy thẳng về Thẻ Sách.

### 04 · Hệ sinh thái `dpStore` Mini-App (`Lua 5.4` · 8 Ứng dụng)

<p align="center">
  <img src="web/assets/feature-lunar-bloc.webp" width="220" alt="Lịch Âm giao diện Hoàng Lịch mới">
  <img src="web/assets/feature-dppet.webp" width="220" alt="Game nuôi thú cưng dpPet">
  <img src="web/assets/feature-gdrive.webp" width="220" alt="Mini-App Google Drive">
  <img src="web/assets/feature-games.webp" width="220" alt="Kho Game Offline cho E-Ink">
</p>

Mỗi tiện ích chạy trong sandbox **Lua 5.4 trên 512 KiB PSRAM**, thoát ra là giải phóng `100%` bộ nhớ:

- **Trải nghiệm mượt mà `2.3.9`**: Chạm thẳng vào thẻ ứng dụng để mở, vuốt từ mép trái để quay lại, tự động báo cập nhật bằng viên thuốc nổi nhỏ không gây giật lag và tự sao lưu tiến trình game ra thẻ nhớ.

| Mini-App | Phiên bản | Điểm nổi bật |
| :--- | :---: | :--- |
| **Lịch Âm Việt Nam** | `v1.0.9` | Giao diện Hoàng Lịch kiểu tờ lịch bloc treo tường + lịch tháng khung liền, offline UTC+7 |
| **Google Drive** | `v1.0.3` | Quét QR trên điện thoại để chọn & tải sách Google Drive về thẻ nhớ (`FW ≥ 2.3.9`) |
| **Nuôi Thú cưng (`dpPet`)** | `v2.0.2` | 5 hoạt ảnh, 6 phụ kiện, nhiệm vụ, 8 bưu thiếp, 3 mini-game & tự lưu thẻ SD (`FW ≥ 2.3.9`) |
| **Kho Game** | `v1.0.1` | 5 game offline tối ưu E-Ink: **2048**, **Sudoku**, **Cờ Caro AI**, **Dò Mìn** & **Xếp Số 15** |
| **Readest Sync** | `v1.0.10` | Quét QR đăng nhập Readest Cloud, duyệt tải EPUB & đồng bộ tiến độ 2 chiều |
| **Đọc Sách TTS** | `v2.0.1` | Nghe sách offline & tải giọng đọc đa ngôn ngữ `dpVTTS` |
| **Font Ngôn Ngữ** | `v1.1.0` | Chuyển nhanh 5 ngôn ngữ sẵn có & tải font Trung/Nhật/Hàn/Thái lưu thẳng vào Flash |
| **Kho Thú Cưng** | `v1.0.1` | Tải, xem trước, chọn và quản lý 15+ nhân vật đồng hành Kawaii trên thẻ nhớ |

<p align="center">
  <img src="web/assets/feature-dpstore.webp" width="220" alt="Readest Sync đồng bộ 2 chiều trên dpStore">
</p>

### 05 · Đọc sách Offline `dpVTTS` đa ngôn ngữ & Tai nghe Bluetooth

<p align="center">
  <img src="web/assets/feature-tts-pocket.webp" width="230" alt="Đọc sách ngoại tuyến dpVTTS và chế độ Nghe bỏ túi">
</p>

Cài Mini-App **Đọc Sách TTS** để chạy trực tiếp mô hình giọng nói VITS lượng tử hóa trên PSRAM bằng tập lệnh PIE Core 1 — nghe sách mọi lúc không cần mạng:

- **Tiếng Việt, Song ngữ & 10 ngôn ngữ quốc tế**: 5 giọng VI / VI–EN / EN tự nhiên (`0.9x`–`1.75x`) cùng **Đức, Pháp, Bồ Đào Nha, Tây Ban Nha, Indonesia, Hindi, Trung, Nhật, Hàn, Thái** chia theo tab rõ ràng.
- **Tự sửa tệp thiếu**: Nút *Tải tất cả* tự động bù các tệp từ điển `lex_en.bin`, `lex_eu.bin`, `lex_th.bin` còn thiếu.
- **Nghe bỏ túi & Bluetooth**: Gạch chân đoạn đang đọc, hẹn giờ tắt, tự qua chương, khóa chạm nhầm trong túi và chuyển đổi loa ngoài / tai nghe Bluetooth (tự ngắt sau 5 phút nghỉ).

### 06 · Trợ lý AI XiaoZhi & Đa nhà cung cấp

<p align="center">
  <img src="web/assets/feature-xiaozhi-ai.webp" width="230" alt="Trợ lý AI XiaoZhi hiểu ngữ cảnh sách và giọng nói">
  <img src="web/assets/feature-ai-notes.webp" width="230" alt="Trợ lý AI và Push-to-Talk trên Metalio 4.7">
</p>

Mặc định **Tắt hoàn toàn** (`0 RAM`, `0 pin`). Wi-Fi tự ngắt ngay khi thoát hoặc khóa máy:

- **Trợ lý AI XiaoZhi (Mặc định đầu tiên, `2.3.2+`)**: Ghép thiết bị nhanh **3 bước bằng mã QR / 6 số**, hỗ trợ XiaoZhi Cloud & máy chủ LAN tự host, phát giọng nói trực tiếp và tự dự phòng sang `dpVTTS` khi ngoại tuyến, hiểu ngữ cảnh sách và tra cứu nhân vật không phân biệt dấu.
- **5 Nhà cung cấp AI khác**: Gemini Native (có Google Search), Groq, OpenRouter, OpenAI và Ollama LAN — chuyển 1 chạm giữ nguyên API Key.
- **Hỏi ngay khi đọc & Tóm tắt không spoil**: Bôi đen để Giải thích, Dịch, Học từ vựng (`ai-vocab.txt`), hoặc Tóm tắt chính xác đến trang hiện tại; nhấn giữ phím AI (`GPIO61`) để hỏi thoại.

### 07 · 9 Ngôn ngữ, Quick Settings & Pin sâu

<p align="center">
  <img src="web/assets/feature-quick-sync.webp" width="230" alt="Quick Settings đèn nền 2 tông trên Metalio 4.7">
</p>

- **9 Ngôn ngữ & 15 Phông trực tuyến**: 5 ngôn ngữ Latinh sẵn sàng ngoại tuyến, 4 ngôn ngữ CJK/Thái tải font 1 chạm vào Flash, cùng 15 phông chữ Việt/Trung/Nhật miễn phí chia 3 trang gọn đẹp.
- **Quick Settings & Điều khiển**: Vuốt cạnh trên mở 10 nút tắt, 2 thanh đèn nền Sáng/Ấm dịu mắt & hẹn giờ tự động, 7 phím cứng tùy biến, tay bấm BLE chống lặp phím và 6 kiểu màn hình khóa Ghép bìa.
- **Pin sâu & Báo sạc đầy 100% chuẩn (`2.3.9`)**: Hạ xung 40 MHz khi đứng trang, ngắt USB PHY khi chạy pin, Light Sleep → Deep Sleep → Hẹn giờ tắt, gom lượt ghi thẻ nhớ và sửa triệt để lỗi đồng hồ pin dừng ở 90–94% khi sạc đầy.
- **Nhật ký thay đổi ngay trên máy**: Xem đầy đủ các điểm mới có lật trang trong *Cài đặt → Giới thiệu Firmware → Nhật ký thay đổi*.

### 08 · Quản lý Wi-Fi, Đồng bộ & Bộ công cụ Web Studio

- **Quản lý Wi-Fi nâng cấp (`2.3.8`)**: Mục **Wi-Fi đã lưu** (xem, đổi mật khẩu, quên từng mạng), vạch sóng rõ ràng, giữ kết nối khi mở màn hình Wi-Fi, báo sai mật khẩu kèm nút **Đổi mật khẩu** và tự ưu tiên mạng sóng mạnh nhất.
- **Truyền sách & Đồng bộ**: Wi-Fi LAN (`dpreader.local`), QR Hotspot, ổ đĩa USB Mass Storage, OPDS, **KOSync TLS 1.3** (tương thích CrossPoint Sync, Readest, Techy-Notes, BookLore/Grimmory), OTA Wi-Fi và màn hình **Cập nhật từ thẻ SD** mới.

#### Công cụ đồng hành — [dpReader Web Studio](https://dpreader.pages.dev/)

| Công cụ Web | Công dụng |
| :--- | :--- |
| **[Web Flash](https://dpreader.pages.dev/)** | Nạp hoặc cập nhật Metalio 4.7 trực tiếp qua Chrome, Edge, Opera, Brave bằng cáp USB-C |
| **[EPUB Tools](https://dpreader.pages.dev/epub-tools)** | Tối ưu sách EPUB, nén ảnh minh họa, chỉnh typography và làm sạch chương trước khi chép |
| **[Lockscreen Studio](https://dpreader.pages.dev/lockscreen)** | Cắt và chuyển ảnh màn hình khóa E-Ink 16 mức xám sắc nét |
| **[Font Mixer](https://dpreader.pages.dev/font-mixer)** | Ghép bộ 4 kiểu chữ (Thường/Đậm/Nghiêng/Đậm nghiêng) thành 1 gia đình font chuẩn |
| **[Voices & AI Guide](https://dpreader.pages.dev/voices)** | Tải trọn bộ giọng đọc offline `.vtts` và xem hướng dẫn cài API AI / XiaoZhi |
| **[Google Drive Pairing](https://dpreader.pages.dev/gdrive)** | Ghép điện thoại với Mini-App `Google Drive` để gửi sách thẳng về thẻ nhớ |

---

## Cài đặt hoặc nâng cấp trong 3 bước

1. **Sao lưu cấu hình ra thẻ microSD** (*Cài đặt → Sao lưu & Khôi phục*) nếu cần cài sạch lại máy.
2. **Mở [dpReader Web Flash](https://dpreader.pages.dev/)** trên Chrome, Edge, Opera hoặc Brave, cắm cáp USB-C có truyền dữ liệu và bấm **Kết Nối Thiết Bị** (nếu cần vào BOOT thủ công: giữ **AI + Nguồn** khoảng 3–5 giây).
3. **Chọn chế độ nạp**:
   - **Cập nhật ứng dụng**: Dành cho máy đã dùng dpReader `1.4.2` trở lên với phân vùng `256 KiB NVS`. Giữ nguyên cài đặt và dữ liệu.
   - **Nạp toàn phần**: Ảnh 16 MB dành cho máy từ `1.4.1` trở xuống, firmware khác hoặc cứu máy. Xóa bộ nhớ trong và giữ nguyên thẻ microSD.

Bộ cài USB offline cho máy tính & tài liệu:
- **[Bộ USB dpReader hợp nhất (`2.3.9-vn`)](https://dpreader.pages.dev/releases/standard/dpReader-metalio47-2.3.9-vn-USB.zip)**
- **[Hướng dẫn sao lưu](docs/BACKUP_AND_RESTORE.md)** · **[Hướng dẫn cài đặt chi tiết](docs/CAI_DAT.md)**

---

## Bản phát hành mới nhất: dpReader 2.3.9

- **Bạn đồng hành màn hình chính biết trò chuyện & mở nhanh `dpPet`** — Thú cưng trên màn hình chính hiện bong bóng lời thoại vui theo khung giờ khi chạm hoặc khi quay về từ trang đọc sách (có công tắc bật/tắt trong *Cài đặt → Màn hình chính*); nhấn giữ vào thú cưng để mở thẳng trò chơi **dpPet**.
- **Lịch Âm giao diện Hoàng Lịch mới** — Thiết kế lại hoàn toàn trang **Hôm nay** theo kiểu tờ lịch bloc treo tường khung sắc nét và lịch tháng khung liền đồng bộ, mở thẳng tờ lịch hôm nay ngay khi vào ứng dụng.
- **Mở rộng kho Mini-App: Google Drive, Kho Game & Nuôi Thú cưng (`dpPet`)** — Hỗ trợ tải sách trực tiếp từ Google Drive về thẻ nhớ qua mã QR, bộ trò chơi giải trí nhẹ nhàng và game nuôi thú cưng nhiều hình ảnh, hoạt ảnh, vật phẩm trang trí; tự động sao lưu và khôi phục tiến trình game trên thẻ nhớ.
- **Trải nghiệm Mini-App mượt mà & thông minh hơn** — Chạm trực tiếp vào thẻ ứng dụng để mở ngay, vuốt từ mép trái để quay lại, và tự động kiểm tra hiển thị thông báo nổi nhỏ khi có phiên bản Mini-App mới mà không gây giật lag.
- **Sửa lỗi phần trăm pin dừng ở 90–94% khi sạc đầy** — Khắc phục tình trạng đồng hồ pin cập nhật chậm hoặc dừng ở mức 90–94% dù đã cắm sạc đầy, giúp hiển thị 100% chính xác và ổn định hơn.

Xem toàn bộ lịch sử phiên bản tại **[RELEASE_NOTES.md](https://dpreader.pages.dev/releases/RELEASE_NOTES.md)**.

---

## Ủng hộ & Góp ý

- Yêu thích dpReader? Mời tác giả một ly cà phê trên **[Ko-fi ↗](https://ko-fi.com/dpreader)** hoặc **[PayPal ↗](https://paypal.me/dephia31)**.
- Gặp lỗi hoặc có góp ý? **[Gửi góp ý & Đính kèm log máy →](https://dpreader.pages.dev/#feedback)**
- **[Giấy phép (Apache-2.0)](LICENSE)** · **[Thông báo bên thứ ba](THIRD_PARTY_NOTICES.md)**
