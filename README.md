# dpReader — Chương mới cho máy đọc sách Metalio

**Tiếng Việt** · [English](README.en.md) · [English overview](#english-overview)

<p align="center">
  <a href="https://dpreader.pages.dev/"><img src="https://img.shields.io/badge/Web%20Flash-C%C3%A0i%20ngay%20tr%C3%AAn%20tr%C3%ACnh%20duy%E1%BB%87t-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Mở Web Flash để cài dpReader"></a>
  <a href="https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn"><img src="https://img.shields.io/badge/dpReader-2.0.7-222?style=for-the-badge&amp;logo=github" alt="dpReader 2.0.7"></a>
</p>

**Cài hoặc cập nhật dpReader ngay trên Chrome hoặc Edge.** Kết nối Metalio bằng cáp USB-C có truyền dữ liệu rồi mở Web Flash. Bạn có thể nạp trực tiếp từ trình duyệt.

| <a href="web/assets/home-full.webp"><img src="docs/screenshots/interface/readme/home-full.png" width="170" height="255" alt="Đầy đủ"></a> | <a href="web/assets/home-love-book.webp"><img src="docs/screenshots/interface/readme/home-love-book.png" width="170" height="255" alt="I Love Book"></a> | <a href="web/assets/home-new.webp"><img src="docs/screenshots/interface/readme/home-new.png" width="170" height="255" alt="New Home"></a> | <a href="docs/screenshots/interface/library.png"><img src="docs/screenshots/interface/readme/library.png" width="170" height="255" alt="Tủ sách"></a> |
| :---: | :---: | :---: | :---: |
| Đầy đủ | I Love Book | New Home | Tủ sách |

## dpReader 2.0.7

Firmware đọc EPUB và TXT dành cho **Metalio E-Ink 4 Plus 4,7 inch** (`metalio4.7`, ESP32-S31, flash 16 MB).

<p align="center">
  <img src="docs/screenshots/showcase/hero.jpg" width="460" alt="dpReader trên Metalio E-Ink 4 Plus">
</p>

[Web Flash](https://dpreader.pages.dev/) · [Tải firmware 2.0.7](https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn)

### Điểm mới trên 2.0.7

- **Cải thiện độ nét Cài đặt nhanh, giao diện Shadow & font sách**: Nâng cấp chữ trên bảng **Cài đặt nhanh** sắc nét và to hơn; làm dịu nét chữ đậm trên giao diện Trang chủ **Shadow**; khắc phục lỗi font sách bị mảnh nét (giữ đúng độ đậm chuẩn của các font đa nét như Merriweather).
- **Sửa hiển thị Chế độ tối & cảm ứng xoay ngang 270°**: Khắc phục lỗi thiếu nét phần dưới màn hình ở **Chế độ tối** và lỗi lệch vùng chạm **Cài đặt nhanh** khi xoay ngang 270°; sửa tự động cập nhật bìa sách gần đây và đồng hồ trên Trang chủ.
- **Tối ưu đọc sách, Giọng đọc AI & Readest Sync 1.0.8**: Dựng bìa sách tự động nhanh hơn, xử lý chuẩn ký tự đặc biệt; tăng tốc độ phản hồi **Giọng đọc AI (dpVTTS)** trên bản Plus; cập nhật **Readest Sync 1.0.8** hỗ trợ đồng bộ đầy đủ danh sách sách nhiều trang.
- **Ổn định Bluetooth, tiết kiệm pin & bảo vệ dữ liệu**: Cải thiện độ ổn định **nút bấm lật trang Bluetooth** và âm thanh Bluetooth (Plus); mở khóa mượt và tiết kiệm pin chờ hơn; tăng cường an toàn lưu cài đặt, sao lưu, **Truyền sách Wi-Fi**, **dpStore** và cập nhật **OTA**; bấm **Quay lại** có thể đóng nhanh hộp thoại đang kết nối mạng.

### Điểm mới trên 2.0.6

- **Tối ưu hóa giao diện hệ thống**: Làm mượt và đen sâu nét chữ trên toàn bộ giao diện Cài đặt, Tập tin, Tủ sách và các trang con (16 mức xám sắc nét); đồng bộ lại cỡ chữ tiêu đề `"Cài đặt"` và tinh chỉnh nhẹ cỡ chữ các dòng tiêu đề cho cân đối, dễ nhìn hơn.
- **Phản hồi nhanh hơn trong menu đọc sách**: Tăng tốc độ đáp ứng khi chạm các mục cài đặt và công cụ ngay trong lúc đọc sách.
- **Kiểu màn hình khóa mới `Nguyên bản tràn viền`**: Hiển thị trọn vẹn ảnh bìa sách đang đọc ở 16 mức xám nguyên bản (không chữ, không khung phủ) trong mục *Bìa sách đang đọc*, rút ngắn thời gian vào màn hình khóa và tự động dựng bìa thay thế cho sách TXT/EPUB không có bìa.

### Điểm mới trên 2.0.5

- **Nét chữ mặc định mới `dpMetal spBold` & `dpMetal DarkS`**: Đặt **`dpMetal spBold`** làm mặc định ban đầu (nét đậm sắc, chuyển trang êm mắt và lật nhanh); thay `dpMetal Dark` bằng **`dpMetal DarkS`** giúp chữ đen sâu sắc nét, nền sạch dịu mắt và sửa lỗi chọn `dpMetal White` bị quay về mặc định khi khởi động lại.
- **Nâng cấp hiệu ứng lật trang `Sóng Nhanh` và `Sóng Trắng Vỗ Bờ`**: Làm mịn làn sóng chuyển trang tự nhiên hơn và cân chỉnh độ sắc nét viền chữ khi lật trang.
- **Sửa lỗi làm mới 8 trang & chữ in đậm trên `Shadow`**: Tuân thủ đúng chu kỳ làm mới toàn trang đã chọn (20, 30 hoặc Tắt) khi bật đèn nền cao; sửa lỗi nhòe chữ in đậm trên **Shadow**, ổn định Tủ sách và mở rộng bộ đệm **Kho ứng dụng (`dpStore`)**.

### Điểm mới trên 2.0.4

- **Tối ưu tốc độ chuyển trang & tải ảnh bìa trên Tủ sách**: Tăng tốc rõ rệt thao tác lật trang và tải ảnh bìa trong **Tủ sách** nhờ tận dụng cache ảnh bìa 96 bìa trên RAM, luồng làm mới nhanh vi sai (giữ cố định thanh điều hướng đáy), hoãn ghi bộ đệm khi lật nhiều trang liên tiếp và nạp lại đầy đủ ảnh bìa khi từ sách quay về Tủ sách — vẫn giữ nguyên độ sắc nét ảnh bìa và không chạy ngầm gây hao pin.
- **Công suất đèn nền 3 mức**: Hỗ trợ tùy chọn **Công suất đèn** (nổi bật trong *Cài đặt → Hiển thị → Đèn nền & Rung*) với 3 mức **Mức 0 (Mặc định)**, **Mức 1 (Sáng hơn)** và **Mức 2 (Sáng mạnh)** giúp tăng độ sáng tối đa khi đọc ban ngày mà vẫn giữ ánh sáng dịu mắt ở mức thấp ban đêm.

### Điểm mới trên 2.0.3

- **Tăng mức sáng đèn nền với 3 mức Công suất đèn**: Thêm tùy chọn **Công suất đèn** (nổi bật nền đen chữ trắng trong *Cài đặt → Hiển thị → Đèn nền & Rung*) với 3 mức **Mức 0 (Mặc định)**, **Mức 1 (Sáng hơn)** và **Mức 2 (Sáng mạnh)** giúp đọc ban ngày rõ nét hơn, vẫn giữ nguyên đường cong gamma dịu mắt ở mức sáng thấp.
- **Tối ưu tốc độ quay về Trang chủ & tinh gọn Cài đặt**: Cache nền giao diện **Shadow**, tối ưu dựng bóng đổ/ảnh bìa, bỏ đọc tệp thừa và tăng tốc CPU + chuẩn bị nguồn màn hình sớm khi chuyển từ *Cài đặt / Tập tin / Tủ sách* về **Trang chủ** giúp thao tác mượt mà hơn hẳn. Làm nổi bật mục **Giao diện**, chuyển sang trang danh sách kèm chú thích ngắn, lồng chọn phong cách **Shadow** (*Khung cửa sổ / Nắng chiều*) vào ngay trong mục Shadow và tinh gọn trang **Đèn nền & Rung**.

### Điểm mới trên 2.0.2

- **Khắc phục sạc chậm ~1W & ổn định dòng sạc**: Sửa thứ tự ghi cặp thanh ghi dòng sạc để đạt mức sạc chuẩn ổn định, tự khôi phục giới hạn dòng sạc khi cắm cáp nếu bị trôi và bổ sung thông tin bộ sạc vào tệp nhật ký lỗi.
- **Nâng cấp giao diện `Shadow` (`Khung cửa sổ` & `Nắng chiều`)**: Hiển thị thêm dòng **`Đã đọc X cuốn sách`** (tính cho sách đã đọc `≥ 99%`) trên cả hai phong cách `Shadow`; cân đối lại khoảng trống và đẩy cụm **Đọc gần đây** xuống gọn gàng ở **Khung cửa sổ**; bổ sung khối trích dẫn in đậm nghiêng mặc định theo **Chữ ký thanh trạng thái** và tăng đậm bóng đổ bìa sách ở **Nắng chiều**.
- **Công tắc bật/tắt chữ ký thanh trạng thái**: Thêm tùy chọn **Hiện chữ ký thanh trạng thái** trong *Cài đặt → Cá nhân hóa*, đồng bộ ẩn/hiện chữ ký trên thanh trạng thái, khối trích dẫn ở **Shadow — Nắng chiều** và **Nhật Ký**.

### Điểm mới trên 2.0.1

- **Hai giao diện Trang chủ mới (`Shadow` & `Nhật Ký`) và bộ mặc định mới**: Bổ sung giao diện **Shadow** (gồm 2 phong cách **Khung cửa sổ** và **Nắng chiều** tùy chọn trong *Cá nhân hóa*) và giao diện **Nhật Ký** (tiện ích nhanh, tủ sách và kệ sách đọc gần đây). Cài mới hoặc khôi phục cài đặt gốc trên bản Đầy đủ/Plus sẽ dùng mặc định **Shadow — Khung cửa sổ**, Tủ sách **Ảnh Bìa Lớn** và Màn hình khóa **Ghép bìa — Đặt Lệch** (người dùng vẫn tự do đổi lại trong Cài đặt).
- **Màn hình khóa mới `Ghép bìa — Đặt Lệch` & tăng tốc tải ảnh bìa**: Thêm kiểu màn hình khóa **Đặt Lệch** (ghép bìa lộn xộn hỗ trợ ngẫu nhiên ảnh bìa, đặt cuốn đang đọc nổi bật phía trên, dải đen đáy hiển thị tên người dùng, `%` pin lúc khóa, số sách, tên sách, thanh tiến độ và tùy chọn ẩn/hiện chữ ký). Tăng tốc đáng kể tốc độ tải ảnh bìa ở Tủ sách lẫn màn hình khóa mà không làm hao thêm pin, đồng thời khắc phục lỗi vỡ hạt/đảo màu ảnh bìa.
- **Thiết kế mới trang Tập tin & nâng cỡ chữ toàn hệ thống**: Làm mới trang **Tập tin** cho mọi giao diện — chạm trực tiếp ô thẻ nhớ để duyệt tập tin, thêm 4 lối tắt nhanh (**Sách**, **Ảnh**, **Font**, **Lockscreen**), nút **Tiện Ích** và khu truyền tệp rõ ràng; đổi nút Tập tin trên thanh dock mặc định thành **Kho tiện ích**; nâng cỡ chữ dễ đọc trên trang Tập tin, Cài đặt và các giao diện Trang chủ.
- **Tối ưu hiển thị chữ đọc sách & tiết kiệm pin khi bật đèn nền**: Khôi phục nét chữ **dpMetal White** ở vị trí đầu danh sách (mặc định vẫn là **dpMetal Bold**); tự cân bằng cỡ chữ hiển thị giữa các phông chữ khác nhau để giãn dòng hài hòa hơn; cải thiện căn đều hai bên giảm khoảng trống thưa giữa các từ; bật **Ngủ nhẹ tự động** khi đọc có đèn nền (không nhấp nháy đèn) giúp kéo dài thời lượng pin ban đêm.

### 1. Khung viền trang sách nghệ thuật (8 kiểu) & Tùy chỉnh lề tới khung

<p align="center">
  <img src="docs/screenshots/showcase/page-borders.jpg" width="680" alt="Khung viền trang sách 8 kiểu (mặc định Vân mây Như Ý) và chỉnh lề tới khung">
</p>

- **8 mẫu khung viền đen đậm sắc nét**: Chọn trực tiếp trong **Công cụ đọc sách → Phông chữ → Tùy chỉnh → Khung viền trang**, gồm **Không viền**, **Cổ điển**, **Hoa lá**, **Hoài cổ**, **Hiện đại**, **Bo góc mềm**, **Vân mây Như Ý** (mặc định) và **Art Deco** — hiển thị sắc nét mà vẫn giữ nguyên tốc độ lật trang nhanh.
- **Chỉnh riêng lề tới khung & bảo vệ viền khi xem ảnh**: Tùy chỉnh độc lập **Lề trái / phải** và **Lề trên / dưới** (`10–58 px`) giữa nội dung sách và khung viền; tự động giữ nguyên khung viền khi trang sách có ảnh minh họa hoặc khi xoay ngang màn hình.

### 2. Màn hình khóa mới: Ghép bìa Tủ sách (5 kiểu, gồm Bàn Sách & Vòng Tròn) & Bìa sách đang đọc (B1/B3)

<p align="center">
  <img src="docs/screenshots/showcase/lock-collage.jpg" width="680" alt="Màn hình khóa Ghép bìa Tủ sách — Mẫu C3 & C4">
</p>

- **Ghép bìa Tủ sách**: Dựng ảnh nhanh hơn, hỗ trợ **5 phong cách** (**C1**, **C3**, **C4**, **Bàn Sách** và **Vòng Tròn**). Chọn tới **48 cuốn sách**, 3 mật độ bìa, sắp xếp theo **Gần đây / Xáo mỗi lần khóa / Ngẫu nhiên cố định**, kèm nút **Xáo lại** chớp phản hồi và đếm `#N`.

<p align="center">
  <img src="docs/screenshots/showcase/lock-currentbook.jpg" width="680" alt="Màn hình khóa Bìa sách đang đọc — Mẫu B1 & B3">
</p>

- **Bìa sách đang đọc**: Hiển thị bìa cuốn sách đang đọc, tên chương, thanh tiến độ `%` và chữ ký cá nhân theo 2 kiểu: **B1** (thẻ nổi bo góc) và **B3** (dải thông tin tối bán trong suốt + dải chữ ký đen đặc sát đáy).

### 3. Chữ siêu nét như in giấy: `dpMetal Core`, `dpMetal Bold`, `dpMetal Dark` & `dpMetal Dark 2`

<p align="center">
  <img src="docs/screenshots/showcase/dpmetal-macro.jpg" width="680" alt="Cận cảnh độ nét chữ dpMetal trên màn hình E-Ink">
</p>

- **Chữ đen sâu, hết bạc màu cuối lượt quét**: Tinh chỉnh các dạng sóng `GC48`, `GC36`, `GL37` và `22 pha` kết hợp tăng tốc **Core 1 RISC-V PIE SIMD**, giữ lực kéo đen sâu ngay cả với nét chữ mảnh.
- **Chế độ `dpMetal Dark` & `dpMetal Dark 2`**: Giữ nguyên nét thanh thoát của `dpMetal Core` với lật trang nhanh 22 pha (`dpMetal Dark` kéo đen sâu; `dpMetal Dark 2` nét đều sắc nét, hạn chế bệt mực), kèm tùy chọn bật/tắt tự động tăng độ đậm khi bật đèn nền sáng cao.
- **`dpMetal Bold` & chữ nhãn giao diện sắc mịn**: Nét chữ đen đậm đồng đều ở mọi cỡ chữ, không nháy đen cuối lượt lật trang; toàn bộ menu đọc sách, Mục lục, popup chọn và Quick Setting dùng raster `dpMetal Bold`.
- **Mặc định tối ưu**: Giữ **`dpMetal Core`** làm mặc định, tự động bật **Chữ cái đầu đoạn lớn (`Lớn · Nhô lên`)** và tắt mặc định **Phông chữ nhúng trong sách**.

### 4. Sóng nước 2 lựa chọn (22 pha & 37 pha), tối ưu SRAM & vuốt mép trái quay lại

<p align="center">
  <img src="docs/screenshots/showcase/menus.jpg" width="680" alt="Menu đọc sách phản hồi nhanh và chọn hiệu ứng lật trang">
</p>

- **2 lựa chọn hiệu ứng Sóng nước**: Chọn **Sóng nước nhanh (22 pha)** để ưu tiên tốc độ, hoặc **Sóng nước mượt (37 pha)** để chuyển trang êm dịu mà chữ vẫn đen sâu.
- **Tối ưu SRAM nội bộ & an toàn nguồn**: Đặt dữ liệu ngắt I2C, cảm ứng, bộ mở rộng I/O và gia tốc kế vào SRAM nội bộ (`CONFIG_I2C_ISR_IRAM_SAFE=y`); tự động lưu tiến độ, đồng bộ thẻ SD và tắt nguồn an toàn khi pin cạn; tắt sạch I/O, rung và xung màn hình khi ngủ sâu.
- **Menu đọc sách tải nhanh & vuốt mép trái quay lại**: Đóng/mở đồng thời thanh công cụ trên & dưới trong một lượt quét duy nhất; **vuốt phải từ mép trái** để quay lại trong toàn bộ menu đọc sách (dọc & ngang) và Mục lục.

### 5. Quick Setting & Đèn nền sáng dần êm mắt

<p align="center">
  <img src="docs/screenshots/showcase/quick-settings.jpg" width="460" alt="Quick Setting 10 nút và 3 chế độ đèn nền tùy biến">
</p>

- Kéo từ cạnh trên để mở **Quick Setting** với **10 nút bật/tắt nhanh**, **3 cấu hình đèn nền** (đổi tên được bằng tiếng Việt UTF-8) và **2 thanh trượt độ sáng / nhiệt màu**.
- Đèn nền **sáng dần mềm mại (soft-start)** đồng nhất khi thức từ cả **Light Sleep** và **Deep Sleep**.

### 6. Tìm kiếm tiếng Việt trong sách, Mục lục thông minh & Kết nối

<p align="center">
  <img src="docs/screenshots/showcase/search-toc.jpg" width="680" alt="Tìm kiếm trong sách tiếng Việt và Mục lục">
</p>

- **Tìm kiếm nội dung trong sách (TXT & EPUB)**: Hỗ trợ tiếng Việt có dấu và không dấu, lưu từ khóa gần đây, nút **Dừng & xem kết quả** tức thì, tìm nhanh từ menu chọn chữ.
- **Mục lục cha–con & nhảy theo phần trăm (%)**: Hỗ trợ đầy đủ cả hướng dọc và xoay ngang.
- **Kết nối đa dạng**: **KOSync**, duyệt kho sách **OPDS**, truyền sách qua **Wi-Fi / Hotspot / USB**, điều khiển **nút lật trang Bluetooth** (kể cả **JX-11**) và **Góp ý & Báo lỗi** trực tuyến.

### 7. Đọc sách ngoại tuyến `dpVTTS` & Tai nghe Bluetooth (bản Plus)

<p align="center">
  <img src="docs/screenshots/showcase/dpvtts-audio.jpg" width="680" alt="Đọc sách nói ngoại tuyến dpVTTS với gạch chân đoạn đang đọc, thanh điều khiển nổi và cài đặt tai nghe Bluetooth">
</p>

- **Đọc sách tiếng Việt & tiếng Anh ngoại tuyến**: Phát trực tiếp qua loa ngoài hoặc tai nghe Bluetooth không cần Internet, hỗ trợ các mức tốc độ **`0.9x`–`1.75x`**, hẹn giờ tắt, chuyển câu, gạch chân liền mạch dưới từng dòng của đoạn đang đọc và chế độ **Nghe bỏ túi** tắt màn hình siêu tiết kiệm pin.
- **Tối ưu pin Bluetooth & tải giọng đọc nhanh qua QR**: Tự động giải phóng kết nối chờ Bluetooth khi hủy quét/rảnh hoặc dừng nghe; trang **Âm thanh & Tai nghe BT** tích hợp sẵn mã QR tải bộ giọng đọc Voices tại [Web Flash · Voices](https://dpreader.pages.dev/voices.html).

### 8. Trợ lý AI tra cứu trong sách & Đàm thoại giọng nói

<p align="center">
  <img src="docs/screenshots/showcase/ai-assistant.jpg" width="680" alt="Trợ lý AI giải thích đoạn văn trong sách và đàm thoại giọng nói Push-to-Talk trên bản Plus">
</p>

- **Tra cứu trực tiếp đoạn văn đang chọn**: Hỗ trợ **Giải thích**, **Dịch Việt**, **Học từ**, **Tóm tắt** và lưu nhanh thành **Ghi chú** / **Sổ từ** trong sách; bổ sung **Nhắc lại mạch truyện** (**Tóm tắt đến đây**, **Nhắc nhân vật**) không làm lộ tình tiết phần sau.
- **Đàm thoại giọng nói Push-to-Talk (bản Plus) & tiết kiệm pin Wi-Fi**: Nhấn giữ phím AI để đặt câu hỏi bằng giọng nói và nghe AI đọc trả lời; Wi-Fi chỉ bật trong phiên hỏi đáp và tự ngắt ngay lập tức khi thoát hoặc khóa màn hình.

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

[Bộ USB Standard](releases/standard/dpReader-metalio47-1.9.9-vn-USB.zip) · [Bộ USB Plus](releases/plus/dpReader-metalio47-1.9.9-plus-vn-USB.zip) · [Hướng dẫn sao lưu](docs/BACKUP_AND_RESTORE.md)

## Chép sách và đổi ngôn ngữ

Chép EPUB hoặc TXT vào thư mục sách trên microSD hoặc mở **Tệp** để truyền qua Wi-Fi, hotspot hay USB. Có thể duyệt kho OPDS và cài đặt KOSync trong phần kết nối.

Màn Welcome cho chọn **Tiếng Việt** hoặc **English** khi cài mới. Đổi ngôn ngữ bất cứ lúc nào tại **Cài đặt → Cá nhân hóa → Ngôn ngữ**. Tên sách, tác giả và nội dung sách hiển thị theo dữ liệu gốc.

[Hướng dẫn cài đặt và sử dụng](docs/CAI_DAT.md) · [Giấy phép](LICENSE) · [Thông báo bên thứ ba](THIRD_PARTY_NOTICES.md)

## English overview

dpReader is EPUB and TXT reading firmware for the **Metalio E-Ink 4 Plus (4.7-inch, ESP32-S31)**. Version **1.9.2** adds 8 crisp artistic page borders (default **Ruyi Cloud**) with adjustable inner margins, consistent `dpMetal Bold` weight across all frontlight levels, aligned status bar book titles, `0.9x` `dpVTTS` reading speed, and idle Bluetooth audio power savings alongside in-book & voice AI Assistant support. Choose **Standard** for core reading and text AI, or **Plus** for offline TTS and voice AI.

[Read the full English guide](README.en.md) · [Open Web Flash in English](https://dpreader.pages.dev/?lang=en)
