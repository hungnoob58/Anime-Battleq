'use strict';
/* ===== RPG UI — Đội hình + Nhân vật/Trang bị kiểu Genshin (tách riêng khỏi rpg-mode.js) =====
 Dùng chung dữ liệu qua window.RPG_CTX do rpg-mode.js cung cấp. Sửa giao diện hai màn này chỉ cần sửa file này. */
(function(){
const X=window.RPG_CTX;if(!X){console.warn('RPG_CTX chưa sẵn sàng');return}
const {D,GT,R,mem,stats,cfind,roster,kitFor,tierOf,portrait,scr,iname,rar,fmt,eqById,istat,save,addG,bk}=X;
const css=document.createElement('style');css.textContent=`.gs-wrap{display:flex;flex-direction:column;gap:10px}.gs-main,.gc-main{display:flex;gap:10px;align-items:stretch;flex-wrap:wrap}
.gs-pv{flex:0 0 250px;max-width:100%;background:linear-gradient(165deg,color-mix(in srgb,var(--tc,#4535b0) 40%,#0d0a33),#0d0a33 65%);box-shadow:0 0 0 3px var(--tc,#4535b0),5px 5px 0 3px #02010c;padding:12px;text-align:center;display:flex;flex-direction:column;gap:6px;align-items:center;box-sizing:border-box}
.gs-big{width:100%;height:190px;display:flex;align-items:flex-end;justify-content:center;background:radial-gradient(ellipse at 50% 90%,color-mix(in srgb,var(--tc,#4535b0) 60%,transparent),transparent 70%)}.gs-big img{max-width:100%;max-height:100%;image-rendering:pixelated;filter:drop-shadow(0 4px 0 #02010c)}
.gs-nm{font:800 17px 'Segoe UI',Arial,sans-serif;color:#fff;text-shadow:2px 2px 0 #02010c}.gs-sub{font-size:12px}
.gs-st{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px;width:100%;font-size:12px;text-align:left;box-sizing:border-box}.gs-st span{display:flex;justify-content:space-between;gap:6px;border-bottom:1px solid #2a2370;padding:2px 0}.gs-st b{color:#fff}
.gs-st2{font-size:14px;gap:6px 18px}
.gs-grid{flex:1;min-width:260px;display:flex;flex-direction:column;gap:8px}
.gs-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;max-height:46vh;overflow:auto;padding:4px}
.gs-card{position:relative;background:linear-gradient(180deg,color-mix(in srgb,var(--tc,#4535b0) 45%,#0d0a33),#0d0a33 85%);box-shadow:0 0 0 2px var(--tc,#4535b0);cursor:pointer;text-align:center;padding:16px 4px 4px;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:1px;color:#e8e0ff;box-sizing:border-box}
.gs-card img{width:64px;height:76px;object-fit:contain;image-rendering:pixelated}.gs-card.sel{box-shadow:0 0 0 3px #fff,0 0 12px var(--tc)}.gs-card.emp{cursor:default;opacity:.55;min-height:120px;justify-content:center;box-shadow:0 0 0 2px #4535b0}
.gs-plus{font-size:30px;color:#4535b0}.gs-n{font-weight:700;color:#fff}.gs-l{opacity:.8;font-size:10px}
.gs-t{position:absolute;left:3px;top:3px;font:800 10px sans-serif;background:var(--tc);color:#0d0a33;padding:1px 5px}.gs-b{position:absolute;right:3px;top:3px;background:#5adf6a;color:#06210c;font:800 10px sans-serif;padding:1px 5px}
.gs-slots{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.gs-slots .gs-card{width:104px}
.gs-chip.on{box-shadow:0 0 0 3px #ffd24a;color:#ffd24a}
.gc-av{display:flex;flex-direction:column;gap:8px}.gs-av{width:58px;height:58px;background:color-mix(in srgb,var(--tc) 40%,#0d0a33);box-shadow:0 0 0 2px var(--tc);cursor:pointer;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}.gs-av.on{box-shadow:0 0 0 3px #fff,0 0 10px var(--tc)}.gs-av img{height:54px;image-rendering:pixelated}
.gc-mid{flex:0 0 270px}.gs-slots2{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}
.gs-slot{background:#0d0a33;box-shadow:0 0 0 2px var(--ic);cursor:pointer;padding:6px 3px;text-align:center;font-size:11px;display:flex;flex-direction:column;gap:2px;min-height:70px;justify-content:center;align-items:center;box-sizing:border-box}.gs-slot.on{box-shadow:0 0 0 3px #fff,0 0 10px var(--ic)}.gs-si{font-size:20px}
.gc-rt{flex:1;min-width:280px;background:#0d0a33ee;box-shadow:0 0 0 3px #4535b0,5px 5px 0 3px #02010c;padding:10px;display:flex;flex-direction:column;gap:8px;box-sizing:border-box}
.gs-igrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px;max-height:30vh;overflow:auto;padding:3px}
.gs-it{position:relative;background:linear-gradient(180deg,color-mix(in srgb,var(--ic) 35%,#0d0a33),#0d0a33);box-shadow:0 0 0 2px var(--ic);padding:8px 4px;text-align:center;font-size:11px;cursor:pointer;display:flex;flex-direction:column;gap:2px;box-sizing:border-box}.gs-it.sel{box-shadow:0 0 0 3px #fff,0 0 10px var(--ic)}.gs-it i{position:absolute;right:4px;top:2px;color:#ffd24a;font-style:normal;font-weight:800}.gs-it em{font-style:normal;color:#5adf6a;font-size:10px}.gs-it small{opacity:.8}
.gs-dt{border-top:1px solid #2a2370;padding-top:8px;font-size:12px}.gs-up{color:#5adf6a}.gs-dn{color:#ff7a7a}
@media (max-width:700px){.gs-pv,.gc-mid{flex:1 1 100%}.gs-big{height:140px}}`;document.head.appendChild(css);
/* ---------- GIAO DIỆN KIỂU GENSHIN: chọn đội hình + nhân vật/trang bị ---------- */
const TIER_C={N:'#94A3B8',R:'#3B82F6',SR:'#A855F7',SSR:'#FACC15',UR:'#F43F5E'},TIER_O={UR:5,SSR:4,SR:3,R:2,N:1},PARTY_MAX=5;
const tierI=id=>tierOf(id)||'N',clsOf=id=>D.classes[D.charClass[id]||'fighter'];
const SLOT_N={w:'Vũ khí',a:'Giáp',b:'Giày',x:'Phụ kiện'},SLOT_I={w:'⚔️',a:'🛡️',b:'👢',x:'💍'};
const STAT_ROWS=[['hp','HP'],['mp','MP'],['atk','ATK'],['def','DEF'],['spd','SPD'],['crit','CRIT %']];
const sfmt=(k,v)=>k==='crit'||k==='spd'?(v>=0?'+':'')+Math.round(v*100)+'%':(v>=0?'+':'')+Math.round(v);
function shown(id,ov){const s=stats(id,ov),cl=clsOf(id),m=mem(id);return{hp:Math.round(s.hp*.5*cl.hp),mp:cl.mp+2*(m.lv-1),atk:Math.round(s.atk*.5*cl.a),def:Math.round(s.def*.8),spd:s.spd,crit:Math.round(s.crit*100)}}
let tsel=[],tfoc=null,tfil='ALL';
function team(){tsel=R.party.slice();tfoc=tsel[0]||null;tfil='ALL';teamUI()}
function gcard(id,o){o=o||{};const t=tierI(id),m=R.mem[id]||{lv:1};return`<div class="gs-card${o.sel?' sel':''}" style="--tc:${TIER_C[t]}" data-a="${o.a}" data-id="${id}"><span class="gs-t">${t}</span>${o.badge?`<span class="gs-b">${o.badge}</span>`:''}${portrait(id)}<span class="gs-n">${cfind(id).n}</span><span class="gs-l">${clsOf(id).n} · Lv.${m.lv}${(m.star||1)>1?" · "+m.star+"★":""}</span></div>`}
function teamUI(){
 const own=roster().filter(c=>R.own.includes(c.id)).sort((a,b)=>TIER_O[tierI(b.id)]-TIER_O[tierI(a.id)]||mem(b.id).lv-mem(a.id).lv);
 if(!tfoc||!R.own.includes(tfoc))tfoc=own.length?own[0].id:null;
 const list=own.filter(c=>tfil==='ALL'||tierI(c.id)===tfil),f=tfoc,fin=f&&tsel.includes(f);
 let pv='<div class="gs-pv"><small>Chưa có nhân vật — hãy quay Gacha.</small></div>';
 if(f){const t=tierI(f),sh=shown(f);pv=`<div class="gs-pv" style="--tc:${TIER_C[t]}"><div class="gs-big">${portrait(f)}</div><div class="gs-nm">${cfind(f).n}</div><div class="gs-sub"><b style="color:${TIER_C[t]}">${t}</b> · ${clsOf(f).n} · Lv.${mem(f).lv} · ${mem(f).star||1}★</div><div class="gs-st">${STAT_ROWS.map(([k,l])=>`<span>${l}<b>${sh[k]}</b></span>`).join('')}</div><button class="rb" data-a="tp" data-id="${f}" ${!fin&&tsel.length>=PARTY_MAX?'disabled':''}>${fin?'BỎ KHỎI ĐỘI':'THÊM VÀO ĐỘI'}</button></div>`}
 const chips=['ALL','UR','SSR','SR','R','N'].map(k=>`<button class="rb gs-chip${tfil===k?' on':''}" data-a="tfl" data-f="${k}">${k==='ALL'?'TẤT CẢ':k}</button>`).join('');
 const slots=Array.from({length:PARTY_MAX},(_,i)=>tsel[i]?gcard(tsel[i],{a:'tf',badge:'#'+(i+1),sel:tsel[i]===f}):`<div class="gs-card emp"><span class="gs-plus">＋</span><span class="gs-l">Ô trống</span></div>`).join('');
 scr('rpgT',`<h2>ĐỘI HÌNH</h2><div class="gs-wrap"><div class="gs-main">${pv}<div class="gs-grid"><div class="row" style="justify-content:flex-start">${chips}</div><div class="gs-cards">${list.map(c=>gcard(c.id,{a:'tf',badge:tsel.includes(c.id)?'#'+(tsel.indexOf(c.id)+1):'',sel:c.id===f})).join('')||'<small>Không có nhân vật bậc này.</small>'}</div><small>Sở hữu ${R.own.length}/${roster().length} nhân vật. Bấm thẻ để xem, rồi bấm THÊM VÀO ĐỘI.</small></div></div><h3>ĐỘI ĐANG CHỌN (${tsel.length}/${PARTY_MAX})</h3><div class="gs-slots">${slots}</div><div class="row"><button class="rb" data-a="tok" ${tsel.length?'':'disabled'}>XÁC NHẬN</button><button class="rb" data-a="back">HỦY</button></div></div>`)}
let cmem=null,ctab='stat',cslot=null,cpick=null;
const charOpen=()=>{cslot=null;cpick=null;ctab='stat';charUI()};
const eqOwner=(u,sl)=>Object.keys(R.mem).find(p=>R.mem[p].eq&&R.mem[p].eq[sl]===u);
function pickerHTML(id,sl){const m=mem(id),cur=m.eq[sl]&&eqById(m.eq[sl]);
 const items=R.eq.filter(x=>D.items[x.id].t===sl).sort((a,b)=>D.items[b.id].r-D.items[a.id].r||(b.up||0)-(a.up||0));
 if(!items.some(x=>x.u===cpick))cpick=cur?cur.u:(items[0]?items[0].u:null);
 const grid=items.map(x=>{const it=D.items[x.id],ow=eqOwner(x.u,sl);return`<div class="gs-it${x.u===cpick?' sel':''}" style="--ic:${rar(it.r).c}" data-a="ip" data-u="${x.u}"><b style="color:${rar(it.r).c}">${it.n}</b>${x.up?`<i>+${x.up}</i>`:''}<small>${Object.entries(istat(x)).map(([k,v])=>k.toUpperCase()+' '+sfmt(k,v)).join(' · ')}</small>${ow?`<em>${ow===id?'Đang mang':'Đang: '+cfind(ow).n}</em>`:''}</div>`}).join('')||'<small>Chưa có trang bị loại này. Mở rương hoặc hạ quái để nhận.</small>';
 const sel=items.find(x=>x.u===cpick);let dt='';
 if(sel){const it=D.items[sel.id],isCur=!!cur&&cur.u===sel.u,base=shown(id),nw=isCur?base:shown(id,{...m.eq,[sl]:sel.u});
  const rows=STAT_ROWS.filter(([k])=>k!=='mp').map(([k,l])=>{const d=Math.round((nw[k]-base[k])*100)/100,c2=d>0?'gs-up':d<0?'gs-dn':'';return`<span>${l}<b>${base[k]}${isCur?'':` → <span class="${c2}">${nw[k]}${d?' ('+(d>0?'+':'')+d+')':''}</span>`}</b></span>`}).join('');
  dt=`<div class="gs-dt"><div><b style="color:${rar(it.r).c}">${it.n}${sel.up?' +'+sel.up:''}</b> <small>${rar(it.r).n} · ${SLOT_N[sl]}</small></div><small>${it.d||''}</small><div class="gs-st" style="margin-top:6px">${rows}</div><div class="row" style="margin-top:6px">${isCur?`<button class="rb" data-a="unq" data-sl="${sl}">THÁO</button>`:`<button class="rb" data-a="eq" data-u="${sel.u}" style="box-shadow:0 0 0 3px #5aff8a">TRANG BỊ</button>`}<button class="rb" data-a="upg" data-u="${sel.u}" ${R.st.stone>0&&(sel.up||0)<5&&R.gold>=it.val?'':'disabled'}>CƯỜNG HÓA +1 (${fmt(it.val)} vàng · 1 đá)</button><button class="rb" data-a="sell" data-u="${sel.u}" ${eqOwner(sel.u,sl)?'disabled':''}>BÁN ${Math.round(it.val/2)}</button></div></div>`}
 return`<h3>${SLOT_I[sl]} CHỌN ${SLOT_N[sl].toUpperCase()}</h3><div class="gs-igrid">${grid}</div>${dt}<div class="row"><button class="rb" data-a="cs" data-sl="${sl}">ĐÓNG</button></div>`}
function charUI(){if(!R.party.length){team();return}if(!cmem||!R.party.includes(cmem))cmem=R.party[0];
 const id=cmem,m=mem(id),c=cfind(id),t=tierI(id),col=TIER_C[t],need=D.expNeed(m.lv),sh=shown(id),kit=kitFor(id);
 const av=R.party.map(i=>`<div class="gs-av${i===id?' on':''}" style="--tc:${TIER_C[tierI(i)]}" data-a="cm" data-id="${i}">${portrait(i)}</div>`).join('');
 const slots=['w','a','b','x'].map(sl=>{const x=m.eq[sl]&&eqById(m.eq[sl]),it=x&&D.items[x.id];return`<div class="gs-slot${cslot===sl?' on':''}" style="--ic:${it?rar(it.r).c:'#4535b0'}" data-a="cs" data-sl="${sl}"><span class="gs-si">${SLOT_I[sl]}</span><small>${SLOT_N[sl]}</small><span>${it?iname(it,x.up):'<small>Trống</small>'}</span></div>`}).join('');
 let rt;
 if(cslot)rt=pickerHTML(id,cslot);
 else{
  const tabs=[['stat','CHỈ SỐ'],['skill','KỸ NĂNG'],['bag','TÚI ĐỒ']].map(([k,l])=>`<button class="rb gs-chip${ctab===k?' on':''}" data-a="ct" data-t="${k}">${l}</button>`).join('');
  let body;
  if(ctab==='skill')body=kit.map(a=>`<div class="it"><span><b>${a.name}</b> <small>${a.t==='heal'?'hồi':a.t==='guard'?'đỡ':a.t==='buff'?'buff':'tầm '+(a.rng||0)+(a.area?' · vùng':'')+' · x'+a.m+(a.hits>1?'×'+a.hits:'')+(a.fx?' · '+({slow:'làm chậm',mark:'đánh dấu',ctl:'khống chế',lock:'khóa chân'})[a.fx]:'')}</small></span><small>${a.mp?a.mp+' MP':a.en?'Tuyệt kỹ (NL 100)':'miễn phí'}</small></div>`).join('');
  else if(ctab==='bag'){const mats=Object.entries(R.mat).filter(([k,v])=>v>0).map(([k,v])=>`<div class="it"><span>${iname(D.items[k])} x${v}</span><button class="rb" data-a="sellm" data-id="${k}">BÁN HẾT ${Math.round(D.items[k].val/2*v)}</button></div>`).join('')||'<small>Không có nguyên liệu</small>';
   body=`<div class="gold">Vàng ${fmt(R.gold)} · Thuốc ${R.st.potion||0} · Đá ${R.st.stone||0} · Vé ${R.st.ticket||0}</div><h3>Nguyên liệu</h3>${mats}<small>Muốn đổi trang bị: bấm ô Vũ khí / Giáp / Phụ kiện ở bên trái.</small>`}
  else body=`<div class="gs-st gs-st2">${STAT_ROWS.map(([k,l])=>`<span>${l}<b>${sh[k]}</b></span>`).join('')}</div><small>Bấm vào một ô trang bị để xem danh sách và so sánh chỉ số.</small>`;
  rt=`<div class="row" style="justify-content:flex-start">${tabs}</div>${body}`}
 scr('rpgC',`<h2>NHÂN VẬT &amp; TRANG BỊ</h2><div class="gs-wrap"><div class="gc-main"><div class="gc-av">${av}</div><div class="gs-pv gc-mid" style="--tc:${col}"><div class="gs-big">${portrait(id)}</div><div class="gs-nm">${c.n}</div><div class="gs-sub"><b style="color:${col}">${t}</b> · ${clsOf(id).n} · Lv.${m.lv}/${D.maxLv} · ${m.star||1}★</div><div class="bar" style="width:100%"><i style="width:${m.lv>=D.maxLv?100:Math.min(100,m.exp/need*100)}%"></i></div><small>${m.lv>=D.maxLv?'Cấp tối đa':'EXP '+m.exp+'/'+need}</small><div class="gs-slots2">${slots}</div></div><div class="gc-rt">${rt}</div></div><div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div></div>`)}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||!b.closest('#rpgT,#rpgC'))return;const a=b.dataset.a;if(typeof sfx==='function')sfx(520,.05,'square',.05);
 if(0){}
 else if(a==='tp'){const id=b.dataset.id,i=tsel.indexOf(id);if(i>=0)tsel.splice(i,1);else if(tsel.length<PARTY_MAX)tsel.push(id);tfoc=id;teamUI()}
 else if(a==='tf'){tfoc=b.dataset.id;teamUI()}
 else if(a==='tfl'){tfil=b.dataset.f;teamUI()}
 else if(a==='tok'){R.party=tsel.slice();R.party.forEach(mem);save();bk()}
 else if(a==='cm'){cmem=b.dataset.id;cslot=null;charUI()}
 else if(a==='cs'){cslot=cslot===b.dataset.sl?null:b.dataset.sl;cpick=null;charUI()}
 else if(a==='ct'){ctab=b.dataset.t;charUI()}
 else if(a==='ip'){cpick=+b.dataset.u;charUI()}
 else if(a==='eq'){const u=+b.dataset.u,x=eqById(u);if(x){const sl=D.items[x.id].t;for(const p in R.mem)if(R.mem[p].eq&&R.mem[p].eq[sl]===u)R.mem[p].eq[sl]=null;mem(cmem).eq[sl]=u;save()}charUI()}
 else if(a==='unq'){mem(cmem).eq[b.dataset.sl]=null;save();charUI()}
 else if(a==='upg'){const x=eqById(+b.dataset.u),it=D.items[x.id];if(R.st.stone>0&&(x.up||0)<5&&R.gold>=it.val){R.st.stone--;R.gold-=it.val;x.up=(x.up||0)+1;save()}charUI()}
 else if(a==='sell'){const u=+b.dataset.u,x=eqById(u);if(x){R.eq=R.eq.filter(y=>y.u!==u);addG(Math.round(D.items[x.id].val/2));save()}charUI()}
 else if(a==='sellm'){const i=b.dataset.id;addG(Math.round(D.items[i].val/2*(R.mat[i]||0)));R.mat[i]=0;save();charUI()}
});
window.RPG_UI={team,teamUI,charUI,charOpen,sel:()=>tsel};
})();
