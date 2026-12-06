# dpReader — Chương mới cho máy đọc sách Metalio

**Tiếng Việt** · [English](README.en.md) · [English overview](#english-overview)

<p align="center">
  <a href="https://dpreader.pages.dev/"><img src="https://img.shields.io/badge/Web%20Flash-C%C3%A0i%20ngay%20tr%C3%AAn%20tr%C3%ACnh%20duy%E1%BB%87t-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Mở Web Flash để cài dpReader"></a>
  <a href="https://github.com/dephia31/dpReader31/releases/tag/v1.9.1-vn"><img src="https://img.shields.io/badge/dpReader-1.9.1-222?style=for-the-badge&amp;logo=github" alt="dpReader 1.9.1"></a>
</p>

**Cài hoặc cập nhật dpReader ngay trên Chrome hoặc Edge.** Kết nối Metalio bằng cáp USB-C có truyền dữ liệu rồi mở Web Flash. Bạn có thể nạp trực tiếp từ trình duyệt.

| <a href="web/assets/home-full.webp"><img src="docs/screenshots/interface/readme/home-full.png" width="170" height="255" alt="Đầy đủ"></a> | <a href="web/assets/home-love-book.webp"><img src="docs/screenshots/interface/readme/home-love-book.png" width="170" height="255" alt="I Love Book"></a> | <a href="web/assets/home-new.webp"><img src="docs/screenshots/interface/readme/home-new.png" width="170" height="255" alt="New Home"></a> | <a href="docs/screenshots/interface/library.png"><img src="docs/screenshots/interface/readme/library.png" width="170" height="255" alt="Tủ sách"></a> |
| :---: | :---: | :---: | :---: |
| Đầy đủ | I Love Book | New Home | Tủ sách |

## dpReader 1.9.1

Firmware đọc EPUB và TXT dành cho **Metalio E-Ink 4 Plus 4,7 inch** (`metalio4.7`, ESP32-S31, flash 16 MB).

<p align="center">
  <img src="docs/screenshots/showcase/hero.jpg" width="460" alt="dpReader trên Metalio E-Ink 4 Plus">
</p>

[Web Flash](https://dpreader.pages.dev/) · [Tải firmware 1.9.1](https://github.com/dephia31/dpReader31/releases/tag/v1.9.1-vn)

### Điểm mới trên 1.9.1

- **Đọc & lật trang ổn định tuyệt đối, tiết kiệm pin tối ưu**: Khắc phục triệt để hiện tượng tự khởi động lại khi mở sách, đổi độ đậm chữ và lật trang liên tục lúc máy chuyển tốc độ tiết kiệm điện hoặc thức dậy từ chế độ ngủ nhẹ.
- **Tùy chọn độ đậm chữ theo đèn nền mới**: Thêm công tắc trong bảng **Độ đậm chữ** để chủ động bật/tắt tự động tăng độ đậm chữ mức 2 khi đèn nền sáng cao, dễ dàng giữ nét chữ đồng nhất giữa ban ngày và ban đêm (lưu cùng Sao lưu & Khôi phục).
- **Âm thanh `dpVTTS` & tai nghe Bluetooth ổn định sau ngủ sâu (bản Plus)**: Khắc phục lỗi mất tiếng khi phát sách nói sau thời gian máy ngủ sâu; làm lớn chữ khung hướng dẫn cài gói giọng đọc kèm mã QR mở nhanh trang tải Voices (`flash.vreader.cloud/voices.html`), giữ gạch chân liền mạch dưới từng dòng đang đọc và tự ngắt tai nghe khi dừng hoặc khóa máy.
- **Giao diện Mạng WiFi sắc nét & trang Đầu đọc USB thoáng rộng**: Đồng bộ đường viền khung đen đậm trên các trang **Mạng WiFi**, nới rộng khoảng cách thoáng mắt cho trang **Đầu đọc USB**, và tự tắt Wi-Fi chờ rảnh khi rời màn hình Truyền sách.
- **Mục Góp ý & Báo lỗi mới trên Web Flash & trên máy**: Cho phép nhập email để nhà phát triển liên hệ hỗ trợ & phản hồi kết quả, hỗ trợ đính kèm nhiều tệp nhật ký (`dpreader_log.txt`, `dpreader_crash_*.txt`) từ thẻ nhớ để chẩn đoán nhanh.

### 1. Màn hình khóa mới: Ghép bìa Tủ sách (5 kiểu, gồm Bàn Sách & Vòng Tròn) & Bìa sách đang đọc (B1/B3)

<p align="center">
  <img src="docs/screenshots/showcase/lock-collage.jpg" width="680" alt="Màn hình khóa Ghép bìa Tủ sách — Mẫu C3 & C4">
</p>

- **Ghép bìa Tủ sách**: Dựng ảnh nhanh hơn, hỗ trợ **5 phong cách** (**C1**, **C3**, **C4**, **Bàn Sách** và **Vòng Tròn**). Chọn tới **48 cuốn sách**, 3 mật độ bìa, sắp xếp theo **Gần đây / Xáo mỗi lần khóa / Ngẫu nhiên cố định**, kèm nút **Xáo lại** chớp phản hồi và đếm `#N`.

<p align="center">
  <img src="docs/screenshots/showcase/lock-currentbook.jpg" width="680" alt="Màn hình khóa Bìa sách đang đọc — Mẫu B1 & B3">
</p>

- **Bìa sách đang đọc**: Hiển thị bìa cuốn sách đang đọc, tên chương, thanh tiến độ `%` và chữ ký cá nhân theo 2 kiểu: **B1** (thẻ nổi bo góc) và **B3** (dải thông tin tối bán trong suốt + dải chữ ký đen đặc sát đáy).

### 2. Chữ siêu nét như in giấy: `dpMetal Core`, `dpMetal Bold`, `dpMetal Dark` & `dpMetal Dark 2`

<p align="center">
  <img src="docs/screenshots/showcase/dpmetal-macro.jpg" width="680" alt="Cận cảnh độ nét chữ dpMetal trên màn hình E-Ink">
</p>

- **Chữ đen sâu, hết bạc màu cuối lượt quét**: Tinh chỉnh các dạng sóng `GC48`, `GC36`, `GL37` và `22 pha` kết hợp tăng tốc **Core 1 RISC-V PIE SIMD**, giữ lực kéo đen sâu ngay cả với nét chữ mảnh.
- **Chế độ `dpMetal Dark` & `dpMetal Dark 2`**: Giữ nguyên nét thanh thoát của `dpMetal Core` với lật trang nhanh 22 pha (`dpMetal Dark` kéo đen sâu; `dpMetal Dark 2` nét đều sắc nét, hạn chế bệt mực), kèm tùy chọn bật/tắt tự động tăng độ đậm khi bật đèn nền sáng cao.
- **`dpMetal Bold` & chữ nhãn giao diện sắc mịn**: Nét chữ đen đậm đồng đều ở mọi cỡ chữ, không nháy đen cuối lượt lật trang; toàn bộ menu đọc sách, Mục lục, popup chọn và Quick Setting dùng raster `dpMetal Bold`.
- **Mặc định tối ưu**: Giữ **`dpMetal Core`** làm mặc định, tự động bật **Chữ cái đầu đoạn lớn (`Lớn · Nhô lên`)** và tắt mặc định **Phông chữ nhúng trong sách**.

### 3. Sóng nước 2 lựa chọn (22 pha & 37 pha), tối ưu SRAM & vuốt mép trái quay lại

<p align="center">
  <img src="docs/screenshots/showcase/menus.jpg" width="680" alt="Menu đọc sách phản hồi nhanh và chọn hiệu ứng lật trang">
</p>

- **2 lựa chọn hiệu ứng Sóng nước**: Chọn **Sóng nước nhanh (22 pha)** để ưu tiên tốc độ, hoặc **Sóng nước mượt (37 pha)** để chuyển trang êm dịu mà chữ vẫn đen sâu.
- **Tối ưu SRAM nội bộ & an toàn nguồn**: Đặt dữ liệu ngắt I2C, cảm ứng, bộ mở rộng I/O và gia tốc kế vào SRAM nội bộ (`CONFIG_I2C_ISR_IRAM_SAFE=y`); tự động lưu tiến độ, đồng bộ thẻ SD và tắt nguồn an toàn khi pin cạn; tắt sạch I/O, rung và xung màn hình khi ngủ sâu.
- **Menu đọc sách tải nhanh & vuốt mép trái quay lại**: Đóng/mở đồng thời thanh công cụ trên & dưới trong một lượt quét duy nhất; **vuốt phải từ mép trái** để quay lại trong toàn bộ menu đọc sách (dọc & ngang) và Mục lục.

### 4. Quick Setting & Đèn nền sáng dần êm mắt

<p align="center">
  <img src="docs/screenshots/showcase/quick-settings.jpg" width="460" alt="Quick Setting 10 nút và 3 chế độ đèn nền tùy biến">
</p>

- Kéo từ cạnh trên để mở **Quick Setting** với **10 nút bật/tắt nhanh**, **3 cấu hình đèn nền** (đổi tên được bằng tiếng Việt UTF-8) và **2 thanh trượt độ sáng / nhiệt màu**.
- Đèn nền **sáng dần mềm mại (soft-start)** đồng nhất khi thức từ cả **Light Sleep** và **Deep Sleep**.

### 5. Tìm kiếm tiếng Việt trong sách, Mục lục thông minh & Kết nối

<p align="center">
  <img src="docs/screenshots/showcase/search-toc.jpg" width="680" alt="Tìm kiếm trong sách tiếng Việt và Mục lục">
</p>

- **Tìm kiếm nội dung trong sách (TXT & EPUB)**: Hỗ trợ tiếng Việt có dấu và không dấu, lưu từ khóa gần đây, nút **Dừng & xem kết quả** tức thì, tìm nhanh từ menu chọn chữ.
- **Mục lục cha–con & nhảy theo phần trăm (%)**: Hỗ trợ đầy đủ cả hướng dọc và xoay ngang.
- **Kết nối đa dạng**: **KOSync**, duyệt kho sách **OPDS**, truyền sách qua **Wi-Fi / Hotspot / USB**, điều khiển **nút lật trang Bluetooth** (kể cả **JX-11**) và **Góp ý & Báo lỗi** trực tuyến.

### 6. Đọc sách ngoại tuyến `dpVTTS` & Trợ lý AI giọng nói (bản Plus)

- **Đọc sách tiếng Việt & tiếng Anh ngoại tuyến**: Phát trực tiếp qua loa ngoài hoặc tai nghe Bluetooth không cần Internet, tùy chỉnh tốc độ, hẹn giờ tắt, chuyển câu, gạch chân liền mạch dưới từng dòng đang đọc và chế độ **Nghe bỏ túi** tắt màn hình siêu tiết kiệm pin.
- **Trợ lý AI đàm thoại giọng nói & hỏi trực tiếp trong sách**: Bản Plus hỗ trợ nhấn giữ phím AI để hỏi đáp bằng giọng nói và nghe AI đọc trả lời; cả Standard và Plus đều hỗ trợ hỏi AI từ đoạn văn đang chọn.
- **Tải trọn bộ giọng đọc Voices & Hướng dẫn cài AI**: Truy cập nhanh [Web Flash · Voices](https://dpreader.pages.dev/voices.html) hoặc quét mã QR ngay trên máy.

## Chọn phiên bản và giao diện

<p align="center">
  <img src="docs/screenshots/showcase/editions.jpg" width="760" alt="Ba giao diện trang chủ Full Home, Love Book và New Home">
</p>

- **Standard** gồm đầy đủ Tủ sách dạng bìa, tìm kiếm, sách yêu thích, lịch sử, trình đọc EPUB/TXT, trợ lý AI (nhập văn bản) và hỗ trợ đủ các kiểu trang chủ (**Đầy đủ**, **I Love Book**, **New Home**).
- **Plus** kế thừa toàn bộ tính năng của **Standard** và bổ sung **đọc sách ngoại tuyến tiếng Việt & tiếng Anh** qua loa ngoài / tai nghe Bluetooth cùng **hỏi đáp AI bằng giọng nói**.
- **Giao diện Trang chủ**: Cả **Standard** và **Plus** đều giữ đầy đủ **Đầy đủ**, **I Love Book** và **New Home**. Chạm **Đọc tiếp** để mở sách hoặc chạm vùng **Hôm nay** để xem thống kê. Chọn tại **Cài đặt → Cá nhân hóa → Giao diện**.

## Đọc sách và theo dõi tiến độ

Tùy chỉnh phông chữ, cỡ chữ, lề, giãn dòng và phím lật trang. Màn **Thống kê đọc sách** hiển thị số phút hôm nay, thời gian và số ngày đọc trong tháng, tổng thời gian và biểu đồ bảy ngày. Đặt số phút muốn đọc mỗi ngày trong **Mục tiêu đọc**.

<p align="center">
  <img src="docs/screenshots/interface/reading-statistics.png" width="190" alt="Thống kê đọc sách">
  <img src="docs/screenshots/interface/welcome.png" width="160" alt="Welcome và chọn ngôn ngữ">
</p>

## Cài đặt và cập nhật

1. Sao lưu cấu hình ra microSD. Nếu có thể cần quay về 1.5.1, giữ riêng bản sao lưu trước khi nâng cấp. Bản sao lưu có lựa chọn ngôn ngữ của 1.5.2 dùng định dạng V33.
2. Mở **Web Flash** bằng trình duyệt hỗ trợ Web Serial, kết nối máy bằng cáp USB-C có truyền dữ liệu và chọn **Standard** hoặc **Plus**. Nếu máy không hiện trong danh sách cổng, làm theo hướng dẫn vào BOOT trên trang.
3. Chọn **Cập nhật ứng dụng** nếu máy đang chạy dpReader 1.4.2 trở lên với bố cục NVS 256 KiB. Chọn **Nạp toàn phần** khi chuyển từ firmware khác, từ 1.4.1 trở xuống hoặc khi cần cứu máy. Nạp toàn phần xóa bộ nhớ trong và giữ nguyên thẻ microSD.
4. Kiểm tra phiên bản sau khi máy khởi động lại. Với máy đã dùng bố cục tương thích, có thể cập nhật qua Wi-Fi từ 1.4.3 hoặc dùng gói cập nhật microSD.

[Bộ USB Standard](releases/standard/dpReader-metalio47-1.9.1-vn-USB.zip) · [Bộ USB Plus](releases/plus/dpReader-metalio47-1.9.1-plus-vn-USB.zip) · [Hướng dẫn sao lưu](docs/BACKUP_AND_RESTORE.md)

## Chép sách và đổi ngôn ngữ

Chép EPUB hoặc TXT vào thư mục sách trên microSD hoặc mở **Tệp** để truyền qua Wi-Fi, hotspot hay USB. Có thể duyệt kho OPDS và cài đặt KOSync trong phần kết nối.

Màn Welcome cho chọn **Tiếng Việt** hoặc **English** khi cài mới. Đổi ngôn ngữ bất cứ lúc nào tại **Cài đặt → Cá nhân hóa → Ngôn ngữ**. Tên sách, tác giả và nội dung sách hiển thị theo dữ liệu gốc.

[Hướng dẫn cài đặt và sử dụng](docs/CAI_DAT.md) · [Giấy phép](LICENSE) · [Thông báo bên thứ ba](THIRD_PARTY_NOTICES.md)

## English overview

dpReader is EPUB and TXT reading firmware for the **Metalio E-Ink 4 Plus (4.7-inch, ESP32-S31)**. Version **1.9.0** fixes progressive text/underline fading and jagged glyph edges, darkens saved note underlines and reading-guide lines, switches `dpVTTS` active paragraph marking to a continuous underline on **Plus**, and adds major battery optimizations across Bluetooth audio, `dpVTTS`/Pocket Listen, AI Assistant Wi-Fi, and idle overlays. Choose **Standard** for core reading and text AI, or **Plus** for offline TTS and voice AI.

[Read the full English guide](README.en.md) · [Open Web Flash in English](https://dephia31.github.io/dpReader31/?lang=en)
