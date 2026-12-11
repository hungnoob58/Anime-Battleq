# RPG MODE 8.0 — ghi chú triển khai (vertical slice M1 + M2, một phần M3/M4)

## M0 — Khảo sát engine (kết quả)
- Hub: `HM` (danh sách nút) + `act(k)` trong `js/engine.js`; màn hình là các phần tử `.scr` bật/tắt bằng `show(id)`.
- Trận đấu: `startM()` → `newR()` tạo `G.f` (tối đa 4 người cùng vật triệu hồi (summon, cờ `sum`)), AI bằng cờ `ai`, chiêu bằng `c.mv`, hết ván ở nhánh `ko` trong `step()`.
- Chọn chế độ/đội: `sel = {mode, tm, step, p, stage}` (1v1/1v2/2v1/2v2). Đã tái dùng, không tạo engine chiến đấu thứ hai.
- Sprite: `SP[id] = {a: atlas, p: chân dung, spa: bảng khung}`. Quái đăng ký `SP['rpg_<id>']` với atlas vẽ bằng canvas.
- Lưu trữ: đối kháng dùng key riêng; RPG dùng key `ab_rpg_save` (có `v`), sao lưu `ab_rpg_save_bak` khi save hỏng.

## Cấu trúc file mới
- `js/rpg/rpg-data.js`: toàn bộ cân bằng (đường cong EXP, quái, boss, khu vực, vật phẩm, nhiệm vụ). Chỉ dữ liệu.
- `js/rpg/rpg-save.js`: `RPG_SAVE.load/save/migrate`.
- `js/rpg/rpg-mode.js`: màn hình RPG, trạng thái, chiến đấu theo đợt, tiến trình, hook vào engine.
- Hook trong `js/engine.js` (nhỏ, chỉ chạy khi `G.mode==='rpg'`): nút RPG MODE ở Hub, `rpgKo` (hết ván), `rpgTick` (mỗi khung), `rpgTele` (vẽ vùng cảnh báo đòn), crit (`c.crit`), ẩn thanh skill của quái.

## Đã làm (đã chạy thử bằng trình duyệt tự động)
- Vào RPG từ Hub, đội hình tối đa 3 (1 điều khiển, 1 đồng đội AI ngoài sân, người thứ 3 xuất hiện như đồng đội phụ khi trận bắt đầu), bản đồ 4 khu vực (khóa/mở theo boss trước + cấp), vào Rừng Linh Hồn.
- Chiến đấu: 5 đợt quái + phòng Boss, HP giữ qua các đợt, thuốc hồi giữa đợt, cảnh báo đòn nặng (vùng đỏ), Boss 3 pha (PHASE 2 ở 66%, PHASE 3 ở 33%).
- Tiến trình: EXP chia cho cả đội, level 1–60, chỉ số HP/ATK/DEF/SPD/CRIT, 3 ô trang bị, nâng cấp +5 bằng Đá, bán đồ, nguyên liệu, rơi đồ, vàng, 6 nhiệm vụ, thưởng lần đầu hạ boss.
- Lưu/tải: autosave sau mỗi đợt/nhận thưởng/đổi trang bị; save cũ thiếu trường được migrate; save hỏng được sao lưu rồi tạo mới (không crash).

## Quy ước chưa hoàn chỉnh (nói rõ để khỏi nhầm)
- Quái và Boss dùng **hình minh họa tạm vẽ bằng code** (6 kiểu quái + Thủ Lĩnh). Cần asset thật theo phụ lục tài liệu.
- Không có thế giới tự do/di chuyển bản đồ/NPC/cửa hàng: mỗi khu vực là chuỗi đợt chiến đấu trên sân hiện có (dùng map đối kháng làm nền tạm).
- Boss Kỵ Sĩ / Nữ Hoàng / Ma Vương mới dùng khung boss chung (cùng bộ chiêu Thủ Lĩnh, khác chỉ số/hình); cơ chế riêng thuộc M5.
- Biến hình (Tohka) và LINK Kirito×Asuna bị tắt trong RPG vì dạng biến hình không scale theo level.
- Không có MP (chiến đấu hiện tại dùng cooldown/nộ). Thuốc chỉ dùng giữa các đợt, chưa dùng trong trận.
- Lưu ý: các khu vực 2–4 chưa được chơi thử đầy đủ về cân bằng (chỉ kiểm tra chúng khởi động được).

## Cách mở rộng
- Thêm quái: thêm vào `RPG_DATA.enemies` (chọn `kind` vẽ, `ai` bộ chiêu trong `MOVES` ở `rpg-mode.js`).
- Thêm vật phẩm/nhiệm vụ/khu vực: chỉ sửa `rpg-data.js`.
- Đổi cân bằng: `RPG_DATA.stat` và `expNeed`.

## 8.1 — Gacha, nhân vật khởi đầu, bảng mã
- Lần đầu vào RPG: chọn 1 trong 5 nhân vật Link Click (`RPG_DATA.gacha.starters`), tặng 3 vé. Save cũ chưa có `own` được migrate từ `party`.
- Gacha: `RPG_DATA.gacha` (giá vé, giảm giá x10/x100, tỉ lệ N/R/SSR, pool từng bậc, bảo hiểm 60 lượt, quà nhân vật trùng). Trạng thái `R.own`, `R.gc`, vé là `R.st.ticket`. Hạ boss lần đầu tặng thêm vé.
- Chỉ nhân vật đã sở hữu mới chọn được trong Đội hình.
- Bảng mã (`js/rpg/rpg-cheat.js`): PC gõ `code`, điện thoại (hoặc chuột kéo) vẽ chữ W; chỉ mở ở màn menu, không mở khi đang đánh. Mã `Shido` đặt vàng RPG ở mức tối đa (`goldCap`). Tắt tính năng này bằng cách bỏ thẻ script trong `index.html`.
