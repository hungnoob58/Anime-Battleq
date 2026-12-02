# LINK·CLICK (Anime Battle) — ghi chú cho AI sửa code

## Cấu trúc thư mục (bản 5.2 modular)

* `index.html` (\~29 KB): CSS + HTML các màn `.scr` (`title`=hub, `hp`, `sel`, `lgs`, `cd`, `set`, `pause`, `end`) và 5 thẻ `<script src="...">` tải theo đúng thứ tự top-level (không dùng ES module `import/export` để mở trực tiếp `file://` không lỗi CORS).
* `index.html.bak` (\~31 MB): bản sao lưu gốc 1 file duy nhất trước khi tách.
* `split.js`: script Node.js tách `index.html.bak` thành cấu trúc modular hiện tại (`node split.js`).
* `sw.js`: Service Worker PWA (offline + tự cập nhật, cache `linkclick-v5` chứa `index.html`, `js/\*.js`, `assets/\*`).
* `luu\_tru\_anh/`: thư mục tạm để người dùng thả ảnh nhân vật mới vào (kèm `README.txt` hướng dẫn đặt tên file); khi tích hợp xong sẽ chuyển sang `assets/chars/<ten\_nhan\_vat>/` và dọn gọn ảnh ở đây.
* `assets/`: toàn bộ tài nguyên đã giải mã từ Base64 (và ảnh nhân vật mới ở `assets/chars/`):

  * `assets/fonts/` (`ps2p.woff2`)
  * `assets/sprites/` (sprite sheet các nhân vật \& thức thần `jk\_frog.png`, `jk\_nue.png`)
  * `assets/portraits/` (ảnh chân dung nhân vật)
  * `assets/fx/` (`fx\_sheet1.png`, `fx\_sheet2.png`, `dal\_\*.png`)
  * `assets/stages/` (22 ảnh nền sân đấu `.jpg`)
  * `assets/audio/` (11 track nhạc nền `.mp3`)
  * `assets/video/` (`intro.mp4`)
* `js/`: logic game (`'use strict'`, biến/hàm top-level dùng chung, tải đúng thứ tự):

  1. `js/audio.js`: utils cơ bản (`$`, `cl`, `lp`, `W/H=480x270`, `GY=232`, `WW=640`, `S`, `sv`, `mkC`), âm thanh `sfx`, nhạc nền (`MUS`, `mtrack`, `mplay`, `musicFor`).
  2. `js/characters.js`: dữ liệu nhân vật/franchise (`MV.reg`, `M()`, `gv()`, `EM()`, `CHX`, `DAL\_CH`, `JK\_CH`), sprite (`SPD`/`SP`, `SPA`, `DAL\_SPA`, `JK\_SPA`, `drawS`, `drawK`, `sprF`) và tiểu sử `BIO`.
  3. `js/stages.js`: nền sân đấu (`NEWBG`, `DALBG`, `JKABG`, `BGD`, `BGI`), layer parallax (`LY`, `LT`, `floorFx`, `vig`, `drawStage`) và môi trường (`envUp`, `envDraw`).
  4. `js/effects.js`: hiệu ứng chiêu thức (`saoFx`, `FXR`/`FXR2`/`FXC`/`FXC2`, `DALFXI`, `JK\_IMG`, `dalEv`/`dalTick`, `jk\*`, `tk\*`, `atkFx`, `oldAtk`, `newAtk`, `oldUlt`, `oldHit`, `doorUse`, `rewind`, `overlay`, `hudX`) và trình mô phỏng xem chiêu (`PV`, `FX`, `plan`, `descOf`, `pvStartLoop`).
  5. `js/engine.js`: biến hình (`xform`, `revert`), `enUp`, INPUT (`K`, `T`, `rd`), COMBAT ENGINE (`G`, `mkF`, `go`, `dmg`, `shoot`, `up`, `step`, `aiIn`), RENDER (`render`, `cine`, `hud`), FLOW/UI, HUB (`hubInit`, `HM`, `HT`, `IC`, `panel`, `act`), PWA/logo/intro (`INTROV`, `logoRun`, `introStart`), khối v5.x (`CHANGELOG`, `RE`/`reInit`/`reTick`, `cdOpen`, `lgOpen`, `window.\_\_v51`), TIER LIST/META/SIM.

## Biến/hàm chính

* Dữ liệu: `MV.reg({name,chars,stages})`, `MV.chars()`, `MV.stages()`; helper `M()`, `gv()`, `EM()` tạo chiêu; `CHX` (dạng biến hình, vd `tohka\_x`); `DAL\_CH`, `JK\_CH`; `SPD`/`SP` (sprite), `SPA` (khung hoạt ảnh).
* Nhân vật: `{id,n,role,col,hp,spd,jmp,mv:{a1,a2,a3,s1,s2,s3,ult,tf}}`. Chiêu: `su` (khởi), `ac` (active), `rc` (hồi), `d` (dmg), `bx` hitbox, `pr` đạn, `pn/pg` số đạn/giãn cách, `rehit`, `fin`, `mvx`, `inv`, `cd`, `en`, `ev` (sự kiện đặc biệt), `rnd` (ngẫu nhiên nhiều dạng).
* Trận: `G` (trạng thái), `mkF`, `go`, `dmg`, `shoot`, `up`, `step`, `aiIn`, `dalEv/dalTick` (sự kiện chiêu), `render`, `drawS`, `sprF`, `drawStage`, `startM`, `newR`, `endM`, `show(id)`.
* Input: `K` (phím), `T` (nút cảm ứng), `rd(i)`.
* Hub/menu: `hubInit`, `HM`, `HT`, `IC`, `panel(k)`, `act(k)`, `musicFor`.
* Phiên bản: `GAME\_VER` (footer hub), `GVER` (logo), cùng chuỗi trong `<title>`, manifest (`pwaInit`), màn Settings.
* Khối v5.x: `CHANGELOG`, `BIO`, `cdOpen(id)`, `lgOpen()`, `PV` + `FX` (xem chiêu mô phỏng), `RE`/`reInit`/`reTick` (xem chiêu bằng engine thật), debug `window.\_\_v51`.
* localStorage: `lkS` (cài đặt), `lkR` (thống kê), `lkT` (tier cá nhân), `lkM`/`lkMT`/`lkSim` (meta \& mô phỏng).

## Quy ước phiên bản x.y

* Thêm anime mới → x+1, y về 0. Cập nhật (lỗi, cân bằng, tính năng, thêm nhân vật anime cũ) → y+1.
* Mỗi bản mới: thêm object lên ĐẦU `CHANGELOG`, đổi `GAME\_VER`, `GVER`, `<title>`, manifest, Settings.

## Quy tắc sửa code

1. Thêm anime: `MV.reg` mới + sprite vào `SPD`/`assets/sprites/` + `BIO` trong `js/characters.js`; nền vào `js/stages.js` + `assets/stages/`; hiệu ứng vào `js/effects.js`; `CHANGELOG` trong `js/engine.js`; thêm id vào mảng hàng hub (`HROW`) nếu muốn hiện ở menu; chạy lại META/SIM nếu cần.
2. Không đổi/đặt trùng ID DOM đã có (từng lỗi: `#lg` là canvas logo → dùng `#lgs` cho nhật ký). Kiểm tra bằng grep trước khi thêm.
3. Không dùng thư viện ngoài hay ES module `import/export`; mọi hiệu ứng vẽ bằng canvas. Giữ `const`/`let` top-level và đúng thứ tự `<script src>` trong `index.html`, không đổi tên hàm dùng chung.
4. Sửa chiêu: chỉ chỉnh số trong object chiêu ở `js/characters.js`; hiệu ứng đặc biệt nằm trong `dalEv/dalTick` và các hàm `fx\*` ở `js/effects.js`.
5. Chữ có dấu tiếng Việt vẽ trên canvas dùng `sans-serif`, không dùng font PS2P (thiếu glyph).
6. Xong phải test bằng Playwright/Chromium (cả mở trực tiếp `file://` lẫn HTTP): tải trang ≥15s không có `pageerror`, mở `lgOpen()` và `cdOpen('<id>')` cho từng nhân vật, kiểm tra không có tài nguyên lỗi tải.
7. Phát hành: up toàn bộ `index.html`, `sw.js`, `js/`, `assets/`; thêm file mới vào mảng `ASSETS` và tăng số phiên bản cache trong `sw.js` để máy cũ không giữ bản cũ.
8. Bất cứ khi nào người dùng yêu cầu "thêm nhân vật mới từ luu\_tru\_anh": tự động quét thư mục `luu\_tru\_anh/` để tìm các file ảnh mới vừa bỏ vào, tự phân tích kích thước khung hình (`SPA`), chuyển ảnh vào đúng thư mục `assets/chars/<ten\_nhan\_vat>/` (xóa hoặc dọn gọn ở `luu\_tru\_anh/` sau khi chuyển xong, giữ lại `README.txt`), khai báo chỉ số/chiêu thức/hiệu ứng Canvas, cập nhật `BIO`, `HROW`, `CHANGELOG` (tăng số phiên bản theo quy ước `x.y`) và thêm các asset mới vào `ASSETS` + tăng số phiên bản cache trong `sw.js`.
9. phien ban x.y neu them anime se la x+1 cac ban va loi se la y+1 

