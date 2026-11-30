## dpReader 1.7.7 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- Rút ngắn thời gian thức dậy từ Deep Sleep bằng cách bỏ lượt quét NVS và ghi `session` lên thẻ SD dư thừa, đồng thời chờ cảm ứng ổn định trong lúc khởi tạo bo. Thông báo “Đang thức…” dùng quét nhanh DU20. Bản Full dùng danh sách sách đã lưu để mở Trang chủ và cập nhật danh sách khi Trang chủ rảnh. Bộ cài toàn phần qua USB còn cập nhật bootloader để giảm kiểm tra khi thức dậy.
- Giảm công việc khi đọc và chờ. S31 hạ xung khi rảnh xuống 40 MHz, dùng Flash Deep Power-Down trong Light Sleep, bật chế độ tự giám sát của FT6336U và dùng `WIFI_PS_MAX_MODEM` khi Wi-Fi STA rảnh. Trình đọc lưu tiến độ định kỳ sau 12 lượt lật và giãn thời gian thử lại khi gặp lỗi thẻ SD. Máy cài mới bật mặc định Deep Sleep và tự tắt nguồn.
- Trong gói thử cục bộ, `FLASH_FULL_IMAGE` tự chọn cổng USB khi chỉ kết nối một thiết bị.
- (EN) Shorten Deep Sleep wake by skipping redundant NVS scans and SD session writes and overlapping touch settling with board initialization. The wake notice uses fast DU20. Full opens Home from a saved book list and refreshes it when Home is idle. A full USB installation also updates the bootloader to reduce wake checks.
- (EN) Reduce work while reading and idle with 40 MHz idle DFS, flash Deep Power-Down in Light Sleep, FT6336U auto-monitor and `WIFI_PS_MAX_MODEM` when STA is idle. Save reading progress every 12 page turns and back off after SD errors. Deep Sleep and automatic power-off default to on for new installations.
- (EN) In local test bundles, `FLASH_FULL_IMAGE` selects the USB port automatically when a single device is connected.

Firmware source commit `c644e854bf0eabd716845a643bc58645103f67ce`.
