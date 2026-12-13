'use strict';
/* ===== RPG MODE — GACHA theo "ChaosWars Unified Master Bible" (mục 1.4 + Phần III) =====
 - CFG: 5 bậc N/R/SR/SSR/UR (50/30/14/5/1 %), pity: ×10 chắc chắn SR+, SSR soft pity từ lượt 65 + hard 80,
   UR hard 150 lượt, UR rate-up 50% (thua thì lần UR sau chắc chắn ra nhân vật UP).
 - pull(R,n): chỉ đọc/ghi R.gc (pity, pityUR, upG, total) và trả về [{id,t}]; việc thêm vào kho/đổi mảnh trùng do rpg-mode.js làm.
 - play(res,opts): hoạt ảnh triệu hồi 3.5s (6 keyframes) vẽ bằng canvas 480x270 pixel-art, có nút BỎ QUA.
 Nạp bằng document.write từ rpg-mode.js (chạy ngay sau rpg-data.js). Không đụng engine đối kháng. */
const RPG_GACHA=(function(){
 const CFG={
  order:['UR','SSR','SR','R','N'],
  tiers:{
   N:{n:'N',c:'#94A3B8',rate:50,dup:{stone:1,gold:20},pool:['xiaoshi','luguang','qiaoling','tianchen','tianxi']},
   R:{n:'R',c:'#3B82F6',rate:30,dup:{stone:3,gold:80},pool:['doraemon','nobita','megumi','torako','anko','meme','neko']},
   SR:{n:'SR',c:'#A855F7',rate:14,dup:{stone:5,gold:160},pool:['kirito','asuna','yuji','veldora','noko']},
   SSR:{n:'SSR',c:'#FACC15',rate:5,dup:{stone:8,gold:300},pool:['rimuru','milim','kurumi']},
   UR:{n:'UR',c:'#F43F5E',c2:'#38BDF8',rate:1,dup:{stone:15,gold:800},pool:['tohka','gojo'],up:['tohka']}
  },
  pity:{ssrSoft:65,ssrHard:80,urHard:150,urUp:.5},
  urLightning:.15   // 15% khi kết quả THẬT là UR: sao leo tới SSR rồi sét đánh vỡ khung lên UR (không bao giờ hiện bậc cao hơn thực tế)
 };
 const T=CFG.tiers,P=CFG.pity,ORD=CFG.order,LAD=['N','R','SR','SSR','UR'],STARS={N:1,R:2,SR:3,SSR:4,UR:5};
 const pickOf=a=>a[Math.floor(Math.random()*a.length)];
 /* tỉ lệ SSR theo số lượt chưa ra SSR+ (p = số lượt kể cả lượt này): 5% → tăng dần từ lượt ssrSoft → 100% ở ssrHard */
 const ssrRate=p=>p<P.ssrSoft?T.SSR.rate:Math.min(100,T.SSR.rate+(100-T.SSR.rate)*(p-P.ssrSoft+1)/(P.ssrHard-P.ssrSoft+1));
 function tierRoll(pity){
  const ur=T.UR.rate,ssr=ssrRate(pity),k=Math.max(0,100-ur-ssr)/(T.SR.rate+T.R.rate+T.N.rate);
  const w={UR:ur,SSR:ssr,SR:T.SR.rate*k,R:T.R.rate*k,N:T.N.rate*k};
  const x=Math.random()*100;let acc=0;
  for(const t of ORD){acc+=w[t];if(x<acc)return t}
  return'N'}
 function pickChar(gc,t){const d=T[t];
  if(t==='UR'&&d.up&&d.up.length){const others=d.pool.filter(i=>!d.up.includes(i));
   const hitUp=!others.length||gc.upG||Math.random()<P.urUp;gc.upG=hitUp?0:1;return pickOf(hitUp?d.up:others)}
  return pickOf(d.pool)}
 function pull(R,n){const gc=R.gc,out=[];let sr=false;
  for(let i=0;i<n;i++){
   gc.pity=(gc.pity||0)+1;gc.pityUR=(gc.pityUR||0)+1;gc.total=(gc.total||0)+1;
   let t=gc.pityUR>=P.urHard?'UR':tierRoll(gc.pity);
   if(gc.pity>=P.ssrHard&&t!=='UR'&&t!=='SSR')t='SSR';
   if(n>=10&&i===n-1&&!sr&&(t==='N'||t==='R'))t='SR';   // ×10 chắc chắn có SR+
   if(t==='SR'||t==='SSR'||t==='UR')sr=true;
   if(t==='SSR'||t==='UR')gc.pity=0;
   if(t==='UR')gc.pityUR=0;
   out.push({id:pickChar(gc,t),t})}
  return out}

 /* ================= HOẠT ẢNH TRIỆU HỒI 3.5s — 6 KEYFRAMES ================= */
 const rng=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const easeInCubic=x=>x*x*x,easeOut=x=>1-Math.pow(1-x,3),easeOutBack=x=>{const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
 /* Cảnh bình minh PIXEL: vẽ ở nửa độ phân giải (1 pixel = 2x2), máy quay rơi từ trời (f=0) xuống tế đàn (f=1) */
 const buf=document.createElement('canvas');buf.width=256;buf.height=151;
 const INK='#141824';
 function scene(out,t){
  const g=buf.getContext('2d'),k=clamp(t/1.7,0,1),f=k*k*(3-2*k),hz=Math.round(165-120*f),z=.12+.88*f*f;
  const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  const el=(x,y,rx,ry,c)=>{rx=Math.max(1,Math.round(rx));ry=Math.max(1,Math.round(ry));for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-j*j/((ry+.5)*(ry+.5))));px(x-w,y+j,w*2+1,1,c)}};
  const blob=(x,y,rx,ry,c)=>{el(x,y,rx+1,ry+1,INK);el(x,y,rx,ry,c)};
  g.setTransform(1,0,0,1,8,8);
  /* trời chia dải, chuyển màu bằng dither */
  const SKY=['#3b6fd0','#4a8ae0','#62a8ec','#86c8f4','#b4e2f4','#ffe6bc','#ffd49c'];
  SKY.forEach((c,i)=>{const y=-8+i*22;px(-8,y,256,i>5?80:22,c);if(i)for(let x=-8;x<248;x+=2){px(x,y-2,1,1,c);px(x+1,y-1,1,1,c)}});
  const sy=Math.max(17,hz-29);
  for(let i=0;i<8;i++){const a=i*.785+Math.floor(t*6)*.03;for(let d=18;d<190;d+=4)px(196+Math.cos(a)*d,sy+Math.sin(a)*d,2,2,'#fff1c0')}
  el(196,sy,12,12,'#ffd866');el(196,sy,9,9,'#fff6c8');
  if(hz<150){
   for(let i=0;i<8;i++){const x=i*38-12,h=15+Math.round(rng(i)*17);for(let j=0;j<h;j++){const w=j*1.5;px(x-w,hz-h+j,w*2+2,1,i%2?'#7486c4':'#8fa2d8');px(x-w,hz-h+j,2,1,INK);px(x+w,hz-h+j,2,1,INK);if(j<5)px(x-w+1,hz-h+j,w*2,1,'#eef4ff')}}
   px(-8,hz,256,159-hz,'#5ec252');px(-8,hz,256,1,INK);
   for(let i=0;i<150;i++){const x=rng(i+11)*256-8,y=hz+2+rng(i+71)*(150-hz);px(x,y,2,1,i%3?'#4da843':'#8ee06c');if(i%11===0)px(x,y-1,1,1,'#fff3b0')}
   const ax=120,ay=84+(1-f)*35;
   for(let y=hz+1;y<143;y++){const w=(3+32*(y-hz)/(143-hz))*z;px(ax-w-1,y,w*2+2,1,'#a57c46');px(ax-w,y,w*2,1,(y>>2)%2?'#e0bd7e':'#d6ae6c')}
   blob(ax,ay+3*z,56*z,20*z,'#78839c');blob(ax,ay,52*z,17*z,'#c5cbdc');el(ax,ay,38*z,12*z,'#8b93ad');el(ax,ay,34*z,10*z,'#eee6cc');
   for(let i=0;i<12;i++){const a=i*.524+Math.floor(t*4)*.13;px(ax+Math.cos(a)*44*z,ay+Math.sin(a)*14*z,2,2,i%2?'#38bdf8':'#fde047')}
   const trees=[];for(let i=0;i<30;i++){const x=ax+(i%2?1:-1)*(66+rng(i)*112)*z,y=ay+(rng(i+40)*92-32)*z;if(y>hz)trees.push([x,y,i])}
   trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>{const P=i%5?['#2f8f3e','#5ec252']:['#e8779f','#ffc2d6'];
    px(x-2*z-1,y-7*z,4*z+2,9*z,INK);px(x-2*z,y-7*z,4*z,8*z,'#8a5a36');
    blob(x,y-11*z,8*z,6*z,P[0]);blob(x,y-17*z,6*z,4*z,P[0]);el(x-2*z,y-18*z,3*z,2*z,P[1]);el(x-4*z,y-11*z,2*z,2*z,P[1])});
  }
  /* mây pixel lao ngược lên khi máy quay xuyên qua */
  for(let i=0;i<20;i++){const d=rng(i+7)*1.15,q=f*1.5-d+.35;if(q<0||q>.92)continue;
   const m=.4+q*q*4,x=120+(rng(i)-.5)*210*m,y=75+(rng(i+90)-.35)*100*m-f*20;
   const P=[[0,0,13,6],[-10,3,9,4],[11,3,10,4],[2,-4,8,5]];
   P.forEach(c=>el(x+c[0]*m,y+c[1]*m,c[2]*m+1,c[3]*m+1,'#6f9fd8'));
   P.forEach(c=>el(x+c[0]*m,y+c[1]*m,c[2]*m,c[3]*m,'#dcecff'));
   P.forEach(c=>el(x+c[0]*m,y+(c[1]-1.5)*m,c[2]*m*.8,c[3]*m*.7,'#fff'))}
  if(t>.35&&t<1.7)for(let i=0;i<34;i++){const a=rng(i+200)*6.283,r=30+((rng(i+300)+t*2.4)%1)*120;
   for(let j=0;j<12;j+=2)px(120+Math.cos(a)*(r+j),75+Math.sin(a)*(r+j),1,1,'#fff')}
  for(let i=0;i<24;i++){const x=(i*49+Math.floor(t*7))%240,y=135-((i*27+Math.floor(t*11))%135);px(x,y,i%4?1:2,i%4?1:2,i%3?'#fff3b0':'#ffc2d6')}
  out.imageSmoothingEnabled=false;out.drawImage(buf,-16,-16,512,302);
 }
 const LINES={N:'Xin chào! Mong được giúp đỡ!',R:'Tôi sẽ đồng hành cùng bạn!',SR:'Sức mạnh này... xứng đáng chứ?',SSR:'Huyền thoại đã thức tỉnh!',UR:'Thần thoại giáng thế — hãy quỳ xuống!'};
 function play(res,o){o=o||{};
  if(!res||!res.length){o.done&&o.done();return}
  const top=res.reduce((a,r)=>ORD.indexOf(r.t)<ORD.indexOf(a.t)?r:a,res[0]),tt=top.t,TC=T[tt].c,topIdx=LAD.indexOf(tt);
  const bolt=tt==='UR'&&Math.random()<CFG.urLightning;
  const W=480,H=270,CX=W/2,CY=Math.round(H*.62);
  const wrap=document.createElement('div');wrap.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:#10203f;touch-action:manipulation';
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;image-rendering:pixelated;cursor:pointer';
  const sk=document.createElement('button');sk.textContent='BỎ QUA (SKIP)';sk.style.cssText='position:absolute;right:12px;top:12px;z-index:2;font:700 12px sans-serif;color:#cfc4ff;background:#0d0a33;border:0;box-shadow:0 0 0 3px #4535b0;padding:8px 12px;cursor:pointer';
  wrap.appendChild(cv);wrap.appendChild(sk);document.body.appendChild(wrap);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const sils={},art=(c,id,x,y,h,a)=>{try{return typeof RPGArt!=='undefined'&&RPGArt.chibi(c,id,x,y,h,false,a)}catch(e){return false}};
  const silOf=id=>{if(sils[id])return sils[id];const c=document.createElement('canvas');c.width=c.height=220;const s=c.getContext('2d');
   const ok=art(s,id,110,205,128,1);s.globalCompositeOperation='source-in';s.fillStyle='#0F0C1C';s.fillRect(0,0,220,220);if(ok)sils[id]=c;return c};
  const Rc=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
  const ring=(cx,cy,rx,ry,ph,col,n)=>{g.fillStyle=col;for(let i=0;i<n;i++){if((((i+ph)%4)+4)%4>2)continue;const a=i/n*6.2832;g.fillRect(Math.round(cx+Math.cos(a)*rx),Math.round(cy+Math.sin(a)*ry),2,2)}};
  const txt=(s,x,y,col,sz)=>{g.font='bold '+(sz||10)+'px sans-serif';g.textAlign='center';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)};
  const star=(x,y,c)=>{Rc(x-1,y-6,2,12,c);Rc(x-6,y-1,12,2,c);Rc(x-3,y-3,6,6,c);Rc(x-1,y-1,2,2,'#fff')};
  const sfxp=(f,d,ty,v)=>{try{if(typeof sfx==='function')sfx(f,d,ty,v)}catch(e){}};
  const t0=performance.now(),fl={};let done=false,raf=0;
  function end(){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd);wrap.remove();o.done&&o.done()}
  let idx=-1,sum=false,ot=0,t0s=t0;
  const many=res.length>1,age=()=>(performance.now()-ot)/1000;
  function next(){if(sum){if(age()>.6)end();return}if(idx<0)return;
   if(age()<.8){ot-=800;return}
   if(idx<res.length-1){idx++;ot=performance.now();fl.c=0}else if(many){sum=true;ot=performance.now()}else end()}
  function skip(){const n=performance.now();t0s=Math.min(t0s,n-3000);
   if(many){if(!sum){sum=true;ot=n}}else if(idx<0||age()<.8){idx=0;ot=n-800}else end()}
  function kd(e){if(e.key==='Escape'){e.preventDefault();skip()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}}
  addEventListener('keydown',kd);
  sk.onclick=e=>{e.stopPropagation();skip();sk.blur()};
  cv.onclick=next;
  const pstar=(x,y,c)=>[[-2,-7,5,5],[-8,-2,17,4],[-5,2,11,3],[-6,5,4,3],[3,5,4,3]].forEach(([a,b,w,h],i,all)=>{all.forEach(([p,q,r,v])=>Rc(x+p-1,y+q-1,r+2,v+2,'#141824'));all.forEach(([p,q,r,v])=>Rc(x+p,y+q,r,v,c))});
  /* mở từng tướng: bóng đen trượt vào -> loé sáng -> lộ diện, sao hiện từng cái */
  function card(u){const r=res[idx],c=T[r.t].c,n=STARS[r.t],CXc=300,base=228;
   g.globalAlpha=.3;for(let i=0;i<12;i++){const a=i*.524+u*.5;for(let d=40;d<230;d+=8)Rc(CXc+Math.cos(a)*d,140+Math.sin(a)*d,4,4,c)}g.globalAlpha=1;
   if(u<.45){const p=easeOut(clamp(u/.3,0,1));g.drawImage(silOf(r.id),Math.round(CXc-110+(1-p)*200),base-205)}
   else{const p=clamp((u-.45)/.35,0,1);if(!fl.c){fl.c=1;sfxp(330+n*130,.25,'square',.05)}
    art(g,r.id,CXc,base,Math.round(128*(1+.15*(1-easeOut(p)))),1);
    Rc(16,150,190,76,'#141824');Rc(19,153,184,70,'#1d1850');Rc(19,153,6,70,c);
    txt(o.name?o.name(r.id):r.id,114,174,'#fff',14);
    for(let i=0;i<n;i++)if(u>.55+i*.12)pstar(114+(i-(n-1)/2)*22,197,'#fde047');
    txt(r.t+(r.isNew?'  •  MỚI!':''),114,218,c,11);
    Rc(70,238,340,22,'#141824');txt(LINES[r.t],CX,253,'#fff',11)}
   if(u>=.45&&u<.6){g.globalAlpha=1-(u-.45)/.15;Rc(0,0,W,H,r.t==='N'||r.t==='R'?'#fff':c);g.globalAlpha=1}
   if(many){Rc(12,10,52,20,'#141824');txt((idx+1)+'/'+res.length,38,24,'#fff',11)}
   if(u>1&&Math.floor(u*2)%2)txt('Chạm để tiếp tục',CX,20,'#fff',10)}
  function grid(u){sk.style.display='none';Rc(0,0,W,H,'rgba(20,24,60,.55)');
   res.forEach((r,i)=>{const q=clamp((u-i*.05)/.25,0,1);if(q<=0)return;const c=T[r.t].c,s=easeOutBack(q);
    g.save();g.translate(64+(i%5)*88,82+Math.floor(i/5)*108);g.scale(s,s);
    Rc(-41,-51,82,102,'#141824');Rc(-39,-49,78,98,c);Rc(-36,-46,72,92,'#1d1850');
    art(g,r.id,0,32,62,1);txt(r.t,-22,-34,c,11);if(r.isNew)txt('MỚI',20,-34,'#fde047',9);
    txt('★'.repeat(STARS[r.t]),0,43,'#fde047',10);g.restore()});
   if(u>.8)txt('Chạm để đóng',CX,258,'#fff',11)}
  /* màu ngôi sao ở Frame 03: leo bậc N→...→bậc cao nhất; nếu có sét thì dừng ở SSR, sét đánh rồi mới thành UR */
  const uCol=t=>Math.floor(t*12)%2?T.UR.c:T.UR.c2;
  function starCol(t){if(t<1.1)return'#FDE047';const p=(t-1.1)/.6;let i;
   if(bolt){if(p>=.6)return uCol(t);i=Math.min(3,Math.floor(p/.55*4))}
   else i=Math.min(topIdx,Math.floor(p/.8*(topIdx+1)));
   return LAD[i]==='UR'?uCol(t):T[LAD[i]].c}
  function frame(now){if(done)return;const t=Math.max(0,(now-t0s)/1000);
   g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
   let sx=0,sy=0;if(t>=1.7&&t<2.2){const k=14*(1-(t-1.7)/.5),s=Math.floor(t*60);sx=Math.round((rng(s)-.5)*2*k);sy=Math.round((rng(s+99)-.5)*2*k)}   /* shakeIntensity 14px giảm dần */
   g.save();g.translate(sx,sy);
   scene(g,t);
   /* FRAME 01 (0–0.4s): hai vòng elip ngược chiều + 24 hạt hội tụ về (W/2,H*0.62) */
   g.globalAlpha=clamp(t/.4,0,1)*clamp((.9-t)/.3,0,1);ring(CX,CY,76,24,Math.floor(t*14),'#7c5cff',90);ring(CX,CY,50,15,-Math.floor(t*14),'#38bdf8',64);
   if(t<1.7)Rc(CX-2,CY-2,4,4,'#fff');g.globalAlpha=1;
   if(t<.5){if(!fl.a){fl.a=1;sfxp(220,.3,'sine',.05)}
    for(let i=0;i<24;i++){const r0=110+(i%3)*12,k=1-clamp(t/.4,0,1),an=i/24*6.2832+t*2;Rc(CX+Math.cos(an)*r0*k,CY+Math.sin(an)*r0*k*.32,2,2,i%2?'#fff':'#7dd3fc')}}
   /* FRAME 02 (0.4–1.1s): sao băng easeInCubic + vệt đuôi 3 lớp; FRAME 03 (1.1–1.7s): đổi màu theo bậc / sét */
   if(t>=.4&&t<1.85){const ty=CY-60;let x=CX,y=ty;
    if(t<1.1){const e=easeInCubic((t-.4)/.7);x=-10+(CX+10)*e;y=-10+(ty+10)*e;
     for(let j=1;j<=18;j++){const pe=Math.max(0,e-j*.028),px=-10+(CX+10)*pe,py=-10+(ty+10)*pe,sz=Math.max(1,5-(j>>2));
      g.globalAlpha=1-j/22;Rc(px-sz/2,py-sz/2,sz,sz,j<6?'#fff':j<12?'#a5b4fc':'#6366f1');
      if(j%3===0)Rc(px+(rng(j*7+Math.floor(t*18))-.5)*14,py+(rng(j+3)-.2)*12,1,1,'#fde047')}g.globalAlpha=1}
    else if(t<1.7)y=ty+Math.round(Math.sin(t*30));
    else y=ty+60*clamp((t-1.7)/.15,0,1);
    g.globalAlpha=.55;Rc(x-10,y-6,20,12,'#1b1650');Rc(x-6,y-10,12,20,'#1b1650');g.globalAlpha=1;
    star(Math.round(x),Math.round(y),starCol(t));
    if(bolt&&t>=1.43&&t<1.5){for(let i=0;i<8;i++)Rc(x+((i%2)?12:-12)*(1-i/8)-1,y*i/8,3,Math.ceil(y/8)+2,'#fff');g.globalAlpha=.35;Rc(0,0,W,H,'#fff');g.globalAlpha=1}}
   /* FRAME 04 (1.7–2.2s): 3 vòng sóng xung kích + 120 hạt pixel (flash trắng vẽ ở dưới) */
   if(t>=1.7){const e=t-1.7;if(!fl.b){fl.b=1;sfxp(70,.35,'sawtooth',.09)}
    for(let r=0;r<3;r++){const p=clamp((e-r*.07)/.4,0,1);if(p>0&&p<1){g.globalAlpha=1-p;const rad=p*(95+r*38);ring(CX,CY,rad,rad*.34,0,r===1?'#fff':TC,Math.max(40,Math.floor(rad*1.6)));g.globalAlpha=1}}
    if(e<1.2)for(let i=0;i<120;i++){const an=rng(i)*6.2832,sp=30+rng(i+500)*120;g.globalAlpha=clamp(1-e/1.2,0,1);Rc(CX+Math.cos(an)*sp*e,CY+Math.sin(an)*sp*e*.55-70*e+150*e*e,2,2,i%3?TC:i%2?'#fff':'#fde047')}g.globalAlpha=1}
   if(t>=2.2){if(idx<0&&!sum){idx=0;ot=performance.now()}if(sum)grid(age());else card(age())}
   g.restore();
   /* flash trắng rgba(255,255,255,0.9) trong 120ms rồi tan nhanh */
   g.setTransform(1,0,0,1,0,0);
   if(t>=1.7&&t<1.82){g.globalAlpha=.9;Rc(0,0,W,H,'#fff')}else if(t>=1.82&&t<1.95){g.globalAlpha=.9*(1-(t-1.82)/.13);Rc(0,0,W,H,'#fff')}
   g.globalAlpha=1;
   raf=requestAnimationFrame(frame)}
  raf=requestAnimationFrame(frame)}
 return{cfg:CFG,pull,play,ssrRate,stars:STARS}
})();
