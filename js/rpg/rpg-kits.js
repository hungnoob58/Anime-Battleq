'use strict';
/* ===== RPG KITS — chuyển bộ chiêu GỐC của từng tướng PvP (characters.js) sang chiến đấu bàn cờ =====
 Đọc mv.s1/s2/s3/tf/ult của MV.chars(): tên chiêu, sát thương, đạn (pr), dịch chuyển (tp), lao tới (mvx),
 hiệu ứng (slow/mark/ctl/lock), nhiều đòn (rehit/pn), vùng (bx). Chiêu đặc biệt (ev/jk) có bảng riêng bên dưới.
 Sửa cách một tướng đánh: chỉnh OVR ở cuối file (ghi đè theo 'idtướng.s1'). */
const RPGKits=(function(){
 const K={},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const ICON={cam:'📷',eye:'👁️',bear:'🧸',seal:'🔴',cat:'🐱',airc:'🌀',bul:'🔫',tbul:'🔫',jk_ao:'🔵',jk_fist:'👊',jk_dogs:'🐺',ts_cres:'🌙',ts_mbuster:'☄️',ts_vtor:'🌪️',ks_slash:'🗡️',ks_heart:'💖',ks_rice:'🍙',
  x_ult:'⏳',l_ult:'👁️',q_ult:'🔗',t_ult:'🎭',i_ult:'📷',rain:'🍩',dult:'⏳',ndora:'🤖',sao_heal:'💚',xf:'✨',kblink:'🌑',bomb:'💣',clone:'👥',kult:'🌙',door:'🚪',calm:'🧘',inf:'♾️',void:'🌌',nue:'🦅',toad:'🐸',garden:'🌑'};
 /* chiêu không có số sát thương trong PvP (sự kiện đặc biệt) */
 const EV={door:{t:'heal',rng:3,m:1.4},rain:{rng:4,area:1,hits:3,T:1.9,mode:'rain'},dult:{t:'heal',all:1,rng:0,m:2},calm:{t:'buff',self:1,rng:0},ndora:{rng:5,area:2,hits:3,T:3.3,mode:'rain'},
  sao_heal:{t:'heal',all:1,rng:0,m:1},xf:{t:'buff',self:1,rng:0},bomb:{rng:4,area:1,T:2,mode:'rain'},clone:{rng:3,area:1,hits:3,T:2,mode:'rain'},kult:{rng:5,area:2,hits:3,T:3.4,fx:'slow',mode:'rain'}};
 const JK={inf:{t:'guard',rng:0},void:{rng:5,area:2,hits:3,T:3.4,fx:'lock',mode:'rain'},nue:{rng:5,T:1.8,mode:'proj'},toad:{rng:3,area:1,T:1.7,fx:'slow',mode:'rain'},garden:{rng:5,area:2,hits:3,T:3.3,fx:'slow',mode:'rain'}};
 /* ghi đè riêng từng chiêu: 'id.key':{...} */
 const OVR={};
 function derive(c,k,m,ref){
  const ult=k==='ult',a={k,name:m.nm||k.toUpperCase()};let ik=(m.pr&&m.pr.t)||m.ev;if(m.ev==='jk')ik=m.jk;a.vis={col:c.col,icon:ICON[ik]||''};
  let sp=null;if(m.ev==='jk')sp=JK[m.jk];else if(m.door)sp=EV.door;else if(EV[m.ev]&&(!m.d||EV[m.ev].t))sp=EV[m.ev];else if(m.calm&&!m.d)sp=EV.calm;
  if(sp){Object.assign(a,sp);if(sp.T){a.m=+(sp.T/(sp.hits||1)).toFixed(2);delete a.T}}
  else{
   const rh=m.rehit&&m.ac?clamp(Math.floor(m.ac/m.rehit/2),2,4):0,hits=rh||(m.pn>1?Math.min(m.pn,3):1);
   const D=((m.rehit&&m.ac)?Math.floor(m.ac/m.rehit)*m.d:m.d*(m.pn||1))+(m.fin?m.fin.d:0)||m.d||20;
   const T=clamp(Math.pow(D/ref,.62)*1.15,.9,ult?3.6:2.4),bw=m.bx?m.bx[2]:0;
   if(m.pr){a.mode='proj';a.rng=clamp(Math.round(2+(m.pr.vx*m.pr.life)/260),3,5)}
   else if(m.tp){a.mode='tp';a.rng=4}
   else if(m.mvx>=5||(bw>=260&&m.mvx>=3)){a.mode='dash';a.rng=m.mvx>=7.5?4:3}
   else if(bw>=100){a.mode='melee';a.rng=2}
   else{a.mode='melee';a.rng=1}
   if(!ult&&bw>=500&&!m.pr){a.mode='beam';a.rng=5}
   if(ult){a.area=bw>=240?2:1;a.rng=bw>=300?4:3;a.mode=bw<=200?'dash':'rain';if(a.mode==='dash')a.area=1}
   else if(!m.pr&&bw>=200&&a.mode!=='beam')a.area=1;
   a.hits=hits;a.m=+(T/hits).toFixed(2);if(m.fx)a.fx=m.fx}
  if(ult){a.en=100;a.mp=0}else a.mp=clamp(Math.round((m.cd||80)/7),6,22);
  if(m.haste)a.haste=1;if(m.inv&&!a.t)a.inv=1;
  return a}
 K.make=(c,CL)=>{const mv=c.mv,ref=Math.max(20,(mv.a1&&mv.a1.d)||30),base=CL.k.find(a=>a.k==='atk'),out=[{...base,name:'Đánh thường',vis:{col:c.col}}];
  for(const k of['s1','s2','s3','tf','ult']){const m=mv[k];if(!m)continue;const a=derive(c,k,m,ref),o=OVR[c.id+'.'+k];out.push(o?{...a,...o}:a)}
  return out};
 K.derive=derive;
 return K})();
