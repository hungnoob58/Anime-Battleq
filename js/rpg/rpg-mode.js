'use strict';
/* ===== RPG MODE — tiến trình + giao diện + nối bản đồ top-down với trận bàn cờ =====
 Luồng: Hub → RPG (chọn nhân vật đầu / màn hình) → bản đồ top-down (rpg-world) → chạm quái/Boss → trận bàn cờ (rpg-battle)
 → phần thưởng → quay lại bản đồ. Không dùng engine đối kháng. */
(function(){
const D=RPG_DATA,GT=D.gacha;const R=RPG_SAVE.load(),loadR=()=>{const n=RPG_SAVE.load();for(const k of Object.keys(R))delete R[k];Object.assign(R,n);return R};
if(typeof RPG_GACHA==='undefined'){const u='js/rpg/rpg-gacha.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
const GG=()=>typeof RPG_GACHA!=='undefined'?RPG_GACHA:null;
if(typeof RPG_HEROES==='undefined'){const u='js/rpg/rpg-heroes.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
if(typeof RPG_MONSTERS==='undefined'){const u='js/rpg/rpg-monsters.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
if(typeof RPG_STORY==='undefined'){const u='js/rpg/rpg-story.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
const $e=id=>document.getElementById(id),rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const roster=()=>MV.chars().filter(c=>!String(c.id).startsWith('rpg_')).concat(typeof RPG_HEROES!=='undefined'?RPG_HEROES.chars():[]);
const cfind=id=>roster().find(c=>c.id===id);
const mem=id=>{const m=R.mem[id]||(R.mem[id]={lv:1,exp:0,eq:{w:null,a:null,b:null,x:null}});if(m.hpF==null){m.hpF=1;m.mpF=1}if(m.eq.b===undefined){m.eq.b=null;const xi=m.eq.x&&eqById(m.eq.x);if(xi&&D.items[xi.id].t==='b'){m.eq.b=m.eq.x;m.eq.x=null}}return m};
const save=()=>{if(typeof RPGW!=='undefined'&&RPGW.packFog)RPGW.packFog(R);RPG_SAVE.save(R)};
const addG=n=>{R.gold=Math.min(D.goldCap,R.gold+n)},fmt=n=>Number(n).toLocaleString('vi-VN'),tierOf=id=>Object.keys(GT.tiers).find(k=>GT.tiers[k].pool.includes(id));
const zone=id=>D.zones.find(z=>z.id===id);
/* ---------- vật phẩm ---------- */
function give(id,n){n=n||1;const it=D.items[id];if(!it)return;
 if(it.t==='w'||it.t==='a'||it.t==='b'||it.t==='x'){for(let i=0;i<n;i++)R.eq.push({u:R.uid++,id,up:0})}else if(it.t==='mat'){R.mat[id]=(R.mat[id]||0)+n;qAdd('item',id,n)}else R.st[id]=(R.st[id]||0)+n}
const eqById=u=>R.eq.find(x=>x.u===u);
const istat=x=>{const b=D.items[x.id].s||{},k=1+.15*(x.up||0),o={};for(const s in b)o[s]=b[s]*k;return o};
function stats(id,ov){const c=cfind(id),m=mem(id),S=D.stat;const pm=(c.pw||({SR:1.25,SSR:1.45,UR:1.75})[tierOf(id)]||1)*(1+.12*((m.star||1)-1));let atk=(100+S.atkPerLv*(m.lv-1))*pm,def=S.defPerLv*(m.lv-1),hp=0,spd=0,crit=S.critBase;
 for(const sl of['w','a','b','x']){const eqm=ov||m.eq,x=eqm[sl]&&eqById(eqm[sl]);if(!x)continue;const s=istat(x);atk+=s.atk||0;def+=s.def||0;hp+=s.hp||0;spd+=s.spd||0;crit+=s.crit||0}
 crit=Math.min(S.critCap,crit);const hb=c.hp*pm*(1+S.hpPerLv*(m.lv-1))+hp,dr=Math.min(S.drCap,def/(def+S.defK));
 return{lv:m.lv,atk:Math.round(atk),def:Math.round(def),dr,hp:Math.round(hb/(1-dr)),spd:+Math.min(c.spd*S.spdCap,c.spd*(1+spd)).toFixed(2),crit}}
/* ---------- đơn vị chiến đấu từ nhân vật ---------- */
const mvName=(c,k,d)=>{const m=c.mv&&c.mv[k];return m&&m.nm?m.nm:d};
function kitFor(id){const c=cfind(id),CL=D.classes[D.charClass[id]||'fighter'];
 if(typeof RPGKits!=='undefined'&&c.mv)return RPGKits.make(c,CL);
 return CL.k.map(a=>({...a,vis:{col:c.col,icon:(c.ic&&c.ic[a.k])||''},name:a.k==='atk'?'Đánh thường':(c.sk&&c.sk[a.k])?c.sk[a.k]:a.t==='guard'?'Phòng thủ':a.t==='heal'?(a.all?'Hồi phục toàn đội':'Hồi phục'):a.t==='buff'?'Cường hóa đội':mvName(c,a.k,a.k.toUpperCase())}))}
function allyUnit(id){const c=cfind(id),s=stats(id),m=mem(id),cls=D.charClass[id]||'fighter',CL=D.classes[cls],hpMax=Math.round(s.hp*.5*CL.hp),mpMax=CL.mp+2*(m.lv-1),kit=kitFor(id);
 return{id,name:c.n,lv:m.lv,cls,col:c.col,hpMax,hp:Math.max(1,Math.round(hpMax*(m.hpF||1))),mpMax,mp:Math.round(mpMax*(m.mpF==null?1:m.mpF)),atk:Math.round(s.atk*.5*CL.a),def:Math.round(s.def*.8),spd:s.spd,mov:CL.mov,rng:kit[0].rng,kit,crit:s.crit}}
const enemyDef=(id,lv)=>{const d=D.enemies[id]||D.bosses[id];return{...d,eid:id,name:d.n,lv}};
/* ---------- nhiệm vụ ---------- */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function ensureDaily(){if(R.daily.date!==today()){R.daily={date:today(),q:{}};for(const q of D.quests)if(q.daily)delete R.q[q.id]}}
const qd=q=>R.q[q.id]||(R.q[q.id]={a:0,p:0,done:0,claim:0});
function qAdd(t,key,n){for(const q of D.quests){const s=R.q[q.id];if(!s||!s.a||s.done)continue;
  const ok=(q.t==='kill'&&t==='kill'&&(q.e==='*'||q.e===key))||(q.t==='item'&&t==='item'&&q.item===key)||(q.t==='boss'&&t==='boss'&&q.boss===key);
  if(ok){s.p=Math.min(q.n_,s.p+n);if(s.p>=q.n_)s.done=1}}}
const zoneQuests=zid=>D.quests.filter(q=>q.z===zid||q.z==='*');
const maxLv=()=>Math.max(1,...R.party.map(id=>mem(id).lv));
/* Không còn giới hạn cấp độ: vùng chỉ khóa bởi Kết Giới cốt truyện (hạ boss vùng trước). Cấp đề xuất chỉ để tham khảo. */
const zoneOpen=z=>!z.need||!!(R.zone[z.need]&&R.zone[z.need].clear);
const zoneWhy=z=>z.need?`Cần hạ boss ${D.bosses[zone(z.need).boss].n} để phá Kết Giới`:'Vùng mở tự do';
function addExp(id,exp){const m=mem(id),up=[];m.exp+=exp;while(m.lv<D.maxLv&&m.exp>=D.expNeed(m.lv)){m.exp-=D.expNeed(m.lv);m.lv++;up.push(m.lv)}if(m.lv>=D.maxLv)m.exp=0;return up}
function drop(d,out){const g=rnd(d.gold[0],d.gold[1]);addG(g);out.gold+=g;for(const[i,ch]of d.drops)if(Math.random()<ch){give(i,1);out.items[i]=(out.items[i]||0)+1}}
/* ---------- giao diện: CSS + khung màn hình ---------- */
const css=document.createElement('style');css.textContent=`
.rw{display:flex;flex-direction:column;gap:10px;width:min(1100px,94vw);max-height:92vh;overflow:auto;text-align:left;color:#cfc4ff}
.rw h2,.rw h3{margin:0;text-align:center;color:#ffd24a;letter-spacing:1px;font-family:'Segoe UI',Roboto,Arial,sans-serif;font-weight:800;text-shadow:2px 2px 0 #02010c}.rw h2{font-size:22px}.rw h3{font-size:15px}
.rw .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:stretch}
.rw .pn{background:#0d0a33ee;box-shadow:0 0 0 3px #4535b0,5px 5px 0 3px #02010c;padding:12px;flex:1;min-width:230px}
.rw .cd{background:#0d0a33;box-shadow:0 0 0 3px #4535b0;padding:8px;cursor:pointer;text-align:center;width:118px;font-size:11px}
.rw .cd.on{box-shadow:0 0 0 3px #ffd24a}.rw .cd img{width:64px;height:80px;object-fit:cover;image-rendering:pixelated;background:#1a1450}
.rb{font-family:'Segoe UI',Roboto,Arial,sans-serif;font-size:12px;font-weight:700;color:#cfc4ff;background:#0d0a33;border:0;box-shadow:0 0 0 3px #4535b0;padding:9px 12px;cursor:pointer;margin:3px}
.rb:hover{box-shadow:0 0 0 3px #ffd24a}.rb[disabled]{opacity:.4;cursor:default}
.rw .bar{height:10px;background:#1a1450;box-shadow:0 0 0 2px #4535b0}.rw .bar i{display:block;height:100%;background:#4aa8ff}.rw .bar.hp i{background:#5adf6a}
.rw .it{display:flex;justify-content:space-between;gap:6px;align-items:center;padding:4px 0;border-bottom:1px solid #2a2370;font-size:11px}
.rw small{opacity:.75}.rw .gold{color:#ffd24a}.rw .z{min-width:240px;max-width:260px}
#rpgW.on,#rpgBT.on{display:block!important;padding:0;background:#0a0720}
#rpgCv,#rpgBC{position:absolute;left:0;top:0;width:100%;height:100%;display:block;image-rendering:pixelated}
#rpgBC{height:calc(100% - 170px)}
#rpgHud{position:absolute;left:8px;top:8px;background:#0d0a33dd;box-shadow:0 0 0 2px #4535b0;padding:6px 8px;color:#cfc4ff;font:12px 'Segoe UI',Arial,sans-serif;min-width:170px;max-width:230px}
#rpgHud .b{height:7px;background:#1a1450;margin:2px 0 4px}#rpgHud .b i{display:block;height:100%}
#rpgZone{position:absolute;left:50%;top:8px;transform:translateX(-50%);background:#0d0a33dd;box-shadow:0 0 0 2px #ffd24a;color:#ffd24a;font:700 14px 'Segoe UI',Arial,sans-serif;padding:6px 14px;transition:opacity 1.2s;pointer-events:none}
#rpgTop{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;align-items:flex-end}
#rpgMM{box-shadow:0 0 0 2px #4535b0;background:#000;image-rendering:pixelated;max-width:170px}
#rpgQT{background:#0d0a33dd;box-shadow:0 0 0 2px #4535b0;color:#cfc4ff;font:11px 'Segoe UI',Arial,sans-serif;padding:6px 8px;max-width:210px}
#rpgPad{position:absolute;left:12px;bottom:12px;display:grid;grid-template:repeat(3,48px)/repeat(3,48px);gap:3px;opacity:.8}
#rpgPad button{background:#0d0a33cc;border:0;box-shadow:0 0 0 2px #4535b0;color:#fff;font-size:18px;touch-action:none;user-select:none}
#rpgAB{position:absolute;right:14px;bottom:14px;display:flex;gap:8px}#rpgAB button{width:62px;height:62px;border-radius:50%;border:0;background:#2a5ad8;color:#fff;font:800 15px sans-serif;box-shadow:0 0 0 3px #9ab8ff}#rpgAB #rpgMenuBtn{background:#4535b0;width:54px;height:54px;align-self:flex-end;font-size:11px}
#rpgDlg,#rpgMenu{position:absolute;left:50%;transform:translateX(-50%);background:#0d0a33f2;box-shadow:0 0 0 3px #ffd24a,5px 5px 0 3px #02010c;color:#e8e0ff;font:14px 'Segoe UI',Arial,sans-serif;padding:12px 16px;display:none}
#rpgDlg{bottom:16px;width:min(680px,94vw)}#rpgDlg b{color:#ffd24a}#rpgDlg .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#rpgMenu{top:50%;transform:translate(-50%,-50%);width:min(320px,90vw);text-align:center}#rpgMenu .rb{display:block;width:100%;margin:6px 0}
#rpgTurn{position:absolute;left:0;top:22px;right:0;padding:4px 8px;color:#cfc4ff;font:12px 'Segoe UI',Arial,sans-serif;display:flex;gap:5px;flex-wrap:wrap;align-items:center;pointer-events:none}
#rpgTurn .tk{background:#0d0a33dd;box-shadow:0 0 0 2px #4535b0;padding:2px 6px}#rpgTurn .tk.a{box-shadow:0 0 0 2px #3a8ae8}#rpgTurn .tk.e{box-shadow:0 0 0 2px #e85a5a}#rpgTurn .tk.cur{background:#ffd24a;color:#150a2a;font-weight:700}
#rpgAct{position:absolute;left:0;right:0;bottom:0;height:170px;background:#0d0a33f2;box-shadow:0 -3px 0 #4535b0;padding:6px 10px;color:#cfc4ff;font:12px 'Segoe UI',Arial,sans-serif;overflow:auto}#rpgAct .msg{color:#ffd24a;min-height:16px}#rpgAct .inf{margin:2px 0}.bcs{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}.bc{background:#0d0a33;box-shadow:0 0 0 2px #4535b0;padding:4px 6px;min-width:96px;font-size:11px;box-sizing:border-box}.bc.cur{box-shadow:0 0 0 2px #fff}.bc.full{box-shadow:0 0 0 2px #ffd24a,0 0 10px #ffd24a;animation:bcg .8s infinite alternate}.bc.ko{opacity:.35}.bb{height:5px;background:#1a1450;margin-top:2px}.bb i{display:block;height:100%}@keyframes bcg{to{box-shadow:0 0 0 2px #fff6a8,0 0 16px #ffd24a}}
`;
document.head.appendChild(css);
function mkScreens(){if($e('rpgW'))return;
 const w=document.createElement('div');w.className='scr';w.id='rpgW';w.innerHTML='<canvas id="rpgCv"></canvas><div id="rpgHud"></div><div id="rpgZone"></div><div id="rpgTop"><canvas id="rpgMM"></canvas><div id="rpgQT"></div></div><div id="rpgPad"><span></span><button data-d="ArrowUp">▲</button><span></span><button data-d="ArrowLeft">◄</button><span></span><button data-d="ArrowRight">►</button><span></span><button data-d="ArrowDown">▼</button><span></span></div><div id="rpgAB"><button id="rpgMenuBtn">MENU</button><button id="rpgAct1">A</button></div><div id="rpgDlg"></div><div id="rpgMenu"></div>';
 document.body.appendChild(w);RPGW.cv=$e('rpgCv');
 const b=document.createElement('div');b.className='scr';b.id='rpgBT';b.innerHTML='<canvas id="rpgBC"></canvas><div id="rpgTurn"></div><div id="rpgAct"></div>';document.body.appendChild(b);
 w.querySelectorAll('#rpgPad [data-d]').forEach(x=>{const on=e=>{e.preventDefault();RPGW.setPad(x.dataset.d)},off=e=>{e.preventDefault();RPGW.setPad(null)};x.addEventListener('pointerdown',on);x.addEventListener('pointerup',off);x.addEventListener('pointerleave',off);x.addEventListener('pointercancel',off)});
 $e('rpgAct1').addEventListener('pointerdown',e=>{e.preventDefault();RPGW.interact()});$e('rpgMenuBtn').addEventListener('pointerdown',e=>{e.preventDefault();if(!RPGW.pause){RPGW.pause=true;RPGW.keys={};H.menu()}})}
const rar=n=>D.rarity[n||0],iname=(it,up)=>`<span style="color:${rar(it.r).c}">${it.n}${up?' +'+up:''}</span>`;
const portrait=id=>{if(typeof RPG_HEROES!=='undefined'&&RPG_HEROES.has(id))return`<img class="pxh" src="${RPG_HEROES.portrait(id)}" alt="">`;const s=SP[id];return s&&s.p&&s.p.src?`<img src="${s.p.src}" alt="">`:`<img alt="">`};
function scr(id,inner){let e=$e(id);if(!e){e=document.createElement('div');e.className='scr';e.id=id;document.body.appendChild(e)}e.innerHTML='<div class="rw">'+inner+'</div>';show(id)}
const bk=()=>{if(R.fromWorld){R.fromWorld=false;backToWorld()}else home()};
/* ---------- hội thoại ---------- */
function dlg(name,text,ch){const d=$e('rpgDlg');d.style.display='block';d.innerHTML=`<b>${name}</b><div style="margin-top:4px">${text}</div><div class="ch"></div>`;const c=d.querySelector('.ch');
 for(const x of ch){const b=document.createElement('button');b.className='rb';b.textContent=x.t;if(x.off)b.disabled=true;b.onclick=()=>{if(x.keep)x.f&&x.f();else{closeDlg();x.f&&x.f()}};c.appendChild(b)}}
function closeDlg(){const d=$e('rpgDlg');d.style.display='none';d.innerHTML=''}
function endTalk(){closeDlg();RPGW.resume()}
/* ---------- HUD ---------- */
function hud(){const e=$e('rpgHud');if(!e||!R.party.length)return;
 e.innerHTML=R.party.map((id,i)=>{const c=cfind(id),m=mem(id),s=stats(id),CL=D.classes[D.charClass[id]||'fighter'];return`<div><b>${c.n}</b> Lv.${m.lv}${i?'':' ★'}</div><div class="b"><i style="width:${Math.round(m.hpF*100)}%;background:#5adf6a"></i></div><div class="b"><i style="width:${Math.round((m.mpF==null?1:m.mpF)*100)}%;background:#4aa8ff"></i></div>`}).join('')+`<div class="gold">Vàng ${fmt(R.gold)} · Thuốc ${R.st.potion||0}</div>`;
 const q=D.quests.filter(q=>R.q[q.id]&&R.q[q.id].a&&!R.q[q.id].claim);$e('rpgQT').innerHTML=q.length?'<b style="color:#ffd24a">Nhiệm vụ</b><br>'+q.map(x=>{const s=R.q[x.id];return`${s.done?'✔ ':'• '}${x.n} ${s.p}/${x.n_}`}).join('<br>'):'<small>Chưa nhận nhiệm vụ. Nói chuyện với NPC.</small>'}
setInterval(()=>{const w=$e('rpgW');if(w&&w.classList.contains('on'))hud()},700);
/* ---------- phần thưởng / kết quả trận ---------- */
const dpsHTML=al=>{const mx=Math.max(1,...al.map(a=>a.dmg||0));return'<div class="pn"><h3>SÁT THƯƠNG GÂY RA</h3>'+al.slice().sort((a,b)=>(b.dmg||0)-(a.dmg||0)).map(a=>`<div class="it"><span style="min-width:110px">${cfind(a.id).n}</span><div class="bar" style="flex:1"><i style="width:${Math.round((a.dmg||0)/mx*100)}%;background:${TIER_C[tierI(a.id)]}"></i></div><b>${fmt(a.dmg||0)}</b>${a.heal?` <small style="color:#5adf6a">+${fmt(a.heal)} hồi</small>`:''}</div>`).join('')+'</div>'};
function afterFight(r,ctx){const z=ctx.z;
 for(const a of r.allies){const m=mem(a.id),u=a;const hpMax=allyUnit(a.id).hpMax;m.hpF=Math.max(0,Math.min(1,a.hp/hpMax));m.mpF=Math.max(0,Math.min(1,a.mp/allyUnit(a.id).mpMax))}
 if(r.fled){RPGW.remove&&0;if(ctx.mob)ctx.mob.imm=4;save();backToWorld();toast('Đã chạy thoát!');return}
 if(!r.win){for(const id of R.party){const m=mem(id);m.hpF=.5;m.mpF=.5}const lost=Math.floor(R.gold*.1);R.gold-=lost;R.pos=null;save();
  scr('rpgB',`<div class="pn"><h3 style="color:#ff7a7a">THẤT BẠI</h3><div>Đội đã gục. Bạn được đưa về điểm xuất phát với 50% HP/MP${lost?`, mất ${fmt(lost)} vàng`:''}.</div></div>${dpsHTML(r.allies)}<div class="row"><button class="rb" data-a="respawn" data-z="${z.id}">VỀ ĐIỂM XUẤT PHÁT</button></div>`);return}
 const out={exp:0,gold:0,items:{},lv:{}};let boss=false;
 for(const dd of r.dead){(R.seen=R.seen||{})[dd.eid]=1;const d=D.enemies[dd.eid]||D.bosses[dd.eid];out.exp+=Math.round(d.exp*(1+.08*dd.lv));drop(d,out);R.kills++;qAdd('kill',dd.eid,1);
  if(dd.boss){boss=true;qAdd('boss',dd.eid,1);const zs=R.zone[z.id]||(R.zone[z.id]={open:1,clear:0});if(!zs.clear){zs.clear=1;if(typeof RPG_STORY!=='undefined')RPG_STORY.queue('out_'+z.id);for(const[i,n]of d.first){give(i,n);out.items[i]=(out.items[i]||0)+n}const nx=D.zones.find(q=>q.need===z.id);if(nx)R.zone[nx.id]=R.zone[nx.id]||{open:1,clear:0}}}}
 R.party.forEach(id=>{const up=addExp(id,out.exp);if(up.length)out.lv[id]=up});
 if(ctx.mob)RPGW.remove(ctx.mob);if(boss){const b=RPGW.m.objs.find(o=>o.t==='boss'&&(!o.zone||o.zone===z.id));b&&RPGW.remove(b)}
 save();
 scr('rpgB',`<div class="pn"><h3>${boss?'HẠ BOSS!':'CHIẾN THẮNG!'}</h3><div>+${out.exp} EXP (mỗi nhân vật) · <span class="gold">+${fmt(out.gold)} vàng</span></div>${Object.keys(out.items).length?'<div>Nhận: '+Object.entries(out.items).map(([i,n])=>iname(D.items[i])+' x'+n).join(', ')+'</div>':''}${Object.entries(out.lv).map(([id,l])=>`<div style="color:#5adf6a">${cfind(id).n} lên cấp ${l[l.length-1]}!</div>`).join('')}</div>${boss?'<div class="pn"><b>Cổng sang vùng tiếp theo đã mở khóa!</b></div>':''}${dpsHTML(r.allies)}<div class="row"><button class="rb" data-a="resume">TIẾP TỤC KHÁM PHÁ</button></div>`)}
function toast2(t){const e=$e('rpgZone');if(!e)return;e.textContent=t;e.style.opacity=1;setTimeout(()=>{e.style.opacity=0},2200)}
const toast=t=>toast2(t);
function startFight(group,lv,ctx){closeDlg();const z=ctx.z,boss=!!ctx.boss;mkScreens();
 let en=group.map(id=>enemyDef(id,lv));if(boss){const b=en[0];en=[b,...(b.minion?[enemyDef(b.minion,Math.max(1,lv-4)),enemyDef(b.minion,Math.max(1,lv-4))].map(e=>({...e,isMinion:1})):[])]}
 const ex=Math.max(0,R.party.length-3);if(ex){if(boss)en[0]={...en[0],hp:Math.round(en[0].hp*(1+.25*ex)),atk:Math.round(en[0].atk*(1+.08*ex))};else for(let i=0;i<ex&&en.length<6;i++)en.push({...en[i%en.length]})}
 RPGB.start({canSkip:!boss&&group.every(id=>R.seen&&R.seen[id]),allies:R.party.map(allyUnit),formation:R.form,onForm:f=>{R.form=f;save()},enemies:en,theme:z.theme,name:`${z.n} — ${boss?'BOSS '+en[0].name:'Gặp quái'}`,noflee:boss,onEnd:r=>afterFight(r,ctx)})}
/* ---------- móc nối bản đồ ---------- */
const H={
 enter(z){hud();toast2(`${z.n} · Cấp đề xuất ${z.lv[0]}–${z.lv[1]}${maxLv()<z.lv[0]-2?' ⚠ NGUY HIỂM':''}`);RPGW.leader=R.party[0];R.pos={zone:z.id,x:RPGW.p.x,y:RPGW.p.y,cw:1};save();if(typeof RPG_STORY!=='undefined')RPG_STORY.zoneEnter(z.id)},
 step(p){if(!H.n)H.n=0;if(++H.n%8===0){R.pos={zone:RPGW.z.id,x:p.x,y:p.y,cw:1};save()}},
 mark(o){if(o.id!=='elder')return null;const zid=RPGW.z.id,qs=zoneQuests(zid);if(qs.some(q=>{const s=R.q[q.id];return s&&s.a&&s.done&&!s.claim}))return'?';if(qs.some(q=>!(R.q[q.id]&&R.q[q.id].a)&&(q.z!=='*'||true)&&!(q.daily&&R.q[q.id]&&R.q[q.id].claim)&&(q.t!=='boss'||true)))return'!';return null},
 mob(o){const z=RPGW.z;startFight(o.grp,o.lv,{z,mob:o})},
 boss(o){const z=RPGW.z,b=D.bosses[z.boss];dlg('Hang ổ '+b.n,`Khí tức mạnh mẽ tỏa ra từ phía trước... Khiêu chiến <b>${b.n}</b> (Lv.${z.lv[1]})? Boss có đòn cảnh báo ô đỏ — hãy né hoặc đổi chỗ đồng đội.`,[{t:'Khiêu chiến',f:()=>startFight([z.boss],z.lv[1],{z,boss:1})},{t:'Chưa sẵn sàng',f:()=>RPGW.resume()}])},
 chest(o){if(R.opened[o.id]){dlg('Rương','Rương đã trống.',[{t:'Đóng',f:endTalk}]);return}R.opened[o.id]=1;o.open=1;const z=RPGW.z,g=rnd(20,50)*Math.max(1,Math.round(z.lv[0]/3+1));addG(g);const got=[`${fmt(g)} vàng`];
  const roll=Math.random();let it=roll<.5?'potion':roll<.7?'stone':roll<.82?'m_core':roll<.9?'ticket':pick(['w_rust','a_leather','x_ring','w_soul','a_forest','b_cloth']);give(it,1);got.push(D.items[it].n);save();dlg('Rương','Bạn nhận được: '+got.join(', ')+'.',[{t:'Đóng',f:endTalk}])},
 gate(g){const z=RPGW.z;if(g.back){const pz=g.to;R.zone[pz]=R.zone[pz]||{open:1,clear:1};save();enterZone(pz,'end');return}
  const nz=zone(g.to);if(!R.zone[z.id].clear){dlg('Cổng dịch chuyển','Cổng bị phong ấn. Hãy đánh bại '+D.bosses[z.boss].n+' trước.',[{t:'Đóng',f:()=>{RPGW.respawnStep&&0;backStep()}}]);return}
  if(!zoneOpen(nz)){dlg('Cổng dịch chuyển','Sức mạnh chưa đủ. '+zoneWhy(nz)+'.',[{t:'Đóng',f:()=>backStep()}]);return}
  R.zone[nz.id]=R.zone[nz.id]||{open:1,clear:0};R.pos=null;save();enterZone(nz.id,null)},
 menu(){worldMenu()},
 /* ---- Đại lục liền mạch: Kết Giới biên giới + Cổng Dịch Chuyển ---- */
 canPass:zid=>{const zz=zone(zid);return!zz||zoneOpen(zz)},
 wpNear(o){R.wp=R.wp||{};if(!R.wp[o.id]){R.wp[o.id]=1;RPGW.reveal&&RPGW.reveal(o.x,o.y,24);save();toast2('Đã kích hoạt Cổng Dịch Chuyển! Bản đồ xung quanh được mở')}},
 barrier(o){const nz=zone(o.to);if(zoneOpen(nz)){RPGW.openBarrier(o.to);toast2('Kết giới tan biến!');RPGW.resume();return}
  dlg('Kết Giới Phong Ấn','Một lớp kết giới ma thuật chặn lối sang <b>'+nz.n+'</b>. '+zoneWhy(nz)+'.',[{t:'Đóng',f:endTalk}])},
 wp(o){R.wp=R.wp||{};if(!R.wp[o.id]){R.wp[o.id]=1;save()}
  const to=RPGW.m.objs.filter(q=>q.t==='wp'&&q.id!==o.id&&R.wp[q.id]&&H.canPass(q.zone)),
   ch=to.map(q=>({t:'► '+q.n.replace('Cổng Dịch Chuyển · ',''),f:()=>RPGW.teleport(q.x,q.y+1)}));ch.push({t:'Đóng',f:endTalk});
  dlg(o.n,to.length?'Vòng tròn ma pháp đang xoay. Chọn nơi muốn dịch chuyển tới:':'Cổng đã kích hoạt. Hãy khám phá thêm để mở khóa các Cổng khác.',ch)},
 npc(o){npcTalk(o)}};
function backStep(){const p=RPGW.p;p.x=p.px=p.ox=Math.max(1,p.x-2);p.mv=0;RPGW.resume()}
function enterZone(zid,pos){mkScreens();RPGW.on=H;ensureDaily();R.zone[zid]=R.zone[zid]||{open:1,clear:0};RPGW.start(zid,pos,R);hud()}
function backToWorld(){mkScreens();show('rpgW');RPGW.layout();RPGW.unhold();RPGW.on=H;RPGW.resume();hud();if(typeof RPG_STORY!=='undefined')RPG_STORY.flush()}
/* ---------- NPC ---------- */
/* ---------- NPC chức năng (NPC03–NPC10) ---------- */
function openUI(fn){closeDlg();R.pos=RPGW.p?{zone:RPGW.z.id,x:RPGW.p.x,y:RPGW.p.y,cw:1}:R.pos;save();RPGW.stop();R.fromWorld=true;fn()}
const DEX=[['MN01','slime'],['MN02','fireslime'],['MN03','goblin'],['MN04','archer'],['MN05','skeleton'],['MN06','bat'],['MN07','wolf'],['MN08','shroom'],['MN09','imp'],['MN10','icesprite'],['MN11','orc'],['MN12','golem'],['MN13','knight'],['MN14','chief'],['MN15','queen'],['MN16','lord'],['MN17','crab'],['MN18','jelly'],['MN19','scarecrow'],['MN20','bee'],['MN21','frog'],['MN22','snake'],['MN23','scorpion'],['MN25','crabking'],['MN26','scarecrow_lord'],['MN27','frogking'],['MN28','scorpking']];
const DEXRW={4:{gold:200,items:[['stone',2]]},8:{gold:500,items:[['ticket',2],['stone',3]]},12:{gold:1000,items:[['ticket',3],['stone',5]]},16:{gold:3000,items:[['ticket',10],['stone',10]]},22:{gold:5000,items:[['ticket',12],['stone',15]]},27:{gold:12000,items:[['ticket',30],['stone',40]]}};
const GIRL_HINTS=['Nghe nói rương ẩn hay nằm sát các rìa bản đồ, nơi ít ai tới.','Cây cầu gỗ phía đông làng… đôi khi có Goblin núp gần đó đấy.','Cổng Dịch Chuyển sáng lên khi bạn tới gần. Nhớ kích hoạt hết nhé!','Thương nhân có bán Vé Triệu Hồi. Tích vàng là mua được anh hùng mới.','Chị Nữ Tu ở đài phun nước chữa lành miễn phí, đừng ngại!'];
function dexCount(){return DEX.filter(d=>(R.seen||{})[d[1]]).length}
function wpList(){return RPGW.m.objs.filter(q=>q.t==='wp'&&R.wp&&R.wp[q.id]&&H.canPass(q.zone))}
function npcExtra(o){const rest=[{t:'Đóng',f:endTalk}];
 switch(o.id){
  case'smith':dlg(o.n,'Muốn rèn trang bị à? Mang Đá Nâng Cấp và Mảnh Lõi Boss tới đây. Mở Túi đồ để nâng cấp, mang và đổi trang bị nhé!',[{t:'Mở Túi đồ & Lò Rèn',f:()=>openUI(charOpen)},{t:'Để sau',f:endTalk}]);break;
  case'priest':dlg(o.n,'Nước thánh từ đài phun sẽ chữa lành mọi vết thương. Cả đội được hồi đầy HP/MP, miễn phí.',[{t:'Cầu phúc (hồi đầy đội)',f:()=>{R.party.forEach(id=>{const m=mem(id);m.hpF=1;m.mpF=1});save();hud();dlg(o.n,'Ánh sáng ban phước cho các con. Hãy bình an lên đường.',[{t:'Cảm ơn',f:endTalk}])}},{t:'Thôi',f:endTalk}]);break;
  case'astro':dlg(o.n,'Các vì sao thì thầm… Ta sẽ mở Cổng Triệu Hồi Đa Vũ Trụ. Tướng trùng hóa thành mảnh để đột phá sao 1★→5★. Bảo hiểm: x10 chắc chắn SR trở lên, SSR trong 80 lượt, UR trong 150 lượt.',[{t:'Mở Cổng Triệu Hồi',f:()=>openUI(gachaUI)},{t:'Để sau',f:endTalk}]);break;
  case'guard':{const nz=zone(o.to),pre=nz&&nz.need?zone(nz.need):null,bn=pre&&D.bosses[pre.boss];
   dlg(o.n,nz?`Phía trước là <b>${nz.n}</b> (Lv.${nz.lv[0]}–${nz.lv[1]}). ${zoneOpen(nz)?'Kết Giới đã mở, cứ tiến lên!':'Kết Giới vẫn đóng: '+zoneWhy(nz)+'.'}${bn?' Cần hạ <b>'+bn.n+'</b> để phá phong ấn.':''}`:'Giữ vững hàng ngũ!',rest);break}
  case'bounty':dlg(o.n,'Nhiệm vụ Săn Thưởng mỗi ngày đang chờ đây! Hạ quái, nhận vàng và Vé Triệu Hồi. Làm mới mỗi ngày, không bắt buộc.',[{t:'Xem Nhiệm vụ',f:()=>openUI(questUI)},{t:'Để sau',f:endTalk}]);break;
  case'girl':dlg(o.n,GIRL_HINTS[rnd(0,GIRL_HINTS.length-1)],rest);break;
  case'captain':{const to=wpList(),ch=to.map(q=>({t:'► '+q.n.replace('Cổng Dịch Chuyển · ',''),f:()=>RPGW.teleport(q.x,q.y+1)}));ch.push({t:'Thôi',f:endTalk});
   dlg(o.n,to.length?'Ha ha! Thuyền của ta đi khắp đại lục. Cháu muốn tới bến nào trong những nơi đã khám phá?':'Chưa nơi nào cháu khám phá có bến cho ta cập cả. Hãy kích hoạt Cổng Dịch Chuyển rồi quay lại nhé!',ch);break}
  case'sage':{const n=dexCount(),cl=R.dexClaim=R.dexClaim||{},ready=Object.keys(DEXRW).filter(k=>n>=+k&&!cl[k]);
   const E=typeof RPG_MONSTERS!=='undefined'?RPG_MONSTERS.ENT:{},list=DEX.map(d=>(R.seen||{})[d[1]]?'✔ '+(E[d[0]]?E[d[0]].n:d[1]):'？？？').join(' · ');
   if(ready.length){const k=ready[0],rw=DEXRW[k];cl[k]=1;addG(rw.gold);rw.items.forEach(([i,c])=>give(i,c));save();hud();dlg(o.n,`Tuyệt vời! Bách Khoa Quái đạt <b>${n}/${DEX.length}</b>. Thưởng mốc ${k}: <b>${fmt(rw.gold)} vàng</b>, ${rw.items.map(([i,c])=>iname(D.items[i])+' x'+c).join(', ')}.`,[{t:'Cảm ơn',f:endTalk}]);break}
   dlg(o.n,`Bách Khoa Quái: <b>${n}/${DEX.length}</b>. Hạ quái để mở khóa mục mới (thưởng ở mốc 4 · 8 · 12 · 16 · 22 · 27).<div style="font-size:11px;margin-top:6px;opacity:.85;line-height:1.5">${list}</div>`,rest);break}
  default:questDlg(o)}}
function npcTalk(o){const z=RPGW.z;
 if(['smith','priest','astro','guard','bounty','girl','captain','sage'].includes(o.id)){npcExtra(o);return}
 if(o.id==='inn'){dlg(o.n,'Nghỉ ngơi bên lửa trại để hồi đầy HP/MP cho cả đội nhé?',[{t:'Nghỉ ngơi (miễn phí)',f:()=>{R.party.forEach(id=>{const m=mem(id);m.hpF=1;m.mpF=1});save();hud();dlg(o.n,'Cả đội đã hồi đầy sức!',[{t:'Cảm ơn',f:endTalk}])}},{t:'Thôi',f:endTalk}]);return}
 if(o.id==='shop'){shopDlg(o);return}
 questDlg(o)}
function questDlg(o){const z=RPGW.z,qs=zoneQuests(z.id),first=!R.talked;R.talked=1;
 const ch=[];for(const q of qs){const s=R.q[q.id];
  if(q.daily&&s&&s.claim){continue}
  if(!s||!s.a)ch.push({t:'Nhận: '+q.n,f:()=>{qd(q).a=1;if(q.t==='item'){const have=R.mat[q.item]||0;if(have>0)qAdd('item',q.item,have)}save();hud();dlg(o.n,`Nhiệm vụ <b>${q.n}</b>: ${q.d}`,[{t:'Tôi sẽ làm!',f:endTalk}])}});
  else if(s.done&&!s.claim)ch.push({t:'Trả: '+q.n+' ✔',f:()=>{s.claim=1;addG(q.rw.gold);q.rw.items.forEach(([i,n])=>give(i,n));save();hud();dlg(o.n,`Cảm ơn! Bạn nhận <span class="gold">${fmt(q.rw.gold)} vàng</span>${q.rw.items.map(([i,n])=>', '+D.items[i].n+' x'+n).join('')}.`,[{t:'Nhận',f:endTalk}])}});
  else if(!s.claim)ch.push({t:`(Đang làm) ${q.n} ${s.p}/${q.n_}`,off:1,f:()=>{}})}
 ch.push({t:'Thôi',f:endTalk});
 dlg(o.n,first?'Chào cháu! Vết Nứt Hỗn Mang vẫn đang mở rộng… Cháu có muốn nhận nhiệm vụ không?':(ch.length>1?'Cậu cần gì nào?':'Hiện không còn nhiệm vụ nào. Chúc cậu may mắn!'),ch)}
function shopDlg(o){const ch=D.shop.map(([id,p])=>({t:`${D.items[id].n} — ${fmt(p)}`,keep:1,off:R.gold<p,f:()=>{if(R.gold>=p){R.gold-=p;give(id,1);save();hud();shopDlg(o)}}}));ch.push({t:'Thoát',f:endTalk});dlg(o.n,`Chào mừng! Vàng của bạn: <span class="gold">${fmt(R.gold)}</span>`,ch)}
/* ---------- menu trong bản đồ ---------- */
function worldMenu(){const m=$e('rpgMenu');m.style.display='block';
 m.innerHTML='<h3 style="color:#ffd24a;margin:0 0 6px">MENU</h3><button class="rb" data-m="go">Tiếp tục</button><button class="rb" data-m="map" style="box-shadow:0 0 0 3px #b36bff">Bản đồ thế giới (M)</button><button class="rb" data-m="team">Đội hình</button><button class="rb" data-m="char">Nhân vật &amp; Túi đồ</button><button class="rb" data-m="quest">Nhiệm vụ</button><button class="rb" data-m="gacha">Gacha</button><button class="rb" data-m="pot">Dùng thuốc (+40% HP/MP) x'+(R.st.potion||0)+'</button><button class="rb" data-m="hub">Lưu &amp; về Hub</button>';
 m.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=b.dataset.m;
  if(k==='go'){m.style.display='none';RPGW.resume();return}
  if(k==='pot'){if(R.st.potion>0){R.st.potion--;R.party.forEach(id=>{const q=mem(id);q.hpF=Math.min(1,q.hpF+.4);q.mpF=Math.min(1,(q.mpF==null?1:q.mpF)+.4)});save();hud();worldMenu()}return}
  m.style.display='none';R.pos=RPGW.p?{zone:RPGW.z.id,x:RPGW.p.x,y:RPGW.p.y,cw:1}:R.pos;save();
  if(k==='hub'){RPGW.stop();R.fromWorld=false;show('title');return}
  RPGW.stop();R.fromWorld=true;({team,char:charOpen,quest:questUI,gacha:gachaUI,map})[k]()})}
function openMapFromWorld(){const m=$e('rpgMenu');m.style.display='none';R.pos=RPGW.p?{zone:RPGW.z.id,x:RPGW.p.x,y:RPGW.p.y,cw:1}:R.pos;save();RPGW.stop();R.fromWorld=true;map()}
/* ---------- màn hình RPG ---------- */
const lvName=id=>`${cfind(id).n} Lv.${mem(id).lv}`;
function home(){if(!R.own.length){startUI();return}const p=R.party;
 scr('rpg0',`<h2>RPG MODE</h2><div class="pn"><div class="gold">Vàng: ${fmt(R.gold)} · Vé: ${R.st.ticket||0} · Thuốc: ${R.st.potion||0} · Đá nâng cấp: ${R.st.stone||0} · Quái đã hạ: ${R.kills}</div>
 <div class="row" style="margin-top:8px">${p.length?p.map((id,i)=>`<div class="cd">${portrait(id)}<br>${cfind(id).n}<br><small>${D.classes[D.charClass[id]||'fighter'].n} · Lv.${mem(id).lv}</small></div>`).join(''):'<div>Chưa có đội hình. Chọn tối đa 5 nhân vật.</div>'}</div></div>
 <div class="row"><button class="rb" data-a="go" style="box-shadow:0 0 0 3px #5aff8a">${R.pos?'TIẾP TỤC KHÁM PHÁ':'BẮT ĐẦU KHÁM PHÁ'}</button><button class="rb" data-a="map">BẢN ĐỒ THẾ GIỚI</button><button class="rb" data-a="team">ĐỘI HÌNH</button><button class="rb" data-a="char">NHÂN VẬT & TÚI ĐỒ</button><button class="rb" data-a="quest">NHIỆM VỤ</button><button class="rb" data-a="gacha" style="box-shadow:0 0 0 3px #ffd24a">GACHA</button><button class="rb" data-a="hub">&lt; VỀ HUB</button></div>
 <small style="text-align:center">Khám phá bản đồ nhìn từ trên xuống, chạm quái để vào trận bàn cờ theo lượt. Tiến trình RPG lưu riêng, không ảnh hưởng chế độ đối kháng.</small>`)}
const TIER_C={N:'#94A3B8',R:'#3B82F6',SR:'#A855F7',SSR:'#FACC15',UR:'#F43F5E'},tierI=id=>tierOf(id)||'N';
const UI=()=>window.RPG_UI,wait=()=>toast('Đang tải giao diện, thử lại sau giây lát…');
const team=()=>UI()?UI().team():wait(),teamUI=()=>UI()?UI().teamUI():wait(),charUI=()=>UI()?UI().charUI():wait(),charOpen=()=>UI()?UI().charOpen():wait();
function map(){if(!R.party.length){team();return}
 if(!document.getElementById('cwMapCss')){const st=document.createElement('style');st.id='cwMapCss';st.textContent='.wm{position:relative;width:100%;max-width:780px;margin:0 auto}#rpgMapCv{width:100%;display:block;image-rendering:pixelated;border:3px solid #f2c14e;border-radius:10px;background:#0b0e1a;cursor:pointer;touch-action:manipulation}.wmp{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:#100c34ee;border:2px solid #f2c14e;border-radius:10px;padding:10px 14px;display:none;text-align:center;min-width:230px;z-index:5}.wmp .row{margin-top:8px}.wlist{max-width:780px;margin:8px auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px}.zr{background:#14123a;border:1px solid #3a3a7a;border-radius:8px;padding:6px 9px;font-size:12px;line-height:1.45}';document.head.appendChild(st)}
 const MD=(RPGW.m&&RPGW.m.big&&RPGW.mapData)?RPGW.mapData():null;
 const zs=D.zones.map(z=>{const o=zoneOpen(z),st=R.zone[z.id]||{},b=D.bosses[z.boss],pc=MD?MD.pct(z.id):0,warn=maxLv()<z.lv[0]-2;
  return`<div class="zr"><b>${z.n}</b> <small>Cấp đề xuất ${z.lv[0]}–${z.lv[1]}${warn?' <span style="color:#ff7a7a">⚠ nguy hiểm</span>':''}</small><br><small>Boss: ${b.n} · ${st.clear?'<span style="color:#5adf6a">đã hạ</span>':'chưa hạ'}<br>Khám phá ${pc}% · ${o?(z.need?'Kết Giới đã tan':'Mở tự do'):'<span style="color:#ff7a7a">Kết Giới: '+zoneWhy(z)+'</span>'}</small></div>`}).join('');
 const nW=MD?MD.m.objs.filter(q=>q.t==='wp').length:0,aW=MD?MD.m.objs.filter(q=>q.t==='wp'&&R.wp&&R.wp[q.id]).length:0;
 scr('rpgM',`<h2>BẢN ĐỒ THẾ GIỚI</h2><div class="wm"><canvas id="rpgMapCv"></canvas><div class="wmp" id="rpgMapPop"></div></div><small style="display:block;text-align:center;margin:4px">Cổng Dịch Chuyển đã kích hoạt: <b>${aW}/${nW}</b> — bấm vào cổng sáng trên bản đồ để dịch chuyển nhanh. Đi tới đâu, bản đồ mở tới đó.</small><div class="wlist">${zs}</div><div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div>`);
 if(!MD)return;const cv=document.getElementById('rpgMapCv'),m=MD.m,k=MD.k;cv.width=m.w*k;cv.height=m.h*k;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
 const draw=()=>{const t=performance.now()/1000;g.clearRect(0,0,cv.width,cv.height);g.drawImage(MD.base,0,0);g.drawImage(MD.fog,0,0);
  const seen=(x,y)=>MD.bits[y*m.w+x];
  g.textAlign='center';g.font='bold 13px sans-serif';
  for(const z of D.zones){const c=m.zc[z.id];if(!c)continue;const pc=MD.pct(z.id)>0,tx=c[0]*k,ty=c[1]*k;g.lineWidth=3;g.strokeStyle='#000';g.fillStyle=pc?'#ffe9a0':'#6a7090';const nm=pc?z.n:'？？？';g.strokeText(nm,tx,ty);g.fillText(nm,tx,ty)}
  for(const o of m.objs){if(o.dead||!seen(o.x,o.y))continue;const x=o.x*k+k/2,y=o.y*k+k/2;
   if(o.t==='barrier'){g.fillStyle='#ff3b6b';g.fillRect(o.x*k-1,o.y*k-1,k+2,k+2)}
   else if(o.t==='boss'){g.fillStyle='#ff2a2a';g.beginPath();g.moveTo(x,y-8);g.lineTo(x+7,y);g.lineTo(x,y+8);g.lineTo(x-7,y);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke()}
   else if(o.t==='wp'){const on=R.wp&&R.wp[o.id];g.beginPath();g.arc(x,y,on?7:5,0,7);g.fillStyle=on?'#b36bff':'#555a70';g.fill();g.lineWidth=2;g.strokeStyle=on?'#fff':'#9aa0b8';g.stroke();if(on){g.beginPath();g.arc(x,y,10+Math.sin(t*4)*2,0,7);g.strokeStyle='rgba(179,107,255,.7)';g.stroke()}}}
  const p=MD.p;g.save();g.translate(p.x*k+k/2,p.y*k+k/2);g.fillStyle=(Math.floor(t*3)%2)?'#fff':'#5aff8a';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(0,-9);g.lineTo(7,7);g.lineTo(0,3);g.lineTo(-7,7);g.closePath();g.fill();g.stroke();g.restore()};
 draw();const iv=setInterval(()=>{if(!document.getElementById('rpgMapCv')){clearInterval(iv);return}draw()},120);
 const pop=document.getElementById('rpgMapPop');
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*m.w,Y=(e.clientY-r.top)/r.height*m.h;let best=null,bd=1e9;
  for(const o of m.objs)if(o.t==='wp'&&R.wp&&R.wp[o.id]){const d=Math.hypot(o.x-X,o.y-Y);if(d<bd){bd=d;best=o}}
  if(!best||bd>9){pop.style.display='none';return}
  const nm=best.n.replace('Cổng Dịch Chuyển · ','');pop.innerHTML=`Dịch chuyển tới<br><b style="color:#ffd24a">${nm}</b>?<div class="row"><button class="rb" id="mapTpOk">DỊCH CHUYỂN</button><button class="rb" id="mapTpNo">HỦY</button></div>`;pop.style.display='block';
  document.getElementById('mapTpNo').onclick=()=>pop.style.display='none';
  document.getElementById('mapTpOk').onclick=()=>{clearInterval(iv);backToWorld();RPGW.teleport(best.x,best.y+1);toast2('Đã dịch chuyển: '+nm)}});
}
function questUI(){scr('rpgQ',`<h2>NHIỆM VỤ</h2><div class="pn">${D.quests.map(q=>{const s=R.q[q.id]||{a:0,p:0,done:0,claim:0},st=s.claim?'<small>ĐÃ NHẬN</small>':s.done?'<span style="color:#5adf6a">XONG — trả cho NPC</span>':s.a?'<small>Đang làm</small>':'<small>Chưa nhận</small>';
  return`<div class="it"><span><b>${q.n}</b>${q.daily?' <small>(ngày)</small>':q.side?' <small>(phụ)</small>':' <small>(chính)</small>'} — ${q.d}<br><small>Khu: ${q.z==='*'?'mọi nơi':zone(q.z).n} · Tiến độ ${s.p}/${q.n_} · Thưởng ${fmt(q.rw.gold)} vàng${q.rw.items.map(([i,n])=>', '+D.items[i].n+' x'+n).join('')}</small></span>${st}</div>`}).join('')}</div><small style="text-align:center">Nhận và trả nhiệm vụ bằng cách nói chuyện với NPC ở điểm xuất phát mỗi khu vực.</small><div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div>`)}
function startUI(){scr('rpgS',`<h2>CHỌN NHÂN VẬT KHỞI ĐẦU</h2><small style="text-align:center">Chọn 1 trong 5 nhân vật của Link Click. Các nhân vật khác nhận qua Gacha. Tặng kèm 3 Vé Triệu Hồi.</small>
 <div class="row">${GT.starters.map(id=>{const c=cfind(id);return`<div class="cd" data-a="sp" data-id="${id}">${portrait(id)}<br>${c.n}<br><small>${D.classes[D.charClass[id]].n}</small></div>`}).join('')}</div>`)}
function pull(n){const G=GG();if(!G||(R.st.ticket||0)<n)return null;R.st.ticket-=n;
 const out=G.pull(R,n);
 for(const r of out){r.isNew=!R.own.includes(r.id);if(r.isNew){R.own.push(r.id);mem(r.id)}else{const hs=(typeof RPG_HEROES!=='undefined'&&RPG_HEROES.has(r.id))?RPG_HEROES.shard(mem(r.id)):null;if(hs&&!hs.maxed)r.sh=hs;else{const dp=G.cfg.tiers[r.t].dup;R.st.stone=(R.st.stone||0)+dp.stone;addG(dp.gold)}}}
 save();return out}
function gachaUI(res){const G=GG();
 if(!G){scr('rpgG','<h2>GACHA TRIỆU HỒI</h2><div class="pn">Không tải được js/rpg/rpg-gacha.js.</div><div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div>');return}
 const C=G.cfg,TT=C.tiers,PI=C.pity,gc=R.gc,tk=R.st.ticket||0,P=GT.ticketPrice,p10=Math.round(P*10*(1-GT.tenOff)),p100=Math.round(P*100*(1-GT.tenOff));
 const nm=i=>(cfind(i)||{n:i}).n,names=k=>TT[k].pool.map(nm).join(', ');
 const bar=(lab,v,mx,col)=>`<div class="it"><span>${lab} <b>${v}/${mx}</b></span><div class="bar" style="width:55%"><i style="width:${Math.min(100,v/mx*100)}%;background:${col}"></i></div></div>`;
 scr('rpgG',`<h2>GACHA TRIỆU HỒI</h2><div class="pn"><div class="gold">Vàng: ${fmt(R.gold)} · Vé: ${tk} · Đã quay: ${gc.total||0}</div>
  ${bar('Bảo hiểm SSR+',gc.pity||0,PI.ssrHard,TT.SSR.c)}${bar('Bảo hiểm UR',gc.pityUR||0,PI.urHard,TT.UR.c)}${gc.upG?'<small>Lần UR tới chắc chắn là nhân vật UP.</small>':''}
  <div class="row" style="margin-top:6px"><button class="rb" data-a="buy" data-n="1" ${R.gold>=P?'':'disabled'}>MUA 1 VÉ (${fmt(P)})</button><button class="rb" data-a="buy" data-n="10" ${R.gold>=p10?'':'disabled'}>MUA 10 VÉ (${fmt(p10)})</button><button class="rb" data-a="buy" data-n="100" ${R.gold>=p100?'':'disabled'}>MUA 100 VÉ (${fmt(p100)})</button></div>
  <div class="row"><button class="rb" data-a="pull" data-n="1" ${tk>=1?'':'disabled'} style="box-shadow:0 0 0 3px #ffd24a">QUAY x1</button><button class="rb" data-a="pull" data-n="10" ${tk>=10?'':'disabled'} style="box-shadow:0 0 0 3px #ffd24a">QUAY x10 (chắc chắn có SR+)</button></div></div>
 ${res?`<div class="pn"><h3>KẾT QUẢ</h3><div class="row">${res.map(r=>`<div class="cd" style="box-shadow:0 0 0 3px ${TT[r.t].c}">${portrait(r.id)}<br>${nm(r.id)}<br><b style="color:${TT[r.t].c}">${r.t}</b> <small>${r.isNew?'MỚI!':r.sh?(r.sh.up?'LÊN '+r.sh.star+'★!':'+1 mảnh '+r.sh.have+'/'+r.sh.need):'trùng → +'+TT[r.t].dup.stone+' đá'}</small></div>`).join('')}</div></div>`:''}
 <div class="pn"><h3>TỈ LỆ</h3>${C.order.map(k=>`<div class="it"><span><b style="color:${TT[k].c}">${k} ${TT[k].rate}%</b>${TT[k].up?' <small>(UP: '+TT[k].up.map(nm).join(', ')+')</small>':''}<br><small>${names(k)}</small></span></div>`).join('')}
  <small>Quay x10 chắc chắn có SR trở lên. Tỉ lệ SSR tăng dần từ lượt ${PI.ssrSoft}, chắc chắn SSR+ ở lượt ${PI.ssrHard}. UR chắc chắn sau ${PI.urHard} lượt; ra UR thì ${Math.round(PI.urUp*100)}% là nhân vật UP, nếu trượt thì UR kế tiếp chắc chắn là nhân vật UP. Nhân vật trùng đổi thành Đá Nâng Cấp + vàng.</small></div>
 <div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div>`)}
/* ---------- điều khiển UI ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!b.closest('#rpg0,#rpgT,#rpgM,#rpgC,#rpgQ,#rpgB,#rpgS,#rpgG'))return;const a=b.dataset.a;if(b.disabled)return;sfx(520,.05,'square',.05);
 if(a==='back')bk();else if(a==='hub'){save();RPGW.stop();show('title')}else if(a==='map')map();else if(a==='team')team();else if(a==='char')charOpen();else if(a==='quest')questUI();else if(a==='gacha')gachaUI();
 else if(a==='go'){if(!R.party.length){team();return}const z=R.pos&&zone(R.pos.zone)&&zoneOpen(zone(R.pos.zone))?R.pos.zone:'forest';enterZone(z,R.pos)}
 else if(a==='enter'){R.pos=null;enterZone(b.dataset.z,null)}
 else if(a==='sp'){const id=b.dataset.id;R.own=[id];R.party=[id];mem(id);R.st.ticket=(R.st.ticket||0)+3;save();home()}
 else if(a==='buy'){const n=+b.dataset.n,P=GT.ticketPrice,cost=n===1?P:Math.round(P*n*(1-GT.tenOff));if(R.gold>=cost){R.gold-=cost;R.st.ticket=(R.st.ticket||0)+n;save()}gachaUI()}
 else if(a==='pull'){const r=pull(+b.dataset.n);if(!r){gachaUI();return}GG().play(r,{name:id=>(cfind(id)||{n:id}).n,done:()=>gachaUI(r)})}
 else if(a==='resume'){backToWorld()}
 else if(a==='respawn'){enterZone(b.dataset.z,null)}});
/* ---------- vào từ Hub + nạp lại sau cheat ---------- */
window.rpgOpen=function(){mkScreens();loadR();R.fromWorld=false;ensureDaily();RPGW.stop();RPGB.stop();home()};
const SCRF={rpg0:()=>home(),rpgT:()=>teamUI(),rpgM:()=>map(),rpgC:()=>charUI(),rpgQ:()=>questUI(),rpgG:()=>gachaUI(),rpgS:()=>startUI()};
window.rpgReload=function(){const fb=R.fromWorld;loadR();R.fromWorld=fb;const e=document.querySelector('.scr.on');if(e&&SCRF[e.id])SCRF[e.id]();else hud()};
window.RPG_CTX={D,GT,R,mem,stats,cfind,roster,kitFor,tierOf,portrait,scr,iname,rar,fmt,eqById,istat,save,addG,bk,openMap:openMapFromWorld};
if(typeof RPGKits==='undefined'){const u='js/rpg/rpg-kits.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
if(typeof RPG_UI==='undefined'){const u='js/rpg/rpg-ui-genshin.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
})();
