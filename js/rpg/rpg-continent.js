'use strict';
/* ===== RPG CONTINENT — ĐẠI LỤC LIỀN MẠCH 180×140 (ANIME BATTLE: CHAOSWARS) =====
 Gộp 4 vùng thành MỘT bản đồ (theo CLAUDE.md mục 3 + PDF Phần I):
   Tây Nam: Rừng Linh Hồn (làng Khởi Nguyên)   Đông Nam: Thành Phố Đổ Nát (nối rừng qua cầu đá + sông)
   Tây Bắc: Vùng Đất Băng (nối từ phía Bắc rừng)  Đông Bắc: Tháp Ma Vương (nối từ Đổ Nát và Băng qua hẻm núi)
 4 cửa ải đều có KẾT GIỚI (obj 'barrier') chặn đường tới khi zoneOpen(vùng đích) đạt điều kiện:
   rừng→đổ nát | rừng→băng | đổ nát→tháp | băng→tháp.
 Mỗi vùng có 2 Cổng Dịch Chuyển (obj 'wp'); đi tới gần là tự kích hoạt, bấm A để dịch chuyển giữa các cổng đã kích hoạt.
 Loại ô giữ nguyên của rpg-world: 0 nền,1 vật cản,2 nước/dung nham,3 đường,4 cầu,5 tường nhà,6 mái,7 cửa,8 đài phun,9 bảng.
 Thêm: m.TH[y][x] = theme của từng ô (rpg-tiles vẽ theo ô), m.Z[y][x] = id vùng, m.big = 1 (bake giữ 16px, vẽ cắt theo khung nhìn).
 API: RPGContinent.make(D) -> bản đồ mới (địa hình dùng chung, objs sao chép mới mỗi lần vào game). */
const RPGContinent=(function(){
 const W=180,H=140,SEED=20261220,BLOCK={1:1,2:1,5:1,6:1,8:1,9:1};
 const rngf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 /* đường biên giữa các vùng (uốn lượn nhẹ): x≈90 theo trục dọc, y≈70 theo trục ngang */
 const bxAt=y=>90+Math.round(5*Math.sin(y/11)+3*Math.sin(y/5.3+1));
 const byAt=x=>70+Math.round(4*Math.sin(x/13)+3*Math.sin(x/6+2));
 const zoneOf=(x,y)=>y<byAt(x)?(x<bxAt(y)?'ice':'tower'):(x<bxAt(y)?'forest':'ruins');
 const NB=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[1,-1],[-1,1]];
 let TPL=null;
 function build(D){
  const r=rngf(SEED),zs={};D.zones.forEach(z=>zs[z.id]=z);
  const T=Array.from({length:H},()=>new Array(W).fill(0)),Z=Array.from({length:H},()=>new Array(W)),TH=Array.from({length:H},()=>new Array(W));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const z=zoneOf(x,y);Z[y][x]=z;TH[y][x]=zs[z].theme}
  const inb=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1,dist=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
  /* điểm mốc */
  const fr=bxAt(105),fiY=byAt(40),rtY=byAt(135),itX=bxAt(35);
  const KP={
   forest:{spawn:[7,112],wps:[[5,110,'Làng Khởi Nguyên'],[62,108,'Cầu Gỗ Rừng Linh Hồn']],boss:[76,105]},
   ruins:{spawn:[fr+9,105],wps:[[fr+8,102,'Cổng Thành Đổ Nát'],[150,104,'Quảng Trường Cổ']],boss:[132,88]},
   ice:{spawn:[40,fiY-6],wps:[[37,fiY-7,'Hẻm Núi Tuyết'],[58,33,'Hồ Băng Phản Chiếu']],boss:[78,36]},
   tower:{spawn:[itX+7,35],wps:[[itX+8,32,'Chân Tháp Ma Vương'],[135,rtY-7,'Hẻm Núi Dung Nham']],boss:[165,12]}};
  /* 1. rải vật cản theo mật độ vùng */
  const dens={forest:.16,ruins:.15,ice:.13,tower:.16};
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(r()<dens[Z[y][x]])T[y][x]=1;
  /* 2. nước / băng / dung nham trong từng vùng */
  for(let y=byAt(45)+4;y<H-1;y++){const rx=45+Math.round(2*Math.sin(y/7));for(const x of[rx,rx+1])if(Z[y][x]==='forest')T[y][x]=2}      // sông trong rừng
  const lake=(cx,cy,a,b,zid)=>{for(let y=cy-b;y<=cy+b;y++)for(let x=cx-a;x<=cx+a;x++)if(inb(x,y)&&Z[y][x]===zid&&((x-cx)/a)**2+((y-cy)/b)**2<=1)T[y][x]=2};
  lake(58,44,9,6,'ice');lake(24,26,8,5,'ice');lake(68,14,7,4,'ice');
  const river=(pts,zid,w)=>{for(let i=0;i<pts.length-1;i++){let[x,y]=pts[i];const[tx,ty]=pts[i+1];for(;;){for(let dy=0;dy<w;dy++)for(let dx=0;dx<w;dx++)if(inb(x+dx,y+dy)&&Z[y+dy][x+dx]===zid)T[y+dy][x+dx]=2;if(x===tx&&y===ty)break;if(Math.abs(tx-x)>=Math.abs(ty-y)&&x!==tx)x+=Math.sign(tx-x);else if(y!==ty)y+=Math.sign(ty-y)}}};
  river([[112,2],[120,14],[126,26],[119,40],[128,52],[150,56]],'tower',2);river([[170,25],[158,36],[160,48]],'tower',2);
  /* 3. khung ngoài, khối núi trung tâm, dải biên giới giữa các vùng (sông giữa rừng–đổ nát, núi ở các biên khác) */
  for(let x=0;x<W;x++){T[0][x]=1;T[H-1][x]=1}for(let y=0;y<H;y++){T[y][0]=1;T[y][W-1]=1}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
   if(Math.abs(x-90)<=8&&Math.abs(y-70)<=8){T[y][x]=1;continue}
   const z=Z[y][x];let other=null;for(const[dx,dy]of NB){const q=zoneOf(x+dx,y+dy);if(q!==z){other=q;break}}
   if(other)T[y][x]=((z==='forest'&&other==='ruins')||(z==='ruins'&&other==='forest'))?2:1}
  /* 4. sân trống quanh spawn / cổng / boss */
  const clrAll=(cx,cy,rad)=>{for(let y=cy-rad;y<=cy+rad;y++)for(let x=cx-rad;x<=cx+rad;x++)if(inb(x,y))T[y][x]=0};
  for(const k in KP){const v=KP[k];clrAll(v.spawn[0],v.spawn[1],3);v.wps.forEach(w=>clrAll(w[0],w[1],2));clrAll(v.boss[0],v.boss[1],3)}
  /* 5. đường chính (rộng 3 ô; đi qua nước/dung nham thì thành cầu; xuyên dải biên giới tạo thành cửa ải) */
  const carve=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(inb(X,Y)){if(T[Y][X]===2)T[Y][X]=4;else if(T[Y][X]!==4)T[Y][X]=3}}};
  const road=pts=>{for(let i=0;i<pts.length-1;i++){let[x,y]=pts[i];const[tx,ty]=pts[i+1];carve(x,y);while(x!==tx||y!==ty){if(Math.abs(tx-x)>=Math.abs(ty-y)&&x!==tx)x+=Math.sign(tx-x);else if(y!==ty)y+=Math.sign(ty-y);carve(x,y)}}};
  road([[7,112],[18,112],[30,110],[46,104],[62,106],[76,105],[fr-6,105],[fr+10,105]]);          // rừng → cầu đá → đổ nát
  road([[30,110],[36,96],[40,86],[40,fiY+4],[40,fiY-7]]);                                        // rừng → hẻm núi tuyết
  road([[fr+10,105],[110,105],[125,104],[132,96],[132,88],[135,rtY+8],[135,rtY+3],[135,rtY-8]]); // đổ nát → hẻm dung nham
  road([[125,104],[150,104],[165,118]]);
  road([[40,fiY-7],[40,52],[48,40],[58,32],[70,34],[78,36],[itX-6,35],[itX+7,35]]);                // băng → tháp
  road([[itX+7,35],[115,30],[125,22],[140,18],[165,12]]);
  road([[135,rtY-8],[135,40],[140,20]]);
  /* 6. làng Khởi Nguyên (rừng) */
  const vy=112;
  for(let y=vy-7;y<=vy+7;y++)for(let x=3;x<=20;x++)if(T[y][x]!==2)T[y][x]=0;
  const house=(hx,hy)=>{for(let i=0;i<4;i++)T[hy][hx+i]=6;for(let i=0;i<4;i++)T[hy+1][hx+i]=5;T[hy+1][hx+1]=7};
  house(6,vy-6);house(12,vy-6);house(12,vy+4);T[vy-2][11]=8;T[vy-1][7]=9;
  for(let x=3;x<=20;x++)T[vy][x]=3;
  const vil=(x,y)=>x>=3&&x<=20&&y>=vy-7&&y<=vy+7;
  /* 7. đối tượng: NPC, cổng dịch chuyển, boss, kết giới */
  const objs=[];
  const npc=(id,x,y,n,col,look)=>{T[y][x]=0;objs.push({t:'npc',id,x,y,n,col,look})};
  npc('elder',9,vy-2,'Trưởng Làng','#7a5ac8','elder');npc('shop',14,vy+1,'Chủ Cửa Hàng','#3aa860','shop');npc('inn',9,vy+2,'Chủ Quán Trọ','#d4863a','inn');
  for(const k of['ruins','ice','tower']){const s=KP[k].spawn;npc('elder',s[0]+2,s[1]-2,'Người Dẫn Đường','#7a5ac8','elder');npc('inn',s[0]+2,s[1]+2,'Lửa Trại','#d4863a','inn')}
  /* NPC03–NPC10: tìm ô trống gần vị trí mong muốn */
  const occ=new Set(objs.map(o=>o.x+','+o.y));
  const near=(tx,ty)=>{for(let r=0;r<9;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=tx+dx,y=ty+dy;if(inb(x,y)&&T[y][x]===0&&!occ.has(x+','+y)){occ.add(x+','+y);return[x,y]}}return[tx,ty]};
  const npc2=(id,look,tx,ty,n,col,extra)=>{const[x,y]=near(tx,ty);objs.push(Object.assign({t:'npc',id,look,x,y,n,col},extra||{}))};
  npc2('smith','npc03',17,vy-2,'Thợ Rèn Vũ Khí','#8a5a3a');npc2('priest','npc04',13,vy-2,'Nữ Tu Sĩ Đền Thờ','#58b8f0');npc2('astro','npc05',17,vy+2,'Nhà Chiêm Tinh Gacha','#2a3a9a');
  npc2('bounty','npc07',5,vy+2,'Hội Trưởng Tiền Thưởng','#a81a1a');npc2('girl','npc08',8,vy+4,'Thiếu Nữ Làng Khởi Nguyên','#f08a2a');npc2('sage','npc10',19,vy+3,'Nhà Nghiên Cứu Quái Vật','#3aa868');
  npc2('captain','npc09',49,106,'Thuyền Trưởng Bến Cảng','#2a4a9a');
  npc2('guard','npc06',fr-5,102,'Vệ Binh Biên Giới','#3a6ac0',{to:'ruins'});npc2('guard','npc06',44,fiY+5,'Vệ Binh Biên Giới','#3a6ac0',{to:'ice'});
  npc2('guard','npc06',139,rtY+5,'Vệ Binh Biên Giới','#3a6ac0',{to:'tower'});npc2('guard','npc06',itX-5,32,'Vệ Binh Biên Giới','#3a6ac0',{to:'tower'});
  for(const k in KP){KP[k].wps.forEach((w,i)=>{T[w[1]][w[0]]=0;T[w[1]+1][w[0]]=T[w[1]+1][w[0]]||0;objs.push({t:'wp',id:'wp_'+k+'_'+i,x:w[0],y:w[1],zone:k,n:'Cổng Dịch Chuyển · '+w[2]})});
   const b=KP[k].boss;T[b[1]][b[0]]=0;objs.push({t:'boss',x:b[0],y:b[1],boss:zs[k].boss,zone:k})}
  const barrier=(to,pts)=>pts.forEach((p,i)=>{objs.push({t:'barrier',id:'bar_'+to+'_'+objs.length,x:p[0],y:p[1],to})});
  barrier('ruins',[[fr,104],[fr,105],[fr,106]]);           // cầu đá rừng → đổ nát
  barrier('ice',[[39,fiY],[40,fiY],[41,fiY]]);              // hẻm núi tuyết (từ Bắc rừng)
  barrier('tower',[[134,rtY],[135,rtY],[136,rtY]]);        // hẻm dung nham từ đổ nát
  barrier('tower',[[itX,34],[itX,35],[itX,36]]);           // hẻm dung nham từ băng
  for(const o of objs.filter(o=>o.t==='barrier'))if(T[o.y][o.x]!==4)T[o.y][o.x]=3;
  /* 8. tập ô đi được (BFS từ spawn rừng; kết giới coi như qua được để kiểm tra liên thông cả đại lục) */
  const solidAt=new Set(objs.filter(o=>o.t==='npc'||o.t==='wp'||o.t==='boss').map(o=>o.x+','+o.y));
  const pass=(x,y)=>inb(x,y)&&!BLOCK[T[y][x]]&&!solidAt.has(x+','+y);
  const reach=new Set(),q=[[KP.forest.spawn[0],KP.forest.spawn[1]]];reach.add(q[0].join(','));
  for(let h=0;h<q.length;h++){const[x,y]=q[h];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,k=X+','+Y;if(pass(X,Y)&&!reach.has(k)){reach.add(k);q.push([X,Y])}}}
  /* 9. quái lang thang + rương cho từng vùng */
  const bars=objs.filter(o=>o.t==='barrier').map(o=>[o.x,o.y]),npcs=objs.filter(o=>o.t==='npc'||o.t==='wp').map(o=>[o.x,o.y]);
  for(const zid in KP){const z=zs[zid],sp=KP[zid].spawn,bs=KP[zid].boss,free=[];
   for(const k of reach){const[x,y]=k.split(',').map(Number);if(Z[y][x]!==zid||T[y][x]!==0)continue;
    if(dist([x,y],sp)<=10||dist([x,y],bs)<=7||vil(x,y))continue;if(bars.some(b=>dist([x,y],b)<=6)||npcs.some(n=>dist([x,y],n)<=3))continue;free.push([x,y])}
   for(let i=free.length-1;i>0;i--){const j=r()*(i+1)|0;[free[i],free[j]]=[free[j],free[i]]}
   const nm=Math.min(free.length>>2,48);
   for(let i=0;i<nm;i++){const[x,y]=free.pop(),dS=dist([x,y],sp),dB=dist([x,y],bs),f=dS/(dS+dB+.001),
     lv=Math.max(z.lv[0],Math.round(z.lv[0]+(z.lv[1]-z.lv[0])*f*.9)),n=1+(r()<.45?1:0)+(r()<.18&&f>.3?1:0),g=[];for(let k=0;k<n;k++)g.push(z.pool[r()*z.pool.length|0]);
    objs.push({t:'mob',id:zid+'_m'+i,x,y,hx:x,hy:y,fx:x,fy:y,lv,grp:g,tm:r()*2,zone:zid})}
   for(let i=0;i<10&&free.length;i++){const[x,y]=free.pop();objs.push({t:'chest',id:zid+'_c'+i,x,y,zone:zid})}}
  return{T,TH,Z,objs,w:W,h:H,sx:KP.forest.spawn[0],sy:KP.forest.spawn[1],bx:null,by:null,
   spawn:{forest:KP.forest.spawn,ruins:KP.ruins.spawn,ice:KP.ice.spawn,tower:KP.tower.spawn},reach,vil,big:1,cache:{}}}
 function make(D){if(!TPL)TPL=build(D);const t=TPL;return Object.assign({},t,{objs:t.objs.map(o=>({...o}))})}
 return{make,W,H,zoneOf,bxAt,byAt}
})();
