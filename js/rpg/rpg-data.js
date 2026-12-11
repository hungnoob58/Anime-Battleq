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
  x_boots:{n:'Giày Tuyết',t:'x',r:2,s:{spd:.08,def:4},val:380,d:'Đi trên băng không trượt.'},
  x_crown:{n:'Vương Miện Ma',t:'x',r:3,s:{crit:.08,atk:12},val:1400,d:'Của kẻ từng cai trị tháp.'},
  ticket:{n:'Vé Triệu Hồi',t:'ticket',r:2,val:0,d:'Dùng để quay Gacha nhân vật.'},
  potion:{n:'Thuốc Hồi Phục',t:'potion',r:0,val:15,d:'Hồi 40% HP cho cả đội (dùng giữa các đợt).'},
  stone:{n:'Đá Nâng Cấp',t:'stone',r:1,val:40,d:'Nâng trang bị thêm +1 (tối đa +5).'},
  m_core:{n:'Lõi Ma Vật',t:'mat',r:0,val:8,d:'Nguyên liệu từ Ma Vật.'},
  m_fang:{n:'Nanh Ma Thú',t:'mat',r:0,val:12,d:'Nguyên liệu từ Ma Thú.'},
  m_mana:{n:'Tinh Thể Phép',t:'mat',r:1,val:16,d:'Nguyên liệu từ Ma Pháp Sư.'},
  m_horn:{n:'Sừng Thủ Lĩnh',t:'mat',r:2,val:120,d:'Nguyên liệu Boss rừng.'},
  m_boss:{n:'Mảnh Lõi Boss',t:'mat',r:2,val:150,d:'Nguyên liệu Boss, dùng để chế tạo đồ hiếm.'}
 },
 /* quái: kind = kiểu vẽ placeholder; ai = bộ chiêu; hp/spd/atk là gốc ở level 1 */
 enemies:{
  mavat:{n:'Ma Vật',kind:'mavat',ai:'melee',col:'#9a6bff',hp:210,spd:1.35,atk:1,exp:10,gold:[3,7],drops:[['m_core',.35],['potion',.05],['w_rust',.04],['a_leather',.04]]},
  goblin:{n:'Goblin',kind:'goblin',ai:'quick',col:'#6fbf4a',hp:170,spd:1.9,atk:.9,exp:12,gold:[4,9],drops:[['m_core',.3],['x_ring',.05],['w_club',.04],['potion',.06]]},
  mage:{n:'Ma Pháp Sư',kind:'mage',ai:'ranged',col:'#c46bff',hp:130,spd:1.25,atk:1,exp:16,gold:[6,12],drops:[['m_mana',.4],['x_amulet',.04],['potion',.06]]},
  fighter:{n:'Quái Đấu Sĩ',kind:'brute',ai:'heavy',col:'#c4553a',hp:420,spd:1.15,atk:1.4,exp:24,gold:[9,18],drops:[['m_core',.35],['a_forest',.05],['w_soul',.05],['potion',.08]]},
  wraith:{n:'Ma Hồn',kind:'wraith',ai:'wraith',col:'#8fd8ff',hp:190,spd:1.7,atk:1,exp:22,gold:[8,15],drops:[['m_mana',.4],['x_boots',.03],['potion',.07]]},
  beast:{n:'Ma Thú',kind:'beast',ai:'charge',col:'#6a4a34',hp:260,spd:2.0,atk:1.2,exp:20,gold:[7,14],drops:[['m_fang',.4],['a_leather',.05],['potion',.06]]}
 },
 /* boss: bản đầu — chief làm đầy đủ; knight/queen/lord dùng khung chung, cơ chế riêng ở milestone M5 */
 bosses:{
  chief:{n:'Thủ Lĩnh Ma Thú',kind:'chief',ai:'boss',col:'#d4863a',hp:1700,spd:1.5,atk:1.5,exp:220,gold:[120,160],first:[['ticket',3],['m_horn',1],['w_soul',1],['stone',2],['potion',3]],drops:[['m_horn',.6],['stone',.5],['w_club',.2],['potion',.5]]},
  knight:{n:'Kỵ Sĩ Diệt Vong',kind:'brute',ai:'boss',col:'#8a8aa8',hp:3200,spd:1.5,atk:1.7,exp:520,gold:[260,340],first:[['ticket',5],['a_knight',1],['stone',3],['potion',4]],drops:[['m_boss',.6],['a_knight',.15],['stone',.5]]},
  queen:{n:'Nữ Hoàng Băng Giá',kind:'wraith',ai:'boss',col:'#9ad8ff',hp:4600,spd:1.6,atk:1.8,exp:900,gold:[420,520],first:[['ticket',8],['w_ice',1],['stone',4],['potion',5]],drops:[['m_boss',.7],['w_ice',.15],['stone',.6]]},
  lord:{n:'Ma Vương Hắc Ám',kind:'chief',ai:'boss',col:'#7a3acf',hp:7200,spd:1.7,atk:2.0,exp:1800,gold:[800,1000],first:[['ticket',12],['a_dark',1],['x_crown',1],['stone',6],['potion',6]],drops:[['m_boss',.8],['w_void',.1],['a_dark',.1],['x_crown',.1],['stone',.7]]}
 },
 zones:[
  {id:'forest',n:'Rừng Linh Hồn',lv:[1,15],stage:'Thung Lũng Gió',need:null,boss:'chief',
   desc:'Rừng xanh, tàn tích nhỏ và ánh sáng ma thuật.',reward:'EXP, vàng, Lõi Ma Vật, Sừng Thủ Lĩnh',
   waves:[['mavat','mavat'],['goblin','mavat'],['mage','goblin'],['mavat','mage'],['goblin','goblin']]},
  {id:'ruins',n:'Thành Phố Đổ Nát',lv:[15,30],stage:'Khu Phố Shinjuku',need:'forest',boss:'knight',
   desc:'Phố anime đổ nát, ngõ hẹp và quảng trường vỡ.',reward:'Giáp Kỵ Sĩ, Mảnh Lõi Boss',
   waves:[['goblin','fighter'],['mage','mage'],['fighter','goblin'],['fighter','mage'],['fighter','fighter']]},
  {id:'ice',n:'Vùng Đất Băng',lv:[30,45],stage:'Vương Quốc Drago',need:'ruins',boss:'queen',
   desc:'Núi tuyết, hồ băng và pháo đài băng.',reward:'Kiếm Băng Giá, Mảnh Lõi Boss',
   waves:[['wraith','mage'],['beast','beast'],['wraith','wraith'],['mage','beast'],['wraith','fighter']]},
  {id:'tower',n:'Tháp Ma Vương',lv:[45,60],stage:'Thành Phố Ma Vương',need:'ice',boss:'lord',
   desc:'Tháp tối nhiều tầng, ngai Ma Vương ở đỉnh.',reward:'Giáp Hắc Ám, Vương Miện Ma, Lưỡi Hư Vô',
   waves:[['fighter','wraith'],['beast','wraith'],['fighter','mage'],['wraith','wraith'],['fighter','fighter']]}
 ],
 /* GACHA: nhân vật khởi đầu chọn 1 trong 5 nhân vật Link Click (ver 1); còn lại quay bằng vé (mua bằng vàng) */
 gacha:{starters:['xiaoshi','luguang','qiaoling','tianchen','tianxi'],ticketPrice:300,tenOff:.1,pityHard:60,
  tiers:{N:{n:'N',c:'#c8c8d4',rate:55,dup:{stone:1,gold:20},pool:['xiaoshi','luguang','qiaoling','tianchen','tianxi']},
   R:{n:'R',c:'#4aa8ff',rate:36,dup:{stone:3,gold:80},pool:['doraemon','nobita','kirito','asuna','yuji','megumi','torako','anko','meme','neko']},
   SSR:{n:'SSR',c:'#ffd24a',rate:9,dup:{stone:8,gold:300},pool:['rimuru','milim','veldora','gojo','tohka','kurumi','noko']}}},
 quests:[
  {id:'q_kill10',n:'Dọn Rừng',d:'Hạ 10 quái ở bất kỳ khu vực nào.',t:'kill',n_:10,rw:{gold:80,items:[['potion',2]]}},
  {id:'q_mat5',n:'Thu Thập Lõi',d:'Nhặt 5 Lõi Ma Vật.',t:'item',item:'m_core',n_:5,rw:{gold:60,items:[['stone',1]]}},
  {id:'q_forest',n:'Thủ Lĩnh Ma Thú',d:'Đánh bại Thủ Lĩnh Ma Thú ở Rừng Linh Hồn.',t:'boss',boss:'chief',n_:1,rw:{gold:200,items:[['w_soul',1],['stone',2]]}},
  {id:'q_ruins',n:'Kỵ Sĩ Diệt Vong',d:'Đánh bại Kỵ Sĩ Diệt Vong.',t:'boss',boss:'knight',n_:1,rw:{gold:400,items:[['a_knight',1]]}},
  {id:'q_ice',n:'Nữ Hoàng Băng Giá',d:'Đánh bại Nữ Hoàng Băng Giá.',t:'boss',boss:'queen',n_:1,rw:{gold:700,items:[['w_ice',1]]}},
  {id:'q_tower',n:'Ma Vương Hắc Ám',d:'Đánh bại Ma Vương Hắc Ám.',t:'boss',boss:'lord',n_:1,rw:{gold:1500,items:[['x_crown',1]]}}
 ]
};
