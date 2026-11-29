# dpReader 1.7.6 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Chọn một thư mục JPG, JPEG hoặc PNG trên thẻ SD làm nguồn ảnh khóa. Máy ưu tiên đổi ảnh mỗi lần khóa, tìm tiếp khi gặp ảnh hỏng và bỏ lựa chọn khi thư mục bị xóa trong Quản lý tệp.
- Phục hồi độ đen của trang chữ đầu tiên sau trang EPUB có minh họa. Ảnh giải mã lỗi không kích hoạt xóa trắng ở trang sau.
- Tăng cỡ chữ nội dung chú thích và định nghĩa từ điển lên 40 px. Tăng tốc tra chỉ mục StarDict thường và gzip.
- Kiểm tra ba mẫu điện áp mới cách nhau 15 giây trước khi tắt máy do pin yếu. Bỏ lượt đọc IC sạc dành cho quyết định tắt máy khi pin còn tốt.
- (EN) Select an SD card folder of JPG, JPEG or PNG files for the lock screen. Each lock prefers a different image, skips damaged files and clears the selection if the folder is deleted in File Manager.
- (EN) Refresh the first text page after an EPUB illustration to restore text contrast. A failed image decode no longer triggers a white clear on the following page.
- (EN) Increase footnote and dictionary definition text to 40 px and speed up plain and gzip StarDict index lookups.
- (EN) Require three fresh low-voltage samples 15 seconds apart before shutting down. Skip the shutdown-specific charger check while the battery is healthy.

Firmware source commit `4c1345294e9ca3adb41b1d4ebb14c07f376bcbae`.
