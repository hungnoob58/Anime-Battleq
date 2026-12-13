# RPG MODE — ghi chú triển khai (làm lại theo "Anime_Battle_RPG_Mode_Concept_v1.pdf")

Hai nguyên tắc cốt lõi của tài liệu thiết kế đã được giữ đúng:
1. **Bản đồ phiêu lưu Top-down fantasy** (đi 4 hướng, tile, NPC, rương, cổng vùng, minimap).
2. **Chiến đấu là một trận riêng dạng bàn cờ xếp đội hình** (không đánh trên bản đồ, không dùng engine đối kháng đi cảnh ngang).

(Bản 8.0/8.1 đầu tiên làm theo một spec khác nên dùng engine đối kháng — đã gỡ hoàn toàn khỏi `js/engine.js`.)

## Khảo sát (M0)
- Hub: `HM` + `act(k)` trong `js/engine.js`; màn hình là `.scr` bật/tắt bằng `show(id)`.
- Sprite nhân vật: `SP[id]` (atlas canvas + `spa`) — RPG chỉ ĐỌC khung đứng để vẽ nhân vật, không sửa.
- Save đối kháng và save RPG tách riêng. RPG dùng key `ab_rpg_save` (có `v`), sao lưu `ab_rpg_save_bak` nếu hỏng.
- Phần duy nhất của engine được chạm: nút "RPG MODE" ở Hub, vài dòng guard `if(!G)return` trong `step()/render()`.

## File
- `js/rpg/rpg-data.js` — TOÀN BỘ cấu hình: lớp nhân vật + bộ kỹ năng, quái, boss (mẫu đòn, giai đoạn), khu vực (seed, theme, quái xuất hiện), vật phẩm, gacha, cửa hàng, nhiệm vụ.
- `js/rpg/rpg-save.js` — save/migrate (đội hình, sở hữu, level/EXP, HP/MP, tiền, túi đồ, nhiệm vụ, vùng mở khóa, rương đã mở, vị trí, gacha, nhiệm vụ ngày).
- `js/rpg/rpg-art.js` — hình vẽ bằng code: ô bản đồ theo chủ đề, NPC, quái, vẽ nhân vật từ sprite có sẵn.
- `js/rpg/rpg-world.js` — bản đồ top-down: sinh bản đồ theo seed, di chuyển/va chạm, NPC, rương, quái lang thang, cổng, boss, minimap.
- `js/rpg/rpg-battle.js` — trận bàn cờ 9×5: xếp đội hình, lượt theo SPD, di chuyển + tầm đánh, kỹ năng/MP/năng lượng, đổi chỗ đồng đội, tự động chiến đấu, tăng tốc, boss cảnh báo ô đỏ.
- `js/rpg/rpg-mode.js` — tiến trình, giao diện (đội hình, nhân vật/túi đồ, nhiệm vụ, gacha, bản đồ thế giới), hội thoại NPC, phần thưởng, nối bản đồ ↔ trận đấu.
- `js/rpg/rpg-cheat.js` — bảng nhập mã (PC gõ `code`, điện thoại vẽ chữ W; mã `Shido` = đầy tiền).

## Đã làm (đã chạy thử bằng trình duyệt tự động)
- Vào RPG từ Hub → chọn nhân vật khởi đầu (1 trong 5 Link Click) → khám phá làng và rừng → nói chuyện NPC ("Chào mừng đến thế giới Anime! Cậu có muốn nhận nhiệm vụ không?") → nhận/trả nhiệm vụ → mua đồ → nghỉ lửa trại → mở rương.
- Chạm quái → trận bàn cờ → thưởng EXP/vàng/vật phẩm/nguyên liệu → quay lại bản đồ. Thua → về điểm xuất phát (50% HP/MP, mất 10% vàng). Bỏ chạy (không áp dụng cho boss).
- 6 lớp nhân vật (Cận chiến, Đỡ đòn, Sát thủ, Xạ thủ, Pháp sư, Hỗ trợ); tên kỹ năng lấy từ chiêu thật của từng nhân vật.
- 7 quái thường (Slime, Goblin, Sói Ma, Bộ Xương, Dơi Hang, Ma Pháp Sư Tập Sự, Golem Nhỏ) và 4 boss. Boss: thanh HP lớn, 3 giai đoạn, ô đỏ báo trước đòn nổ ở lượt SAU để né/đổi chỗ, triệu hồi đàn em.
- Level 1–60, trang bị 3 ô có độ hiếm, nâng cấp +5, gacha (vé, tỉ lệ minh bạch, bảo hiểm 60 lượt), nhiệm vụ chính/phụ/ngày, 4 khu vực mở khóa theo boss + cấp.
- Lưu/tải, tải lại trang tiếp tục đúng khu vực và vị trí. Chế độ đối kháng và Hub chạy như cũ (đã kiểm tra).

## Chưa làm hoặc làm tạm (nói rõ)
- Hình ảnh là **placeholder vẽ bằng code**: ô bản đồ, NPC, quái, giao diện. Nhân vật trên bản đồ dùng khung đứng của sprite ngang có sẵn (không có animation đi 4 hướng thật).
- Bản đồ sinh theo seed (có làng thủ công ở Rừng), chưa phải bản đồ vẽ tay; chưa có nhà vào trong, cầu/thang đặc biệt, điểm dịch chuyển nhanh ngoài cổng vùng.
- Mới kiểm tra đầy đủ vùng 1 (Rừng Linh Hồn) từ đầu tới boss. Vùng 2–4 khởi động và chơi được nhưng cân bằng chưa chỉnh; boss 2–4 mới khác nhau ở mẫu đòn/chỉ số.
- Nhiệm vụ chỉ có dạng hạ quái / nhặt vật phẩm / hạ boss (chưa có hộ tống, khám phá điểm). Nhiệm vụ tuần chưa có (có 1 nhiệm vụ ngày).
- Chưa có âm thanh riêng cho RPG; cảm ứng điện thoại mới thử trong trình duyệt máy tính.
- LINK/biến hình của đối kháng không dùng trong RPG.

## Mở rộng
- Quái/boss/khu vực/vật phẩm/nhiệm vụ: chỉ sửa `rpg-data.js`. Thêm kiểu vẽ quái mới: `RPGArt.mon`. Thêm mẫu đòn boss: `bossResolve` trong `rpg-battle.js` (`slam`, `line`, `col`, `cross`).
- Gacha: `RPG_DATA.gacha`. Bảng mã: bỏ thẻ script `rpg-cheat.js` trong `index.html` để tắt.
