'use strict';
/* ===== RPG MONSTERS — 16 QUÁI VẬT & BOSS (MN01–MN16) · 32×32 px kiểu Pokémon GBA Gen 3 =====
 Vẽ bằng code (viền mực 1px #141824, đổ bóng 3 sắc độ), không cần file ảnh. Khớp "Master Bible" Phần V mục 3.
 API: RPG_MONSTERS.has(kind) · draw(g,kind,p) (p: bob, lean, atk, flash, dead — giống RPGArt.mon) · sprite(kind) · ENT (bảng thông tin)
 Cách dùng: enemies/bosses trong rpg-data.js đặt  kind:'MN01'…'MN16'  -> RPGArt.mon tự gọi file này. */
const RPG_MONSTERS=(function(){
 const INK='#141824';
 /* sz = chiều cao vẽ (đơn vị của RPGArt.mon: quái thường scale ts/150, boss scale ts/105) */
 const ENT={
  MN01:{n:'Slime Xanh Thảo Nguyên',cls:'Thường',lv:'1–5',sz:104,pal:{b:'#4ec24a',leaf:'#2f9a3a',leaf2:'#7a5a2a'}},
  MN02:{n:'Slime Lửa Núi Lửa',cls:'Thường',lv:'15–20',sz:110,pal:{b:'#e8402a',fl:'#ff9a2a',fl2:'#ffe06a'}},
  MN03:{n:'Goblin Trinh Sát',cls:'Thường',lv:'3–8',sz:112,pal:{b:'#6fbf4a',bd:'#4a8a30',leath:'#8a5a30',wood:'#8a5a36'}},
  MN04:{n:'Goblin Cung Thủ',cls:'Thường',lv:'6–12',sz:112,pal:{b:'#6fbf4a',bd:'#4a8a30',leath:'#2f7a8a',hood:'#1f5a6a',wood:'#8a5a36'}},
  MN05:{n:'Bộ Xương Kiếm Sĩ',cls:'Thường',lv:'10–16',sz:114,pal:{bone:'#e8e4d4',dark:'#2a2230',metal:'#b9c3d3',gold:'#f2c14e',eye:'#ff4a4a'}},
  MN06:{n:'Dơi Hút Máu Đêm',cls:'Thường',lv:'8–14',sz:104,pal:{b:'#7a3ab8',w:'#5a2a8a',eye:'#ffe030',fang:'#ffffff'}},
  MN07:{n:'Sói Hoang Rừng Sâu',cls:'Thường',lv:'5–11',sz:108,pal:{b:'#7a8498',bd:'#5a6478',ey:'#ffd030',nose:'#2a2a3a'}},
  MN08:{n:'Nấm Độc Đầm Lầy',cls:'Thường',lv:'12–18',sz:108,pal:{cap:'#9a3ac0',spot:'#e8f0b0',stem:'#f0e6c8',spore:'#7aff5a'}},
  MN09:{n:'Tiểu Quỷ Lửa (Imp)',cls:'Thường',lv:'18–24',sz:112,pal:{b:'#e83a2a',bd:'#a82018',horn:'#ffd23a',wing:'#7a1a2a',wood:'#8a5a36',metal:'#ffd23a'}},
  MN10:{n:'Tinh Linh Băng Giá',cls:'Thường',lv:'14–20',sz:110,pal:{b:'#7ad8ff',bd:'#4ab0e8',crys:'#e8faff'}},
  MN11:{n:'Chiến Binh Orc Khổng Lồ',cls:'Tinh Anh',lv:'22',sz:128,pal:{b:'#5a9a3a',bd:'#3a6a28',arm:'#7a5030',tusk:'#f4f0e0',wood:'#6a4a2a',metal:'#b9c3d3',eye:'#ff3a3a'}},
  MN12:{n:'Người Đá Golem Cổ Đại',cls:'Tinh Anh',lv:'26',sz:128,pal:{b:'#8a96a8',bd:'#5a6678',moss:'#5a8a3a',eye:'#58f0ff',dark:'#3a4252'}},
  MN13:{n:'Kỵ Sĩ Tử Vong Hắc Ám',cls:'Mini-Boss',lv:'30',sz:100,pal:{arm:'#2a2a48',trim:'#4a4a7a',cape:'#6a2ab0',eye:'#38f0ff',blade:'#b58aff',dark:'#14141e'}},
  MN14:{n:'Vua Slime Hoàng Kim',cls:'Boss Vùng 1',lv:'15',sz:96,pal:{b:'#ffd23a',crown:'#f08a2a',gem:'#e83a3a',eye:'#2a2a3a',hl:'#fff6c0'}},
  MN15:{n:'Hỏa Ngục Ma Vương',cls:'Boss Vùng 3',lv:'35',sz:112,pal:{b:'#d83a2a',bd:'#8a1a1a',blk:'#1a1020',horn:'#ffd23a',wing:'#6a1a3a',fire:'#ff8a2a',fire2:'#ffe06a',eye:'#ffe030'}},
  MN16:{n:'Hắc Long Hỗn Mang',cls:'World Boss',lv:'50',sz:124,pal:{b:'#2a2238',bd:'#1a1424',wing:'#7a3ab8',wing2:'#a868e8',horn:'#ffd23a',core:'#e8202a',eye:'#ffd23a',claw:'#e8e0d0'}}
 };
 /* phóng to cho cân với tướng 26×26 (quái thường ×1.45, tinh anh ×1.5, boss ×1.65) */
 Object.keys(ENT).forEach(k=>{const n=+k.slice(2);ENT[k].sz=Math.round(ENT[k].sz*(n<=10?1.45:n<=12?1.5:1.65))});
 const N=30;
 function mk(){const g=Array.from({length:N},()=>Array(N).fill(null));
  const P=(x,y,m)=>{if(x>=0&&y>=0&&x<N&&y<N)g[y][x]=m},R=(x,y,w,h,m)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,m)},
   E=(cx,cy,rx,ry,m)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++)if(((x-cx)/(rx+.35))**2+((y-cy)/(ry+.35))**2<=1)P(x,y,m)},
   T=(x1,y1,x2,y2,x3,y3,m)=>{const mnx=Math.min(x1,x2,x3),mxx=Math.max(x1,x2,x3),mny=Math.min(y1,y2,y3),mxy=Math.max(y1,y2,y3),d=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);
    for(let y=mny;y<=mxy;y++)for(let x=mnx;x<=mxx;x++){const a=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/d,b=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/d,c=1-a-b;if(a>=-.02&&b>=-.02&&c>=-.02)P(x,y,m)}};
  return{g,P,R,E,T}}
 const eyeAt=(P,R,x,y,w,h)=>{R(x,y,w,h,'eye');P(x,y,'eyeh')};
 const ART={
  MN01(o){const{P,R,E,T}=o;E(15,20,12,9,'b');R(3,29,24,1,null);R(15,6,1,5,'leaf2');E(12,6,3,2,'leaf');E(19,6,3,2,'leaf');R(10,17,3,4,'eye');P(10,17,'eyeh');R(17,17,3,4,'eye');P(17,17,'eyeh');P(12,23,'mouth');R(13,24,4,1,'mouth');P(17,23,'mouth');E(8,15,2,1,'hl')},
  MN02(o){const{P,R,E,T}=o;E(15,21,12,8,'b');T(15,1,10,14,20,14,'fl');T(15,5,12,14,18,14,'fl2');R(9,17,4,1,'dark');R(17,17,4,1,'dark');R(10,18,3,3,'eye');P(10,18,'eyeh');R(17,18,3,3,'eye');P(17,18,'eyeh');R(12,24,6,1,'mouth');P(13,25,'mouth');P(16,25,'mouth');P(5,8,'fl2');P(25,10,'fl');P(4,14,'fl')},
  MN03(o,v){const{P,R,E,T}=o;const ar=v==='archer';
   R(11,23,3,6,'bd');R(17,23,3,6,'bd');R(10,28,5,2,'leath');R(16,28,5,2,'leath');R(11,15,9,8,'leath');R(11,20,9,1,'belt');R(8,15,3,6,'b');R(20,15,3,6,'b');R(8,20,3,2,'bd');R(20,20,3,2,'bd');
   E(15,9,6,5,'b');T(9,8,1,5,9,12,'b');T(21,8,29,5,21,12,'b');P(2,6,'bd');P(28,6,'bd');
   R(12,8,2,2,'eye');P(12,8,'eyeh');R(17,8,2,2,'eye');P(17,8,'eyeh');P(15,10,'bd');R(13,12,5,1,'mouth');P(13,13,'fang');P(17,13,'fang');
   if(ar){R(10,3,11,4,'hood');R(9,6,2,3,'hood');R(20,6,2,3,'hood');R(3,9,1,15,'wood');P(4,8,'wood');P(4,24,'wood');R(5,9,1,15,'string');R(14,17,4,1,'wood')}
   else{R(24,9,3,14,'wood');E(25,8,4,5,'wood');P(23,6,'metal');P(27,6,'metal');P(25,3,'metal')}},
  MN05(o){const{P,R,E,T}=o;R(12,23,2,6,'bone');R(17,23,2,6,'bone');R(10,28,5,2,'bone');R(16,28,5,2,'bone');R(13,22,6,2,'bone');
   R(15,15,1,8,'bone');for(let y=15;y<=21;y+=2)R(11,y,9,1,'bone');R(10,15,1,3,'bone');R(20,15,1,3,'bone');R(7,16,3,2,'bone');R(21,16,3,2,'bone');R(6,18,2,5,'bone');
   E(15,8,6,6,'bone');R(11,13,9,2,'bone');R(11,7,3,3,'dark');R(17,7,3,3,'dark');P(12,8,'eye');P(18,8,'eye');P(15,10,'dark');R(12,13,1,2,'dark');R(14,13,1,2,'dark');R(16,13,1,2,'dark');R(18,13,1,2,'dark');
   R(24,6,2,15,'metal');P(24,5,'metal');R(22,20,6,1,'gold');R(24,21,2,3,'dark')},
  MN06(o){const{P,R,E,T}=o;T(14,12,1,6,6,20,'w');T(14,12,1,6,2,14,'w');T(16,12,28,6,23,20,'w');T(16,12,28,6,27,14,'w');T(6,20,1,6,12,18,'w');T(23,20,28,6,17,18,'w');
   R(6,17,1,3,null);R(24,17,1,3,null);E(15,17,4,5,'b');E(15,10,5,4,'b');T(10,9,9,2,13,8,'b');T(20,9,21,2,17,8,'b');R(12,10,2,2,'eye');P(12,10,'eyeh');R(17,10,2,2,'eye');P(17,10,'eyeh');P(13,13,'fang');P(17,13,'fang');R(14,13,3,1,'dark');T(13,21,15,25,17,21,'b')},
  MN07(o){const{P,R,E,T}=o;R(23,17,3,2,'b');R(26,14,2,4,'b');P(27,12,'b');P(28,11,'b');E(15,19,10,6,'b');E(15,22,8,3,'bd');R(8,23,2,6,'bd');R(12,23,2,6,'b');R(18,23,2,6,'bd');R(22,23,2,6,'b');R(7,28,4,2,'bd');R(11,28,4,2,'b');R(17,28,4,2,'bd');R(21,28,4,2,'b');
   E(6,15,5,5,'b');R(1,16,5,3,'b');R(0,16,2,2,'nose');T(3,11,5,5,7,11,'bd');T(8,11,10,6,10,12,'bd');R(5,14,2,2,'ey');P(5,14,'dark');R(2,19,3,1,'dark');P(3,20,'fang');P(2,19,'fang');T(11,15,14,11,17,15,'bd')},
  MN08(o){const{P,R,E,T}=o;E(15,10,12,8,'cap');R(3,16,25,1,null);R(11,16,9,10,'stem');R(10,25,4,4,'stem');R(17,25,4,4,'stem');E(9,8,2,2,'spot');E(18,6,3,2,'spot');E(22,11,2,2,'spot');E(14,12,1,1,'spot');
   R(12,19,2,3,'eye');P(12,19,'eyeh');R(17,19,2,3,'eye');P(17,19,'eyeh');R(14,23,3,1,'mouth');P(3,4,'spore');P(26,6,'spore');P(5,13,'spore');P(25,17,'spore');P(2,20,'spore')},
  MN09(o){const{P,R,E,T}=o;T(8,12,0,6,7,19,'wing');T(22,12,29,6,23,19,'wing');R(12,24,3,5,'bd');R(17,24,3,5,'bd');R(11,28,5,2,'bd');R(16,28,5,2,'bd');R(11,15,9,9,'b');R(8,16,3,6,'b');R(20,16,3,6,'b');
   E(15,9,6,5,'b');T(8,8,6,1,11,5,'horn');T(22,8,24,1,19,5,'horn');R(11,8,3,2,'eye');P(11,8,'eyeh');R(17,8,3,2,'eye');P(17,8,'eyeh');R(13,12,5,1,'dark');P(13,13,'fang');P(17,13,'fang');
   R(22,19,5,2,'bd');R(26,15,2,5,'bd');T(25,15,28,15,26,11,'metal');R(25,6,1,22,'wood');R(23,6,5,1,'metal');P(23,5,'metal');P(25,5,'metal');P(27,5,'metal')},
  MN10(o){const{P,R,E,T}=o;E(15,14,8,9,'b');T(7,17,15,29,23,17,'b');R(11,9,3,4,'eye');P(11,9,'eyeh');R(17,9,3,4,'eye');P(17,9,'eyeh');R(14,15,3,1,'dark');
   T(15,0,12,5,18,5,'crys');T(5,9,2,12,7,12,'crys');T(25,9,23,12,27,12,'crys');T(3,19,6,15,6,22,'crys');T(27,19,24,15,24,22,'crys');P(15,24,'crys');P(14,25,'crys')},
  MN11(o){const{P,R,E,T}=o;R(10,24,4,5,'bd');R(17,24,4,5,'bd');R(9,28,6,2,'arm');R(16,28,6,2,'arm');R(7,14,17,11,'arm');R(7,13,17,2,'bd');R(10,16,11,2,'bd');R(14,21,3,3,'metal');
   R(3,14,5,9,'b');R(23,14,5,9,'b');R(2,22,4,3,'bd');R(25,22,4,3,'bd');T(6,13,2,16,10,16,'metal');T(25,13,29,16,21,16,'metal');
   E(15,8,6,6,'b');R(10,12,11,2,'b');R(11,7,3,2,'eye');P(11,7,'eyeh');R(17,7,3,2,'eye');P(17,7,'eyeh');R(11,13,2,3,'tusk');R(18,13,2,3,'tusk');R(13,14,5,1,'dark');R(12,2,7,2,'bd');
   R(27,3,2,24,'wood');R(25,2,6,6,'metal');P(24,4,'metal');P(31,4,null)},
  MN12(o){const{P,R,E,T}=o;R(9,23,6,6,'b');R(16,23,6,6,'b');R(8,28,8,2,'bd');R(15,28,8,2,'bd');R(6,11,19,12,'b');R(6,21,19,2,'bd');R(2,12,5,11,'b');R(24,12,5,11,'b');R(1,22,7,4,'bd');R(23,22,7,4,'bd');
   R(10,3,11,8,'b');R(10,10,11,1,'bd');R(11,6,3,2,'eye');R(17,6,3,2,'eye');R(14,9,3,1,'dark');R(6,11,19,1,'dark');R(14,13,3,7,'bd');R(9,15,2,1,'dark');R(20,17,2,1,'dark');
   R(7,12,4,2,'moss');R(19,3,3,2,'moss');R(2,12,3,2,'moss');R(10,24,3,1,'moss');R(24,24,4,1,'moss');P(12,13,'dark');P(13,14,'dark');P(21,14,'dark')},
  MN13(o){const{P,R,E,T}=o;T(9,10,0,28,12,28,'cape');T(21,10,29,28,18,28,'cape');R(10,23,4,6,'arm');R(17,23,4,6,'arm');R(9,28,6,2,'dark');R(16,28,6,2,'dark');R(9,13,13,11,'arm');R(14,14,3,8,'trim');R(9,13,13,2,'trim');R(9,21,13,2,'trim');R(5,12,5,4,'trim');R(21,12,5,4,'trim');R(4,15,4,7,'arm');R(23,15,4,7,'arm');
   R(10,2,11,10,'arm');R(10,3,11,1,'trim');R(12,7,7,2,'dark');R(12,7,2,1,'eye');R(17,7,2,1,'eye');P(12,8,'eye');P(18,8,'eye');T(9,3,5,0,11,6,'trim');T(22,3,26,0,20,6,'trim');R(14,2,3,10,'trim');
   R(25,1,3,22,'blade');P(26,0,'blade');R(23,22,7,2,'trim');R(25,24,3,3,'dark');R(0,14,5,9,'cape');R(1,15,3,7,'trim')},
  MN14(o){const{P,R,E,T}=o;E(15,20,13,9,'b');R(2,29,26,1,null);R(9,7,13,3,'crown');T(9,7,8,2,11,7,'crown');T(15,6,15,1,17,7,'crown');T(22,7,23,2,20,7,'crown');P(12,8,'gem');P(15,8,'gem');P(18,8,'gem');
   R(9,17,4,5,'eye');P(9,17,'eyeh');R(18,17,4,5,'eye');P(18,17,'eyeh');P(11,25,'dark');R(12,26,7,1,'dark');P(19,25,'dark');E(8,15,2,1,'hl');E(24,22,1,2,'hl')},
  MN15(o){const{P,R,E,T}=o;T(10,10,0,3,6,22,'wing');T(20,10,29,3,24,22,'wing');R(10,24,4,5,'bd');R(17,24,4,5,'bd');R(9,28,6,2,'blk');R(16,28,6,2,'blk');E(15,19,8,7,'blk');E(15,19,3,3,'fire');P(15,19,'fire2');R(7,12,16,4,'b');R(3,13,5,9,'b');R(22,13,5,9,'b');R(2,21,5,3,'bd');R(23,21,5,3,'bd');
   E(15,8,6,5,'b');T(8,7,5,0,12,5,'horn');T(22,7,25,0,18,5,'horn');T(5,0,3,3,6,3,'horn');R(11,7,3,2,'eye');R(17,7,3,2,'eye');R(12,11,7,2,'blk');P(13,11,'fang');P(17,11,'fang');
   R(26,8,2,20,'blk');T(26,8,24,1,28,1,'fire');T(27,5,26,0,28,2,'fire2')},
  MN16(o){const{P,R,E,T}=o;T(11,12,0,2,2,19,'wing');T(11,12,0,2,8,16,'wing2');T(19,12,29,2,27,19,'wing');T(19,12,29,2,22,16,'wing2');R(0,4,1,10,null);R(11,22,3,5,'b');R(17,22,3,5,'b');R(9,27,6,2,'claw');R(16,27,6,2,'claw');P(10,29,'claw');P(21,29,'claw');
   E(15,17,7,9,'b');T(10,26,15,29,20,26,'bd');E(15,17,3,3,'core');P(15,16,'eye');R(7,13,4,7,'b');R(20,13,4,7,'b');R(6,19,3,2,'claw');R(22,19,3,2,'claw');
   E(15,7,5,4,'b');R(13,9,5,3,'b');T(10,5,7,0,12,3,'horn');T(20,5,23,0,18,3,'horn');R(11,6,3,2,'eye');R(17,6,3,2,'eye');P(13,11,'claw');P(17,11,'claw');T(7,2,6,0,9,2,'horn')}
 };
 const NOSH={eye:1,eyeh:1,mouth:1};
 const mx=(a,b,t)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
 const cache={},fcache={};
 function build(kind){const e=ENT[kind],o=mk(),art=ART[kind]||ART[kind==='MN04'?'MN03':'MN03'];if(kind==='MN03')art(o,'scout');else if(kind==='MN04')ART.MN03(o,'archer');else art(o);
  const pal=Object.assign({eye:'#2a1a1a',eyeh:'#ffffff',mouth:'#7a2a2a',dark:'#2a2230',fang:'#ffffff',hl:'#ffffffa0',string:'#e8e0c8',belt:'#4a2a1a',metal:'#b9c3d3',gold:'#f2c14e'},e.pal);
  if(kind==='MN05'){pal.eye='#ff4a4a'}if(kind==='MN12'||kind==='MN13'){/* mắt phát sáng */}
  const G=o.g,cv=document.createElement('canvas');cv.width=cv.height=32;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const at=(x,y)=>(x<0||y<0||x>=N||y>=N)?null:(G[y][x]&&NOSH[G[y][x]]?'~':G[y][x]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const m=G[y][x];if(!m)continue;const c=pal[m]||'#f0f';let col=c;
   if(!NOSH[m]&&c[0]==='#'&&c.length===7){const up=at(x,y-1),lf=at(x-1,y),dn=at(x,y+1),rt=at(x+1,y);if(up!==m&&up!=='~'||lf!==m&&lf!=='~')col=mx(c,'#ffffff',.3);else if(dn!==m&&dn!=='~'||rt!==m&&rt!=='~')col=mx(c,'#1a1030',.34)}
   g.fillStyle=col;g.fillRect(x+1,y+1,1,1)}
  const d=g.getImageData(0,0,32,32),A=d.data,fil=(x,y)=>x>=0&&y>=0&&x<32&&y<32&&A[(y*32+x)*4+3]>0,ink=[];
  for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(!fil(x,y)&&(fil(x+1,y)||fil(x-1,y)||fil(x,y+1)||fil(x,y-1)))ink.push([x,y]);
  g.fillStyle=INK;ink.forEach(p=>g.fillRect(p[0],p[1],1,1));return cv}
 const sprite=k=>cache[k]||(cache[k]=ENT[k]?build(k):null);
 function flashed(k){if(fcache[k])return fcache[k];const s=sprite(k),c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.7)';g.fillRect(0,0,32,32);return fcache[k]=c}
 /* vẽ tại gốc toạ độ (giữa chân) giống RPGArt.mon: p={bob,lean,atk,flash,dead} */
 function draw(g,kind,p){p=p||{};const e=ENT[kind],cv=p.flash?flashed(kind):sprite(kind);if(!cv)return false;const sz=e.sz,at=p.atk||0;
  g.save();if(p.dead){g.rotate(-1.45);g.translate(30,0);g.globalAlpha=.85}
  g.imageSmoothingEnabled=false;g.translate((p.lean||0)+at*10,p.bob||0);
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(0,-2,sz*.3,sz*.07,0,0,7);g.fill();
  g.scale(1+at*.08,1-at*.05);g.drawImage(cv,-sz/2,-sz+sz/32*1.5,sz,sz);g.restore();return true}
 return{has:k=>!!ENT[k],ENT,sprite,draw,list:Object.keys(ENT)}
})();
window.RPG_MONSTERS=RPG_MONSTERS;
