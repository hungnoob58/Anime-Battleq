'use strict';
/* ===== RPG MODE — BẢN ĐỒ TOP-DOWN =====
 Di chuyển 4 hướng theo ô, va chạm tile, NPC, rương, quái lang thang (chạm = vào trận riêng), cổng vùng, boss, minimap.
 Không dùng engine đối kháng. Mode gắn callback qua RPGW.on. */
if(typeof RPGTiles==='undefined'){const u='js/rpg/rpg-tiles.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
if(typeof RPGContinent==='undefined'){const u='js/rpg/rpg-continent.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
const RPGW=(function(){
 const D=RPG_DATA,A=RPGArt,W={on:{},pause:false,z:null,m:null,keys:{},t:0,bumpCd:0};
 const rngf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const BLOCK={1:1,2:1,5:1,6:1,8:1,9:1}; // loại ô chặn
 /* ---------- sinh bản đồ theo seed ---------- */
 function gen(z){const r=rngf(z.seed*7919+13),w=z.w,h=z.h,sy=h>>1,sx=3,bx=w-7,by=sy;
  const T=Array.from({length:h},()=>Array(w).fill(0)),objs=[],inb=(x,y)=>x>=0&&y>=0&&x<w&&y<h;
  for(let x=0;x<w;x++){T[0][x]=1;T[h-1][x]=1}for(let y=0;y<h;y++){T[y][0]=1;T[y][w-1]=1}
  const near=(x,y,cx,cy,d)=>Math.abs(x-cx)<=d&&Math.abs(y-cy)<=d;
  for(let i=0;i<w*h*.16;i++){const x=1+(r()*(w-2)|0),y=1+(r()*(h-2)|0);if(near(x,y,sx,sy,4)||near(x,y,bx,by,5))continue;T[y][x]=1}
  /* sông + cầu (rừng) */
  const rx=Math.floor(w*.46);
  if(z.theme!=='ruins'){for(let y=1;y<h-1;y++){T[y][rx]=2;T[y][rx+1]=2}}
  /* đường chính: các điểm gấp khúc, rộng 3 ô */
  const pts=[[sx,sy]];for(let k=1;k<4;k++)pts.push([Math.floor(sx+(bx-sx)*k/4),Math.max(3,Math.min(h-4,sy+Math.round((r()-.5)*h*.5)))]);pts.push([bx,by]);
  const carve=(x,y,v)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>0&&Y>0&&X<w-1&&Y<h-1){if(T[Y][X]===2&&z.theme!=='ruins')T[Y][X]=4;else if(T[Y][X]!==4)T[Y][X]=v}}};
  for(let i=0;i<pts.length-1;i++){let[x,y]=pts[i];const[tx,ty]=pts[i+1];while(x!==tx||y!==ty){if(Math.abs(tx-x)>=Math.abs(ty-y)&&x!==tx)x+=Math.sign(tx-x);else if(y!==ty)y+=Math.sign(ty-y);carve(x,y,3)}}
  /* vòng đấu boss */
  for(let y=by-3;y<=by+3;y++)for(let x=bx-3;x<=bx+3;x++)if(inb(x,y)&&x>0&&y>0&&x<w-1&&y<h-1&&T[y][x]!==4)T[y][x]=(Math.abs(x-bx)+Math.abs(y-by)<=3&&T[y][x]===0)?0:T[y][x]===1?0:T[y][x];
  /* làng (rừng): nền sạch + nhà */
  if(z.village){for(let y=sy-6;y<=sy+6;y++)for(let x=1;x<=13;x++)if(y>0&&y<h-1&&T[y][x]!==2)T[y][x]=0;
   const house=(hx,hy)=>{for(let i=0;i<4;i++)T[hy][hx+i]=6;for(let i=0;i<4;i++)T[hy+1][hx+i]=5;T[hy+1][hx+1]=7;T[hy+1][hx+1]=7};
   house(3,sy-6);house(9,sy-6);house(9,sy+4);T[sy-2][8]=8;T[sy-1][4]=9;for(let x=1;x<=13;x++)T[sy][x]=T[sy][x]||3;for(let x=1;x<=13;x++)if(T[sy][x]===0)T[sy][x]=3}
  /* cổng */
  const objsPush=o=>objs.push(o);
  const backGate=z.need?{t:'gate',x:1,y:sy,to:(D.zones.find(q=>q.id===z.need)||{}).id,back:1,n:'Quay lại'}:null;
  if(backGate){T[sy][1]=3;objsPush(backGate)}
  const nz=D.zones.find(q=>q.need===z.id);if(nz){T[by][w-2]=3;T[by][w-3]=3;objsPush({t:'gate',x:w-2,y:by,to:nz.id,n:'Sang '+nz.n})}
  /* NPC */
  if(z.village){objsPush({t:'npc',id:'elder',x:6,y:sy-2,n:'Trưởng Làng',col:'#7a5ac8',look:'elder'});objsPush({t:'npc',id:'shop',x:11,y:sy+1,n:'Chủ Cửa Hàng',col:'#3aa860',look:'shop'});objsPush({t:'npc',id:'inn',x:6,y:sy+2,n:'Chủ Quán Trọ',col:'#d4863a',look:'inn'})}
  else{objsPush({t:'npc',id:'elder',x:sx+2,y:sy-2,n:'Người Dẫn Đường',col:'#7a5ac8',look:'elder'});objsPush({t:'npc',id:'inn',x:sx+2,y:sy+2,n:'Lửa Trại',col:'#d4863a',look:'inn'})}
  for(const o of objs)if(o.t==='npc')T[o.y][o.x]=0;
  /* tập ô đi được từ điểm xuất phát (BFS) */
  const pass=(x,y)=>inb(x,y)&&!BLOCK[T[y][x]]&&!objs.some(o=>(o.t==='npc')&&o.x===x&&o.y===y);
  const reach=new Set(),q=[[sx,sy]];reach.add(sx+','+sy);while(q.length){const[x,y]=q.shift();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,k=X+','+Y;if(pass(X,Y)&&!reach.has(k)){reach.add(k);q.push([X,Y])}}}
  /* nếu boss không với tới: kẻ thẳng đường */
  if(!reach.has((bx-1)+','+by)){for(let x=sx;x<=bx;x++){if(T[sy][x]===2)T[sy][x]=4;else if(BLOCK[T[sy][x]])T[sy][x]=3;for(const dy of[-1,1])if(BLOCK[T[sy+dy][x]])T[sy+dy][x]=3}reach.clear();q.length=0;q.push([sx,sy]);reach.add(sx+','+sy);while(q.length){const[x,y]=q.shift();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,k=X+','+Y;if(pass(X,Y)&&!reach.has(k)){reach.add(k);q.push([X,Y])}}}}
  const free=[];for(const k of reach){const[x,y]=k.split(',').map(Number);if(T[y][x]===0&&Math.abs(x-sx)+Math.abs(y-sy)>10&&Math.abs(x-bx)+Math.abs(y-by)>6&&!(z.village&&x<=14))free.push([x,y])}
  for(let i=free.length-1;i>0;i--){const j=r()*(i+1)|0;[free[i],free[j]]=[free[j],free[i]]}
  const nm=Math.min(free.length>>1,Math.max(6,Math.floor(w*h/110)));
  for(let i=0;i<nm;i++){const[x,y]=free.pop(),f=Math.max(0,Math.min(1,(x-sx)/(bx-sx))),lv=Math.max(z.lv[0],Math.round(z.lv[0]+(z.lv[1]-z.lv[0])*f*.9)),n=1+(r()<.45?1:0)+(r()<.18&&f>.3?1:0),g=[];for(let k=0;k<n;k++)g.push(z.pool[r()*z.pool.length|0]);
   objsPush({t:'mob',id:z.id+'_m'+i,x,y,hx:x,hy:y,fx:x,fy:y,lv,grp:g,tm:r()*2})}
  for(let i=0;i<4&&free.length;i++){const[x,y]=free.pop();objsPush({t:'chest',id:z.id+'_c'+i,x,y})}
  objsPush({t:'boss',x:bx,y:by,boss:z.boss});
  return{T,objs,w,h,sx,sy,bx,by,reach}}
 /* cache bản đồ vào canvas */
 function bake(z,m,ts){if(typeof RPGTiles!=='undefined')return RPGTiles.bake(z,m,ts);const c=document.createElement('canvas');c.width=m.w*ts;c.height=m.h*ts;const g=c.getContext('2d');for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)A.tile(g,z.theme,m.T[y][x],x,y,ts,z.seed);return c}
 /* ---------- vẽ ---------- */
 function npcArt(g,o,x,y,ts,t){const k=o.look;g.save();g.translate(x+ts/2,y+ts);
  if(typeof RPG_HEROES!=='undefined'&&RPG_HEROES.drawNpc(g,k,0,0,ts*1.4)){g.restore();return}
  if(k==='inn'){g.fillStyle='#4a2c18';g.fillRect(-ts*.3,-ts*.12,ts*.6,ts*.1);g.fillStyle='#ff8a2a';const fl=Math.sin(t*9)*2;g.beginPath();g.moveTo(-ts*.16,-ts*.12);g.quadraticCurveTo(0,-ts*.9-fl,ts*.16,-ts*.12);g.fill();g.fillStyle='#ffe27a';g.beginPath();g.moveTo(-ts*.08,-ts*.12);g.quadraticCurveTo(0,-ts*.55-fl,ts*.08,-ts*.12);g.fill();g.restore();return}
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,-2,ts*.28,ts*.1,0,0,7);g.fill();g.fillStyle=o.col;g.beginPath();g.roundRect(-ts*.24,-ts*.62,ts*.48,ts*.55,6);g.fill();g.fillStyle='#f0d0a8';g.beginPath();g.arc(0,-ts*.72,ts*.2,0,7);g.fill();
  if(k==='elder'){g.fillStyle='#fff';g.beginPath();g.moveTo(-ts*.16,-ts*.66);g.lineTo(ts*.16,-ts*.66);g.lineTo(0,-ts*.36);g.fill();g.fillStyle='#e8e0f8';g.fillRect(-ts*.2,-ts*.92,ts*.4,ts*.1)}else if(k==='shop'){g.fillStyle='#fff3c4';g.fillRect(-ts*.14,-ts*.5,ts*.28,ts*.4);g.fillStyle='#b8453a';g.fillRect(-ts*.22,-ts*.92,ts*.44,ts*.12)}
  g.fillStyle='#150a2a';g.fillRect(-ts*.08,-ts*.74,2,2);g.fillRect(ts*.05,-ts*.74,2,2);g.restore()}
 function draw(){const m=W.m,c=W.cv,g=c.getContext('2d'),ts=W.ts,p=W.p;g.setTransform(1,0,0,1,0,0);g.fillStyle=A.TH[W.z.theme].g[1];g.fillRect(0,0,c.width,c.height);
  const cx=Math.max(0,Math.min(m.w*ts-c.width,p.px*ts+ts/2-c.width/2)),cy=Math.max(0,Math.min(m.h*ts-c.height,p.py*ts+ts/2-c.height/2)),ox=Math.round(m.w*ts<c.width?(c.width-m.w*ts)/2:-cx),oy=Math.round(m.h*ts<c.height?(c.height-m.h*ts)/2:-cy);
  W.cam={ox,oy};blit(g,c,ox,oy);if(typeof RPGTiles!=='undefined')RPGTiles.anim(g,W,ox,oy);const list=[];
  for(const o of m.objs){if(o.dead)continue;if(m.big){const X=ox+(o.fx??o.x)*ts,Y=oy+(o.fy??o.y)*ts;if(X<-ts*3||Y<-ts*3||X>c.width+ts*2||Y>c.height+ts*2)continue}list.push(o)}list.push({t:'pl',y:p.py});list.sort((a,b)=>(a.fy??a.py??a.y)-(b.fy??b.py??b.y));
  const t=W.t;
  for(const o of list){const X=ox+(o.fx??o.x)*ts,Y=oy+(o.fy??o.y)*ts;
   if(o.t==='npc')npcArt(g,o,X,Y,ts,t),npcMark(g,o,X,Y,ts,t);
   else if(o.t==='chest'){if(typeof RPGTiles!=='undefined')RPGTiles.chest(g,!!RPGW.R.opened[o.id],X,Y,ts,t)}
   else if(o.t==='mob'){const k=D.enemies[o.grp[0]];g.save();g.translate(X+ts/2,Y+ts*.92);g.scale(ts/150,ts/150);A.mon(g,k.kind,k.col,{bob:Math.sin(t*4+o.tm*5)*3,lean:o.face||0,ph:o.tm});g.restore();
    g.fillStyle='rgba(0,0,0,.65)';g.fillRect(X+ts*.1,Y-ts*.06,ts*.8,ts*.2);g.fillStyle='#ffd24a';g.font='bold '+Math.round(ts*.17)+'px sans-serif';g.textAlign='center';g.fillText('Lv.'+o.lv+(o.grp.length>1?' x'+o.grp.length:''),X+ts/2,Y+ts*.1)}
   else if(o.t==='boss'){const b=D.bosses[o.boss];g.save();g.translate(X+ts/2,Y+ts*1.05);g.scale(ts/105,ts/105);A.mon(g,b.kind,b.col,{bob:Math.sin(t*3)*3});g.restore();g.fillStyle='rgba(255,60,60,'+(.18+.1*Math.sin(t*4))+')';g.beginPath();g.arc(X+ts/2,Y+ts*.6,ts*1.3,0,7);g.fill();g.fillStyle='#ffd24a';g.font='bold '+Math.round(ts*.22)+'px sans-serif';g.textAlign='center';g.fillText('BOSS',X+ts/2,Y-ts*.5)}
   else if(o.t==='barrier')barrierArt(g,o,X,Y,ts,t);
   else if(o.t==='wp'){if(typeof RPGTiles!=='undefined')RPGTiles.portal(g,!!(W.R.wp&&W.R.wp[o.id]),X,Y,ts,t)}
   else if(o.t==='gate'){const lock=!o.back&&!RPGW.R.zone[W.z.id].clear;if(typeof RPGTiles!=='undefined')RPGTiles.portal(g,!lock,X,Y,ts,t);g.fillStyle='#fff';g.font='bold '+Math.round(ts*.2)+'px sans-serif';g.textAlign='center';g.fillText(lock?'KHÓA':(o.back?'◄':'►'),X+ts/2,Y-ts*.12)}
   else if(o.t==='pl'){const id=W.leader,fl=p.dir==='l';g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(ox+p.px*ts+ts/2,oy+p.py*ts+ts*.9,ts*.3,ts*.1,0,0,7);g.fill();
    if(!A.chibi(g,id,ox+p.px*ts+ts/2,oy+p.py*ts+ts*.95,ts*1.5,fl)){g.fillStyle='#fff';g.beginPath();g.arc(ox+p.px*ts+ts/2,oy+p.py*ts+ts*.5,ts*.3,0,7);g.fill()}}}
  /* minimap */
  const mc=W.mm,mg=mc.getContext('2d');mg.clearRect(0,0,mc.width,mc.height);const k=W.mk;
  if(m.big){const vw=mc.width/k,vh=mc.height/k,vx=Math.max(0,Math.min(m.w-vw,Math.round(p.px-vw/2))),vy=Math.max(0,Math.min(m.h-vh,Math.round(p.py-vh/2)));mg.imageSmoothingEnabled=false;
   mg.drawImage(W.mmBase,vx*k,vy*k,mc.width,mc.height,0,0,mc.width,mc.height);mg.drawImage(W.fogCv,vx*k,vy*k,mc.width,mc.height,0,0,mc.width,mc.height);
   for(const o of m.objs){if(o.dead)continue;const X=o.fx??o.x,Y=o.fy??o.y;if(X<vx||Y<vy||X>=vx+vw||Y>=vy+vh||!W.fog[Math.round(Y)*m.w+Math.round(X)])continue;
    const bigi=o.t==='wp'||o.t==='boss';mg.fillStyle=o.t==='mob'?'#ff5a5a':o.t==='npc'?'#ffd24a':o.t==='chest'?'#ff9a2a':o.t==='wp'?'#b36bff':o.t==='barrier'?'#ff3b6b':o.t==='boss'?'#ff2a2a':'#fff';
    mg.fillRect((X-vx)*k-(bigi?2:1),(Y-vy)*k-(bigi?2:1),k+(bigi?3:1),k+(bigi?3:1))}
   mg.fillStyle=(Math.floor(t*4)%2)?'#fff':'#5aff8a';mg.fillRect((p.px-vx)*k-1,(p.py-vy)*k-1,k+2,k+2);return}
  mg.drawImage(W.mmBase,0,0);
  for(const o of m.objs){if(o.dead)continue;mg.fillStyle=o.t==='mob'?'#ff5a5a':o.t==='npc'?'#ffd24a':o.t==='chest'?'#ff9a2a':o.t==='gate'?'#5adfff':o.t==='wp'?'#b36bff':o.t==='barrier'?'#ff3b6b':o.t==='boss'?'#ff2a2a':'#fff';mg.fillRect((o.fx??o.x)*k-1,(o.fy??o.y)*k-1,k+1,k+1)}
  mg.fillStyle=(Math.floor(t*4)%2)?'#fff':'#5aff8a';mg.fillRect(p.px*k-1,p.py*k-1,k+2,k+2)}
 /* map lớn: bản bake giữ 16px/ô, chỉ cắt phần đang nhìn thấy rồi phóng nguyên bội (nearest) */
 function blit(g,c,ox,oy){const m=W.m,ts=W.ts;if(!m.big){g.drawImage(W.bk,ox,oy);return}
  const s=ts/16,sx=Math.max(0,Math.floor(-ox/s)),sy=Math.max(0,Math.floor(-oy/s)),sw=Math.min(m.w*16-sx,Math.ceil(c.width/s)+2),sh=Math.min(m.h*16-sy,Math.ceil(c.height/s)+2);
  if(sw<=0||sh<=0)return;g.imageSmoothingEnabled=false;g.drawImage(W.bk,sx,sy,sw,sh,ox+sx*s,oy+sy*s,sw*s,sh*s)}
 function barrierArt(g,o,X,Y,ts,t){const a=.5+.2*Math.sin(t*5+o.y+o.x);g.save();g.fillStyle='rgba(255,59,107,'+(a*.45)+')';g.fillRect(X,Y,ts,ts);g.strokeStyle='rgba(255,180,205,'+a+')';g.lineWidth=Math.max(2,ts*.06);g.strokeRect(X+2,Y+2,ts-4,ts-4);
  g.beginPath();g.moveTo(X+ts*.25,Y+ts*.78);g.lineTo(X+ts*.5,Y+ts*.22);g.lineTo(X+ts*.75,Y+ts*.78);g.moveTo(X+ts*.32,Y+ts*.58);g.lineTo(X+ts*.68,Y+ts*.58);g.stroke();g.restore()}
 function npcMark(g,o,X,Y,ts,t){const f=W.on.mark&&W.on.mark(o);if(!f)return;g.fillStyle=f==='!'?'#ffd24a':'#5aff8a';g.font='bold '+Math.round(ts*.5)+'px sans-serif';g.textAlign='center';g.fillText(f==='!'?'!':'?',X+ts/2,Y-ts*.15+Math.sin(t*6)*3)}
 /* ---------- logic ---------- */
 const solid=(m,x,y)=>m.objs.some(o=>!o.dead&&(o.t==='npc'||o.t==='chest'||o.t==='boss'||o.t==='wp'||o.t==='barrier')&&o.x===x&&o.y===y);
 const passable=(m,x,y)=>x>=0&&y>=0&&x<m.w&&y<m.h&&!BLOCK[m.T[y][x]]&&!solid(m,x,y);
 const DIRS={ArrowUp:[0,-1,'u'],ArrowDown:[0,1,'d'],ArrowLeft:[-1,0,'l'],ArrowRight:[1,0,'r'],w:[0,-1,'u'],s:[0,1,'d'],a:[-1,0,'l'],d:[1,0,'r']};
 function want(){for(const k in W.keys){if(W.keys[k]&&DIRS[k])return DIRS[k]}return null}
 function front(){const p=W.p,d={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[p.dir];return[p.x+d[0],p.y+d[1]]}
 function interact(){if(W.pause)return;const[fx,fy]=front(),p=W.p,m=W.m;
  let o=m.objs.find(o=>!o.dead&&(o.t==='npc'||o.t==='chest'||o.t==='boss'||o.t==='wp')&&o.x===fx&&o.y===fy);
  if(!o)o=m.objs.find(o=>!o.dead&&(o.t==='npc'||o.t==='chest'||o.t==='boss'||o.t==='wp')&&Math.abs(o.x-p.x)+Math.abs(o.y-p.y)<=1);
  if(!o)return;W.pause=true;W.keys={};
  if(o.t==='npc')W.on.npc&&W.on.npc(o);else if(o.t==='chest')W.on.chest&&W.on.chest(o);else if(o.t==='boss')W.on.boss&&W.on.boss(o);else if(o.t==='wp')W.on.wp&&W.on.wp(o)}
 function wpScan(){const m=W.m,p=W.p;if(!m||!m.big)return;for(const o of m.objs)if(o.t==='wp'&&Math.abs(o.x-p.x)+Math.abs(o.y-p.y)<=4)W.on.wpNear&&W.on.wpNear(o)}
 function zoneSync(){const m=W.m,p=W.p;if(!m||!m.Z)return;const zid=m.Z[p.y][p.x];if(zid!==W.z.id){const nz=D.zones.find(q=>q.id===zid);if(nz){W.z=nz;W.R.zone[nz.id]=W.R.zone[nz.id]||{open:1,clear:0};W.on.enter&&W.on.enter(nz)}}}
 function stepEnd(){const p=W.p,m=W.m;zoneSync();if(m.big)reveal(p.x,p.y,9);W.on.step&&W.on.step(p);
  wpScan();
  const g=m.objs.find(o=>!o.dead&&o.t==='gate'&&o.x===p.x&&o.y===p.y);if(g){W.pause=true;W.keys={};W.on.gate&&W.on.gate(g);return}
  const mob=m.objs.find(o=>!o.dead&&o.t==='mob'&&!(o.imm>0)&&Math.abs(o.x-p.x)+Math.abs(o.y-p.y)<=1);if(mob){W.pause=true;W.keys={};W.on.mob&&W.on.mob(mob)}}
 function update(dt){W.t+=dt;if(W.bumpCd>0)W.bumpCd-=dt;if(W.pause)return;const p=W.p,m=W.m;
  if(p.mv){p.mv+=dt*6.2;const k=Math.min(1,p.mv);p.px=p.ox+(p.x-p.ox)*k;p.py=p.oy+(p.y-p.oy)*k;if(p.mv>=1){p.mv=0;p.px=p.x;p.py=p.y;stepEnd();if(W.pause)return}}
  if(!p.mv){const d=W.pad||want();if(d){p.dir=d[2];const nx=p.x+d[0],ny=p.y+d[1];if(passable(m,nx,ny)){p.ox=p.x;p.oy=p.y;p.x=nx;p.y=ny;p.mv=.001}else if(W.bumpCd<=0){const b=m.objs.find(o=>!o.dead&&o.t==='barrier'&&o.x===nx&&o.y===ny);if(b){W.bumpCd=1.5;W.pause=true;W.keys={};W.pad=null;W.on.barrier&&W.on.barrier(b);return}}}}
  for(const o of m.objs){if(o.t!=='mob'||o.dead)continue;o.tm-=dt;if(o.imm>0)o.imm-=dt;
   if(o.fx!==o.x||o.fy!==o.y){const dx=o.x-o.fx,dy=o.y-o.fy,s=dt*3.2;o.fx+=Math.abs(dx)<s?dx:Math.sign(dx)*s;o.fy+=Math.abs(dy)<s?dy:Math.sign(dy)*s}
   else if(o.tm<=0){o.tm=.7+Math.random()*1.3;const d=[[1,0],[-1,0],[0,1],[0,-1]][Math.random()*4|0],nx=o.x+d[0],ny=o.y+d[1];
    if(passable(m,nx,ny)&&m.reach.has(nx+','+ny)&&Math.abs(nx-o.hx)+Math.abs(ny-o.hy)<=3&&!(nx===p.x&&ny===p.y)&&!m.objs.some(q=>q!==o&&q.t==='mob'&&!q.dead&&q.x===nx&&q.y===ny)){o.x=nx;o.y=ny;o.face=d[0]*4}}
   if(!W.pause&&!(o.imm>0)&&Math.abs(o.fx-p.px)+Math.abs(o.fy-p.py)<.9&&!p.mv){W.pause=true;W.keys={};W.on.mob&&W.on.mob(o)}}}
 let last=0;function loop(ts){if(!W.run)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;update(dt);draw();requestAnimationFrame(loop)}
 /* ---------- khởi tạo ---------- */
 function layout(){const cv=W.cv;cv.width=cv.clientWidth;cv.height=cv.clientHeight;W.ts=(typeof RPGTiles!=='undefined')?RPGTiles.pickTs(cv.width,cv.height):Math.max(30,Math.min(60,Math.floor(Math.min(cv.width/14,cv.height/9))));if(W.m){W.bk=bake(W.z,W.m,W.ts)}}
 function start(zid,pos,R){W.R=R;const z=D.zones.find(q=>q.id===zid);W.z=z;W.m=(typeof RPGContinent!=='undefined')?RPGContinent.make(D):gen(z);W.leader=R.party[0];
  const m=W.m,sp=pos==='end'?{x:m.w-4,y:m.by}:pos&&pos.zone===zid&&(!m.big||pos.cw)&&passable(m,pos.x,pos.y)?pos:(m.spawn&&m.spawn[zid]?{x:m.spawn[zid][0],y:m.spawn[zid][1]}:{x:m.sx,y:m.sy});
  if(m.Z){const zz=D.zones.find(q=>q.id===m.Z[sp.y][sp.x]);if(zz){W.z=zz;R.zone[zz.id]=R.zone[zz.id]||{open:1,clear:0}}}
  W.p={x:sp.x,y:sp.y,px:sp.x,py:sp.y,ox:sp.x,oy:sp.y,mv:0,dir:'r'};W.pause=false;W.keys={};W.pad=null;
  for(const o of m.objs)if(o.t==='chest'&&R.opened[o.id])o.open=1;
  m.objs=m.objs.filter(o=>o.t!=='boss'||o.keep||!(R.zone[o.zone||z.id]&&R.zone[o.zone||z.id].clear));refresh();
  show('rpgW');layout();W.k=3;W.mk=m.big?3:Math.max(2,Math.min(4,Math.floor(150/m.w)));
  const mm=document.getElementById('rpgMM');mm.width=m.big?58*W.mk:m.w*W.mk;mm.height=m.big?44*W.mk:m.h*W.mk;W.mm=mm;const b=document.createElement('canvas');b.width=m.w*W.mk;b.height=m.h*W.mk;W.mmBase=b;const bg=b.getContext('2d');
  const COL={forest:['#4f9a52','#2d6a3a','#3a7ad8','#c9b27a'],ruins:['#8c8698','#5f596f','#4a6a9a','#b8b1a2'],ice:['#dfeaf7','#7aa8d8','#5a98e0','#b6d4ee'],tower:['#3a2e58','#1c1430','#d4502a','#5a4a82'],coast:['#e8d49a','#2f8a3a','#2fb4e8','#c9a868'],plains:['#86c452','#c9a030','#3a8ad8','#d8b070'],swamp:['#35503f','#1f3a2a','#3a7a4a','#6a4a2a'],canyon:['#b8603f','#8a3a24','#d9774a','#c9825a']};const col=COL[z.theme];
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=m.T[y][x],cc=m.TH?COL[m.TH[y][x]]:col;bg.fillStyle=t===1||t===5||t===6?cc[1]:t===2?cc[2]:t===3||t===4?cc[3]:cc[0];bg.fillRect(x*W.mk,y*W.mk,W.mk,W.mk)}
  if(m.big)initFog(R);
  W.run=true;last=performance.now();requestAnimationFrame(loop);W.on.enter&&W.on.enter(W.z);wpScan()}
 /* ---- sương mù khám phá kiểu Genshin: bitset mỗi ô, lưu R.fog (base64) ---- */
 function unpackFog(str,n){const f=new Uint8Array(n);if(!str)return f;try{const s=atob(str);for(let i=0;i<n;i++){const b=s.charCodeAt(i>>3);if(b&(1<<(i&7)))f[i]=1}}catch(e){}return f}
 function packFog(R){if(!W.fog||!W.fogDirty)return;const n=W.fog.length,by=new Uint8Array((n+7)>>3);for(let i=0;i<n;i++)if(W.fog[i])by[i>>3]|=1<<(i&7);let s='';for(let i=0;i<by.length;i+=4096)s+=String.fromCharCode.apply(null,by.subarray(i,i+4096));R.fog=btoa(s);W.fogDirty=false}
 function reveal(cx,cy,r){const m=W.m;if(!W.fog||!W.fogCv)return;const k=W.mk,fg=W.fogCv.getContext('2d'),r2=r*r;let ch=false;
  for(let y=Math.max(0,cy-r);y<=Math.min(m.h-1,cy+r);y++)for(let x=Math.max(0,cx-r);x<=Math.min(m.w-1,cx+r);x++){const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy<=r2){const i=y*m.w+x;if(!W.fog[i]){W.fog[i]=1;fg.clearRect(x*k,y*k,k,k);ch=true}}}if(ch)W.fogDirty=true}
 function initFog(R){const m=W.m,k=W.mk,n=m.w*m.h;W.fog=unpackFog(R.fog,n);const fc=document.createElement('canvas');fc.width=m.w*k;fc.height=m.h*k;W.fogCv=fc;const fg=fc.getContext('2d');fg.fillStyle='#0b0e1a';fg.fillRect(0,0,fc.width,fc.height);
  for(let i=0;i<n;i++)if(W.fog[i])fg.clearRect((i%m.w)*k,((i/m.w)|0)*k,k,k);W.fogDirty=false;
  for(const o of m.objs)if(o.t==='wp'&&R.wp&&R.wp[o.id])reveal(o.x,o.y,16);reveal(W.p.x,W.p.y,10)}
 function mapData(){const m=W.m;return{m,base:W.mmBase,fog:W.fogCv,bits:W.fog,k:W.mk,p:W.p,pct:zid=>{let a=0,b=0;for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.Z[y][x]===zid){a++;if(W.fog[y*m.w+x])b++}return a?Math.round(100*b/a):0}}}
 /* kết giới tự tan khi đủ điều kiện (mode gắn W.on.canPass); teleport giữa các cổng */
 function refresh(){const m=W.m;if(!m||!W.on.canPass)return;for(const o of m.objs)if(o.t==='barrier'&&!o.dead&&W.on.canPass(o.to))o.dead=true}
 function openBarrier(to){for(const o of W.m.objs)if(o.t==='barrier'&&o.to===to)o.dead=true}
 function teleport(x,y){const p=W.p;p.x=p.px=p.ox=x;p.y=p.py=p.oy=y;p.mv=0;W.pause=false;W.keys={};W.pad=null;zoneSync();if(W.m.big)reveal(p.x,p.y,9);wpScan();last=performance.now()}
 function stop(){W.run=false}
 function unhold(){if(W.run)return;W.run=true;last=performance.now();requestAnimationFrame(loop)}
 function resume(){W.pause=false;W.keys={};last=performance.now();refresh()}
 function removeObj(o){o.dead=true}
 function respawn(){const m=W.m,p=W.p;p.x=p.px=p.ox=m.sx;p.y=p.py=p.oy=m.sy;p.mv=0}
 /* điều khiển */
 document.addEventListener('keydown',e=>{if(!W.run||!document.getElementById('rpgW').classList.contains('on'))return;const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName||''))return;
  if(DIRS[k]){W.keys[k]=true;e.preventDefault()}else if(k==='e'||k==='Enter'||k===' '){e.preventDefault();interact()}else if(k==='Escape'||k==='m'){if(!W.pause){W.pause=true;W.keys={};W.on.menu&&W.on.menu()}}});
 document.addEventListener('keyup',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;if(DIRS[k])W.keys[k]=false});
 window.addEventListener('resize',()=>{if(W.run)layout()});
 W.unhold=unhold;W.setPad=d=>{W.pad=d?DIRS[d]:null};W.interact=interact;W.start=start;W.stop=stop;W.resume=resume;W.remove=removeObj;W.respawn=respawn;W.layout=layout;W.reveal=reveal;W.packFog=packFog;W.mapData=mapData;W.teleport=teleport;W.openBarrier=openBarrier;W.refresh=refresh;
 return W})();
