'use strict';
/* ===== RPG HEROES — 50 TƯỚNG CHAOSWARS (CH01–CH50) theo "Unified Master Bible" Phần V mục 2 =====
 - Dữ liệu: tên, bậc N/R/SR/SSR/UR, vai trò (6 class), tên 3 chiêu (s1/s2/ult), hệ số sức mạnh theo bậc.
 - Sprite: 26×26 px kiểu Pokémon GBA, viền mực 1px #141824, đổ bóng 3 sắc độ (tối/gốc/sáng), vẽ bằng code (không cần file ảnh).
 - Gắn vào game: roster RPG (cfind/roster), RPGArt.chibi (vẽ trong thế giới/trận), portrait (thẻ tướng), gacha pool, sao 1★→5★ bằng mảnh trùng.
 Sửa tướng: chỉnh bảng HEROES bên dưới (màu/tóc/mũ/áo/vũ khí/tên chiêu). Sprite tự vẽ lại. */
const RPG_HEROES=(function(){
 const INK='#141824',TIERPW={N:1,R:1.1,SR:1.25,SSR:1.45,UR:1.75},TIERC={N:'#94A3B8',R:'#3B82F6',SR:'#A855F7',SSR:'#FACC15',UR:'#F43F5E'};
 const CLS={F:'fighter',T:'tank',R:'rogue',A:'archer',M:'mage',S:'support'},ROLE={F:'Đấu Sĩ',T:'Đỡ Đòn',R:'Sát Thủ',A:'Xạ Thủ',M:'Pháp Sư',S:'Hỗ Trợ'};
 const SPD={F:1.8,T:1.45,R:2.0,A:1.8,M:1.6,S:1.7},ICO={F:['⚔️','💥','🌟'],T:['🛡️','🏰','🛡️'],R:['🗡️','💨','🌑'],A:['🏹','🎯','☄️'],M:['🔥','✨','🌌'],S:['💚','🎵','💖']};
 /* màu da */
 const S1='#f6d2b0',S2='#e8b890',S3='#c98a5e',S4='#8a5a3a';
 /* H(id, tên, bậc, class, [s1,s2,ult], spec) — spec: sk da, hr tóc, hs kiểu tóc(0 ngắn,1 nhọn,2 dài,3 hai đuôi,4 đuôi ngựa,5 búi,6 hime,7 hoang dã,8 trọc), ey mắt,
   h:[mũ,màu,màu2], o:[áo,màu chính,viền,đai], pa quần, bt giày, w:[vũ khí,màu1,màu2], x:{cape,wings:[kiểu,màu],tail,pet,scarf,blush,glove,robot}, col màu đại diện */
 const L=[];const H=(id,n,t,c,sk,sp)=>L.push({id,n,t,c,sk,sp});
 /* ---- N (CH01–16) ---- */
 H('CH01','Kiếm Sĩ Tập Sự','N','F',['Chém Tập Sự','Đỡ Đòn Non','Nhát Chém Quyết Tâm'],{sk:S1,hr:'#7a4a2a',hs:0,ey:'#3a2a1a',o:['vest','#9a6a3a','#e8e0d0','#5a3a1a'],pa:'#5a5a6a',bt:'#4a3020',w:['sword','#c8d0dc'],col:'#9a6a3a'});
 H('CH02','Nông Dân Cầm Cuốc','N','F',['Bổ Cuốc','Cày Đất','Mùa Gặt Phẫn Nộ'],{sk:S2,hr:'#d08a2a',hs:0,ey:'#3a2a1a',h:['straw','#e8c860','#c04a3a'],o:['overall','#3a6ac0','#f0e8c8'],pa:'#3a6ac0',bt:'#6a4a2a',w:['hoe','#a0a8b0'],col:'#e8c860'});
 H('CH03','Pháp Sư Học Việc','N','M',['Cầu Lửa Nhỏ','Khiên Ma Pháp','Bão Phép Thử Nghiệm'],{sk:S1,hr:'#8a4aa8',hs:0,ey:'#2a1a4a',h:['wiz','#6a3aa0','#f2c14e'],o:['mage','#7a4ac0','#f2c14e'],pa:'#4a2a7a',bt:'#3a2a4a',w:['staff','#e8a0ff','#ffffff'],col:'#7a4ac0'});
 H('CH04','Cung Thủ Làng Lá','N','A',['Mũi Tên Xanh','Mưa Tên Nhỏ','Trận Mưa Lá'],{sk:S1,hr:'#3a9a3a',hs:4,ey:'#1a3a1a',h:['band','#e8e0c0'],o:['tunic','#4a8a3a','#e8e0c0','#6b4423'],pa:'#6a5a3a',bt:'#5a3a1a',w:['bow','#8a5a36'],col:'#4a8a3a'});
 H('CH05','Lính Gác Thuê','N','T',['Chọc Giáo','Thủ Thế','Tường Thành Sống'],{sk:S2,hr:'#6a6a6a',hs:0,ey:'#2a2a2a',h:['helm','#9aa4b4','#c04a3a'],o:['armor','#8a6a4a','#c04a3a','#5a3a1a'],pa:'#5a4a3a',bt:'#3a2a1a',w:['spear','#c8d0dc'],col:'#9aa4b4'});
 H('CH06','Đạo Tặc Đường Phố','N','R',['Đâm Lén','Trộm Vặt','Nhát Dao Cuối Phố'],{sk:S2,hr:'#2a2a3a',hs:1,ey:'#2a2a2a',h:['hood','#3a3a4a'],o:['tunic','#3a3a4a','#8a8a9a','#2a2a2a'],pa:'#2a2a3a',bt:'#1a1a2a',w:['dagger2','#c8d0dc'],col:'#5a5a7a'});
 H('CH07','Tu Sĩ Tập Sự','N','S',['Lời Cầu Nguyện','Phước Lành Nhỏ','Ánh Sáng Hồi Sinh'],{sk:S1,hr:'#f0d060',hs:0,ey:'#3a4a7a',o:['robe','#f4f4f4','#4aa0e8','#c8a050'],pa:'#e0e0e0',bt:'#a08050',w:['wand','#f2c14e','#ffffff'],x:{blush:1},col:'#f0d060'});
 H('CH08','Võ Sĩ Đai Trắng','N','F',['Đấm Thẳng','Đá Xoay','Quyền Cuồng Phong'],{sk:S2,hr:'#2a2a2a',hs:1,ey:'#2a2a2a',h:['band','#e83a3a'],o:['gi','#f4f4f4','#e0e0e0','#ffffff'],pa:'#f4f4f4',bt:'#6a4a2a',w:['fist','#e8e8e8'],col:'#f4f4f4'});
 H('CH09','Thợ Săn Thỏ Rừng','N','A',['Bắn Tỉa Thỏ','Bẫy Dây','Phát Bắn Rừng Sâu'],{sk:S2,hr:'#8a5a3a',hs:4,ey:'#2a1a0a',h:['band','#8a6a3a'],o:['vest','#8a6a3a','#e8dcc0','#5a3a1a'],pa:'#6a5a3a',bt:'#4a3020',w:['bow','#6a4a26'],x:{pet:'bunny'},col:'#8a6a3a'});
 H('CH10','Cô Hầu Bàn Quán Trọ','N','S',['Dâng Trà','Bữa Ăn Nóng','Tiệc Quán Trọ'],{sk:S1,hr:'#f0845a',hs:4,ey:'#5a2a1a',o:['dress','#2a2a3a','#ffffff','#ffffff','apron'],pa:'#2a2a3a',bt:'#3a2a1a',w:['tray','#f2c14e'],x:{blush:1},col:'#f0845a'});
 H('CH11','Kỵ Sĩ Giáp Rỉ','N','T',['Chém Rỉ Sét','Khiên Cũ','Xung Phong Cuối'],{sk:S2,hr:'#5a4a3a',hs:0,ey:'#2a2a2a',h:['helm','#9a7a5a','#c06a3a'],o:['armor','#a0785a','#7a4a2a','#5a3a1a'],pa:'#5a4a3a',bt:'#4a3a2a',w:['shield','#a0785a','#7a4a2a'],col:'#a0785a'});
 H('CH12','Ninja Hạ Đẳng','N','R',['Phi Tiêu','Ẩn Thân','Nhát Chém Bóng'],{sk:S2,hr:'#1a2a5a',hs:1,ey:'#1a1a2a',h:['mask','#1a2a5a'],o:['ninja','#1a2a5a','#3a5ac0','#3a5ac0'],pa:'#1a2a5a',bt:'#101a3a',w:['dagger2','#c8d0dc'],col:'#2a4a9a'});
 H('CH13','Nhạc Công Lang Thang','N','S',['Khúc Nhạc Hồi Sức','Bản Tăng Tốc','Giao Hưởng Chiến Ca'],{sk:S1,hr:'#f0b040',hs:4,ey:'#3a2a1a',h:['feather','#c83a3a','#f2c14e'],o:['vest','#2a8a6a','#f4e8c8','#5a3a1a'],pa:'#3a5a4a',bt:'#5a3a1a',w:['lute','#8a5a36','#f2c14e'],col:'#2a8a6a'});
 H('CH14','Thợ Mỏ Hầm Sâu','N','F',['Đập Cuốc Chim','Rung Chấn','Sập Hầm'],{sk:S3,hr:'#5a4a3a',hs:0,ey:'#2a2a1a',h:['miner','#e8b830','#9a8a6a'],o:['overall','#6a6a7a','#c8b898'],pa:'#6a6a7a',bt:'#3a2a1a',w:['pick','#a0a8b0'],col:'#e8b830'});
 H('CH15','Hải Tặc Tân Binh','N','F',['Chém Loan Đao','Đạp Sóng','Pháo Hạm Cuồng Nộ'],{sk:S2,hr:'#3a2a2a',hs:7,ey:'#2a1a1a',h:['bandana','#d83a3a'],o:['pirate','#c83a3a','#f4ecd8','#4a2a1a'],pa:'#3a3a5a',bt:'#2a1a1a',w:['sword','#d8dce4'],col:'#d83a3a'});
 H('CH16','Thuần Thú Sư Slime','N','M',['Ném Slime','Slime Phân Thân','Đại Dương Slime'],{sk:S1,hr:'#30c0e8',hs:0,ey:'#1a3a5a',o:['tunic','#3a90d8','#e8f4ff','#2a5a9a'],pa:'#3a5a8a',bt:'#2a3a5a',w:['staff','#58e0ff','#ffffff'],x:{pet:'slime'},col:'#30c0e8'});
 /* ---- R (CH17–30) ---- */
 H('CH17','Kiếm Sĩ Song Đao','R','R',['Song Kiếm Trảm','Xoay Lưỡi','Vũ Điệu Song Đao'],{sk:S1,hr:'#3a8aff',hs:1,ey:'#1a2a5a',o:['coat','#2a4aa8','#58a8ff','#1a2a5a'],pa:'#1a2a5a',bt:'#1a1a3a',w:['twin','#d8e8ff'],col:'#3a8aff'});
 H('CH18','Hỏa Pháp Sư Học Viện','R','M',['Hỏa Cầu','Tường Lửa','Bão Hỏa Diệm'],{sk:S1,hr:'#e83a2a',hs:4,ey:'#4a1a1a',h:['wiz','#c83a2a','#f2c14e'],o:['mage','#d84a2a','#f2c14e'],pa:'#7a2a1a',bt:'#3a1a1a',w:['staff','#ff7a2a','#ffe08a'],col:'#e84a2a'});
 H('CH19','Băng Cung Thủ Tuyết Sơn','R','A',['Tên Băng','Mưa Băng Tiễn','Bão Tuyết Xuyên Tâm'],{sk:S1,hr:'#e8f4ff',hs:2,ey:'#2a6a9a',o:['tunic','#3ad0e8','#ffffff','#2a8aa8'],pa:'#2a6a8a',bt:'#e8f4ff',w:['bow','#58d8ff'],x:{blush:1},col:'#3ad0e8'});
 H('CH20','Hiệp Sĩ Khiên Thép','R','T',['Đập Khiên','Tường Thép','Pháo Đài Bất Động'],{sk:S2,hr:'#9a9aaa',hs:0,ey:'#2a2a3a',h:['helm','#b8c4d4','#3a6ac0'],o:['armor','#b8c4d4','#3a6ac0','#4a4a5a'],pa:'#3a4a6a',bt:'#2a2a3a',w:['shield','#4a7ad8','#e8e8f0'],col:'#4a7ad8'});
 H('CH21','Sát Thủ Bóng Đêm','R','R',['Đâm Từ Bóng','Biến Mất','Nhát Kết Liễu Đêm'],{sk:S1,hr:'#6a2a9a',hs:2,ey:'#e8a0ff',o:['coat','#2a1a4a','#8a4ad8','#4a2a7a'],pa:'#1a1a2a',bt:'#1a1020',w:['dagger2','#c8b0f0'],col:'#6a2a9a'});
 H('CH22','Xạ Thủ Súng Kíp','R','A',['Phát Súng Kíp','Đạn Nổ','Loạt Đạn Hoang Dã'],{sk:S2,hr:'#6a4a2a',hs:0,ey:'#2a1a0a',h:['straw','#8a5a30','#e8c060'],o:['coat','#8a5a30','#e8c060','#4a2a1a'],pa:'#4a3a2a',bt:'#2a1a0a',w:['gun','#6a6a7a','#c8a040'],col:'#8a5a30'});
 H('CH23','Đấu Sĩ Găng Sắt','R','F',['Đấm Găng Sắt','Móc Hàm','Cú Đấm Thiên Thạch'],{sk:S2,hr:'#f08a2a',hs:1,ey:'#3a1a0a',o:['gi','#e8742a','#2a2a2a','#2a2a2a'],pa:'#2a2a2a',bt:'#1a1a1a',w:['fist','#9aa4b4'],col:'#e8742a'});
 H('CH24','Vu Nữ Đền Thần','R','S',['Phù Chú Hồi Phục','Cầu Phúc','Thần Lễ Tịnh Hóa'],{sk:S1,hr:'#1a1a2a',hs:2,ey:'#3a1a1a',o:['robe','#f4f4f4','#d83a3a','#d83a3a'],pa:'#d83a3a',bt:'#e8e0d0',w:['wand','#f4f4f4','#d83a3a'],x:{blush:1},col:'#d83a3a'});
 H('CH25','Kỵ Sĩ Thương Phong','R','F',['Đâm Phong Thương','Gió Cuốn','Long Quyển Phong Thương'],{sk:S1,hr:'#3ad06a',hs:0,ey:'#1a4a2a',h:['helm','#3a9a5a','#e8e8e8'],o:['armor','#3a9a5a','#e8e8e8','#2a5a3a'],pa:'#2a5a3a',bt:'#1a3a2a',w:['spear','#c8f0d8'],col:'#3a9a5a'});
 H('CH26','Pháp Sư Lôi Điện','R','M',['Tia Sét','Lưới Điện','Thiên Lôi Giáng'],{sk:S1,hr:'#ffe030',hs:1,ey:'#5a4a0a',o:['mage','#f0c020','#2a2a4a','#2a2a4a'],pa:'#2a2a4a',bt:'#2a2a3a',w:['wand','#ffe030','#ffffff'],col:'#f0c020'});
 H('CH27','Samurai Lãng Khách','R','F',['Cắt Gió','Nhất Đao Lưu','Vô Ảnh Trảm'],{sk:S2,hr:'#5a3a2a',hs:5,ey:'#2a1a1a',h:['band','#c83a3a'],o:['robe','#6a7a8a','#2a3a4a','#2a2a2a'],pa:'#2a3a4a',bt:'#3a2a1a',w:['katana','#d8e0f0'],col:'#6a7a8a'});
 H('CH28','Nhà Giả Kim Thuốc Nổ','R','M',['Bom Hóa Chất','Khói Độc','Nổ Liên Hoàn'],{sk:S1,hr:'#6ad04a',hs:7,ey:'#1a3a0a',h:['goggles','#3a3a3a'],o:['coat','#4a8a3a','#e8e0c0','#4a2a1a'],pa:'#3a4a3a',bt:'#3a2a1a',w:['flask','#7aff5a'],col:'#4a8a3a'});
 H('CH29','Vũ Công Kiếm Vũ','R','R',['Điệu Kiếm','Xoay Quạt','Kiếm Vũ Hoa Anh Đào'],{sk:S1,hr:'#ff7aa8',hs:4,ey:'#5a1a3a',o:['dress','#e8447a','#ffd0e0','#ffd0e0'],pa:'#e8447a',bt:'#c8a0b0',w:['fan','#ff9ac0','#ffffff'],x:{blush:1},col:'#e8447a'});
 H('CH30','Người Sói Hoang Dã','R','F',['Vuốt Sói','Gầm Rú','Cuồng Nộ Trăng Tròn'],{sk:S3,hr:'#8a8a9a',hs:7,ey:'#ffd030',h:['wolf'],o:['tunic','#6a5a4a','#4a3a2a','#3a2a1a'],pa:'#4a3a2a',bt:'#3a2a1a',w:['fist','#d0d0d8'],x:{tail:'#8a8a9a'},col:'#8a8a9a'});
 /* ---- SR (CH31–40) ---- */
 H('CH31','Hắc Kiếm Sĩ Đơn Độc','SR','F',['Hắc Kiếm Trảm','Song Trảm Ma Thuật','Starburst Hắc Ám'],{sk:S1,hr:'#14141e',hs:7,ey:'#2a2a3a',o:['coat','#1a1a24','#4a4a5a','#2a2a34'],pa:'#14141e',bt:'#0a0a12',w:['bsword','#2a2a3a','#6a6a8a'],col:'#2a2a3a'});
 H('CH32','Tia Chớp Kiếm Cơ','SR','R',['Chớp Kiếm','Bước Tia Chớp','Thiểm Điện Vạn Kiếm'],{sk:S1,hr:'#e8a860',hs:4,ey:'#5a3a1a',o:['coat','#f4f4f4','#d83a3a','#d83a3a'],pa:'#d83a3a',bt:'#7a4a2a',w:['katana','#ffe880'],x:{blush:1},col:'#ffe060'});
 H('CH33','Đại Pháp Sư Bộc Phá','SR','M',['Nổ Nhỏ','Cầu Nổ Lớn','Bộc Phá Tối Thượng'],{sk:S1,hr:'#4a1a1a',hs:0,ey:'#e83a3a',h:['wiz','#c01a1a','#2a1a1a'],o:['mage','#c01a1a','#2a1a1a','#2a1a1a'],pa:'#2a1a1a',bt:'#2a1a1a',w:['staff','#ff4a2a','#ffe080'],x:{cape:'#2a1a1a',blush:1},col:'#c01a1a'});
 H('CH34','Thánh Kỵ Sĩ Ánh Sáng','SR','T',['Chém Thánh Quang','Khiên Thánh','Phán Quyết Ánh Sáng'],{sk:S1,hr:'#f8e070',hs:0,ey:'#3a5a9a',h:['tiara','#f2c14e','#ffffff'],o:['armor','#f4f4f4','#f2c14e','#c8a050'],pa:'#d8d8e0',bt:'#f2c14e',w:['shield','#f2c14e','#ffffff'],x:{cape:'#3a6ac0'},col:'#f2c14e'});
 H('CH35','Ảnh Nhẫn Thượng Đẳng','SR','R',['Ám Sát Ảnh','Phân Thân','Ảnh Vũ Tuyệt Sát'],{sk:S2,hr:'#2a4a5a',hs:1,ey:'#e83a3a',h:['mask','#14202a'],o:['ninja','#14202a','#d83a3a','#d83a3a'],pa:'#14202a',bt:'#0a1018',w:['dagger2','#d0e0f0'],x:{scarf:'#d83a3a'},col:'#d83a3a'});
 H('CH36','Nữ Hoàng Băng Giá','SR','M',['Băng Tiễn','Bão Băng','Tuyệt Đối Linh Độ'],{sk:S1,hr:'#b8e0f8',hs:2,ey:'#3a8ac8',h:['tiara','#8ad8ff','#ffffff'],o:['dress','#58b8f0','#ffffff','#ffffff'],pa:'#58b8f0',bt:'#e8f4ff',w:['staff','#8ae8ff','#ffffff'],x:{blush:1},col:'#58b8f0'});
 H('CH37','Cuồng Chiến Binh Huyết Kiếm','SR','F',['Huyết Trảm','Cuồng Nộ','Huyết Nguyệt Trảm'],{sk:S2,hr:'#e83a2a',hs:7,ey:'#ffd030',o:['armor','#3a2a3a','#e83a2a','#2a1a2a'],pa:'#2a1a2a',bt:'#1a1018',w:['bsword','#d83a3a','#ff9a8a'],x:{cape:'#8a1a1a'},col:'#e83a2a'});
 H('CH38','Xạ Thủ Ma Pháp','SR','A',['Đạn Ma Pháp','Đạn Xuyên','Pháo Ma Lực'],{sk:S1,hr:'#30e0f0',hs:3,ey:'#1a4a5a',h:['goggles','#2a5a7a'],o:['tunic','#2a8ab8','#e8f8ff','#1a4a6a'],pa:'#1a4a6a',bt:'#e8f8ff',w:['gun','#58e8ff','#ffffff'],x:{blush:1},col:'#30c8e8'});
 H('CH39','Triệu Hồi Sư Tinh Linh','SR','S',['Gọi Tinh Linh','Lá Chắn Linh','Linh Thú Giáng Thế'],{sk:S1,hr:'#58d078',hs:2,ey:'#1a5a3a',o:['robe','#3aa868','#f4f0c8','#f2c14e'],pa:'#2a7a4a',bt:'#c8a050',w:['book','#3aa868','#f2c14e'],x:{blush:1,spark:1},col:'#3aa868'});
 H('CH40','Thiết Giáp Cơ Khí','SR','T',['Đấm Thép','Giáp Phản Lực','Pháo Đài Di Động'],{sk:'#9aa4b4',hr:'#9aa4b4',hs:8,ey:'#58f0ff',o:['armor','#8a96a8','#f08a2a','#4a5262'],pa:'#5a6272',bt:'#3a4252',w:['shield','#f08a2a','#ffd080'],x:{robot:1},col:'#f08a2a'});
 /* ---- SSR (CH41–47) ---- */
 H('CH41','Tinh Linh Thời Gian','SR','A',['Kim Giây Bắn','Đồng Hồ Cát','Đảo Ngược Thời Gian'],{sk:S1,hr:'#1a1a2a',hs:3,ey:'#e83a8a',h:['tiara','#e83a8a','#ffffff'],o:['dress','#a82a6a','#2a1a2a','#e83a8a'],pa:'#2a1a2a',bt:'#e83a8a',w:['gun','#e8e8f0','#e83a8a'],x:{blush:1},col:'#e83a8a'});
 H('CH42','Công Chúa Kiếm Đế','SR','F',['Kiếm Hoàng Gia','Khiên Kiếm','Đế Vương Trảm'],{sk:S1,hr:'#7a3ad0',hs:2,ey:'#4a1a8a',h:['crown','#f2c14e','#58e8ff'],o:['dress','#6a3ab8','#f2c14e','#f2c14e'],pa:'#6a3ab8',bt:'#f2c14e',w:['bsword','#c8a0ff','#ffffff'],x:{blush:1,cape:'#3a1a6a'},col:'#7a3ad0'});
 H('CH43','Lôi Thần Kiếm Khách','SR','R',['Lôi Kiếm','Thiểm Lôi Bộ','Cửu Thiên Lôi Trảm'],{sk:S2,hr:'#6a4ae8',hs:1,ey:'#ffe030',o:['coat','#3a2a8a','#ffe030','#ffe030'],pa:'#2a1a5a',bt:'#1a1030',w:['katana','#ffe880','#ffffff'],x:{cape:'#5a3ac0'},col:'#6a4ae8'});
 H('CH44','Hỏa Long Ma Đạo Sư','SR','F',['Long Viêm Quyền','Hơi Thở Rồng','Hỏa Long Thôn Thiên'],{sk:S1,hr:'#ff7aa8',hs:7,ey:'#ff5a2a',h:['horns','#ff8a2a'],o:['robe','#e8582a','#ffc040','#8a2a1a'],pa:'#8a2a1a',bt:'#4a1a0a',w:['bsword','#ff8a2a','#ffe080'],x:{spark:1},col:'#e8582a'});
 H('CH45','Tử Thần Lưỡi Hái Đen','SR','R',['Lưỡi Hái Tử Vong','Thu Hồn','Phán Quyết Tử Thần'],{sk:S1,hr:'#14141e',hs:2,ey:'#38f0ff',h:['hood','#1a1a28'],o:['coat','#1a1a28','#38f0ff','#38f0ff'],pa:'#101018',bt:'#0a0a12',w:['scythe','#38f0ff','#1a1a28'],x:{spark:1},col:'#38f0ff'});
 H('CH46','Thiên Sứ Cánh Bạc','SR','S',['Thánh Quang Chữa Lành','Cánh Che Chở','Giáng Thế Thiên Sứ'],{sk:S1,hr:'#fff0a0',hs:2,ey:'#4a6ab8',h:['halo'],o:['dress','#ffffff','#f2c14e','#f2c14e'],pa:'#f4f4f4',bt:'#f2c14e',w:['wand','#f2c14e','#ffffff'],x:{wings:['angel','#f4f8ff'],blush:1},col:'#f2c14e'});
 H('CH47','Ác Ma Vương Huyết Nguyệt','SR','F',['Huyết Trảm Ma Vương','Vực Máu','Nguyệt Thực Huyết Sát'],{sk:S1,hr:'#c81a2a',hs:7,ey:'#ffe030',h:['horns','#2a1a2a'],o:['armor','#3a1a2a','#c81a2a','#2a1018'],pa:'#2a1018',bt:'#1a0a10',w:['bsword','#c81a2a','#ff8a8a'],x:{wings:['bat','#5a1a2a'],cape:'#5a1a2a'},col:'#c81a2a'});
 /* ---- UR (CH48–50) ---- */
 H('CH48','Ma Vương Thời Không','SR','F',['Trảm Thời Không','Cổng Dịch Chuyển Ma','Thời Không Hủy Diệt'],{sk:S1,hr:'#14141e',hs:7,ey:'#f2c14e',h:['crown','#f2c14e','#f43f5e'],o:['coat','#1a1424','#f2c14e','#f2c14e'],pa:'#14101c',bt:'#f2c14e',w:['bsword','#f2c14e','#ffffff'],x:{cape:'#5a1a3a',spark:1},col:'#f2c14e'});
 H('CH49','Nữ Thần Sáng Thế','SR','M',['Tia Sáng Khởi Nguyên','Hào Quang Sinh Mệnh','Sáng Thế Kỷ Nguyên'],{sk:S1,hr:'#a8f0ff',hs:2,ey:'#2a8ac8',h:['halo'],o:['dress','#ffffff','#38bdf8','#38bdf8'],pa:'#e8f8ff',bt:'#38bdf8',w:['staff','#38bdf8','#ffffff'],x:{wings:['angel','#d8f4ff'],blush:1,spark:1},col:'#38bdf8'});
 H('CH50','Chiến Thần Hỗn Mang','SR','R',['Hỗn Mang Trảm','Vũ Điệu Song Kiếm','Chaos Ragnarok'],{sk:S2,hr:'#fff0b0',hs:7,ey:'#f43f5e',h:['horns','#f4f4f4'],o:['armor','#1a2a6a','#f2c14e','#f43f5e'],pa:'#14204a',bt:'#f2c14e',w:['twin','#f43f5e','#ffe080'],x:{cape:'#f43f5e',wings:['bat','#38bdf8'],spark:1},col:'#f43f5e'});

 /* ================= BỘ VẼ SPRITE 26×26 ================= */
 const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 const mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
 const NOSH={eye:1,eyeh:1,mouth:1,blush:1,glass:0};
 const BAN={'0':'xxxxxxxx|x.x..x.x','1':'x.xx.xx.|........','2':'xxxxxxxx|xx....xx','3':'xxxxxxxx|x......x','4':'x.xxxx.x|........','5':'xxxxxxxx|x......x','6':'xxxxxxxx|xx....xx','7':'xx.xx.xx|x......x'};
 function grid(s){
  const g=Array.from({length:24},()=>Array(24).fill(null)),X=s.x||{},ht=s.h?s.h[0]:null,ot=s.o[0],wp=s.w?s.w[0]:null,hs=s.hs;
  const P=(x,y,m)=>{if(x>=0&&y>=0&&x<24&&y<24)g[y][x]=m},R=(x,y,w,h,m)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,m)};
  const pat=(str,y0)=>{str.split('|').forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='x')P(8+i,y0+j,'hair')})};
  /* --- lớp sau --- */
  if(X.cape){R(6,11,12,11,'cape');P(6,21,null);P(9,21,null);P(14,21,null);P(17,21,null)}
  if(X.wings){const rows=[[6,2,5],[7,1,5],[8,0,5],[9,0,5],[10,1,5],[11,1,5],[12,2,5],[13,3,5]],bat=X.wings[0]==='bat';
   rows.forEach(([y,a,b],i)=>{for(let x=a;x<=b;x++){if(bat&&((i===3&&x===2)||(i===5&&x===3)))continue;P(x,y-(bat?1:0),'wing');P(23-x,y-(bat?1:0),'wing')}});
   if(!bat){R(0,10,2,3,'wing');R(22,10,2,3,'wing')}}
  if(X.tail){R(2,17,4,2,'tail');P(1,16,'tail');P(2,15,'tail')}
  if(X.pack){R(17,11,5,9,'pack');P(17,11,null)}
  if(hs===2||hs===6)R(5,5,14,12,'hair'),P(5,16,null),P(18,16,null),P(5,15,null),P(18,15,null);
  if(hs===3){R(3,6,3,9,'hair');R(18,6,3,9,'hair');P(4,6,'acc');P(19,6,'acc')}
  if(hs===4){R(18,5,3,9,'hair');P(18,5,'acc')}
  if(ht==='hood')R(5,1,14,6,'hat'),R(5,6,3,8,'hat'),R(16,6,3,8,'hat');
  if(X.robot){R(7,1,10,1,'metal')}
  /* --- chân & giày --- */
  R(9,19,3,3,'pa');R(12,19,3,3,'pa');R(8,22,4,2,'bt');R(12,22,4,2,'bt');
  /* --- thân --- */
  const wide=ot==='robe'||ot==='mage'||ot==='monk';let sl=ot==='armor'?'metal':'top',hand=X.glove?'glove':'skin';
  if(ot==='tunic'){R(8,12,8,7,'top');R(11,13,2,5,'trim');R(8,17,8,1,'belt')}
  else if(ot==='vest'){R(8,12,8,7,'trim');R(8,12,2,7,'top');R(14,12,2,7,'top');R(8,17,8,1,'belt');sl='trim'}
  else if(ot==='robe'){R(7,12,10,10,'top');R(11,12,2,10,'trim');R(7,21,10,1,'trim');R(7,16,10,1,'belt')}
  else if(ot==='mage'){R(7,12,10,8,'top');R(11,12,2,8,'trim');R(7,19,10,1,'trim');R(7,16,10,1,'belt')}
  else if(ot==='armor'){R(8,12,8,7,'metal');R(10,13,4,3,'top');P(11,14,'trim');P(12,14,'trim');R(8,17,8,1,'belt');R(5,12,3,2,'metal');R(16,12,3,2,'metal');R(8,19,8,2,'top')}
  else if(ot==='dress'){R(8,12,8,4,'top');R(8,15,8,1,'belt');R(7,16,10,1,'top');R(6,17,12,1,'top');R(5,18,14,3,'top');R(5,20,14,1,'trim');if(s.o[4]==='apron')R(10,16,4,5,'trim')}
  else if(ot==='coat'){R(7,12,10,10,'top');R(11,13,2,9,'inner');R(7,12,10,1,'trim');R(7,17,10,1,'belt')}
  else if(ot==='gi'){R(8,12,8,6,'top');P(11,12,'skin');P(12,12,'skin');R(11,13,2,1,'skin');R(8,17,8,2,'belt');P(10,19,'belt');P(11,20,'belt');P(13,19,'belt')}
  else if(ot==='ninja'){R(8,12,8,7,'top');R(8,17,8,1,'trim')}
  else if(ot==='overall'){R(8,12,8,7,'trim');R(9,14,6,5,'top');R(9,12,1,2,'top');R(14,12,1,2,'top')}
  else if(ot==='pirate'){R(8,12,8,7,'top');R(10,12,4,6,'trim');R(8,17,8,1,'belt');P(11,17,'gold')}
  if(X.scarf){R(8,11,8,2,'scarf');R(15,13,2,4,'scarf')}
  /* --- tay --- */
  const sk0=(ot==='overall'||ot==='dress'||ot==='gi'&&false)?'skin':null;
  if(wide){R(5,12,3,6,'top');R(16,12,3,6,'top');R(5,17,3,1,'trim');R(16,17,3,1,'trim');R(6,18,2,1,hand);R(16,18,2,1,hand)}
  else{const a=ot==='overall'||ot==='dress'?'skin':sl;R(6,12,2,4,a);R(16,12,2,4,a);R(6,16,2,2,hand);R(16,16,2,2,hand);if(ot==='armor'){R(6,15,2,1,'metal');R(16,15,2,1,'metal')}}
  /* --- đầu --- */
  if(ht==='hood')R(8,4,8,2,'hat');
  R(7,5,10,7,'skin');P(7,11,null);P(16,11,null);
  if(hs===8||ht==='helm'||ht==='miner')R(6,4,12,1,'skin');
  if(!X.robot){R(8,7,2,3,'eye');P(8,7,'eyeh');R(14,7,2,3,'eye');P(14,7,'eyeh');P(11,10,'mouth');P(12,10,'mouth');if(X.blush){P(8,10,'blush');P(15,10,'blush')}}
  else{R(7,6,10,3,'lens');R(7,5,10,1,'metal');P(8,10,'metal');P(15,10,'metal');R(10,10,4,1,'dark');P(11,0,'metal');P(12,0,'lens')}
  if(X.beard){R(8,10,8,3,'beard');P(8,12,null);P(15,12,null);P(9,9,'beard');P(14,9,'beard')}
  /* --- tóc trước --- */
  if(hs!==8&&!X.robot&&ht!=='hood'){R(6,2,12,3,'hair');P(6,2,null);P(17,2,null);R(6,5,2,3,'hair');R(16,5,2,3,'hair');pat(BAN[hs]||BAN[0],5)}
  if(ht==='hood'&&!X.robot){R(8,5,8,1,'hair')}
  if(hs===1)[[7,1],[9,1],[12,1],[14,1],[16,1],[10,0],[13,0]].forEach(p=>P(p[0],p[1],'hair'));
  if(hs===7){[[7,1],[9,1],[12,1],[14,1],[16,1],[10,0],[13,0],[5,4],[5,5],[18,4],[18,5],[6,1],[17,1]].forEach(p=>P(p[0],p[1],'hair'))}
  if(hs===2||hs===6){R(6,8,2,7,'hair');R(16,8,2,7,'hair')}
  if(hs===5){R(10,0,4,2,'hair')}
  if(hs===3){R(6,8,1,3,'hair');R(17,8,1,3,'hair')}
  if(X.robot){R(8,1,2,1,'metal');R(14,1,2,1,'metal')}
  /* --- mũ / phụ kiện đầu --- */
  const hc=s.h;
  if(ht==='wiz'){R(3,4,18,1,'hat');R(7,3,10,1,'hat2');R(8,2,8,1,'hat');R(9,1,6,1,'hat');R(10,0,4,1,'hat');P(14,0,'hat')}
  else if(ht==='band'){R(6,4,12,1,'hat');P(18,4,'hat');P(19,5,'hat');P(19,6,'hat')}
  else if(ht==='helm'){R(6,1,12,4,'metal');R(7,0,10,1,'metal');R(6,5,2,3,'metal');R(16,5,2,3,'metal');R(11,5,2,3,'metal');R(11,0,2,1,'hat');P(12,1,'hat')}
  else if(ht==='straw'){R(3,3,18,2,'hat');R(7,1,10,2,'hat');R(7,3,10,1,'hat2')}
  else if(ht==='crown'){R(7,1,10,1,'gold');P(7,0,'gold');P(10,0,'gold');P(13,0,'gold');P(16,0,'gold');P(12,1,'hat2')}
  else if(ht==='tiara'){R(8,1,8,1,'gold');P(11,0,'gold');P(12,0,'hat2')}
  else if(ht==='halo'){R(8,0,8,1,'gold');P(7,1,'gold');P(16,1,'gold')}
  else if(ht==='horns'){R(6,1,2,2,'hat');P(5,0,'hat');R(16,1,2,2,'hat');P(18,0,'hat')}
  else if(ht==='wolf'){R(6,0,2,3,'hair');R(16,0,2,3,'hair');P(7,1,'inner');P(16,1,'inner')}
  else if(ht==='mask'){R(8,10,8,2,'hat');R(7,4,10,1,'hat');P(18,4,'hat');P(19,5,'hat')}
  else if(ht==='goggles'){R(7,4,10,2,'dark');R(8,4,3,2,'glass');R(13,4,3,2,'glass')}
  else if(ht==='bandana'){R(6,3,12,2,'hat');P(18,4,'hat');P(19,5,'hat');P(19,6,'hat')}
  else if(ht==='miner'){R(6,1,12,3,'hat');R(7,0,10,1,'hat');R(11,1,2,2,'glass');R(5,4,14,1,'hat2')}
  else if(ht==='feather'){R(6,2,12,3,'hat');R(5,4,14,1,'hat');P(17,1,'hat2');P(17,2,'hat2');P(18,0,'hat2')}
  /* --- thú cưng --- */
  if(X.pet==='slime'){R(18,19,5,4,'slime');P(18,19,null);P(22,19,null);P(19,20,'eye');P(21,20,'eye')}
  if(X.pet==='bunny'){R(18,19,4,3,'bunnyb');R(18,16,1,3,'bunnyb');R(20,16,1,3,'bunnyb');P(19,20,'eye')}
  /* --- vũ khí --- */
  switch(wp){
   case'sword':R(19,6,2,10,'w1');P(19,5,'w1');R(17,15,6,1,'gold');R(19,16,2,3,'wood');break;
   case'bsword':R(19,2,3,14,'w1');P(20,1,'w1');R(18,15,5,2,'gold');R(20,17,1,3,'wood');R(20,4,1,8,'w2');break;
   case'katana':R(20,4,1,12,'w1');P(20,3,'w1');R(18,15,5,1,'gold');R(20,16,1,3,'wood');break;
   case'staff':R(20,4,1,18,'wood');R(19,1,3,3,'w1');P(20,2,'w2');P(20,0,'w2');break;
   case'wand':R(19,11,1,7,'wood');R(18,9,3,2,'w1');P(19,8,'w2');break;
   case'bow':R(3,6,1,12,'wood');P(4,5,'wood');P(4,18,'wood');R(5,6,1,12,'string');break;
   case'gun':R(16,15,7,1,'metal');R(15,16,3,2,'wood');P(22,14,'w1');R(17,14,2,1,'w2');break;
   case'shield':R(2,12,5,8,'w1');R(3,14,3,4,'w2');P(2,12,null);P(6,12,null);P(2,19,null);P(6,19,null);break;
   case'axe':R(20,6,1,14,'wood');R(17,5,4,4,'w1');P(16,6,'w1');break;
   case'hoe':R(20,5,1,16,'wood');R(17,5,4,1,'w1');P(17,6,'w1');break;
   case'pick':R(20,6,1,15,'wood');R(16,5,8,1,'w1');P(16,6,'w1');P(23,6,'w1');break;
   case'hammer':R(20,7,1,13,'wood');R(17,4,6,4,'w1');break;
   case'dagger2':R(19,13,1,5,'w1');R(18,17,3,1,'gold');R(4,13,1,5,'w1');R(3,17,3,1,'gold');break;
   case'twin':R(19,8,1,9,'w1');R(18,16,3,1,'gold');R(4,8,1,9,'w1');R(3,16,3,1,'gold');if(s.w[2]){P(19,7,'w2');P(4,7,'w2')}break;
   case'scythe':R(20,2,1,20,'wood');R(14,1,7,1,'w1');R(13,2,2,2,'w1');P(13,4,'w1');break;
   case'spear':R(20,3,1,19,'wood');P(20,0,'w1');R(19,1,3,2,'w1');break;
   case'fan':R(17,12,6,4,'w1');R(18,13,4,1,'w2');R(19,16,1,3,'wood');break;
   case'lute':R(16,14,6,5,'wood');R(18,16,2,2,'dark');R(21,8,1,7,'wood');R(20,7,3,2,'w1');break;
   case'book':R(16,13,5,6,'w1');R(17,14,3,1,'w2');R(17,16,3,1,'w2');break;
   case'flask':R(18,14,4,5,'w1');R(19,12,2,2,'glass');P(19,11,'wood');break;
   case'tray':R(15,14,8,1,'metal');R(18,12,3,2,'w1');break;
   case'fist':R(5,16,3,3,'w1');R(16,16,3,3,'w1');break;
   case'orb':R(18,10,4,4,'w1');P(19,11,'w2');R(19,14,2,3,'string');break;
  }
  if(X.spark){[[2,3],[21,5],[1,14],[22,17],[3,21]].forEach(p=>P(p[0],p[1],'spark'))}
  return g}
 function pal(s,tier){const X=s.x||{},o=s.o,h=s.h||[],w=s.w||[];
  const p={skin:s.sk,hair:s.hr,eye:s.ey||'#2a2a4a',eyeh:'#ffffff',mouth:'#a8504a',blush:'#ff9a9a',top:o[1],trim:o[2]||o[1],belt:o[3]||'#6b4423',inner:o[2]||o[1],pa:s.pa,bt:s.bt,
   metal:'#b9c3d3',gold:'#f2c14e',wood:'#8a5a36',dark:'#2a2230',glass:'#9ae8ff',lens:'#58f0ff',string:'#e8e0c8',hat:h[1]||'#888',hat2:h[2]||'#ccc',w1:w[1]||'#c8d0dc',w2:w[2]||'#ffffff',
   cape:X.cape||'#444',wing:X.wings?X.wings[1]:'#fff',tail:X.tail||'#888',scarf:X.scarf||'#d83a3a',glove:X.glove||'#9aa4b4',slime:'#58d868',bunnyb:'#f4f0e8',beard:X.beard||'#eee',pack:X.pack||'#8a5a30',spark:TIERC[tier]};
  if(s.h&&s.h[0]==='helm')p.metal=h[1];if(s.h&&s.h[0]==='miner')p.hat=h[1];
  if(X.robot){p.metal=s.hr;p.skin='#6a7282'}
  if(o[0]==='armor'&&!X.robot&&h[0]!=='helm')p.metal=o[1];
  return p}
 const cache={},portCache={};
 function sprite(id){if(cache[id])return cache[id];const hd=ALL[id];if(!hd)return null;return cache[id]=render(hd)}
 function render(hd){const s=hd.sp,G=grid(s),pl=pal(s,hd.t),cv=document.createElement('canvas');cv.width=cv.height=26;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const at=(x,y)=>{if(x<0||y<0||x>=24||y>=24)return null;const v=G[y][x];return v&&NOSH[v]!==undefined?'skin':v};
  for(let y=0;y<24;y++)for(let x=0;x<24;x++){const m=G[y][x];if(!m)continue;const c=pl[m]||'#f0f';let col=c;
   if(NOSH[m]===undefined){const up=at(x,y-1),lf=at(x-1,y),dn=at(x,y+1),rt=at(x+1,y);
    if(up!==m||lf!==m)col=mixc(c,'#ffffff',.3);else if(dn!==m||rt!==m)col=mixc(c,'#1a1030',.34)}
   g.fillStyle=col;g.fillRect(x+1,y+1,1,1)}
  /* viền mực 1px quanh sprite */
  const d=g.getImageData(0,0,26,26),A=d.data,fil=(x,y)=>x>=0&&y>=0&&x<26&&y<26&&A[(y*26+x)*4+3]>0,ink=[];
  for(let y=0;y<26;y++)for(let x=0;x<26;x++)if(!fil(x,y)&&(fil(x+1,y)||fil(x-1,y)||fil(x,y+1)||fil(x,y-1)))ink.push([x,y]);
  g.fillStyle=INK;ink.forEach(p=>g.fillRect(p[0],p[1],1,1));
  /* tia sáng bậc cao (ngoài viền) */
  if(hd.t==='SSR'||hd.t==='UR'){const sp=hd.t==='UR'?[[1,2],[24,4],[0,13],[25,16],[2,24],[23,24],[12,0],[0,6]]:[[1,3],[24,6],[0,15],[25,19]];sp.forEach((p,i)=>{g.fillStyle=i%2&&hd.t==='UR'?'#38BDF8':TIERC[hd.t];g.fillRect(p[0],p[1],1,1)})}
  return cv}
 /* vẽ vào canvas bất kỳ: (x,y) = giữa chân. h = chiều cao mong muốn, scale nguyên để giữ pixel sắc nét */
 function draw(g,id,x,y,h,flip,alpha){const cv=sprite(id);if(!cv)return false;const s=Math.max(1,Math.round(h/22)),w=26*s,bob=Math.round(Math.sin(performance.now()/1000*4)*s*.5);
  g.save();g.globalAlpha=alpha==null?1:alpha;g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1);g.drawImage(cv,-w/2,-w+s+bob,w,w);g.restore();return true}
 /* ảnh chân dung (data URL) có nền hào quang theo bậc */
 function portrait(id){if(portCache[id])return portCache[id];const hd=ALL[id],cv=sprite(id);if(!cv)return'';const S=6,c=document.createElement('canvas');c.width=c.height=26*S;const g=c.getContext('2d');
  const gr=g.createRadialGradient(c.width/2,c.height*.55,6,c.width/2,c.height*.55,c.width*.62);gr.addColorStop(0,TIERC[hd.t]+'99');gr.addColorStop(1,TIERC[hd.t]+'00');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);
  g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,c.width,c.height);return portCache[id]=c.toDataURL('image/png')}

 /* ================= 10 NPC THẾ GIỚI MỞ (NPC01–NPC10) — cùng bộ vẽ 26×26 ================= */
 const NPCS={},NPC_CACHE={};
 const NP=(look,id,n,sp)=>{NPCS[look]={id,n,t:'N',sp}};
 NP('elder','NPC01','Trưởng Làng Eldrin',{sk:S2,hr:'#e8e8f0',hs:0,ey:'#4a3a8a',h:['wiz','#7a3ab8','#f2c14e'],o:['robe','#7a3ab8','#f4f4f4','#f2c14e'],pa:'#4a2a7a',bt:'#3a2a4a',w:['staff','#58e8ff','#ffffff'],x:{beard:'#f4f4fa'}});
 NP('shop','NPC02','Thương Nhân Lữ Hành',{sk:S1,hr:'#8a4a2a',hs:0,ey:'#2a3a1a',h:['feather','#d83a3a','#f4f4f4'],o:['coat','#3a9a4a','#e8e0c0','#5a3a1a'],pa:'#4a4a3a',bt:'#4a3020',w:['flask','#ff4a5a'],x:{pack:'#8a5a30'}});
 NP('npc03','NPC03','Thợ Rèn Vũ Khí',{sk:S3,hr:'#2a2a2a',hs:0,ey:'#1a1a1a',h:['band','#f4f4f4'],o:['vest','#5a3a2a','#8a5a3a','#3a2a1a'],pa:'#3a3a4a',bt:'#2a1a10',w:['hammer','#9aa4b4'],x:{glove:'#6a4a2a'}});
 NP('npc04','NPC04','Nữ Tu Sĩ Đền Thờ',{sk:S1,hr:'#58b8f0',hs:2,ey:'#2a6aa8',h:['tiara','#f2c14e','#58e8a0'],o:['robe','#f4f8ff','#4aa0e8','#f2c14e'],pa:'#e0e8f0',bt:'#a08050',w:['staff','#58e8a0','#ffffff'],x:{blush:1}});
 NP('npc05','NPC05','Nhà Chiêm Tinh Gacha',{sk:S1,hr:'#a84ad8',hs:2,ey:'#e8e0ff',h:['wiz','#2a3a9a','#f2c14e'],o:['mage','#2a3a9a','#f2c14e','#f2c14e'],pa:'#1a2a6a',bt:'#1a1a3a',w:['orb','#58e8ff','#ffffff'],x:{blush:1,spark:1}});
 NP('npc06','NPC06','Vệ Binh Biên Giới',{sk:S2,hr:'#e8c860',hs:0,ey:'#2a2a3a',h:['helm','#9aa4b4','#c83a3a'],o:['armor','#3a6ac0','#e8e8f0','#4a4a5a'],pa:'#2a3a6a',bt:'#2a2a3a',w:['spear','#c8d0dc']});
 NP('npc07','NPC07','Hội Trưởng Tiền Thưởng',{sk:S2,hr:'#d82a2a',hs:7,ey:'#2a1a1a',h:['bandana','#1a1a1a'],o:['coat','#a81a1a','#2a2a2a','#2a2a2a'],pa:'#2a2a3a',bt:'#1a1a1a',w:['sword','#d8dce4']});
 NP('npc08','NPC08','Thiếu Nữ Làng Khởi Nguyên',{sk:S1,hr:'#f0932a',hs:3,ey:'#5a3a1a',o:['dress','#f08a2a','#ffffff','#ffffff','apron'],pa:'#f08a2a',bt:'#6a4a2a',x:{blush:1}});
 NP('npc09','NPC09','Thuyền Trưởng Bến Cảng',{sk:S3,hr:'#5a3a2a',hs:0,ey:'#1a1a2a',h:['straw','#2a4a9a','#f2c14e'],o:['coat','#2a4a9a','#f2c14e','#f2c14e'],pa:'#2a3a5a',bt:'#2a1a10',w:['wand','#f2c14e','#58e8ff'],x:{beard:'#4a2a1a'}});
 NP('npc10','NPC10','Nhà Nghiên Cứu Quái Vật',{sk:S1,hr:'#6ad04a',hs:7,ey:'#1a3a0a',h:['goggles','#3a3a3a'],o:['coat','#f4f4f4','#3aa868','#3aa868'],pa:'#3a4a3a',bt:'#3a2a1a',w:['book','#3aa868','#f2c14e'],x:{blush:1}});
 const npcSprite=k=>NPC_CACHE[k]||(NPCS[k]?(NPC_CACHE[k]=render(NPCS[k])):null);
 function drawNpc(g,k,x,y,h){const cv=npcSprite(k);if(!cv)return false;const s=Math.max(1,Math.round(h/22)),w=26*s,bob=Math.round(Math.sin(performance.now()/1000*2+k.length)*s*.4);
  g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));g.drawImage(cv,-w/2,-w+s+bob,w,w);g.restore();return true}
 /* ================= DỮ LIỆU ĐĂNG KÝ ================= */
 const ALL={},ORDER=[];
 L.forEach((h,i)=>{ALL[h.id]=h;ORDER.push(h.id)});
 const chars=L.map((h,i)=>({id:h.id,n:h.n,role:ROLE[h.c]+' · '+h.t,col:h.sp.col||TIERC[h.t],hp:1000,spd:+(SPD[h.c]+({N:0,R:.03,SR:.06,SSR:.1,UR:.15})[h.t]).toFixed(2),jmp:7.2,pw:+(TIERPW[h.t]*(1+((i*7)%5-2)*.015)).toFixed(3),fr:'CHAOSWARS',
  sk:{s1:h.sk[0],s2:h.sk[1],ult:h.sk[2]},ic:{s1:ICO[h.c][0],s2:ICO[h.c][1],ult:ICO[h.c][2]},tier:h.t,rc:h.c}));
 const byId={};chars.forEach(c=>byId[c.id]=c);
 const TIERS={N:[],R:[],SR:[],SSR:[],UR:[]};L.forEach(h=>TIERS[h.t].push(h.id));
 /* sao: 1★→5★ bằng mảnh trùng. Cần 1,2,3,4 mảnh cho mỗi bậc sao. Mỗi sao +12% HP/ATK (xử lý ở stats() của rpg-mode) */
 const NEED=[0,1,2,3,4];
 /* Tướng PvP trong gacha (id trong characters.js): UR 3 tướng (UP Tohka), SSR 7 tướng. Chỉnh danh sách tại đây. */
 const PVP_POOL={UR:['tohka','gojo','rimuru'],SSR:['kurumi','milim','veldora','yuji','megumi','kirito','asuna']};
 function shard(m){const st=m.star||1;if(st>=5)return{maxed:true,star:5};m.sh=(m.sh||0)+1;let up=false;
  while((m.star||1)<5&&m.sh>=NEED[(m.star||1)]){m.sh-=NEED[(m.star||1)];m.star=(m.star||1)+1;up=true}
  const st2=m.star||1;return{up,star:st2,have:m.sh,need:st2>=5?0:NEED[st2],maxed:false}}
 const stars=m=>'★'.repeat(m&&m.star||1);
 /* cắm vào dữ liệu game */
 function install(){
  const D=typeof RPG_DATA!=='undefined'?RPG_DATA:null;if(!D)return false;
  for(const c of chars)D.charClass[c.id]=CLS[c.rc];
  const G=typeof RPG_GACHA!=='undefined'?RPG_GACHA:null;
  /* 50 tướng ChaosWars chỉ ở N / R / SR. SSR & UR dành riêng cho tướng PvP (nhân vật anime thật). */
  if(G&&G.cfg){const T=G.cfg.tiers;['N','R','SR'].forEach(t=>{if(T[t])T[t].pool=TIERS[t].slice()});
   if(T.SSR)T.SSR.pool=PVP_POOL.SSR.slice();if(T.UR){T.UR.pool=PVP_POOL.UR.slice();T.UR.up=['tohka']}
   if(D.gacha)D.gacha.tiers=T}
  if(D.gacha)D.gacha.starters=['CH01','CH03','CH04','CH05','CH07'];
  return true}
 install();
 /* gacha nạp sau rpg-data: thử lại tới khi RPG_GACHA sẵn sàng (tối đa ~5s) */
 if(typeof RPG_GACHA==='undefined'||!RPG_GACHA.cfg){let n=0;const iv=setInterval(()=>{if((typeof RPG_GACHA!=='undefined'&&RPG_GACHA.cfg)||++n>100){clearInterval(iv);install()}},50)}
 const st=document.createElement('style');st.textContent='.pxh{image-rendering:pixelated}';document.head.appendChild(st);
 return{npcSprite,drawNpc,hasNpc:k=>!!NPCS[k],NPCS,list:L,all:ALL,chars:()=>chars,get:id=>byId[id],has:id=>!!ALL[id],sprite,draw,portrait,shard,stars,TIERC,ROLE,install,NEED}
})();
window.RPG_HEROES=RPG_HEROES;
