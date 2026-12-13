'use strict';
/* --- biến hình 5.0: MỖI LẦN biến hình đều hồi đầy máu (trước đây chỉ 1 lần/trận nên các lần sau không đầy) --- */
function duoP(f){const b=f.base||f.c;return b.duo?G.f.find(x=>x!==f&&x.tm===f.tm&&!x.sum&&x.hp>0&&x.st!=='ko'&&(x.base||x.c).id===b.duo):null}
function ssOn(f){f.base=f.base||f.c;const a=CHX[f.base.id+'_x'];if(!a)return;f.c=a;f.ss=1;f.fl=8;G.sh=Math.max(G.sh,8);txt(f.x,f.y-100,'LINK SS3','#ffd24a');txt(f.x,f.y-118,'Nhấn G: ULTI ĐÔI','#fff');fxp(f.x,f.y-36,40,'#ffd24a',6,34,3,-.04);sfx(260,.35,'sawtooth',.1,700)}
function ssOff(f){f.c=f.base;f.ss=0;f.fl=4;txt(f.x,f.y-100,'HẾT LINK','#fff');fxp(f.x,f.y-30,14,'#9ab',3,20)}
function xform(f){f.c=CHX[(f.base&&f.base.id)+'_x']||CHX.tohka_x;f.tfT=900;f.tg=0;f.cd=[0,0,0];f.fl=6;f.sl=0;f.lock=0;f.rev=0;
 f.hp=f.c.hp;f.dh=f.hp;f.dmgT=0;txt(f.x,f.y-104,'HỒI ĐẦY MÁU','#7dffb0')
 txt(f.x,f.y-92,'DẠNG TỐI THƯỢNG',f.c.col);fxp(f.x,f.y-40,30,f.c.col,5,30);G.sh=Math.max(G.sh,6);sfx(300,.5,'sine',.14,600)}
function revert(f){f.c=f.base;f.hp=Math.min(f.hp,f.c.hp);f.dh=Math.min(f.dh,f.c.hp);f.tfT=0;f.tg=40;f.cd=[0,0,0];txt(f.x,f.y-92,'VỀ DẠNG THƯỜNG','#fff');fxp(f.x,f.y-40,16,'#b58cff',3,20)}

function enUp(){for(const e of G.en){e.t++;const o=e.o,d=opp(o);
 if(e.k==='a'){if(e.track&&e.t<e.w-24)e.x=lp(e.x,d.x+(e.off||0),.2);
  if(e.t>=e.w&&e.t<e.w+e.a){const hit=e.tick?(e.t-e.w)%e.tick===0:e.t===e.w,inb=Math.abs(d.x-e.x)<e.r&&d.y>GY-e.h;if(e.slow&&inb&&d.c.id!=='tohka_x')d.sl=Math.max(d.sl,6);if(hit&&inb)dmg(o,d,e.m,d.x,d.y-34);if(e.t===e.w){G.sh=Math.max(G.sh,e.pillar||e.gs?10:4);sfx(90,.3,'sawtooth',.16,-40);if(e.gs){sfx(60,.5,'sawtooth',.2,-30);G.en.push({k:'r',o:e.o,x:e.x,t:0,r:8,life:34,m:RM,hd:1})}}}}
 else if(e.k==='c'){e.fc=d.x>=e.x?1:-1;if(e.t%e.iv===e.iv-16)e.pre=16;if(e.pre>0&&--e.pre===0){G.pj.push({o,x:e.x+e.fc*20,y:GY-33,vx:(e.bv||11)*e.fc,w:e.bw||26,h:e.bh||10,life:70,m:e.m,t:e.bt||'tbul',col:o.c.col,ph:0,hd:{}});sfx(500,.06,'square',.06,200)}}
 else if(e.k==='b'){if(e.t<e.w-24){e.tx=lp(e.tx,d.x,.2);e.ty=lp(e.ty,d.y-34,.2)}e.x=e.tx;if(e.t===e.w){const px=d.x-e.tx,py=d.y-34-e.ty;if(Math.abs(px*Math.sin(e.ang)-py*Math.cos(e.ang))<e.r)dmg(o,d,e.m,d.x,d.y-34);G.sh=Math.max(G.sh,10);sfx(90,.3,'sawtooth',.16,-40)}}
 else if(e.k==='r'){e.r+=3.2;if(!e.hd&&d.y>=GY-4&&Math.abs(Math.abs(d.x-e.x)-e.r)<16){e.hd=1;dmg(o,d,e.m,d.x,d.y-30)}}}
 G.en=G.en.filter(e=>e.t<(e.life||(e.w||0)+(e.a||0)+10))}

/* ================= INPUT ================= */
const K={},T={};let G=null;
addEventListener('keydown',e=>{K[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault();if((e.code==='Escape'||e.code==='KeyP')&&G&&document.body.classList.contains('battle'))pauseG()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
let padOK=true;const pads=()=>{if(!padOK)return[];try{return[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean)}catch(e){padOK=false;return[]}};
function padIn(p){if(!p)return{};const b=i=>p.buttons[i]&&p.buttons[i].pressed,ax=p.axes[0]||0,ay=p.axes[1]||0;return{l:ax<-.4||b(14),r:ax>.4||b(15),u:ay<-.6||b(12)||b(0),b:b(4)||ay>.6||b(13),a:b(2),s1:b(3),s2:b(1),s3:b(6),dg:b(5),ult:b(7),tf:b(8)}}
function rd(i){const p2=G.mode==='2p',k=K,pd=pads(),o=i?{l:k.ArrowLeft,r:k.ArrowRight,u:k.ArrowUp,b:k.ArrowDown,a:k.Period,s1:k.Slash,s2:k.Comma,s3:k.Quote,dg:k.KeyM,ult:k.KeyN,tf:k.KeyB,lk:k.KeyV}:
 {l:k.KeyA||(!p2&&k.ArrowLeft)||T.l,r:k.KeyD||(!p2&&k.ArrowRight)||T.r,u:k.KeyW||(!p2&&(k.ArrowUp||k.Space))||T.u,b:k.KeyS||(!p2&&k.ArrowDown)||T.b,a:k.KeyJ||T.a,s1:k.KeyK||T.s1,s2:k.KeyL||T.s2,s3:k.KeyO||T.s3,dg:k.KeyU||T.dg,ult:k.KeyI||T.ult,tf:k.KeyH||T.tf,lk:k.KeyG||T.lk};
 const q=padIn(pd[i]);for(const x in q)if(q[x])o[x]=1;return o}
function bindB(id,key){const e=$('#'+id);e.addEventListener('pointerdown',v=>{v.preventDefault();e.setPointerCapture(v.pointerId);T[key]=1;e.classList.add('on');if(S.vib&&navigator.vibrate)navigator.vibrate(6)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>e.addEventListener(n,()=>{T[key]=0;e.classList.remove('on')}))}
[['ba','a'],['b1','s1'],['b2','s2'],['b3','s3'],['bd','dg'],['bu','ult'],['bl','l'],['br','r'],['bj','u'],['bg','b'],['btf','tf'],['btl','lk']].forEach(a=>bindB(...a));

if(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window)document.body.classList.add('coarse');

/* ================= COMBAT ENGINE ================= */
const cam={x:WW/2,z:1},SCL=[1,.9,.8,.7,.6,.5,.4,.3];
const mkF=(c,x,face,idx,ai)=>({c,base:c,tg:0,tfT:0,x,y:GY,vx:0,vy:0,face,hp:c.hp,dh:c.hp,m:0,st:'idle',t:0,mv:null,mn:'',mf:0,hs:0,bs:0,inv:0,cmb:0,cmbT:0,cd:[0,0,0],hi:[],sl:0,mark:0,mk:0,gt:0,obs:0,haste:0,rev:0,lock:0,sync:0,buf:{},prev:{},fl:0,idx,tm:idx&1,ai,hit:false,hd:false,dmgT:0,gh:[]});
const foes=f=>G.f.filter(x=>x.tm!==f.tm);
function opp(f){let b=null,bd=1e9;for(const x of G.f){if(x.tm===f.tm||x.st==='ko')continue;const d=Math.abs(x.x-f.x);if(d<bd){bd=d;b=x}}return b||G.f.find(x=>x.tm!==f.tm)}
const KS=1.3,hurt=d=>d.shr>0?[d.x-7,d.y-40,14,40]:[d.x-11,d.y-62,22,62],ov=(a,b)=>a[0]<b[0]+b[2]&&b[0]<a[0]+a[2]&&a[1]<b[1]+b[3]&&b[1]<a[1]+a[3];
const bx=(f,b)=>[f.face>0?f.x+b[0]*KS:f.x-(b[0]+b[2])*KS,f.y+b[1]*KS,b[2]*KS,b[3]*KS];
function fxp(x,y,n,col,sp,life,sz=2,gr=.1){if(S.low)n=Math.ceil(n*.4);for(let i=0;i<n&&G.pt.length<(S.low?140:420);i++){const a=R()*6.28,v=sp*(.3+R());G.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:life*(.6+R()*.4),ml:life,c:col,s:sz,g:gr})}}
const txt=(x,y,s,c)=>G.tx.push({x,y,s,c,l:50});
function go(f,n){const base=f.c.mv[n];let m=base;if(m.rnd){m=m.rnd[(R()*m.rnd.length)|0];txt(f.x,f.y-92,m.nm,f.c.col)}if(base.en)f.m=Math.min(100,f.m+base.en);f.mv=m;f.mn=n;f.mf=0;f.st='atk';f.hd=false;f.hit=false;f.vx=0;if(n==='s1')f.cd[0]=(base.door&&f.dr&&f.dr.t>0)?base.cd2:base.cd;if(n==='s2')f.cd[1]=base.cd;if(n==='s3')f.cd[2]=base.cd;sfx(260,.06,'square',.06,200)}
function dmg(a,d,m,px,py){
 if(d.st==='ko')return 0;
 const ccI=d.c.id==='tohka_x';
 if(d.inv>0){if(d.st==='dg'&&d.c.dodge==='photo'&&d.sync<=0){d.sync=240;d.m=Math.min(100,d.m+15);txt(d.x,d.y-78,'PHOTO SYNC!',d.c.col);sfx(900,.15,'sine',.1)}return 0}
 const front=(a.x-d.x)*d.face>0;
 if(d.st==='gd'&&d.c.id==='qiaoling'&&d.gt<=9&&front&&d.y>=GY-1){a.st='hit';a.hs=26;a.mv=null;a.vx=-a.face*3;a.fl=3;a.hit=a.hd=true;d.fl=2;d.m=Math.min(100,d.m+12);d.inv=10;G.hs=8;G.sh=Math.max(G.sh,5);fxp(px,py,16,'#ffffff',4,16);txt(px,py-18,'PARRY!','#ffd0ec');sfx(1200,.1,'triangle',.12,300);G.sp.push({n:'q_burst',x:px,y:py,w:46,l:14,ml:14,rot:0});return 1}
 if((d.st==='gd'||d.st==='bk')&&front&&d.y>=GY-1&&!m.ub){d.st='bk';d.bs=ccI?0:m.bs;d.vx=a.face*(m.kb[0]*.6+1);d.hp=Math.max(1,d.hp-Math.round(m.d*.08));d.fl=2;a.hit=a.hd=true;G.hs=Math.min(m.hsp,5);fxp(px,py,8,'#9cc8ff',2,14);txt(px,py-14,'GUARD','#9cc8ff');a.m=Math.min(100,a.m+5);d.m=Math.min(100,d.m+3);sfx(180,.08,'triangle',.12);return 1}
 d.st==='hit'||d.hs>0||(ccI&&a.cmbT>0)?a.cmb++:a.cmb=1;a.cmbT=100;
 const s=SCL[Math.min(a.cmb-1,7)],dm=Math.round(m.d*s*(a.sync>0?1.25:1)*(a.c.id==='tianchen'&&d.mark>0?1.15:1)*(d.shr>0?.6:1)*(a.pw>0?1.7:1)*(a.lnk>0?1.25:1)*(a.duo?1.1:1));d.hp-=dm;if(a.pw>0){a.pw=0;a.pwT=0;txt(a.x,a.y-92,'POWER ×1.7','#ffe27a')}d.dmgT=36;
 if(ccI){if(G.t-(d.ccL||-99)>50){d.ccL=G.t;txt(d.x,d.y-96,'MIỄN KHỐNG CHẾ','#e6b0ff')}}else{d.st='hit';d.hs=Math.round(m.hs*Math.max(.55,s));d.mv=null;d.vx=a.face*m.kb[0];if(m.kb[1]<0){d.vy=m.kb[1];d.y-=1}else if(d.y<GY)d.vy=-2;d.fl=m.rehit?1:4}
 a.hit=a.hd=true;a.m=Math.min(100,a.m+dm*.12*(a.duo?1.4:1));d.m=Math.min(100,d.m+dm*.08);if(a.c.tf===1)a.tg=Math.min(100,a.tg+dm*.15);if(d.c.tf===1)d.tg=Math.min(100,d.tg+dm*.1);
 G.hs=ccI?Math.min(m.hsp,2):m.hsp;G.sh=Math.max(G.sh,m.sh*2.4);fxp(px,py,14+m.sh*4,a.c.col,3+m.sh,18+m.sh*3,2,.12);fxp(px,py,6,'#fff',4,10,1,0);G.rg.push({x:px,y:py,r:2,c:a.c.col});
 if(m.fx==='slow'&&!ccI)d.sl=m.fxT||200;if(m.fx==='mark'||a.c.id==='tianchen'){d.mark=360;if(a.c.id==='tianchen')d.mk=Math.min(3,(d.mk||0)+1);if(!m.rehit||d.mk<2)txt(d.x,d.y-78,a.c.id==='tianchen'?'DẤU ẤN ×'+d.mk:'LINKED',a.c.col)}
 if(m.fx==='ctl'&&d.mk>0&&!ccI){d.rev=120+d.mk*50;txt(d.x,d.y-94,'ĐẢO HƯỚNG!','#ff5c7c');d.mk=0;d.mark=0}
 if(m.fx==='lock'&&!ccI){if(d.lock<=0)txt(d.x,d.y-94,'KHÓA KỸ NĂNG!','#ff5c7c');d.lock=m.lockT||260}
 if(m.cdr){a.cd=[a.cd[0]>>1,a.cd[1]>>1,a.cd[2]>>1];txt(a.x,a.y-94,'CHỈ DẪN: HỒI KỸ NĂNG','#cfe6ff')}
 if(JKI[a.c.id]||OLDI[a.c.id]||(NEWA[a.c.id]&&a.mn&&a.mn[0]==='a'))(G.jh||(G.jh=[])).push({x:px,y:py,id:a.c.id,k:a.mn,sh:m.sh,l:16,ml:16,s:R()*99});else G.sp.push({n:(FXM[a.c.id]||{}).h||'b_shatter',x:px,y:py,w:20+m.sh*7,l:12,ml:12,rot:R()*6.28});
 if(a.cmb>1)G.cb[a.idx]={n:a.cmb,t:90,d:(G.cb[a.idx]&&G.cb[a.idx].d||0)+dm};else G.cb[a.idx]={n:1,t:0,d:dm};
 sfx(110+m.sh*30,.1,'sawtooth',.14,-60);if(S.vib&&navigator.vibrate&&m.sh>2)navigator.vibrate(15);
 if(d.hp<=0&&G.mode==='tr')d.hp=1;if(d.hp<=0){d.hp=0;d.st='ko';d.vy=-5;d.vx=a.face*5;d.y-=1;G.sh=14;if(!d.sum&&!G.f.some(x=>x.tm===d.tm&&x.hp>0&&!x.sum)){G.slo=75;endR(a.tm,'K.O.')}}return 2}
function endR(w,s){if(G.ph!=='fight')return;G.ph='ko';G.pc=0;G.msg=s;G.rw=w;if(w>=0)G.w[w]++}
function shoot(f,m,i){const p=m.pr;G.pj.push({o:f,x:f.x+f.face*28,y:f.y+p.y*KS+((m.pn||1)>1&&!m.stream?(i-2)*12:0),vx:p.vx*f.face,w:p.w*KS,h:p.h*KS,life:p.life,m,t:p.t,col:f.c.col,ph:R()*6,hd:{}})}
function aiIn(f,o){const I={},c=f.c,mv=c.mv,d=o.x-f.x,ad=Math.abs(d),tw=d>0?'r':'l',aw=d>0?'l':'r',A=f.A||(f.A={t:0,pc:{},rc:0,resp:null,rt:0,mode:'n',mt:0});A.t++;
 for(const k in A.pc)if(A.pc[k]>0)A.pc[k]--;
 const press=(k,gap)=>{if((A.pc[k]||0)<=0){I[k]=1;A.pc[k]=gap||8}};
 const idx={s1:0,s2:1,s3:2},ready=k=>mv[k]&&f.cd[idx[k]]<=0;
 const reach=k=>{const m=mv[k];if(!m)return 0;if(m.bx)return(m.bx[0]+m.bx[2])*KS;if(m.pr)return 300;return 0};
 const isPr=k=>!!(mv[k]&&mv[k].pr),a1r=reach('a1')+8,prN=['s1','s2','s3'].filter(isPr).length,zoner=prN>=2&&a1r<56;
 const grounded=f.y>=GY-1,busy=f.st==='atk'||f.st==='hit'||f.st==='ko'||f.st==='dg';
 if(o.st==='ko'||G.ph!=='fight')return I;
 // ---- nhận diện nguy hiểm (có độ trễ phản xạ) ----
 let th=0;if(o.st==='atk'&&o.mv){const m=o.mv;if(m.bx){const r=bx(o,m.bx),ex=[r[0]-16,r[1]-6,r[2]+32,r[3]+12];if(ov(ex,hurt(f))&&o.mf<m.su+m.ac+2)th=2}else if((m.pr||m.ev||m.tp)&&o.mf<=m.su+2&&ad<240)th=1}
 for(const p of G.pj){if(p.o.tm===f.tm)continue;const dx=f.x-p.x;if(dx*p.vx>0&&Math.abs(dx)<120&&Math.abs(p.y-(f.y-30))<44){th=3;break}}
 for(const e of G.en){if(e.o.tm===f.tm||e.k!=='a')continue;if(Math.abs(e.x-f.x)<(e.r||40)+14&&e.t>=e.w-26&&e.t<e.w+e.a+4){A.esc=Math.sign(f.x-e.x)||1;th=4;break}}
 if(th&&!A.rc&&!A.resp){A.rc=2+((R()*9)|0)}
 if(A.rc>0&&--A.rc===0&&th){const r=R();A.resp=th===4?'run':th===3?(r<.4?'jump':r<.75?'block':'dodge'):th===2?(r<.5?'block':r<.78?'dodge':'trade'):(r<.5?'block':'dodge');A.rt=12+((R()*10)|0)}
 if(A.resp){if(--A.rt<=0||(!th&&A.rt<6))A.resp=null}
 if(A.resp&&!busy){const r=A.resp;
  if(r==='block'&&grounded)I.b=1;
  else if(r==='dodge')press('dg',20),I[aw]=1;
  else if(r==='jump'&&grounded)press('u',30),I[tw]=1;
  else if(r==='run')I[A.esc>0?'r':'l']=1;
  if(r!=='trade')return I}
 // ---- chuyển đổi dạng / ulti ----
 if(c.tf===1&&f.tg>=100&&(f.hp<c.hp*.62||R()<.012))press('tf',40);if(c.mv.lk&&f.duo&&f.m>=100){const pt=duoP(f);if(pt&&pt.m>=100&&R()<.02)press('lk',40)}
 if(f.m>=100&&ad<(zoner?320:150)&&(!busy||f.st==='idle')&&R()<.06)I.ult=1;
 // ---- góc map ----
 const wl=G.st.bl||16,wr=G.st.br||WW-16,cornered=(f.x<wl+34&&d<0)||(f.x>wr-34&&d>0);
 if(cornered&&ad<80&&!busy&&R()<.05)press('dg',24);
 // ---- chọn ý định theo cự ly ----
 if(--A.mt<=0){A.mt=8+((R()*14)|0);const r=R();
  if(zoner)A.mode=ad<115?(r<.7?'back':'atk'):ad<215?(r<.8?'zone':'hold'):'in';
  else A.mode=ad<=a1r?(r<.78?'atk':r<.9?'back':'hold'):ad<a1r+90?(r<.6?'in':r<.85?'zone':'hold'):'in'}
 const m=A.mode;
 if(m==='in'||m==='atk'&&ad>a1r)I[tw]=1;
 else if(m==='back')I[aw]=1;
 // ---- tung chiêu ----
 const skills=['s1','s2','s3'].filter(ready);
 if(skills.length&&!busy||skills.length&&f.st==='atk'&&f.hit){
  for(const k of skills){const rc=reach(k),pr=isPr(k),dash=mv[k].mvx>=5||mv[k].tp;
   const inR=pr?ad>70&&ad<rc&&Math.abs(o.y-f.y)<70:ad<=rc+(dash?50:6);
   if(inR&&R()<(pr?.07:.1)){press(k,12);break}}}
 // ---- đòn thường / combo ----
 if(ad<=a1r+4&&(f.st==='idle'||f.st==='atk'&&f.hit)){if((A.t%46)<30&&m!=='hold')press('a',6)}
 else if(zoner&&ad<140&&f.st==='idle'&&R()<.05)press('a',8);
 // ---- nhảy ép / chống nhảy ----
 if(grounded&&m==='in'&&ad>120&&ad<200&&R()<.012)press('u',40);
 if(o.y<GY-30&&ad<90&&grounded&&!busy&&R()<.2)I.b=1;
 return I}

function up(f,o){
 const I=G.ph==='fight'?(f.ai?aiIn(f,o):(G.mode==='tr'&&f.idx===1?{}:rd(f.idx))):{};
 if(f.sl>0){f.sl--;if(G.t&1){f.t++;return}}
 for(const k in I)if(I[k]&&!f.prev[k])f.buf[k]=7;for(const k in f.buf)if(f.buf[k]>0)f.buf[k]--;f.prev=I;if(f.lock>0){f.lock--;f.buf.s1=f.buf.s2=f.buf.s3=f.buf.ult=0}if(f.rev>0){f.rev--;const tl=I.l;I.l=I.r;I.r=tl}
 f.t++;f.duo=!!duoP(f);if(f.duo&&!f.ss&&f.c===f.base&&CHX[f.base.id+'_x'])ssOn(f);else if(!f.duo&&f.ss)ssOff(f);if(f.ss&&G.t%5===0)fxp(f.x,f.y-32,1,'#ffd24a',1.8,16,2,-.05);if(f.lnk>0){f.lnk--;if(G.t%6===0)fxp(f.x,f.y-30,1,'#ffe27a',1.6,14,2,-.05)}if(f.tfT>0&&--f.tfT===0)revert(f);if(f.st==='gd')f.gt++;else f.gt=0;if(f.obs>0)f.obs--;if(f.haste>0){f.haste--;if(f.cd[0]>0)f.cd[0]--;if(f.cd[0]>0)f.cd[0]--;if(f.cd[1]>0)f.cd[1]--;if(f.cd[1]>0)f.cd[1]--;if(f.cd[2]>0)f.cd[2]--}if(f.inv>0)f.inv--;if(f.sync>0)f.sync--;if(f.mark>0)f.mark--;if(f.fl>0)f.fl--;f.cd[0]>0&&f.cd[0]--;f.cd[1]>0&&f.cd[1]--;f.cd[2]>0&&f.cd[2]--;if(f.shr>0)f.shr--;if(f.pwT>0&&--f.pwT===0)f.pw=0;if(f.dr&&f.dr.t>0)f.dr.t--;if(G.t%3===0){f.hi.push(f.x);if(f.hi.length>60)f.hi.shift()}if(f.dmgT>0)f.dmgT--;else if(f.dh>f.hp)f.dh=Math.max(f.hp,f.dh-5);
 if(f.cmbT>0&&--f.cmbT===0)f.cmb=0;
 const gnd=f.y>=GY&&f.vy>=0,b=f.buf,c=f.c;
 if(f.st==='atk'){const m=f.mv,n=++f.mf;if(n===1){if(m.haste){f.haste=m.haste;f.cd=[0,0,0];txt(f.x,f.y-90,'HỒI KỸ NĂNG ×3',f.c.col)}if(m.obs){f.obs=240;txt(f.x,f.y-90,'QUAN SÁT',f.c.col)}}
  if(m.mvx){if(n>=m.su&&n<m.su+m.ac)f.vx=m.mvx*f.face;else if(n>=m.su+m.ac)f.vx*=.8}
  if(m.inv&&n<=m.inv)f.inv=2;if(m.ev)dalTick(f,o,m,n);
   if(n===m.su){if(m.ev)dalEv(f,o,m);if(m.door)doorUse(f,o);if(m.fly){f.vy=-9;f.y-=1;f.vx=2.4*f.face}if(m.hop){f.vy=-5;f.y-=1;f.vx=-8*f.face}if(m.rew)rewind(f);if(m.shr){f.shr=m.shr;txt(f.x,f.y-90,'THU NHỎ',c.col)}if(m.calm){f.pw=1;f.pwT=480;f.m=Math.min(100,f.m+25);txt(f.x,f.y-90,'BÌNH TĨNH · POWER',c.col)}}
  if(m.tp&&n===m.su-1){f.x=o.mark>0?o.x-o.face*44:f.x+f.face*115;f.x=cl(f.x,16,WW-16);f.face=o.x>=f.x?1:-1;fxp(f.x,f.y-24,16,c.col,3,20);sfx(700,.12,'sine',.1,-400)}
  if(m.pr)for(let i=0;i<(m.pn||1);i++)if(n===m.su+i*(m.pg||0))shoot(f,m,i);
  if(m.bx&&n>=m.su&&n<m.su+m.ac){if(m.rehit&&(n-m.su)%m.rehit===0)f.hd=false;if(m.fin&&n===m.su+m.ac-1)f.hd=false;
   if(!f.hd){let mm=m;if(m.fin&&n===m.su+m.ac-1)mm={...m,...m.fin};const b2=bx(f,m.bx);for(const e of foes(f))if(ov(b2,hurt(e)))dmg(f,e,mm,b2[0]+b2[2]/2,b2[1]+b2[3]/2)}}
  if(f.hit&&n>=m.su&&n<m.su+m.ac+m.rc-3&&f.mn[0]==='a'){
   if(m.nx&&b.a>0){b.a=0;go(f,m.nx);return}
   if(b.s1>0&&f.cd[0]<=0){b.s1=0;go(f,'s1');return}if(b.s2>0&&f.cd[1]<=0){b.s2=0;go(f,'s2');return}if(b.s3>0&&f.cd[2]<=0&&f.c.mv.s3){b.s3=0;go(f,'s3');return}}
  if(f.c.id==='tohka_x'&&f.dmgT>0&&n>=m.su+m.ac&&f.mn!=='tf'&&f.mn!=='ult'){if(b.s1>0&&f.cd[0]<=0&&f.mn!=='s1'){b.s1=0;go(f,'s1');return}if(b.s2>0&&f.cd[1]<=0&&f.mn!=='s2'){b.s2=0;go(f,'s2');return}if(b.s3>0&&f.cd[2]<=0&&f.mn!=='s3'){b.s3=0;go(f,'s3');return}}
  if(n>=m.su+m.ac+m.rc){f.st='idle';f.mv=null}}
 else if(f.st==='hit'){if(f.hs>0)f.hs--;if(f.hs<=0&&gnd)f.st='idle';if(gnd)f.vx*=.82}
 else if(f.st==='bk'){if(--f.bs<=0)f.st='idle';f.vx*=.8}
 else if(f.st==='ko'){if(gnd)f.vx*=.85}
 else if(f.st==='dg'){if(--f.bs<=0)f.st='idle';f.vx*=.92}
 else{ // điều khiển tự do
  if(gnd){f.face=o.x>=f.x?1:-1;
   if(b.lk>0&&c.mv.lk){b.lk=0;const pt=f.duo?duoP(f):null,pv=!f.duo&&typeof RE!=='undefined'&&RE.on;if(f.m>=100&&(pv||(pt&&pt.m>=100&&pt.st!=='hit'&&pt.st!=='ko'&&pt.st!=='bk'))){f.m=0;f.inv=999;if(pt){pt.m=0;pt.inv=999;pt.st='idle'}G.cine={f,t:0,dur:48,n:'LINK ULTIMATE · ETERNAL LINK',k:'lk',pt};f.st='idle';return}}
 if(b.tf>0&&c.tf===1&&f.tg>=100){b.tf=0;go(f,'tf');return}if(b.ult>0&&f.m>=100){b.ult=0;f.m=0;f.inv=999;G.cine={f,t:0,dur:34,n:c.mv.ult.nm};f.st='idle';return}
   if(b.s1>0&&f.cd[0]<=0){b.s1=0;go(f,'s1')}else if(b.s2>0&&f.cd[1]<=0){b.s2=0;go(f,'s2')}else if(b.s3>0&&f.cd[2]<=0&&c.mv.s3){b.s3=0;go(f,'s3')}
   else if(b.a>0){b.a=0;go(f,'a1')}
   else if(b.dg>0){b.dg=0;f.st='dg';f.bs=20;f.inv=13;f.vx=(I.l?-1:I.r?1:-f.face)*4.2;f.gh=[];sfx(500,.1,'sine',.08,-250)}
   else if(b.u>0){b.u=0;f.vy=-c.jmp;f.y-=1}
   else if(I.b){f.st='gd';f.vx=0}
   else{f.st='idle';f.vx=I.l?-c.spd*(f.shr>0?1.3:1):I.r?c.spd*(f.shr>0?1.3:1):0;if(f.sl>0)f.vx*=.5}}
  else{ if(b.a>0&&f.hs<=0&&!f.airA){b.a=0;f.airA=1;go(f,'a1')} f.vx=lp(f.vx,I.l?-c.spd*(f.shr>0?1.3:1):I.r?c.spd*(f.shr>0?1.3:1):f.vx,.1)}}
 if((f.st==='dg'||(f.st==='atk'&&f.mv&&f.mv.mvx>=5&&f.mf>=f.mv.su&&f.mf<=f.mv.su+f.mv.ac+3))&&G.t%2===0&&!S.low){f.gh.push({x:f.x,y:f.y,fc:f.face,s:sprF(f),a:.5});if(f.gh.length>5)f.gh.shift()}
 if(f.y<GY||f.vy<0)f.vy+=.42;f.x+=f.vx;f.y+=f.vy;if(f.y>=GY&&f.vy>=0){if(f.y>GY&&f.vy>2)fxp(f.x,GY,6,'#ccc',1.5,14,2,0);f.y=GY;f.vy=0;f.airA=0;if(f.wl){f.wl=0;G.en.push({k:'r',o:f,x:f.x,t:0,r:6,life:34,m:RM,hd:0});G.sh=Math.max(G.sh,5);sfx(120,.3,'sawtooth',.15,-60)}if(f.st==='atk'&&!f.mv.mvx)f.vx*=.6}
 f.x=cl(f.x,G.st.bl||16,G.st.br||WW-16)}
function step(){if(!G)return;G.t++;G.sh*=.86;for(const r of G.rg){r.r+=3;}G.rg=G.rg.filter(r=>r.r<34);
 if(G.cine){const c=G.cine;c.t++;if(c.t>=c.dur){G.cine=null;c.f.inv=0;go(c.f,c.k||'ult');if(c.pt){c.pt.inv=0;go(c.pt,'lk')}fxp(c.f.x,c.f.y-24,30,c.f.c.col,5,30)}else if(c.t%4===0)fxp(c.f.x,c.f.y-24,3,c.f.c.col,3,20);partUp();return}
 if(G.hs>0){G.hs--;return}
 if(G.slo>0){G.slo--;if(G.t&1)return}
 if(G.ph==='intro'&&++G.pc>110)G.ph='fight';
 if(G.ph==='fight'&&--G.tm<=0){const th=t=>G.f.filter(x=>x.tm===t&&!x.sum).reduce((q,x)=>q+x.hp,0),ha=th(0),hb=th(1);endR(ha===hb?-1:ha>hb?0:1,'TIME UP')}
 if(G.ph==='ko'&&++G.pc>170){if(G.rw>=0&&G.w[G.rw]>=2)endM();else newR()}
 for(let i=G.f.length-1;i>=0;i--){const s=G.f[i];if(!s.sum)continue;if(G.ph==='fight'&&s.st!=='ko'&&s.life>0)s.life--;if(G.ph!=='fight'||s.life<=0||s.own.st==='ko'||(s.st==='ko'&&++s.kt>50)){fxp(s.x,s.y-40,20,'#9cd8ff',4,26,2,0);G.sp.push({n:'d_ring',x:s.x,y:s.y-30,w:50,l:16,ml:16,rot:0});G.f.splice(i,1)}}
 const[a,b]=G.f;for(const f of G.f)up(f,opp(f)||f);if(G.mode==='tr'){G.tm=5940;for(const f of G.f){if(f.st==='idle'&&f.hp<f.c.hp){f.hp=Math.min(f.c.hp,f.hp+4);f.dh=f.hp}if(f.m<100&&G.t%(G.f.length>2?5:20)===0)f.m++;if(f.c.tf===1&&f.tg<100&&G.t%20===0)f.tg+=2}}
 for(let i=0;i<G.f.length;i++)for(let j=i+1;j<G.f.length;j++){const a2=G.f[i],b2=G.f[j],dx=b2.x-a2.x;if(a2.tm!==b2.tm&&Math.abs(dx)<26&&a2.inv<5&&b2.inv<5&&a2.st!=='ko'&&b2.st!=='ko'){const p=(26-Math.abs(dx))/2*(dx>=0?1:-1);a2.x=cl(a2.x-p,16,WW-16);b2.x=cl(b2.x+p,16,WW-16)}}
 for(let i=0;i<2;i++){const c=G.cb[i];if(c&&c.t>0)c.t--}
 for(const p of G.pj){p.x+=p.vx;p.life--;const bb=[p.x-p.w/2,p.y-p.h/2,p.w,p.h];
  if(G.t%3===0)fxp(p.x,p.y,1,p.col,.6,14,2,0);
  if(p.m.pierce){if(G.t%6===0)p.hd={}}
  for(const d of foes(p.o)){if(!p.hd[d.idx]&&ov(bb,hurt(d))){const r=dmg(p.o,d,p.m,p.x,p.y);if(r||p.m.pierce){p.hd[d.idx]=1;if(!p.m.pierce){p.life=0;break}}}}
  if(p.x<-40||p.x>WW+40)p.life=0}
 G.pj=G.pj.filter(p=>p.life>0);enUp();partUp();envUp();
 for(const t of G.tx){t.y-=.4;t.l--}G.tx=G.tx.filter(t=>t.l>0)}
function partUp(){for(const p of G.pt){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.97;p.l--}G.pt=G.pt.filter(p=>p.l>0)}

/* ================= RENDER ================= */
function render(){if(!G)return;g.setTransform(RS,0,0,RS,0,0);g.imageSmoothingEnabled=false;const[a,b]=G.f;
 const CL=G.f.length>2?G.f.filter(f=>f.st!=='ko'||G.f.every(x=>x.st==='ko')):G.f,cmn=Math.min(...CL.map(f=>f.x)),cmx=Math.max(...CL.map(f=>f.x));let tz=cl(430/(cmx-cmn+260),1,1.3),tx=(cmn+cmx)/2;if(G.cine){tz=1.6;tx=G.cine.f.x}
 cam.z=lp(cam.z,tz,.12);cam.x=lp(cam.x,tx,.14);const hw=W/2/cam.z;cam.x=cl(cam.x,hw,WW-hw);
 const sx=(R()-.5)*G.sh,sy=(R()-.5)*G.sh;g.fillStyle='#000';g.fillRect(0,0,W,H);
 g.save();g.translate(W/2+sx,GY+sy);g.scale(cam.z,cam.z);g.translate(-cam.x,-GY);
 drawStage(false);
 for(const f of G.f){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(f.x,GY+1,17-Math.min(8,(GY-f.y)/10),4,0,0,7);g.fill()}drawDoors();
 for(const f of G.f){for(const h of f.gh){g.globalAlpha=h.a;drawS(f.c,h.x,h.y,h.fc,h.s,0);h.a*=.8}g.globalAlpha=1;
  if(f.sync>0){g.fillStyle='rgba(122,168,255,.25)';g.fillRect(f.x-14,f.y-66,28,66)}
  if(f.mark>0){g.fillStyle='#e090ff';g.fillRect(f.x-4,f.y-78+Math.sin(G.t/6)*2,8,4)}
  if(f.sl>0){g.strokeStyle='#cfe6ff';g.lineWidth=1.5;g.beginPath();g.arc(f.x,f.y-76,5,0,7);g.moveTo(f.x,f.y-76);g.lineTo(f.x,f.y-79);g.stroke()}
  const shk=G.hs>0&&f.st==='hit'?(R()-.5)*3:0;g.globalAlpha=f.st==='atk'&&f.mv.tp&&f.mf<f.mv.su?.25:1;
  if(f.ss&&f.st!=='ko'){glow(f.x,f.y-38,40+Math.sin(G.t*.2)*4,f.c.col,.2)}drawS(f.c,f.x+shk,f.y,f.face,sprF(f),f.fl>0&&f.fl%2===0,f.shr>0?.62:1);g.globalAlpha=1;if(f.sum){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(f.x-19,f.y-88,38,7);g.fillStyle='#3aa0ff';g.fillRect(f.x-18,f.y-87,36*Math.max(0,f.hp/f.c.hp),3);g.fillStyle='#ffd84c';g.fillRect(f.x-18,f.y-84,36*Math.max(0,f.life/720),2)}
  if(f.st==='bk'||f.st==='gd'){g.strokeStyle='#9cc8ff';g.globalAlpha=f.st==='bk'?.9:.45;g.lineWidth=2;g.beginPath();f.face>0?g.arc(f.x+8,f.y-34,32,-1.1,1.1):g.arc(f.x-8,f.y-34,32,Math.PI-1.1,Math.PI+1.1);g.stroke();g.globalAlpha=1}
  if(f.st==='atk')atkFx(f);}
 overlay();
 for(const p of G.pj){g.save();g.translate(p.x|0,p.y|0);g.scale(Math.sign(p.vx),1);const tt=p.t;if(!(typeof tt==='string'&&(tt.startsWith('jk_')||(tt.startsWith('ts_')||tt.startsWith('ks_')))))for(let i=1;i<4;i++){g.globalAlpha=.3/i;RC(p.col,-i*7-8,-3,8,6)}g.globalAlpha=1;
  projDrawS(tt,p.col);g.restore()}
 enDraw();if(!S.low)g.globalCompositeOperation='lighter';for(const p of G.pt){g.globalAlpha=cl(p.l/p.ml,0,1);RC(p.c,p.x,p.y,p.s,p.s)}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(const r of G.rg){g.strokeStyle=r.c;g.globalAlpha=1-r.r/34;g.lineWidth=2;g.beginPath();g.arc(r.x,r.y,r.r,0,7);g.stroke()}g.globalAlpha=1;
 for(const e of G.sp){fxs(e.n,e.x,e.y,e.w*(1+(1-e.l/e.ml)*.7),1,e.l/e.ml,e.rot,1);e.l--}G.sp=G.sp.filter(e=>e.l>0);jkHitDraw();
 drawStage(true);envDraw();
 g.font='bold 9px monospace';g.textAlign='center';for(const t of G.tx){g.fillStyle=t.c;g.fillText(t.s,t.x,t.y)}
 g.restore();vig();
 if(G.cine)cine();hud();hudX()}
function cine(){const c=G.cine,t=c.t,col=c.f.c.col,k=Math.min(1,t/10),o=Math.min(1,(c.dur-t)/8);g.fillStyle='rgba(8,4,24,'+.7*Math.min(k,o)+')';g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,H/2);g.strokeStyle=col;g.globalAlpha=.5*Math.min(k,o);for(let i=0;i<(S.low?14:36);i++){const a=i*.1745+t*.01;g.lineWidth=1+i%3;g.beginPath();g.moveTo(Math.cos(a)*90,Math.sin(a)*60);g.lineTo(Math.cos(a)*400,Math.sin(a)*260);g.stroke()}g.restore();g.globalAlpha=1;
 const bh=34*k;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 g.font='italic bold 26px monospace';g.textAlign='center';const x=lp(W+200,W/2,Math.min(1,t/14));g.fillStyle=col;g.fillText(c.n,x+2,H/2-40+2);g.fillStyle='#fff';g.fillText(c.n,x,H/2-40);g.font='bold 10px monospace';g.fillStyle=col;g.fillText('— ULTIMATE —',x,H/2-62);
 {const P=SP[c.f.c.id];if(P&&P.p.complete){const px=lp(-160,34,Math.min(1,t/12)),pw=120,ph=150;g.save();g.translate(px,H/2-ph/2-6);g.rotate(-.03);g.shadowColor=col;g.shadowBlur=18;g.fillStyle='#000';g.fillRect(-3,-3,pw+6,ph+6);g.drawImage(P.p,0,0,pw,ph);g.strokeStyle=col;g.lineWidth=2;g.strokeRect(-3,-3,pw+6,ph+6);g.restore()}}
 }
function hud(){const[a,b]=G.f;
 const bar=(x,w,f,rev)=>{g.save();g.translate(x,18);if(rev){g.translate(w,0);g.scale(-1,1)}g.fillStyle='#000a';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w-8,12);g.lineTo(0,12);g.fill();
  g.fillStyle='#fff';g.beginPath();const dw=(w-4)*f.dh/f.c.hp;g.moveTo(2,2);g.lineTo(2+dw,2);g.lineTo(2+dw-6,10);g.lineTo(2,10);g.fill();
  const hw=(w-4)*f.hp/f.c.hp;g.fillStyle=f.hp/f.c.hp>.3?f.c.col:'#ff4d79';g.beginPath();g.moveTo(2,2);g.lineTo(2+hw,2);g.lineTo(2+hw-6,10);g.lineTo(2,10);g.fill();
  g.fillStyle='#000a';g.fillRect(0,H-26,w*.6,6);g.fillStyle=f.m>=100?'#ffd84c':'#8b6cff';g.fillRect(1,H-25,(w*.6-2)*f.m/100,4);g.restore();
  g.font='bold 9px monospace';g.textAlign=rev?'right':'left';g.fillStyle='#fff';g.fillText(f.c.n.toUpperCase(),rev?x+w:x,12);
  if(f.m>=100){g.fillStyle='#ffd84c';g.textAlign=rev?'right':'left';g.fillText('ULT READY',rev?x+w:x,H-30)}
  g.font='bold 7px monospace';g.textAlign='left';const nk=f.c.mv.s3?3:2;for(let k=0;k<nk;k++){const mm=f.c.mv[['s1','s2','s3'][k]],cw=f.cd[k],rdy=cw<=0,bw=nk>2?54:64,bx0=rev?x+w-bw-k*(bw+4):x+k*(bw+4),by=H-21;
   g.fillStyle='#000b';g.fillRect(bx0,by,bw,13);if(!rdy){g.fillStyle=f.c.col+'55';g.fillRect(bx0,by,bw*(1-Math.min(1,cw/mm.cd)),13)}else{g.fillStyle=f.c.col+'44';g.fillRect(bx0,by,bw,13)}
   g.strokeStyle=rdy?f.c.col:'#fff4';g.lineWidth=1;g.strokeRect(bx0+.5,by+.5,bw-1,12);g.fillStyle=rdy?'#fff':'#fff9';g.fillText((rev?['/ ',', ',"' "]:['K ','L ','O '])[k]+(mm.nm||'SKILL'),bx0+4,by+9,bw-6)}};
 bar(40,162,a,0);bar(W-202,162,b,1);for(let i=0;i<2;i++){const P=SP[G.f[i].c.id],x=i?W-34:8;g.fillStyle='#000a';g.fillRect(x-1,5,28,34);if(P&&P.p.complete)g.drawImage(P.p,x,6,26,32);g.strokeStyle=G.f[i].c.col;g.lineWidth=1.5;g.strokeRect(x-.5,5.5,27,33)}
 G.f.slice(2).forEach(f=>{const rev=f.tm===1,w=112,x=rev?W-40-w:40,y=35,P=SP[f.c.id];g.save();g.fillStyle='#000a';g.fillRect(x,y,w,9);const dw=(w-2)*f.dh/f.c.hp,hw=(w-2)*f.hp/f.c.hp;g.fillStyle='#fff';g.fillRect(rev?x+w-1-dw:x+1,y+1,dw,7);g.fillStyle=f.st==='ko'?'#555':f.c.col;g.fillRect(rev?x+w-1-hw:x+1,y+1,hw,7);g.font='bold 7px monospace';g.textAlign=rev?'right':'left';g.fillStyle='#fff';g.fillText((f.st==='ko'?'KO ':'')+f.c.n.toUpperCase(),rev?x+w:x,y+18);if(P&&P.p.complete){const px=rev?x-20:x+w+2;g.globalAlpha=f.st==='ko'?.4:1;g.drawImage(P.p,px,y-3,17,21);g.strokeStyle=f.c.col;g.strokeRect(px+.5,y-2.5,16,20)}g.restore()});
 g.fillStyle='#000b';g.fillRect(W/2-20,8,40,24);g.fillStyle='#fff';g.font='bold 20px monospace';g.textAlign='center';g.fillText(G.mode==='tr'?'∞':Math.max(0,Math.ceil(G.tm/60)),W/2,28);
 for(let i=0;i<2;i++)for(let r=0;r<2;r++){g.fillStyle=G.w[i]>r?'#ffd84c':'#fff3';const x=i?W/2+26+r*10:W/2-34-r*10;g.fillRect(x,36,7,7)}
 for(let i=0;i<2;i++){const c=G.cb[i];if(c&&c.n>1&&c.t>0){g.textAlign=i?'right':'left';g.fillStyle=G.f[i].c.col;g.font='italic bold 22px monospace';g.fillText(c.n+' HIT',i?W-14:14,80);g.font='bold 9px monospace';g.fillStyle='#fff';g.fillText('DMG '+c.d+'  ×'+SCL[Math.min(c.n-1,7)].toFixed(1),i?W-14:14,92)}}
 g.textAlign='center';let m=null;if(G.ph==='intro'){const t=G.pc;m=t<70?'ROUND '+G.rn:t<110?'FIGHT!':null}else if(G.ph==='ko')m=G.msg;
 if(m){g.font='italic bold 34px monospace';g.fillStyle='#000';g.fillText(m,W/2+2,H/2+2);g.fillStyle=G.ph==='ko'?'#ff4d79':'#fff';g.fillText(m,W/2,H/2)}}

let sel={},thumbs=[];const show=id=>{document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id===id));document.body.classList.toggle('battle',id==='');try{musicFor(id)}catch(e){}};
const ROLES={'1v1':m=>['PLAYER 1',m==='2p'?'PLAYER 2':'OPPONENT'],'2v2':()=>['PLAYER 1','ALLY','ENEMY 1','ENEMY 2'],'1v2':()=>['PLAYER 1','ENEMY 1','ENEMY 2'],'2v1':()=>['PLAYER 1','ALLY','ENEMY']};
const npk=()=>sel.roles?sel.roles.length:2;
function mkSel(mode,tm){tm=tm||'1v1';sel={mode,tm,roles:ROLES[tm](mode),step:0,p:[],stage:0};buildSel();show('sel')}
let selA=-1,selTap=false,selItems=[];
function buildSel(){const el=$('#selc');el.innerHTML='';thumbs=[];selItems=[];const s=sel.step;el.className=s<npk()?'gc':'gs';
 $('#selt').textContent=s<npk()?(sel.tm&&sel.tm!=='1v1'?sel.tm.replace('v',' VS ')+' · ':'')+sel.roles[s]+' · SELECT FIGHTER':'SELECT STAGE';
 (s<npk()?MV.chars():MV.stages()).forEach((it,i)=>{const b=document.createElement('button');b.className='card pc';
  if(s<npk()){const k=document.createElement('canvas');k.width=128;k.height=160;b.append(k);thumbs.push({k:k.getContext('2d'),c:it})}
  else{b.style.backgroundImage=BGD[it.n]?`linear-gradient(#0003,#0008),url(${BGD[it.n]})`:`linear-gradient(${it.sky[0]},${it.sky[1]})`;const em=document.createElement('em');em.textContent=it.n;b.append(em)}
  b.onpointerenter=e=>{if(e.pointerType==='mouse')selArm(i,true)};b.onclick=()=>{if(selA===i&&selTap)selOk();else{selArm(i,true);sfx(520,.04,'square',.04)}};
  el.append(b);selItems.push(b)});
 selArm(s===2?cl(sel.stage||0,0,selItems.length-1):0,false);el.scrollTop=0}
function selArm(i,tp){selA=i;selTap=!!tp;selItems.forEach((b,j)=>b.classList.toggle('on',j===i));const s=sel.step,it=s<npk()?MV.chars()[i]:MV.stages()[i];if(!it)return;
 if(selItems[i]&&selItems[i].scrollIntoView)selItems[i].scrollIntoView({block:'nearest',inline:'nearest'});
 $('#pvc').style.display=s<npk()?'block':'none';$('#pvst').style.display=s<npk()?'none':'block';$('#pvn').textContent=it.n;
 if(s<npk()){$('#pvr').textContent=it.role||'';const mx=MV.chars().reduce((a,c)=>({hp:Math.max(a.hp,c.hp),spd:Math.max(a.spd,c.spd)}),{hp:1,spd:1}),bar=(l,v,m)=>`<div class="pb"><span>${l}</span><i><u style="width:${Math.round(v/m*100)}%"></u></i></div>`,mv=it.mv||{};
  $('#pvs').innerHTML=bar('HP',it.hp,mx.hp)+bar('SPD',it.spd,mx.spd)+'<div style="height:8px"></div>'+[['s1','K'],['s2','L'],['s3','O'],['ult','I']].filter(([k])=>mv[k]).map(([k,l])=>`<div><b>${l}</b>${mv[k].nm||(mv[k].rnd&&mv[k].rnd[0]&&mv[k].rnd[0].nm)||'—'}</div>`).join('')}
 else{$('#pvr').textContent=it.fr||'';$('#pvs').innerHTML='';$('#pvst').style.backgroundImage=BGD[it.n]?`url(${BGD[it.n]})`:`linear-gradient(${it.sky[0]},${it.sky[1]})`}}
function selOk(){if(selA<0)return;sfx(660,.06,'square',.06);const s=sel.step;if(s<npk()){sel.p[s]=MV.chars()[selA];sel.step++;buildSel()}else{sel.stage=selA;startM()}}
function pvDraw(){const cv=$('#pvc');if(!cv||sel.step>=npk()||selA<0)return;const it=MV.chars()[selA];if(!it)return;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,240,180);
 c.fillStyle='#0a0624';c.fillRect(0,148,240,32);c.fillStyle='#7a5cff';c.fillRect(0,148,240,1);c.fillStyle='#3d2bb0';c.fillRect(0,149,240,1);
 for(let k=0;k<9;k++){c.fillStyle='#1a1060';c.fillRect(8+k*28,149,1,31)}hubChar(c,it.id,120,158,1.7,0,1)}
addEventListener('keydown',e=>{if(!$('#sel').classList.contains('on'))return;const c=e.code,cols=sel.step<npk()?6:4;let n=selA;
 if(c==='ArrowRight')n++;else if(c==='ArrowLeft')n--;else if(c==='ArrowDown')n+=cols;else if(c==='ArrowUp')n-=cols;
 else if(c==='Enter'||c==='Space'){e.preventDefault();selOk();return}else if(c==='Escape'||c==='Backspace'){$('#sb').click();return}else return;
 e.preventDefault();selArm(cl(n,0,selItems.length-1),true)});
function thumbDraw(){for(const h of thumbs){const P=SP[h.c.id],cw=h.k.canvas.width,ch=h.k.canvas.height;h.k.clearRect(0,0,cw,ch);if(P&&P.p.complete)h.k.drawImage(P.p,0,0,cw,ch)}thumbs=[]}
function selSlots(){const tm=sel.tm||'1v1',p=sel.p;if(tm==='1v1')return{p:p.slice(0,2),pi:[0,1]};if(tm==='2v2')return{p:[p[0],p[2],p[1],p[3]],pi:[0,1,2,3]};if(tm==='1v2')return{p:[p[0],p[1],p[2]],pi:[0,1,3]};return{p:[p[0],p[2],p[1]],pi:[0,1,2]}}
function startM(re){const sl=re&&G&&G.pi?{p:G.p.slice(),pi:G.pi.slice()}:selSlots();G={hl:[0,0,0,0],en:[],sp:[],mode:sel.mode,p:sl.p,pi:sl.pi,stg:MV.stages()[sel.stage],w:[0,0],rn:0,pj:[],pt:[],tx:[],rg:[],cb:[],env:[],t:0,sh:0,hs:0,slo:0};G.st=G.stg;newR();show('')}
function newR(){G.rn++;const pi=G.pi||[0,1],XS=[-84,84,-150,150];G.f=G.p.map((c,i)=>mkF(c,WW/2+XS[pi[i]],pi[i]&1?-1:1,pi[i],pi[i]===0?false:pi[i]===1?sel.mode==='ai':true));G.pj=[];G.pt=[];G.tx=[];G.rg=[];G.sp=[];G.cb=[];G.en=[];G.cine=null;G.ph='intro';G.pc=0;G.tm=5940;G.hs=0;G.slo=0;G.msg='';G.rw=-1;{const e=document.getElementById('b3');if(e)e.style.display=G.p[0].mv.s3?'flex':'none'}{const e=document.getElementById('btf');if(e)e.style.display=G.p[0].tf?'flex':'none'}{const e=document.getElementById('btl');if(e)e.style.display='none'}}
function endM(){const w=G.w[0]>G.w[1]?0:1;rec(w);try{metaRec(w)}catch(e){}G.ph='end';$('#et').textContent='WINNER · '+(sel.mode==='2p'?'PLAYER '+(w+1):w===0?'YOU':'CPU')+' · '+G.f.filter(x=>x.tm===w).map(x=>x.c.n).join(' & ');show('end')}
function pauseG(){if(G.ph==='end')return;G.pause=1;show('pause')}
function setUI(){$('#sv').value=S.vol;$('#sl').checked=S.low;$('#so').value=S.op;$('#sj').checked=S.vib;$('#sbt').checked=S.bt;document.body.classList.toggle('vb',!!S.bt);document.documentElement.style.setProperty('--op',S.op)}
/* ================= HUB (menu chính) =================
 Nền = artwork Anime Battle; nút/biểu tượng là HTML thật đặt đè theo toạ độ ảnh gốc 1672×941 (biến --u = 1px ảnh). */

const HM=[['fight','FIGHT'],['char','CHARACTER'],['stage','STAGE'],['train','TRAINING'],['coll','COLLECTION'],['set','SETTINGS'],['rpg','RPG MODE']],HTOP=[400,490,561,632,702,770,840];
const HT=[['tier','Tier List',1235],['trophy','Thành tích',1305],['stats','Thống kê',1395],['log','Cập nhật',1440],['music','Âm thanh',1485],['power','Thoát',1575]];
const IC={rpg:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M12 8v8M9 12h6"/>',tier:'<path d="M3 5h18M3 12h13M3 19h8"/>',fight:'<path d="M5 3l8 8M19 3l-8 8M9 13l-6 6M15 13l6 6M3 17l4 4M21 17l-4 4"/>',char:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c3 0 5 2 5 5"/>',stage:'<path d="M12 21s6-6.2 6-11a6 6 0 10-12 0c0 4.8 6 11 6 11z"/><circle cx="12" cy="10" r="2.2"/>',train:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',coll:'<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1zM21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/>',set:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',trophy:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 21h8M10 18h4"/>',stats:'<path d="M5 20V12M10 20V6M15 20V10M20 20V4"/>',music:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',log:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>',power:'<path d="M12 3v9"/><path d="M6.5 6.5a8 8 0 1011 0"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
let hi=0;
function toast(s){const e=$('#htoast');e.textContent=s;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
function hsel(i){hi=(i+HM.length)%HM.length;document.querySelectorAll('.hb').forEach((b,j)=>b.classList.toggle('on',j===hi))}
const VP={w:innerWidth,h:innerHeight};
function fitVP(){const v=window.visualViewport;VP.w=Math.round(v?v.width:innerWidth);VP.h=Math.round(v?v.height:innerHeight);const s=document.documentElement.style;s.setProperty('--vw',VP.w+'px');s.setProperty('--vh',VP.h+'px')}
function hfit(){const u=Math.min(VP.w,VP.h*16/9)/1672+'px';$('#hub').style.setProperty('--u',u);document.documentElement.style.setProperty('--u',u)}
function fitAll(){fitVP();hfit()}
function pwaInit(){
 const hd=document.head,add=(tg,a)=>{const e=document.createElement(tg);for(const k in a)e.setAttribute(k,a[k]);hd.append(e);return e};
 const mk=sz=>{const c=mkC(sz,sz),x=c.getContext('2d'),P=SP.xiaoshi.p,gr=x.createLinearGradient(0,0,sz,sz);gr.addColorStop(0,'#3b2a9a');gr.addColorStop(1,'#120f2a');x.fillStyle=gr;x.fillRect(0,0,sz,sz);if(P.naturalWidth){const w=sz*.8,h=w*1.25;x.drawImage(P,(sz-w)/2,sz*.12,w,h)}return c.toDataURL('image/png')};
 const mf=()=>{try{const a=mk(192),b=mk(512);add('link',{rel:'apple-touch-icon',href:a});const man={name:'Anime Battle — Link Click 8.2',short_name:'Link Click',display:'fullscreen',display_override:['fullscreen','standalone'],orientation:'landscape',background_color:'#120f2a',theme_color:'#120f2a',start_url:location.href.split('#')[0],icons:[{src:a,sizes:'192x192',type:'image/png'},{src:b,sizes:'512x512',type:'image/png'}]};add('link',{rel:'manifest',href:URL.createObjectURL(new Blob([JSON.stringify(man)],{type:'application/manifest+json'}))})}catch(e){}};
 const P=SP.xiaoshi.p;P.complete&&P.naturalWidth?mf():P.addEventListener('load',mf,{once:true});
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  /* ===== TỰ CẬP NHẬT: mỗi lần mở game, khi quay lại app, và mỗi 3 phút đều kiểm tra index.html trên GitHub; có bản mới thì tự tải lại (đợi hết trận) ===== */
  const had=!!navigator.serviceWorker.controller;let base=null,busy=false,rl=false;
  const reload=()=>{if(rl)return;if(document.body.classList.contains('battle')){setTimeout(reload,4000);return}rl=true;toast('Có bản mới — đang cập nhật…');
   setTimeout(async()=>{try{await fetch(location.pathname,{cache:'reload'})}catch(e){}location.reload()},900)};
  const chk=async()=>{if(busy||rl||!navigator.onLine)return;busy=true;
   try{const r=await fetch(location.pathname,{method:'HEAD',cache:'no-store'}),v=r.headers.get('etag')||r.headers.get('last-modified')||r.headers.get('content-length');
    if(v){if(base===null)base=v;else if(v!==base)reload()}}catch(e){}busy=false};
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)reload()});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(rg=>{rg.update().catch(()=>{});return navigator.serviceWorker.ready}).then(()=>{if(!had)toast('Đã sẵn sàng chơi offline')}).catch(()=>{});
  setTimeout(chk,3000);setInterval(chk,180000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){chk();navigator.serviceWorker.getRegistration().then(rg=>rg&&rg.update()).catch(()=>{})}})}
 let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
 const isApp=()=>matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 $('#sin').onclick=()=>{if(isApp())toast('Đang chạy dạng app rồi');else if(dp){dp.prompt();dp=null}else toast(/iphone|ipad/i.test(navigator.userAgent)?'Bấm Chia sẻ ⬆ rồi chọn "Thêm vào MH chính"':'Mở menu ⋮ của trình duyệt → "Cài đặt ứng dụng" / "Thêm vào màn hình chính"')};
 $('#sfs').onclick=()=>{const d=document.documentElement,rq=d.requestFullscreen||d.webkitRequestFullscreen;if(document.fullscreenElement)document.exitFullscreen();else if(rq)rq.call(d).catch(()=>{});else toast('iPhone không hỗ trợ — hãy thêm vào MH chính để chơi toàn màn hình')};
 matchMedia('(orientation:portrait) and (max-width:900px)').addEventListener('change',e=>{if(e.matches&&typeof G!=='undefined'&&G&&document.body.classList.contains('battle')){try{pauseG()}catch(_){}}})}
function rec(w){if(sel.mode!=='ai')return;try{const r=JSON.parse(localStorage.getItem('lkR')||'{}');r.n=(r.n||0)+1;if(w===0)r.w=(r.w||0)+1;localStorage.setItem('lkR',JSON.stringify(r))}catch(e){}}
function panel(k){const el=$('#hpc');el.innerHTML='';$('#hpt').textContent={char:'CHARACTERS',stage:'STAGES',coll:'COLLECTION',trophy:'TROPHIES',stats:'STATS'}[k];
 let r={};try{r=JSON.parse(localStorage.getItem('lkR')||'{}')}catch(e){}const n=r.n||0,w=r.w||0;
 const add=(h,c)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;el.append(d);return d};
 if(k==='char'||k==='coll')MV.chars().forEach(c=>{const d=add(`<canvas width="64" height="80"></canvas>${c.n}<small>${c.role}</small>`+(k==='char'?`<small>HP ${c.hp} · Tốc độ ${c.spd}<br>Ulti: ${c.mv.ult.nm}</small><small style="color:#ffd84c">▶ TIỂU SỬ · CHIÊU</small>`:''),'card hc');if(k==='char')d.style.width='calc(200*var(--u))';const P=SP[c.id];if(P&&P.p.complete)d.firstChild.getContext('2d').drawImage(P.p,0,0,64,80);d.onclick=()=>{sfx(520,.05,'square',.05);cdOpen(c.id)}});
 if(k==='stage'||k==='coll')MV.stages().forEach(st=>{const d=add(`<b>${st.n}</b><small>${st.fr}</small>`,'card hc');d.style.width='calc(250*var(--u))';d.style.height='calc(140*var(--u))';d.style.background=BGD[st.n]?`linear-gradient(#0006,#000a),url(${BGD[st.n]}) center/cover`:`linear-gradient(${st.sky[0]},${st.sky[1]})`});
 if(k==='stats')add(`Số trận đấu với máy: <b>${n}</b><br>Thắng: <b>${w}</b> · Thua: <b>${n-w}</b><br>Tỉ lệ thắng: <b>${n?Math.round(w/n*100):0}%</b>`,'sub');
 if(k==='trophy')[1,5,10].forEach(q=>add(`${w>=q?'✔':'○'} Thắng ${q} trận với máy (${Math.min(w,q)}/${q})`,'sub'));
 show('hp')}
function act(k){sfx(520,.05,'square',.05);if(document.activeElement)document.activeElement.blur();
 if(k==='rpg'){$('#hsub').classList.remove('on');$('#hsub2').classList.remove('on');rpgOpen();return}
 if(k==='fight'){$('#hsub2').classList.remove('on');$('#hsub').classList.toggle('on')}else if(k==='train'){$('#hsub').classList.remove('on');$('#hsub2').classList.toggle('on')}else{$('#hsub').classList.remove('on');$('#hsub2').classList.remove('on');
  if(k==='set'){setBack='title';setUI();show('set')}else panel(k)}}

function hubV2(h){
 h.insertAdjacentHTML('beforeend','<div id="hver">Ver.2.0</div><div id="hupd">DORAEMON UPDATE</div>');
 const K=2.2,FY=1000,gs=[['nobita',1325,1,'NOBITA'],['doraemon',1600,-1,'DORAEMON']],cs=[];
 gs.forEach(([id,x,fl,nm])=>{const c=document.createElement('canvas');c.width=320;c.height=180;c.className='hg';
  c.style.cssText=`width:calc(${320*K}*var(--u));height:calc(${180*K}*var(--u));left:calc(${x-112*K}*var(--u));top:calc(${FY-172*K}*var(--u))`;
  if(fl<0){c.style.left=`calc(${x-(320-112)*K}*var(--u))`;c.style.transform='scaleX(-1)'}
  h.append(c);h.insertAdjacentHTML('beforeend',`<div class="hgn" style="left:calc(${x}*var(--u));top:calc(${FY+6}*var(--u))">${nm}</div>`);cs.push([id,c])});
 let f=0;const draw=()=>{if(!$('#title').classList.contains('on'))return;f++;
  cs.forEach(([id,c])=>{const A=SP[id];if(!A||!A.a)return;const L=(A.spa&&A.spa.idle)||SPA.idle,i=L[(f>>1)%L.length],x=c.getContext('2d');
   x.clearRect(0,0,320,180);x.drawImage(A.a,(i%8)*320,((i/8)|0)*180,320,180,0,0,320,180)})};
 setInterval(draw,300);draw()}
/* ================= HUB v4.0 — chữ pixel + cảnh nền vẽ bằng code + nhân vật thật của game ================= */
const PXF={L:['X....','X....','X....','X....','X....','X....','XXXXX'],I:['XXXXX','..X..','..X..','..X..','..X..','..X..','XXXXX'],N:['X...X','XX..X','XX..X','X.X.X','X..XX','X..XX','X...X'],K:['X...X','X..X.','X.X..','XX...','X.X..','X..X.','X...X'],C:['.XXX.','X...X','X....','X....','X....','X...X','.XXX.'],A:['.XXX.','X...X','X...X','XXXXX','X...X','X...X','X...X'],B:['XXXX.','X...X','X...X','XXXX.','X...X','X...X','XXXX.'],E:['XXXXX','X....','X....','XXXX.','X....','X....','XXXXX'],M:['X...X','XX.XX','X.X.X','X.X.X','X...X','X...X','X...X'],T:['XXXXX','..X..','..X..','..X..','..X..','..X..','..X..'],V:['X...X','X...X','X...X','X...X','X...X','.X.X.','..X..'],R:['XXXX.','X...X','X...X','XXXX.','X.X..','X..X.','X...X'],'4':['...X.','..XX.','.X.X.','X..X.','XXXXX','...X.','...X.'],'0':['.XXX.','X...X','X..XX','X.X.X','XX..X','X...X','.XXX.'],'.':['..','..','..','..','..','XX','XX'],'·':['..','..','..','XX','XX','..','..'],' ':['...','...','...','...','...','...','...']};
Object.assign(PXF,{Y:['X...X','X...X','.X.X.','..X..','..X..','..X..','..X..'],H:['X...X','X...X','X...X','XXXXX','X...X','X...X','X...X'],U:['X...X','X...X','X...X','X...X','X...X','X...X','.XXX.'],G:['.XXX.','X...X','X....','X.XXX','X...X','X...X','.XXXX'],S:['.XXXX','X....','X....','.XXX.','....X','....X','XXXX.'],D:['XXXX.','X...X','X...X','X...X','X...X','X...X','XXXX.'],O:['.XXX.','X...X','X...X','X...X','X...X','X...X','.XXX.'],'1':['..X..','.XX..','..X..','..X..','..X..','..X..','.XXX.'],'2':['.XXX.','X...X','....X','...X.','..X..','.X...','XXXXX'],'3':['.XXX.','X...X','....X','..XX.','....X','X...X','.XXX.'],'5':['XXXXX','X....','XXXX.','....X','....X','X...X','.XXX.'],'6':['.XXX.','X....','X....','XXXX.','X...X','X...X','.XXX.'],'7':['XXXXX','....X','...X.','..X..','.X...','.X...','.X...'],'8':['.XXX.','X...X','X...X','.XXX.','X...X','X...X','.XXX.'],'9':['.XXX.','X...X','X...X','.XXXX','....X','...X.','.XX..']});
const LG_ROWS=['#ffffff','#f4eeff','#dccbff','#c1a6ff','#a581ff','#8a5cf2','#6f40d6'],SUB_ROWS=['#d2f8ff','#aeeeff','#8ae2ff','#72d2f6','#5cc0ee','#4aa8e0','#3a90d0'];
function pxW(str,s){let w=0;for(const ch of str){const g=PXF[ch]||PXF[' '];w+=(g[0].length+1)*s}return w-s}
function pxRun(c,str,x,y,s,o){o=o||{};const rows=o.rows||LG_ROWS,out=o.out||'#0a0520',ext=o.ext||'#4a22a8',en=o.en==null?3:o.en,ow=o.ow==null?2:o.ow,gl=[];let cx=x;
 [...str].forEach((ch,i)=>{const g=PXF[ch]||PXF[' '];gl.push({g,x:cx,i});cx+=(g[0].length+1)*s});
 const each=fn=>gl.forEach(q=>{const dy=o.dy?o.dy(q.i):0,vis=o.vis?o.vis(q.i):1;if(vis<=0)return;c.globalAlpha=vis*(o.al==null?1:o.al);q.g.forEach((row,r)=>{for(let k=0;k<row.length;k++)if(row[k]==='X')fn(q.x+k*s+(o.sh?(6-r)*o.sh:0),y+r*s+dy,r)})});

 if(o.out2){c.fillStyle=o.out2;each((px,py)=>c.fillRect(px-ow-2,py-ow-2,s+ow*2+4+en,s+ow*2+4+en))}
 c.fillStyle=out;for(let d=0;d<=en;d++)each((px,py)=>c.fillRect(px+d-ow,py+d-ow,s+ow*2,s+ow*2));
 for(let d=en;d>=1;d--){c.fillStyle=d>en/2?'#2c1068':ext;each((px,py)=>c.fillRect(px+d,py+d,s,s))}
 each((px,py,r)=>{c.fillStyle=rows[r%rows.length];c.fillRect(px,py,s,s)});
 c.globalAlpha=1;return cx-s-x}
function pxBadge(c,txt,x,y,s,sc,al){const w=pxW(txt,s)+s*4,h=7*s+s*4;c.save();c.globalAlpha=al==null?1:al;if(sc&&sc!==1){c.translate(x+w/2,y+h/2);c.scale(sc,sc);c.translate(-(x+w/2),-(y+h/2))}
 c.fillStyle='#02010c';c.fillRect(x+4,y+4,w,h);c.fillStyle='#0a0520';c.fillRect(x-2,y-2,w+4,h+4);c.fillStyle='#ffd84c';c.fillRect(x,y,w,h);c.fillStyle='#fff3a8';c.fillRect(x,y,w,2);c.fillStyle='#e0a820';c.fillRect(x,y+h-2,w,2);
 pxRun(c,txt,x+s*2,y+s*2,s,{rows:['#2a0a5e'],en:0,ow:0,out:'#2a0a5e',al:al});c.restore();return w}
/* ===== LOGO v2: LINK ⛓ CLICK — chữ nghiêng neon + mắt xích đan + con trỏ bấm ===== */
const GVER='8.2',LOGO_ROWS=['#ffffff','#c9f7ff','#86e9ff','#8ea4ff','#b27cff','#d95cf0','#ff4fb8'];
PXF['/']=['....X','....X','...X.','..X..','.X...','X....','X....'];
function pxRingS(c,cx,cy,r,th,u,col,y0,y1){c.fillStyle=col;for(let yy=-r;yy<=r;yy++){if(yy<y0||yy>y1)continue;const ho=Math.floor(Math.sqrt(r*r-yy*yy)),ri=r-th,hi=Math.abs(yy)<ri?Math.floor(Math.sqrt(ri*ri-yy*yy)):-1;if(hi<0)c.fillRect(cx-ho*u,cy+yy*u,(ho*2+1)*u,u);else{c.fillRect(cx-ho*u,cy+yy*u,(ho-hi)*u,u);c.fillRect(cx+(hi+1)*u,cy+yy*u,(ho-hi)*u,u)}}}
function lgChain(c,cx,cy,u,sc,a){c.save();c.globalAlpha=a==null?1:a;if(sc&&sc!==1){c.translate(cx,cy);c.scale(sc,sc);c.translate(-cx,-cy)}
 const r=5,th=2,dx=3*u,o1='#0a0520';
 pxRingS(c,cx-dx,cy,r+1,th+2,u,o1,-9,9);pxRingS(c,cx+dx,cy,r+1,th+2,u,o1,-9,9);
 pxRingS(c,cx-dx,cy,r,th,u,'#3fe0ff',-9,9);pxRingS(c,cx+dx,cy,r,th,u,'#ff4fb8',-9,9);
 pxRingS(c,cx-dx,cy,r+1,th+2,u,o1,-9,-1);pxRingS(c,cx-dx,cy,r,th,u,'#3fe0ff',-9,-1);
 c.fillStyle='#ffffff';c.fillRect(cx-dx-3*u,cy-4*u,2*u,u);c.fillRect(cx-dx-4*u,cy-3*u,u,u);c.fillRect(cx+dx-3*u,cy-4*u,2*u,u);c.fillRect(cx+dx-4*u,cy-3*u,u,u);c.restore()}
const LG_CUR=['X..........','XX.........','XXX........','XXXX.......','XXXXX......','XXXXXX.....','XXXXXXX....','XXXXXXXX...','XXXXXXXXX..','XXXXXXXXXX.','XXXXXX.....','XX.XXX.....','X..XXX.....','...XXX.....','....XXX....','....XXX....'];
function lgCursor(c,x,y,u,a,burst){c.save();c.globalAlpha=a==null?1:a;
 LG_CUR.forEach((row,r)=>{for(let k=0;k<row.length;k++)if(row[k]==='X'){c.fillStyle='#02010c';for(const[ox,oy]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]])c.fillRect(x+k*u+ox*u*.6,y+r*u+oy*u*.6,u,u)}});
 LG_CUR.forEach((row,r)=>{for(let k=0;k<row.length;k++)if(row[k]==='X'){c.fillStyle=k<2||r<2?'#ffffff':'#e4dcff';c.fillRect(x+k*u,y+r*u,u,u)}});
 if(burst>0){c.globalAlpha=burst;for(let i=0;i<7;i++){const an=-2.9+i*.38,l=u*(2.5+(1-burst)*9),d=u*(2+(1-burst)*3);c.save();c.translate(x,y);c.rotate(an);c.fillStyle=i%2?'#ffd84c':'#43e0ff';c.fillRect(d,-u*.35,l,u*.7);c.restore()}}
 c.restore()}
function lgW(s){const u=Math.max(2,Math.round(s/2)),sh=s*.32;return{u,sh,wl:pxW('LINK',s)+sh*6,wc:pxW('CLICK',s)+sh*6,ge:s*1.4,we:17*u}}
function lgWidth(s){const m=lgW(s);return Math.round(m.wl+m.ge+m.we+m.ge+m.wc)}
function drawLogo(c,x,y,s,o){o=o||{};const m=lgW(s),u=m.u,sh=m.sh;
 const base={rows:LOGO_ROWS,out:'#0a0520',out2:'#2fd4ff',ext:'#3b1a86',en:Math.max(2,Math.round(s/2)),ow:2,sh};
 pxRun(c,'LINK',x,y,s,{...base,dy:o.dy?(i=>o.dy(i)):null,vis:o.vis?(i=>o.vis(i)):null});
 const xe=x+m.wl+m.ge,xc=xe+m.we+m.ge;
 lgChain(c,xe+m.we/2,y+3.5*s,u,o.chain==null?1:o.chain,o.chain==null?1:Math.min(1,o.chain));
 pxRun(c,'CLICK',xc,y,s,{...base,dy:o.dy?(i=>o.dy(i+4)):null,vis:o.vis?(i=>o.vis(i+4)):null});
 const xend=xc+m.wc,cur=o.cur==null?1:o.cur;
 if(cur>0)lgCursor(c,xend-s*3.4+(1-cur)*s*14,y+7*s-s*2.2+(1-cur)*s*10,Math.max(2,Math.round(s/2.4)),Math.min(1,cur*2),o.burst||0);
 if(o.ribbon){const z=o.ribbon,txt='ANIME BATTLE',tw=pxW(txt,z),vt='VER '+GVER,h=7*z+8,ry=y+7*s+s*1.4+4,rw=tw+z*18,rx=x+3,a=o.ribA==null?1:o.ribA;
  if(a>.02){c.save();const A=()=>{c.globalAlpha=a};A();c.fillStyle='#02010c';c.fillRect(rx+3,ry+3,rw,h);A();c.fillStyle='#43e0ff';c.fillRect(rx-2,ry-2,rw+4,h+4);A();c.fillStyle='#14093f';c.fillRect(rx,ry,rw,h);A();c.fillStyle='#2b1d86';c.fillRect(rx,ry,rw,3);
  pxRun(c,'/ /',rx+z*2,ry+4,z,{rows:['#ff4fb8'],out:'#14093f',en:0,ow:0,al:a});pxRun(c,'/ /',rx+rw-z*2-pxW('/ /',z),ry+4,z,{rows:['#ff4fb8'],out:'#14093f',en:0,ow:0,al:a});
  pxRun(c,txt,rx+Math.round((rw-tw)/2),ry+4,z,{rows:SUB_ROWS,en:1,ow:1,ext:'#1c4a8a',al:a});
  pxBadge(c,vt,rx+rw+z*3,ry-1,z,1,a);c.restore()}}
 return{w:lgWidth(s),xe,xc,xend}}

function pxDisc(c,cx,cy,R,col){c.fillStyle=col;for(let yy=-R;yy<=R;yy++){const hw=Math.floor(Math.sqrt(R*R-yy*yy));c.fillRect(cx-hw,cy+yy,hw*2+1,1)}}
const HS={t:0,last:0,c:null,sky:null,st:[],pt:[],win:[],go:0};
function mulb(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hubBuild(){const r=mulb(11),sk=mkC(480,270),x=sk.getContext('2d'),GYh=236;
 const B=['#05031a','#08052b','#0d0738','#150948','#1e0c5a','#2b106e','#3f1583','#5a1e93','#8030a0','#b744a6'],bh=GYh/B.length;
 B.forEach((c,i)=>{x.fillStyle=c;x.fillRect(0,Math.round(i*bh),480,Math.ceil(bh)+1)});
 for(let i=1;i<B.length;i++){const y0=Math.round(i*bh);x.fillStyle=B[i];for(let k=0;k<480;k+=4){x.fillRect(k+((y0>>2)&1)*2,y0-2,2,2);if(k%8===0)x.fillRect(k,y0-4,2,2)}}
 pxDisc(x,388,62,34,'#2c1074');pxDisc(x,388,62,29,'#40208c');pxDisc(x,388,62,24,'#f4ecff');pxDisc(x,396,66,20,'#e2d6fa');pxDisc(x,380,54,4,'#d3c4f0');pxDisc(x,394,72,3,'#d3c4f0');pxDisc(x,382,70,2,'#d3c4f0');
 const lay=[{c:'#241866',h:[40,90],w:[14,26],wn:.25,wc:'#4b3aa8'},{c:'#190f4c',h:[55,115],w:[16,30],wn:.4,wc:'#6a52c8'},{c:'#0d0832',h:[40,92],w:[22,40],wn:.55,wc:null}];
 lay.forEach((L,li)=>{let bx=-8;while(bx<490){const w=L.w[0]+(r()*(L.w[1]-L.w[0])|0),h=L.h[0]+(r()*(L.h[1]-L.h[0])|0);x.fillStyle=L.c;x.fillRect(bx,GYh-h,w,h);
  if(r()<.45){x.fillRect(bx+(w>>1),GYh-h-8-(r()*8|0),1,10);x.fillRect(bx+(w>>1)-1,GYh-h-3,3,3)}else if(r()<.3)x.fillRect(bx+2,GYh-h-4,w-4,4);
  for(let gy=GYh-h+6;gy<GYh-6;gy+=6)for(let gx=bx+3;gx<bx+w-4;gx+=5)if(r()<L.wn){if(L.wc){x.fillStyle=r()<.6?L.wc:'#9a86ff';x.fillRect(gx,gy,2,3)}else HS.win.push({x:gx,y:gy,c:r()<.7?'#ffd98a':'#8fe6ff',p:r()*6,s:.02+r()*.05})}
  bx+=w+(r()*4|0)}});
 x.fillStyle='#0a0624';x.fillRect(0,GYh,480,34);x.fillStyle='#7a5cff';x.fillRect(0,GYh,480,1);x.fillStyle='#3d2bb0';x.fillRect(0,GYh+1,480,1);
 x.fillStyle='#150d45';[244,254,266].forEach(y=>x.fillRect(0,y,480,1));
 for(let k=-12;k<=24;k++){x.fillStyle='#150d45';for(let yy=GYh+2;yy<270;yy++){const q=(yy-GYh)/34;x.fillRect(Math.round(240+(k*18)*(1+q*2.2)),yy,1,1)}}
 HS.sky=sk;HS.st=Array.from({length:70},()=>({x:r()*480|0,y:r()*170|0,p:r()*6,z:r()<.2?2:1}));
 HS.pt=Array.from({length:26},()=>({x:r()*480,y:r()*270,vx:-.15-r()*.35,vy:.2+r()*.35,p:r()*6,z:r()<.3?2:1,f:r()<.4}))}
const HROW=[['xiaoshi','luguang','qiaoling','tianchen','tianxi'],['tohka','kurumi','kirito','asuna','doraemon','nobita'],['gojo','yuji','megumi'],['rimuru','milim','veldora'],['noko','torako','anko','meme','neko']];
function hubChar(c,id,x,fy,sc,ph,fc){fc=fc||-1;const A=SP[id];if(!A||!A.a)return;const L=(A.spa&&A.spa.idle)||SPA.idle,i=L[(((HS.t/(A.k?5:4))|0)+ph)%L.length];
 c.fillStyle='rgba(0,0,0,.42)';const sw=(A.k?30:26)*sc;c.fillRect(Math.round(x-sw/2),fy-1,Math.round(sw),3);
 c.save();c.translate(Math.round(x),fy);c.scale(fc*sc,sc);c.imageSmoothingEnabled=!A.k;
 if(A.k)c.drawImage(A.a,(i%8)*128,(i>>3)*128,128,128,-44,-82,88,88);else c.drawImage(A.a,(i%8)*320,((i/8)|0)*180,320,180,-56,-86,160,90);c.restore()}
function hubDraw(c,ch){if(!c||!HS.sky)return;const t=HS.t;c.imageSmoothingEnabled=false;c.drawImage(HS.sky,0,0);
 HS.st.forEach(q=>{c.globalAlpha=Math.sin(t*.09+q.p)>.1?1:.3;c.fillStyle='#dfe6ff';c.fillRect(q.x,q.y,q.z,q.z)});c.globalAlpha=1;
 HS.win.forEach(w=>{if(Math.sin(t*w.s+w.p)>-.85){c.fillStyle=w.c;c.fillRect(w.x,w.y,2,3)}});
 HS.pt.forEach(q=>{if(q.f)return;q.x+=q.vx;q.y+=q.vy;if(q.y>268||q.x<-4){q.y=-4;q.x=100+Math.random()*400}c.fillStyle=Math.sin(t*.1+q.p)>0?'#ffb6dc':'#ff8cc4';c.fillRect(q.x|0,q.y|0,q.z+1,q.z)});
 if(ch){const R9=['xiaoshi','qiaoling','tohka','kirito','kurumi','luguang','doraemon','asuna','nobita'];
 [1,0].forEach(par=>R9.forEach((id,i)=>{if(i%2!==par)return;hubChar(c,id,158+i*37,par?252:258,par?1.05:1.15,i)}))}
 HS.pt.forEach(q=>{if(!q.f)return;q.x+=q.vx*1.6;q.y+=q.vy*1.6;if(q.y>268||q.x<-4){q.y=-4;q.x=100+Math.random()*400}c.fillStyle='#ffd0ea';c.fillRect(q.x|0,q.y|0,q.z+2,q.z+1)})}
function hubLoop(ts){requestAnimationFrame(hubLoop);if(document.body.classList.contains('battle'))return;if(ts-HS.last<(S.low?66:33))return;HS.last=ts;HS.t++;
 if(document.getElementById('title').classList.contains('on'))hubDraw(HS.c,1);else{hubDraw(HS.c2,0);if(document.getElementById('sel').classList.contains('on'))pvDraw()}}
function hubInit(){const h=$('#hub');
 h.innerHTML='<canvas id="hbg" width="480" height="270"></canvas><div id="hscan"></div><div id="hvig"></div><canvas id="hlogo" width="400" height="112"></canvas>'+
 HM.map(([k,t],i)=>`<button class="hb${i?'':' on'}" data-k="${k}" style="--i:${i};top:calc(${330+i*74}*var(--u))"><i>${svg(k)}</i><span>${t}</span><b>▶</b></button>`).join('')+
 HT.map(([k,t],i)=>`<button class="ht" data-t="${k}" aria-label="${t}" title="${t}" style="left:calc(${1672-52-(HT.length-i)*70}*var(--u))">${svg(k)}</button>`).join('')+
 `<div id="hsub2"><button data-m="tr" data-tm="1v1">TRAINING 1 VS 1</button><button data-m="tr" data-tm="2v1">TRAINING 2 VS 1</button></div><div id="hsub"><button data-m="ai">VS CPU</button><button data-m="2p">2 PLAYERS</button><button data-m="ai" data-tm="2v2">2 VS 2</button><button data-m="ai" data-tm="1v2">1 VS 2</button><button data-m="ai" data-tm="2v1">2 VS 1</button></div><div id="hfoot"><span>© HUNGSHIDO</span><span>${MV.chars().length} FIGHTERS · ${MV.stages().length} STAGES</span><span id="hver">VER ${GAME_VER}</span></div>`;
 const lc=$('#hlogo').getContext('2d');lc.imageSmoothingEnabled=false;drawLogo(lc,10,10,5,{ribbon:2});
 HS.c=$('#hbg').getContext('2d');HS.c2=$('#sbg').getContext('2d');hubBuild();if(!HS.go){HS.go=1;requestAnimationFrame(hubLoop)}
 h.querySelectorAll('.hb').forEach((b,i)=>{b.onclick=()=>{hsel(i);act(b.dataset.k)};b.onpointerenter=e=>{if(e.pointerType==='mouse')hsel(i)}});
 h.querySelectorAll('#hsub button,#hsub2 button').forEach(b=>b.onclick=()=>{sfx(520,.05,'square',.05);mkSel(b.dataset.m,b.dataset.tm)});
 h.querySelectorAll('.ht').forEach(b=>b.onclick=()=>{sfx(520,.05,'square',.05);const k=b.dataset.t;
  if(k==='music'){if(S.vol){S.pv=S.vol;S.vol=0}else S.vol=S.pv||.5;sv();setUI();b.classList.toggle('mut',!S.vol)}
  else if(k==='tier')openTier();else if(k==='log')lgOpen();
   else if(k==='power'){try{window.close()}catch(e){}toast('Hãy đóng tab trình duyệt để thoát game')}
  else panel(k)});
 h.querySelector('[data-t=music]').classList.toggle('mut',!S.vol);
 $('#hpb').onclick=()=>show('title');
 ['resize','orientationchange'].forEach(e=>addEventListener(e,()=>setTimeout(fitAll,e==='orientationchange'?250:0)));if(window.visualViewport)visualViewport.addEventListener('resize',fitAll);fitAll();
 addEventListener('keydown',e=>{if(INTRO||!$('#title').classList.contains('on'))return;const c=e.code;
  if(c==='ArrowDown'||c==='KeyS')hsel(hi+1);else if(c==='ArrowUp'||c==='KeyW')hsel(hi-1);
  else if(c==='Enter'||c==='Space'||c==='KeyJ'){e.preventDefault();act(HM[hi][0])}})}
let setBack='title';const GAME_VER='8.2';
hubInit();pwaInit();

/* ================= v5.3 — SỬA LỖI & NÂNG CẤP CHIÊU CUỐI 5 TƯỚNG ĐẦU =================
   Quy ước phiên bản  x.y
   - x +1 (y về 0): thêm ANIME MỚI (nhân vật của anime mới)
   - y +1         : bản cập nhật (sửa lỗi, cân bằng, thêm tính năng / nhân vật cho anime đã có)
   Muốn thêm bản mới: thêm 1 object lên ĐẦU mảng CHANGELOG + đổi GAME_VER (khai báo trước hubInit). */
const CHANGELOG=[
  {v:'8.2',kind:'update',title:'RPG MODE LÀM LẠI ĐÚNG THIẾT KẾ: BẢN ĐỒ TOP-DOWN + TRẬN BÀN CỜ',items:[
 'Bản đồ phiêu lưu nhìn từ trên xuống: đi 4 hướng, va chạm, làng có NPC (nhận/trả nhiệm vụ, cửa hàng, nghỉ ngơi), rương, quái lang thang, cổng sang vùng mới, minimap và tên khu vực.',
 'Chạm quái hoặc boss để vào trận riêng dạng bàn cờ: xếp đội hình, lượt theo tốc độ, di chuyển/tầm đánh, kỹ năng tốn MP, tuyệt kỹ nạp năng lượng, đổi chỗ đồng đội, tự động chiến đấu và tăng tốc.',
 'Quái RPG mới: Slime, Goblin, Sói Ma, Bộ Xương, Dơi Hang, Ma Pháp Sư Tập Sự, Golem Nhỏ. Boss có 3 giai đoạn, cảnh báo ô đỏ trước đòn mạnh, triệu hồi đàn em.',
 'Mỗi nhân vật có lớp và kỹ năng riêng (Cận chiến, Đỡ đòn, Sát thủ, Xạ thủ, Pháp sư, Hỗ trợ). HP/MP giữ giữa các trận, hồi ở lửa trại hoặc bằng thuốc.',
 'Chế độ đối kháng không bị ảnh hưởng: RPG không còn dùng engine đối kháng.']},
  {v:'8.1',kind:'update',title:'RPG: GACHA + NHÂN VẬT KHỞI ĐẦU + BẢNG MÃ',items:[
 'RPG Mode: lần đầu chọn 1 trong 5 nhân vật Link Click (Cheng Xiaoshi, Lu Guang, Qiao Ling, Li Tianchen, Li Tianxi), tặng kèm 3 Vé Triệu Hồi. Nhân vật khác nhận qua Gacha.',
 'Gacha: vé mua bằng vàng (giảm giá khi mua 10 và 100), quay x1 / x10, ba bậc N / R / SSR, bảo hiểm SSR sau 60 lượt, nhân vật trùng đổi thành Đá Nâng Cấp + vàng. Hạ boss lần đầu tặng thêm vé.',
 'Bảng nhập mã: PC gõ chữ "code", điện thoại vẽ chữ W lên màn hình (chỉ ở màn menu). Nhập Shido để đầy tiền mua vé Gacha.']},
  {v:'8.0',kind:'anime',title:'RPG MODE (BẢN THỬ ĐẦU TIÊN)',items:[
 'Chế độ RPG mới trên Hub (nút RPG MODE), tách hẳn khỏi đối kháng: chọn đội tối đa 3 nhân vật, bản đồ 4 khu vực, đánh quái theo đợt rồi tới Boss.',
 'Level 1–60, EXP, chỉ số HP/ATK/DEF/SPD/CRIT, trang bị (vũ khí, giáp, phụ kiện), đá nâng cấp, thuốc hồi phục, nhiệm vụ và rơi đồ.',
 'Save RPG riêng (có version), không đụng dữ liệu đối kháng. Quái và Boss dùng hình minh họa tạm vẽ bằng code, chờ asset thật.']},
  {v:'7.6',kind:'update',title:'SS3 CÁNH MỚI · NERF HỒI MÁU ASUNA',items:[
 'Dạng LINK SS3 dùng sprite có cánh sẵn: Kirito cánh vàng, Asuna cánh thiên thần. Bỏ cánh vẽ tay cũ.',
 'Nerf Healing Wind của Asuna: hồi mình 5% (LINK 8%), đồng đội 8% (LINK 14%) thay vì 10/16/16/26%, hồi chiêu tăng lên 7 giây (LINK 7,7 giây).']},
  {v:'7.5',kind:'update',title:'TINH CHỈNH LINK SS3',items:[
 'Đồng đội đi xuyên qua nhau, không bị đẩy nhau nữa.',
 'Dạng LINK SS3 của Kirito và Asuna luôn có cánh vàng sau lưng (đập nhẹ, nghiêng khi nhảy), hào quang vàng.',
 'Kirito và Asuna đứng chờ bằng dáng nghiêng (hết nhìn thẳng ra màn hình).']},
  {v:'7.4',kind:'update',title:'KIRITO & ASUNA: MODEL MỚI · LINK SS3 · ULTI ĐÔI',items:[
 'Model mới cho Kirito và Asuna (sprite pixel mới: đứng, đi, nhảy, ra đòn, trúng đòn).',
 'LINK SS3: khi Kirito và Asuna cùng đội, cả hai tự biến sang dạng SS3 (sprite cánh vàng / cánh thiên thần, hào quang, +8% tốc độ, kỹ năng mạnh hơn 12%, kèm LINK cũ: +10% sát thương, nạp nộ nhanh hơn).',
 'Nút ULTI ĐÔI mới (LINK, phím G, người 2 phím V): cần cả hai đầy nộ, tiêu hết nộ của cả hai, cả hai cùng tung Eternal Link với hiệu ứng riêng và đòn kết liễu chung.',
 'Training có thêm 2 VS 1 (menu TRAINING) để thử chiêu LINK; đồng đội CPU nạp nộ nhanh hơn trong chế độ này.',
 'Mục giới thiệu nhân vật của Kirito và Asuna có thêm tab LINK SS3 và xem thử ULTI ĐÔI.']},
  {v:'7.3',kind:'update',title:'REWORK KIRITO & ASUNA + LINK ĐỒNG ĐỘI',items:[
 'Kirito: Star Slash (chém sao nhiều nhịp), Phantom Dash (lướt bóng ảnh), Vertical Arc (chém vòng cung hất tung), ulti Infinite Sword. Hiệu ứng ảnh mới cho đòn thường và toàn bộ chiêu.',
 'Asuna: Sacred Slash, Healing Wind (hồi máu cho mình và đồng đội), Holy Lance (xuyên thẳng tầm xa), ulti Stacia.',
 'LINK: khi Kirito và Asuna cùng đội (2v2 hoặc 2v1) cả hai được +10% sát thương, nạp nộ nhanh hơn 40%, mở thêm chiêu Dual Arc / Healing Wind · Link (buff +25% sát thương) và ulti đôi: khi một người tung ulti, người kia cùng tung theo.']},
  {v:'7.2',kind:'update',title:'NHẠC NỀN CHO TENSURA, JUJUTSU KAISEN, SHIKANOKO',items:[
 'Thêm nhạc nền riêng cho 3 bộ trước đây chưa có nhạc: Tensura (OP Nameless Story), Jujutsu Kaisen (Ao no Sumika), Shikanoko (Shika-iro Days).',
 'Mỗi bộ dùng một bài cho cả 4 bản đồ của nó. Âm lượng đã chỉnh cho đều với các bài cũ.']},
  {v:'7.1',kind:'update',title:'SHIKANOKO — CHỈNH CHIÊU & HIỆU ỨNG',items:[
 'Sửa tên và tiểu sử cả 5 tướng theo nguyên tác. Hai chị em đổi lại cho đúng: Torako (chị, tóc vàng dài) và Anko (em, tóc tím).',
 'Đòn thường a1–a3 của 5 tướng vẽ lại thành cung chém + tia sáng, mỗi tướng có hạt hiệu ứng riêng (tim, onigiri, dấu chân mèo...).',
 'Bộ chiêu khác hẳn nhau: Noko húc bất khả cản + hất tung; Anko (em) dịch chuyển + 3 lưỡi dao; Torako (chị) bắn tim dồn + làm chậm + buff; Meme onigiri khổng lồ + lăn bất khả cản; Neko cào dồn, thu nhỏ tăng tốc, vồ từ trên cao.',
 'Sửa ảnh map hiện ở màn chọn map / STAGE / xem trước (kể cả map Tensura).']},
  {v:'7.0',kind:'anime',title:'SHIKANOKO — 5 TƯỚNG MỚI + 4 BẢN ĐỒ',items:[
 'Anime mới: Noko Shikanoko, Torako Koshi, Anko Koshi, Meme Bashame, Neko Nekoyamada (sprite, chân dung và hiệu ứng chiêu riêng từng người).',
 'Noko: hươu húc, sừng vàng phóng, đàn hươu phi nước đại, ulti Thần Hươu. Anko (em, tóc tím): dao phi, xuyên ảnh, yandere bùng nổ. Torako (chị, tóc vàng): bắn tim, làm chậm, mưa tim. Meme: onigiri hạng nặng, núi cơm tràn. Neko: cào nhanh, dấu chân mèo, thần mèo phẫn nộ.',
 '4 bản đồ ảnh: Cổng Trường Sakura, Lớp Học Hươu, Sân Thượng Trường, Con Đường Về Nhà.',
 'Đòn thường a1–a3 của 5 tướng mới có hiệu ứng ảnh riêng.']},
  {v:'7.0',kind:'update',title:'ĐÒN THƯỜNG DÙNG ẢNH HIỆU ỨNG',items:[
 'Đòn thường (3 nhịp) của Xiaoshi, Lu Guang, Qiao Ling, Tianchen, Tianxi, Kirito, Asuna, Tohka, Gojo, Yuji, Megumi, Rimuru, Milim, Veldora có hiệu ứng chém riêng bằng ảnh.']},
{v:'6.2',kind:'update',title:'TENSURA — 4 BẢN ĐỒ ẢNH MỚI',items:[
 'Thay 4 bản đồ Tensura: Thành Phố Tempest, Vương Quốc Drago, Thành Phố Ma Vương, Thung Lũng Gió.']},
{v:'6.1',kind:'update',title:'TENSURA — LÀM LẠI HIỆU ỨNG & BỘ CHIÊU',items:[
 'Hiệu ứng chiêu của Rimuru, Milim, Veldora dùng trực tiếp ảnh tách từ sprite sheet: rồng nước, rồng lửa vàng, lốc xoáy, cột nước/cột sét, gai huyết, ma pháp trận.',
 'Bộ chiêu khác biệt rõ: Rimuru khống chế + làm chậm, Milim xung phong áp sát, Veldora hạng nặng hất tung.',
 'Ulti đánh trúng khu vực quanh đối thủ với ma pháp trận và nhiều cột/gai nổ lần lượt.']},
{v:'6.0',kind:'anime',title:'TENSURA — KIỂU SLIME TRỌNG SINH',items:[
 'Thêm 3 nhân vật: Rimuru Tempest (đa năng), Milim Nava (cận chiến hủy diệt), Veldora Tempest (Long Vương sát thương lớn).',
 'Mỗi nhân vật có sprite, chân dung, tiểu sử và bộ chiêu riêng: đạn Đao Nước / Hắc Lôi / Dragon Buster / Thiên Lôi, cùng ulti nhiều đòn.',
 'Thêm 4 bản đồ vẽ bằng code: Rừng Jura Tempest, Thành Tempest, Hang Rồng Veldora, Đấu Trường Ma Vương.']},
{v:'5.3',kind:'update',title:'SỬA LỖI & NÂNG CẤP CHIÊU CUỐI',items:[
 'Sửa lỗi chiêu cuối của 5 tướng LINK·CLICK (Xiaoshi, Lu Guang, Qiao Ling, Tianchen, Tianxi) không gây sát thương đòn kết thúc.',
 'Nâng cấp hiệu ứng hình ảnh hoành tráng cho chiêu cuối của 5 tướng này bằng hệ thống hạt (particle) và rung màn hình mới.',
 'Tăng phạm vi ảnh hưởng (hitbox) của các chiêu cuối để dễ trúng mục tiêu hơn.']},
{v:'5.2',kind:'update',title:'XEM CHIÊU BẰNG ENGINE THẬT',items:[
 'Phần xem trước chiêu giờ chạy chính engine của game: đúng hiệu ứng, tốc độ, sát thương và hồi chiêu như trong trận (hình nộm không bao giờ chết).',
 'Có nút chuyển sang bản mô phỏng nhẹ nếu máy yếu hoặc bị giật.',
 'Chiêu ngẫu nhiên (Túi Thần Kỳ) ép ra đúng dạng bạn chọn; Tohka có thể xem cả dạng Tối Thượng và cảnh biến hình thật.']},
{v:'5.1',kind:'update',title:'NHẬT KÝ CẬP NHẬT · TIỂU SỬ · XEM TRƯỚC CHIÊU',items:[
 'Thêm Nhật ký cập nhật (nút cuốn sổ góc trên bên phải, hoặc bấm vào số VER ở góc dưới) + quy ước đánh số phiên bản x.y.',
 'CHARACTER / COLLECTION: bấm vào nhân vật để xem TIỂU SỬ, chỉ số và danh sách chiêu thức.',
 'Xem trước từng chiêu bằng animation (đòn thường, kỹ năng 1-2-3, ulti) kèm sát thương / hồi chiêu / năng lượng.',
 'Chiêu có nhiều dạng được tách riêng: Túi Thần Kỳ của Doraemon (4 bảo bối ngẫu nhiên), Tohka thường → Tối Thượng (kèm cảnh biến hình).']},
{v:'5.0',kind:'anime',title:'JUJUTSU KAISEN',items:[
 'Thêm Gojo Satoru, Yuji Itadori, Megumi Fushiguro + 4 map Chú Thuật.',
 'Hiệu ứng JJK FX 5.0 vẽ hoàn toàn bằng code: Hắc Thiểm, Ngọc Khuyển, Nue, Cóc Thần, Vô Lượng Không Xứ, Chimera Shadow Garden…',
 'Biến hình 5.0: mỗi lần biến hình đều hồi đầy máu; Tohka FX 5.0 (Sandalphon, Thiên Cung Phán Quyết).',
 'Điểm sức mạnh META + Tier List tự tính lại từ mô phỏng 100.000 trận AI vs AI.']},
{v:'4.2',kind:'update',title:'CÂN BẰNG & ĐÒN THƯỜNG RIÊNG',items:[
 'Đòn thường riêng cho Doraemon, Nobita, Kirito, Asuna, Tohka, Kurumi; ulti riêng cho 5 tướng Link Click.',
 'Tohka: tăng sát thương x1.3 (cả dạng thường và Tối Thượng).']},
{v:'4.1',kind:'update',title:'GIAO DIỆN HUB MỚI',items:[
 'Hub v4.0: chữ pixel, cảnh nền vẽ bằng code, nhân vật thật chạy ngoài menu.',
 'Logo LINK ⛓ CLICK mới, intro video → logo → hub, nút trong trận vẽ lại kiểu pixel.']},
{v:'4.0',kind:'anime',title:'DATE A LIVE',items:[
 'Thêm Tohka Yatogami (2 dạng: thường / Tối Thượng, có thanh biến hình riêng) và Kurumi Tokisaki (thuần tầm xa).',
 '4 map Date A Live; đạn / bom / phân thân / vùng thời gian của Kurumi là entity có cảnh báo.']},
{v:'3.0',kind:'anime',title:'SWORD ART ONLINE',items:[
 'Thêm Kirito (song kiếm) và Asuna (đâm xuyên tốc độ) + 4 map SAO.',
 'Hiệu ứng chiêu riêng cho Kirito / Asuna, hệ VFX vẽ bằng code theo họa tiết sprite sheet.']},
{v:'2.0',kind:'anime',title:'DORAEMON UPDATE',items:[
 'Thêm Doraemon và Nobita Nobi + 4 map (Nobita\'s Room, Empty Lot, School, Future City).',
 'Nhạc nền riêng cho map Doraemon; Nobita triệu hồi Doraemon khi ulti.']},
{v:'1.1',kind:'update',title:'HỆ THỐNG & CHẾ ĐỘ CHƠI',items:[
 'Thêm 2 VS 2, 1 VS 2, 2 VS 1, Training, Collection, Thành tích, Thống kê, Cài đặt.',
 'Cài như app, chơi offline, tự cập nhật khi có bản mới.']},
{v:'1.0',kind:'anime',title:'LINK·CLICK RA MẮT',items:[
 'Cheng Xiaoshi, Lu Guang, Qiao Ling, Li Tianchen, Li Tianxi.',
 'Đòn thường 3 nhịp + 3 kỹ năng + ulti, VS CPU và 2 PLAYERS.']}
];
const VER_RULES=['THÊM ANIME MỚI  →  x + 1  (y về 0)   ví dụ 5.1 → 6.0','BẢN CẬP NHẬT (lỗi, cân bằng, tính năng, thêm nhân vật anime cũ)  →  y + 1   ví dụ 5.0 → 5.1'];

/* ---------- XEM TRƯỚC BẰNG ENGINE THẬT: chạy 1 trận ẩn (mode 'tr') với hình nộm, rồi chép canvas game sang khung xem ---------- */
const RE={t:0,acc:0,last:0,fired:false,endAt:0,mute:false,on:false,
 fail(){PV.real=false;RE.on=false;const b=$('#cdt');if(b)b.innerHTML='<b>XEM: MÔ PHỎNG</b>';G=null;selMove(PV.k,PV.v)}};
function reInit(form,k,v){const bid=form.id.replace('_x',''),bc=MV.chars().find(c=>c.id===bid)||MV.chars()[0];
 const stg=MV.stages().find(x=>x.fr===bc.fr)||MV.stages()[0];
 const dsrc=MV.chars().find(c=>c.id===(bid==='luguang'?'xiaoshi':'luguang')),dc={...dsrc,hp:1e7};
 G={hl:[0,0,0,0],en:[],sp:[],mode:'tr',p:[form,dc],pi:[0,1],stg:stg,w:[0,0],rn:1,pj:[],pt:[],tx:[],rg:[],cb:[],env:[],t:0,sh:0,hs:0,slo:0};G.st=stg;
 G.f=[mkF(form,0,1,0,false),mkF(dc,0,-1,1,false)];G.cine=null;G.ph='fight';G.pc=0;G.tm=5940;G.rw=-1;G.msg='';
 RE.form=form;RE.on=true;RE.acc=0;RE.last=0;PV.cv.width=960;PV.cv.height=540;cam.z=1;cam.x=WW/2+30;reReset()}
function reReset(){const f=G.f[0],d=G.f[1];G.f=[f,d];const s0=PV.plan.seq[0],kd=s0.kind,m0=s0.m;
 const dist=kd==='melee'?(m0.mvx?190:58):(kd==='ndora'?120:150),dxp=WW/2+100;
 f.c=RE.form;f.base=RE.form;f.tfT=(RE.form.id.endsWith('_x'))?1e9:0;
 d.x=dxp;f.x=dxp-dist;f.face=1;d.face=-1;
 for(const q of [f,d]){q.y=GY;q.vx=q.vy=0;q.st='idle';q.mv=null;q.mn='';q.mf=0;q.hs=0;q.inv=0;q.sl=0;q.lock=0;q.rev=0;q.mark=0;q.mk=0;q.buf={};q.prev={};q.cd=[0,0,0];q.hit=false;q.hd=false;q.fl=0;q.cmb=0;q.cmbT=0;q.dr=null;q.pw=0;q.pwT=0;q.shr=0;q.haste=0;q.obs=0;q.dmgT=0;q.gh=[];q.hp=q.c.hp;q.dh=q.hp}
 f.m=100;f.tg=100;G.pj=[];G.en=[];G.sp=[];G.rg=[];G.pt=[];G.tx=[];G.cb=[];G.cine=null;G.hs=0;G.slo=0;G.sh=0;RE.t=0;RE.fired=false;RE.endAt=0}
function reScript(){for(const x in T)T[x]=0;const k=PV.k,t=RE.t;
 if(k==='a1'){if(t>=20&&t<=84&&((t-20)%12)<2)T.a=1}
 else if(t>=20&&t<23){T[k==='ult'?'ult':k==='tf'?'tf':k]=1}}
function reAfter(){const f=G.f[0],d=G.f[1],k=PV.k;d.hp=d.c.hp;d.dh=d.hp;
 const base=RE.form.mv[k];if(base&&base.rnd&&f.st==='atk'&&f.mn===k&&f.mf===0){const vr=base.rnd[PV.v%base.rnd.length];f.mv=vr;G.tx.pop();txt(f.x,f.y-92,vr.nm,f.c.col)}
 if(f.st==='atk'||G.cine)RE.fired=true;
 if(RE.fired&&f.st==='idle'&&!G.cine&&!G.en.length&&!G.pj.length){if(!RE.endAt)RE.endAt=RE.t}else if(f.st!=='idle'||G.cine)RE.endAt=0;
 if((RE.endAt&&RE.t-RE.endAt>=50)||RE.t>520)reReset()}
function reTick(ts){if(!G||!RE.on)return;if(!RE.last)RE.last=ts;const dt=Math.min(100,ts-RE.last||16);RE.last=ts;RE.acc+=dt;let n=0;const sv0=S.vib;S.vib=false;RE.mute=true;
 try{while(RE.acc>=16.667&&n<3){reScript();step();reAfter();RE.t++;RE.acc-=16.667;n++}if(n===3)RE.acc=0;render()}finally{RE.mute=false;S.vib=sv0;for(const x in T)T[x]=0}
 const c=PV.c;c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,cv.width,cv.height,0,0,PV.cv.width,PV.cv.height)}

/* ---------- giao diện ---------- */
const E=(t,a,h)=>{const e=document.createElement(t);if(a)for(const k in a)e[k]=a[k];if(h!=null)e.innerHTML=h;return e};
function selMove(k,v){PV.k=k;PV.v=v||0;PV.t=0;PV.plan=plan(PV.form,k,PV.v);if(PV.real){try{reInit(PV.form,k,PV.v)}catch(e){console.warn('engine init lỗi',e);PV.real=false;RE.on=false;G=null;const b=$('#cdt');if(b)b.innerHTML='<b>XEM: MÔ PHỎNG</b>'}}if(!PV.real){PV.cv.width=960;PV.cv.height=540}
 document.querySelectorAll('#cdm .tb').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 const vb=$('#cdv');vb.innerHTML='';const mm=PV.form.mv[k];
 if(mm&&mm.rnd){vb.append(E('div',{className:'sub'},'Chiêu này ra NGẪU NHIÊN 1 trong '+mm.rnd.length+' dạng — chọn để xem từng dạng:'));mm.rnd.forEach((r,i)=>{const b=E('button',{className:'tb'+(i===PV.v?' on':'')},`<b>${i+1}</b> ${r.nm}`);b.onclick=()=>{sfx(520,.05,'square',.05);selMove(k,i)};vb.append(b)})}
 const nm=k==='a1'?'ĐÒN THƯỜNG (COMBO)':((mm&&mm.rnd)?`${mm.nm} · ${mm.rnd[PV.v].nm}`:(mm&&mm.nm)||'');
 const d=descOf(PV.plan);$('#cdi').innerHTML=`<b style="color:${HEX(PV.form.col)}">${nm}</b><br>${d.map(x=>'• '+x).join('<br>')}`}
function buildForm(form){PV.form=form;const mv=$('#cdm');mv.innerHTML='';
 const lab={a1:'ĐÒN THƯỜNG',s1:'KỸ NĂNG 1',s2:'KỸ NĂNG 2',s3:'KỸ NĂNG 3',ult:'ULTI',tf:'BIẾN HÌNH',lk:'ULTI ĐÔI (LINK)'};
 ['a1','s1','s2','s3','ult','tf','lk'].forEach(k=>{const m=form.mv[k];if(!m)return;const sub=k==='a1'?'Combo 3 nhịp':(m.nm||'');const b=E('button',{className:'tb'},`<b>${lab[k]}</b><small>${sub}</small>`);b.dataset.k=k;b.onclick=()=>{sfx(520,.05,'square',.05);selMove(k,0)};mv.append(b)});
 const st=$('#cdst'),mx=MV.chars().reduce((a,c)=>({hp:Math.max(a.hp,c.hp),spd:Math.max(a.spd,c.spd),jmp:Math.max(a.jmp,c.jmp)}),{hp:1,spd:1,jmp:1});
 const bar=(l,v,m)=>`<div class="pb"><span>${l}</span><i><u style="width:${Math.round(v/m*100)}%;background:${HEX(form.col)}"></u></i><em>${v}</em></div>`;
 st.innerHTML=bar('HP',form.hp,Math.max(mx.hp,form.hp))+bar('TỐC ĐỘ',form.spd,Math.max(mx.spd,form.spd))+bar('NHẢY',form.jmp,Math.max(mx.jmp,form.jmp));
 selMove(form.mv.s1?'s1':'a1',0)}
window.cdOpen=function(id){const base=MV.chars().find(c=>c.id===id);if(!base)return;const alt=CHX[id+'_x'];
 $('#cdn').textContent=base.n;$('#cdn').style.color=HEX(base.col);$('#cdr').textContent=`${base.fr} · ${base.role}`;
 const bio=BIO[id]||['Chưa có tiểu sử.'];$('#cdbio').innerHTML=bio.map(p=>`<p>${p}</p>`).join('');
 const ff=$('#cdf');ff.innerHTML='';if(alt){[['THƯỜNG',base],[alt.tab||'TỐI THƯỢNG',alt]].forEach(([t,f],i)=>{const b=E('button',{className:'tb'+(i?'':' on')},`<b>${t}</b>`);b.onclick=()=>{sfx(520,.05,'square',.05);ff.querySelectorAll('.tb').forEach(x=>x.classList.toggle('on',x===b));buildForm(f)};ff.append(b)})}
 // canvas
 PV.cv=$('#cdc');PV.c=PV.cv.getContext('2d');PV.c.imageSmoothingEnabled=false;PV.cv.width=960;PV.cv.height=540;
 const tg=E('button',{className:'tb on',id:'cdt'},`<b>XEM: ${PV.real?'ENGINE THẬT':'MÔ PHỎNG'}</b>`);tg.onclick=()=>{sfx(520,.05,'square',.05);PV.real=!PV.real;tg.innerHTML=`<b>XEM: ${PV.real?'ENGINE THẬT':'MÔ PHỎNG'}</b>`;if(!PV.real){RE.on=false;G=null}selMove(PV.k,PV.v)};ff.append(tg);
 show('cd');buildForm(base);pvStartLoop();const sc=$('#cd');if(sc)sc.scrollTop=0};
window.lgOpen=function(){const L=$('#lgl');L.innerHTML='';
 $('#lgv').innerHTML=`PHIÊN BẢN HIỆN TẠI <b>${GAME_VER}</b>`;$('#lgr').innerHTML=VER_RULES.map(x=>'• '+x).join('<br>');
 CHANGELOG.forEach(e=>{const d=E('div',{className:'lge'+(e.kind==='anime'?' an':'')},`<div class="lgh"><span class="lgn">${e.v}</span><span class="lgt">${e.kind==='anime'?'ANIME MỚI':'CẬP NHẬT'}</span><b>${e.title}</b></div><ul>${e.items.map(i=>`<li>${i}</li>`).join('')}</ul>`);L.append(d)});show('lgs');const sc=$('#lgs');if(sc)sc.scrollTop=0};
$('#lgb').onclick=()=>show('title');
$('#cdb').onclick=()=>{RE.on=false;G=null;for(const x in T)T[x]=0;show('hp')};
const hv=document.getElementById('hver');if(hv){hv.style.cursor='pointer';hv.onclick=()=>{sfx(520,.05,'square',.05);lgOpen()}}
window.__v51={BIO,CHANGELOG,plan,PV,FX};

$('#selok').onclick=e=>{e.preventDefault();selOk()};
$('#sb').onclick=()=>{if(sel.step>0){sel.step--;buildSel()}else show('title')};
$('#pb').onclick=pauseG;$('#pc').onclick=()=>{G.pause=0;show('')};$('#ps').onclick=()=>{setBack='pause';setUI();show('set')};$('#pq').onclick=()=>{G=null;show('title')};
$('#sx').onclick=()=>show(setBack);$('#er').onclick=()=>{if(G.pi&&G.pi.length>2)startM(1);else{sel.p=G.p.slice();startM()}};$('#eq').onclick=()=>{G=null;show('title')};
$('#sv').oninput=e=>{S.vol=+e.target.value;sv()};$('#sl').onchange=e=>{S.low=e.target.checked;sv()};$('#so').oninput=e=>{S.op=+e.target.value;setUI();sv()};$('#sbt').onchange=e=>{S.bt=e.target.checked;sv();setUI()};$('#sj').onchange=e=>{S.vib=e.target.checked;sv()};
document.addEventListener('contextmenu',e=>e.preventDefault());
let last=0,acc=0,fa=[],pstart=false;
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(100,ts-last||16);last=ts;
 if(G&&document.body.classList.contains('battle')&&!G.pause){acc+=dt;let n=0;while(acc>=16.667&&n<3){step();acc-=16.667;n++}if(n===3)acc=0;render();
  fa.push(dt);if(fa.length>120){if(!S.low&&fa.reduce((a,b)=>a+b)/fa.length>22){S.low=true;sv();txt(WW/2,60,'Đã bật giảm hiệu ứng','#fff')}fa=[]}
  const p=pads()[0];if(p&&p.buttons[9]&&p.buttons[9].pressed){if(!pstart)pauseG();pstart=true}else pstart=false}
 else if(thumbs.length&&document.getElementById('sel').classList.contains('on'))thumbDraw()}
requestAnimationFrame(loop);setUI();
setInterval(()=>{if(typeof G==='undefined'||!G||!G.f||!document.body.classList.contains('battle'))return;const f=G.f[0];if(!f)return;const el=id=>document.getElementById(id),pv=(id,k,v)=>{const e=el(id);if(e)e.style.setProperty(k,v)};
 ['b1','b2','b3'].forEach((id,i)=>{const mv=f.c.mv['s'+(i+1)];if(!mv)return;const mx=Math.max(mv.cd||1,mv.cd2||0,1);pv(id,'--cd',Math.max(0,Math.min(1,f.cd[i]/mx)).toFixed(3))});
 const u=el('bu');if(u){pv('bu','--p',Math.min(1,f.m/100).toFixed(3));u.classList.toggle('rdy',f.m>=100)}
 const l=el('btl');if(l){const pt=f.duo?duoP(f):null;l.style.display=(f.duo&&f.c.mv.lk)?'flex':'none';if(pt){pv('btl','--p',Math.min(1,Math.min(f.m,pt.m)/100).toFixed(3));l.classList.toggle('rdy',f.m>=100&&pt.m>=100)}}const t=el('btf');if(t){const x=f.c.tf===2||f.c.id==='tohka_x';pv('btf','--p',(x?Math.min(1,f.tfT/900):Math.min(1,f.tg/100)).toFixed(3));t.classList.toggle('rdy',!x&&f.tg>=100)}},90);
/* ================= INTRO: video → logo LINK·CLICK 5.0 → hub ================= */
const INTROV='assets/video/intro.mp4';
function logoRun(done){const L=$('#logo'),c=$('#lg'),x=c.getContext('2d'),oc=mkC(480,270),ox=oc.getContext('2d');L.style.display='flex';L.style.opacity=1;
 const s=6,w=lgWidth(s),x0=Math.round((480-w)/2),y0=88,n=9;
 const st=Array.from({length:90},()=>({x:R()*480,y:R()*270,v:.05+R()*.25,p:R()*6,z:R()<.15?2:1}));
 let t0=0,t=0,fin=false,said=[],hit=0,clk=0,fl=0,chs=0;const T0=22,GAP=4,DUR=16,TI=T0+(n-1)*GAP+DUR;
 const finish=()=>{if(fin)return;fin=true;L.onpointerdown=null;document.removeEventListener('keydown',kd);done()};
 const kd=e=>{if(t>6&&(e.code==='Enter'||e.code==='Space'||e.code==='Escape'))finish()};
 document.addEventListener('keydown',kd);L.onpointerdown=()=>{if(t>6)finish()};
 function fr(now){if(fin)return;requestAnimationFrame(fr);if(!t0)t0=now;t=(now-t0)/16.667;
  x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,480,270);
  st.forEach(q=>{q.y+=q.v;if(q.y>270){q.y=0;q.x=R()*480}x.globalAlpha=Math.sin(t*.07+q.p)>0?1:.4;x.fillStyle='#cfd8ff';x.fillRect(q.x|0,q.y|0,q.z,q.z)});x.globalAlpha=1;
  ox.clearRect(0,0,480,270);
  const chp=cl((t-(T0+4*GAP+DUR*.6))/12,0,1),curp=cl((t-TI-8)/22,0,1);
  if(chp>0&&!chs){chs=1;try{sfx(520,.08,'square',.08,500)}catch(e){}}
  if(t>=TI+30&&!clk){clk=1;try{sfx(1800,.04,'square',.09);sfx(900,.1,'triangle',.08,-300)}catch(e){}}
  drawLogo(ox,x0,y0,s,{dy:i=>{const p=cl((t-T0-i*GAP)/DUR,0,1);return -Math.pow(1-p,2)*150},vis:i=>{const p=(t-T0-i*GAP)/DUR;if(p>0&&!said[i]){said[i]=1;try{sfx(260+i*45,.06,'square',.06,160)}catch(e){}}return p>0?1:0},chain:chp>0?(1+Math.sin(chp*3.14)*.6)*chp:0,cur:curp,burst:t>=TI+30?Math.max(0,1-(t-TI-30)/14):0,ribbon:3,ribA:cl((t-TI-22)/14,0,1)});
  if(t>=TI&&!hit){hit=1;fl=1;try{sfx(90,.5,'sawtooth',.2,-50);sfx(1400,.12,'square',.07,-900)}catch(e){}}
  if(t>TI+34&&t<TI+84){const bx=x0-40+(t-TI-34)*10;ox.globalCompositeOperation='source-atop';ox.fillStyle='rgba(255,255,255,.72)';ox.beginPath();ox.moveTo(bx,y0-8);ox.lineTo(bx+22,y0-8);ox.lineTo(bx+2,y0+7*s+8);ox.lineTo(bx-20,y0+7*s+8);ox.closePath();ox.fill();ox.globalCompositeOperation='source-over'}
  const sh=t>TI&&t<TI+14?(R()-.5)*6*(1-(t-TI)/14):0;x.save();x.translate(sh|0,(sh*.6)|0);x.drawImage(oc,0,0);x.restore();
  if(t>=TI+40){const cs='BY HUNGSHIDO',cw=pxW(cs,2);pxRun(x,cs,Math.round((480-cw)/2),240,2,{rows:['#c4b8ff'],en:1,ow:1,ext:'#2c1068',al:cl((t-TI-40)/16,0,1)})}
  if(fl>.01){x.fillStyle='rgba(255,255,255,'+fl+')';x.fillRect(0,0,480,270);fl*=.86}
  if(t>TI+150){x.fillStyle='rgba(0,0,0,'+cl((t-TI-150)/22,0,1)+')';x.fillRect(0,0,480,270)}
  if(t>TI+172)finish()}
 requestAnimationFrame(fr)}
function introStart(){const I=$('#intro'),v=$('#iv'),tap=$('#itap'),sk=$('#iskip');let went=false,started=false;
 const endIntro=()=>{INTRO=false;const Lg=$('#logo');Lg.style.opacity=0;setTimeout(()=>{Lg.style.display='none'},500);$('#hub').classList.add('hshow');try{mplay()}catch(e){}};
 const toLogo=()=>{if(went)return;went=true;try{v.pause()}catch(e){}I.style.display='none';INTROM=false;try{mplay()}catch(e){}logoRun(endIntro)};
 const skipAll=()=>{if(went)return;went=true;try{v.pause()}catch(e){}I.style.display='none';INTROM=false;endIntro()};
 /* Điện thoại (nhất là iPhone) hay lỗi với blob: URL → thử data: URI trước, lỗi thì mới thử blob */
 const setSrc=()=>{started=false;try{v.src=INTROV}catch(e){return false}try{v.load()}catch(e){return false}return true};
 const ok=()=>{tap.style.display='none'};
 /* Trình duyệt điện thoại chặn tự phát có tiếng → phát tắt tiếng cho thấy video ngay, chạm màn hình để bật tiếng */
 const go=()=>{v.muted=false;const p=v.play();if(p&&p.then)p.then(ok).catch(()=>{v.muted=true;const q=v.play();if(q&&q.then)q.then(ok).catch(()=>{tap.style.display='block'})})};
 v.addEventListener('ended',toLogo);
 v.addEventListener('error',()=>{if(went)return;toLogo()});
 v.addEventListener('playing',()=>{ok();setTimeout(()=>sk.classList.add('on'),500)});
 v.addEventListener('canplay',()=>{if(started)return;started=true;go()});
 if(!setSrc()){toLogo();return}
 sk.classList.add('on');
 I.addEventListener('pointerdown',e=>{if(e.target===sk){e.preventDefault();skipAll()}else if(tap.style.display==='block')go();else if(v.muted&&!v.paused)v.muted=false});
 addEventListener('keydown',e=>{if(!went&&(e.code==='Enter'||e.code==='Space'||e.code==='Escape')){if(tap.style.display==='block')go();else skipAll()}});
 setTimeout(()=>{if(!went&&v.paused&&tap.style.display!=='block'&&v.currentTime===0)toLogo()},12000)}

/* ================= TIER LIST ================= */
const TIERS=[['S','#ff7f7f'],['A','#ffbf7f'],['B','#ffdf7f'],['C','#bfff7f'],['D','#7fbfff']];
let tmode='meta',TST={};
try{TST=JSON.parse(localStorage.getItem('lkT')||'{}')}catch(e){}
TST.char=TST.char||{};TST.stage=TST.stage||{};
const tsave=()=>{try{localStorage.setItem('lkT',JSON.stringify(TST))}catch(e){}};
let tsel=null;
function tItems(){return tmode!=='stage'?MV.chars().map(c=>({k:c.id,n:c.n,c})):MV.stages().map(st=>({k:st.n,n:st.n,st}))}
function tEl(it){const d=document.createElement('div');d.className='ti'+(tmode==='stage'?' stg':'');d.dataset.k=it.k;
 if(tmode!=='stage'){const cv=document.createElement('canvas');cv.width=64;cv.height=80;d.append(cv);const P=SP[it.k];try{if(P&&P.p&&P.p.complete&&P.p.naturalWidth)cv.getContext('2d').drawImage(P.p,0,0,64,80);else{const x=cv.getContext('2d');x.fillStyle=it.c.col||'#8b6cff';x.fillRect(0,0,64,80)}}catch(e){}}
 else{const i=document.createElement('i'),b=(typeof BGD!=='undefined'&&BGD[it.k])||(typeof NEWBG!=='undefined'&&NEWBG[it.k]);i.style.backgroundImage=b?`url(${b})`:`linear-gradient(${it.st.sky[0]},${it.st.sky[1]})`;d.append(i)}
 const sp=document.createElement('span');sp.textContent=it.n;d.append(sp);
 if(tmode==='meta'){const m=META.get(it.k);if(m){const u=document.createElement('u');u.textContent=m.n?Math.round(m.wr*100)+'% · '+m.n:'—';const pv=TPREV[it.k];if(pv&&pv!==m.t){const a=document.createElement('s');const up=TORD.indexOf(m.t)<TORD.indexOf(pv);a.className=up?'up':'dn';a.textContent=up?'▲':'▼';u.append(a)}d.append(u)}
  d.onclick=e=>{e.stopPropagation();sfx(520,.04,'square',.04);if(m)toast(`${it.n} · Meta ${m.s.toFixed(0)} · ${m.n?`Thắng ${m.w}/${m.n} (${Math.round(m.wr*100)}%)`:'chưa có trận nào'}`)};return d}
 d.onclick=e=>{e.stopPropagation();sfx(520,.04,'square',.04);tsel=(tsel===it.k)?null:it.k;tRender()};
 if(tsel===it.k)d.classList.add('sel');return d}
function tRender(){const L=$('#tl');L.innerHTML='';const meta=tmode==='meta';if(meta)META=metaCalc();const M=meta?metaMap():TST[tmode],items=tItems();
 const mkRow=(lab,col,key)=>{const r=document.createElement('div');r.className='tr';r.id=key==='?'?'tpool':'';const b=document.createElement('b');b.textContent=lab;b.style.background=col;const z=document.createElement('div');r.append(b,z);
  const put=()=>{if(meta||tsel==null)return;sfx(660,.05,'square',.05);if(key==='?')delete M[tsel];else M[tsel]=key;tsel=null;tsave();tRender()};
  r.onclick=put;items.filter(it=>(M[it.k]||'?')===key).forEach(it=>z.append(tEl(it)));L.append(r);return r};
 TIERS.forEach(([l,c])=>mkRow(l,c,l));if(!meta)mkRow('?','#6a5fb0','?');
 $('#thint').textContent=meta?'Meta = điểm gốc từ mô phỏng '+simInfo()+' trận AI-vs-AI, trộn dần với tỉ lệ thắng thật của từng tướng trong các trận bạn đã đấu. Chạm tướng để xem chi tiết.':tsel==null?'Chạm 1 mục để chọn, rồi chạm hàng S / A / B / C / D để xếp. Chạm "?" để bỏ ra.':'Đã chọn — giờ chạm vào hàng muốn xếp vào.';
 $('#ttm').classList.toggle('on',meta);$('#trs').textContent=meta?'RESET META':'RESET';tSimUI();tLive();$('#ttc').classList.toggle('on',tmode==='char');$('#tts').classList.toggle('on',tmode==='stage')}
function tSavePNG(){const items=tItems(),M=tmode==='meta'?metaMap():TST[tmode],W=920,LW=90,IW=tmode!=='stage'?72:128,IH=tmode!=='stage'?96:72,per=Math.floor((W-LW-8)/(IW+6));
 const rows=TIERS.map(([l,c])=>({l,c,it:items.filter(i=>M[i.k]===l)}));
 const hs=rows.map(r=>Math.max(1,Math.ceil(r.it.length/per))*(IH+24)+8);const H=hs.reduce((a,b)=>a+b,0)+50;
 const cv=mkC(W,H),x=cv.getContext('2d');x.fillStyle='#120f2a';x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('TIER LIST — LINK·CLICK ('+(tmode==='meta'?'Meta':tmode==='char'?'Characters':'Stages')+')',W/2,34);
 let y=50;rows.forEach((r,ri)=>{x.fillStyle='#0d0a33';x.fillRect(0,y,W,hs[ri]-4);x.fillStyle=r.c;x.fillRect(0,y,LW,hs[ri]-4);x.fillStyle='#120f2a';x.font='bold 44px sans-serif';x.textAlign='center';x.fillText(r.l,LW/2,y+hs[ri]/2+14);
  r.it.forEach((it,i)=>{const cx=LW+8+(i%per)*(IW+6),cy=y+6+Math.floor(i/per)*(IH+24);
   if(tmode!=='stage'){const P=SP[it.k];try{if(P&&P.p&&P.p.naturalWidth)x.drawImage(P.p,cx,cy,IW,IH);else{x.fillStyle=it.c.col||'#8b6cff';x.fillRect(cx,cy,IW,IH)}}catch(e){x.fillStyle='#8b6cff';x.fillRect(cx,cy,IW,IH)}}
   else{const g=x.createLinearGradient(0,cy,0,cy+IH);g.addColorStop(0,it.st.sky[0]);g.addColorStop(1,it.st.sky[1]);x.fillStyle=g;x.fillRect(cx,cy,IW,IH)}
   x.fillStyle='#fff';x.font='bold 12px sans-serif';x.textAlign='center';x.fillText(it.n.length>18?it.n.slice(0,17)+'…':it.n,cx+IW/2,cy+IH+14)});y+=hs[ri]});
 try{cv.toBlob(bl=>{if(!bl){toast('Không lưu được ảnh');return}const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='tierlist-'+tmode+'.png';document.body.append(a);a.click();a.remove();toast('Đã tạo ảnh tier list');setTimeout(()=>URL.revokeObjectURL(u),20000)},'image/png')}catch(e){toast('Không thể xuất PNG khi mở trực tiếp file://')}}

/* ===== META: điểm sức mạnh gốc + tỉ lệ thắng thật, tự cập nhật theo thời gian thực ===== */
const SIMWR={"tohka": 0.998, "kurumi": 0.9251, "megumi": 0.8141, "gojo": 0.7978, "nobita": 0.5607, "tianxi": 0.5078, "asuna": 0.5076, "xiaoshi": 0.5019, "kirito": 0.4475, "luguang": 0.3044, "yuji": 0.2925, "qiaoling": 0.2338, "tianchen": 0.107, "doraemon": 0.003};/* tỉ lệ thắng từ mô phỏng 100.000 trận AI-vs-AI */
const TORD=['S','A','B','C','D'];let META=new Map(),TPREV={},TSIG='';
const mBase=id=>String(id).replace(/_x$/,'');
function mLoad(){try{return JSON.parse(localStorage.getItem('lkM')||'{}')}catch(e){return {}}}
function metaRec(w){if(!G||!G.f||sel.mode==='tr'||G.f.length>2)return;const a=mBase(G.f[0].c.id),b=mBase(G.f[1].c.id);if(a===b)return;
 const M=mLoad(),win=w===0?a:b,lose=w===0?b:a;(M[win]=M[win]||{w:0,n:0}).w++;M[win].n++;(M[lose]=M[lose]||{w:0,n:0}).n++;
 try{localStorage.setItem('lkM',JSON.stringify(M))}catch(e){}}
function mPower(c){const m=c.mv||{},d=k=>(m[k]&&m[k].d)||0,combo=d('a1')+d('a2')+d('a3');
 const sk=['s1','s2','s3'].reduce((q,k)=>{const x=m[k];return x?q+(x.d||0)*(100/Math.max(40,x.cd||60)):q},0);
 const u=m.ult||{},ult=((u.fin&&u.fin.d)||0)+(u.rehit?((u.ac||0)/u.rehit)*(u.d||0):(u.d||0));
 return (c.hp||1000)/12+(c.spd||1.8)*18+combo*.5+sk*.25+ult*.35}
function metaCalc(){const cs=MV.chars().filter((c,i,a)=>a.findIndex(z=>z.id===c.id)===i),st=mLoad();
 const raw=cs.map(mPower),lo=Math.min(...raw),hi=Math.max(...raw)||1;
 const L=cs.map((c,i)=>{const base=simWr(c.id)!=null?simWr(c.id)*100:(hi>lo?(raw[i]-lo)/(hi-lo)*100:50),r=st[c.id]||{w:0,n:0},wr=(r.w+3)/(r.n+6),live=Math.max(0,Math.min(100,50+(wr-.5)*200)),wt=r.n/(r.n+12);
  return {id:c.id,s:base*(1-wt)+live*wt,w:r.w,n:r.n,wr:r.n?r.w/r.n:0}});
 L.sort((a,b)=>b.s-a.s);const N=L.length,cut=[.15,.40,.70,.90];
 L.forEach((x,i)=>{const f=(i+.5)/N;x.t=f<cut[0]?'S':f<cut[1]?'A':f<cut[2]?'B':f<cut[3]?'C':'D'});
 return new Map(L.map(x=>[x.id,x]))}
function metaMap(){const o={};META.forEach((v,k)=>o[k]=v.t);return o}
function tLive(){const e=$('#tlive');if(!e)return;e.style.display=tmode==='meta'?'block':'none';if(tmode==='meta'){const d=new Date(),z=n=>String(n).padStart(2,'0');e.innerHTML='<i></i>LIVE · cập nhật '+z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds())}}
function tLeave(){simCancel=true;if(META.size){const o=metaMap();try{localStorage.setItem('lkMT',JSON.stringify(o))}catch(e){}}}
setInterval(()=>{if(!$('#tier').classList.contains('on')||tmode!=='meta')return;const sig=localStorage.getItem('lkM')||'';if(sig!==TSIG){TSIG=sig;tRender()}else tLive()},1000);
addEventListener('storage',e=>{if(e.key==='lkM'&&$('#tier').classList.contains('on')&&tmode==='meta')tRender()});

/* ===== SIMULATE: cho AI đấu AI ngay trong game để tính lại điểm gốc META ===== */
let SIMU=null,simRun=false,simCancel=false,SIMPAIR=550;
function simLoad(){try{SIMU=JSON.parse(localStorage.getItem('lkSim')||'null')}catch(e){SIMU=null}}simLoad();
function simWr(id){const u=SIMU&&SIMU.d&&SIMU.d[id];if(u&&u[1]>=100)return u[0]/u[1];return SIMWR[id]}
function simNew(){return MV.chars().map(c=>c.id).filter((id,i,a)=>a.indexOf(id)===i&&simWr(id)==null)}
function simInfo(){return SIMU&&SIMU.m?SIMU.m.toLocaleString('vi-VN'):'100.000'}
function tSimUI(){const meta=tmode==='meta';$('#tsim').style.display=meta?'':'none';if(!meta){$('#simp').style.display='none';return}
 const nw=simNew().length,b=$('#smnew');b.textContent=nw?'TƯỚNG MỚI ('+nw+')':'TƯỚNG MỚI';b.disabled=!nw||simRun;b.classList.toggle('hl',nw>0);
 ['sm5','sm20','sm100','smrs'].forEach(i=>$('#'+i).disabled=simRun);$('#smrs').style.display=SIMU?'':'none'}
async function simStart(mode){
 if(simRun)return;const C=MV.chars().filter((c,i,a)=>a.findIndex(z=>z.id===c.id)===i),St=MV.stages(),n=C.length,all=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)all.push([i,j]);
 let pairs=all,total=mode,d={},base=0;
 if(mode==='new'){const nw=new Set(simNew());if(!nw.size){toast('Chưa có tướng mới');return}
  pairs=all.filter(([i,j])=>nw.has(C[i].id)||nw.has(C[j].id));total=pairs.length*SIMPAIR;
  if(SIMU&&SIMU.d){d=JSON.parse(JSON.stringify(SIMU.d));base=SIMU.m||0}else{for(const id in SIMWR)d[id]=[Math.round(SIMWR[id]*14280),14280];base=100000}
  C.forEach(c=>{if(!d[c.id])d[c.id]=[0,0]})}
 else C.forEach(c=>d[c.id]=[0,0]);
 const sv={sfx:window.sfx,fxp:window.fxp,endM:window.endM,newR:window.newR,G:G,sel:sel,vol:S.vol,low:S.low,vib:S.vib};let fin=false;
 window.sfx=()=>{};window.fxp=()=>{};window.endM=()=>{fin=true};S.vol=0;S.low=true;S.vib=false;
 const oN=sv.newR;window.newR=function(){oN();if(G.sim){G.f=[mkF(G.p[0],WW/2-84,1,0,true),mkF(G.p[1],WW/2+84,-1,1,true)];G.ph='fight';G.pc=111}};
 const one=(ia,ib,si)=>{sel={mode:'ai',step:2,p:[C[ia],C[ib]],stage:si};G={hl:[0,0],en:[],sp:[],mode:'ai',p:sel.p,stg:St[si],w:[0,0],rn:0,pj:[],pt:[],tx:[],rg:[],cb:[],env:[],t:0,sh:0,hs:0,slo:0,sim:true};G.st=G.stg;fin=false;newR();let g=0;while(!fin&&g<60000){step();if(G.ph==='ko')G.pc=171;g++}return G.w[0]>G.w[1]?0:1};
 simRun=true;simCancel=false;$('#smpick').style.display='none';$('#smrun').style.display='block';tSimUI();
 let done=0,ok=false;const t0=performance.now(),bar=$('#smbar'),tx=$('#smtxt');
 try{while(done<total&&!simCancel){const ts=performance.now();
   while(done<total&&performance.now()-ts<24){const pr=pairs[done%pairs.length],w=one(pr[0],pr[1],(Math.random()*St.length)|0),wi=w===0?pr[0]:pr[1];d[C[wi].id][0]++;d[C[pr[0]].id][1]++;d[C[pr[1]].id][1]++;done++}
   const el=(performance.now()-t0)/1000,eta=done?Math.max(0,Math.round(el/done*(total-done))):0;
   bar.style.width=(done/total*100).toFixed(1)+'%';tx.textContent='Đang mô phỏng '+done.toLocaleString('vi-VN')+' / '+total.toLocaleString('vi-VN')+' trận · còn khoảng '+(eta>=60?Math.ceil(eta/60)+' phút':eta+' giây');
   await new Promise(r=>setTimeout(r,0))}
  ok=done>=total}
 catch(e){console.error(e)}
 finally{window.sfx=sv.sfx;window.fxp=sv.fxp;window.endM=sv.endM;window.newR=sv.newR;G=sv.G;sel=sv.sel;S.vol=sv.vol;S.low=sv.low;S.vib=sv.vib;simRun=false}
 $('#smrun').style.display='none';$('#smpick').style.display='block';
 if(ok){SIMU={d,m:base+done,ts:Date.now()};try{localStorage.setItem('lkSim',JSON.stringify(SIMU))}catch(e){}
  if($('#tier').classList.contains('on')){$('#simp').style.display='none';tRender()}toast('Mô phỏng xong '+done.toLocaleString('vi-VN')+' trận — đã cập nhật META')}
 else{tSimUI();if($('#tier').classList.contains('on'))toast('Đã huỷ mô phỏng')}}
$('#tsim').onclick=()=>{const p=$('#simp');p.style.display=p.style.display==='flex'?'none':'flex';tSimUI()};
$('#sm5').onclick=()=>simStart(5000);$('#sm20').onclick=()=>simStart(20000);$('#sm100').onclick=()=>simStart(100000);$('#smnew').onclick=()=>simStart('new');
$('#smx').onclick=()=>{simCancel=true};
$('#smrs').onclick=()=>{if(confirm('Quay về dữ liệu mô phỏng mặc định (100.000 trận)?')){try{localStorage.removeItem('lkSim')}catch(e){}SIMU=null;tRender()}};
function openTier(){tsel=null;try{TPREV=JSON.parse(localStorage.getItem('lkMT')||'{}')}catch(e){TPREV={}}tRender();show('tier')}
$('#ttm').onclick=()=>{tmode='meta';tsel=null;tRender()};
$('#ttc').onclick=()=>{simCancel=true;tmode='char';tsel=null;tRender()};
$('#tts').onclick=()=>{simCancel=true;tmode='stage';tsel=null;tRender()};
$('#trs').onclick=()=>{if(tmode==='meta'){if(confirm('Xoá toàn bộ thống kê thắng/thua của các tướng?')){try{localStorage.removeItem('lkM');localStorage.removeItem('lkMT')}catch(e){}TPREV={};tRender()}return}if(confirm('Xoá hết xếp hạng của tab này?')){TST[tmode]={};tsave();tsel=null;tRender()}};
$('#tbk').onclick=()=>{tLeave();show('title')};$('#tsv').onclick=tSavePNG;
introStart();
