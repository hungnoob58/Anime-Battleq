'use strict';
if(typeof RPGFX==='undefined'){const u='js/rpg/rpg-fx.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
const BFX=new Proxy({},{get:(t,k)=>(...a)=>{const F=typeof RPGFX!=='undefined'?RPGFX:null;if(F&&F[k])return F[k](...a);if(k==='proj'&&a[5])a[5]()}});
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
  t.hp=Math.max(0,t.hp-d);a.dmg=(a.dmg||0)+d;t.flash=.3;t.en=Math.min(100,t.en+8);say(t.x,t.y,(cr?'CRIT ':'')+d,cr?'#ffd24a':'#fff',cr);if(t.hp<=0){t.dead=1;say(t.x,t.y,'K.O.','#ff6a6a',1)}return d}
 function line(a,t,col){S.bm.push({a:[a.x,a.y],b:[t.x,t.y],c:col||'#fff',life:.28})}
 function spend(u,a){u.mp-=a.mp||0;if(a.en)u.en=0;else u.en=Math.min(100,u.en+18)}
 function canUse(u,a){return(!a.en||u.en>=100)&&u.mp>=(a.mp||0)}
 function targetsFor(u,a){const t=[];if(a.self||(a.rng===0)){return[[u.x,u.y]]}for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const d=Math.abs(x-u.x)+Math.abs(y-u.y);if(d>a.rng||d===0&&a.t!=='heal')continue;const o=at(x,y);
   if(a.t==='heal'){if(o&&o.team===u.team)t.push([x,y])}else if(a.area){t.push([x,y])}else if(o&&o.team!==u.team)t.push([x,y])}return t}
 const FXS={slow:{k:'spd',v:-.4,t:2,n:'LÀM CHẬM'},mark:{k:'def',v:-.25,t:2,n:'ĐÁNH DẤU'},ctl:{k:'stun',v:0,t:0,n:'KHỐNG CHẾ'},lock:{k:'stun',v:0,t:0,n:'KHÓA CHÂN'}};
 function blink(u,t){let best=null,bd=1e9;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const x=t.x+dx,y=t.y+dy;if(!inb(x,y)||at(x,y))continue;const d=Math.abs(x-u.x)+Math.abs(y-u.y);if(d<bd){bd=d;best=[x,y]}}
  if(!best)return;BFX.blink(S,u.rx,u.ry,u.col||'#c9a8ff');u.x=best[0];u.y=best[1];u.rx=best[0];u.ry=best[1];BFX.blink(S,u.x,u.y,u.col||'#c9a8ff')}
 function perform(u,a,cx,cy){spend(u,a);S.msg=(u.team==='a'?'':'[Địch] ')+u.name+': '+(a.name||a.k.toUpperCase());
  const col=(a.vis&&a.vis.col)||(u.team==='a'?(u.col||'#7ad0ff'):'#ff8a6a'),icon=(a.vis&&a.vis.icon)||'',ult=!!a.en,t0=ult?700:0,go=(ms,fn)=>after(ms,fn);S.hold=0;
  if(ult){BFX.banner(S,u,a.name||'TUYỆT KỸ',col,u.team==='a'?(g,x,y,h)=>A.chibi(g,u.id,x,y,h,false,1):null);S.shake=.4}
  if(a.t==='guard'){go(t0+100,()=>{u.bf.push({k:'def',v:.6,t:2});say(u.x,u.y,'PHÒNG THỦ','#7ad0ff');BFX.aura(S,u,'#7ad0ff','shield')});S.hold=t0+500;return}
  if(a.t==='buff'){go(t0+100,()=>{for(const q of (a.self?[u]:alive(u.team))){q.bf.push({k:'atk',v:.25,t:3});say(q.x,q.y,'ATK +25%','#ffd24a');BFX.aura(S,q,'#ffd24a','up')}});S.hold=t0+600;return}
  if(a.t==='heal'){const tg=a.all?alive(u.team):[at(cx,cy)].filter(Boolean);go(t0+100,()=>{for(const q of tg){const h=Math.round(u.atk*a.m);q.hp=Math.min(q.hpMax,q.hp+h);u.heal=(u.heal||0)+h;say(q.x,q.y,'+'+h,'#7dff9a');BFX.heal(S,q)}});S.hold=t0+600;return}
  const cs=cells(a,cx,cy),hits=a.hits||1,tg=[];for(const[x,y]of cs){const t=at(x,y);if(t&&t.team!==u.team&&!tg.includes(t))tg.push(t)}
  if(!tg.length)return;
  const first=tg.slice().sort((p,q)=>mx(u,p)-mx(u,q))[0],dist=mx(u,first);
  const mode=a.mode||(((u.cls==='archer'||u.cls==='mage'||(!u.cls&&a.rng>1))&&dist>1)?(ult&&u.cls==='mage'?'beam':'proj'):(a.rng>1?'dash':'melee'));
  const apply=()=>{for(let i=0;i<hits;i++)after(i*150,()=>{if(!S)return;for(const t of tg)if(t.hp>0){hit(u,t,a.m);BFX.impact(S,t,col,a,u)}
   if(i===hits-1){const f=FXS[a.fx];if(f)for(const t of tg)if(t.hp>0){t.bf.push({k:f.k,v:f.v,t:f.t});say(t.x,t.y,f.n,'#ffd24a')}if(a.inv)u.bf.push({k:'def',v:.4,t:1});if(a.haste)for(const q of alive(u.team))q.bf.push({k:'spd',v:.3,t:3})}})};
  if(mode==='proj'){go(t0,()=>BFX.proj(S,u,first,icon?'icon':(u.cls==='archer'?'arrow':'orb'),col,apply,icon));S.hold=t0+520+hits*150}
  else if(mode==='beam'){go(t0,()=>{BFX.beam(S,cx,cy,col);after(280,apply)});S.hold=t0+800}
  else if(mode==='rain'){go(t0,()=>BFX.rain(S,tg,icon||'✦',col,apply));S.hold=t0+tg.length*90+650+hits*150}
  else if(mode==='tp'){go(t0,()=>{blink(u,first);u.lg={dx:first.x-u.x,dy:first.y-u.y,t:0,d:.3,far:false};after(135,apply)});S.hold=t0+hits*150+520}
  else{const d=ult?.5:.32;go(t0,()=>{u.lg={dx:first.x-u.x,dy:first.y-u.y,t:0,d,far:mode==='dash'};after(d*450,apply)});S.hold=t0+hits*150+(ult?650:430)}}
 /* ---------- lượt ---------- */
 function check(){const a=alive('a').length,e=alive('e').length;if(!e||!a){S.over=1;after(900,()=>finish(e===0))}return S.over}
 function finish(win){if(!S)return;const res={win,fled:S.fled||false,allies:S.u.filter(u=>u.team==='a').map(u=>({id:u.id,hp:u.hp,mp:u.mp,dmg:u.dmg||0,heal:u.heal||0})),dead:S.u.filter(u=>u.team==='e'&&u.hp<=0&&!u.isMinion).map(u=>({eid:u.eid,lv:u.lv,boss:!!u.boss}))};const cb=S.cb;B.stop();cb&&cb(res)}
 function newRound(){S.round++;S.order=alive().sort((a,b)=>b.spd-a.spd||Math.random()-.5);S.ti=-1}
 function nextTurn(){if(!S||S.over)return;S.acting=0;S.sel=null}
 function startTurn(u){const stun=u.bf.some(x=>x.k==='stun');S.acting=1;S.cur=u;S.tn=(S.tn||0)+1;S.round=Math.floor(S.tn/Math.max(1,alive().length))+1;u.moved=false;u.acted=false;u.mp=Math.min(u.mpMax,u.mp+4);u.bf=u.bf.filter(b=>--b.t>=0);
  if(u.boss){bossResolve(u)}
  if(check())return;ui();if(stun){say(u.x,u.y,'CHOÁNG!','#ffd24a',1);after(700,()=>{if(check())return;nextTurn()});return}
  after(300,()=>aiTurn(u))}
 function tick(dt){let best=null;for(const u of S.u){if(u.hp<=0)continue;u.g=(u.g==null?Math.random()*40:u.g)+dt*u.spd*Math.max(.3,buf(u,'spd'))*10;if(u.g>=100&&(!best||u.g>best.g))best=u}if(best){best.g-=100;startTurn(best)}}
 function endTurn(){if(!S||S.over)return;S.sel=null;S.cur&&(S.cur.done=1);after(180,nextTurn)}
 /* ---------- AI ---------- */
 function aiTurn(u){if(!S||S.over||u.hp<=0)return nextTurn();S.hold=0;const foes=alive(u.team==='a'?'e':'a');if(!foes.length){check();return}
  const nearest=p=>foes.slice().sort((a,b)=>mx(p,a)-mx(p,b)||a.hp-b.hp)[0];
  const acts=(u.kit||[{k:'atk',rng:u.rng,m:1,mp:0,name:'Đánh'}]);
  const wantR=(u.ai==='ranged'||u.cls==='mage'||u.cls==='archer')?(u.rng>1?u.rng:3):1;
  /* hỗ trợ: hồi máu nếu đồng đội yếu */
  let acted=false;
  if(u.cls==='support'){const wk=alive(u.team).filter(q=>q.hp<q.hpMax*.5).sort((a,b)=>a.hp/a.hpMax-b.hp/b.hpMax)[0],h=acts.find(a=>a.t==='heal'&&!a.all&&canUse(u,a)),ha=acts.find(a=>a.t==='heal'&&a.all&&canUse(u,a));
   if(wk&&ha&&alive(u.team).filter(q=>q.hp<q.hpMax*.6).length>=2){perform(u,ha,u.x,u.y);acted=true}else if(wk&&h&&mx(u,wk)<=h.rng){perform(u,h,wk.x,wk.y);acted=true}
   const bf=acts.find(a=>a.t==='buff'&&canUse(u,a));if(!acted&&bf&&!u.bf.length&&Math.random()<.4){perform(u,bf,u.x,u.y);acted=true}}
  const tgt=(u.team==='a'&&u.cls==='rogue')?foes.slice().sort((a,b)=>b.x-a.x||a.hp-b.hp)[0]:nearest(u);
  if(!u.moved&&mx(u,tgt)>wantR){const cs=reach(u).filter(([x,y])=>!at(x,y)||(x===u.x&&y===u.y));let best=null,bs=1e9;for(const[x,y]of cs){const d=Math.abs(x-tgt.x)+Math.abs(y-tgt.y),sc=Math.abs(d-wantR)+(d<wantR?.5:0);if(sc<bs){bs=sc;best=[x,y]}}
   if(best&&(best[0]!==u.x||best[1]!==u.y)){u.x=best[0];u.y=best[1];u.moved=true}}
  after(380,()=>{if(!S||S.over)return;
   if(!acted){const fo2=alive(u.team==='a'?'e':'a');let cand=null;
    const opts=acts.filter(a=>a.t!=='heal'&&a.t!=='buff'&&a.t!=='guard'&&canUse(u,a)).sort((a,b)=>(b.m*(b.hits||1)*(b.area?1.4:1))-(a.m*(a.hits||1)*(a.area?1.4:1)));
    for(const a of opts){if(a.en&&fo2.length<2&&Math.random()<.5)continue;if(a.mp&&Math.random()<.25)continue;const ts=targetsFor(u,a);let bs=-1,bt=null;for(const[x,y]of ts){const n=cells(a,x,y).filter(([cx,cy])=>{const o=at(cx,cy);return o&&o.team!==u.team}).length;if(n>bs){bs=n;bt=[x,y]}}if(bs>0){cand={a,t:bt};break}}
    if(!cand&&!u.bf.length){const g=acts.find(a=>(a.t==='guard'||(a.t==='buff'&&a.self))&&canUse(u,a));if(g&&(u.cls==='tank'||Math.random()<.6)){perform(u,g,u.x,u.y);acted=true}}
    if(cand){perform(u,cand.a,cand.t[0],cand.t[1]);acted=true}}
   if(u.boss&&!acted){/* boss không đánh được: chỉ đã đặt cảnh báo */}
   after(480+(S.hold||0),()=>{if(check())return;nextTurn()})})}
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
  return{uid:UID++,team,x,y,rx:x,ry:y,id:d.id,eid:d.eid,name:d.name||d.n,lv,cls:d.cls,kind:d.kind,col:d.col,hpMax,hp:e?hpMax:d.hp,mp:d.mp||0,mpMax:d.mpMax||0,
   atk:e?Math.round(d.atk*(1+.07*(lv-1))):d.atk,def:e?Math.round((d.def||0)*(1+.04*(lv-1))):(d.def||0),spd:d.spd,mov:d.mov,rng:d.rng||1,ai:d.ai,kit:d.kit,crit:d.crit||.05,fly:d.kind==='bat',en:d.en||0,bf:[],
   boss:e&&d.ai==='boss',pat:d.pat,minionKey:d.minion,isMinion:!!d.isMinion,phase:1}}
 B.mk=mkUnit;
 function autoForm(){const al=S.u.filter(u=>u.team==='a'),colOf=u=>u.cls==='tank'||u.cls==='fighter'?2:u.cls==='rogue'?1:0,rows=[2,1,3,0,4],used={};
  al.sort((a,b)=>colOf(b)-colOf(a));for(const u of al){let c=colOf(u),r;for(let k=0;k<3;k++){const cc=(colOf(u)-k+3)%3,row=rows.find(y=>!used[cc+','+y]);if(row!==undefined){c=cc;r=row;break}}u.x=c;u.y=r;used[c+','+r]=1}}
 /* ---------- API ---------- */
 B.start=function(cfg){S={spd:1,u:[],fl:[],bm:[],timers:[],round:0,order:[],ti:-1,auto:true,phase:'place',sel:null,msg:'Xếp đội hình: bấm thẻ nhân vật (hoặc bấm trực tiếp trên bàn cờ) rồi bấm ô trong vùng xanh. Tiền tuyến đặt gần địch (cột 3), hậu tuyến đặt xa.',cb:cfg.onEnd,onForm:cfg.onForm,canSkip:!!cfg.canSkip,theme:cfg.theme||'forest',name:cfg.name||'',shake:0,placeSel:null,hover:null,pend:null,flee:!cfg.noflee};
  const F=cfg.formation,okF=!!F&&cfg.allies.every(d=>F[d.id]&&F[d.id][0]<=2&&F[d.id][1]>=0&&F[d.id][1]<ROWS)&&new Set(cfg.allies.map(d=>F[d.id].join())).size===cfg.allies.length;
  cfg.allies.forEach(d=>{const p=okF?F[d.id]:[0,0];S.u.push(mkUnit(d,'a',p[0],p[1]))});if(!okF)autoForm();
  const slots=[[7,2],[6,1],[6,3],[8,2],[7,0],[7,4],[8,1],[8,3]];cfg.enemies.forEach((d,i)=>{const e=mkUnit(d,'e',...(d.ai==='boss'?[7,2]:(slots[i]||[8,i%ROWS])));S.u.push(e)});
  S.u.forEach(u=>{u.rx=u.x;u.ry=u.y});show('rpgBT');B.layout();S.run=true;S.t=0;S.last=performance.now();ui();requestAnimationFrame(loop)};
 B.stop=function(){if(S){S.timers.forEach(clearTimeout);S.run=false}S=null};
 B.begin=function(){if(!S||S.phase!=='place')return;if(S.onForm){const f={};S.u.filter(u=>u.team==='a').forEach(u=>{f[u.id]=[u.x,u.y]});S.onForm(f)}S.phase='play';S.msg='';S.placeSel=null;nextTurn()};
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
 function card(u,cur){const full=u.en>=100&&u.hp>0;return`<div class="bc${cur?' cur':''}${full?' full':''}${u.hp<=0?' ko':''}" data-u="${u.uid}"><b>${u.name.slice(0,11)}</b> <small>Lv.${u.lv}</small><div class="bb"><i style="width:${Math.max(0,u.hp/u.hpMax*100)}%;background:#5adf6a"></i></div>${u.mpMax?`<div class="bb"><i style="width:${Math.max(0,u.mp/u.mpMax*100)}%;background:#4aa8ff"></i></div>`:''}<div class="bb"><i style="width:${Math.min(100,u.en)}%;background:#ffd24a"></i></div><div class="bb"><i style="width:${Math.min(100,u.g||0)}%;background:#e8e0ff"></i></div></div>`}
 function ord(){const box=$('rpgTurn');if(!S||S.phase!=='play'||!box)return;box.innerHTML='<span style="color:#ffd24a">Thanh hành động</span> '+alive().slice().sort((a,b)=>(100-(a.g||0))/a.spd-(100-(b.g||0))/b.spd).slice(0,8).map(x=>`<span class="tk ${x.team}${x===S.cur&&S.acting?' cur':''}">${x.name.slice(0,9)}</span>`).join('')}
 function cards(){ord();const e=$('bcs');if(e&&S)e.innerHTML=S.u.filter(x=>x.team==='a').map(x=>card(x,S.phase==='place'?x===S.placeSel:x===S.cur)).join('')}
 function ui(){if(!S)return;const u=S.cur,box=$('rpgTurn');
  if(S.phase==='place'){box.innerHTML='<span style="color:#ffd24a">XẾP ĐỘI HÌNH</span> &nbsp; '+alive('e').map(e=>`<span class="tk e">${e.name} Lv.${e.lv}</span>`).join('');
   $('rpgAct').innerHTML=`<div class="msg">${S.msg}</div><div class="bcs" id="bcs"></div><div class="btns"><button class="rb" id="bau">XẾP TỰ ĐỘNG</button><button class="rb" id="bgo" style="box-shadow:0 0 0 3px #5aff8a">BẮT ĐẦU — AI TỰ ĐÁNH</button></div>`;
   cards();$('bcs').onclick=e=>{const c=e.target.closest('[data-u]');if(!c||!S||S.phase!=='place')return;S.placeSel=S.u.find(q=>q.uid===+c.dataset.u)||null;S.msg=S.placeSel?'Bấm ô trong vùng xanh để đặt '+S.placeSel.name:'';ui()};
   $('bgo').onclick=B.begin;$('bau').onclick=()=>{autoForm();S.placeSel=null;ui()};return}
  ord();
  $('rpgAct').innerHTML=`<div class="msg">${S.msg||''}</div><div class="bcs" id="bcs"></div><div class="btns"><button class="rb" id="bspd">TỐC ĐỘ ${S.spd>3?'SKIP':'x'+S.spd}</button>${S.canSkip?'<button class="rb" id="bsk">BỎ QUA TRẬN</button>':''}<button class="rb" id="bfl">BỎ CHẠY</button></div>`;
  cards();$('bspd').onclick=()=>{S.spd=S.spd>3?1:S.spd%3+1;ui()};if($('bsk'))$('bsk').onclick=()=>{S.spd=30;ui()};$('bfl').onclick=flee}
 /* ---------- vẽ ---------- */
 B.layout=function(){const c=$('rpgBC');if(!c)return;c.width=c.clientWidth;c.height=c.clientHeight;S&&(S.ts=Math.max(34,Math.min(Math.floor(c.width/COLS),Math.floor((c.height-10)/ROWS),124)))};
 function draw(dt){const c=$('rpgBC'),g=c.getContext('2d'),ts=S.ts,TH=A.TH[S.theme]||A.TH.forest;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  const ox=Math.floor((c.width-ts*COLS)/2)+(S.shake>0?(Math.random()-.5)*10:0),oy=Math.max(30,Math.floor((c.height-ts*ROWS)/2)-4);S.o=[ox,oy];
  BFX.arena(g,c.width,c.height,S.theme,TH,S.t||0,ox,oy,ts,COLS,ROWS,S.phase);
  const hl=(tiles,col)=>{g.fillStyle=col;for(const[x,y]of tiles)g.fillRect(ox+x*ts+2,oy+y*ts+2,ts-4,ts-4)};
  if(S.sel){hl(S.sel.tiles,S.sel.type==='move'?'rgba(90,255,140,.38)':'rgba(255,220,60,.35)')}
  if(S.pend){const k=.5+.25*Math.sin(S.t*8);g.fillStyle='rgba(255,40,40,'+k+')';for(const[x,y]of S.pend.tiles)g.fillRect(ox+x*ts+2,oy+y*ts+2,ts-4,ts-4);g.fillStyle='#fff';g.font='bold '+ts*.4+'px sans-serif';g.textAlign='center';for(const[x,y]of S.pend.tiles)g.fillText('!',ox+x*ts+ts/2,oy+y*ts+ts*.62)}
  if(S.placeSel){g.strokeStyle='#5aff8a';g.lineWidth=3;g.strokeRect(ox+S.placeSel.x*ts+2,oy+S.placeSel.y*ts+2,ts-4,ts-4);g.lineWidth=1}
  const us=S.u.filter(u=>u.hp>0||(u.dieT||0)<.6).sort((a,b)=>a.ry-b.ry);
  for(const u of us){const dead=u.hp<=0,al=dead?Math.max(0,1-(u.dieT||0)/.6):1;
   let lx=0,ly=0;if(u.lg){const p=Math.min(1,u.lg.t/u.lg.d),k=Math.sin(p*Math.PI),len=Math.hypot(u.lg.dx,u.lg.dy)||1,reach=u.lg.far?Math.max(0,len-.9):.7;lx=u.lg.dx/len*reach*k;ly=u.lg.dy/len*reach*k}
   const jit=u.flash>0?(Math.random()-.5)*ts*.08:0,hop=(u.mvg>.05?Math.abs(Math.sin((S.t||0)*16+u.uid))*ts*.08:0)+Math.abs(Math.sin((S.t||0)*3+u.uid))*ts*.012;
   const cx=ox+(u.rx+lx)*ts+ts/2+jit,gy=oy+(u.ry+ly)*ts+ts*.92,by=gy-hop+(dead?(u.dieT||0)*ts*.3:0);
   g.globalAlpha=al*.3;g.fillStyle='#000';g.beginPath();g.ellipse(cx,gy,ts*.3,ts*.09,0,0,7);g.fill();g.globalAlpha=al;
   if(u.team==='a'){if(!A.chibi(g,u.id,cx,by,ts*1.3,false,al)){g.fillStyle=u.col;g.beginPath();g.arc(cx,by-ts*.4,ts*.3,0,7);g.fill()}
    if(u.flash>0){g.save();g.globalCompositeOperation='lighter';A.chibi(g,u.id,cx,by,ts*1.3,false,.5*al);g.restore()}}
   else{g.save();g.globalAlpha=al;g.translate(cx,by);const s=ts/(u.boss?110:140);g.scale(-s,s);A.mon(g,u.kind,u.col,{bob:Math.sin((S.t||0)*4+u.uid)*3,flash:u.flash>0,ph:u.uid});g.restore()}
   g.globalAlpha=al;
   if(!dead){const bw=ts*.8,bx=cx-bw/2,byy=gy+ts*.05;g.fillStyle='rgba(0,0,0,.7)';g.fillRect(bx,byy,bw,7);g.fillStyle=u.team==='a'?'#5adf6a':'#ff5a5a';g.fillRect(bx,byy,bw*Math.max(0,u.hp/u.hpMax),7);
    if(u.mpMax){g.fillStyle='rgba(0,0,0,.7)';g.fillRect(bx,byy+8,bw,4);g.fillStyle='#4aa8ff';g.fillRect(bx,byy+8,bw*u.mp/u.mpMax,4)}
    g.fillStyle='#fff';g.font='bold '+Math.max(9,ts*.15)+'px sans-serif';g.textAlign='center';g.strokeStyle='#000';g.lineWidth=3;g.strokeText('Lv'+u.lv,cx,by-ts*1.38);g.fillText('Lv'+u.lv,cx,by-ts*1.38);g.lineWidth=1;
    if(S.cur===u&&S.acting&&S.phase==='play'){g.fillStyle='#ffd24a';g.beginPath();const yy=by-ts*1.6+Math.sin((S.t||0)*8)*3;g.moveTo(cx,yy+8);g.lineTo(cx-7,yy-4);g.lineTo(cx+7,yy-4);g.fill()}}
   g.globalAlpha=1}
  BFX.draw(g,S,ox,oy,ts);
  for(const f of S.fl){g.globalAlpha=Math.min(1,f.life);g.fillStyle=f.c;g.font='bold '+(f.big?ts*.34:ts*.26)+'px sans-serif';g.textAlign='center';g.strokeStyle='#000';g.lineWidth=3;const y=oy+f.y*ts-(1.1-f.life)*ts*.8;g.strokeText(f.t,ox+f.x*ts+ts/2,y);g.fillText(f.t,ox+f.x*ts+ts/2,y);g.globalAlpha=1;g.lineWidth=1}
  g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,c.width,22);g.fillStyle='#ffd24a';g.font='bold 13px sans-serif';g.textAlign='left';g.fillText('  '+S.name,0,15)}
 function loop(ts){if(!S||!S.run)return;const dt=Math.min(.05,(ts-S.last)/1000||0)*(S.spd||1);S.last=ts;S.t=(S.t||0)+dt;S.cu=(S.cu||0)+dt;if(S.phase==='play'&&!S.acting&&!S.over)tick(dt);if(S.cu>.25){S.cu=0;cards()}S.shake=Math.max(0,S.shake-dt);for(const u of S.u){u.flash=Math.max(0,(u.flash||0)-dt);const k=Math.min(1,dt*9);u.rx+=(u.x-u.rx)*k;u.ry+=(u.y-u.ry)*k;u.mvg=Math.hypot(u.x-u.rx,u.y-u.ry);if(u.lg){u.lg.t+=dt;if(u.lg.t>=u.lg.d)u.lg=null}if(u.hp<=0)u.dieT=(u.dieT||0)+dt}BFX.update(S,dt);S.fl.forEach(f=>f.life-=dt);S.fl=S.fl.filter(f=>f.life>0);S.bm.forEach(b=>b.life-=dt);S.bm=S.bm.filter(b=>b.life>0);draw(dt);requestAnimationFrame(loop)}
 function tileAt(e){const c=$('rpgBC'),r=c.getBoundingClientRect(),x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;if(!S||!S.o)return null;const tx=Math.floor((x-S.o[0])/S.ts),ty=Math.floor((y-S.o[1])/S.ts);return inb(tx,ty)?[tx,ty]:null}
 document.addEventListener('click',e=>{if(e.target.id==='rpgBC'){const t=tileAt(e);if(t)clickTile(t[0],t[1])}});
 document.addEventListener('mousemove',e=>{if(e.target.id==='rpgBC'&&S)S.hover=tileAt(e)});
 window.addEventListener('resize',()=>{if(S)B.layout()});
 B.state=()=>S;return B})();
