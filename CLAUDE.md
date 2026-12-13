# LINK·CLICK (Anime Battle) — ghi chú cho AI sửa code

## Cấu trúc thư mục (bản 6.2 modular)

* `index.html` (\~29 KB): CSS + HTML các màn `.scr` (`title`=hub, `hp`, `sel`, `lgs`, `cd`, `set`, `pause`, `end`) và 5 thẻ `<script src="...">` tải theo đúng thứ tự top-level (không dùng ES module `import/export` để mở trực tiếp `file://` không lỗi CORS).
* `index.html.bak` (\~31 MB): bản sao lưu gốc 1 file duy nhất trước khi tách.
* `split.js`: script Node.js tách `index.html.bak` thành cấu trúc modular hiện tại (`node split.js`).
* `sw.js`: Service Worker PWA (offline + tự cập nhật, cache `linkclick-v8` chứa `index.html`, `js/\*.js`, `assets/\*`).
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

## Ghi chú bản 6.0 — TENSURA (Rimuru, Milim, Veldora)

* Nhân vật: `TS_CH` + `MV.reg({name:'TENSURA'...})` trong `js/characters.js` (đặt ngay sau khối JK); sprite `SPD.rimuru/milim/veldora` (atlas 8 cột × 3 hàng, ô 160×90 @2x, neo chân 56,86; tạo từ sheet `Bảng_sprite_pixel_Tensura_kỳ_ảo.png`), chân dung `assets/portraits/<id>.png`, tiểu sử trong `BIO`.
* Chiêu dùng cơ chế sẵn có (cận chiến `jkMel`, đạn `gv`, nhiều đòn `rehit/fin`), không thêm `ev` mới. Loại đạn mới `ri_blade`, `ri_bolt`, `mi_orb`, `ve_bolt` vẽ ở `proj()` (xem chiêu) và `projX()` (trong trận) trong `js/effects.js`.
* 4 map TENSURA vẽ bằng code (không dùng ảnh nền): layer `tsky`, `tforest`, `tforest2`, `tcity`, `tlamps`, `tcave`, `tarena` ở cuối `js/stages.js`; ánh sáng sàn trong `LT`. Muốn đổi sang ảnh nền: thêm vào `BGD` và đặt `pic:1, L:[['pic',.55]]` như các map khác.
* Atlas mới tạo bằng script cắt sheet (cắt theo thành phần liên thông, xóa mảnh vụn, phóng 1.3×, neo chân); frame nào là hiệu ứng thì bỏ, khung `death` của Rimuru/Veldora là khung xoay 80°.
* Đã thêm 3 PNG sprite + 3 PNG chân dung vào `ASSETS` của `sw.js`, cache lên `linkclick-v8`. Phiên bản: `GAME_VER`/`GVER`/`<title>`/manifest = 6.0; `HROW` có thêm 2 hàng (JK, TENSURA).
* Việc nên làm tiếp: chạy lại META/SIM để có `SIMWR` cho 3 tướng mới, cân bằng số chiêu sau khi chơi thử, có thể thêm sprite slime/FX riêng.

## Ghi chú bản 6.1 — hiệu ứng TENSURA dùng ảnh tách từ sheet

* Ảnh hiệu ứng: `assets/fx/ts_*.png` (rồng nước/lửa, lốc, cột nước/sét, gai huyết, trăng lưỡi liềm, ma pháp trận…), nạp bằng `TSFX` trong `js/effects.js`; vẽ bằng `tsI` (ảnh + lớp lighter) và `tsFlat` (ảnh dẹt trên sàn).
* `tsAtk(f)` (gọi từ `atkFx` cho id trong `TSI`) vẽ riêng từng chiêu s1–ult của 3 tướng; đòn thường a1–a3 dùng hiệu ứng chung. Đạn `ts_cres`, `ts_mbuster`, `ts_vtor` vẽ ở `tsP()` (trong trận, qua `projDrawS`) và `proj()` (xem chiêu); đạn tiền tố `ts_` không có vệt đuôi mặc định.
* Muốn thêm hiệu ứng: cắt ảnh nền trong suốt vào `assets/fx/ts_<tên>.png`, thêm tên vào mảng trong `TSFX` và vào `ASSETS` của `sw.js`.
* Bộ chiêu mới: Rimuru (khống chế, làm chậm `fx:'slow'`), Milim (xung phong, hất tung), Veldora (hạng nặng, lốc hất tung); ulti đặt vùng đánh quanh đối thủ (hitbox rộng, `rehit` + `fin`).

## Ghi chú bản 6.2

* 4 map TENSURA dùng ảnh nền `assets/stages/{thanh_pho_tempest,vuong_quoc_drago,thanh_pho_ma_vuong,thung_lung_gio}.jpg` (đăng ký bằng `TSBG` cuối `js/stages.js`, stage `pic:1`). Các layer vẽ bằng code `tsky/tforest/tcity/tcave/tarena` đã bỏ.
* Khi giao việc: chỉ gửi lại các file đã sửa, không gửi lại toàn bộ dự án.

## Ghi chú bản 7.0 — SHIKANOKO (Noko, Torako, Anko, Meme, Neko)

* Nhân vật: `KS_CH` + `MV.reg({name:'SHIKANOKO'...})` trong `js/characters.js` (sau khối TENSURA); sprite `SPD.noko/torako/anko/meme/neko` (atlas 8 cột × 3 hàng, ô 160×90 @2x, neo chân 56,86; cắt từ sheet pixel-art, scale 1.25), chân dung `assets/portraits/<id>.png`, tiểu sử trong `BIO`. Meme không có khung ngã nên `death` là khung hurt xoay 80°.
* Hiệu ứng: ảnh cắt từ sheet vào `assets/fx/ks_<tên>.png` (`<id>_<n>` = mảnh nhỏ, `<id>_big*` = mảnh lớn cho ulti), nạp bằng `KSFX` trong `js/effects.js`. `KSC` cấu hình hiệu ứng từng chiêu (kiểu `sweep/rise/ring/target`), `ksAtk(f)` vẽ a1–a3 và s1–ult (hook trong `atkFx`), đạn `ks_antler/ks_slash/ks_heart/ks_rice/ks_paw` vẽ ở `ksP()` (trong trận) và case trong `proj()` (xem chiêu). Đạn tiền tố `ks_` không có vệt đuôi mặc định (sửa trong `js/engine.js`).
* 4 map ảnh: `assets/stages/{cong_truong_sakura,lop_hoc_huou,san_thuong_truong,duong_ve_nha}.jpg` (`KSBG` cuối `js/stages.js`).
* `HROW` thêm hàng thứ 5; `GAME_VER`/`GVER`/`<title>`/manifest = 7.0; cache `linkclick-v11`. Đã sửa thiếu dấu phẩy sau `na_sheet.png` trong `ASSETS` của `sw.js`.
* Việc nên làm tiếp: chạy META/SIM để có `SIMWR` cho 5 tướng mới, cân bằng số chiêu sau khi chơi thử, thêm nhạc riêng nếu muốn.
* **Lưu ý id ↔ tên (7.1):** file/id `torako` (sprite tím, hoa tím) hiển thị là **Anko Koshi** (em); id `anko` (sprite tóc vàng cam, tim hồng) hiển thị là **Torako Koshi** (chị) — đúng nguyên tác, giữ id cũ để khỏi đổi tên file ảnh. Tiểu sử theo nguồn: Torako 17 tuổi, hội trưởng hội học sinh, giấu quá khứ yanki; Anko 15 tuổi, em gái yandere; Meme năm nhất; Neko năm ba, phó hội trưởng.
* **Nhạc (7.2):** `assets/audio/{ts,jk,ks}.mp3` (64 kbps, chỉnh âm lượng cho đều) = nhạc nền TENSURA / JUJUTSU KAISEN / SHIKANOKO; khai báo trong `MUS` và chọn theo `sg.fr` trong `musicFor()` (`js/audio.js`), có trong `ASSETS` của `sw.js` (cache `linkclick-v13`). Bộ nào chưa có nhạc riêng sẽ rơi về `lc`.
* **Rework Kirito/Asuna + LINK (7.3):** kit mới trong `js/characters.js` (Kirito: STAR SLASH / PHANTOM DASH / VERTICAL ARC / INFINITE SWORD; Asuna: SACRED SLASH / HEALING WIND / HOLY LANCE / STACIA). Hiệu ứng ảnh `assets/fx/sao_<id>_<tên>.png`, vẽ bởi `saoAtk(f)` (`SOFX`, `soI`) trong `js/effects.js`, chặn trước `saoFx` cũ; đòn thường cũ của 2 tướng này đã bỏ khỏi `NAL` trong `js/nafx.js`. **LINK đồng đội:** tướng có `duo:'<id bạn>'`; khi bạn còn sống cùng đội thì `f.duo=true` (tính trong `up()` ở `js/engine.js`): +10% sát thương, nạp nộ ×1.4, `go()` ưu tiên chiêu biến thể `s1D/s2D/s3D/ultD` nếu có. Sự kiện mới trong `dalEv`: `sao_heal` (hồi máu cả đội, `lk` mạnh hơn + buff), `sao_buff`, `duo_ult` (người kia tung ulti theo, cờ `fromDuo` chống lặp). Buff `f.lnk` = sát thương ×1.25.
* **Model mới + LINK SS3 + ULTI ĐÔI (7.4):** sprite Kirito/Asuna cắt từ 2 sheet pixel mới → `assets/sprites/{kirito,asuna}_atlas.png` (dạng thường) và `{kirito,asuna}_x_atlas.png` (dạng SS3); atlas 8×6 ô, khai báo `SPD.kirito/asuna/kirito_x/asuna_x` trong `js/characters.js`. Dạng SS3 là `CHX.kirito_x` / `CHX.asuna_x` (có `tab:'LINK SS3'` nên hiện tab trong màn giới thiệu nhân vật, kèm chiêu `lk`). Khi bạn cùng đội còn sống (`duoP(f)` trong `js/engine.js`), `up()` tự gọi `ssOn()` đổi `f.c` sang dạng SS3, mất bạn thì `ssOff()`. **ULTI ĐÔI** = chiêu `lk` (nút `#btl`, phím G, người 2 phím V; cần cả hai nộ 100, tiêu cả hai): `G.cine` có `k:'lk'` và `pt` (đồng đội) → hết cinematic cả hai cùng `go(...,'lk')`; hiệu ứng riêng trong nhánh `k==='lk'` của `saoAtk`, sự kiện `lk_ult` trong `dalEv`. Chiêu biến thể `s3D/s2D/ultD` kiểu cũ (7.3) đã bỏ, thay bằng dạng SS3.
* **Training 2v1 (7.4):** menu TRAINING mở `#hsub2` (1 VS 1 / 2 VS 1); đồng đội CPU, nạp nộ nhanh hơn khi training có đồng đội. Sprite ảnh nguồn nền tối nên cắt nền bằng flood-fill/luminance (xem các script cắt ở phiên chat, không nằm trong repo).
* **Tinh chỉnh 7.5:** đồng đội không đẩy nhau (điều kiện `a2.tm!==b2.tm` ở vòng tách thân trong `step()`); dạng LINK SS3 vẽ cánh vàng bằng `ssWings(f)` (`js/effects.js`, gọi trong `render()` trước `drawS`); sprite đứng chờ của Kirito/Asuna dùng khung đi bộ (dáng nghiêng) thay vì khung đứng nhìn thẳng ra màn hình.
* **7.6:** dạng LINK SS3 dùng sprite có cánh sẵn (Kirito cánh vàng từ sheet IMG_3221, Asuna cánh thiên thần từ IMG_3222) → `assets/sprites/{kirito,asuna}_x_atlas.png`; đã bỏ `ssWings()` vẽ tay. Nền các sheet này gần đen (~#050B18) nên cắt bằng flood-fill + bỏ vùng nền kín lớn; khung hiệu ứng lớn dùng alpha theo độ sáng. Nerf Healing Wind của Asuna: hồi mình/đồng đội 5%/8% (LINK 8%/14%), hồi chiêu 420 (LINK 460).
* **8.0 RPG MODE (bản thử):** xem `docs/RPG_MODE_8_0_NOTES.md` (cấu trúc `js/rpg/*`, hook engine, phần đã làm và phần chưa). Mọi cân bằng RPG ở `js/rpg/rpg-data.js`; save riêng `ab_rpg_save`.
* **8.2 RPG MODE làm lại đúng PDF thiết kế (top-down + trận bàn cờ):** xem `docs/RPG_MODE_8_0_NOTES.md`. Không dùng engine đối kháng; chỉ chạm Hub + guard `!G` trong engine. Module ở `js/rpg/` (data, save, art, world, battle, mode, cheat).

