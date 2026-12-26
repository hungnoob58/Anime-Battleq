'use strict';
/* ===== RPG MODE 8.0 — DATA/CONFIG (không có logic) =====
 Mọi con số cân bằng RPG nằm ở đây. Không đụng tới chỉ số chế độ đối kháng. */
const RPG_DATA={
 ver:1,maxLv:60,goldCap:999999999,
 expNeed:lv=>Math.round(28*Math.pow(lv,1.55)),          // EXP cần để lên cấp lv -> lv+1
 stat:{hpPerLv:.06,atkPerLv:3,defPerLv:1.2,critBase:.05,critCap:.4,spdCap:1.25,defK:150,drCap:.6},
 rarity:[{n:'Thường',c:'#c8c8d4'},{n:'Hiếm',c:'#4aa8ff'},{n:'Sử Thi',c:'#b27cff'},{n:'Huyền Thoại',c:'#ffd24a'}],
 items:{
  w_rust:{n:'Kiếm Gỉ',t:'w',r:0,s:{atk:6},val:20,d:'Thanh kiếm cũ nhặt trong rừng.'},
  w_soul:{n:'Kiếm Linh Hồn',t:'w',r:1,s:{atk:14},val:90,d:'Rèn từ mảnh hồn trong rừng cổ.'},
  w_club:{n:'Chùy Goblin',t:'w',r:1,s:{atk:17,spd:-.02},val:110,d:'Nặng, đánh đau.'},
  w_ice:{n:'Kiếm Băng Giá',t:'w',r:2,s:{atk:30,crit:.03},val:420,d:'Lạnh buốt tay người cầm.'},
  w_void:{n:'Lưỡi Hư Vô',t:'w',r:3,s:{atk:55,crit:.05},val:1500,d:'Cắt qua cả ánh sáng.'},
  a_leather:{n:'Giáp Da',t:'a',r:0,s:{def:5,hp:40},val:25,d:'Giáp da cơ bản.'},
  a_forest:{n:'Áo Choàng Rừng',t:'a',r:1,s:{def:10,hp:90},val:100,d:'Dệt từ sợi cây linh.'},
  a_knight:{n:'Giáp Kỵ Sĩ',t:'a',r:2,s:{def:22,hp:180},val:450,d:'Giáp thép của kỵ sĩ sa ngã.'},
  a_dark:{n:'Giáp Hắc Ám',t:'a',r:3,s:{def:36,hp:320},val:1600,d:'Tím đen, cứng hơn đá.'},
  x_ring:{n:'Nhẫn Gió',t:'x',r:0,s:{spd:.04},val:30,d:'Nhẹ chân hơn một chút.'},
  x_amulet:{n:'Bùa May Mắn',t:'x',r:1,s:{crit:.04},val:100,d:'Tăng tỉ lệ chí mạng.'},
  x_boots:{n:'Giày Tuyết',t:'b',r:2,s:{spd:.08,def:4},val:380,d:'Đi trên băng không trượt.'},
  x_crown:{n:'Vương Miện Ma',t:'x',r:3,s:{crit:.08,atk:12},val:1400,d:'Của kẻ từng cai trị tháp.'},
  b_cloth:{n:'Giày Vải',t:'b',r:0,s:{spd:.03,def:2},val:25,d:'Giày vải bền, nhẹ chân.'},
  b_swift:{n:'Giày Tốc Hành',t:'b',r:2,s:{spd:.1,def:3},val:360,d:'Chạy nhanh như gió.'},
  ticket:{n:'Vé Triệu Hồi',t:'ticket',r:2,val:0,d:'Dùng để quay Gacha nhân vật.'},
  potion:{n:'Thuốc Hồi Phục',t:'potion',r:0,val:15,d:'Hồi 40% HP cho cả đội (dùng giữa các đợt).'},
  stone:{n:'Đá Nâng Cấp',t:'stone',r:1,val:40,d:'Nâng trang bị thêm +1 (tối đa +5).'},
  m_core:{n:'Ma Thạch',t:'mat',r:0,val:8,d:'Nguyên liệu từ Ma Vật.'},
  m_fang:{n:'Nanh Ma Thú',t:'mat',r:0,val:12,d:'Nguyên liệu từ Ma Thú.'},
  m_mana:{n:'Tinh Thể Phép',t:'mat',r:1,val:16,d:'Nguyên liệu từ Ma Pháp Sư.'},
  m_horn:{n:'Sừng Thủ Lĩnh',t:'mat',r:2,val:120,d:'Nguyên liệu Boss rừng.'},
  m_boss:{n:'Mảnh Lõi Boss',t:'mat',r:2,val:150,d:'Nguyên liệu Boss, dùng để chế tạo đồ hiếm.'}
 },
 /* ===== Lớp nhân vật & bộ kỹ năng trận bàn cờ =====
  Mỗi nhân vật thuộc 1 lớp; tên kỹ năng lấy từ chiêu thật của nhân vật (s1/s2/s3/ult), cơ chế lấy từ mẫu của lớp.
  a: nhân với ATK, hp: nhân HP, mov: bước đi mỗi lượt, mp: MP gốc. Mỗi kỹ năng: rng=tầm, area=r (bán kính ô vuông), m=hệ số, mp=tiêu hao, t=dmg|heal|buff|guard */
 classes:{
  fighter:{n:'Cận chiến',a:1.0,hp:1.0,mov:3,mp:70,k:[{k:'atk',rng:1,m:1.0,mp:0},{k:'s1',rng:1,m:1.7,mp:10},{k:'s2',rng:2,m:1.5,mp:14},{k:'ult',rng:2,area:1,m:2.4,en:100}]},
  tank:{n:'Đỡ đòn',a:.8,hp:1.45,mov:2,mp:60,k:[{k:'atk',rng:1,m:.9,mp:0},{k:'s1',rng:0,m:0,mp:8,t:'guard'},{k:'s2',rng:0,area:1,m:1.2,mp:14,self:1},{k:'ult',rng:0,area:1,m:2.0,en:100,self:1}]},
  rogue:{n:'Sát thủ',a:1.1,hp:.85,mov:4,mp:70,k:[{k:'atk',rng:1,m:1.0,mp:0},{k:'s1',rng:3,m:1.8,mp:12},{k:'s2',rng:1,m:1.4,mp:12,hits:2},{k:'ult',rng:3,m:3.4,en:100}]},
  archer:{n:'Xạ thủ',a:1.0,hp:.85,mov:3,mp:80,k:[{k:'atk',rng:3,m:.9,mp:0},{k:'s1',rng:4,m:1.6,mp:10},{k:'s2',rng:3,area:1,m:1.15,mp:16,cross:1},{k:'ult',rng:4,area:1,m:2.4,en:100}]},
  mage:{n:'Pháp sư',a:1.15,hp:.75,mov:2,mp:110,k:[{k:'atk',rng:3,m:.8,mp:0},{k:'s1',rng:4,m:1.6,mp:12},{k:'s2',rng:4,area:1,m:1.2,mp:20},{k:'ult',rng:5,area:1,m:2.8,en:100}]},
  support:{n:'Hỗ trợ',a:.8,hp:.9,mov:3,mp:100,k:[{k:'atk',rng:2,m:.8,mp:0},{k:'s1',rng:3,m:1.4,mp:12,t:'heal'},{k:'s2',rng:0,m:.25,mp:16,t:'buff',all:1},{k:'ult',rng:0,m:2.0,en:100,t:'heal',all:1}]}
 },
 charClass:{xiaoshi:'rogue',luguang:'mage',qiaoling:'tank',tianchen:'mage',tianxi:'rogue',doraemon:'support',nobita:'archer',kirito:'fighter',asuna:'support',gojo:'mage',yuji:'fighter',megumi:'mage',tohka:'fighter',kurumi:'archer',rimuru:'mage',milim:'fighter',veldora:'tank',noko:'fighter',torako:'rogue',anko:'archer',meme:'tank',neko:'rogue'},
 /* ===== Quái thường (chỉ cho RPG, không vào roster đối kháng). mov=bước đi, rng=tầm đánh ===== */
 enemies:{
  slime:{n:'Slime Xanh Thảo Nguyên',kind:'MN01',col:'#4ec24a',hp:120,atk:24,def:4,spd:1.0,mov:2,rng:1,ai:'melee',exp:10,gold:[3,7],drops:[['m_core',.4],['potion',.06],['w_rust',.04],['a_leather',.04]]},
  goblin:{n:'Goblin Trinh Sát',kind:'MN03',col:'#6fbf4a',hp:100,atk:30,def:6,spd:1.9,mov:3,rng:1,ai:'melee',exp:12,gold:[4,9],drops:[['m_core',.3],['x_ring',.05],['w_club',.04],['potion',.07]]},
  archer:{n:'Goblin Cung Thủ',kind:'MN04',col:'#2f7a8a',hp:90,atk:38,def:3,spd:1.4,mov:2,rng:3,ai:'ranged',exp:20,gold:[7,14],drops:[['m_mana',.4],['x_amulet',.04],['potion',.07]]},
  wolf:{n:'Sói Hoang Rừng Sâu',kind:'MN07',col:'#7a8498',hp:150,atk:36,def:8,spd:2.1,mov:4,rng:1,ai:'melee',exp:16,gold:[6,12],drops:[['m_fang',.4],['a_leather',.05],['potion',.06]]},
  shroom:{n:'Nấm Độc Đầm Lầy',kind:'MN08',col:'#9a3ac0',hp:200,atk:32,def:10,spd:.9,mov:2,rng:1,ai:'melee',exp:24,gold:[8,15],drops:[['m_mana',.35],['potion',.1]]},
  bat:{n:'Dơi Hút Máu Đêm',kind:'MN06',col:'#7a3ab8',hp:70,atk:22,def:2,spd:2.5,mov:4,rng:1,ai:'melee',exp:10,gold:[3,8],drops:[['m_fang',.3],['potion',.05]]},
  skeleton:{n:'Bộ Xương Kiếm Sĩ',kind:'MN05',col:'#e8e4d4',hp:140,atk:34,def:12,spd:1.3,mov:2,rng:1,ai:'melee',exp:18,gold:[7,13],drops:[['m_core',.3],['a_forest',.05],['w_soul',.05],['potion',.07]]},
  fireslime:{n:'Slime Lửa Núi Lửa',kind:'MN02',col:'#e8402a',hp:200,atk:48,def:10,spd:1.1,mov:2,rng:1,ai:'melee',exp:34,gold:[12,24],drops:[['m_core',.4],['potion',.1]]},
  imp:{n:'Tiểu Quỷ Lửa (Imp)',kind:'MN09',col:'#e83a2a',hp:190,atk:56,def:12,spd:1.8,mov:3,rng:2,ai:'ranged',exp:36,gold:[14,26],drops:[['m_mana',.35],['x_ring',.05],['potion',.1]]},
  icesprite:{n:'Tinh Linh Băng Giá',kind:'MN10',col:'#7ad8ff',hp:160,atk:60,def:8,spd:1.5,mov:2,rng:3,ai:'ranged',exp:38,gold:[14,26],drops:[['m_mana',.4],['x_amulet',.05],['potion',.1]]},
  orc:{n:'Chiến Binh Orc Khổng Lồ',kind:'MN11',col:'#5a9a3a',hp:560,atk:66,def:22,spd:1.0,mov:2,rng:1,ai:'melee',exp:64,gold:[24,40],drops:[['m_core',.4],['a_knight',.05],['potion',.14]]},
  scorpion:{n:'Bọ Cạp Hẻm Núi',kind:'MN23',col:'#c05a2a',hp:420,atk:72,def:24,spd:1.4,mov:3,rng:1,ai:'melee',exp:70,gold:[26,44],drops:[['m_core',.4],['a_knight',.04],['potion',.12]]},
  crab:{n:'Cua Cát Càng Đỏ',kind:'MN17',col:'#e8643a',hp:140,atk:30,def:14,spd:1.0,mov:2,rng:1,ai:'melee',exp:14,gold:[5,10],drops:[['m_core',.3],['potion',.07]]},
  jelly:{n:'Sứa Ngọc Dạ Quang',kind:'MN18',col:'#c58aff',hp:110,atk:40,def:4,spd:1.3,mov:2,rng:3,ai:'ranged',exp:22,gold:[8,14],drops:[['m_mana',.4],['potion',.08]]},
  scarecrow:{n:'Bù Nhìn Lúa Mì',kind:'MN19',col:'#c8a050',hp:210,atk:34,def:12,spd:1.0,mov:2,rng:1,ai:'melee',exp:26,gold:[9,16],drops:[['m_core',.35],['potion',.1]]},
  bee:{n:'Ong Thợ Khổng Lồ',kind:'MN20',col:'#ffd23a',hp:90,atk:36,def:4,spd:2.3,mov:4,rng:1,ai:'melee',exp:20,gold:[6,12],drops:[['m_fang',.3],['potion',.06]]},
  frog:{n:'Ếch Độc Đầm Lầy',kind:'MN21',col:'#4ab84a',hp:320,atk:50,def:16,spd:1.1,mov:2,rng:2,ai:'ranged',exp:44,gold:[16,28],drops:[['m_mana',.35],['potion',.1]]},
  snake:{n:'Rắn Đầm Lục Độc',kind:'MN22',col:'#6a9a3a',hp:260,atk:58,def:12,spd:1.7,mov:3,rng:1,ai:'melee',exp:46,gold:[16,28],drops:[['m_fang',.4],['potion',.1]]},
  golem:{n:'Người Đá Golem Cổ Đại',kind:'MN12',col:'#8a96a8',hp:480,atk:56,def:34,spd:.7,mov:1,rng:1,ai:'melee',exp:56,gold:[20,36],drops:[['m_mana',.3],['a_knight',.04],['x_boots',.04],['potion',.12]]}
 },
 /* ===== Boss: telegraph = các ô bị đánh ở LƯỢT SAU của boss -> người chơi có thể né/đổi chỗ =====
  pat: kiểu đòn (slam: 3x3 quanh 1 đồng minh, line: cả hàng của 1 đồng minh, col: cả cột, cross: dấu cộng 5x5). Giai đoạn theo % HP */
 bosses:{
  chief:{n:'Vua Slime Hoàng Kim',kind:'MN14',col:'#ffd23a',hp:700,atk:34,def:12,spd:1.2,mov:2,rng:1,ai:'boss',exp:260,gold:[120,160],pat:['slam','line'],minion:'slime',first:[['ticket',3],['m_horn',1],['w_soul',1],['stone',2],['potion',3]],drops:[['m_horn',.6],['stone',.5],['w_club',.2],['potion',.5]]},
  knight:{n:'Kỵ Sĩ Tử Vong Hắc Ám',kind:'MN13',col:'#6a2ab0',hp:1100,atk:46,def:24,spd:1.2,mov:2,rng:1,ai:'boss',exp:620,gold:[260,340],pat:['line','col','slam'],minion:'skeleton',first:[['ticket',5],['a_knight',1],['stone',3],['potion',4]],drops:[['m_boss',.6],['a_knight',.15],['stone',.5]]},
  queen:{n:'Hỏa Ngục Ma Vương',kind:'MN15',col:'#d83a2a',hp:1500,atk:58,def:24,spd:1.4,mov:2,rng:3,ai:'boss',exp:1050,gold:[420,520],pat:['cross','col','slam'],minion:'imp',first:[['ticket',8],['w_ice',1],['stone',4],['potion',5]],drops:[['m_boss',.7],['w_ice',.15],['stone',.6]]},
  crabking:{n:'Cua Hoàng Đại Dương',kind:'MN25',col:'#f2b13a',hp:820,atk:38,def:16,spd:1.2,mov:2,rng:1,ai:'boss',exp:340,gold:[140,190],pat:['slam','line'],minion:'crab',first:[['ticket',3],['stone',2],['potion',3]],drops:[['m_boss',.5],['stone',.5],['potion',.5]]},
  scarecrow_lord:{n:'Bù Nhìn Chúa Tể',kind:'MN26',col:'#c81a1a',hp:1000,atk:44,def:18,spd:1.3,mov:2,rng:2,ai:'boss',exp:480,gold:[200,260],pat:['line','col','slam'],minion:'bee',first:[['ticket',4],['stone',3],['potion',4]],drops:[['m_boss',.55],['stone',.5],['potion',.5]]},
  frogking:{n:'Ếch Hoàng Độc Vương',kind:'MN27',col:'#7a3ab8',hp:1500,atk:54,def:24,spd:1.3,mov:2,rng:2,ai:'boss',exp:880,gold:[320,420],pat:['cross','col','slam'],minion:'frog',first:[['ticket',6],['stone',4],['potion',5]],drops:[['m_boss',.6],['stone',.55],['potion',.5]]},
  scorpking:{n:'Bọ Cạp Chúa Hẻm Núi',kind:'MN28',col:'#ff3a3a',hp:1900,atk:66,def:28,spd:1.5,mov:3,rng:1,ai:'boss',exp:1500,gold:[560,700],pat:['cross','line','slam'],minion:'scorpion',first:[['ticket',8],['stone',5],['potion',6]],drops:[['m_boss',.7],['stone',.6],['potion',.5]]},
  lord:{n:'Hắc Long Hỗn Mang',kind:'MN16',col:'#7a3ab8',hp:2200,atk:72,def:30,spd:1.5,mov:2,rng:2,ai:'boss',exp:2100,gold:[800,1000],pat:['cross','line','col','slam'],minion:'fireslime',first:[['ticket',12],['a_dark',1],['x_crown',1],['stone',6],['potion',6]],drops:[['m_boss',.8],['w_void',.1],['a_dark',.1],['x_crown',.1],['stone',.7]]}
 },
 /* ===== Khu vực: bản đồ top-down tạo theo seed (tile). pool = quái xuất hiện ===== */
 zones:[
  {id:'forest',n:'Rừng Linh Hồn',lv:[1,15],theme:'forest',w:46,h:28,seed:11,need:null,boss:'chief',pool:['slime','goblin','wolf','archer','shroom'],village:true,
   desc:'Rừng xanh, làng nhỏ, cầu bắc qua sông và hang ổ Vua Slime Hoàng Kim.',reward:'EXP, vàng, Ma Thạch, Sừng Thủ Lĩnh, vé gacha'},
  {id:'ruins',n:'Thành Phố Đổ Nát',lv:[15,30],theme:'ruins',w:38,h:24,seed:23,need:'forest',boss:'knight',pool:['skeleton','bat','imp','orc','golem','archer'],
   desc:'Phố đổ nát, tường vỡ và quảng trường cổ.',reward:'Giáp Kỵ Sĩ, Mảnh Lõi Boss'},
  {id:'ice',n:'Vùng Đất Băng',lv:[30,45],theme:'ice',w:38,h:24,seed:37,need:'ruins',boss:'queen',pool:['icesprite','wolf','bat','skeleton'],
   desc:'Núi tuyết, hồ băng và pháo đài băng.',reward:'Kiếm Băng Giá, Mảnh Lõi Boss'},
  {id:'tower',n:'Tháp Ma Vương',lv:[45,60],theme:'tower',w:36,h:24,seed:41,need:'ice',boss:'lord',pool:['fireslime','imp','skeleton','golem','orc'],
   desc:'Tháp tối nhiều tầng, ngai Ma Vương ở đỉnh.',reward:'Giáp Hắc Ám, Vương Miện Ma, Lưỡi Hư Vô'},
  {id:'coast',n:'Bờ Biển Cát Vàng',lv:[4,18],theme:'coast',w:40,h:24,seed:51,need:null,boss:'crabking',pool:['crab','jelly','goblin','archer'],
   desc:'Bãi cát vàng, rặng dừa, bến cảng và rạn san hô. Vùng mở sẵn ngay từ đầu.',reward:'Vàng, Đá Tinh Tú, Vé Triệu Hồi'},
  {id:'plains',n:'Đồng Lúa Ngoại Ô',lv:[8,22],theme:'plains',w:40,h:24,seed:53,need:null,boss:'scarecrow_lord',pool:['scarecrow','bee','wolf','slime','goblin'],
   desc:'Ruộng lúa mì mênh mông, cối xay và những bù nhìn biết đi.',reward:'Vàng, Đá Tinh Tú, Vé Triệu Hồi'},
  {id:'swamp',n:'Đầm Lầy Độc',lv:[22,38],theme:'swamp',w:40,h:24,seed:57,need:null,boss:'frogking',pool:['frog','snake','shroom','bat','skeleton'],
   desc:'Đầm lầy sương độc, nấm phát sáng và cầu ván mục nát.',reward:'Mảnh Lõi Boss, Đá Tinh Tú, Vé Triệu Hồi'},
  {id:'canyon',n:'Hẻm Núi Đỏ',lv:[34,50],theme:'canyon',w:40,h:24,seed:61,need:null,boss:'scorpking',pool:['scorpion','golem','imp','orc','fireslime'],
   desc:'Hẻm núi đỏ rực, xương rồng và những khối đá khổng lồ.',reward:'Mảnh Lõi Boss, Đá Tinh Tú, Vé Triệu Hồi'}
 ],

 shop:[['potion',30],['stone',150],['ticket',300],['w_rust',60],['a_leather',70],['x_ring',90]],
 /* GACHA: nhân vật khởi đầu chọn 1 trong 5 nhân vật Link Click (ver 1); còn lại quay bằng vé (mua bằng vàng) */
 gacha:{starters:['xiaoshi','luguang','qiaoling','tianchen','tianxi'],ticketPrice:300,tenOff:.1,pityHard:60,
  tiers:{N:{n:'N',c:'#c8c8d4',rate:55,dup:{stone:1,gold:20},pool:['xiaoshi','luguang','qiaoling','tianchen','tianxi']},
   R:{n:'R',c:'#4aa8ff',rate:36,dup:{stone:3,gold:80},pool:['doraemon','nobita','kirito','asuna','yuji','megumi','torako','anko','meme','neko']},
   SSR:{n:'SSR',c:'#ffd24a',rate:9,dup:{stone:8,gold:300},pool:['rimuru','milim','veldora','gojo','tohka','kurumi','noko']}}},
 /* nhiệm vụ: giver=elder (NPC ở điểm xuất phát). t: kill (e=loại quái hoặc *), item, boss. daily=true: reset mỗi ngày, không bắt buộc */
 quests:[
  {id:'q_slime',n:'Lời Chào Trưởng Làng',d:'Hạ 3 Slime quanh làng.',z:'forest',t:'kill',e:'slime',n_:3,rw:{gold:60,items:[['potion',2]]}},
  {id:'q_core',n:'Tìm Ma Thạch',d:'Nhặt 5 Ma Thạch (rơi từ Slime/Goblin).',z:'forest',t:'item',item:'m_core',n_:5,side:1,rw:{gold:80,items:[['stone',1]]}},
  {id:'q_goblin',n:'Săn Goblin',d:'Hạ 4 Goblin gây rối trong rừng.',z:'forest',t:'kill',e:'goblin',n_:4,rw:{gold:100,items:[['ticket',1],['potion',2]]}},
  {id:'q_forest',n:'Vua Slime Hoàng Kim',d:'Đánh bại Vua Slime Hoàng Kim để phá Kết Giới, mở đường sang Thành Phố Đổ Nát.',z:'forest',t:'boss',boss:'chief',n_:1,rw:{gold:200,items:[['w_soul',1],['stone',2]]}},
  {id:'q_ruins',n:'Kỵ Sĩ Tử Vong Hắc Ám',d:'Đánh bại Kỵ Sĩ Tử Vong Hắc Ám, kẻ gác hẻm núi dung nham.',z:'ruins',t:'boss',boss:'knight',n_:1,rw:{gold:420,items:[['a_knight',1],['ticket',2]]}},
  {id:'q_ice',n:'Hỏa Ngục Ma Vương',d:'Đánh bại Hỏa Ngục Ma Vương để đoạt Chìa Khóa Ma Vực.',z:'ice',t:'boss',boss:'queen',n_:1,rw:{gold:720,items:[['w_ice',1],['ticket',3]]}},
  {id:'q_tower',n:'Hắc Long Hỗn Mang',d:'Đánh bại Hắc Long Hỗn Mang để khôi phục trật tự đa vũ trụ.',z:'tower',t:'boss',boss:'lord',n_:1,rw:{gold:1500,items:[['x_crown',1],['ticket',5]]}},
  {id:'q_coast_k',n:'Cua Quấy Phá',d:'Hạ 4 Cua Cát Càng Đỏ trên bãi biển.',z:'coast',t:'kill',e:'crab',n_:4,rw:{gold:120,items:[['ticket',1]]}},
  {id:'q_coast',n:'Cua Hoàng Đại Dương',d:'Đánh bại Cua Hoàng Đại Dương đang chiếm bến cảng.',z:'coast',t:'boss',boss:'crabking',n_:1,rw:{gold:380,items:[['ticket',2],['stone',3]]}},
  {id:'q_plains_k',n:'Ong Thợ Nổi Giận',d:'Hạ 5 Ong Thợ Khổng Lồ phá ruộng lúa.',z:'plains',t:'kill',e:'bee',n_:5,rw:{gold:150,items:[['ticket',1]]}},
  {id:'q_plains',n:'Bù Nhìn Chúa Tể',d:'Đánh bại Bù Nhìn Chúa Tể giữa cánh đồng.',z:'plains',t:'boss',boss:'scarecrow_lord',n_:1,rw:{gold:500,items:[['ticket',2],['stone',3]]}},
  {id:'q_swamp_k',n:'Ếch Phun Độc',d:'Hạ 4 Ếch Độc Đầm Lầy.',z:'swamp',t:'kill',e:'frog',n_:4,rw:{gold:260,items:[['ticket',1],['stone',1]]}},
  {id:'q_swamp',n:'Ếch Hoàng Độc Vương',d:'Đánh bại Ếch Hoàng Độc Vương, chúa tể đầm lầy.',z:'swamp',t:'boss',boss:'frogking',n_:1,rw:{gold:900,items:[['ticket',3],['stone',4]]}},
  {id:'q_canyon_k',n:'Nọc Bọ Cạp',d:'Hạ 4 Bọ Cạp Hẻm Núi.',z:'canyon',t:'kill',e:'scorpion',n_:4,rw:{gold:380,items:[['ticket',2]]}},
  {id:'q_canyon',n:'Bọ Cạp Chúa Hẻm Núi',d:'Đánh bại Bọ Cạp Chúa Hẻm Núi.',z:'canyon',t:'boss',boss:'scorpking',n_:1,rw:{gold:1300,items:[['ticket',4],['stone',6]]}},
  {id:'d_kill5',n:'Nhiệm vụ ngày: Dọn Dẹp',d:'Hạ 5 quái bất kỳ. Làm mới mỗi ngày, không bắt buộc.',z:'*',t:'kill',e:'*',n_:5,daily:1,rw:{gold:60,items:[['ticket',1]]}}
 ]
};
