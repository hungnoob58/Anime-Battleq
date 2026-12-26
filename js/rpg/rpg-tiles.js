'use strict';
/* ===== RPG MODE — BỘ TILE PIXEL-ART theo PDF ChaosWars (Phần IV) =====
 Tile gốc 16×16, bake ra canvas rồi phóng nguyên bội (×2/×3/×4) bằng nearest-neighbor → pixel sắc nét.
 Rừng:  cỏ G01–G06 (hash chống lặp 60/15/10/8/7), đường đất P01–P09 tự ghép viền cỏ, sông W01–W03 + bờ cát W04, cầu BR01, cây T01, bụi T02, đá-nấm T03.
 Phố đổ nát: sàn S01–S06, tường WL01–WL04.  Băng: SN01–SN05, hồ băng IC01/IC02 + bờ IC03, gai băng IC04, thông TR_ICE.
 Tháp: OB01–OB06, dung nham LV01–LV03 + bờ LV04, đuốc DP01.  Thêm: nhà BD01, đài phun BD03, bảng chỉ đường IT03, rương IT01/IT02, cổng PT01/PT02.
 Loại ô của rpg-world: 0 nền,1 vật cản,2 nước/dung nham,3 đường,4 cầu,5 tường nhà,6 mái,7 cửa,8 đài phun,9 bảng chỉ đường.
 API: bake(z,m,ts) · anim(g,W,ox,oy) · pickTs(w,h) · chest(g,open,X,Y,ts,t) · portal(g,on,X,Y,ts,t) */
const RPGTiles=(function(){
 const N=16,OL='#141824';
 /* ---------- bộ vẽ pixel ---------- */
 const mkB=(n)=>({n:n||16,a:new Array((n||16)*(n||16)).fill(null)});
 const put=(B,x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<B.n&&y<B.n)B.a[y*B.n+x]=c};
 const rect=(B,x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(B,x+i,y+j,c)};
 const disc=(B,cx,cy,r,p)=>{for(let y=0;y<B.n;y++)for(let x=0;x<B.n;x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r*r){const s=(dx*.6+dy*.9)/r;put(B,x,y,s<-.4?p[0]:s>.35?p[2]:p[1])}}};
 const tri=(B,cx,top,h,hw,p)=>{for(let j=0;j<h;j++){const w=Math.round(hw*(j+1)/h);for(let i=-w;i<=w;i++)put(B,cx+i,top+j,i<-w*.3?p[0]:i>w*.4?p[2]:p[1])}};
 const outline=(B,c)=>{const o=B.a.slice();for(let y=0;y<B.n;y++)for(let x=0;x<B.n;x++){if(B.a[y*B.n+x])continue;let f=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<B.n&&Y<B.n&&B.a[Y*B.n+X])f=1}if(f)o[y*B.n+x]=c}B.a=o;return B};
 const cvs=B=>{const c=document.createElement('canvas');c.width=c.height=B.n;const g=c.getContext('2d');for(let y=0;y<B.n;y++)for(let x=0;x<B.n;x++){const v=B.a[y*B.n+x];if(v){g.fillStyle=v;g.fillRect(x,y,1,1)}}return c};
 const rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
 const hs=(x,y,s)=>{let h=(x*374761393+y*668265263+(s|0)*982451653)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295};
 const cache={},memo=(k,f)=>cache[k]||(cache[k]=f());
 const stamp=(dst,src)=>{for(let i=0;i<dst.a.length;i++)if(src.a[i])dst.a[i]=src.a[i]};
 const copy=B=>({n:B.n,a:B.a.slice()});
 /* ---------- nền theo vùng ---------- */
 function grassB(v){const B=mkB(),r=rnd(100+v*17);rect(B,0,0,16,16,v===4?'#3E8E37':v===5?'#6FA83A':'#4DA843');
  const n=[10,16,16,16,30,26][v];for(let i=0;i<n;i++){const x=r()*16|0,y=r()*16|0;put(B,x,y,v===4?(r()<.6?'#2f7a2c':'#4DA843'):v===5?(r()<.5?'#C9C06A':'#4DA843'):r()<.5?'#3E8E37':'#5EC252')}
  const fl=(x,y,pc,cc)=>{put(B,x,y-1,pc);put(B,x-1,y,pc);put(B,x+1,y,pc);put(B,x,y+1,pc);put(B,x,y,cc)};
  if(v===1)for(let k=0;k<3;k++){const x=2+(r()*11|0),y=2+(r()*10|0);put(B,x,y,'#5EC252');put(B,x-1,y+1,'#5EC252');put(B,x+1,y+1,'#5EC252');put(B,x,y+1,'#3E8E37');put(B,x,y+2,'#3E8E37')}
  if(v===2){fl(4,4,'#FFFFFF','#FFEB3B');fl(11,6,'#FFEB3B','#FFFFFF');fl(6,12,'#FFFFFF','#FFEB3B')}
  if(v===3){fl(11,4,'#42A5F5','#E3F2FD');fl(4,11,'#42A5F5','#E3F2FD');put(B,8,8,'#2E7D32');put(B,9,8,'#2E7D32');put(B,8,9,'#2E7D32');put(B,9,9,'#43A047')}
  return B}
 function slabB(v){const B=mkB(),r=rnd(300+v*13);rect(B,0,0,16,16,'#78909C');
  for(let i=0;i<16;i++){put(B,i,7,'#455A64');put(B,7,i,'#455A64');put(B,i,0,'#90A4AE');put(B,0,i,'#90A4AE');put(B,i,8,'#90A4AE');put(B,8,i,'#90A4AE')}
  for(let i=0;i<10;i++)put(B,r()*16|0,r()*16|0,r()<.5?'#6a8290':'#8aa0ab');
  if(v===1){let x=3,y=2;for(let k=0;k<9;k++){put(B,x,y,'#37474F');x+=k%3===1?-1:1;y++}}
  if(v===2)for(let k=0;k<14;k++){const x=r()*16|0,y=r()*16|0;put(B,x,y,'#558B2F');put(B,x+1,y,'#689F38')}
  if(v===3){rect(B,9,9,6,6,'#3E2723');rect(B,10,10,4,4,'#4e342e');put(B,9,9,'#78909C')}
  if(v===4){rect(B,3,3,10,10,'#90A4AE');rect(B,4,4,8,8,'#78909C');rect(B,6,6,4,4,'#455A64');put(B,7,7,'#90A4AE')}
  if(v===5)for(let k=0;k<22;k++){const x=r()*16|0,y=r()*16|0;put(B,x,y,r()<.6?'#37474F':'#212121')}
  return B}
 function snowB(v){const B=mkB(),r=rnd(500+v*11);rect(B,0,0,16,16,'#E3F2FD');
  for(let i=0;i<18;i++)put(B,r()*16|0,r()*16|0,r()<.5?'#FFFFFF':'#90CAF9');
  if(v===1)for(let y=3;y<16;y+=5)for(let x=0;x<16;x++)put(B,x,y+Math.round(Math.sin(x*.7))>>0,'#90CAF9');
  if(v===2){rect(B,3,4,3,2,'#9aa5b1');rect(B,10,10,3,2,'#78909C');put(B,3,4,'#cfd8dc');put(B,10,10,'#cfd8dc')}
  if(v===3)for(let k=0;k<5;k++){const x=1+(r()*13|0),y=4+(r()*9|0);put(B,x,y,'#80DEEA');put(B,x,y-1,'#4DD0E1');put(B,x,y-2,'#26C6DA')}
  if(v===4)for(let k=0;k<4;k++){const x=2+(r()*11|0),y=2+(r()*11|0);put(B,x,y,'#4FC3F7');put(B,x-1,y,'#B3E5FC');put(B,x+1,y,'#B3E5FC');put(B,x,y-1,'#B3E5FC');put(B,x,y+1,'#B3E5FC')}
  return B}
 function obsB(v){const B=mkB(),r=rnd(700+v*7);rect(B,0,0,16,16,'#23192D');
  for(let i=0;i<24;i++)put(B,r()*16|0,r()*16|0,r()<.6?'#322340':'#1a1224');
  if(v===1){for(let k=0;k<12;k++)put(B,2+k,13-k,'#D50000'),put(B,3+k,13-k,'#FF6D00');put(B,8,7,'#FFD600')}
  if(v===2)for(let k=0;k<7;k++){put(B,r()*16|0,r()*16|0,'#FF6D00');put(B,r()*16|0,r()*16|0,'#9e9e9e')}
  if(v===3){rect(B,2,2,12,1,'#AB47BC');rect(B,2,13,12,1,'#AB47BC');rect(B,2,2,1,12,'#AB47BC');rect(B,13,2,1,12,'#AB47BC');rect(B,7,7,2,2,'#CE93D8')}
  return B}
 function sandB(v){const B=mkB(),r=rnd(900+v*13);rect(B,0,0,16,16,v===4?'#CDB27A':'#EAD49A');
  for(let i=0;i<20;i++)put(B,r()*16|0,r()*16|0,r()<.5?'#D9BC7A':'#F5E6B8');
  if(v===1){put(B,4,5,'#F7B7C8');put(B,5,5,'#F7B7C8');put(B,4,6,'#E58BA6');put(B,11,10,'#fff');put(B,12,10,'#F7B7C8')}
  if(v===2){const x=8,y=8,c='#FF8A65';put(B,x,y-2,c);put(B,x-1,y-1,c);put(B,x,y-1,c);put(B,x+1,y-1,c);put(B,x-2,y,c);put(B,x-1,y,c);put(B,x,y,'#FFAB91');put(B,x+1,y,c);put(B,x+2,y,c);put(B,x-1,y+1,c);put(B,x+1,y+1,c)}
  if(v===3){rect(B,3,9,8,2,'#A8794A');rect(B,3,9,8,1,'#C99A66');put(B,10,10,'#7a5230')}
  return B}
 function plainB(v){const B=mkB(),r=rnd(950+v*17);rect(B,0,0,16,16,v===4?'#69A83D':'#7DBB4A');
  for(let i=0;i<22;i++)put(B,r()*16|0,r()*16|0,r()<.5?'#6AAA3C':'#92CC5E');
  const wh=(x,y)=>{put(B,x,y,'#E8C860');put(B,x,y-1,'#F2D878');put(B,x,y-2,'#E8C860');put(B,x-1,y-1,'#C9A030');put(B,x+1,y-1,'#C9A030');put(B,x,y+1,'#8DBB4A')};
  if(v===1){wh(4,6);wh(11,12)}
  if(v===2){const fl=(x,y,pc,cc)=>{put(B,x,y-1,pc);put(B,x-1,y,pc);put(B,x+1,y,pc);put(B,x,y+1,pc);put(B,x,y,cc)};fl(5,5,'#F48FB1','#FFF59D');fl(12,10,'#FFFFFF','#FFEB3B')}
  if(v===3){wh(8,8);put(B,3,12,'#E8C860');put(B,12,4,'#E8C860')}
  return B}
 function swampB(v){const B=mkB(),r=rnd(990+v*19);rect(B,0,0,16,16,v===4?'#243a2e':'#2F4A3A');
  for(let i=0;i<24;i++)put(B,r()*16|0,r()*16|0,r()<.55?'#3F6A4A':'#243a2e');
  if(v===1){rect(B,3,9,6,3,'#1F3A3A');rect(B,4,10,4,1,'#2a5a5a');put(B,5,10,'#9AFF6A')}
  if(v===2)for(let k=0;k<4;k++){const x=2+(r()*12|0),y=2+(r()*12|0);put(B,x,y,'#9AFF6A');put(B,x,y+1,'#5aa83a')}
  if(v===3){rect(B,9,3,5,4,'#4a7a3a');put(B,10,4,'#6aaa4a');put(B,12,5,'#6aaa4a')}
  return B}
 function canyonB(v){const B=mkB(),r=rnd(1010+v*23);rect(B,0,0,16,16,v===4?'#9A4630':'#B5573A');
  for(let i=0;i<26;i++)put(B,r()*16|0,r()*16|0,r()<.5?'#A24A30':'#C9744A');
  if(v===1){let x=2,y=3;for(let k=0;k<10;k++){put(B,x,y,'#6A2E1E');x+=k%3?1:0;y+=k%3?0:1;if(k%4===3)y++}}
  if(v===2){rect(B,10,9,3,2,'#8F4128');put(B,10,9,'#D68A5A');rect(B,3,4,2,2,'#8F4128')}
  if(v===3)for(let k=0;k<6;k++)put(B,r()*16|0,r()*16|0,'#E0A070');
  return B}
 function plankB(){const B=mkB(),r=rnd(77);rect(B,0,0,16,16,'#6a4a2a');for(let y=0;y<16;y+=4){rect(B,0,y+3,16,1,'#3a2a1a');rect(B,0,y,16,1,'#8a6a3a')}for(let i=0;i<10;i++)put(B,r()*16|0,r()*16|0,'#7a5a32');return B}
 const GB={forest:grassB,ruins:slabB,ice:snowB,tower:obsB,coast:sandB,plains:plainB,swamp:swampB,canyon:canyonB};
 const W_={coast:[[52,0],[70,1],[82,2],[92,3],[100,4]],plains:[[50,0],[66,1],[82,2],[92,3],[100,4]],swamp:[[50,0],[68,1],[84,2],[94,3],[100,4]],canyon:[[55,0],[72,1],[86,2],[96,3],[100,4]],forest:[[60,0],[75,1],[85,2],[93,3],[100,5]],ruins:[[50,0],[65,1],[80,2],[88,3],[95,4],[100,5]],ice:[[55,0],[70,1],[80,2],[88,3],[100,4]],tower:[[60,0],[75,1],[90,2],[100,3]]};
 const hv=(x,y)=>Math.abs((x*73856093)^(y*19349663))%100;
 function groundC(th,x,y,deep){const v=deep?4:(W_[th].find(w=>hv(x,y)<w[0])||W_[th][0])[1];
  return memo('g|'+th+v,()=>cvs((GB[th]||obsB)(v)))}
 /* ---------- vật thể (vẽ chồng lên nền, viền mực 1px) ---------- */
 const G3=['#5EC252','#4DA843','#3E8E37'];
 const S_={
  oak(){const B=mkB();rect(B,7,12,3,3,'#7a4a24');put(B,7,12,'#9a6a3a');put(B,7,13,'#9a6a3a');put(B,9,13,'#5a3416');disc(B,8,8.8,4.7,G3);disc(B,8,6,3.9,G3);disc(B,8,3.8,2.7,G3);return cvs(outline(B,OL))},
  bush(){const B=mkB();disc(B,8,10.2,5.2,G3);for(const[x,y]of[[6,9],[10,10],[8,12],[5,11],[11,12]])put(B,x,y,'#E53935');return cvs(outline(B,OL))},
  rock(){const B=mkB();disc(B,6,10.5,4.4,['#B0BEC5','#78909C','#455A64']);for(const[x,y]of[[4,7],[5,6],[6,6],[7,7]])put(B,x,y,'#558B2F');
   rect(B,11,11,2,3,'#F5E6C8');disc(B,12,10.2,2.6,['#EF5350','#E53935','#B71C1C']);put(B,11,9,'#fff');put(B,13,10,'#fff');return cvs(outline(B,OL))},
  pine(){const B=mkB(),P=['#3f8a5d','#2f6b4a','#1f4a34'],Sn=['#FFFFFF','#E3F2FD','#90CAF9'];rect(B,7,13,2,2,'#5a3a22');tri(B,8,1,5,3,P);tri(B,8,4,5,4,P);tri(B,8,8,6,5,P);tri(B,8,1,2,1,Sn);tri(B,8,4,2,2,Sn);tri(B,8,8,2,3,Sn);return cvs(outline(B,OL))},
  spike(){const B=mkB(),P=['#B3E5FC','#4FC3F7','#0288D1'];tri(B,5,6,9,2,P);tri(B,10,3,12,3,P);tri(B,8,9,6,2,P);return cvs(outline(B,'#01579B'))},
  srock(){const B=mkB();disc(B,8,10.5,5,['#CFD8DC','#90A4AE','#546E7A']);rect(B,5,6,6,2,'#FFFFFF');put(B,4,8,'#E3F2FD');return cvs(outline(B,OL))},
  crystal(){const B=mkB(),P=['#CE93D8','#AB47BC','#6A1B9A'];tri(B,5,6,9,2,P);tri(B,10,2,13,3,P);tri(B,8,9,6,2,P);put(B,10,5,'#fff');return cvs(outline(B,'#12081c'))},
  pillar(){const B=mkB();rect(B,3,2,10,13,'#322340');rect(B,3,2,3,13,'#44325a');rect(B,11,2,2,13,'#1a1224');rect(B,7,6,2,5,'#AB47BC');rect(B,6,8,4,1,'#AB47BC');return cvs(outline(B,'#0d0816'))},
  torch(){const B=mkB();rect(B,6,9,4,6,'#455A64');rect(B,5,8,6,2,'#6d6d7a');tri(B,8,1,7,2,['#CE93D8','#7C4DFF','#304FFE']);put(B,8,5,'#fff');put(B,8,6,'#fff');return cvs(outline(B,'#12081c'))},
  col(){const B=mkB();rect(B,5,4,6,11,'#90A4AE');rect(B,9,4,2,11,'#78909C');rect(B,8,4,3,3,null);rect(B,4,13,8,2,'#78909C');for(const y of[8,11])rect(B,5,y,6,1,'#455A64');return cvs(outline(B,OL))},
  fence(){const B=mkB();for(const x of[2,6,10,13]){rect(B,x,3,2,12,'#8d4a35');put(B,x,2,'#8d4a35')}rect(B,1,6,14,1,'#6d3a2a');rect(B,1,11,14,1,'#6d3a2a');return cvs(outline(B,OL))},
  wall(){const B=mkB();rect(B,0,0,16,16,'#78909C');for(let r=0;r<4;r++){const y=r*4,o=(r%2)*4;rect(B,0,y+3,16,1,'#455A64');rect(B,0,y,16,1,'#90A4AE');for(let x=o;x<16;x+=8)rect(B,x,y,1,3,'#455A64')}return cvs(B)},
  wall2(){const B=mkB();rect(B,0,4,16,12,'#78909C');for(let r=1;r<4;r++){const y=r*4,o=(r%2)*4;rect(B,0,y+3,16,1,'#455A64');rect(B,0,y,16,1,'#90A4AE');for(let x=o;x<16;x+=8)rect(B,x,y,1,3,'#455A64')}
   rect(B,9,4,7,3,null);put(B,10,7,'#455A64');for(let y=4;y<14;y++)put(B,2+(y%3===0?1:0),y,'#558B2F');put(B,4,9,'#689F38');put(B,1,12,'#689F38');return cvs(outline(B,OL))},
  palm(){const B=mkB();rect(B,7,9,2,6,'#a8743e');put(B,8,8,'#a8743e');put(B,6,14,'#6b4423');put(B,9,14,'#6b4423');
   const lf=(dx,dy)=>{for(let i=1;i<=5;i++)put(B,8+Math.round(dx*i),7+Math.round(dy*i+i*i*.14),i>3?'#2E7D32':'#43A047')};lf(-1.2,-.35);lf(1.2,-.35);lf(-.8,-.75);lf(.8,-.75);lf(0,-1);
   put(B,7,8,'#6D4C41');put(B,9,8,'#6D4C41');return cvs(outline(B,OL))},
  coral(){const B=mkB();disc(B,7,11,4,['#F8BBD0','#F06292','#AD1457']);disc(B,11,10,2.8,['#FFCCBC','#FF8A65','#BF360C']);put(B,6,9,'#fff');return cvs(outline(B,OL))},
  wheat(){const B=mkB();for(const x of[2,5,8,11,13]){rect(B,x,6+((x*7)%3),1,9,'#C9A030');rect(B,x-1,3+((x*5)%3),3,4,'#F2D878');put(B,x,2+((x*5)%3),'#FFE9A0');put(B,x-1,4,'#E8C860');put(B,x+1,5,'#E8C860')}return cvs(outline(B,OL))},
  haystack(){const B=mkB();disc(B,8,9.5,6,['#F2D878','#E0B848','#B8902A']);rect(B,3,10,10,1,'#8a6a1a');rect(B,4,6,8,1,'#B8902A');put(B,8,3,'#F2D878');put(B,7,4,'#E0B848');put(B,9,4,'#E0B848');return cvs(outline(B,OL))},
  deadtree(){const B=mkB(),c='#4a3626';rect(B,7,8,2,7,'#3a2a1e');put(B,6,14,'#3a2a1e');put(B,9,14,'#3a2a1e');rect(B,4,6,4,1,c);put(B,4,5,c);put(B,3,4,c);rect(B,9,5,4,1,c);put(B,12,4,c);put(B,13,3,c);rect(B,7,3,1,5,c);put(B,7,2,c);for(const[x,y]of[[4,3],[12,2],[8,1],[6,6],[10,4]])put(B,x,y,'#6FD05A');return cvs(outline(B,OL))},
  swmush(){const B=mkB();rect(B,7,10,2,5,'#d8d0b0');disc(B,8,8,4.6,['#B388FF','#7C4DFF','#4527A0']);put(B,6,7,'#9AFF6A');put(B,9,6,'#9AFF6A');put(B,10,8,'#9AFF6A');put(B,5,9,'#9AFF6A');return cvs(outline(B,OL))},
  mossrock(){const B=mkB();disc(B,8,10.5,5.2,['#7a8a82','#5a6a62','#33423c']);rect(B,5,6,6,2,'#5aa83a');put(B,4,8,'#6FD05A');put(B,11,7,'#6FD05A');return cvs(outline(B,OL))},
  mesa(){const B=mkB();rect(B,4,3,8,12,'#C9744A');rect(B,4,3,3,12,'#E0905A');rect(B,10,3,2,12,'#8F4128');for(const y of[6,9,12])rect(B,4,y,8,1,'#A24A30');rect(B,3,14,10,1,'#8F4128');rect(B,5,2,6,1,'#E0905A');return cvs(outline(B,OL))},
  cactus(){const B=mkB();rect(B,7,4,3,11,'#4CAF50');rect(B,7,4,1,11,'#81C784');rect(B,9,4,1,11,'#2E7D32');rect(B,3,7,4,2,'#4CAF50');rect(B,3,5,2,3,'#4CAF50');rect(B,10,9,4,2,'#4CAF50');rect(B,12,6,2,4,'#4CAF50');put(B,8,3,'#F48FB1');put(B,13,5,'#F48FB1');return cvs(outline(B,OL))},
  redrock(){const B=mkB();disc(B,8,10.5,5,['#E0905A','#B5573A','#6A2E1E']);rect(B,5,7,5,1,'#F0B080');put(B,11,9,'#8F4128');return cvs(outline(B,OL))},
  chest(open){const B=mkB();rect(B,2,8,12,6,'#8a5a2b');rect(B,2,13,12,1,'#5a3a1a');
   if(open){rect(B,2,3,12,3,'#a8743e');rect(B,3,6,10,2,'#2a1a0a');put(B,6,7,'#FFD54F');put(B,9,6,'#FFF59D');put(B,10,7,'#FFD54F')}
   else{rect(B,2,5,12,3,'#a8743e');put(B,2,5,null);put(B,13,5,null);rect(B,2,9,12,1,'#E8B84A');rect(B,7,8,2,3,'#FFD54F');put(B,3,6,'#c98f55')}
   return cvs(outline(B,OL))},
  fountain(){const B=mkB();rect(B,2,8,12,6,'#90A4AE');rect(B,2,13,12,1,'#607D8B');rect(B,3,9,10,3,'#29B6F6');rect(B,4,10,3,1,'#B3E5FC');rect(B,7,3,2,6,'#B0BEC5');for(const[x,y]of[[7,2],[8,2],[6,3],[9,3],[5,4],[10,4]])put(B,x,y,'#B3E5FC');return cvs(outline(B,OL))},
  sign(){const B=mkB();rect(B,7,8,2,7,'#7a4a24');rect(B,3,3,10,6,'#C79A5A');rect(B,3,3,10,1,'#e0b878');rect(B,5,5,6,1,'#FFF3C4');rect(B,5,7,4,1,'#FFF3C4');return cvs(outline(B,OL))},
  portal(on){const B=mkB(24);for(let y=0;y<24;y++)for(let x=0;x<24;x++){const dx=x+.5-12,dy=y+.5-12,d=Math.sqrt(dx*dx+dy*dy);
    if(d<=11&&d>8.4)put(B,x,y,(dx*.6+dy*.9)<-3?'#8a8fa8':(dx*.6+dy*.9)>3?'#3a3f58':'#5f6480');
    else if(d<=8.4)put(B,x,y,on?(d<3?'#FFFFFF':d<5.8?'#80DEEA':'#00B8D4'):((x*7+y*3)%11===0?'#2b2640':'#14101f'))}
   rect(B,11,0,2,3,on?'#26C6DA':'#455A64');return cvs(outline(B,OL))}
 };
 const spr=(k,a)=>memo('s|'+k+(a===undefined?'':a),()=>S_[k](a));
 /* ---------- nhà (BD01) ---------- */
 function houseC(t,x,y,typ){const B=mkB();
  if(t===6){rect(B,0,0,16,16,'#C0392B');for(let r=0;r<4;r++){const yy=r*4;rect(B,0,yy+3,16,1,'#8E2A20');rect(B,0,yy,16,1,r?'#D45A4C':'#E57368');for(let xx=(r%2)*4;xx<16;xx+=8)rect(B,xx,yy,1,3,'#8E2A20')}rect(B,0,15,16,1,'#6e1f18');if(typ(x-1,y)!==6)rect(B,0,0,1,16,'#6e1f18');if(typ(x+1,y)!==6)rect(B,15,0,1,16,'#6e1f18')}
  else{rect(B,0,0,16,16,'#FFF4D6');rect(B,0,13,16,3,'#7a4a24');rect(B,0,0,16,1,'#d9c79a');
   if(t===7){rect(B,3,2,10,14,'#4a2c18');rect(B,4,3,8,13,'#7a4a24');rect(B,5,4,6,5,'#8a5a34');rect(B,10,10,2,2,'#FFD54F')}
   else if(typ(x-1,y)===7||typ(x+1,y)===7){rect(B,4,3,8,8,'#7a4a24');rect(B,5,4,6,6,'#7FD3FF');rect(B,5,7,6,1,'#7a4a24');rect(B,8,4,1,6,'#7a4a24');put(B,6,5,'#E1F5FE')}}
  return cvs(B)}
 /* ---------- đường: auto-tiling 4 cạnh + 4 góc trong ---------- */
 function fringe(B,m,dg,c1,c2){const d=(i,s)=>1+((hs(i,s,7)*3)|0);
  for(let i=0;i<16;i++){
   if(m&1){const k=d(i,1);for(let y=0;y<k;y++)put(B,i,y,y===k-1?c2:c1)}
   if(m&4){const k=d(i,3);for(let y=0;y<k;y++)put(B,i,15-y,y===k-1?c2:c1)}
   if(m&8){const k=d(i,4);for(let x=0;x<k;x++)put(B,x,i,x===k-1?c2:c1)}
   if(m&2){const k=d(i,2);for(let x=0;x<k;x++)put(B,15-x,i,x===k-1?c2:c1)}}
  if(dg&1)rect(B,14,0,2,2,c1);if(dg&2)rect(B,14,14,2,2,c1);if(dg&4)rect(B,0,14,2,2,c1);if(dg&8)rect(B,0,0,2,2,c1)}
 function edgeLine(B,m,c){for(let i=0;i<16;i++){if(m&1)put(B,i,0,c);if(m&4)put(B,i,15,c);if(m&8)put(B,0,i,c);if(m&2)put(B,15,i,c)}}
 function dirtB(c1,c2,c3,seed){const B=mkB(),r=rnd(seed);rect(B,0,0,16,16,c1);for(let i=0;i<24;i++)put(B,r()*16|0,r()*16|0,r()<.55?c2:c3);return B}
 function cobbleB(base,mortar,hi){const B=mkB();rect(B,0,0,16,16,base);for(let r=0;r<4;r++){const y=r*4,o=(r%2)*4;rect(B,0,y+3,16,1,mortar);rect(B,0,y,16,1,hi);for(let x=o;x<16;x+=8)rect(B,x,y,1,3,mortar)}return B}
 function magicB(){const B=mkB();rect(B,0,0,16,16,'#2E2240');rect(B,2,2,12,1,'#5b3a78');rect(B,2,13,12,1,'#5b3a78');rect(B,2,2,1,12,'#5b3a78');rect(B,13,2,1,12,'#5b3a78');rect(B,7,7,2,2,'#AB47BC');put(B,7,6,'#CE93D8');return B}
 function pathC(th,vil,m,dg){return memo('p|'+th+vil+m+'|'+dg,()=>{let B;
  if(th==='forest'&&!vil){B=dirtB('#CFA668','#B38A4C','#E2C38A',11);fringe(B,m,dg,'#4DA843','#3E8E37')}
  else if(th==='forest'||th==='ruins'){B=th==='forest'?cobbleB('#9aa7b0','#5f6b74','#b9c4cb'):cobbleB('#8fa3ad','#455A64','#b0c0c8');edgeLine(B,m,'#455A64')}
  else if(th==='ice'){B=dirtB('#B6D4EE','#90CAF9','#E3F2FD',23);fringe(B,m,dg,'#E3F2FD','#90CAF9')}
  else if(th==='coast'){B=dirtB('#D6B878','#C4A25E','#E8D0A0',31);fringe(B,m,dg,'#EAD49A','#CBB07A')}
  else if(th==='plains'){B=dirtB('#D8B070','#C09A58','#E8C888',33);fringe(B,m,dg,'#7DBB4A','#5a9a3a')}
  else if(th==='swamp'){B=plankB();edgeLine(B,m,'#2a1a10')}
  else if(th==='canyon'){B=dirtB('#C9825A','#B06A44','#DDA078',37);fringe(B,m,dg,'#B5573A','#8F4128')}
  else{B=magicB();edgeLine(B,m,'#12081c')}
  return cvs(B)})}
 /* ---------- chất lỏng động: nước / băng / dung nham (3 frame, 280ms) + bờ tự ghép + cầu ---------- */
 const BANK={coast:['#F5E6B8','#EAD49A'],plains:['#E8D3A0','#CFA668'],swamp:['#243a2e','#1a2a22'],canyon:['#C9744A','#8F4128'],forest:['#E8D3A0','#CFA668'],ice:['#E3F2FD','#90CAF9'],tower:['#23192D','#FF6D00']};
 function liquidC(th,f,m,rn,rs,bridge){return memo('l|'+th+f+'|'+m+'|'+rn+rs+bridge,()=>{const B=mkB();
  if(th==='forest'||th==='plains'){rect(B,0,0,16,16,'#1E88E5');for(let r=0;r<4;r++){const y=1+r*4,xo=(f*2+r*5)%16;for(let i=0;i<3;i++){put(B,(xo+i)%16,y,'#90CAF9');put(B,(xo+i)%16,y+1,'#42A5F5')}}}
  else if(th==='coast'){rect(B,0,0,16,16,'#2AAEE6');for(let r=0;r<4;r++){const y=1+r*4,xo=(f*3+r*5)%16;for(let i=0;i<4;i++){put(B,(xo+i)%16,y,'#E6F7FF');put(B,(xo+i+1)%16,y+1,'#7FD3F5')}}put(B,(f*5+3)%16,(f*3+9)%16,'#fff')}
  else if(th==='swamp'){rect(B,0,0,16,16,'#2F6A45');for(let r=0;r<4;r++){const y=2+r*4,xo=(f*2+r*6)%16;for(let i=0;i<3;i++)put(B,(xo+i)%16,y,'#3F8A58')}put(B,(f*5+3)%16,(f*3+7)%16,'#9AFF6A');put(B,(f*7+9)%16,(f*5+2)%16,'#9AFF6A');put(B,(f*3+12)%16,(f*2+12)%16,'#5aa83a')}
  else if(th==='canyon'){rect(B,0,0,16,16,'#B8683A');for(let r=0;r<4;r++){const y=1+r*4,xo=(f*2+r*5)%16;for(let i=0;i<3;i++){put(B,(xo+i)%16,y,'#E09A62');put(B,(xo+i)%16,y+1,'#8F4A28')}}}
  else if(th==='tower'){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const v=Math.sin((x+f*3)*.9)+Math.cos(y*1.1-f*2)+Math.sin((x+y)*.5+f);put(B,x,y,v>1.5?'#FFD600':v>.6?'#FF6D00':'#D50000')}}
  else{rect(B,0,0,16,16,'#4FC3F7');for(let k=-16;k<16;k+=8)for(let i=0;i<16;i++)put(B,(i+k+f*2+16)%16,i,'#B3E5FC');for(let i=0;i<9;i++)put(B,3+i+(i>4?0:0),7+(i%2)*2-(i>4?1:0),'#01579B')}
  const bc=BANK[th]||BANK.forest,d=(i,s)=>2+(hs(i,s,3)<.35?1:0);
  for(let i=0;i<16;i++){
   if(!(m&1)){const k=d(i,1);for(let y=0;y<k;y++)put(B,i,y,y===k-1?bc[1]:bc[0])}
   if(!(m&4)){const k=d(i,3);for(let y=0;y<k;y++)put(B,i,15-y,y===k-1?bc[1]:bc[0])}
   if(!(m&8)){const k=d(i,4);for(let x=0;x<k;x++)put(B,x,i,x===k-1?bc[1]:bc[0])}
   if(!(m&2)){const k=d(i,2);for(let x=0;x<k;x++)put(B,15-x,i,x===k-1?bc[1]:bc[0])}}
  if(bridge){const wood=['forest','plains','coast','swamp','canyon'].includes(th),c1=wood?'#A8743E':'#78909C',c2=wood?'#8A5A2B':'#607D8B',sm=wood?'#5a3a1a':'#37474F';
   for(let x=0;x<16;x++)for(let y=0;y<16;y++)put(B,x,y,x%4===3?sm:(x>>2)%2?c2:c1);
   if(rn){rect(B,0,0,16,3,wood?'#6b4423':'#455A64');rect(B,0,2,16,1,sm);for(const x of[1,7,13])rect(B,x,0,2,4,sm)}
   if(rs){rect(B,0,13,16,3,wood?'#6b4423':'#455A64');rect(B,0,13,16,1,sm);for(const x of[1,7,13])rect(B,x,12,2,4,sm)}}
  return cvs(B)})}
 /* ---------- bake bản đồ ---------- */
 let last=null;
 const isP=v=>v===3||v===4||v===7,isL=v=>v===2||v===4;
 function bake(z,m,ts){if(m.big&&m.cache&&m.cache.bk){last={m,list:m.cache.list,th:z.theme,ts};return m.cache.bk}const th0=z.theme,n=document.createElement('canvas');n.width=m.w*N;n.height=m.h*N;const g=n.getContext('2d');g.imageSmoothingEnabled=false;
  const typ=(x,y)=>x<0||y<0||x>=m.w||y>=m.h?1:m.T[y][x],list=[];
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=m.T[y][x],th=m.TH?m.TH[y][x]:th0;let c;
   if(t===2||t===4){const mk=(isL(typ(x,y-1))?1:0)|(isL(typ(x+1,y))?2:0)|(isL(typ(x,y+1))?4:0)|(isL(typ(x-1,y))?8:0);
    list.push({x,y,th,m:mk,b:t===4?1:0,rn:t===4&&!isP(typ(x,y-1))?1:0,rs:t===4&&!isP(typ(x,y+1))?1:0});continue}
   if(t===0)c=groundC(th,x,y);
   else if(t===1){const h=hv(x,y),deep=th==='forest'&&h<55;
    const base=th==='ruins'?(h<40?null:groundC(th,x,y)):groundC(th,x,y,deep);
    const key=th==='forest'?(h<55?'oak':h<78?'bush':'rock'):th==='ruins'?(h<40?'wall':h<65?'wall2':h<85?'col':'fence'):th==='ice'?(h<50?'pine':h<80?'spike':'srock'):th==='coast'?(h<50?'palm':h<80?'coral':'srock'):th==='plains'?(h<55?'wheat':h<72?'haystack':h<86?'bush':'rock'):th==='swamp'?(h<45?'deadtree':h<78?'swmush':'mossrock'):th==='canyon'?(h<45?'mesa':h<75?'cactus':'redrock'):(h<45?'crystal':h<75?'pillar':'torch');
    c=memo('o|'+th+key+(base?hv(x,y):'n'),()=>{const o=document.createElement('canvas');o.width=o.height=N;const og=o.getContext('2d');if(base)og.drawImage(base,0,0);og.drawImage(spr(key),0,0);return o})}
   else if(t===3){const vil=m.vil?m.vil(x,y):(!!z.village&&x<=13);let mk=0,dg=0;
    if(!isP(typ(x,y-1)))mk|=1;if(!isP(typ(x+1,y)))mk|=2;if(!isP(typ(x,y+1)))mk|=4;if(!isP(typ(x-1,y)))mk|=8;
    if(!(mk&1)&&!(mk&2)&&!isP(typ(x+1,y-1)))dg|=1;if(!(mk&4)&&!(mk&2)&&!isP(typ(x+1,y+1)))dg|=2;if(!(mk&4)&&!(mk&8)&&!isP(typ(x-1,y+1)))dg|=4;if(!(mk&1)&&!(mk&8)&&!isP(typ(x-1,y-1)))dg|=8;
    c=pathC(th,vil,mk,dg)}
   else if(t===5||t===6||t===7)c=memo('h|'+t+'|'+(t===5?(typ(x-1,y)===7||typ(x+1,y)===7?1:0):t===6?(typ(x-1,y)!==6?1:0)+(typ(x+1,y)!==6?2:0):0),()=>houseC(t,x,y,typ));
   else if(t===8||t===9){c=memo('d|'+t,()=>{const o=document.createElement('canvas');o.width=o.height=N;const og=o.getContext('2d');og.drawImage(pathC('forest',true,0,0),0,0);og.drawImage(spr(t===8?'fountain':'sign'),0,0);return o})}
   else c=groundC(th,x,y);
   g.drawImage(c,x*N,y*N)}
  if(m.big){m.cache.bk=n;m.cache.list=list;last={m,list,th:th0,ts};return n}
  const out=document.createElement('canvas');out.width=m.w*ts;out.height=m.h*ts;const og=out.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(n,0,0,out.width,out.height);
  last={m,list,th:th0,ts};return out}
 /* nước / dung nham / cầu vẽ đè theo frame (chỉ ô nhìn thấy) */
 function anim(g,Wd,ox,oy){const L=last;if(!L||L.m!==Wd.m)return;const f=Math.floor(Wd.t*1000/280)%3,ts=Wd.ts||L.ts,cw=g.canvas.width,ch=g.canvas.height;g.imageSmoothingEnabled=false;
  for(const a of L.list){const X=ox+a.x*ts,Y=oy+a.y*ts;if(X>cw||Y>ch||X<-ts||Y<-ts)continue;g.drawImage(liquidC(a.th||L.th,f,a.m,a.rn,a.rs,a.b),X,Y,ts,ts)}}
 const pickTs=(w,h)=>N*Math.max(2,Math.min(4,Math.round(Math.min(w/14,h/9)/N)));
 function chest(g,open,X,Y,ts,t){g.imageSmoothingEnabled=false;if(!open){g.fillStyle='rgba(255,230,120,'+(.18+.12*Math.sin(t*5))+')';g.beginPath();g.arc(X+ts/2,Y+ts*.6,ts*.55,0,7);g.fill()}g.drawImage(spr('chest',open?1:0),X,Y,ts,ts)}
 function portal(g,on,X,Y,ts,t){g.imageSmoothingEnabled=false;const s=ts*1.5,cx=X+ts/2,cy=Y+ts/2;if(on){g.fillStyle='rgba(90,223,255,'+(.2+.12*Math.sin(t*4))+')';g.beginPath();g.arc(cx,cy,s*.62,0,7);g.fill()}g.drawImage(spr('portal',on?1:0),cx-s/2,cy-s/2,s,s)}
 return{bake,anim,pickTs,chest,portal,N,spr,groundC,pathC,liquidC}
})();
