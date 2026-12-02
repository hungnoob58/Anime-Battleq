THƯ MỤC LƯU TRỮ ẢNH NHÂN VẬT MỚI (luu_tru_anh)
=================================================

Thư mục này dùng để thả ảnh của nhân vật mới trước khi yêu cầu AI tích hợp vào game.
Sau khi bỏ ảnh vào đây, chỉ cần nhắn: "thêm nhân vật mới từ luu_tru_anh".

1. QUY ƯỚC ĐẶT TÊN FILE (viết thường, không dấu, ngăn cách bằng dấu gạch dưới _)
--------------------------------------------------------------------------------
Thay <ten_nhan_vat> bằng mã định danh nhân vật (ví dụ: gojo, sasuke, goku...):

- <ten_nhan_vat>_idle.png      : Hoạt ảnh đứng yên (Idle)
- <ten_nhan_vat>_walk.png      : Đi bộ (Walk)
- <ten_nhan_vat>_run.png       : Chạy / lướt (Run)
- <ten_nhan_vat>_jump.png      : Nhảy (Jump)
- <ten_nhan_vat>_atk.png       : Đòn đánh thường (hoặc tách _a1.png, _a2.png, _a3.png)
- <ten_nhan_vat>_s1.png        : Kỹ năng 1 (Skill 1)
- <ten_nhan_vat>_s2.png        : Kỹ năng 2 (Skill 2)
- <ten_nhan_vat>_s3.png        : Kỹ năng 3 (Skill 3, nếu có)
- <ten_nhan_vat>_ult.png       : Chiêu cuối (Ultimate)
- <ten_nhan_vat>_tf.png        : Biến hình (Transform, nếu có)
- <ten_nhan_vat>_hurt.png      : Trạng thái trúng đòn (Hurt)
- <ten_nhan_vat>_death.png     : Trạng thái hạ gục (Death / KO)
- <ten_nhan_vat>_win.png       : Tư thế chiến thắng (Win, nếu có)
- <ten_nhan_vat>_portrait.png  : Ảnh chân dung (hoặc .jpg) hiển thị ở chọn tướng & tiểu sử
- <ten_nhan_vat>_atlas.png     : Dùng nếu bạn đã gộp sẵn tất cả frame vào 1 sprite sheet

* Nếu có thêm nền sân đấu mới kèm theo, có thể đặt: <ten_map>_bg.jpg (hoặc .png).

2. LƯU Ý CHUẨN BỊ ẢNH
---------------------
- Ưu tiên file PNG nền trong suốt (transparent).
- Nếu 1 file chứa nhiều khung hình (sprite sheet), hãy xếp các khung đều nhau theo lưới (hàng/cột).
- AI sẽ tự quét thư mục này, đọc kích thước ảnh để suy ra thông số khung hình (SPA), chuyển ảnh vào thư mục assets/chars/<ten_nhan_vat>/ (giữ lại README.txt và dọn gọn ảnh đã xử lý trong luu_tru_anh/), khai báo chỉ số/chiêu thức/VFX Canvas, cập nhật BIO, HROW, CHANGELOG và sw.js.
