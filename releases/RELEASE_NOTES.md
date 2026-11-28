# dpReader 1.7.5 · Metalio 4.7 ESP32-S31

Full và Love Book · Full and Love Book

- **Sửa lỗi wake phím & mở khóa 1 lần**: Khắc phục lỗi sau khi bật **Nhấn đúp mở khóa** rồi tắt đi không thể mở lại bằng 1 lần nhấn (giữ cú bấm đơn nhanh nhả trong 30 ms khi thoát Light Sleep, cho phép EXT1 Deep Sleep mở khóa 1 lần kể cả khi tắt nút âm lượng, và chạm gạt trực tiếp tùy chọn trong Cài đặt).
- **Ổn định Pin / Nguồn / Sleep**: Dãn chu kỳ thử gắn lại thẻ SD khi đã mở khóa để tránh quét thẻ liên tục lúc rút thẻ, giữ checkpoint Deep Sleep ở `/flash/` khi tháo thẻ lúc không đọc sách trên thẻ, khôi phục đèn nền và rung nếu Deep Sleep hoặc tắt nguồn bị từ chối, tạm dừng timer LEDC ở mức sáng `0%`, và chống lặp sai cảnh báo pin yếu.
- **Ổn định Lật trang & Raster chữ**: Kiểm tra trạng thái nguồn TPS65185 trước khi quét & dùng `epd_clear_checked()` khi phục hồi, dừng LCD/DMA an toàn khi timeout, tự reset zoom ảnh khi sang chương mới, chặn phím BLE khi đang mở panel/hộp thoại xác nhận, gom cụm dấu tiếng Việt NFD trong EPUB khi ngắt dòng, kẹp biên dưới khi căn giữa dọc, và sửa lỗi fallback chữ dọc `.notdef` / cache rỗng khi thiếu PSRAM tạm thời.

**English**

- **Fix wake key & single-press unlock bug**: Resolve single-press unlock failing after toggling **Double-press unlock** back off (preserve crisp <30 ms clicks on Light Sleep wake, allow released power-key EXT1 Deep Sleep wake when volume buttons are disabled, and toggle directly in Settings).
- **Power, Battery & Sleep stability**: Add unlocked SD recovery retry backoff, fall back Deep Sleep resume checkpoint to internal flash when SD is removed while not reading `/sdcard/`, restore frontlight/haptics on rejected Deep Sleep or shutdown, pause `LEDC_TIMER_0` at 0% duty, and debounce critical low-battery cutoff without busy-spinning.
- **Page Turn & Text Rendering fixes**: Verify TPS65185 rail readiness before EPD scans/recovery and use `epd_clear_checked()`, abort timed-out LCD frames safely without `*FromISR()` calls from task context, reset image zoom across chapters, guard BLE remote actions behind open reader panels/confirmations, fold EPUB NFD Vietnamese diacritic clusters cleanly in `take_line()`, clamp bottom margin on vertical centering, and fix vertical CJK fallback & transient font OOM caching.

Firmware source commit: `b330e5fc4d73805abf7e6ea0d2893003b9b1ad5d`
