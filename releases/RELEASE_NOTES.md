## dpReader 1.8.1 · Metalio 4.7 (ESP32-S31) · Full & Love Book

- **Chặn lật trùng 800ms khi qua chương (không thêm tác vụ ngầm)**: Ngăn hiện tượng lật nhầm thêm trang trong 800ms đầu sau khi chuyển chương mà không chạy thêm tác vụ nền.
- **Hỗ trợ KOSync file TXT & sửa nạp font EPUB**: Mở rộng đồng bộ tiến độ KOSync cho sách TXT và khắc phục lỗi nạp trước phông chữ EPUB.
- **Sao lưu V43 (dpMetal đậm & thư mục bookmark)**: Lưu và khôi phục trọn vẹn chế độ `dpMetal Dark` cùng thư mục bookmark trong bản sao lưu cấu hình V43.
- **Bảo mật OPDS, khóa nguồn màn hình TPS65185, BLE & thao tác phím**: Cô lập thông tin xác thực OPDS, bảo vệ thứ tự nguồn TPS65185, tăng ổn định kết nối lật trang BLE và hoàn thiện các phím tắt.
- **(EN) 800ms passive chapter-turn debounce (no background tasks)**: Prevents accidental double page turns during the first 800ms after a chapter transition without spawning extra background tasks.
- **(EN) TXT KOSync support & EPUB font preloading fix**: Adds KOSync progress sync for TXT books and resolves EPUB font preloading issues.
- **(EN) Backup V43 (`dpMetal Dark` & bookmark folder)**: Preserves `dpMetal Dark` settings and the bookmark folder in configuration backups (format V43).
- **(EN) OPDS auth isolation, TPS65185 rail guards, BLE stability & key shortcuts**: Isolates OPDS credentials, guards TPS65185 display power rails, improves Bluetooth page-turner stability, and refines key shortcuts.

Firmware source commit `3b6f5480da066953b183f813b5d43bb8e6308cce`.
