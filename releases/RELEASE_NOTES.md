## dpReader 1.8.7 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Tinh chỉnh sắc độ và hiệu ứng lật trang chữ trong trình đọc; căn lại phần trăm pin, biểu tượng pin và đồng hồ. Đồng hồ và pin trên trang đọc được cập nhật cùng lần lật trang.
- Bố cục đọc mặc định gọn hơn với lề 12 px, giãn dòng −20%, giãn ký tự −1 px, giãn đoạn 10% và khoảng cách từ −3 px; giữ các tùy chọn đã lưu.
- Tăng vùng chạm thao tác AI, báo rõ khi hủy yêu cầu hoặc máy chủ phản hồi chậm và tăng thời gian chờ phản hồi. Tăng tương phản chữ ở trang Thống kê đọc sách.
- Refines reader text tones and page-turn effects, aligns battery and clock indicators, and updates the reading-page clock and battery together with page turns.
- Uses a more compact default reading layout: 12 px margins, −20% line spacing, −1 px character spacing, 10% paragraph spacing and −3 px word spacing; saved preferences are preserved.
- Enlarges AI action touch targets, clarifies cancellation and slow-server messages, and allows more response time. Increases text contrast on Reading Statistics.

Firmware source commit `cf9ce9af29ae41e928372e56ecb1bac6c0171f97`.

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
