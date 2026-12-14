<p align="center">
  <img src="web/assets/dpreader-logo-red-studio.png" width="220" alt="dpReader">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Tiếng Việt</strong>
</p>

<h1 align="center">dpReader — Trải nghiệm đọc sách sắc nét, nạp thẳng qua USB</h1>

<p align="center">
  Firmware mã nguồn mở tối ưu riêng cho <strong>Metalio 4.7</strong> (<code>ESP32-S31</code>, flash 16 MB): hiển thị chữ <strong>dpMetal</strong> sắc nét, kho tiện ích <strong>Lua 5.4 dpStore</strong>, đọc sách giọng Việt ngoại tuyến <strong>dpVTTS</strong>, Trợ lý AI và tối ưu thời lượng pin đa tầng.
</p>

<p align="center">
  <a href="https://dpreader.pages.dev/"><img src="https://img.shields.io/badge/Web%20Flash-N%E1%BA%A1p%20ngay%20qua%20tr%C3%ACnh%20duy%E1%BB%87t-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Mở dpReader Web Flash"></a>
  <a href="https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn"><img src="https://img.shields.io/badge/dpReader-2.0.7-14131c?style=for-the-badge&amp;logo=github" alt="dpReader 2.0.7"></a>
  <a href="https://dpreader.pages.dev/voices.html"><img src="https://img.shields.io/badge/Voices%20%26%20AI-H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn-2b2636?style=for-the-badge" alt="Hướng dẫn Voices & AI"></a>
</p>

| Trụ cột | Điểm nổi bật |
| :--- | :--- |
| **dpMetal + PIE SIMD** | Chữ đen sâu (`dpMetal spBold` mặc định), lật trang mượt bằng Core 1 |
| **Đọc sách Offline dpVTTS** | 4 giọng Việt & song ngữ Việt–Anh tự nhiên (`0.9x`–`1.75x`) & chế độ Nghe bỏ túi (Plus) |
| **Kho Tiện Ích dpStore (Lua 5.4)** | Readest Sync 2 chiều, Lịch Âm Việt Nam ngoại tuyến, thoát là giải phóng về 0 B RAM |
| **Tối ưu Pin đa tầng** | Hạ xung DFS 40 MHz khi nghỉ, ngắt USB PHY khi chạy pin, Light Sleep → Deep Sleep → Hẹn giờ tắt |

---

## Đa dạng phong cách giao diện ngay trong Cài đặt

Đổi giao diện tức thì tại **Cài đặt → Cá nhân hóa → Giao diện** — từ **Shadow Home** (mặc định trên bản Standard & Plus) tới phong cách cổ điển **I Love Book**:

| Shadow · Khung cửa sổ (Mặc định) | Shadow · Nắng chiều | Nhật Ký (Journal) |
| :---: | :---: | :---: |
| <img src="web/assets/home-shadow-window.webp" width="210" alt="Shadow Home · Khung cửa sổ (Mặc định)"> | <img src="web/assets/home-shadow-sunset.webp" width="210" alt="Shadow Home · Nắng chiều"> | <img src="web/assets/home-journal.webp" width="210" alt="Giao diện Nhật Ký"> |
| Nền tĩnh cache PSRAM quay về Home tức thì, ngày giờ song ngữ, dãy sách gần đây và dock 4 tab. | Tiến độ cỡ lớn, đếm số sách đã hoàn thành (`>= 99,99%`) và khối trích dẫn chữ ký cá nhân. | Lịch ngày đầu trang, thẻ Đọc tiếp tương phản cao, 4 ô tiện ích nhanh và dock pill nổi. |

| Giao diện Đầy đủ | New Home | I Love Book |
| :---: | :---: | :---: |
| <img src="web/assets/home-full.webp" width="210" alt="Giao diện Đầy đủ"> | <img src="web/assets/home-new.webp" width="210" alt="New Home"> | <img src="web/assets/home-love-book.webp" width="210" alt="I Love Book"> |
| Thẻ Đọc tiếp, vòng mục tiêu ngày, 4 ô Tiện ích tùy biến (14 phím tắt + ghim Mini-App). | Bìa sách trung tâm, nút Đọc tiếp nổi bật, chuỗi đọc 7 ngày và vuốt lên mở menu nhanh. | Cổ điển tối giản: mở máy vào đọc ngay, duyệt thư mục gọn nhẹ, dock 2 nút thanh thoát. |

---

## Chi tiết 7 trụ cột tính năng trên dpReader

### 01 · Hiển thị `dpMetal` & Trình đọc sách

<p align="center">
  <img src="web/assets/feature-reader-dpmetal.webp" width="240" alt="Trình đọc dpMetal với khung viền khắc gỗ">
</p>

Tối ưu riêng cho tấm nền 4.7" 1216×684: đẩy xung dựng trang qua **Core 1 RISC-V PIE SIMD**, cache bố cục 4 slot trên SD và dựng trước chương kế tiếp trong PSRAM:

- **5 Kiểu nét chữ**: `dpMetal spBold` (mặc định nét chắc), `dpMetal Bold`, `dpMetal DarkS`, `dpMetal White` (16 mức xám mượt) và Đơn Sắc Gốc (1-bit).
- **Lật trang Sóng nước & Night Mode**: Sóng Nhanh, Sóng Trắng Vỗ Bờ và Night Mode chuyên dụng hạn chế nháy trắng.
- **27 Khung viền trang & 4 Đường dẫn dòng**: 11 kiểu vector + 16 kiểu khắc gỗ tràn viền, chỉnh lề độc lập và tự động bù nét theo mức đèn nền.
- **Xoay 360° & Tách tiêu đề thông minh**: Xoay 4 chiều (`0°`/`90°`/`180°`/`270°`) bằng nút hoặc 2 ngón tay, tự tách số/tên chương căn giữa, lật chương tức thì.

### 02 · Tủ sách, Ghi chú & Thống kê đọc

<p align="center">
  <img src="web/assets/feature-library.webp" width="220" alt="Tủ sách dpReader trên Metalio 4.7">
  <img src="web/assets/feature-stats.webp" width="220" alt="Thống kê thời lượng và mục tiêu đọc">
</p>

Tủ sách quét 1 lần và giữ chỉ mục tiến độ trong PSRAM — mở lại tức thì, không tốn pin quét thẻ nhớ lặp lại:

- **4 Kiểu Tủ sách & Nhãn Đã hoàn thành**: Ảnh bìa lớn, Lưới, Danh sách, Tối giản; sách đạt `>= 99,99%` tự hiện nhãn **Đã hoàn thành** đồng bộ với Readest.
- **Quản lý thông minh**: Lọc theo Tác giả, Thư mục, Yêu thích, Tìm kiếm nhanh và Quản lý hàng loạt (BULK).
- **Nhấn giữ Ghi chú & Từ điển StarDict**: Tô sáng, ghi chú, xem chú thích chân trang, tìm kiếm toàn sách (có dấu & không dấu) và tra từ điển offline.
- **Mục tiêu & Thống kê đọc**: Mục tiêu ngày (`5–180 phút`), chuỗi ngày đọc theo tháng và biểu đồ 7 ngày / 30 ngày gần nhất.

### 03 · Kho tiện ích `dpStore` & Mini-App (`Lua 5.4`)

<p align="center">
  <img src="web/assets/feature-dpstore.webp" width="220" alt="Readest Sync đồng bộ 2 chiều trên dpStore">
  <img src="web/assets/feature-lunar.webp" width="220" alt="Lịch Âm Việt Nam Offline trên dpStore">
</p>

Mỗi tiện ích chạy trong sandbox **Lua 5.4 trên 512 KiB PSRAM**, thoát ra là giải phóng về `0 B` RAM và `0` tác vụ nền:

- **Readest Sync (`v1.0.10`)**: Quét QR đăng nhập 1 lần, duyệt tủ sách Readest Cloud, tải EPUB về thẻ nhớ và đồng bộ tiến độ lẫn trạng thái **Đã hoàn thành** 2 chiều.
- **Lịch Âm Việt Nam**: Thuật toán thiên văn ngoại tuyến UTC+7 chuẩn xác, hiển thị ngày Âm/Dương đối xứng, Can Chi, 24 Tiết khí và Giờ Hoàng Đạo.
- **Ghim ra Home & Cập nhật SHA-256**: Ghim tiện ích ưa thích ra Trang chủ và tải gói mở rộng kiểm tra chữ ký SHA-256.

### 04 · Riêng bản Plus · Đọc sách Offline `dpVTTS` & Tai nghe Bluetooth

<p align="center">
  <img src="web/assets/feature-tts-pocket.webp" width="240" alt="Đọc sách ngoại tuyến dpVTTS và chế độ Nghe bỏ túi">
</p>

Chạy trực tiếp mô hình giọng nói VITS lượng tử hóa trên PSRAM bằng tập lệnh PIE Core 1 — nghe sách mọi lúc không cần mạng:

- **4 Bộ giọng đọc tự nhiên**: Giọng Nữ Tiếng Việt và song ngữ Việt–Anh (cỡ `M` / `S`), chỉnh tốc độ `0.9x`–`1.75x`, hẹn giờ tắt êm tai.
- **Theo dõi đoạn văn & Qua chương tự động**: Gạch chân rõ đoạn đang đọc, thanh điều khiển gọn đáy màn hình, tự qua chương mới.
- **Chế độ Nghe bỏ túi**: Tắt đèn nền và giới hạn vùng cảm ứng đánh thức phần cứng đúng nút Mở khóa, bỏ túi quần không chạm nhầm.
- **Loa ngoài & Tai nghe Bluetooth**: Ghép nối tai nghe BT trong Cài đặt và tự ngắt sau 5 phút tạm dừng để tiết kiệm pin.

### 05 · Trợ lý AI & Giọng nói Push-to-Talk

<p align="center">
  <img src="web/assets/feature-ai-notes.webp" width="240" alt="Trợ lý AI và Push-to-Talk trên Metalio 4.7">
</p>

Mặc định **Tắt hoàn toàn** (`0 RAM`, `0 pin`). Khi bật, Wi-Fi tự ngắt ngay khi thoát hoặc khóa máy:

- **5 Nhà cung cấp AI**: Gemini Native (có Google Search), Groq, OpenRouter, OpenAI và Ollama LAN — chuyển 1 chạm không mất API Key.
- **Hỏi ngay khi đọc & Sổ từ vựng**: Bôi đen đoạn văn để Giải thích, Dịch Việt, Học từ vựng (IPA + ví dụ) hoặc Tóm tắt, lưu vào `ai-vocab.txt`.
- **Nhắc lại mạch truyện không spoil**: Tổng hợp ngữ cảnh các chương đã đọc dừng chính xác tại trang hiện tại.
- **Hỏi bằng giọng nói (Bản Plus)**: Nhấn giữ phím AI bên hông (`GPIO61`) để hỏi thoại trực tiếp và tự động đọc câu trả lời qua `dpVTTS`.

### 06 · Quick Settings, Điều khiển & Pin sâu

<p align="center">
  <img src="web/assets/feature-quick-sync.webp" width="240" alt="Quick Settings đèn nền 2 tông trên Metalio 4.7">
</p>

- **Quick Settings & Lịch đèn nền**: Vuốt cạnh trên mở 10 nút tắt nhanh, 2 thanh trượt Sáng/Ấm tách kênh bật/tắt, 3 preset và hẹn giờ bật tắt tự động.
- **Tay bấm BLE & Tùy biến điều khiển**: Học phím remote Bluetooth chống lặp phím 3 pha; tùy biến 7 phím cứng, 5 cử chỉ đọc và AI Action Menu.
- **6 Kiểu màn hình khóa Ghép bìa**: Ghép bìa nghệ thuật 6 kiểu (gồm Đặt Lệch) hoặc hiển thị ảnh bìa sách tràn viền 16 mức xám.
- **Tiết kiệm pin đa tầng**: Hạ xung 40 MHz khi đứng trang, ngắt USB PHY khi chạy pin, tự lên Deep Sleep & hẹn giờ tắt nguồn; sao lưu cấu hình độc lập tiến độ.

### 07 · Truyền sách, Đồng bộ & Cập nhật OTA

- **Wi-Fi LAN & Điểm phát QR**: Gửi sách, font chữ, giọng đọc không dây từ điện thoại/máy tính qua `dpreader.local` hoặc quét QR Direct AP.
- **Cáp USB Mass Storage**: Chuyển nhanh sang chế độ ổ đĩa USB để chép hàng loạt sách trực tiếp từ máy tính.
- **OPDS & Đồng bộ KOSync**: Duyệt kho sách OPDS trực tiếp trên máy và đồng bộ vị trí đọc 2 chiều chuẩn KOReader có cảnh báo xung đột.
- **OTA Wi-Fi & Tải Font Online**: Cập nhật firmware trực tiếp qua Wi-Fi (hoặc thẻ TF) và tải phông chữ đọc sách ngay trên máy.

---

## So sánh nhanh Standard và Plus

Cả hai phiên bản dùng chung lõi hiển thị **dpMetal**, **Shadow Home**, **dpStore**, Trợ lý AI văn bản và tối ưu pin. Bản **Plus** (mặc định trên Web Flash) mở thêm phần cứng Âm thanh & Giọng nói:

| Tính năng | Standard (`-vn`) | Plus (`-plus-vn`) — *Mặc định* |
| :--- | :---: | :---: |
| Hiển thị `dpMetal` + Core 1 PIE SIMD | ✓ | ✓ |
| Đủ các giao diện Home & 4 kiểu Tủ sách | ✓ | ✓ |
| Kho tiện ích `dpStore` (Readest Sync, Lịch Âm) | ✓ | ✓ |
| Trợ lý AI văn bản, Từ điển, KOSync, OPDS, BLE | ✓ | ✓ |
| Đọc sách offline `dpVTTS` (4 giọng Việt & Việt–Anh) + Nghe bỏ túi | — | ✓ |
| Tai nghe Bluetooth & Hỏi Trợ lý AI bằng giọng nói PTT (`GPIO61`) | — | ✓ |

---

## Tải bộ giọng đọc Voices & Hướng dẫn cài đặt AI

Tải trọn bộ 4 giọng đọc Tiếng Việt & Việt–Anh tự nhiên chạy offline trên máy (hoặc tải lẻ từng file + `lex_en.bin`), kèm hướng dẫn tự tạo `.vtts` và lấy API Key:

- **[Mở trang Hướng dẫn Voices & Cài API AI →](https://dpreader.pages.dev/voices.html)**
- **[Tải trọn bộ Voices (`dpReader-voices-vtts.zip` · 7.5 MB)](https://dpreader.pages.dev/voices/dpReader-voices-vtts.zip)**

---

## Cài đặt hoặc nâng cấp trong 3 bước

1. **Sao lưu cấu hình ra thẻ microSD** (*Cài đặt → Sao lưu & Khôi phục*) nếu cần cài sạch lại máy.
2. **Mở [dpReader Web Flash](https://dpreader.pages.dev/)** trên Chrome, Edge, Opera hoặc Brave, cắm cáp USB-C có truyền dữ liệu và bấm **Kết Nối Thiết Bị** (nếu cần vào BOOT thủ công: giữ **AI + Nguồn** khoảng 3–5 giây).
3. **Chọn phiên bản & Chế độ nạp**:
   - **Plus** được chọn sẵn mặc định (hoặc chọn **Standard**).
   - **Cập nhật ứng dụng**: Dành cho máy đã dùng dpReader `1.4.2` trở lên với phân vùng `256 KiB NVS`. Giữ nguyên cài đặt và dữ liệu.
   - **Nạp toàn phần**: Ảnh 16 MB dành cho máy từ `1.4.1` trở xuống, firmware khác hoặc cứu máy. Xóa bộ nhớ trong và giữ nguyên thẻ microSD.

Bộ cài USB offline cho máy tính & tài liệu:
- **[Bộ USB Plus (`2.0.7-plus-vn`)](releases/plus/dpReader-metalio47-2.0.7-plus-vn-USB.zip)** · **[Bộ USB Standard (`2.0.7-vn`)](releases/standard/dpReader-metalio47-2.0.7-vn-USB.zip)**
- **[Hướng dẫn sao lưu](docs/BACKUP_AND_RESTORE.md)** · **[Hướng dẫn cài đặt chi tiết](docs/CAI_DAT.md)**

---

## Bản phát hành mới nhất: dpReader 2.0.7

- **Cải thiện độ nét Cài đặt nhanh, giao diện Shadow & font sách**: Chữ trên Cài đặt nhanh sắc nét và to hơn; làm dịu nét chữ đậm trên Shadow; khắc phục lỗi font đa nét (như Merriweather) bị mảnh.
- **Sửa Night Mode & cảm ứng xoay ngang 270°**: Sửa hiển thị phần dưới màn hình ở Night Mode, lệch vùng chạm Cài đặt nhanh khi xoay ngang 270°, tự động cập nhật bìa sách gần đây và đồng hồ Trang chủ.
- **Tối ưu đọc sách, Giọng đọc AI & Readest Sync**: Dựng bìa nhanh hơn, phản hồi `dpVTTS` mượt hơn trên Plus và đồng bộ thư viện Readest nhiều trang.
- **Ổn định Bluetooth, tiết kiệm pin & bảo vệ dữ liệu**: Nút bấm lật trang Bluetooth và âm thanh Bluetooth ổn định hơn, tiết kiệm pin chờ, tăng cường an toàn lưu cài đặt, Wi-Fi Transfer, `dpStore` và OTA.

Xem toàn bộ lịch sử phiên bản tại **[releases/RELEASE_NOTES.md](releases/RELEASE_NOTES.md)** và **[GitHub Releases (`v2.0.7-vn`)](https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn)**.

---

## Ủng hộ & Góp ý

- Yêu thích dpReader? Ủng hộ **Mận Quý** bằng một **[Đánh giá 5 sao trên Google ↗](https://search.google.com/local/writereview?placeid=ChIJnxRLntTRcDERSv9tI4pc_EQ)** hoặc ghé **[Fanpage Mận Quý ↗](https://www.facebook.com/nemmanquy)**.
- Gặp lỗi hoặc có góp ý? **[Gửi góp ý & Đính kèm log máy →](https://dpreader.pages.dev/#feedback)**
- **[Giấy phép (Apache-2.0)](LICENSE)** · **[Thông báo bên thứ ba](THIRD_PARTY_NOTICES.md)**
