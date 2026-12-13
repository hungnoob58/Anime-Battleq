'use strict';
/* ===== RPG MODE — TRẬN RIÊNG DẠNG BÀN CỜ (xếp đội hình + theo lượt) =====
 Lưới 9x5: vùng đồng minh (cột 0–2), vùng địch (cột 6–8). Mỗi lượt: 1 lần di chuyển + 1 hành động. Lượt xếp theo SPD.
 Boss có cảnh báo (ô đỏ) — đòn nổ ở lượt SAU của boss, người chơi có thể né hoặc đổi chỗ. Hoàn toàn độc lập với engine đối kháng. */
const RPGB=(function(){
 const A=RPGArt,COLS=9,ROWS=5,B={};let S=null;
 const $=id=>document.getElementById(id),mx=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
 const alive=(t)=>S.u.filter(u=>u.hp>0&&(!t||u.team===t));
 const at=(x,y)=>S.u.find(u=>u.hp>0&&u.x===x&&u.y===y);
 const inb=(x,y)=>x>=0&&y>=0&&x<COLS&&y<ROWS;
 const buf=(u,k)=>1+u.bf.filter(b=>b.k===k).reduce((s,b)=>s+b.v,0);
 const after=(ms,fn)=>{S.timers.push(setTimeout(()=>{if(S)fn()},ms/(S.spd||1)))};
 function say(x,y,t,c,big){S.fl.push({x,y,t,c,life:1.1,big})}
 /* ---------- vùng tác dụng ---------- */
 function cells(a,cx,cy){const r=a.area||0,out=[];if(!r)return[[cx,cy]];for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(a.cross&&Math.abs(dx)+Math.abs(dy)>r)continue;if(inb(cx+dx,cy+dy))out.push([cx+dx,cy+dy])}return out}
 function reach(u){const out=new Map(),q=[[u.x,u.y,0]];out.set(u.x+','+u.y,0);while(q.length){const[x,y,d]=q.shift();if(d>=u.mov)continue;
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,k=X+','+Y;if(!inb(X,Y)||out.has(k))continue;const o=at(X,Y);if(o&&o.team!==u.team&&!u.fly)continue;out.set(k,d+1);if(!o||o.team===u.team)q.push([X,Y,d+1])}}
  return[...out.keys()].filter(k=>{const[x,y]=k.split(',').map(Number),o=at(x,y);return!o||o===u||o.team===u.team}).map(k=>k.split(',').map(Number))}
 /* ---------- sát thương/hiệu ứng ---------- */
 function hit(a,t,m,o){o=o||{};let d=a.atk*buf(a,'atk')*m*(100/(100+t.def*buf(t,'def')))*(.92+Math.random()*.16);const cr=Math.random()<(a.crit||.05);if(cr)d*=1.5;d=Math.max(1,Math.round(d));
  t.hp=Math.max(0,t.hp-d);t.flash=.3;t.en=Math.min(100,t.en+8);say(t.x,t.y,(cr?'CRIT ':'')+d,cr?'#ffd24a':'#fff',cr);if(t.hp<=0){t.dead=1;say(t.x,t.y,'K.O.','#ff6a6a',1)}return d}
 function line(a,t,col){S.bm.push({a:[a.x,a.y],b:[t.x,t.y],c:col||'#fff',life:.28})}
 function spend(u,a){u.mp-=a.mp||0;if(a.en)u.en=0;else u.en=Math.min(100,u.en+18)}
 function canUse(u,a){return(!a.en||u.en>=100)&&u.mp>=(a.mp||0)}
 function targetsFor(u,a){const t=[];if(a.self||(a.rng===0)){return[[u.x,u.y]]}for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const d=Math.abs(x-u.x)+Math.abs(y-u.y);if(d>a.rng||d===0&&a.t!=='heal')continue;const o=at(x,y);
   if(a.t==='heal'){if(o&&o.team===u.team)t.push([x,y])}else if(a.area){t.push([x,y])}else if(o&&o.team!==u.team)t.push([x,y])}return t}
 function perform(u,a,cx,cy){spend(u,a);const col=u.team==='a'?'#7ad0ff':'#ff8a6a';
  if(a.t==='guard'){u.bf.push({k:'def',v:.6,t:2});say(u.x,u.y,'PHÒNG THỦ','#7ad0ff');return}
  if(a.t==='buff'){for(const q of alive(u.team)){q.bf.push({k:'atk',v:.25,t:3});say(q.x,q.y,'ATK +25%','#ffd24a')}return}
  if(a.t==='heal'){const tg=a.all?alive(u.team):[at(cx,cy)].filter(Boolean);for(const q of tg){const h=Math.round(u.atk*a.m*(a.all?1:1));q.hp=Math.min(q.hpMax,q.hp+h);say(q.x,q.y,'+'+h,'#7dff9a');line(u,q,'#7dff9a')}return}
  let hits=a.hits||1;const cs=cells(a,cx,cy);for(let i=0;i<hits;i++){for(const[x,y]of cs){const t=at(x,y);if(t&&t.team!==u.team){hit(u,t,a.m);line(u,t,col)}}}}
 /* ---------- lượt ---------- */
 function check(){const a=alive('a').length,e=alive('e').length;if(!e||!a){S.over=1;after(900,()=>finish(e===0))}return S.over}
 function finish(win){if(!S)return;const res={win,fled:S.fled||false,allies:S.u.filter(u=>u.team==='a').map(u=>({id:u.id,hp:u.hp,mp:u.mp})),dead:S.u.filter(u=>u.team==='e'&&u.hp<=0&&!u.isMinion).map(u=>({eid:u.eid,lv:u.lv,boss:!!u.boss}))};const cb=S.cb;B.stop();cb&&cb(res)}
 function newRound(){S.round++;S.order=alive().sort((a,b)=>b.spd-a.spd||Math.random()-.5);S.ti=-1}
 function nextTurn(){if(!S||S.over)return;S.sel=null;
  for(;;){S.ti++;if(!S.order||S.ti>=S.order.length)newRound();const u=S.order[S.ti];if(u&&u.hp>0){S.cur=u;break}if(!alive('a').length||!alive('e').length){check();return}}
  const u=S.cur;u.moved=false;u.acted=false;u.mp=Math.min(u.mpMax,u.mp+4);u.bf=u.bf.filter(b=>--b.t>=0);
  if(u.boss){bossResolve(u)}
  if(check())return;ui();
  if(u.team==='e'||S.auto)after(450,()=>aiTurn(u));else{S.msg=u.name+' — chọn di chuyển hoặc hành động';ui()}}
 function endTurn(){if(!S||S.over)return;S.sel=null;S.cur&&(S.cur.done=1);after(180,nextTurn)}
 /* ---------- AI ---------- */
 function aiTurn(u){if(!S||S.over||u.hp<=0)return nextTurn();const foes=alive(u.team==='a'?'e':'a');if(!foes.length){check();return}
  const nearest=p=>foes.slice().sort((a,b)=>mx(p,a)-mx(p,b)||a.hp-b.hp)[0];
  const acts=(u.kit||[{k:'atk',rng:u.rng,m:1,mp:0,name:'Đánh'}]);
  const wantR=(u.ai==='ranged'||u.cls==='mage'||u.cls==='archer')?(u.rng>1?u.rng:3):1;
  /* hỗ trợ: hồi máu nếu đồng đội yếu */
  let acted=false;
  if(u.cls==='support'){const wk=alive(u.team).filter(q=>q.hp<q.hpMax*.5).sort((a,b)=>a.hp/a.hpMax-b.hp/b.hpMax)[0],h=acts.find(a=>a.t==='heal'&&!a.all&&canUse(u,a)),ha=acts.find(a=>a.t==='heal'&&a.all&&canUse(u,a));
   if(wk&&ha&&alive(u.team).filter(q=>q.hp<q.hpMax*.6).length>=2){perform(u,ha,u.x,u.y);acted=true}else if(wk&&h&&mx(u,wk)<=h.rng){perform(u,h,wk.x,wk.y);acted=true}
   const bf=acts.find(a=>a.t==='buff'&&canUse(u,a));if(!acted&&bf&&!u.bf.length&&Math.random()<.4){perform(u,bf,u.x,u.y);acted=true}}
  const tgt=nearest(u);
  if(!u.moved&&mx(u,tgt)>wantR){const cs=reach(u).filter(([x,y])=>!at(x,y)||(x===u.x&&y===u.y));let best=null,bs=1e9;for(const[x,y]of cs){const d=Math.abs(x-tgt.x)+Math.abs(y-tgt.y),sc=Math.abs(d-wantR)+(d<wantR?.5:0);if(sc<bs){bs=sc;best=[x,y]}}
   if(best&&(best[0]!==u.x||best[1]!==u.y)){u.x=best[0];u.y=best[1];u.moved=true}}
  after(380,()=>{if(!S||S.over)return;
   if(!acted){const fo2=alive(u.team==='a'?'e':'a');let cand=null;
    const opts=acts.filter(a=>a.t!=='heal'&&a.t!=='buff'&&a.t!=='guard'&&canUse(u,a)).sort((a,b)=>(b.m*(b.area?1.4:1))-(a.m*(a.area?1.4:1)));
    for(const a of opts){if(a.en&&fo2.length<2&&Math.random()<.5)continue;if(a.mp&&Math.random()<.25)continue;const ts=targetsFor(u,a);let bs=-1,bt=null;for(const[x,y]of ts){const n=cells(a,x,y).filter(([cx,cy])=>{const o=at(cx,cy);return o&&o.team!==u.team}).length;if(n>bs){bs=n;bt=[x,y]}}if(bs>0){cand={a,t:bt};break}}
    if(!cand&&u.cls==='tank'){const g=acts.find(a=>a.t==='guard'&&canUse(u,a));if(g&&!u.bf.length){perform(u,g,u.x,u.y);acted=true}}
    if(cand){perform(u,cand.a,cand.t[0],cand.t[1]);acted=true}}
   if(u.boss&&!acted){/* boss không đánh được: chỉ đã đặt cảnh báo */}
   after(700,()=>{if(check())return;nextTurn()})})}
 /* ---------- Boss: cảnh báo ô đỏ ---------- */
 function bossResolve(u){const P=S.pend;if(P&&P.owner===u.uid){let n=0;for(const[x,y]of P.tiles){const t=at(x,y);if(t&&t.team!==u.team){hit(u,t,P.m);n++}}S.pend=null;if(n)S.shake=.4;say(u.x,u.y,n?'ĐÒN NỔ!':'Trượt!','#ff6a6a',1)}
  if(S.over||u.hp<=0)return;
  const ph=u.hp>u.hpMax*.66?1:u.hp>u.hpMax*.33?2:3;if(ph!==u.phase){u.phase=ph;if(ph>1){say(u.x,u.y,'PHASE '+ph,'#ff9a3a',1);u.atk=Math.round(u.atk*1.12)}}
  const foes=alive('a');if(!foes.length)return;const tiles=[],k=Math.min(ph,2),pats=u.pat||['slam'];
  for(let i=0;i<k;i++){const f=foes[Math.random()*foes.length|0],p=pats[Math.random()*pats.length|0];
   if(p==='slam')for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)inb(f.x+dx,f.y+dy)&&tiles.push([f.x+dx,f.y+dy]);
   else if(p==='line')for(let x=0;x<COLS;x++)tiles.push([x,f.y]);
   else if(p==='col')for(let y=0;y<ROWS;y++)tiles.push([f.x,y]);
   else for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=2&&inb(f.x+dx,f.y+dy))tiles.push([f.x+dx,f.y+dy])}
  S.pend={owner:u.uid,tiles,m:1.2+.15*ph};S.msg='CẢNH BÁO! Ô đỏ sẽ nổ ở lượt sau của Boss — hãy di chuyển/đổi chỗ!';
  if(ph>=2&&u.minionKey&&S.round%3===0&&alive('e').length<4){const free=[];for(let y=0;y<ROWS;y++)for(let x=6;x<COLS;x++)if(!at(x,y))free.push([x,y]);if(free.length){const f=free[Math.random()*free.length|0],d=RPG_DATA.enemies[u.minionKey];S.u.push(mkUnit({...d,eid:u.minionKey,lv:Math.max(1,u.lv-3),isMinion:1},'e',f[0],f[1]));say(f[0],f[1],'TRIỆU HỒI','#c46bff',1)}}}
 /* ---------- đơn vị ---------- */
 let UID=1;
 function mkUnit(d,team,x,y){const lv=d.lv||1,e=team==='e',hpMax=d.hpMax||Math.round(d.hp*(1+.12*(lv-1)));
  return{uid:UID++,team,x,y,id:d.id,eid:d.eid,name:d.name||d.n,lv,cls:d.cls,kind:d.kind,col:d.col,hpMax,hp:e?hpMax:d.hp,mp:d.mp||0,mpMax:d.mpMax||0,
   atk:e?Math.round(d.atk*(1+.07*(lv-1))):d.atk,def:e?Math.round((d.def||0)*(1+.04*(lv-1))):(d.def||0),spd:d.spd,mov:d.mov,rng:d.rng||1,ai:d.ai,kit:d.kit,crit:d.crit||.05,fly:d.kind==='bat',en:d.en||0,bf:[],
   boss:e&&d.ai==='boss',pat:d.pat,minionKey:d.minion,isMinion:!!d.isMinion,phase:1}}
 B.mk=mkUnit;
 /* ---------- API ---------- */
 B.start=function(cfg){S={spd:1,u:[],fl:[],bm:[],timers:[],round:0,order:[],ti:-1,auto:false,phase:'place',sel:null,msg:'Xếp đội hình: bấm nhân vật rồi bấm ô trong vùng xanh.',cb:cfg.onEnd,theme:cfg.theme||'forest',name:cfg.name||'',shake:0,placeSel:null,hover:null,pend:null,flee:!cfg.noflee};
  cfg.allies.forEach((d,i)=>{S.u.push(mkUnit(d,'a',[1,1,0][i]??0,[2,1,3][i]??i))});
  const slots=[[7,2],[6,1],[6,3],[8,2],[7,0],[7,4],[8,1],[8,3]];cfg.enemies.forEach((d,i)=>{const e=mkUnit(d,'e',...(d.ai==='boss'?[7,2]:(slots[i]||[8,i%ROWS])));S.u.push(e)});
  show('rpgBT');B.layout();S.run=true;S.t=0;S.last=performance.now();ui();requestAnimationFrame(loop)};
 B.stop=function(){if(S){S.timers.forEach(clearTimeout);S.run=false}S=null};
 B.begin=function(){if(!S||S.phase!=='place')return;S.phase='play';S.msg='';S.placeSel=null;nextTurn()};
 function flee(){if(!S||S.phase!=='play'||S.busy)return;if(!S.flee){S.msg='Không thể bỏ chạy khỏi Boss!';ui();return}if(Math.random()<.65){S.fled=1;S.over=1;say(S.cur.x,S.cur.y,'CHẠY TRỐN','#fff',1);after(700,()=>finish(false))}else{S.msg='Chạy trốn thất bại!';ui();endTurn()}}
 /* ---------- điều khiển người chơi ---------- */
 function chooseAct(i){const u=S.cur;if(!u||u.team!=='a'||S.auto||S.busy||S.over)return;const a=u.kit[i];if(!canUse(u,a)||u.acted)return;
  if(a.rng===0||a.self){if(a.t==='heal'&&a.all||a.t==='guard'||a.t==='buff'||a.self){S.busy=1;perform(u,a,u.x,u.y);u.acted=true;after(900,()=>{S.busy=0;if(check())return;S.cur=u;endTurn()});ui();return}}
  S.sel={type:'act',a,tiles:targetsFor(u,a)};S.msg='Chọn mục tiêu cho '+(a.name||'kỹ năng');ui()}
 function chooseMove(){const u=S.cur;if(!u||u.team!=='a'||S.auto||u.moved||S.busy)return;S.sel={type:'move',tiles:reach(u).filter(([x,y])=>x!==u.x||y!==u.y)};S.msg='Chọn ô để di chuyển (bấm vào đồng đội để đổi chỗ)';ui()}
 function clickTile(x,y){if(!S)return;
  if(S.phase==='place'){const o=at(x,y);if(o&&o.team==='a'){S.placeSel=o;S.msg='Chọn ô đích trong vùng xanh cho '+o.name;ui();return}
   if(S.placeSel&&x<=2&&inb(x,y)){const p=S.placeSel,o2=at(x,y);if(o2&&o2!==p){o2.x=p.x;o2.y=p.y}p.x=x;p.y=y;S.placeSel=null;S.msg='';ui()}return}
  const u=S.cur;if(!u||u.team!=='a'||S.auto||S.busy||S.over||!S.sel)return;
  if(S.sel.type==='move'){if(!S.sel.tiles.some(t=>t[0]===x&&t[1]===y))return;const o=at(x,y);if(o&&o!==u){o.x=u.x;o.y=u.y}u.x=x;u.y=y;u.moved=true;S.sel=null;S.msg='';ui();return}
  if(S.sel.type==='act'){if(!S.sel.tiles.some(t=>t[0]===x&&t[1]===y))return;const a=S.sel.a;S.busy=1;S.sel=null;perform(u,a,x,y);u.acted=true;ui();after(900,()=>{S.busy=0;if(check())return;endTurn()})}}
 /* ---------- UI (DOM) ---------- */
 function ui(){if(!S)return;const u=S.cur,box=$('rpgTurn');
  if(S.phase==='place'){box.innerHTML='<span style="color:#ffd24a">XẾP ĐỘI HÌNH</span> &nbsp; '+alive('e').map(e=>`<span class="tk e">${e.name} Lv.${e.lv}</span>`).join('');$('rpgAct').innerHTML=`<div class="msg">${S.msg}</div><button class="rb" id="bgo">BẮT ĐẦU TRẬN</button>`;$('bgo').onclick=B.begin;return}
  box.innerHTML='<span style="color:#ffd24a">Vòng '+S.round+'</span> '+S.order.slice(Math.max(0,S.ti)).filter(x=>x.hp>0).map((x,i)=>`<span class="tk ${x.team}${x===u?' cur':''}">${x.name.slice(0,9)}</span>`).join('');
  const pl=u&&u.team==='a'&&!S.auto&&!S.over;let h=`<div class="msg">${S.msg||''}</div>`;
  if(u)h+=`<div class="inf"><b style="color:${u.team==='a'?'#7ad0ff':'#ff8a6a'}">${u.name}</b> Lv.${u.lv} · HP ${u.hp}/${u.hpMax}${u.mpMax?` · MP ${Math.round(u.mp)}/${u.mpMax}`:''} · NL ${Math.round(u.en)}/100 · ATK ${Math.round(u.atk*buf(u,'atk'))} DEF ${Math.round(u.def*buf(u,'def'))} SPD ${u.spd}${u.bf.length?' · '+u.bf.map(b=>b.k+'+'+Math.round(b.v*100)+'%').join(','):''}</div>`;
  h+='<div class="btns">';
  if(pl){h+=`<button class="rb" id="bmv" ${u.moved?'disabled':''}>DI CHUYỂN (${u.mov})</button>`;u.kit.forEach((a,i)=>{const ok=canUse(u,a)&&!u.acted;h+=`<button class="rb" data-i="${i}" ${ok?'':'disabled'}>${a.name||a.k.toUpperCase()}${a.mp?` (${a.mp}MP)`:''}${a.en?` (NL ${Math.round(u.en)}/100)`:''}</button>`});h+='<button class="rb" id="bend">KẾT THÚC LƯỢT</button>'}
  h+=`<button class="rb" id="bauto" style="${S.auto?'box-shadow:0 0 0 3px #5aff8a':''}">TỰ ĐỘNG: ${S.auto?'BẬT':'TẮT'}</button><button class="rb" id="bspd">TỐC ĐỘ x${S.spd}</button><button class="rb" id="bfl">BỎ CHẠY</button></div>`;$('rpgAct').innerHTML=h;
  $('rpgAct').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>chooseAct(+b.dataset.i));const g=id=>$(id);if(g('bmv'))g('bmv').onclick=chooseMove;if(g('bend'))g('bend').onclick=endTurn;
  g('bauto').onclick=()=>{S.auto=!S.auto;S.sel=null;ui();if(S.auto&&S.cur&&S.cur.team==='a'&&!S.busy)after(300,()=>aiTurn(S.cur))};g('bspd').onclick=()=>{S.spd=S.spd%3+1;ui()};g('bfl').onclick=flee}
 /* ---------- vẽ ---------- */
 B.layout=function(){const c=$('rpgBC');if(!c)return;c.width=c.clientWidth;c.height=c.clientHeight;S&&(S.ts=Math.max(34,Math.min(Math.floor(c.width/COLS),Math.floor((c.height-10)/ROWS))))};
 function draw(dt){const c=$('rpgBC'),g=c.getContext('2d'),ts=S.ts,TH=A.TH[S.theme]||A.TH.forest;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0a0720';g.fillRect(0,0,c.width,c.height);
  const ox=Math.floor((c.width-ts*COLS)/2)+(S.shake>0?(Math.random()-.5)*8:0),oy=Math.max(4,Math.floor((c.height-ts*ROWS)/2));S.o=[ox,oy];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const px=ox+x*ts,py=oy+y*ts;g.fillStyle=TH.g[(x+y)%2];g.fillRect(px,py,ts,ts);g.fillStyle=x<=2?'rgba(60,140,255,.22)':x>=6?'rgba(255,70,70,.2)':'rgba(0,0,0,.06)';g.fillRect(px,py,ts,ts);g.strokeStyle='rgba(0,0,0,.25)';g.strokeRect(px+.5,py+.5,ts-1,ts-1)}
  const hl=(tiles,col)=>{g.fillStyle=col;for(const[x,y]of tiles)g.fillRect(ox+x*ts+2,oy+y*ts+2,ts-4,ts-4)};
  if(S.sel){hl(S.sel.tiles,S.sel.type==='move'?'rgba(90,255,140,.38)':'rgba(255,220,60,.35)');
   if(S.sel.type==='act'&&S.hover&&S.sel.tiles.some(t=>t[0]===S.hover[0]&&t[1]===S.hover[1])){hl(cells(S.sel.a,S.hover[0],S.hover[1]),'rgba(255,60,60,.35)')}}
  if(S.pend){const k=.5+.25*Math.sin(S.t*8);g.fillStyle='rgba(255,40,40,'+k+')';for(const[x,y]of S.pend.tiles)g.fillRect(ox+x*ts+2,oy+y*ts+2,ts-4,ts-4);g.fillStyle='#fff';g.font='bold '+ts*.4+'px sans-serif';g.textAlign='center';for(const[x,y]of S.pend.tiles)g.fillText('!',ox+x*ts+ts/2,oy+y*ts+ts*.62)}
  if(S.cur&&S.phase==='play'){g.strokeStyle='#ffd24a';g.lineWidth=3;g.strokeRect(ox+S.cur.x*ts+2,oy+S.cur.y*ts+2,ts-4,ts-4);g.lineWidth=1}
  if(S.placeSel){g.strokeStyle='#5aff8a';g.lineWidth=3;g.strokeRect(ox+S.placeSel.x*ts+2,oy+S.placeSel.y*ts+2,ts-4,ts-4);g.lineWidth=1}
  const us=S.u.filter(u=>u.hp>0||u.dead&&u.flash>0).sort((a,b)=>a.y-b.y);
  for(const u of us){const cx=ox+u.x*ts+ts/2,by=oy+u.y*ts+ts*.92,a=u.hp>0?1:Math.max(0,u.flash/.3);
   g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(cx,by,ts*.3,ts*.09,0,0,7);g.fill();
   if(u.team==='a'){if(!A.chibi(g,u.id,cx,by,ts*1.3,false,a)){g.fillStyle=u.col;g.beginPath();g.arc(cx,by-ts*.4,ts*.3,0,7);g.fill()}}
   else{g.save();g.globalAlpha=a;g.translate(cx,by);const s=ts/(u.boss?110:140);g.scale(-s,s);A.mon(g,u.kind,u.col,{bob:Math.sin(S.t*4+u.uid)*3,flash:u.flash>0});g.restore()}
   const bw=ts*.8,bx=cx-bw/2,byy=by+ts*.05;g.fillStyle='rgba(0,0,0,.7)';g.fillRect(bx,byy,bw,7);g.fillStyle=u.team==='a'?'#5adf6a':'#ff5a5a';g.fillRect(bx,byy,bw*Math.max(0,u.hp/u.hpMax),7);
   if(u.mpMax){g.fillStyle='rgba(0,0,0,.7)';g.fillRect(bx,byy+8,bw,4);g.fillStyle='#4aa8ff';g.fillRect(bx,byy+8,bw*u.mp/u.mpMax,4)}
   g.fillStyle='#fff';g.font='bold '+Math.max(9,ts*.17)+'px sans-serif';g.textAlign='center';g.fillText('Lv'+u.lv,cx,by-ts*1.05)}
  for(const b of S.bm){g.strokeStyle=b.c;g.globalAlpha=b.life/.28;g.lineWidth=4;g.beginPath();g.moveTo(ox+b.a[0]*ts+ts/2,oy+b.a[1]*ts+ts/2);g.lineTo(ox+b.b[0]*ts+ts/2,oy+b.b[1]*ts+ts/2);g.stroke();g.globalAlpha=1;g.lineWidth=1}
  for(const f of S.fl){g.globalAlpha=Math.min(1,f.life);g.fillStyle=f.c;g.font='bold '+(f.big?ts*.34:ts*.26)+'px sans-serif';g.textAlign='center';g.strokeStyle='#000';g.lineWidth=3;const y=oy+f.y*ts-(1.1-f.life)*ts*.8;g.strokeText(f.t,ox+f.x*ts+ts/2,y);g.fillText(f.t,ox+f.x*ts+ts/2,y);g.globalAlpha=1;g.lineWidth=1}
  g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,c.width,22);g.fillStyle='#ffd24a';g.font='bold 13px sans-serif';g.textAlign='left';g.fillText('  '+S.name,0,15)}
 function loop(ts){if(!S||!S.run)return;const dt=Math.min(.05,(ts-S.last)/1000||0)*(S.spd||1);S.last=ts;S.t=(S.t||0)+dt;S.shake=Math.max(0,S.shake-dt);for(const u of S.u)u.flash=Math.max(0,(u.flash||0)-dt);S.fl.forEach(f=>f.life-=dt);S.fl=S.fl.filter(f=>f.life>0);S.bm.forEach(b=>b.life-=dt);S.bm=S.bm.filter(b=>b.life>0);draw(dt);requestAnimationFrame(loop)}
 function tileAt(e){const c=$('rpgBC'),r=c.getBoundingClientRect(),x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;if(!S||!S.o)return null;const tx=Math.floor((x-S.o[0])/S.ts),ty=Math.floor((y-S.o[1])/S.ts);return inb(tx,ty)?[tx,ty]:null}
 document.addEventListener('click',e=>{if(e.target.id==='rpgBC'){const t=tileAt(e);if(t)clickTile(t[0],t[1])}});
 document.addEventListener('mousemove',e=>{if(e.target.id==='rpgBC'&&S)S.hover=tileAt(e)});
 window.addEventListener('resize',()=>{if(S)B.layout()});
 B.state=()=>S;return B})();
