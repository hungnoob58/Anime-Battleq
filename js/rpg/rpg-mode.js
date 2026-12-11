'use strict';
/* ===== RPG MODE 8.0 — vertical slice: vào RPG → đội hình → bản đồ → đánh quái theo đợt → EXP/loot → save =====
 Dùng lại engine đối kháng (startM/up/AI). Hook trong engine.js: rpgKo (hết ván), rpgTick (mỗi khung), rpgTele (vẽ vùng cảnh báo). */
(function(){
const D=RPG_DATA;let R=RPG_SAVE.load(),run=null;
const $e=id=>document.getElementById(id),rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const roster=()=>MV.chars().filter(c=>!String(c.id).startsWith('rpg_'));
const cfind=id=>roster().find(c=>c.id===id);
const mem=id=>R.mem[id]||(R.mem[id]={lv:1,exp:0,eq:{w:null,a:null,x:null}});
const save=()=>RPG_SAVE.save(R);
const addG=n=>{R.gold=Math.min(D.goldCap,R.gold+n)},fmt=n=>Number(n).toLocaleString('vi-VN'),GT=D.gacha,tierOf=id=>Object.keys(GT.tiers).find(k=>GT.tiers[k].pool.includes(id));
/* ---------- vật phẩm ---------- */
function give(id,n){n=n||1;const it=D.items[id];if(!it)return;
 if('wax'.includes(it.t)&&it.t.length===1){for(let i=0;i<n;i++)R.eq.push({u:R.uid++,id,up:0})}
 else if(it.t==='mat'){R.mat[id]=(R.mat[id]||0)+n;qItem(id,n)}else R.st[id]=(R.st[id]||0)+n}
const eqById=u=>R.eq.find(x=>x.u===u);
const istat=x=>{const b=D.items[x.id].s||{},k=1+.15*(x.up||0),o={};for(const s in b)o[s]=b[s]*k;return o};
function stats(id){const c=cfind(id),m=mem(id),S=D.stat;let atk=100+S.atkPerLv*(m.lv-1),def=S.defPerLv*(m.lv-1),hp=0,spd=0,crit=S.critBase;
 for(const sl of['w','a','x']){const x=m.eq[sl]&&eqById(m.eq[sl]);if(!x)continue;const s=istat(x);atk+=s.atk||0;def+=s.def||0;hp+=s.hp||0;spd+=s.spd||0;crit+=s.crit||0}
 crit=Math.min(S.critCap,crit);const hb=c.hp*(1+S.hpPerLv*(m.lv-1))+hp,dr=Math.min(S.drCap,def/(def+S.defK));
 return{lv:m.lv,atk:Math.round(atk),def:Math.round(def),dr,hp:Math.round(hb/(1-dr)),hpRaw:Math.round(hb),spd:+Math.min(c.spd*S.spdCap,c.spd*(1+spd)).toFixed(2),crit}}
function scaleMv(o,k){if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(x=>scaleMv(x,k));return}
 for(const key in o){const v=o[key];if(key==='d'&&typeof v==='number')o[key]=Math.round(v*k);else if(key==='fin'||key==='rm'||key==='rnd'||typeof v==='object')scaleMv(v,k)}}
function rpgChar(id){const c=cfind(id),s=stats(id),o=JSON.parse(JSON.stringify(c));o.hp=s.hp;o.spd=s.spd;o.crit=s.crit;delete o.duo;delete o.tf;scaleMv(o.mv,s.atk/100);o.n=c.n;return o}
/* ---------- quái: bộ chiêu + sprite placeholder vẽ bằng code ---------- */
const MOVES={
 melee:a=>({a1:M({su:10,d:Math.round(14*a),rc:16,bx:[8,-40,34,16],kb:[2,-1],hs:12,hsp:3,nx:'a2'}),a2:M({su:9,d:Math.round(17*a),rc:20,bx:[8,-38,36,16],kb:[3,-2],hs:14,hsp:3})}),
 quick:a=>({a1:M({su:6,d:Math.round(10*a),rc:9,nx:'a2'}),a2:M({su:6,d:Math.round(11*a),rc:10,bx:[8,-38,30,14],nx:'a3'}),a3:M({su:8,d:Math.round(15*a),rc:16,bx:[8,-32,34,18],kb:[4,-3],hs:16,hsp:4})}),
 ranged:a=>({a1:M({su:12,d:Math.round(10*a),rc:18,bx:[8,-40,30,16],kb:[2,0]}),s1:gv({su:15,rc:24,d:Math.round(22*a),pr:{vx:8,y:-34,w:26,h:20,life:80,t:'tbul'},kb:[2,-1],hs:12,cd:100})}),
 heavy:a=>({a1:M({su:18,d:Math.round(30*a),rc:28,bx:[8,-44,44,28],kb:[7,-4],hs:26,hsp:6,sh:3}),a2:M({su:20,d:Math.round(36*a),rc:30,bx:[8,-44,48,28],kb:[8,-5],hs:28,hsp:7,sh:4})}),
 wraith:a=>({a1:M({su:10,d:Math.round(12*a),rc:16,bx:[8,-40,32,16],kb:[2,-1]}),s1:gv({su:13,rc:22,d:Math.round(18*a),pr:{vx:7,y:-34,w:24,h:18,life:90,t:'tbul'},fx:'slow',fxT:100,kb:[1,0],hs:10,cd:110}),s2:M({su:8,ac:6,rc:14,d:Math.round(26*a),bx:[0,-48,56,44],tp:true,kb:[4,-3],hs:16,cd:150})}),
 charge:a=>({a1:M({su:8,d:Math.round(14*a),rc:14,bx:[8,-34,34,18],kb:[3,-1]}),s1:M({su:14,ac:10,rc:20,d:Math.round(26*a),mvx:7.5,bx:[0,-36,64,38],kb:[5,-3],hs:18,hsp:4,cd:120})}),
 boss:a=>({a1:M({su:14,d:Math.round(24*a),rc:20,bx:[8,-48,52,30],kb:[4,-2],hs:20,hsp:5,nx:'a2'}),a2:M({su:14,d:Math.round(26*a),rc:22,bx:[8,-48,56,30],kb:[5,-3],hs:22,nx:'a3'}),a3:M({su:22,d:Math.round(46*a),rc:30,bx:[8,-52,64,34],kb:[9,-6],hs:30,hsp:8,sh:5}),
  s1:M({su:26,ac:12,rc:22,d:Math.round(42*a),mvx:8.5,bx:[0,-40,78,44],kb:[8,-5],hs:26,hsp:7,sh:4,cd:170}),
  s2:M({su:34,ac:6,rc:28,d:Math.round(56*a),bx:[-96,-60,192,62],kb:[7,-9],hs:30,hsp:9,sh:7,cd:250})})
};
function mix(c,t,k){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),a=p(c),b=p(t);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')}
const OL='#150a2a';
function eye(g,x,y,r,col){g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=col||'#150a2a';g.beginPath();g.arc(x+r*.25,y,r*.5,0,7);g.fill()}
function drawMon(g,kind,col,p){// vẽ ở gốc (0,0)=chân; quay mặt sang phải
 const bob=p.bob||0,lean=(p.lean||0),at=p.atk||0,c=p.flash?mix(col,'#ffffff',.65):col,dk=mix(c,'#000000',.45),lt=mix(c,'#ffffff',.3);
 g.save();g.lineWidth=3;g.strokeStyle=OL;g.lineJoin='round';
 if(p.dead){g.rotate(-1.45);g.translate(30,0);g.globalAlpha=.85}
 const body=(rx,ry,y)=>{g.fillStyle=c;g.beginPath();g.ellipse(lean,y+bob,rx,ry,0,0,7);g.fill();g.stroke();g.fillStyle=lt;g.beginPath();g.ellipse(lean-rx*.25,y+bob-ry*.35,rx*.45,ry*.3,0,0,7);g.fill()};
 if(kind==='mavat'){body(48+at*8,38-at*4,-40);g.fillStyle=dk;g.beginPath();g.moveTo(lean-24,-72+bob);g.lineTo(lean-14,-92+bob);g.lineTo(lean-6,-72+bob);g.fill();g.stroke();g.beginPath();g.moveTo(lean+6,-72+bob);g.lineTo(lean+16,-92+bob);g.lineTo(lean+24,-72+bob);g.fill();g.stroke();
  eye(g,lean+8,-48+bob,8);eye(g,lean+28,-48+bob,8);g.fillStyle=OL;g.beginPath();g.ellipse(lean+18+at*4,-32+bob,10,4+at*6,0,0,7);g.fill()}
 else if(kind==='goblin'){const y=-4+bob*.5;g.fillStyle=mix(c,'#000',.25);g.fillRect(lean-12,-26+y,10,24);g.fillRect(lean+4,-26+y,10,24);g.strokeRect(lean-12,-26+y,10,24);g.strokeRect(lean+4,-26+y,10,24);
  g.fillStyle=c;g.beginPath();g.roundRect(lean-18,-62+y,38,40,8);g.fill();g.stroke();
  g.beginPath();g.arc(lean+2,-72+y,20,0,7);g.fill();g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(lean-16,-78+y);g.lineTo(lean-42,-86+y);g.lineTo(lean-16,-66+y);g.fill();g.stroke();g.beginPath();g.moveTo(lean+20,-78+y);g.lineTo(lean+46,-86+y);g.lineTo(lean+20,-66+y);g.fill();g.stroke();
  eye(g,lean-6,-74+y,5,'#c01818');eye(g,lean+10,-74+y,5,'#c01818');
  g.save();g.translate(lean+16,-50+y);g.rotate(-1.6+at*2.4);g.fillStyle='#7a5a34';g.fillRect(0,-4,38,8);g.strokeRect(0,-4,38,8);g.beginPath();g.arc(40,0,10,0,7);g.fill();g.stroke();g.restore()}
 else if(kind==='mage'){const y=bob*.6;g.fillStyle=c;g.beginPath();g.moveTo(lean-30,-2);g.lineTo(lean,-78+y);g.lineTo(lean+30,-2);g.closePath();g.fill();g.stroke();g.fillStyle=dk;g.beginPath();g.arc(lean,-84+y,13,0,7);g.fillStyle='#e8c8a0';g.fill();g.stroke();
  g.fillStyle=dk;g.beginPath();g.moveTo(lean-20,-90+y);g.lineTo(lean+2,-128+y);g.lineTo(lean+20,-90+y);g.closePath();g.fill();g.stroke();eye(g,lean+4,-84+y,3);
  g.save();g.translate(lean+22,-44+y);g.rotate(-.2-at*1.1);g.fillStyle='#6a4a2a';g.fillRect(-2,-50,6,86);g.strokeRect(-2,-50,6,86);const r=9+at*7;g.fillStyle=at>.3?'#ffe8ff':lt;g.beginPath();g.arc(1,-56,r,0,7);g.fill();g.stroke();g.restore()}
 else if(kind==='brute'||kind==='chief'){const S=kind==='chief'?1.35:1.1;g.save();g.scale(S,S);const y=bob*.4;g.fillStyle=mix(c,'#000',.3);g.fillRect(lean-26,-34+y,20,34);g.fillRect(lean+6,-34+y,20,34);g.strokeRect(lean-26,-34+y,20,34);g.strokeRect(lean+6,-34+y,20,34);
  g.fillStyle=c;g.beginPath();g.roundRect(lean-34,-98+y,68,70,12);g.fill();g.stroke();g.fillStyle=lt;g.fillRect(lean-26,-90+y,26,16);
  g.fillStyle=mix(c,'#000',.15);g.beginPath();g.arc(lean+2,-108+y,20,0,7);g.fill();g.stroke();eye(g,lean-5,-110+y,4,'#e02020');eye(g,lean+11,-110+y,4,'#e02020');
  if(kind==='chief'){g.fillStyle='#e0b030';g.beginPath();g.moveTo(lean-18,-122+y);g.lineTo(lean-12,-140+y);g.lineTo(lean-2,-126+y);g.lineTo(lean+6,-142+y);g.lineTo(lean+14,-126+y);g.lineTo(lean+22,-140+y);g.lineTo(lean+22,-122+y);g.closePath();g.fill();g.stroke();
   g.fillStyle='#e8e0c8';g.beginPath();g.moveTo(lean-18,-118+y);g.lineTo(lean-34,-146+y);g.lineTo(lean-8,-122+y);g.fill();g.stroke();g.beginPath();g.moveTo(lean+22,-118+y);g.lineTo(lean+38,-146+y);g.lineTo(lean+12,-122+y);g.fill();g.stroke()}
  g.save();g.translate(lean+26,-74+y);g.rotate(-1.9+at*2.6);g.fillStyle='#6a4a2a';g.fillRect(0,-5,56,10);g.strokeRect(0,-5,56,10);g.fillStyle='#9a9aa8';g.beginPath();g.arc(58,0,15,0,7);g.fill();g.stroke();g.restore();g.restore()}
 else if(kind==='wraith'){const y=-38+bob*1.6;g.fillStyle=c;g.globalAlpha=(g.globalAlpha||1)*.92;g.beginPath();g.moveTo(lean-28,y);g.quadraticCurveTo(lean-34,y-60,lean,y-66);g.quadraticCurveTo(lean+34,y-60,lean+28,y);for(let i=0;i<4;i++)g.quadraticCurveTo(lean+22-i*14,y+14+(i%2?6:-4),lean+14-i*14,y);g.closePath();g.fill();g.stroke();
  g.fillStyle='#10102a';g.beginPath();g.ellipse(lean-9,y-36,6,9,0,0,7);g.fill();g.beginPath();g.ellipse(lean+11,y-36,6,9,0,0,7);g.fill();g.fillStyle=lt;g.beginPath();g.arc(lean+26+at*14,y-20,6+at*4,0,7);g.fill()}
 else if(kind==='beast'){const y=bob*.5;g.fillStyle=mix(c,'#000',.25);for(const dx of[-26,-10,14,30]){g.fillRect(lean+dx-4+(at?4:0),-28+y,9,28);g.strokeRect(lean+dx-4+(at?4:0),-28+y,9,28)}
  g.fillStyle=c;g.beginPath();g.ellipse(lean+2,-42+y,40,24,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(lean+42+at*8,-52+y,18,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(lean+52+at*8,-52+y);g.lineTo(lean+70+at*8,-46+y);g.lineTo(lean+54+at*8,-40+y);g.fill();g.stroke();
  g.fillStyle=c;g.beginPath();g.moveTo(lean+36,-66+y);g.lineTo(lean+34,-82+y);g.lineTo(lean+46,-68+y);g.fill();g.stroke();eye(g,lean+46+at*8,-56+y,4,'#e02020');g.fillStyle=OL;g.beginPath();g.moveTo(lean-38,-48+y);g.lineTo(lean-62,-62+y);g.lineTo(lean-40,-38+y);g.fill();g.stroke()}
 g.restore()}
const POSES=[{},{bob:-3},{bob:2},{lean:-3,bob:-2},{lean:4,bob:1},{bob:-8,lean:2},{bob:-2,lean:2},{flash:1,lean:-8},{flash:1,lean:-12,bob:3},{dead:1},{atk:.1,lean:-6},{atk:1,lean:10},{atk:.5,lean:4}];
const SPA_M={idle:[0,1,0,2],walk:[3,4],run:[3,4,3,4],jump:[5,6],hurt:[7,8],death:[9],skill:[10],a1:[10,11],a2:[10,12],a3:[10,11,12],s1:[10,11],s2:[10,11,12],s3:[10,11],ult:[10,11,12]};
function mkSprite(cid,kind,col){if(SP[cid])return;const a=document.createElement('canvas');a.width=8*320;a.height=3*180;const g=a.getContext('2d');
 POSES.forEach((p,i)=>{const cx=(i%8)*320+112,cy=Math.floor(i/8)*180+170;g.save();g.translate(cx,cy);g.scale(1.25,1.25);drawMon(g,kind,col,p);g.restore()});
 const pc=document.createElement('canvas');pc.width=64;pc.height=80;const pg=pc.getContext('2d');pg.fillStyle=mix(col,'#000000',.7);pg.fillRect(0,0,64,80);pg.save();pg.translate(32,78);pg.scale(.52,.52);drawMon(pg,kind,col,{});pg.restore();pc.complete=true;
 SP[cid]={a,p:pc,spa:SPA_M}}
function rpgMon(id,lvE){const boss=!!D.bosses[id],d=boss?D.bosses[id]:D.enemies[id],cid='rpg_'+id;mkSprite(cid,d.kind,d.col);
 const ka=1+.07*(lvE-1),kh=1+.12*(lvE-1);
 return{id:cid,n:d.n+' Lv.'+lvE,col:d.col,hp:Math.round(d.hp*kh),spd:d.spd,jmp:7.0,boss,eid:id,lvE,mv:MOVES[d.ai](ka*d.atk)}}
/* ---------- UI ---------- */
const css=document.createElement('style');css.textContent=`
.rw{display:flex;flex-direction:column;gap:10px;width:min(1100px,94vw);max-height:92vh;overflow:auto;text-align:left;color:#cfc4ff}
.rw h2,.rw h3{margin:0;text-align:center;color:#ffd24a;letter-spacing:1px;font-family:'Segoe UI',Roboto,Arial,sans-serif;font-weight:800;text-shadow:2px 2px 0 #02010c}.rw h2{font-size:22px}.rw h3{font-size:15px}
.rw .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:stretch}
.rw .pn{background:#0d0a33ee;box-shadow:0 0 0 3px #4535b0,5px 5px 0 3px #02010c;padding:12px;flex:1;min-width:230px}
.rw .cd{background:#0d0a33;box-shadow:0 0 0 3px #4535b0;padding:8px;cursor:pointer;text-align:center;width:118px;font-size:11px}
.rw .cd.on{box-shadow:0 0 0 3px #ffd24a}.rw .cd.lock{opacity:.45;cursor:default}
.rw .cd img{width:64px;height:80px;object-fit:cover;image-rendering:pixelated;background:#1a1450}
.rw button.rb{font-size:12px;font-weight:700;color:#cfc4ff;background:#0d0a33;border:0;box-shadow:0 0 0 3px #4535b0;padding:9px 12px;cursor:pointer;margin:3px}
.rw button.rb:hover{box-shadow:0 0 0 3px #ffd24a}.rw button.rb[disabled]{opacity:.4;cursor:default}
.rw .bar{height:10px;background:#1a1450;box-shadow:0 0 0 2px #4535b0}.rw .bar i{display:block;height:100%;background:#4aa8ff}.rw .bar.hp i{background:#5adf6a}
.rw .it{display:flex;justify-content:space-between;gap:6px;align-items:center;padding:4px 0;border-bottom:1px solid #2a2370;font-size:11px}
.rw small{opacity:.75}.rw .gold{color:#ffd24a}.rw .z{min-width:240px;max-width:260px}
#hub .hb[data-k=rpg] i svg{stroke:#ffd24a}`;document.head.appendChild(css);
const rar=n=>D.rarity[n||0],iname=(it,up)=>`<span style="color:${rar(it.r).c}">${it.n}${up?' +'+up:''}</span>`;
const portrait=id=>{const s=SP[id];return s&&s.p&&s.p.src?`<img src="${s.p.src}" alt="">`:`<img alt="">`};
function scr(id,inner){let e=$e(id);if(!e){e=document.createElement('div');e.className='scr';e.id=id;document.body.appendChild(e)}e.innerHTML='<div class="rw">'+inner+'</div>';show(id)}
const maxLv=()=>Math.max(1,...R.party.map(id=>mem(id).lv));
const zoneOpen=z=>!z.need||(R.zone[z.need]&&R.zone[z.need].clear&&maxLv()>=Math.max(1,z.lv[0]-5));
const zoneWhy=z=>`Cần hạ boss ${D.zones.find(x=>x.id===z.need).n} và có nhân vật cấp ≥ ${Math.max(1,z.lv[0]-5)}`;
function home(){if(!R.own.length){startUI();return}const p=R.party;
 scr('rpg0',`<h2>RPG MODE 8.0</h2><div class="pn"><div class="gold">Vàng: ${fmt(R.gold)} · Vé: ${R.st.ticket||0} · Thuốc: ${R.st.potion||0} · Đá nâng cấp: ${R.st.stone||0} · Quái đã hạ: ${R.kills}</div>
 <div class="row" style="margin-top:8px">${p.length?p.map((id,i)=>`<div class="cd">${portrait(id)}<br>${cfind(id).n}<br><small>${i?'Đồng đội AI':'Điều khiển'} · Lv.${mem(id).lv}</small></div>`).join(''):'<div>Chưa có đội hình. Chọn tối đa 3 nhân vật.</div>'}</div></div>
 <div class="row"><button class="rb" data-a="map">BẢN ĐỒ THẾ GIỚI</button><button class="rb" data-a="team">ĐỘI HÌNH</button><button class="rb" data-a="gacha" style="box-shadow:0 0 0 3px #ffd24a">GACHA</button><button class="rb" data-a="char">NHÂN VẬT & TÚI ĐỒ</button><button class="rb" data-a="quest">NHIỆM VỤ</button><button class="rb" data-a="hub">&lt; VỀ HUB</button></div>
 <small style="text-align:center">Tiến trình RPG lưu riêng, không ảnh hưởng chế độ đối kháng. Quái dùng hình minh họa tạm vẽ bằng code.</small>`)}
function startUI(){scr('rpgS',`<h2>CHỌN NHÂN VẬT KHỞI ĐẦU</h2><small style="text-align:center">Chọn 1 trong 5 nhân vật của Link Click. Các nhân vật khác nhận qua Gacha. Tặng kèm 3 Vé Triệu Hồi.</small>
 <div class="row">${GT.starters.map(id=>{const c=cfind(id);return`<div class="cd" data-a="sp" data-id="${id}">${portrait(id)}<br>${c.n}<br><small>${c.role}</small></div>`}).join('')}</div>`)}
function pull(n){if((R.st.ticket||0)<n)return null;R.st.ticket-=n;const out=[];let hasR=false;
 for(let i=0;i<n;i++){R.gc.pity++;R.gc.total++;const x=Math.random()*100;let acc=0,t='N';for(const k of['SSR','R','N']){acc+=GT.tiers[k].rate;if(x<acc){t=k;break}}
  if(R.gc.pity>=GT.pityHard)t='SSR';if(n>=10&&i===n-1&&!hasR&&t==='N')t='R';if(t!=='N')hasR=true;if(t==='SSR')R.gc.pity=0;
  const id=pick(GT.tiers[t].pool),isNew=!R.own.includes(id);
  if(isNew){R.own.push(id);mem(id)}else{const dp=GT.tiers[t].dup;R.st.stone=(R.st.stone||0)+dp.stone;addG(dp.gold)}
  out.push({id,t,isNew})}
 save();return out}
function gachaUI(res){const tk=R.st.ticket||0,P=GT.ticketPrice,p10=Math.round(P*10*(1-GT.tenOff)),p100=Math.round(P*100*(1-GT.tenOff));
 const names=k=>GT.tiers[k].pool.map(i=>cfind(i).n).join(', ');
 scr('rpgG',`<h2>GACHA TRIỆU HỒI</h2>
 <div class="pn"><div class="gold">Vàng: ${fmt(R.gold)} · Vé: ${tk} · Bảo hiểm SSR: ${R.gc.pity}/${GT.pityHard} · Đã quay: ${R.gc.total}</div>
  <div class="row" style="margin-top:6px"><button class="rb" data-a="buy" data-n="1" ${R.gold>=P?'':'disabled'}>MUA 1 VÉ (${fmt(P)})</button><button class="rb" data-a="buy" data-n="10" ${R.gold>=p10?'':'disabled'}>MUA 10 VÉ (${fmt(p10)})</button><button class="rb" data-a="buy" data-n="100" ${R.gold>=p100?'':'disabled'}>MUA 100 VÉ (${fmt(p100)})</button></div>
  <div class="row"><button class="rb" data-a="pull" data-n="1" ${tk>=1?'':'disabled'} style="box-shadow:0 0 0 3px #ffd24a">QUAY x1</button><button class="rb" data-a="pull" data-n="10" ${tk>=10?'':'disabled'} style="box-shadow:0 0 0 3px #ffd24a">QUAY x10 (chắc chắn có R+)</button></div></div>
 ${res?`<div class="pn"><h3>KẾT QUẢ</h3><div class="row">${res.map(r=>`<div class="cd" style="box-shadow:0 0 0 3px ${GT.tiers[r.t].c}">${portrait(r.id)}<br>${cfind(r.id).n}<br><b style="color:${GT.tiers[r.t].c}">${r.t}</b> <small>${r.isNew?'MỚI!':'trùng → +'+GT.tiers[r.t].dup.stone+' đá'}</small></div>`).join('')}</div></div>`:''}
 <div class="pn"><h3>TỈ LỆ</h3><div class="it"><span><b style="color:${GT.tiers.SSR.c}">SSR ${GT.tiers.SSR.rate}%</b><br><small>${names('SSR')}</small></span></div><div class="it"><span><b style="color:${GT.tiers.R.c}">R ${GT.tiers.R.rate}%</b><br><small>${names('R')}</small></span></div><div class="it"><span><b style="color:${GT.tiers.N.c}">N ${GT.tiers.N.rate}%</b><br><small>${names('N')}</small></span></div><small>Nhân vật trùng đổi thành Đá Nâng Cấp + vàng. Chắc chắn ra SSR sau ${GT.pityHard} lần chưa có.</small></div>
 <div class="row"><button class="rb" data-a="home">&lt; QUAY LẠI</button></div>`)}
let tsel=[];
function team(){tsel=R.party.slice();teamUI()}
function teamUI(){scr('rpgT',`<h2>CHỌN ĐỘI HÌNH (TỐI ĐA 3)</h2><small style="text-align:center">Sở hữu ${R.own.length}/${roster().length} nhân vật — quay Gacha để có thêm. Người chọn đầu tiên do bạn điều khiển, hai người còn lại là đồng đội AI.</small>
 <div class="row">${roster().filter(c=>R.own.includes(c.id)).map(c=>{const i=tsel.indexOf(c.id);return`<div class="cd ${i>=0?'on':''}" data-a="tp" data-id="${c.id}">${portrait(c.id)}<br>${c.n}<br><small>Lv.${(R.mem[c.id]||{lv:1}).lv}${i>=0?' · #'+(i+1):''}</small></div>`}).join('')}</div>
 <div class="row"><button class="rb" data-a="tok" ${tsel.length?'':'disabled'}>XÁC NHẬN</button><button class="rb" data-a="home">HỦY</button></div>`)}
function map(){if(!R.party.length){team();return}
 scr('rpgM',`<h2>BẢN ĐỒ THẾ GIỚI</h2><div class="row">${D.zones.map(z=>{const o=zoneOpen(z),zs=R.zone[z.id]||{},b=D.bosses[z.boss];
  return`<div class="pn z"><h3>${z.n}</h3><div>Cấp đề xuất: ${z.lv[0]}–${z.lv[1]}</div><small>${z.desc}</small><div>Boss: <b>${b.n}</b></div><div>Thưởng: ${z.reward}</div><div>${zs.clear?'<span style="color:#5adf6a">ĐÃ HẠ BOSS</span>':o?'<span style="color:#ffd24a">ĐÃ MỞ</span>':'<span style="color:#ff7a7a">KHÓA</span> — '+zoneWhy(z)}</div>
  <button class="rb" data-a="enter" data-z="${z.id}" ${o?'':'disabled'}>VÀO KHU VỰC</button></div>`}).join('')}</div><div class="row"><button class="rb" data-a="home">&lt; QUAY LẠI</button></div>`)}
let cmem=null;
function charUI(){if(!R.party.length){team();return}if(!cmem||!R.party.includes(cmem))cmem=R.party[0];
 const id=cmem,m=mem(id),s=stats(id),need=D.expNeed(m.lv),c=cfind(id);
 const slotName={w:'Vũ khí',a:'Giáp',x:'Phụ kiện'};
 const eqHTML=['w','a','x'].map(sl=>{const x=m.eq[sl]&&eqById(m.eq[sl]);return`<div class="it"><span>${slotName[sl]}: ${x?iname(D.items[x.id],x.up):'<small>trống</small>'}</span>${x?`<button class="rb" data-a="unq" data-sl="${sl}">THÁO</button>`:''}</div>`}).join('');
 const inv=R.eq.filter(x=>!Object.values(m.eq).includes(x.u)).map(x=>{const it=D.items[x.id],st=istat(x);return`<div class="it"><span>${iname(it,x.up)} <small>[${slotName[it.t]}] ${Object.entries(st).map(([k,v])=>k+' '+(k==='crit'||k==='spd'?'+'+Math.round(v*100)+'%':'+'+Math.round(v))).join(', ')}</small></span><span><button class="rb" data-a="eq" data-u="${x.u}">TRANG BỊ</button><button class="rb" data-a="upg" data-u="${x.u}" ${(R.st.stone>0&&(x.up||0)<5&&R.gold>=it.val)?'':'disabled'}>+1</button><button class="rb" data-a="sell" data-u="${x.u}">BÁN ${Math.round(it.val/2)}</button></span></div>`}).join('')||'<small>Túi trống</small>';
 const mats=Object.entries(R.mat).filter(([k,v])=>v>0).map(([k,v])=>`<div class="it"><span>${iname(D.items[k])} x${v}</span><button class="rb" data-a="sellm" data-id="${k}">BÁN HẾT ${Math.round(D.items[k].val/2*v)}</button></div>`).join('')||'<small>Không có nguyên liệu</small>';
 scr('rpgC',`<h2>NHÂN VẬT & TÚI ĐỒ</h2><div class="row">${R.party.map(i=>`<button class="rb" data-a="cm" data-id="${i}" ${i===id?'style="box-shadow:0 0 0 3px #ffd24a"':''}>${cfind(i).n}</button>`).join('')}</div>
 <div class="row"><div class="pn"><h3>${c.n}</h3><div>Cấp ${m.lv} / ${D.maxLv}${m.lv>=D.maxLv?' (tối đa)':` · EXP ${m.exp}/${need}`}</div><div class="bar"><i style="width:${m.lv>=D.maxLv?100:Math.min(100,m.exp/need*100)}%"></i></div>
 <div class="it"><span>HP</span><b>${s.hp}</b></div><div class="it"><span>ATK</span><b>${s.atk}</b></div><div class="it"><span>DEF (giảm ${Math.round(s.dr*100)}%)</span><b>${s.def}</b></div><div class="it"><span>SPD</span><b>${s.spd}</b></div><div class="it"><span>CRIT</span><b>${Math.round(s.crit*100)}%</b></div><small>MP: không dùng (chiến đấu hiện tại không có MP).</small><h3 style="margin-top:8px">Trang bị</h3>${eqHTML}</div>
 <div class="pn"><h3>Túi đồ</h3><div class="gold">Vàng ${fmt(R.gold)} · Thuốc ${R.st.potion||0} · Đá ${R.st.stone||0}</div>${inv}<h3 style="margin-top:8px">Nguyên liệu</h3>${mats}</div></div><div class="row"><button class="rb" data-a="home">&lt; QUAY LẠI</button></div>`)}
/* ---------- nhiệm vụ ---------- */
const qd=q=>R.q[q.id]||(R.q[q.id]={p:0,done:0,claim:0});
function qAdd(t,filter,n){for(const q of D.quests){const s=qd(q);if(s.done)continue;if(q.t===t&&(!filter||(q.boss===filter||q.item===filter))){s.p=Math.min(q.n_,s.p+n);if(s.p>=q.n_)s.done=1}}}
const qItem=(id,n)=>qAdd('item',id,n);
function questUI(){scr('rpgQ',`<h2>NHIỆM VỤ</h2><div class="pn">${D.quests.map(q=>{const s=qd(q);return`<div class="it"><span><b>${q.n}</b> — ${q.d}<br><small>Tiến độ ${s.p}/${q.n_} · Thưởng ${q.rw.gold} vàng${q.rw.items.map(([i,n])=>', '+D.items[i].n+' x'+n).join('')}</small></span>${s.claim?'<small>ĐÃ NHẬN</small>':`<button class="rb" data-a="qc" data-q="${q.id}" ${s.done?'':'disabled'}>NHẬN</button>`}</div>`}).join('')}</div><div class="row"><button class="rb" data-a="home">&lt; QUAY LẠI</button></div>`)}
/* ---------- chiến đấu theo đợt (dùng engine hiện có) ---------- */
function lvOf(z,w){const t=D.zones.indexOf(z),[a,b]=z.lv,n=z.waves.length;return Math.round(a+(b-a)*(w/(n))*.8)}
function enter(zid){const z=D.zones.find(x=>x.id===zid);if(!R.party.length||!zoneOpen(z))return;
 run={z,w:0,hp:{},gain:{exp:0,gold:0,items:{},kills:0,lv:[]},lastBoss:false};R.party.forEach(id=>run.hp[id]=1);wave()}
function wave(){const z=run.z,boss=run.w>=z.waves.length,lvE=boss?z.lv[1]:lvOf(z,run.w);
 const ids=boss?[z.boss]:z.waves[run.w],ens=ids.map(i=>rpgMon(i,lvE));
 const P=R.party.map(rpgChar),ctrl=P[0],ally=P[1],third=P[2];
 const stg=Math.max(0,MV.stages().findIndex(s=>s.n===z.stage));let tm,p;
 if(ally&&ens.length>1){tm='2v2';p=[ctrl,ally,ens[0],ens[1]]}else if(ally){tm='2v1';p=[ctrl,ally,ens[0]]}else if(ens.length>1){tm='1v2';p=[ctrl,ens[0],ens[1]]}else{tm='1v1';p=[ctrl,ens[0]]}
 sel={mode:'ai',tm,step:p.length,p,stage:stg};startM();
 G.mode='rpg';G.tm=999999;G.rpg=run;run.cur=ens;run.waveBoss=boss;
 G.f.forEach(f=>{if(f.tm===0&&!f.sum){const id=R.party.find(i=>i===f.c.id);if(id)run.hp[id]=Math.max(.3,run.hp[id]);f.hp=f.dh=Math.max(1,Math.round(f.c.hp*(run.hp[f.c.id]||1)))}});
 run.pending3=third||null;
 G.f.forEach(f=>{if(f.c.boss){f.ph=1}});
 const e=$e('b3');if(e)e.style.display=G.p[0].mv.s3?'flex':'none';
 toast(boss?'BOSS: '+ens[0].n:`Đợt ${run.w+1}/${z.waves.length+1}`)}
function addExp(id,exp){const m=mem(id),up=[];m.exp+=exp;while(m.lv<D.maxLv&&m.exp>=D.expNeed(m.lv)){m.exp-=D.expNeed(m.lv);m.lv++;up.push(m.lv)}if(m.lv>=D.maxLv)m.exp=0;return up}
function drop(d,out){const g=rnd(d.gold[0],d.gold[1]);addG(g);out.gold+=g;for(const[i,ch]of d.drops)if(Math.random()<ch){give(i,1);out.items[i]=(out.items[i]||0)+1}}
function rpgKo(w){if(!run){G=null;show('rpg0');return}
 const frac={};G.f.forEach(f=>{if(f.tm===0&&(f.c.id)){const k=f.c.id;if(R.party.includes(k))frac[k]=Math.max(0,f.hp/f.c.hp)}});
 if(w!==0){run.defeat=1;run.hpNow=frac;defeat();return}
 const out={exp:0,gold:0,items:{},lv:{}};
 for(const c of run.cur){const d=c.boss?D.bosses[c.eid]:D.enemies[c.eid];out.exp+=Math.round(d.exp*(1+.08*c.lvE));drop(d,out);R.kills++;qAdd('kill',null,1);if(c.boss){qAdd('boss',c.eid,1);const zs=R.zone[run.z.id]||(R.zone[run.z.id]={open:1,clear:0});if(!zs.clear){zs.clear=1;for(const[i,n]of d.first){give(i,n);out.items[i]=(out.items[i]||0)+n}const nx=D.zones.find(x=>x.need===run.z.id);if(nx)R.zone[nx.id]=R.zone[nx.id]||{open:1,clear:0}}}}
 R.party.forEach(id=>{const up=addExp(id,out.exp);if(up.length)out.lv[id]=up});
 for(const k in frac)run.hp[k]=frac[k];
 for(const k in out.items)run.gain.items[k]=(run.gain.items[k]||0)+out.items[k];run.gain.exp+=out.exp;run.gain.gold+=out.gold;
 const last=run.waveBoss;run.w++;save();G=null;
 const lines=`<div class="pn"><h3>${last?'HẠ BOSS!':'DỌN XONG ĐỢT '+run.w}</h3><div>+${out.exp} EXP (mỗi nhân vật) · <span class="gold">+${out.gold} vàng</span></div>${Object.keys(out.items).length?'<div>Nhận: '+Object.entries(out.items).map(([i,n])=>iname(D.items[i])+' x'+n).join(', ')+'</div>':''}${Object.entries(out.lv).map(([id,l])=>`<div style="color:#5adf6a">${cfind(id).n} lên cấp ${l[l.length-1]}!</div>`).join('')}</div>`;
 if(last){run=null;scr('rpgB',lines+`<div class="pn"><b>HOÀN THÀNH KHU VỰC!</b> Tiến trình đã được lưu.</div><div class="row"><button class="rb" data-a="map">BẢN ĐỒ</button><button class="rb" data-a="home">MÀN HÌNH RPG</button></div>`);return}
 scr('rpgB',lines+hpBox()+`<div class="row"><button class="rb" data-a="pot" ${(R.st.potion>0)?'':'disabled'}>DÙNG THUỐC (+40% HP) x${R.st.potion||0}</button><button class="rb" data-a="next">${run.w>=run.z.waves.length?'VÀO PHÒNG BOSS':'ĐỢT TIẾP THEO'}</button><button class="rb" data-a="leave">RỜI KHU VỰC</button></div><small style="text-align:center">Điểm hồi phục: đội được hồi 20% HP khi sang đợt mới.</small>`)}
const hpBox=()=>`<div class="pn">${R.party.map(id=>`<div class="it"><span>${cfind(id).n} Lv.${mem(id).lv}</span><span style="width:50%"><div class="bar hp"><i style="width:${Math.round((run.hp[id]||0)*100)}%"></i></div></span></div>`).join('')}</div>`;
function defeat(){const hp=run.hpNow||{};scr('rpgB',`<div class="pn"><h3 style="color:#ff7a7a">THẤT BẠI</h3><div>Đội đã gục ở đợt ${run.w+1}. EXP/vàng của các đợt đã dọn vẫn được giữ.</div></div><div class="row"><button class="rb" data-a="retry">THỬ LẠI ĐỢT NÀY</button><button class="rb" data-a="leave">RỜI KHU VỰC</button></div>`)}
function rpgTick(){if(!G||G.mode!=='rpg'||G.ph!=='fight')return;if(run&&run.pending3){const th=run.pending3;run.pending3=null;const S=mkF(th,G.f[0].x-70,1,4,true);S.sum=1;S.own=G.f[0];S.life=1e9;S.hp=S.dh=Math.max(1,Math.round(th.hp*(run.hp[th.id]||1)));G.f.push(S);txt(S.x,S.y-90,th.n,th.col);fxp(S.x,S.y-40,16,th.col,3,22,2,-.05)}for(const f of G.f){if(!f.c.boss||f.hp<=0)continue;const r=f.hp/f.c.hp;
  if(f.ph===1&&r<.66){f.ph=2;f.haste=Math.max(f.haste||0,1e9);txt(f.x,f.y-150,'PHASE 2','#ff9a3a');G.sh=Math.max(G.sh,10);fxp(f.x,f.y-50,30,'#ff9a3a',5,30,3,-.04)}
  if(f.ph===2&&r<.33){f.ph=3;f.lnk=1e9;txt(f.x,f.y-150,'PHASE 3 · CUỒNG NỘ','#ff4a4a');G.sh=Math.max(G.sh,12);fxp(f.x,f.y-50,40,'#ff4a4a',6,34,3,-.04)}}}
function rpgTele(f){if(G.mode!=='rpg'||f.tm!==1||f.st!=='atk'||!f.mv||!f.mv.bx||f.mv.su<12||f.mf>=f.mv.su)return;const r=bx(f,f.mv.bx),k=f.mf/f.mv.su;
 g.save();g.globalAlpha=.18+.22*k+.06*Math.sin(G.t*.8);g.fillStyle='#ff2a2a';g.fillRect(r[0],GY-r[3]*.15-4,r[2],12);g.globalAlpha=.5;g.strokeStyle='#ff6a6a';g.lineWidth=2;g.strokeRect(r[0],r[1],r[2],r[3]);g.restore()}
window.rpgKo=rpgKo;window.rpgTick=rpgTick;window.rpgTele=rpgTele;
/* ---------- điều khiển UI ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!b.closest('#rpg0,#rpgT,#rpgM,#rpgC,#rpgQ,#rpgB,#rpgS,#rpgG'))return;const a=b.dataset.a;if(b.disabled)return;sfx(520,.05,'square',.05);
 if(a==='home')home();else if(a==='hub'){save();show('title')}else if(a==='map')map();else if(a==='team')team();else if(a==='char')charUI();else if(a==='quest')questUI();
 else if(a==='tp'){const i=tsel.indexOf(b.dataset.id);if(i>=0)tsel.splice(i,1);else if(tsel.length<3)tsel.push(b.dataset.id);teamUI()}
 else if(a==='tok'){R.party=tsel.slice();R.party.forEach(mem);save();home()}
 else if(a==='enter')enter(b.dataset.z);
 else if(a==='sp'){const id=b.dataset.id;R.own=[id];R.party=[id];mem(id);R.st.ticket=(R.st.ticket||0)+3;save();home()}
 else if(a==='gacha')gachaUI();
 else if(a==='buy'){const n=+b.dataset.n,P=GT.ticketPrice,cost=n===1?P:Math.round(P*n*(1-GT.tenOff));if(R.gold>=cost){R.gold-=cost;R.st.ticket=(R.st.ticket||0)+n;save()}gachaUI()}
 else if(a==='pull'){const r=pull(+b.dataset.n);gachaUI(r)}
 else if(a==='cm'){cmem=b.dataset.id;charUI()}
 else if(a==='eq'){const x=eqById(+b.dataset.u),sl=D.items[x.id].t;mem(cmem).eq[sl]=x.u;save();charUI()}
 else if(a==='unq'){mem(cmem).eq[b.dataset.sl]=null;save();charUI()}
 else if(a==='upg'){const x=eqById(+b.dataset.u),it=D.items[x.id];if(R.st.stone>0&&(x.up||0)<5&&R.gold>=it.val){R.st.stone--;R.gold-=it.val;x.up=(x.up||0)+1;save()}charUI()}
 else if(a==='sell'){const u=+b.dataset.u,x=eqById(u);if(x){R.eq=R.eq.filter(y=>y.u!==u);addG(Math.round(D.items[x.id].val/2));save()}charUI()}
 else if(a==='sellm'){const i=b.dataset.id;addG(Math.round(D.items[i].val/2*(R.mat[i]||0)));R.mat[i]=0;save();charUI()}
 else if(a==='qc'){const q=D.quests.find(x=>x.id===b.dataset.q),s=qd(q);if(s.done&&!s.claim){s.claim=1;addG(q.rw.gold);q.rw.items.forEach(([i,n])=>give(i,n));save()}questUI()}
 else if(a==='pot'&&run&&R.st.potion>0){R.st.potion--;for(const id of R.party)run.hp[id]=Math.min(1,(run.hp[id]||0)+.4);save();scr('rpgB',hpBox()+`<div class="row"><button class="rb" data-a="pot" ${R.st.potion>0?'':'disabled'}>DÙNG THUỐC x${R.st.potion}</button><button class="rb" data-a="next">TIẾP TỤC</button><button class="rb" data-a="leave">RỜI KHU VỰC</button></div>`)}
 else if(a==='next'&&run){for(const id of R.party)run.hp[id]=Math.min(1,Math.max(.3,(run.hp[id]||0)+.2));wave()}
 else if(a==='retry'&&run){for(const id of R.party)run.hp[id]=Math.max(.5,run.hp[id]||0);wave()}
 else if(a==='leave'){run=null;save();map()}});
/* ---------- vào từ Hub ---------- */
window.rpgOpen=function(){R=RPG_SAVE.load();run=null;home()};
const SCRF={rpg0:()=>home(),rpgT:()=>teamUI(),rpgM:()=>map(),rpgC:()=>charUI(),rpgQ:()=>questUI(),rpgG:()=>gachaUI(),rpgS:()=>startUI()};
window.rpgReload=function(){R=RPG_SAVE.load();const e=document.querySelector('.scr.on');if(e&&SCRF[e.id])SCRF[e.id]()};
})();
