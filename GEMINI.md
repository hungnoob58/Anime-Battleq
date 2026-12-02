# LINK·CLICK (Anime Battle) — ghi chú cho AI sửa code

## File
- `index.html` (~31MB, bản 5.2) + `sw.js` (offline PWA, tự cập nhật). Game đối kháng pixel-art, 1 file duy nhất.
- Code thật chỉ ~230KB; phần còn lại là base64 (sprite, nền, font PS2P, video intro). TUYỆT ĐỐI không đọc/in cả file.
- Muốn đọc: lọc base64 trước, ví dụ `re.sub(r'[A-Za-z0-9+/=]{2000,}','<B64>',text)` rồi làm việc trên bản lọc; sửa file gốc bằng thay chuỗi chính xác (assert đếm đúng 1 lần).
- Một thẻ `<script>` duy nhất, `'use strict'`, biến/hàm nằm ở top-level (không module).

## Thứ tự trong file
CSS → HTML các màn `.scr` (title=hub, hp, sel, lgs, cd, set, pause, end) → script theo khối:
utils (`$`, `cl`, `lp`, `W/H=480x270`, `GY=232`, `WW=640`) → audio `sfx` → `MV` (đăng ký franchise) → INPUT → COMBAT ENGINE → RENDER → FLOW/UI → NHẠC → HUB → PWA/logo/intro → TIER LIST/META/SIM → khối v5.x (IIFE cuối file).

## Biến/hàm chính
- Dữ liệu: `MV.reg({name,chars,stages})`, `MV.chars()`, `MV.stages()`; helper `M()`, `gv()`, `EM()` tạo chiêu; `CHX` (dạng biến hình, vd `tohka_x`); `DAL_CH`, `JK_CH`; `SPD`/`SP` (sprite), `SPA` (khung hoạt ảnh).
- Nhân vật: `{id,n,role,col,hp,spd,jmp,mv:{a1,a2,a3,s1,s2,s3,ult,tf}}`. Chiêu: `su` (khởi), `ac` (active), `rc` (hồi), `d` (dmg), `bx` hitbox, `pr` đạn, `pn/pg` số đạn/giãn cách, `rehit`, `fin`, `mvx`, `inv`, `cd`, `en`, `ev` (sự kiện đặc biệt), `rnd` (ngẫu nhiên nhiều dạng).
- Trận: `G` (trạng thái), `mkF`, `go`, `dmg`, `shoot`, `up`, `step`, `aiIn`, `dalEv/dalTick` (sự kiện chiêu), `render`, `drawS`, `sprF`, `drawStage`, `startM`, `newR`, `endM`, `show(id)`.
- Input: `K` (phím), `T` (nút cảm ứng), `rd(i)`.
- Hub/menu: `hubInit`, `HM`, `HT`, `IC`, `panel(k)`, `act(k)`, `musicFor`.
- Phiên bản: `GAME_VER` (footer hub), `GVER` (logo), cùng chuỗi trong `<title>`, manifest, màn Settings.
- Khối v5.x cuối file: `CHANGELOG`, `BIO`, `cdOpen(id)`, `lgOpen()`, `PV` + `FX` (xem chiêu mô phỏng), `RE`/`reInit`/`reTick` (xem chiêu bằng engine thật), debug `window.__v51`.
- localStorage: `lkS` (cài đặt), `lkR` (thống kê).

## Quy ước phiên bản x.y
- Thêm anime mới → x+1, y về 0. Cập nhật (lỗi, cân bằng, tính năng, thêm nhân vật anime cũ) → y+1.
- Mỗi bản mới: thêm object lên ĐẦU `CHANGELOG`, đổi `GAME_VER`, `GVER`, `<title>`, manifest, Settings.

## Quy tắc sửa code
1. Thêm anime: `MV.reg` mới + sprite vào `SPD` + `BIO` + `CHANGELOG`; thêm id vào mảng hàng hub (`HROW`) nếu muốn hiện ở menu; chạy lại META/SIM nếu cần.
2. Không đổi/đặt trùng ID DOM đã có (từng lỗi: `#lg` là canvas logo → dùng `#lgs` cho nhật ký). Kiểm tra bằng grep trước khi thêm.
3. Không dùng thư viện ngoài; mọi hiệu ứng vẽ bằng canvas. Giữ `const`/`let` top-level, không đổi tên hàm dùng chung.
4. Sửa chiêu: chỉ chỉnh số trong object chiêu; hiệu ứng đặc biệt nằm trong `dalEv/dalTick` và các hàm `fx*`.
5. Chữ có dấu tiếng Việt vẽ trên canvas dùng `sans-serif`, không dùng font PS2P (thiếu glyph).
6. Xong phải test bằng Playwright/Chromium: tải trang ≥15s không có `pageerror`, mở `lgOpen()` và `cdOpen('<id>')` cho từng nhân vật.
7. Phát hành: up cả `index.html` và `sw.js`; tăng số cache trong `sw.js` để máy cũ không giữ bản cũ.
