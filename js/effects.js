'use strict';
/* VFX riêng cho Kirito/Asuna (vẽ bằng code, chồng lên sprite) */
function saoFx(f){const c=f.c;if(c.id!=='kirito'&&c.id!=='asuna')return 0;
 const m=f.mv,n=f.mf,k=f.mn,t=G.t,col=c.col,act=n>=m.su&&n<m.su+m.ac;
 if(k==='ult'){const al=n<m.su?n/m.su:Math.max(0,Math.min(1,1-(n-m.su-m.ac+10)/16)),cx=f.x,cy=GY+2;
  g.save();g.globalCompositeOperation='lighter';
  glow(cx,f.y-40,90*al+10,col,.35*al);
  g.save();g.translate(cx,cy);g.scale(1,.22);g.strokeStyle=col;g.lineWidth=3;g.globalAlpha=.9*al;g.beginPath();g.arc(0,0,78,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,60,0,7);g.stroke();
  g.rotate(t*.04);for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(Math.cos(a)*60,Math.sin(a)*60);g.lineTo(Math.cos(a)*78,Math.sin(a)*78);g.stroke()}g.restore();
  const N=c.id==='kirito'?10:9;
  for(let i=0;i<N;i++){const a=i*Math.PI*2/N+t*.02,px=cx+Math.cos(a)*70,py=cy+Math.sin(a)*15,h=(26+(i%3)*8)*Math.min(1,al*1.6),tl=(c.id==='asuna'?.28:.18)*(Math.cos(a)>0?1:-1)*0;
   g.save();g.translate(px,py);g.rotate(Math.sin(a)*.08+(i%2?.12:-.12)+tl);g.globalAlpha=.55+.4*al;
   g.fillStyle=col;g.beginPath();g.moveTo(0,-h);g.lineTo(3.5,-h*.2);g.lineTo(-3.5,-h*.2);g.closePath();g.fill();
   g.fillStyle='#fff';g.beginPath();g.moveTo(0,-h);g.lineTo(1.2,-h*.2);g.lineTo(-1.2,-h*.2);g.closePath();g.fill();
   g.fillStyle=col;g.fillRect(-6,-h*.2,12,2);g.fillRect(-1.5,-h*.2+2,3,6);g.restore()}
  g.globalAlpha=.5*al;const gr=g.createLinearGradient(0,cy-120,0,cy);gr.addColorStop(0,col+'00');gr.addColorStop(1,col);g.fillStyle=gr;g.fillRect(cx-14,cy-120,28,120);
  if(!S.low&&t%2===0)fxp(cx+(R()-.5)*120,cy-4,1,col,1.5,26,2,0);
  g.restore();return 0}
 if((k==='s1'||k==='s2')&&n>=m.su-2&&n<m.su+m.ac+5){g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){g.globalAlpha=.55-i*.07;g.fillStyle=i%2?'#fff':col;g.fillRect(f.x-f.face*(12+i*13)-(f.face<0?22:0),f.y-24-i*6+(i%2)*3,22,2)}glow(f.x+f.face*26,f.y-36,18,col,.6);g.restore()}
 if(k==='s3'&&act){g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<4;i++){const p=((n*.13+i*.27)%1);slash(f.x+f.face*(18+i*9),f.y-34+(i-1.5)*9,f.face,26+i*7,col,p,7)}
  glow(f.x+f.face*40,f.y-36,28,col,.35+.2*Math.sin(t/2));g.restore()}
 return 0}

/* ================= SKILL VFX (vẽ bằng code theo họa tiết trong sheet) ================= */
function glow(x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,col+'00');g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function clk(x,y,r,col,t,al){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';g.strokeStyle=col;
 g.globalAlpha=al*.28;g.lineWidth=6;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
 g.globalAlpha=al;g.lineWidth=1.5;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.beginPath();g.arc(0,0,r*.84,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6,q=i%3?.72:.6;g.lineWidth=i%3?1:2.5;g.beginPath();g.moveTo(Math.cos(a)*r*.84,Math.sin(a)*r*.84);g.lineTo(Math.cos(a)*r*q,Math.sin(a)*r*q);g.stroke()}
 g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(t*.14)*r*.62,Math.sin(t*.14)*r*.62);g.moveTo(0,0);g.lineTo(Math.cos(t*.02)*r*.4,Math.sin(t*.02)*r*.4);g.stroke();
 g.fillStyle=col;g.globalAlpha=al*.12;g.beginPath();g.arc(0,0,r*.84,0,7);g.fill();g.restore()}
function slash(x,y,fc,r,col,p,w){g.save();g.translate(x,y);g.scale(fc,1);const a0=-1.3+p*.45,a1=1.3,al=Math.max(0,1-p*.85);
 g.globalAlpha=al;g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-r,0,r,0);gr.addColorStop(0,col+'00');gr.addColorStop(.6,col);gr.addColorStop(1,'#ffffff');
 g.fillStyle=gr;g.beginPath();g.arc(0,0,r,a0,a1);g.arc(-w,0,r*.97,a1,a0,true);g.closePath();g.fill();
 g.globalCompositeOperation='source-over';g.strokeStyle='#fff';g.lineWidth=1.2;g.beginPath();g.arc(0,0,r,a0,a1);g.stroke();
 if(!S.low){g.fillStyle='#fff';for(let i=0;i<4;i++){const a=a0+(a1-a0)*(i+.5)/4;g.fillRect(Math.cos(a)*r-1,Math.sin(a)*r-1,2,2)}}g.restore()}
function catHead(x,y,r,c1,c2){g.fillStyle=c1;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.beginPath();g.moveTo(x-r,y-r*.3);g.lineTo(x-r*.9,y-r*1.25);g.lineTo(x-r*.2,y-r*.85);g.fill();g.beginPath();g.moveTo(x+r,y-r*.3);g.lineTo(x+r*.9,y-r*1.25);g.lineTo(x+r*.2,y-r*.85);g.fill();
 g.fillStyle=c2;g.fillRect(x-r*.45,y-r*.1,r*.2,r*.2);g.fillRect(x+r*.25,y-r*.1,r*.2,r*.2)}
function projDraw(tt,col){const t=G.t;g.scale(1.25,1.25);glow(0,0,24,col,.65);
 if(tt==='cam'){g.fillStyle='#1b2250';g.fillRect(-10,-6,20,13);g.fillStyle=col;g.fillRect(-10,-6,20,3);g.fillStyle='#fff';g.beginPath();g.arc(2,1,5,0,7);g.fill();g.fillStyle='#222a60';g.beginPath();g.arc(2,1,3,0,7);g.fill();
  g.globalAlpha=.6+.4*Math.sin(t*.5);g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(14,-8);g.lineTo(14,8);g.moveTo(8,0);g.lineTo(20,0);g.stroke();g.globalAlpha=1}
 else if(tt==='eye'){g.rotate(Math.sin(t*.1)*.15);g.fillStyle=col;g.beginPath();g.moveTo(-6,0);g.lineTo(0,-13);g.lineTo(8,0);g.lineTo(0,13);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();
  g.fillStyle='#fff';g.beginPath();g.ellipse(1,0,5,3,0,0,7);g.fill();g.fillStyle='#223';g.beginPath();g.arc(1,0,2,0,7);g.fill()}
 else if(tt==='seal'){clk(0,0,10,col,t,1);g.fillStyle='#ffd0da88';g.beginPath();g.arc(0,0,7,0,7);g.fill()}
 else if(tt==='bear'){g.fillStyle='#f6e4d0';g.beginPath();g.arc(0,0,8,0,7);g.arc(-7,-7,3.5,0,7);g.arc(7,-7,3.5,0,7);g.fill();g.fillStyle='#d8b898';g.beginPath();g.arc(0,2,3.5,0,7);g.fill();g.fillStyle='#402030';g.fillRect(-4,-3,2,2);g.fillRect(2,-3,2,2);g.fillRect(-1,1,2,2);
  g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.arc(0,0,11,0,7);g.stroke()}
 else{catHead(0,1,8,'#ffe6f6','#a040c0');g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();g.arc(0,0,12,t*.2,t*.2+4);g.stroke()}}

/* ================= SPRITE VFX (cắt từ sprite sheet) ================= */
const FXR={"x_clock": [0, 0, 113, 127], "x_ring": [115, 0, 133, 87], "x_moon": [250, 0, 109, 62], "x_s1": [361, 0, 101, 42], "x_s2": [464, 0, 182, 58], "x_cam": [648, 0, 37, 29], "l_c1": [687, 0, 30, 82], "l_c2": [719, 0, 30, 75], "l_c3": [751, 0, 32, 75], "l_card": [785, 0, 51, 84], "l_eye": [838, 0, 49, 29], "l_clock": [0, 129, 109, 97], "q_moon": [111, 129, 92, 104], "q_rib": [205, 129, 108, 45], "q_big": [315, 129, 199, 96], "q_burst": [516, 129, 130, 87], "q_bear": [648, 129, 36, 42], "t_slash": [686, 129, 113, 67], "t_clock": [0, 235, 114, 113], "t_sh1": [116, 235, 106, 38], "t_sh2": [224, 235, 108, 48], "t_star": [334, 235, 47, 67], "i_moon": [383, 235, 102, 134], "i_swirl": [487, 235, 124, 128], "i_cat": [613, 235, 45, 45], "i_catb": [660, 235, 55, 49], "i_mand": [717, 235, 100, 75], "b_shatter": [0, 371, 92, 75], "b_ring": [94, 371, 85, 81], "b_slash": [181, 371, 207, 77]};let FXC=null;{const im=new Image();im.onload=()=>{FXC=mkC(im.width,im.height);FXC.getContext('2d').drawImage(im,0,0)};im.src='assets/fx/fx_sheet1.png'}
const FXM={xiaoshi:{a:'x_s1',b:'x_s2',m:'x_moon',u:'x_clock',h:'b_shatter'},luguang:{a:'b_slash',b:'b_slash',m:'l_c2',u:'l_clock',h:'l_c1'},qiaoling:{a:'q_rib',b:'q_big',m:'q_moon',u:'q_burst',h:'q_burst'},tianchen:{a:'t_slash',b:'t_slash',m:'t_sh1',u:'t_clock',h:'t_star'},tianxi:{a:'i_moon',b:'i_moon',m:'i_swirl',u:'i_mand',h:'b_ring'},doraemon:{a:'g_burst1',b:'g_exp1',m:'d_star1',u:'d_clock1',h:'g_burst1'},nobita:{a:'g_burst1',b:'g_exp2',m:'d_star2',u:'g_bigstar',h:'g_exp1'}};
const PRJ={cam:'x_cam',eye:'l_eye',seal:'t_clock',bear:'q_bear',cat:'i_catb',bul:'g_bul1',airc:'d_airdash',torch:'g_cone2',laser:'g_bul2'},FXFLIP={i_moon:1,q_moon:1};

const FXR2={"g_tornado": [0, 0, 160, 191], "g_bigstar": [162, 0, 174, 178], "g_flame2": [338, 0, 143, 175], "g_ringexp": [483, 0, 158, 160], "d_door4": [643, 0, 154, 154], "g_sparks": [799, 0, 132, 154], "g_exp2": [0, 193, 173, 153], "d_ring": [175, 193, 133, 152], "d_door2": [310, 193, 126, 150], "d_door5": [438, 193, 159, 150], "d_door6": [599, 193, 140, 150], "g_smokeb": [741, 193, 146, 144], "d_door3": [889, 193, 91, 142], "g_volley": [0, 348, 172, 142], "d_door1": [174, 348, 90, 140], "d_clock1": [266, 348, 96, 138], "g_flame1": [364, 348, 140, 138], "d_clockring": [506, 348, 272, 136], "g_bul3": [780, 348, 172, 136], "g_flame3": [954, 348, 143, 132], "d_gears": [0, 492, 112, 128], "d_flash": [114, 492, 122, 126], "g_rings": [238, 492, 126, 126], "g_smoke2": [366, 492, 133, 126], "d_star1": [501, 492, 124, 125], "d_spark": [627, 492, 112, 124], "d_star2": [741, 492, 125, 124], "d_torchring": [868, 492, 125, 124], "g_ringburst": [0, 622, 134, 124], "d_sparks": [136, 622, 118, 121], "d_tm2": [256, 622, 140, 120], "d_clock2": [398, 622, 158, 120], "d_tm3": [558, 622, 158, 118], "d_vortex": [718, 622, 114, 116], "g_cone2": [834, 622, 116, 116], "g_cone3": [952, 622, 121, 116], "g_starring": [0, 748, 111, 114], "d_cannon": [113, 748, 198, 113], "d_wind": [313, 748, 102, 110], "g_smoke1": [417, 748, 117, 109], "d_tornado": [536, 748, 124, 106], "g_ret4": [662, 748, 102, 106], "d_tm1": [766, 748, 36, 105], "d_airdash": [804, 748, 150, 104], "d_torch": [0, 864, 160, 104], "d_spiral": [162, 864, 114, 102], "g_exp1": [278, 864, 100, 97], "d_prop2": [380, 864, 112, 96], "d_dust": [494, 864, 118, 93], "d_ring1": [614, 864, 132, 88], "d_bowl": [748, 864, 72, 84], "d_laser": [822, 864, 153, 84], "g_burst1": [977, 864, 96, 84], "g_ret2": [0, 970, 78, 81], "d_ring2": [80, 970, 120, 75], "g_cone1": [202, 970, 83, 74], "g_ground": [287, 970, 128, 58], "d_prop1": [417, 970, 102, 53], "g_ret1": [521, 970, 52, 52], "g_bul2": [575, 970, 123, 36], "g_bul1": [700, 970, 137, 32]};const FXC2=new Image();FXC2.src='assets/fx/fx_sheet2.png';
function fxs(n,x,y,w,fc,al,rot,add){const r=FXR[n]||FXR2[n],SRC=FXR[n]?FXC:FXC2;if(!r||!SRC||SRC.complete===false)return;const h=w*r[3]/r[2];g.save();g.imageSmoothingEnabled=true;g.translate(x,y);g.scale(fc,1);if(rot)g.rotate(rot);g.globalAlpha=Math.max(0,Math.min(1,al));if(add)g.globalCompositeOperation='lighter';g.drawImage(SRC,r[0],r[1],r[2],r[3],-w/2,-h/2,w,h);g.restore()}
function projDrawS(tt,col){if(typeof tt==='string'&&tt.startsWith('jk_'))return jkProj(tt,col);
 if(tt==='cam'||tt==='eye'||tt==='seal'||tt==='bear'||tt==='cat'){const pc=OLDP[({cam:'xiaoshi',eye:'luguang',seal:'tianchen',bear:'qiaoling',cat:'tianxi'})[tt]];g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-62,0,6,0);gr.addColorStop(0,pc[0]+'00');gr.addColorStop(.7,pc[0]+'99');gr.addColorStop(1,pc[1]);g.fillStyle=gr;g.beginPath();g.moveTo(-62,0);g.lineTo(-2,-6);g.quadraticCurveTo(12,0,-2,6);g.closePath();g.fill();g.restore();for(let i=0;i<3;i++){const u=((G.t*.15+i*.33)%1);jkOrb(-u*50,(jkN(i,G.t>>2)-.5)*10,2.4,pc[1],pc[0],1-u)}}if(tt==='tbul'||tt==='lblade')return projX(tt,col);if(typeof tt==='string'&&tt.startsWith('ts_')){tsP(tt);return}if(typeof tt==='string'&&tt.startsWith('ks_')){ksP(tt);return}const nm=PRJ[tt];if(!(nm&&(FXR[nm]||FXR2[nm])))return projDraw(tt,col);const t=G.t;g.scale(1.25,1.25);glow(0,0,26,col,.7);
 fxs(nm,0,0,(({bul:40,laser:36,airc:34,torch:42})[tt]||(tt==='seal'?26:tt==='cat'?28:tt==='bear'?26:30)),1,1,tt==='seal'?t*.12:tt==='eye'?Math.sin(t*.1)*.2:0,0)}
/* ===== HIỆU ỨNG TƯỚNG CŨ (Xiaoshi · Lu Guang · Qiao Ling · Tianchen · Tianxi) — dùng bộ vẽ jk* ===== */
const OLDI={xiaoshi:1,luguang:1,qiaoling:1,tianchen:1,tianxi:1};
const OLDP={xiaoshi:['#7aa8ff','#e8f2ff','#ffe27a','#1a2a6a'],luguang:['#a8d0ff','#ffffff','#ff6a8a','#2a3a6a'],qiaoling:['#ff8fc0','#fff0f8','#b06cff','#4a1a3a'],tianchen:['#ff5c7c','#ffe0e6','#ffd84c','#3a0a1a'],tianxi:['#e090ff','#fff0ff','#7dffb0','#2a1050']};
function oBrk(x,y,s,col,a,w){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=col;g.globalAlpha=Math.max(0,a);g.lineWidth=w||2;const l=s*.45;for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.beginPath();g.moveTo(x+sx*s,y+sy*(s-l));g.lineTo(x+sx*s,y+sy*s);g.lineTo(x+sx*(s-l),y+sy*s);g.stroke()}g.restore()}
function oMoon(x,y,r,col,a,rot){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(rot||0);g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,7);g.arc(r*.34,-r*.08,r*.84,0,7,true);g.fill('evenodd');g.restore()}
function oSeal(x,y,rx,ry,col,a,rot){if(a<=0||rx<=0)return;jkRing(x,y,rx,ry,col,2,a,rot,[10,5]);jkRing(x,y,rx*.78,ry*.78,col,1.5,a*.8,-(rot||0)*1.4,[3,7]);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(1,ry/rx);g.rotate(rot||0);g.strokeStyle=col;g.globalAlpha=a*.7;g.lineWidth=1.2;g.beginPath();for(let i=0;i<3;i++){const an=i*2.094;g.lineTo(Math.cos(an)*rx*.78,Math.sin(an)*rx*.78)}g.closePath();g.stroke();g.restore()}
function oStr(x1,y1,x2,y2,col,a){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=col;g.globalAlpha=a;g.lineWidth=1.2;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.globalAlpha=a*.35;g.lineWidth=3.2;g.stroke();g.restore()}
function oSpd(x,y,fc,len,col,a,n){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.fillStyle=col;for(let i=0;i<n;i++){const yy=y+(i-(n-1)/2)*7,ll=len*(.6+.4*jkN(i,3));g.globalAlpha=a*(.4+.6*jkN(i,5));g.fillRect(Math.min(x,x+fc*ll),yy,ll,1.6)}g.restore()}
function oEye(x,y,s,col,a){if(a<=0||s<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=1.8;g.beginPath();g.moveTo(-s,0);g.quadraticCurveTo(0,-s*.7,s,0);g.quadraticCurveTo(0,s*.7,-s,0);g.stroke();g.fillStyle=col;g.beginPath();g.arc(0,0,s*.32,0,7);g.fill();g.fillStyle='#ffffff';g.fillRect(-1,-1,2,2);g.restore()}
function oldAtk(f){const m=f.mv,n=f.mf,k=f.mn,id=f.c.id,t=G.t,fc=f.face,hx=f.x+fc*30,hy=f.y-38,P=OLDP[id],pw=n<m.su?n/m.su:1,after=n-(m.su+m.ac),p=Math.min(1,Math.max(0,(n-m.su)/(m.ac+7))),q=1-p,MR=fc>0?Math.PI:0;
 if(k[0]==='a'){if(n<m.su-1)return;const big=k==='a3',cy=f.y-38+(k==='a2'?-7:k==='a3'?5:0),rad=big?52:40;
  if(n<m.su){jkOrb(hx,cy,7,P[1],P[0],.75*pw);return}
  const aa=k==='a2'?-1:1;
  jkCres(f.x+fc*12,cy,fc,rad*(.75+p*.7),(-1.3+p*.5)*aa,(1.3+p*.5)*aa,P[0],P[1],q,.4);jkCres(f.x+fc*8,cy,fc,rad*(.5+p*.65),-1.1-p*.3,1.1-p*.3,P[1],P[0],q*.85,.5);
  oSpd(f.x-fc*4,cy,-fc,26+p*20,P[1],q*.8,3);jkOrb(f.x+fc*(26+p*26),cy,(big?26:16)*(1-p*.4),P[0],P[1],.75*q);
  if(id==='xiaoshi'){oBrk(hx+fc*18,cy,10+p*16,P[2],q*.9,1.6);if(big)jkRays(hx+fc*16,cy,6,26+p*18,8,P[2],q,t*.2,1.6)}
  else if(id==='luguang'){for(let i=0;i<3;i++){const u=(i-1)*9;jkArc(f.x+fc*12,cy+u,rad*(.9+p*.5),-.8,.8,'#ffffff',1.3,q*.7)}if(big)for(let i=0;i<4;i++)jkOrb(hx+fc*(10+p*50),cy+(jkN(i,9)-.5)*40,2.6,'#ffffff','#ffffff',q)}
  else if(id==='qiaoling'){jkArc(hx,cy,10+p*22,t*.3,t*.3+3.6,P[2],2.4,q);jkArc(hx,cy,6+p*16,-t*.3,-t*.3+3.2,P[1],1.8,q*.8);if(big)jkRing(hx+fc*10,cy,8+p*30,8+p*30,P[0],2.5,q)}
  else if(id==='tianchen'){if(big)jkCres(f.x+fc*12,cy,fc,rad*(.8+p*.6),1.3-p*.5,-1.3-p*.5,P[2],P[0],q*.9,.4);jkRays(hx+fc*14,cy,3,14+p*14,6,P[0],q*.7,.4,1.4)}
  else{oMoon(hx+fc*(14+p*12),cy,15+p*12,P[0],q*.85,MR);if(big)for(let i=0;i<5;i++)jkOrb(hx+fc*(6+p*44)+Math.cos(i*1.3+t*.2)*10,cy+Math.sin(i*1.3+t*.2)*14,2.8,P[2],P[1],q)}
  return}
 if(k==='ult'){oldUlt(f);return}
 const ult=k==='ult',cx0=f.x,cy0=f.y-40,aU=after<0?1:Math.max(0,1-after/14),u=Math.min(1,Math.max(0,(n-m.su)/10));
 if(id==='xiaoshi'){
  if(k==='s1'){if(n<m.su){oBrk(hx+fc*28,hy,26*(1-pw)+8,P[2],.4+.6*pw,2);jkCharge(hx,hy,P[0],P[1],pw,2)}else if(after<10){const a=1-after/10;jkOrb(hx+fc*6,hy,34-after*2,P[1],P[0],.95*a);jkRays(hx,hy,5,40,10,'#ffffff',a,t*.3,2);jkRing(hx,hy,8+after*3,8+after*3,P[2],2.4,a);oBrk(hx+fc*28,hy,10,P[2],a,2)}return}
  if(k==='s2'){if(n<m.su)jkRing(f.x,f.y-30,20*pw,20*pw,P[0],2,.7);else{const a=Math.max(0,1-(n-m.su)/(m.ac+8));oSpd(f.x-fc*8,hy,-fc,60,P[0],a,6);oSpd(f.x-fc*8,hy,-fc,36,P[1],a,4);jkCres(f.x+fc*26,hy-4,fc,46*(.8+(1-a)*.3),-1.3,1.3,P[0],P[1],a,.4);jkRays(f.x+fc*24,hy,4,24,8,P[1],a*.7,t*.3,1.4)}return}
  if(ult){if(n<m.su){jkCharge(cx0,cy0,P[0],P[2],pw,1);clk(cx0,cy0,18+pw*20,P[0],t*.05,pw)}else{const cx=f.x+fc*30;clk(cx,cy0,56*u,P[0],t*.03,.9*aU);clk(cx,cy0,38*u,P[2],-t*.05,.8*aU);jkRing(cx,cy0,64*u,32*u,P[0],2,aU*.7,t*.02,[6,6]);jkRays(cx,cy0,30,70,14,P[1],aU*.6,t*.04,1.5);for(let i=0;i<8;i++){const an=t*.07+i*.785;jkOrb(cx+Math.cos(an)*54,cy0+Math.sin(an)*28,2.6,P[2],P[1],aU)}jkOrb(cx,cy0,60*u,P[0],P[1],.3*aU)}return}}
 else if(id==='luguang'){
  if(k==='s1'){if(n<m.su){oEye(hx+fc*20,hy,10+pw*8,P[2],.4+.6*pw);jkCharge(hx,hy,P[0],P[1],pw,2)}else if(after<10){const a=1-after/10;jkOrb(hx+fc*8,hy,30-after*2,P[1],P[2],.9*a);jkRays(hx,hy,5,38,9,P[1],a,t*.3,1.8);oEye(hx+fc*20,hy,16,P[2],a)}return}
  if(k==='s2'){const r=bx(f,m.bx),cx=r[0]+r[2]/2;if(n<m.su)jkRing(cx,GY-2,14*pw,5*pw,P[0],2,.8*pw);else{const a=Math.max(0,1-(n-m.su)/(m.ac+9)),w=10+(1-a)*10;g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(0,r[1]-10,0,GY);gr.addColorStop(0,P[1]+'00');gr.addColorStop(.5,P[0]);gr.addColorStop(1,P[1]);g.fillStyle=gr;g.globalAlpha=.75*a;g.fillRect(cx-w/2,r[1]-10,w,GY-r[1]+10);g.restore();jkRing(cx,GY-2,10+(1-a)*34,4+(1-a)*12,P[0],2.4,a);jkRays(cx,r[1]+20,4,26,8,P[1],a*.7,t*.2,1.4)}return}
  if(ult){if(n<m.su)jkCharge(cx0,cy0,P[0],P[2],pw,1);else{oEye(cx0,cy0-6,52*u,P[2],.9*aU);jkRing(cx0,cy0,92*u,46*u,P[0],2,.8*aU,0,[8,5]);jkRing(cx0,cy0,64*u,32*u,P[1],1.5,.6*aU,t*.02);for(let i=0;i<6;i++){const an=t*.06+i*1.047;g.save();g.globalCompositeOperation='lighter';g.fillStyle='#ffffff';g.globalAlpha=aU;g.translate(cx0+Math.cos(an)*80*u,cy0+Math.sin(an)*40*u);g.rotate(an);g.fillRect(-3,-4,6,8);g.restore()}jkRays(cx0,cy0,20,90,16,P[0],aU*.5,t*.02,1.2)}return}}
 else if(id==='qiaoling'){
  if(k==='s1'){const cx=f.x+fc*26,cy=f.y-36;if(n<m.su)jkRing(f.x,cy,16+pw*10,16+pw*10,P[0],2,.6*pw);else{const a=Math.max(0,1-(n-m.su)/(m.ac+8));for(const sg of[-1,1]){g.save();g.globalCompositeOperation='lighter';g.translate(cx,cy);g.rotate(sg*.7);g.fillStyle=P[1];g.globalAlpha=a;g.fillRect(-26,-1.2,52,2.4);g.fillStyle=P[0];g.globalAlpha=a*.5;g.fillRect(-30,-4,60,8);g.restore()}jkRing(cx,cy,6+(1-a)*34,6+(1-a)*34,P[2],2.4,a);jkRays(cx,cy,4,30,10,P[1],a,t*.3,1.8);jkOrb(cx,cy,24,P[0],P[1],.7*a)}return}
  if(k==='s2'){if(n<m.su){jkCharge(hx,hy,P[0],P[1],pw,3);jkArc(hx,hy,12+(1-pw)*18,t*.4,t*.4+4,P[2],2,pw)}else if(after<8){const a=1-after/8;jkRing(hx+fc*10,hy,6+after*4,6+after*4,P[0],2.4,a);jkRays(hx,hy,4,28,8,P[1],a,t*.3,1.6)}return}
  if(ult){if(n<m.su)jkCharge(cx0,cy0,P[0],P[2],pw,2);else{jkRing(cx0,cy0,80*u,40*u,P[0],2.4,.9*aU,t*.02);jkRing(cx0,cy0,56*u,28*u,P[2],2,.8*aU,-t*.03,[6,5]);for(let i=0;i<7;i++){const an=t*.05+i*.9,x1=cx0+Math.cos(an)*70*u,y1=cy0+Math.sin(an)*35*u;oStr(x1,y1,cx0,cy0,P[0],aU*.6);jkOrb(x1,y1,3,P[1],P[1],aU)}jkOrb(cx0,cy0,34*u,P[0],P[1],.5*aU);jkRays(cx0,cy0,10,80,14,P[1],.45*aU,t*.03,1.3)}return}}
 else if(id==='tianchen'){
  if(k==='s1'){if(n<m.su){oSeal(hx+fc*24,hy,12+pw*10,12+pw*10,P[0],.5+.5*pw,t*.1);jkCharge(hx,hy,P[0],P[1],pw,1)}else if(after<10){const a=1-after/10;jkOrb(hx+fc*10,hy,28-after*2,P[1],P[0],.9*a);jkRays(hx,hy,5,34,9,P[2],a,t*.3,1.8);oSeal(hx+fc*24,hy,22,22,P[0],a,t*.2)}return}
  if(k==='s2'){const r=bx(f,m.bx),cx=r[0]+r[2]/2,cy=r[1]+r[3]/2;if(n<m.su)oSeal(cx,GY-2,14+pw*14,6+pw*5,P[0],.7*pw,t*.1);else{const a=Math.max(0,1-(n-m.su)/(m.ac+9));for(let i=0;i<6;i++)oStr(cx+(i-2.5)*14,cy-90,cx+(i-2.5)*3,cy,i%2?P[0]:P[2],a);oSeal(cx,GY-2,26,10,P[0],a,t*.15);jkCres(f.x+fc*14,cy,fc,46,-1.3,1.3,P[0],P[1],a,.4);jkRays(cx,cy,4,28,8,P[1],a,t*.3,1.5)}return}
  if(ult){if(n<m.su)jkCharge(cx0,cy0,P[0],P[2],pw,1);else{oSeal(cx0,GY-2,100*u,34*u,P[0],aU,t*.03);oSeal(cx0,GY-2,62*u,21*u,P[2],aU*.9,-t*.05);for(let i=0;i<9;i++){const x2=cx0+(i-4)*(16*u);oStr(x2,cy0-120,x2+Math.sin(t*.1+i)*4,GY-6,i%2?P[0]:P[1],aU*.7)}jkOrb(cx0,GY-8,50*u,P[0],P[1],.4*aU);jkRays(cx0,cy0+10,10,80,14,P[0],.45*aU,t*.04,1.3)}return}}
 else if(id==='tianxi'){
  if(k==='s1'){if(n<m.su){oMoon(hx+fc*10,hy,12+pw*6,P[0],.5+.5*pw,MR);jkCharge(hx,hy,P[0],P[1],pw,2)}else if(after<10){const a=1-after/10;jkOrb(hx+fc*8,hy,28-after*2,P[1],P[0],.9*a);jkRays(hx,hy,5,34,9,P[1],a,t*.3,1.8);oMoon(hx+fc*14,hy,20,P[2],a,MR)}return}
  if(k==='s2'){if(n===m.su-3)f.tpx=f.x;const x0=f.tpx==null?f.x:f.tpx;if(n<m.su)jkRing(x0,hy,6+pw*22,6+pw*22,P[0],2,.8);else{const a=Math.max(0,1-(n-m.su)/(m.ac+9));g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(x0,0,f.x,0);gr.addColorStop(0,P[0]+'00');gr.addColorStop(1,P[0]);g.fillStyle=gr;g.globalAlpha=.6*a;g.fillRect(Math.min(x0,f.x),hy-10,Math.abs(f.x-x0),20);g.restore();jkRing(f.x,hy,8+(1-a)*30,8+(1-a)*30,P[2],2.4,a);oMoon(f.x+fc*24,hy,26,P[0],a,MR);jkRays(f.x+fc*20,hy,4,26,9,P[1],a,t*.3,1.5)}return}
  if(ult){const cx=f.x+fc*10,cy=f.y-46;if(n<m.su)jkCharge(cx0,cy0,P[0],P[2],pw,2);else{oMoon(cx,cy,64*u,P[0],.8*aU,MR);oMoon(cx,cy,44*u,P[1],.6*aU,MR);jkRing(cx,cy,84*u,42*u,P[2],2,.8*aU,t*.03,[8,6]);for(let i=0;i<9;i++){const an=t*.05+i*.7,rr=70*u;jkOrb(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr*.5,2.8,P[2],P[1],aU)}jkRays(cx,cy,12,80,14,P[0],.4*aU,t*.03,1.2)}return}}}
function oldHit(e,q,age,x,y,sh){const P=OLDP[e.id],big=sh>=5||e.k==='ult'||e.k==='s2'||e.k==='a3',R0=5+age*(big?4.4:2.9);
 jkRays(x,y,3,16+sh*5,10,P[1],q,e.s,2);jkOrb(x,y,10+sh*2.6,P[0],P[1],.9*q);jkRing(x,y,R0,R0,P[0],2.4,q);if(big)jkRing(x,y,R0*.6,R0*.6,P[1],1.6,q*.8);
 g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(-.7+jkN(e.s,1)*.5);g.globalAlpha=q;const L=Math.max(0,(14+sh*5)*(1-age/22));g.fillStyle=P[1];g.fillRect(-L,-1,L*2,2.2);g.fillStyle=P[0];g.globalAlpha=q*.45;g.fillRect(-L*1.2,-3,L*2.4,6);g.restore();
 for(let i=0;i<6;i++){const an=i*1.05+e.s,d=age*(2+jkN(i,1)*2.4)+4;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=q;g.fillStyle=i%2?P[1]:P[0];g.fillRect(x+Math.cos(an)*d-1,y+Math.sin(an)*d-1,2.4,2.4);g.restore()}
 if(e.id==='xiaoshi')oBrk(x,y,6+age*1.8,P[2],q,1.5);
 else if(e.id==='luguang'){for(let i=0;i<3;i++){const an=i*2.1+e.s;g.save();g.globalAlpha=q;g.fillStyle='#ffffff';g.translate(x+Math.cos(an)*(6+age*2.4),y+Math.sin(an)*(6+age*2.4));g.rotate(an);g.fillRect(-2,-3,4,6);g.restore()}}
 else if(e.id==='qiaoling')jkArc(x,y,8+age*2.2,e.s,e.s+3.4,P[2],2.2,q);
 else if(e.id==='tianchen')oSeal(x,y,8+age*2,8+age*2,P[2],q*.8,age*.2);
 else if(e.id==='tianxi')oMoon(x,y,8+age*1.6,P[2],q*.8,e.s);
 else if(e.id==='doraemon'){oPaw(x,y,8+age*.9,P[1],q*.8);jkRing(x,y,10+age*2.4,10+age*2.4,P[2],1.6,q)}
 else if(e.id==='nobita'){oStar(x,y,14+sh*2+age,10,P[3],q,.3,0);oStar(x,y,11+sh*2+age*.8,10,P[0],q,.3,0);oStar(x,y,6+sh,10,P[1],q,.5,0)}
 else if(e.id==='kirito'){oBlade(x-14,y-8,.6,30+age,3,P[0],P[1],q);oBlade(x-14,y+8,-.6,30+age,3,P[0],P[1],q);oStar(x,y,10+age,4,P[1],q,0,1)}
 else if(e.id==='asuna'){for(let i=0;i<5;i++)oBlade(x-12,y,(i-2)*.3,24+age*1.4,2,P[0],P[1],q*.8);oStar(x,y,9+age*.8,4,P[2],q,0,1)}
 else if(e.id==='kurumi'){jkRing(x,y,8+age*2,8+age*2,P[2],1.6,q,age*.2,[3,5]);oBlade(x-18,y,0,34+age,2.4,P[0],P[1],q)}
 else{for(let i=0;i<5;i++){const an=i*1.26+e.s,d=6+age*2;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=q;g.fillStyle=i%2?P[2]:P[0];g.fillRect(x+Math.cos(an)*d,y+Math.sin(an)*d-age*.6,3,3);g.restore()}oStar(x,y,8+age,4,P[1],q,0,1)}}
/* ===== ĐÒN THƯỜNG riêng cho Doraemon·Nobita·Kirito·Asuna·Tohka·Kurumi + ULTI riêng cho 5 tướng cũ ===== */
const NEWA={doraemon:1,nobita:1,kirito:1,asuna:1,tohka:1,tohka_x:1,kurumi:1};
Object.assign(OLDP,{doraemon:['#3fa8ff','#ffffff','#ffd84c','#0a2a6a'],nobita:['#ffd84c','#ffffff','#ff8a3c','#5a3a0a'],kirito:['#5aa0ff','#ffffff','#9fe8ff','#0a1a3a'],asuna:['#ff8fc0','#ffffff','#ffe27a','#4a1a3a'],tohka:['#b27cff','#f0e6ff','#ff9ae0','#2a1050'],tohka_x:['#d6b0ff','#ffffff','#ffe27a','#3a1a6a'],kurumi:['#ff3a5c','#ffd0d8','#ffd84c','#3a0a1a']});
function oBlade(x,y,ang,len,w,col,core,a){if(a<=0||len<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(ang);g.globalAlpha=a*.55;g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.lineTo(len*.45,-w);g.lineTo(len,0);g.lineTo(len*.45,w);g.closePath();g.fill();g.globalAlpha=a;g.fillStyle=core;g.beginPath();g.moveTo(0,0);g.lineTo(len*.45,-w*.35);g.lineTo(len,0);g.lineTo(len*.45,w*.35);g.closePath();g.fill();g.restore()}
function oStar(x,y,r,n,col,a,rot,ad){if(a<=0||r<=0)return;g.save();if(ad)g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(rot||0);g.globalAlpha=a;g.fillStyle=col;g.beginPath();for(let i=0;i<n*2;i++){const rr=i%2?r*.45:r,an=i*Math.PI/n;g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}g.closePath();g.fill();g.restore()}
function oPaw(x,y,s,col,a){if(a<=0||s<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.fillStyle=col;g.globalAlpha=a;g.beginPath();g.ellipse(0,s*.2,s*.55,s*.45,0,0,7);g.fill();for(const[tx,ty,r]of[[-.62,-.35,.2],[-.22,-.7,.22],[.22,-.7,.22],[.62,-.35,.2]]){g.beginPath();g.ellipse(tx*s,ty*s,r*s,r*s*1.15,0,0,7);g.fill()}g.restore()}
function oMuz(x,y,fc,s,col,a){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(fc,1);g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.lineTo(s*.5,-s*.18);g.lineTo(s,0);g.lineTo(s*.5,s*.18);g.closePath();g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(s*.2,-s*.5);g.lineTo(s*.3,0);g.lineTo(s*.2,s*.5);g.closePath();g.fill();g.restore()}
function oHeart(x,y,s,col,a){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.fillStyle=col;['.X.X.','XXXXX','XXXXX','.XXX.','..X..'].forEach((row,r)=>{for(let k=0;k<5;k++)if(row[k]==='X')g.fillRect(x+(k-2.5)*s,y+(r-2.5)*s,s,s)});g.restore()}
function oRibbon(x1,y1,x2,y2,bend,col,a,w){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=col;g.lineCap='round';g.globalAlpha=a*.5;g.lineWidth=w*2;g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,(y1+y2)/2-bend,x2,y2);g.stroke();g.globalAlpha=a;g.lineWidth=w*.7;g.strokeStyle='#ffffff';g.stroke();g.restore()}
function oClock(x,y,r,col,a,hand){if(a<=0||r<=0)return;jkRing(x,y,r,r,col,2.4,a);jkRing(x,y,r*.88,r*.88,col,1.2,a*.6);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.fillStyle=col;g.globalAlpha=a;for(let i=0;i<12;i++){g.save();g.rotate(i*.5236);g.fillRect(-1,-r*.95,2,i%3?r*.08:r*.16);g.restore()}g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(hand)*r*.8,-Math.cos(hand)*r*.8);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(hand/12)*r*.5,-Math.cos(hand/12)*r*.5);g.stroke();g.restore()}
function oReticle(x,y,r,col,a,rot){if(a<=0)return;jkRing(x,y,r,r,col,2,a,rot,[8,6]);jkRing(x,y,r*.55,r*.55,col,1.4,a*.8);g.save();g.globalCompositeOperation='lighter';g.fillStyle=col;g.globalAlpha=a;for(let i=0;i<4;i++){g.save();g.translate(x,y);g.rotate(i*1.5708);g.fillRect(r*.7,-1,r*.6,2);g.restore()}g.restore()}
function newAtk(f){const m=f.mv,n=f.mf,k=f.mn,id=f.c.id,t=G.t,fc=f.face,P=OLDP[id],big=k==='a3',cy=f.y-38+(k==='a2'?-6:k==='a3'?4:0),pw=n<m.su?n/m.su:1,p=Math.min(1,Math.max(0,(n-m.su)/(m.ac+7))),q=1-p,hx=f.x+fc*30,dr=a=>fc>0?a:Math.PI-a;
 if(n<m.su-1)return;if(n<m.su){jkOrb(hx,cy,7,P[1],P[0],.75*pw);return}
 oSpd(f.x-fc*4,cy,-fc,22+p*18,P[1],q*.6,3);
 if(id==='doraemon'){const px=f.x+fc*(26+p*40);oPaw(px,cy,big?20:15,P[1],q);oPaw(px,cy,big?25:19,P[0],q*.6);jkRing(px,cy,6+p*30,6+p*30,P[0],2.4,q);
  if(big){for(let i=0;i<8;i++){const an=i*.785+t*.1;jkOrb(px+Math.cos(an)*(14+p*30),cy+Math.sin(an)*(14+p*30),2.6,P[2],P[1],q)}jkRing(px,cy,10+p*44,10+p*44,P[2],2,q*.8)}
  else for(let i=0;i<4;i++)oStar(px+(jkN(i,2)-.5)*40,cy+(jkN(i,4)-.5)*34,3+jkN(i,6)*2,4,P[2],q,i,1);return}
 if(id==='nobita'){const px=f.x+fc*(32+p*28);oStar(px,cy,(big?32:21)*(.7+p*.5),12,P[3],q,.3,0);oStar(px,cy,(big?28:18)*(.7+p*.5),12,P[0],q,.3,0);oStar(px,cy,(big?17:11)*(.7+p*.5),12,P[1],q,.56,0);
  if(big)for(let i=0;i<5;i++){const an=t*.15+i*1.26;oStar(px+Math.cos(an)*(24+p*20),cy+Math.sin(an)*(16+p*10),4.5,5,P[2],q,an,0)}
  for(let i=0;i<3;i++)jkOrb(f.x-fc*(6+i*8+p*10),cy+6+i*3,5-i,P[1],P[1],q*.55);return}
 if(id==='kirito'){const ox0=f.x+fc*6,L=78+p*34,a1=k==='a1'?0:k==='a2'?-.62:.62;
  for(let i=0;i<3;i++)oBlade(ox0-fc*i*5,cy+(a1?-Math.sin(a1)*i*3:0),dr(a1),L,6-i,P[0],P[1],q*(1-i*.3));
  if(big){oBlade(ox0,cy,dr(-.62),L,6,P[0],P[1],q);oStar(f.x+fc*(36+p*14),cy,18+p*8,4,P[1],q,0,1);for(let i=0;i<7;i++){const an=i*.9+t,d=10+p*30+i*2;jkOrb(f.x+fc*40+Math.cos(an)*d,cy+Math.sin(an)*d,2.2,P[2],P[1],q)}}
  else jkRays(f.x+fc*(40+p*20),cy,3,16,8,P[2],q*.8,t*.3,1.4);return}
 if(id==='asuna'){const ox0=f.x+fc*8,L=70+p*36,N=big?6:k==='a2'?2:1;
  for(let i=0;i<N;i++){const sp=N>1?(i/(N-1)-.5)*(big?.9:.34):0,off=big?(jkN(i,7)*14):0;oBlade(ox0,cy+(big?(i-2.5)*2:0),dr(sp),L-off,2.8,P[0],P[1],q*(big?.85:1))}
  const tx=f.x+fc*(44+p*42);jkRing(tx,cy,4+p*22,4+p*22,P[0],2,q);oStar(tx,cy,12+p*8,4,P[1],q,0,1);
  for(let i=0;i<(big?7:3);i++){const u2=((t*.06+i*.31)%1);g.save();g.globalAlpha=q;g.fillStyle=i%2?P[0]:P[2];g.fillRect(f.x+fc*(20+i*10)+Math.sin(t*.2+i)*6,cy-24+u2*40,2.6,2.6);g.restore()}return}
 if(id==='tohka'||id==='tohka_x'){const x2=id==='tohka_x',rad=big?62:50;
  if(big){const sx=f.x+fc*44;oBlade(sx,cy-92+p*30,Math.PI/2,110,8,P[0],P[1],q);oBlade(sx+fc*6,cy-86+p*30,Math.PI/2,100,4,P[1],P[1],q*.7);jkRing(sx,GY-2,10+p*46,3+p*12,P[0],2.6,q);jkRing(sx,GY-2,5+p*28,2+p*8,P[1],2,q*.8);for(let i=0;i<8;i++){const an=-1.5+(i-3.5)*.3,d=p*40+8;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=q;g.fillStyle=i%2?P[0]:P[1];g.fillRect(sx+Math.cos(an)*d*1.2-1,GY-4+Math.sin(an)*d-1,3,3);g.restore()}}
  else{const aa=k==='a2'?-1:1;jkCres(f.x+fc*12,cy,fc,rad*(.75+p*.7),(-1.3+p*.5)*aa,(1.3+p*.5)*aa,P[0],P[1],q,.45);jkCres(f.x+fc*8,cy,fc,rad*(.5+p*.65),-1.1-p*.3,1.1-p*.3,P[1],P[0],q*.85,.5)}
  for(let i=0;i<(x2?9:6);i++){const u2=((t*.05+i*.17)%1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=q*(1-u2);g.fillStyle=x2?(i%2?P[2]:P[1]):(i%2?P[2]:P[0]);g.fillRect(f.x+fc*(16+i*8+p*10),cy+10-u2*34+Math.sin(t*.2+i)*5,3,3);g.restore()}return}
 if(id==='kurumi'){const gy=cy-2,L=24+p*130,a1=k==='a2'?-.1:k==='a3'?.09:0;
  oMuz(hx,gy,fc,24+q*10,P[2],q);oMuz(hx,gy,fc,15,P[1],q);
  oBlade(hx,gy,dr(a1),L,3.2,P[0],P[1],q);if(big){oBlade(hx,gy+6,dr(-.12),L*.9,3,P[0],P[1],q*.8);jkRing(f.x,cy,14+p*30,14+p*30,P[2],1.6,q*.7,t*.1,[3,5]);jkRays(f.x,cy,12,30,6,P[2],q*.5,t*.1,1.2)}
  for(let i=0;i<(big?3:1);i++){const u2=Math.min(1,p*1.4);g.save();g.globalAlpha=q;g.fillStyle=P[2];g.fillRect(f.x-fc*(6+i*5)+fc*u2*(-6),cy-4+u2*u2*30+i*4,3,2);g.restore()}}}
function oldUlt(f){const m=f.mv,n=f.mf,id=f.c.id,t=G.t,fc=f.face,P=OLDP[id],pw=n<m.su?n/m.su:1,after=n-(m.su+m.ac),aU=after<0?1:Math.max(0,1-after/14),u=Math.min(1,Math.max(0,(n-m.su)/10)),o=opp(f),ox=o.x,oy=o.y-38,cx0=f.x,cy0=f.y-40;
 if(id==='xiaoshi'){ // ĐỒNG HỒ + KHUNG PHIM: đóng băng thời gian quanh đối thủ
  if(n<m.su){oBrk(ox,oy,76*(1-pw)+26,P[2],.3+.7*pw,2);oReticle(ox,oy,16+30*(1-pw),P[2],pw*.8,t*.1);jkCharge(cx0,cy0,P[0],P[1],pw,1);return}
  oClock(ox,oy-2,52*u,P[0],aU*.9,t*.34);jkRing(ox,oy-2,66*u,66*u,P[1],1.4,aU*.6,-t*.02,[2,8]);
  const fa=aU*u;g.save();g.globalAlpha=.9*fa;g.fillStyle='#02010c';g.fillRect(ox-78,oy-72,14,142);g.fillRect(ox+64,oy-72,14,142);g.globalCompositeOperation='lighter';g.globalAlpha=fa;g.strokeStyle=P[2];g.lineWidth=2;g.strokeRect(ox-64,oy-72,128,142);g.fillStyle=P[1];for(let i=0;i<9;i++){const yy=oy-72+((i*16+t*1.4)%144);g.fillRect(ox-75,yy,7,8);g.fillRect(ox+67,yy,7,8)}g.restore();
  if(after>-3&&after<6)jkRays(ox,oy,18,100,10,'#ffffff',1-Math.abs(after)/6,0,2);return}
 if(id==='luguang'){ // CON MẮT TRÊN TRỜI + QUÉT + MƯA DỮ LIỆU + KHÓA MỤC TIÊU
  if(n<m.su){oEye(cx0+fc*8,cy0-52,34*pw,P[2],pw*.9,pw*.6);jkCharge(cx0,cy0,P[0],P[1],pw,1);return}
  oEye(ox,oy-86,60*u,P[2],aU,Math.min(1,u*1.4));jkRing(ox,oy-86,26*u,26*u*.7,P[0],1.6,aU*.7,t*.05);
  const sy=oy-70+(((n-m.su)*5)%150);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){g.globalAlpha=.14*aU;g.fillStyle=P[0];g.fillRect(ox-90,oy-70+i*15,180,1)}const gr=g.createLinearGradient(0,sy-26,0,sy+2);gr.addColorStop(0,P[0]+'00');gr.addColorStop(1,P[1]);g.fillStyle=gr;g.globalAlpha=.8*aU;g.fillRect(ox-90,sy-26,180,28);
  for(let i=0;i<12;i++){const cx=ox-84+i*15,cyy=oy-70+((t*3+i*41)%140);for(let j=0;j<4;j++){g.globalAlpha=(1-j*.25)*aU;g.fillStyle=i%2?P[0]:P[2];g.fillRect(cx,cyy-j*6,3,3)}}g.restore();
  oReticle(ox,oy,24+Math.sin(t*.2)*3,P[2],aU,t*.05);return}
 if(id==='qiaoling'){ // DẢI RUY BĂNG + TRÁI TIM TRÓI ĐỐI THỦ
  if(n<m.su){jkCharge(cx0,cy0,P[0],P[2],pw,2);for(let i=0;i<3;i++)oRibbon(cx0,cy0+10,cx0+fc*50*pw,cy0-10-i*14,Math.sin(t*.2+i)*14,P[0],pw*.8,2);return}
  for(let i=0;i<7;i++){const an=i*.9+t*.03;oRibbon(cx0,cy0+6,ox+Math.cos(an)*30*(1-u*.3),oy+Math.sin(an)*22,Math.sin(t*.12+i)*26,i%2?P[0]:P[2],aU*.85,2.4)}
  for(let i=0;i<3;i++)jkArc(ox,oy,20+i*12,t*.12+i*2,t*.12+i*2+4.2,P[1],1.8,aU);
  for(let i=0;i<9;i++){const hy=oy+34-((t*.9+i*23)%96),a=aU*Math.min(1,(oy+34-hy)/20)*Math.min(1,(hy-(oy-62))/20);oHeart(ox+Math.sin(t*.07+i*2)*42,hy,3+(i%3),i%2?'#ff7fb8':'#ff4f9a',a*.85)}
  jkOrb(ox,oy,30*u,P[0],P[1],.35*aU);return}
 if(id==='tianchen'){ // CON RỐI: THANH ĐIỀU KHIỂN + DÂY NỐI TỨ CHI
  if(n<m.su){oSeal(cx0,GY-2,12+pw*18,5+pw*7,P[0],pw*.7,t*.1);jkCharge(cx0,cy0,P[0],P[1],pw,1);return}
  g.save();g.fillStyle='rgba(58,10,26,'+(.3*aU*u)+')';g.fillRect(ox-380,-80,760,420);g.restore();
  const by=oy-112+Math.sin(t*.08)*4,sw=Math.sin(t*.14)*6;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=aU;g.fillStyle=P[2];g.fillRect(ox-28+sw*.3,by,56,3);g.fillRect(ox-3,by-16,6,18);g.fillStyle=P[0];g.fillRect(ox-30+sw*.3,by-2,4,7);g.fillRect(ox+26+sw*.3,by-2,4,7);g.restore();
  const pts=[[ox,oy-34,0],[ox-22,oy-6+sw,-24],[ox+22,oy-6-sw,24],[ox-11,oy+26,-12],[ox+11,oy+26,12]];pts.forEach(([x2,y2,dx],i)=>oStr(ox+dx+sw*.3,by+3,x2,y2,i%2?P[0]:P[2],aU*.95));
  oSeal(ox,GY-2,64*u,22*u,P[0],aU,t*.04);
  for(let i=0;i<10;i++){const yy=-40+((t*1.6+i*53)%300);g.save();g.globalAlpha=aU*.8;g.fillStyle=P[0];g.fillRect(ox-80+((i*37)%160)+Math.sin(t*.1+i)*8,yy,3,3);g.restore()}return}
 if(id==='tianxi'){ // TRĂNG TRÒN + BÓNG MÈO + MƯA SAO BĂNG
  const MR=fc>0?Math.PI:0;if(n<m.su){oMoon(cx0+fc*10,cy0-20,20*pw,P[0],pw,MR);jkCharge(cx0,cy0,P[0],P[2],pw,2);return}
  const mx=ox,my=oy-58,r=48*u;jkOrb(mx,my,r*1.6,P[0],P[1],.45*aU);g.save();g.globalAlpha=.78*aU;g.fillStyle=P[1];g.beginPath();g.arc(mx,my,r,0,7);g.fill();g.globalAlpha=.25*aU;g.fillStyle=P[0];for(const[dx,dy,rr]of[[-.3,-.2,.18],[.25,.1,.22],[-.1,.4,.12]]){g.beginPath();g.arc(mx+dx*r,my+dy*r,rr*r,0,7);g.fill()}
  g.globalAlpha=.9*aU;g.fillStyle='#1a0a30';g.beginPath();g.arc(mx,my+r*.18,r*.26,0,7);g.fill();g.beginPath();g.moveTo(mx-r*.24,my+r*.08);g.lineTo(mx-r*.3,my-r*.2);g.lineTo(mx-r*.08,my-r*.04);g.closePath();g.fill();g.beginPath();g.moveTo(mx+r*.24,my+r*.08);g.lineTo(mx+r*.3,my-r*.2);g.lineTo(mx+r*.08,my-r*.04);g.closePath();g.fill();g.beginPath();g.ellipse(mx,my+r*.55,r*.3,r*.2,0,0,7);g.fill();g.lineWidth=r*.08;g.strokeStyle='#1a0a30';g.beginPath();g.moveTo(mx+r*.28,my+r*.6);g.quadraticCurveTo(mx+r*.7,my+r*.5,mx+r*.55,my+r*.15);g.stroke();
  g.globalCompositeOperation='lighter';g.fillStyle=P[2];g.globalAlpha=aU;g.fillRect(mx-r*.16,my+r*.14,r*.1,r*.06);g.fillRect(mx+r*.07,my+r*.14,r*.1,r*.06);g.restore();
  for(let i=0;i<6;i++){const ph=((t*2.2+i*53)%120)/120,x=ox+96-ph*230+(i*17%40),y=oy-122+ph*170+(i*23%30);oStr(x,y,x+36,y-22,P[2],aU*(1-ph));jkOrb(x,y,2.6,'#ffffff',P[2],aU*(1-ph))}
  for(let i=0;i<8;i++){const tw=.5+.5*Math.sin(t*.13+i*2);oStar(ox+((i*47)%170)-85,oy-110+((i*31)%110),3+tw*3,4,P[1],aU*tw,0,1)}return}}

/* ===== TENSURA: ảnh hiệu ứng cắt từ sheet (assets/fx/ts_*.png) ===== */
const TSFX={};for(const k of['ri_dragon','ri_sweep','ri_pillar','ri_cres1','ri_cres2','ri_circle','mi_swoosh','mi_bats','mi_orb','mi_burst','mi_wing','mi_circle','ve_flame','ve_tornado','ve_dragon','ve_pillar','c_blue','c_gold','c_pink']){const i=new Image();i.src='assets/fx/ts_'+k+'.png';TSFX[k]=i}
const TSI={rimuru:1,milim:1,veldora:1};
function tsI(n,x,y,w,al,o){o=o||{};const I=TSFX[n];if(!I||!I.complete||!I.naturalWidth||al<=0)return;const h=o.h||w*I.naturalHeight/I.naturalWidth,oy=o.bot?-h:-h/2;g.save();g.imageSmoothingEnabled=true;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.fl||1,o.sy||1);g.globalAlpha=Math.max(0,Math.min(1,al));g.drawImage(I,-w/2,oy,w,h);g.globalCompositeOperation='lighter';g.globalAlpha*=.4;g.drawImage(I,-w/2,oy,w,h);g.restore()}
function tsFlat(n,x,y,w,al,rot){g.save();g.translate(x,y);g.scale(1,.32);tsI(n,0,0,w,al,{rot:rot});g.restore()}
function tsP(tt){const t=G.t;if(tt==='ts_cres'){glow(0,0,28,'#4aa8ff',.5);tsI(t%6<3?'ri_cres1':'ri_cres2',2,0,46,1,{fl:-1})}else if(tt==='ts_mbuster'){glow(0,0,40,'#ff4fb0',.7);tsI('mi_wing',-8,0,96,1);tsI('mi_circle',14,0,30+Math.sin(t*.5)*3,.9,{rot:t*.2})}else if(tt==='ts_vtor'){glow(0,10,34,'#ffc83a',.45);tsI('ve_tornado',0,38,70+Math.sin(t*.4)*4,1,{bot:true,fl:t%8<4?1:-1})}}
function tsAtk(f){const m=f.mv,n=f.mf,k=f.mn,id=f.c.id,fc=f.face,t=G.t;if(k[0]==='a'||!m.bx&&!m.pr)return 0;
 const su=m.su,ac=m.ac||1,act=n>=su&&n<su+ac,p=n<su?0:Math.min(1,(n-su)/ac),aft=n-(su+ac),q=n<su?1:act?1:Math.max(0,1-aft/16),pw=n<su?n/su:1,o=opp(f),hx=f.x+fc*26,hy=f.y-36,C={rimuru:'#4aa8ff',milim:'#ff4fb0',veldora:'#ffc83a'}[id],CI_={rimuru:'c_blue',milim:'c_pink',veldora:'c_gold'}[id];
 if(n<su){tsI(CI_,hx,hy,10+26*pw,.85*pw,{rot:t*.16});glow(hx,hy,24*pw,C,.5*pw);if(k==='ult'||k==='s3'){tsFlat(CI_,f.x,GY+2,40+110*pw,.8*pw,t*.05)}}
 if(m.pr)return 1;const R=bx(f,m.bx),cx=R[0]+R[2]/2,cy=R[1]+R[3]/2,W=R[2];
 if(id==='rimuru'){
  if(k==='s2'&&n>=su&&q>0){tsFlat('ri_circle',cx,GY+2,W*1.7,q);tsI('ri_circle',cx,GY+4,W*1.1,q*.9,{bot:true});if(act&&t%2===0)fxp(cx,cy,2,'#7a3cff',2.2,14,2,0)}
  else if(k==='s3'&&n>=su&&q>0){const x=f.x+fc*(36+p*W*.8);tsI('ri_sweep',x-fc*46,f.y-52,150,q*.7,{fl:fc});tsI('ri_dragon',x,f.y-52+Math.sin(n*.5)*3,128,q,{fl:fc});if(act&&t%3===0)fxp(x,f.y-30,2,'#9fe0ff',2.4,16,2,.05)}
  else if(k==='ult'&&n>=su&&q>0){const ox=o.x;tsFlat('c_blue',ox,GY+2,170*Math.min(1,(n-su)/8+.2),q,t*.04);tsFlat('ri_circle',ox,GY+4,150,q*.8);
   for(let i=0;i<5;i++){const a=n-su-i*5,xx=ox+(i-2)*36;if(a>=0&&a<24)tsI('ri_pillar',xx,GY+4,54+(i===2?24:0),1-a/24,{bot:true,sy:1+Math.min(1,a/5)*.5})}
   const a=n-(su+ac)+6;if(a>=0&&a<22)tsI('ri_pillar',ox,GY+6,170,1-a/22,{bot:true,sy:1.5});if(act&&t%2===0)fxp(ox+(R_()-.5)*90,GY-10,2,'#7ad8ff',3,16,2,-.05)}}
 else if(id==='milim'){
  if(k==='s1'&&n>=su&&q>0){tsI('mi_swoosh',f.x+fc*(16+p*20),f.y-34,134,q,{fl:fc});if(act&&t%2===0)fxp(f.x,f.y-30,2,'#ff7ac8',2,12,2,0)}
  else if(k==='s3'&&n>=su&&q>0){const N=Math.max(2,Math.floor(W/62));for(let i=0;i<N;i++){const a=n-su-i*3;if(a<0)continue;const x=f.x+fc*(40+i*62),al=Math.max(0,1-a/(ac+10));tsI('mi_burst',x,GY+6,96+i*8,al,{bot:true,sy:Math.min(1,a/5)})}}
  else if(k==='ult'&&n>=su&&q>0){const ox=o.x,a=n-su;tsFlat('c_pink',ox,GY+2,190,q,t*.05);tsI('mi_orb',ox,GY+8,170*Math.min(1,a/8+.2),q*.9,{bot:true});if(a>=4)tsI('mi_burst',ox,GY+8,300,Math.min(q,1),{bot:true,sy:Math.min(1,a/6)});
   for(let i=0;i<3;i++)tsI('mi_bats',f.x+fc*(30+i*70)+Math.sin(t*.1+i)*8,f.y-70-i*10+Math.sin(t*.2+i)*6,90,q*.7,{fl:fc});if(act&&t%2===0)fxp(ox+(R_()-.5)*120,GY-8,2,'#ff7ac8',3,16,2,-.05)}}
 else if(id==='veldora'){
  if(k==='s1'&&n>=su&&q>0){tsI('ve_flame',cx+fc*6,GY+2,96,q,{bot:true,fl:fc});glow(cx,cy,34,C,.5*q);if(act)fxp(cx,cy,2,'#ffd96a',3,12,2,0)}
  else if(k==='s3'&&n>=su&&q>0){const x=f.x+fc*(40+p*W*.75);tsI('ve_flame',x-fc*60,GY+2,110,q*.7,{bot:true,fl:fc});tsI('ve_dragon',x,f.y-56+Math.sin(n*.4)*3,150,q,{fl:fc});if(act&&t%3===0)fxp(x,f.y-30,2,'#ffd96a',2.4,16,2,.05)}
  else if(k==='ult'&&n>=su&&q>0){const ox=o.x,a=n-su;tsFlat('c_gold',ox,GY+2,190*Math.min(1,a/8+.2),q,t*.04);tsI('ve_tornado',ox,GY+4,150,q*.55,{bot:true,fl:t%8<4?1:-1});
   for(let i=0;i<5;i++){const b=a-i*5,xx=ox+(i-2)*40;if(b>=0&&b<24)tsI('ve_pillar',xx,GY+4,70+(i===2?30:0),1-b/24,{bot:true})}
   const b=n-(su+ac)+6;if(b>=0&&b<24)tsI('ve_pillar',ox,GY+6,230,1-b/24,{bot:true,sy:1.2});if(act&&t%2===0)fxp(ox+(R_()-.5)*100,GY-10,2,'#ffe08a',3,16,2,-.05)}}
 return 1}
const R_=()=>Math.random();

/* ===== Cánh vàng của dạng LINK SS3 (vẽ sau lưng nhân vật) ===== */
function ssWings(f){const fc=f.face,t=G.t,air=f.y<GY-4,fl=Math.sin(t*.1+f.idx)*.08+(air?-.2:0),ox=f.x-fc*3,oy=f.y-46;
 g.save();g.translate(ox,oy);g.scale(-fc,1);
 for(const w of [{s:.78,a:.6,dx:4,dy:-5,r:.28},{s:1,a:.95,dx:0,dy:0,r:0}]){
  g.save();g.translate(w.dx,w.dy);
  for(let k=0;k<8;k++){const ph=.5+k*.2+w.r*.5+fl*(1+k*.15),L=(36-k*2.1)*w.s,dx=Math.sin(ph),dy=-Math.cos(ph),tx=dx*L,ty=dy*L,cxp=tx*.5,cyp=ty*.5-L*.08,nx=-dy,ny=dx,wd=L*.13;
   const gr=g.createLinearGradient(0,0,tx,ty);gr.addColorStop(0,'#d98a0c');gr.addColorStop(.5,'#ffc83a');gr.addColorStop(1,'#fff2b0');
   g.globalAlpha=w.a;g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(cxp+nx*wd,cyp+ny*wd,tx,ty);g.quadraticCurveTo(cxp-nx*wd,cyp-ny*wd,0,0);g.fill();
   g.globalAlpha=w.a*.5;g.strokeStyle='#fffbe0';g.lineWidth=.7;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(cxp,cyp,tx,ty);g.stroke()}
  g.restore()}
 g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(10,-8,1,10,-8,22);rg.addColorStop(0,'rgba(255,210,90,.38)');rg.addColorStop(1,'rgba(255,210,90,0)');g.globalAlpha=.8+Math.sin(t*.12)*.15;g.fillStyle=rg;g.beginPath();g.arc(10,-8,22,0,7);g.fill();
 g.restore()}
/* ================= SAO 7.3: Kirito + Asuna rework (hiệu ứng ảnh assets/fx/sao_*.png) ================= */
const SOFX={};for(const k of ["kirito_a_0", "kirito_a_1", "kirito_a_2", "kirito_a_4", "kirito_s1_0", "kirito_s1_1", "kirito_s2_0", "kirito_s2_1", "kirito_s2_2", "kirito_s2_3", "kirito_s3_0", "kirito_s3_1", "kirito_s3_2", "kirito_s3_3", "kirito_ult_0", "asuna_a_0", "asuna_a_1", "asuna_a_2", "asuna_a_3", "asuna_s1_0", "asuna_s1_1", "asuna_s1_3", "asuna_s2_0", "asuna_s2_1", "asuna_s3_0", "asuna_s3_2", "asuna_ult_0"]){const i=new Image();i.src='assets/fx/sao_'+k+'.png';SOFX[k]=i}
const SAI={kirito:1,asuna:1,kirito_x:1,asuna_x:1};
function soI(n,x,y,w,al,o){o=o||{};const I=SOFX[n];if(!I||!I.complete||!I.naturalWidth||al<=0)return;const h=o.h||w*I.naturalHeight/I.naturalWidth,oy=o.bot?-h:-h/2;g.save();g.imageSmoothingEnabled=true;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.fl||1,o.sy||1);g.globalAlpha=Math.max(0,Math.min(1,al));g.drawImage(I,-w/2,oy,w,h);g.globalCompositeOperation='lighter';g.globalAlpha*=.3;g.drawImage(I,-w/2,oy,w,h);g.restore()}
function soFlat(n,x,y,w,al,rot){g.save();g.translate(x,y);g.scale(1,.3);soI(n,0,0,w,al,{rot:rot});g.restore()}
function saoAtk(f){const m=f.mv,n=f.mf,k=f.mn,id=f.c.id.replace('_x',''),fc=f.face,t=G.t,K=id==='kirito',col=K?'#5aa8ff':'#ff7ad0',pf=id+'_',su=m.su,ac=m.ac||1,act=n>=su&&n<su+ac,p=n<su?0:Math.min(1,(n-su)/ac),aft=n-(su+ac),q=n<su?1:act?1:Math.max(0,1-aft/16),pw=n<su?n/su:1,o=opp(f),dd=m.dd?1.25:1,P=s=>pf+s,fy=f.y-38;
 if(k[0]==='a'){const ix=Math.min(2,(+k[1]||1)-1),d=n-su;if(d<-1||d>ac+10)return 1;const al=Math.max(0,Math.min(1,1-Math.max(0,d-ac)/10)),pr=Math.min(1,Math.max(0,(d+1)/(ac+4)));
  soI(P(['a_0','a_1','a_2'][ix]),f.x+fc*(36+pr*30),fy+(ix===1?4:0),[84,88,104][ix],al,{fl:fc,rot:(ix===1?.15:-.12)*fc});
  if(d>=0&&d<=ac+3){if(K)soI(P('a_4'),f.x+fc*(74),f.y-28,32+ix*8,al*.9,{});else soI(P('a_3'),f.x+fc*74,fy,28+ix*8,al*.9,{fl:fc});if(d===0)fxp(f.x+fc*60,fy,3,col,2.5,12,2,0)}return 1}
 if(!m.bx)return 0;
 const R=bx(f,m.bx),cx=R[0]+R[2]/2,W=R[2];
 if(n<su){glow(f.x+fc*14,fy,22*pw,col,.5*pw);if(k==='ult'||k==='s3'){soFlat(P(K?'s3_0':'s3_2'),f.x,GY+2,50+90*pw,.7*pw,0)}if(dd>1)glow(f.x,fy,40*pw,'#ffe27a',.4*pw)}
 if(n<su-2||q<=0)return 1;
 if(dd>1&&act){glow(f.x,fy,46,'#ffe27a',.3*q);if(t%3===0)fxp(f.x+(R_()-.5)*60,fy+(R_()-.5)*40,1,'#ffe27a',2,16,2,-.04)}
 if(k==='lk'){const ox=o.x,a=n-su,E=Math.min(1,a/10+.2),sd=K?-1:1;
  if(n<su){glow(f.x,fy,30+60*pw,'#ffe27a',.6*pw);soFlat(P(K?'s3_0':'s3_2'),f.x,GY+2,80+170*pw,.8*pw,t*.08*sd);glow(f.x,fy,60*pw,col,.4*pw)}
  else{if(q>0){soFlat(P(K?'s3_0':'s3_2'),ox+sd*30,GY+3,350*E,Math.min(1,q),t*.05*sd);soI(P('ult_0'),ox+sd*48,GY+10,370*Math.min(1,a/8+.3),Math.min(1,q),{bot:true,sy:Math.min(1,a/7)});glow(ox,GY-56,100+Math.sin(t*.3)*10,'#ffe27a',.3*Math.min(1,q))}
   if(act&&t%3===0){const lx=ox+(R_()-.5)*230;soI(P(K?'s3_3':'s3_2'),lx,GY+4,K?100:120,.9,{bot:true,sy:.9});fxp(lx,GY-20,3,K?'#9ad0ff':'#ffc8e8',3,18,2,-.05)}
   if(act&&t%2===0)fxp(ox+(R_()-.5)*210,GY-14,2,'#ffe27a',3.4,18,2,-.06);
   if(a>=ac-2&&a<ac+16){const w=1-(a-ac+2)/18;glow(ox,GY-56,230-w*40,'#ffffff',.65*w);ksStar(ox,GY-56,12+46*(1-w),'#ffe27a',w);ksStar(ox,GY-56,8+30*(1-w),col,w)}}
  return 1}
 if(k==='s1'){const x=f.x+fc*(46+p*40);
  soI(P('s1_0'),x,fy-2,150*dd,q,{fl:fc,rot:Math.sin(p*3)*.12*fc});
  if(K){soI(P('s1_1'),f.x+fc*76,f.y-52,112*dd,q*.9*Math.min(1,(n-su+3)/6),{rot:t*.06})}
  else{soI(P('s1_1'),x+fc*8,fy-4,132*dd,q*.8,{fl:fc,rot:.1*fc});soI(P('s1_3'),x,fy,150*dd,q*.7*Math.min(1,p*3),{fl:fc})}
  if(act&&t%2===0)fxp(f.x+fc*50,fy,2,col,2.5,12,2,0)}
 else if(k==='s2'){
  if(K){for(let i=0;i<3;i++)soI(P('s2_2'),f.x-fc*(26+i*28),fy+4,130,q*(.75-i*.2),{fl:fc});soI(P('s2_0'),f.x-fc*60,fy,150,q*.9,{fl:fc});soI(P('s2_3'),f.x,GY+4,150,q*.7*(act?1:.6),{bot:true,fl:fc});soI(P('s2_1'),f.x-fc*20,fy+6,150,q*.5,{fl:fc})}
  else{const pt=G.f.find(x=>x!==f&&x.tm===f.tm&&!x.sum&&x.hp>0&&x.st!=='ko'),bob=1+Math.sin(t*.2)*.04;
   soI(P('s2_0'),f.x,GY+6,96*dd*bob,q*.9*Math.min(1,pw*1.5),{bot:true,rot:0});soI(P('s2_1'),f.x,fy,160*dd,q*.7,{rot:t*.03});
   if(pt){soI(P('s2_0'),pt.x,GY+6,86*dd*bob,q*.85*Math.min(1,pw*1.5),{bot:true});if(t%4===0)fxp(pt.x,pt.y-30,1,'#7dff9a',1.5,18,2,-.06)}
   if(t%3===0)fxp(f.x+(R_()-.5)*50,f.y-20,1,'#ffc8e8',1.5,22,2,-.07)}}
 else if(k==='s3'){
  if(K){const x=f.x+fc*50,a=n-su;if(a>=0){soFlat(P('s3_0'),x,GY+3,120*dd,q*.8,t*.05);soI(P('s3_1'),x,GY+8,124*dd,q,{bot:true,sy:Math.min(1,a/6)});if(a<6)soI(P('s3_3'),x,GY+4,90,q,{bot:true})}}
  else{const L=Math.min(1,p*1.6+.25),a=n-su,x=f.x+fc*(40+L*130);g.save();g.translate(x,fy);g.rotate(fc*Math.PI/2);g.globalAlpha=Math.min(1,q);g.restore();
   const I=SOFX[P('s3_0')];if(I&&I.naturalWidth&&q>0){g.save();g.imageSmoothingEnabled=true;g.translate(f.x+fc*60+fc*L*120,fy);g.rotate(fc*Math.PI/2);g.globalAlpha=Math.min(1,q);const lw=150,lh=lw*I.naturalHeight/I.naturalWidth;g.drawImage(I,-lw/2,-lh*.62,lw,lh);g.globalCompositeOperation='lighter';g.globalAlpha*=.3;g.drawImage(I,-lw/2,-lh*.62,lw,lh);g.restore()}
   if(a>=0&&a<10)soFlat(P('s3_2'),f.x+fc*(W-20),GY+3,140*Math.min(1,a/4+.2),q,0);glow(f.x+fc*(60+L*160),fy,28,col,.5*q)}}
 else if(k==='ult'){const ox=o.x,a=n-su;
  if(K){soFlat(P('s3_0'),ox,GY+3,260*Math.min(1,a/8+.2),Math.min(1,q),t*.04);soI(P('ult_0'),ox,GY+10,300*dd*Math.min(1,a/9+.3),Math.min(1,q),{bot:true,sy:Math.min(1,a/7)});for(let i=0;i<3;i++){const b=a-i*7;if(b>=0&&b<24)soI(P('s3_3'),ox+(i-1)*90,GY+4,80,(1-b/24)*.9,{bot:true,sy:Math.min(1,b/4)})}}
  else{soFlat(P('s3_2'),f.x,GY+3,230*Math.min(1,a/8+.2),Math.min(1,q),0);soI(P('ult_0'),f.x+fc*10,GY+10,300*dd*Math.min(1,a/9+.3),Math.min(1,q),{bot:true,sy:Math.min(1,a/7)});
   if(act&&t%3===0){const lx=ox+(R_()-.5)*150;soI(P('s3_2'),lx,GY+4,110,.9,{bot:true,sy:.9});fxp(lx,GY-20,3,'#ffc8e8',3,16,2,-.05)}}
  if(act&&t%2===0)fxp(ox+(R_()-.5)*130,GY-10,2,col,3,16,2,-.05);
  if(dd>1)glow(ox,GY-40,70,'#ffe27a',.3*q)}
 return 1}

/* ================= SHIKANOKO 7.0: hiệu ứng ảnh (assets/fx/ks_*.png) ================= */
const KSFX={};for(const k of ["anko_0", "anko_1", "anko_2", "anko_3", "anko_4", "anko_5", "anko_6", "anko_7", "anko_8", "anko_big1", "meme_0", "meme_1", "meme_10", "meme_11", "meme_12", "meme_13", "meme_2", "meme_3", "meme_4", "meme_5", "meme_6", "meme_7", "meme_8", "meme_9", "meme_big2", "neko_0", "neko_1", "neko_10", "neko_11", "neko_12", "neko_13", "neko_2", "neko_3", "neko_4", "neko_5", "neko_6", "neko_7", "neko_8", "neko_9", "neko_big0", "noko_0", "noko_1", "noko_2", "noko_3", "noko_4", "noko_5", "noko_6", "noko_big1", "torako_0", "torako_1", "torako_10", "torako_2", "torako_3", "torako_4", "torako_5", "torako_6", "torako_7", "torako_8", "torako_9", "torako_big0"]){const i=new Image();i.src='assets/fx/ks_'+k+'.png';KSFX[k]=i}
const KSI={noko:1,torako:1,anko:1,meme:1,neko:1};
const KSCOL={noko:'#ffc83a',torako:'#b27cff',anko:'#ff4fa8',meme:'#f0dca0',neko:'#ff3a7a'};
/* cấu hình chiêu: i=ảnh chính, w=rộng, m=kiểu (sweep/rise/ring/target), g=ảnh dẹt dưới sàn */
const KSC={
noko:{s1:{i:'noko_2',w:130,m:'sweep'},s2:{i:'noko_1',w:110,m:'rise'},s3:{i:'noko_6',w:120,m:'rise',g:'noko_1'},ult:{i:'noko_big1',w:230,m:'target',g:'noko_4'}},
torako:{s2:{i:'torako_7',w:120,m:'sweep'},s3:{i:'torako_8',w:120,m:'ring',g:'torako_0'},ult:{i:'torako_big0',w:200,m:'target',g:'torako_6'}},
anko:{s2:{i:'anko_2',w:120,m:'ring'},s3:{i:'anko_6',w:150,m:'rise',g:'anko_0'},ult:{i:'anko_big1',w:230,m:'target',g:'anko_8'}},
meme:{s2:{i:'meme_7',w:110,m:'sweep'},s3:{i:'meme_12',w:230,m:'rise',g:'meme_8'},ult:{i:'meme_big2',w:250,m:'target',g:'meme_10'}},
neko:{s1:{i:'neko_7',w:130,m:'sweep'},s2:{i:'neko_0',w:70,m:'self'},s3:{i:'neko_3',w:120,m:'sweep'},ult:{i:'neko_big0',w:220,m:'target',g:'neko_12'}}};
const KST={noko:null,torako:null,anko:'anko_4',meme:'meme_1',neko:'neko_4'};
function ksStar(x,y,s,col,al){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.moveTo(0,-s);g.quadraticCurveTo(0,0,s,0);g.quadraticCurveTo(0,0,0,s);g.quadraticCurveTo(0,0,-s,0);g.quadraticCurveTo(0,0,0,-s);g.fill();g.fillStyle='#fff';g.globalAlpha=al*.9;g.beginPath();g.arc(0,0,s*.22,0,7);g.fill();g.restore()}
function ksNorm(f,col){const m=f.mv,n=f.mf,fc=f.face,id=f.c.id,ix=Math.min(2,(+f.mn[1]||1)-1),su=m.su,ac=m.ac||1,d=n-su;if(d<-1||d>ac+10)return;
 const pr=Math.min(1,Math.max(0,(d+1)/(ac+4))),al=Math.max(0,Math.min(1,1-Math.max(0,d-ac)/10)),r=[26,30,40][ix],th=[7,8,12][ix],dir=ix===1?-1:1,a0=dir>0?-1.15:1.15,a1=dir>0?1.15:-1.15,e=a0+(a1-a0)*pr,A=Math.min(a0,e),B=Math.max(a0,e),cx=f.x+fc*10,cy=f.y-34+(ix===1?4:0);
 g.save();g.translate(cx,cy);g.scale(fc,1);g.globalCompositeOperation='lighter';
 const cres=(tk,st,a)=>{g.beginPath();g.arc(8,0,r,A,B);g.arc(8-tk,0,r+1,B,A,true);g.closePath();g.fillStyle=st;g.globalAlpha=a;g.fill()};
 cres(th,col,al*.6);cres(th*.5,'#fff',al*.9);g.restore();
 const wx=cx+fc*(8+r*Math.cos(e)),wy=cy+r*Math.sin(e);
 ksStar(wx,wy,5+ix*2,col,al);
 if(KST[id]){const T=KST[id];for(let i=0;i<2+ix;i++){const q=(d+1+i*3)/(ac+12);ksI(T,wx-fc*(i*7+q*6),wy+(i%2?8:-8)-q*8,9+ix*2,al*(1-q*.7))}}
 if(d===ac&&ix===2){ksStar(f.x+fc*44,f.y-34,11,col,1);fxp(f.x+fc*44,f.y-34,5,col,3,14,2,0)}}
const KSP={ks_antler:['noko_5',54,'#ffc83a'],ks_slash:['torako_1',54,'#b27cff'],ks_heart:['anko_4',30,'#ff4fa8'],ks_rice:['meme_5',64,'#f0dca0'],ks_paw:['neko_1',34,'#ff3a7a']};
function ksI(n,x,y,w,al,o){o=o||{};const I=KSFX[n];if(!I||!I.complete||!I.naturalWidth||al<=0)return;const h=o.h||w*I.naturalHeight/I.naturalWidth,oy=o.bot?-h:-h/2;g.save();g.imageSmoothingEnabled=true;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.fl||1,o.sy||1);g.globalAlpha=Math.max(0,Math.min(1,al));g.drawImage(I,-w/2,oy,w,h);g.globalCompositeOperation='lighter';g.globalAlpha*=.35;g.drawImage(I,-w/2,oy,w,h);g.restore()}
function ksFlat(n,x,y,w,al,rot){g.save();g.translate(x,y);g.scale(1,.32);ksI(n,0,0,w,al,{rot:rot});g.restore()}
function ksP(tt){const d=KSP[tt];if(!d)return;const t=G.t;glow(0,0,d[1]*.55,d[2],.55);ksI(d[0],0,0,d[1],1,{rot:tt==='ks_paw'||tt==='ks_heart'?Math.sin(t*.25)*.25:0,fl:tt==='ks_slash'?-1:1})}
function ksAtk(f){const m=f.mv,n=f.mf,k=f.mn,id=f.c.id,fc=f.face,t=G.t,C=KSC[id],col=KSCOL[id];if(!C||!m)return 0;
 const su=m.su,ac=m.ac||1,act=n>=su&&n<su+ac,p=n<su?0:Math.min(1,(n-su)/ac),aft=n-(su+ac),q=n<su?1:act?1:Math.max(0,1-aft/16),pw=n<su?n/su:1,o=opp(f),hx=f.x+fc*26,hy=f.y-36;
 if(k[0]==='a'){ksNorm(f,col);return 1}
 if(C[k]&&C[k].m==='self'){const c0=C[k],a=n-su;if(a>=-2&&a<ac+16){const al=Math.max(0,1-Math.max(0,a)/(ac+16));ksI(c0.i,f.x,f.y-28,c0.w*(.7+Math.min(1,pw)*.5),al,{rot:t*.08});glow(f.x,f.y-28,32,col,.5*al);if(t%3===0)fxp(f.x,f.y-30,2,col,2,14,2,-.04)}return 1}
 if(!m.bx&&!m.pr)return 0;
 if(n<su){glow(hx,hy,24*pw,col,.5*pw);if(k==='ult'||k==='s3'){const gI=(C[k]&&C[k].g);if(gI)ksFlat(gI,f.x,GY+2,40+110*pw,.7*pw,0)}}
 if(m.pr)return 1;
 const c=C[k];if(!c)return 0;const R=bx(f,m.bx),cx=R[0]+R[2]/2,cy=R[1]+R[3]/2,W=R[2];if(n<su||q<=0)return 1;
 if(c.m==='sweep'){const x=f.x+fc*(34+p*Math.min(W*.6,70));ksI(c.i,x,f.y-38,c.w,q,{fl:fc});glow(x,f.y-38,34,col,.4*q);if(act&&t%2===0)fxp(f.x+fc*20,f.y-34,2,col,2.4,12,2,0)}
 else if(c.m==='ring'){ksI(c.i,cx,f.y-40,c.w,q,{fl:fc,rot:t*.05});glow(cx,cy,40,col,.5*q);if(act&&t%2===0)fxp(cx,cy,2,col,2,14,2,0)}
 else if(c.m==='rise'){const N=Math.max(2,Math.floor(W/70));if(c.g)ksFlat(c.g,cx,GY+4,W*.9,q*.8,0);for(let i=0;i<N;i++){const a=n-su-i*3;if(a<0)continue;const x=f.x+fc*(40+i*(W-60)/Math.max(1,N-1)),al=Math.max(0,1-a/(ac+12));ksI(c.i,x,GY+6,c.w*(.8+(i%3)*.12),al,{bot:true,sy:Math.min(1,a/5),fl:i%2?1:-1})}if(act&&t%3===0)fxp(cx+(R_()-.5)*W*.6,GY-8,2,col,3,16,2,-.05)}
 else if(c.m==='target'){const ox=o.x,a=n-su;if(c.g){ksFlat(c.g,ox,GY+2,200*Math.min(1,a/8+.2),q,t*.04)}ksI(c.i,ox,GY+8,c.w*Math.min(1,a/8+.25),Math.min(1,q),{bot:true,sy:Math.min(1,a/6)});for(let i=0;i<3;i++){const b=a-i*6;if(b>=0&&b<26)ksI(c.g||c.i,ox+(i-1)*70,GY+4,90,(1-b/26)*.8,{bot:true,sy:Math.min(1,b/5)*1.2})}if(act&&t%2===0)fxp(ox+(R_()-.5)*110,GY-10,2,col,3,16,2,-.05)}
 return 1}

function atkFx(f){fxN(f);const m=f.mv,n=f.mf,k=f.mn,c=f.c,col=c.col,act=n>=m.su&&n<m.su+m.ac,t=G.t,F=FXM[c.id]||{};if(SAI[c.id]&&saoAtk(f))return;if(OLDI[c.id]){oldAtk(f);return}if(NEWA[c.id]&&k[0]==='a'){newAtk(f);return}if(JKI[c.id]){jkAtk(f);return}if(TSI[c.id]&&tsAtk(f))return;if(KSI[c.id]&&ksAtk(f))return;saoFx(f);if(fx2(f))return;
 if(k[0]==='a'&&n>=m.su&&n<m.su+m.ac+6){const pp=(n-m.su)/(m.ac+6);jkCres(f.x+f.face*12,f.y-38,f.face,38*(.8+pp*.6),-1.2+pp*.5,1.2+pp*.5,col,'#ffffff',1-pp,.4)}
 if(c.id==='nobita'&&k==='ult'){const r=bx(f,m.bx),al=n<m.su?n/m.su:.95;glow(f.x+f.face*30,f.y-36,30,'#ffe27a',al*.6);if(n>=m.su&&n<m.su+m.ac){for(let i=0;i<5;i++){const u=((t*16+i*52)%r[2]);fxs(i%2?'g_bul1':'g_bul2',f.face>0?r[0]+u:r[0]+r[2]-u,r[1]+r[3]/2+Math.sin(i*2+t*.3)*6,40,f.face,.9,0,1)}if(t%3===0)fxs('g_burst1',f.x+f.face*44,f.y-36,26,f.face,.9,0,1)}return}
 if(c.id==='doraemon'&&k==='ult'){const al=n<m.su?n/m.su:Math.max(0,1-(n-m.su)/20);fxs('d_vortex',f.x,f.y-34,70*Math.min(1,al+.3),1,al,t*.1,1);if(m.rew&&f.hi.length)fxs('d_clock2',f.hi[0],f.y-34,48,1,.35+.25*Math.sin(t/4),t*.03,0);fxs('d_tm1',f.x,f.y-6,70,1,Math.min(.9,al),0,0);return}
 if(c.id==='nobita'&&k==='s1'&&m.pr&&n<m.su){const o=opp(f),q=1-n/m.su;fxs('g_ret1',o.x,o.y-36,26+q*30,1,.9,q*3,0);glow(f.x+f.face*30,f.y-36,16,col,.5);return}
 if(c.id==='doraemon'&&k==='s3'&&n>=m.su-2&&n<=m.su+2)fxs('d_star1',f.x+f.face*38,f.y-32,36,1,.9,0,1);
 if(c.id==='nobita'&&m.pr&&n===m.su)fxs('g_burst1',f.x+f.face*36,f.y-34,28,f.face,1,0,1);

 if(k==='ult'){const r=m.bx?bx(f,m.bx):[f.x-30,f.y-70,60,60],cx=r[0]+r[2]/2,cy=r[1]+r[3]/2,rad=Math.max(36,Math.min(r[2],140)/2+r[3]/3),al=n<m.su?n/m.su*.6:.9;
  glow(cx,cy,rad*1.35,col,al*.5);if(F.u)fxs(F.u,cx,cy,rad*2.2,1,al,t*.025*(c.id==='tianchen'?-1:1),0);
  if(c.id==='tianxi'||c.id==='qiaoling'){g.save();g.translate(cx,cy);for(let i=0;i<6;i++){const a=t*.08+i*1.047;g.globalAlpha=al;if(c.id==='tianxi')fxs('i_catb',Math.cos(a)*rad*.9,Math.sin(a)*rad*.55,17,1,al,0,0);else fxs('q_bear',Math.cos(a)*rad*.9,Math.sin(a)*rad*.55,16,1,al,0,0)}g.restore()}
  else if(c.id==='luguang'){for(let i=0;i<4;i++){const a=t*.06+i*1.57;fxs('l_card',cx+Math.cos(a)*rad*.95,cy+Math.sin(a)*rad*.6,16,1,al,Math.sin(a)*.4,0)}}
  else if(c.id==='tianchen'){for(let i=0;i<3;i++){const a=t*.05+i*2.09;fxs('t_sh2',cx+Math.cos(a)*rad,cy+Math.sin(a)*rad*.6,34,Math.cos(a)>0?1:-1,al*.9,a,1)}}
  else{fxs('x_ring',cx,cy,rad*1.5,1,al*.7,-t*.05,1)}
  return}
 if(m.pr&&n<m.su){const q=1-n/m.su,hx=f.x+f.face*30,hy=f.y-38;glow(hx,hy,22,col,.8);g.save();g.globalAlpha=.85;g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.arc(hx,hy,4+q*16,0,7);g.stroke();g.fillStyle='#fff';g.fillRect(hx-1,hy-1,3,3);g.restore();return}
 if(m.bx&&act){const r=bx(f,m.bx),p=(n-m.su)/Math.max(1,m.ac),big=k!=='a1'&&k!=='a2',nm=big?(F.b||F.a):F.a,cx=r[0]+r[2]/2+f.face*p*14,cy=r[1]+r[3]/2;
  glow(cx,cy,Math.max(r[2],r[3])*.8,col,.35*(1-p));
  if(FXR[nm]&&FXC){fxs(nm,cx,cy,Math.max(r[2],r[3])*(big?1.9:1.5),f.face*(FXFLIP[nm]?-1:1),1-p*.75,0,1);if(big&&F.m&&k==='s2')fxs(F.m,cx,cy,Math.max(r[2],r[3])*1.2,f.face,.8*(1-p),p*.6*f.face,1)}else slash(cx,cy,f.face,Math.max(r[2],r[3])*(big?.85:.7),col,p,big?10:5);
  if(G.t%2===0)fxp(cx,cy,1,col,2.5,16,2,0)}}

function doorUse(f,o){const t0=f.x;let dest;if(f.dr&&f.dr.t>0){dest=Math.abs(f.x-f.dr.a)<Math.abs(f.x-f.dr.b)?f.dr.b:f.dr.a;f.dr.t=40}else{const dir=o.x>=f.x?1:-1,b=Math.max(16,Math.min(WW-16,o.x+dir*64));f.dr={a:f.x,b,t:300};dest=b}
 G.sp.push({n:'d_ring',x:t0,y:f.y-30,w:46,l:16,ml:16,rot:0});f.x=Math.max(16,Math.min(WW-16,dest));f.face=o.x>=f.x?1:-1;G.sp.push({n:'d_ring',x:f.x,y:f.y-30,w:46,l:16,ml:16,rot:0});fxp(f.x,f.y-30,16,'#ff9ad0',3,22,2,0);sfx(700,.14,'sine',.1,-420)}
function rewind(f){const tx=f.hi.length?f.hi[0]:f.x;G.sp.push({n:'d_clock1',x:f.x,y:f.y-34,w:54,l:22,ml:22,rot:0});f.x=Math.max(16,Math.min(WW-16,tx));G.sp.push({n:'d_clock2',x:f.x,y:f.y-34,w:54,l:22,ml:22,rot:0});f.sl=0;f.lock=0;f.rev=0;f.vx=0;fxp(f.x,f.y-34,24,'#9cd8ff',4,28,2,0);txt(f.x,f.y-92,'TUA NGƯỢC THỜI GIAN','#9cd8ff');sfx(300,.4,'sine',.12,500)}
function drawDoors(){for(const f of G.f){if(f.dr&&f.dr.t>0){const al=Math.min(1,f.dr.t/30),b=Math.sin(G.t/8)*.06;for(const x of[f.dr.a,f.dr.b])fxs('d_door3',x,GY-27,34*(1+b),1,al,0,0)}}}
function overlay(){for(let i=0;i<2;i++){const f=G.f[i],o=G.f[1-i];
 if(f.obs>0&&o.st==='atk'&&o.mv){const m=o.mv;if(m.bx){const r=bx(o,m.bx);g.save();g.strokeStyle='#9cc8ff';g.fillStyle='rgba(156,200,255,.18)';g.setLineDash([4,3]);g.lineWidth=1.5;g.globalAlpha=.55+.35*Math.sin(G.t/3);g.fillRect(r[0],r[1],r[2],r[3]);g.strokeRect(r[0],r[1],r[2],r[3]);g.restore()}
  if(m.pr){g.save();g.strokeStyle='#9cc8ff';g.setLineDash([3,4]);g.globalAlpha=.6;g.beginPath();g.moveTo(o.x+o.face*20,o.y+m.pr.y*KS);g.lineTo(o.x+o.face*260,o.y+m.pr.y*KS);g.stroke();g.restore()}}
 if(f.obs>0)fxs('l_eye',f.x,f.y-96,18,1,.6+.4*Math.sin(G.t/4),0,0);
 if(f.c.id==='tianxi'&&o.mark>0){const ys=o.y-100,xs=o.x-22;g.save();for(let k=0;k<3;k++){const rdy=k===2?o.m>=100:o.cd[k]<=0;g.fillStyle=rdy?'#7dffb0':'#6b6f';g.fillRect(xs+k*15,ys,11,5)}g.fillStyle='#e090ff';g.fillRect(o.x-2,GY+5,4,3);g.restore()}
 if(f.st==='dg'&&f.c.id==='xiaoshi'){g.save();g.globalAlpha=.75;g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(f.x-22,f.y-84,44,90);g.strokeStyle='#7aa8ff';g.lineWidth=1;g.strokeRect(f.x-19,f.y-81,38,72);g.restore()}
 g.save();g.font='bold 10px monospace';g.textAlign='center';if(f.rev>0){g.fillStyle='#ff5c7c';g.fillText('⇄',f.x,f.y-92+Math.sin(G.t/5)*2)}if(f.lock>0){g.fillStyle='#ff5c7c';g.fillText('✖K',f.x+(f.rev>0?16:0),f.y-92)}
 if(f.mk>0){for(let k=0;k<f.mk;k++){g.fillStyle='#ff5c7c';g.fillRect(f.x-8+k*7,f.y-86,5,5)}}
 if(f.haste>0)glow(f.x,f.y-34,34,f.c.col,.4);g.restore();if(f.c.id==='doraemon'&&f.st==='atk'&&f.mn==='s2'&&f.mf>3)fxs(G.t%4<2?'d_prop1':'d_prop2',f.x,f.y-86,32,1,.9,0,0);if(f.pw>0){glow(f.x,f.y-34,30+Math.sin(G.t/5)*4,'#ffe27a',.4);if(G.t%6===0)fxp(f.x+(R()-.5)*16,f.y-4,1,'#ffe27a',1,24,2,0)}}}

/* ================= JJK FX 5.0 — hiệu ứng vẽ mới hoàn toàn bằng code cho Gojo / Yuji / Megumi (không dùng lại hiệu ứng nhân vật cũ) ================= */
const JKI={gojo:1,yuji:1,megumi:1};
const JKPAL={gojo:['#4aa8ff','#e8f4ff','#ff4a5a','#b06cff'],yuji:['#ff7a3a','#fff0d8','#ff2a3a','#6fd0ff'],megumi:['#5a6cff','#c8d0ff','#8a4cff','#0a0820']};
const jkN=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
function jkOrb(x,y,r,col,core,a){if(r<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,core||'#ffffff');gr.addColorStop(.35,col);gr.addColorStop(1,col+'00');g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a==null?1:a;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
function jkBolt(x1,y1,x2,y2,col,w,seed,core){const n=7,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,pts=[];for(let i=0;i<=n;i++){const q=i/n,j=(i===0||i===n)?0:(jkN(seed,i+(G.t>>1))-.5)*L*.2;pts.push([x1+dx*q+nx*j,y1+dy*q+ny*j])}
 g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';g.lineCap='round';
 for(const[lw,c,a]of[[w*3.4,col,.25],[w*1.7,col,.65],[Math.max(.8,w*.6),core||'#ffffff',1]]){g.strokeStyle=c;g.lineWidth=lw;g.globalAlpha=a;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}g.restore()}
function jkArc(x,y,r,a0,a1,col,w,a){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=col;g.lineWidth=w;g.globalAlpha=a;g.lineCap='round';g.beginPath();g.arc(x,y,r,a0,a1);g.stroke();g.restore()}
function jkRing(x,y,rx,ry,col,w,a,rot,dash){if(rx<=0||a<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);if(rot)g.rotate(rot);g.scale(1,ry/rx);g.strokeStyle=col;g.globalAlpha=a;g.lineWidth=w;if(dash)g.setLineDash(dash);g.beginPath();g.arc(0,0,rx,0,7);g.stroke();g.restore()}
function jkRays(x,y,r0,r1,n,col,a,rot,w){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=col;g.globalAlpha=a;g.lineWidth=w||1.5;g.beginPath();for(let i=0;i<n;i++){const an=rot+i*6.2832/n,l=r0+(r1-r0)*(.45+.55*jkN(i,n));g.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);g.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l)}g.stroke();g.restore()}
function jkCres(cx,cy,fc,r,t0,t1,c1,c2,a,th){if(a<=0)return;g.save();g.globalCompositeOperation='lighter';g.translate(cx,cy);g.scale(fc,1);g.fillStyle=c1;g.globalAlpha=a*.5;g.beginPath();g.arc(0,0,r,t0,t1);g.arc(-r*.14,0,r*(1-th),t1,t0,true);g.closePath();g.fill();g.strokeStyle=c2;g.lineWidth=2;g.globalAlpha=a;g.lineCap='round';g.beginPath();g.arc(0,0,r,t0,t1);g.stroke();g.restore()}
function jkCharge(hx,hy,c1,c2,p,seed){jkOrb(hx,hy,5+p*17,c1,c2,.55+.4*p);for(let i=0;i<7;i++){const an=seed+i*.9+G.t*.18,d=(34+i*3)*(1-p)+4;jkOrb(hx+Math.cos(an)*d,hy+Math.sin(an)*d*.8,2.5,c2,c2,.8*p+.2)}jkRing(hx,hy,8+(1-p)*24,8+(1-p)*24,c1,1.5,.4+.5*p)}
/* Hắc Thiểm (Black Flash): lõi đen + tia sét đỏ */
function jkBF(x,y,age,sz){const q=1-age/12;if(q<=0)return;jkOrb(x,y,sz*1.5,'#ff2a3a','#ff8a8a',.5*q);
 g.save();g.globalAlpha=.92*q;g.fillStyle='#08000a';g.beginPath();g.arc(x,y,sz*.3*(1+age*.1),0,7);g.fill();g.restore();
 for(let i=0;i<8;i++){const a=i*.785+jkN(i,x|0)*.5,l=sz*(.75+jkN(i,3)*.7)*(.55+age*.07);jkBolt(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,'#ff2a3a',2.3*q+.4,i+age,'#ffd8d8')}
 jkRing(x,y,sz*(.3+age*.1),sz*(.3+age*.1),'#ff4a5a',3*q,q);if(age<3)jkOrb(x,y,sz,'#ffffff','#ffffff',.65*(1-age/3))}
/* sói thần (Ngọc Khuyển) */
function jkWolf(x,y,s,fill,rim,ph,gl){g.save();g.translate(x,y);g.scale(s,s);if(gl)jkOrb(0,-2,28,rim,'#ffffff',.3);g.lineCap='round';g.strokeStyle=fill;
 for(let i=0;i<4;i++){const sw=Math.sin(ph+(i%2)*3.14+(i>>1)*.8)*7,b0=i<2?9:-9;g.lineWidth=3;g.beginPath();g.moveTo(b0,3);g.lineTo(b0+sw,10-Math.abs(sw)*.25);g.stroke()}
 g.lineWidth=3.5;g.beginPath();g.moveTo(-14,-2);g.quadraticCurveTo(-24,-8+Math.sin(ph)*3,-28,-4+Math.sin(ph)*4);g.stroke();
 g.fillStyle=fill;g.beginPath();g.ellipse(0,0,15,6.5,0,0,7);g.fill();g.beginPath();g.ellipse(15,-4,6.5,5,-.2,0,7);g.fill();g.beginPath();g.moveTo(19,-7);g.lineTo(29,-3);g.lineTo(19,0);g.closePath();g.fill();g.beginPath();g.moveTo(11,-8);g.lineTo(14,-15);g.lineTo(17,-8);g.closePath();g.fill();
 g.strokeStyle=rim;g.lineWidth=1.1;g.globalAlpha=.85;g.beginPath();g.ellipse(0,0,15,6.5,0,3.4,6);g.stroke();g.globalAlpha=1;g.fillStyle=fill==='#14122e'?'#ffd84c':'#ff5c7c';g.fillRect(17,-6.5,2.4,1.8);g.restore()}
/* model mới (v5.0): ếch + Nue lấy từ ảnh thiết kế */
const JK_IMG={};for(const[k,v]of[['frog','assets/sprites/jk_frog.png'],['nue','assets/sprites/jk_nue.png']]){const im=new Image();im.src=v;JK_IMG[k]=im}
/* Nue (thức thần chim sấm) */
function jkNue(x,y,s,fc,ph,al){const im=JK_IMG.nue;if(im&&im.naturalWidth){g.save();g.translate(x,y);g.scale(fc,1);g.globalAlpha=al;jkOrb(0,0,60*s,'#6c8cff','#ffffff',.3);const w=100*s,h=w*im.naturalHeight/im.naturalWidth;g.drawImage(im,-w/2,-h/2+Math.sin(ph)*3,w,h);g.restore();return}g.save();g.translate(x,y);g.scale(s*fc,s);g.globalAlpha=al;jkOrb(0,0,50,'#6c8cff','#ffffff',.32);const fl=Math.sin(ph);g.fillStyle='#141838';g.strokeStyle='#7aa0ff';g.lineWidth=1.3;
 for(const[ox,oy,a2]of[[7,-3,.55],[0,0,1]]){g.globalAlpha=al*a2;g.beginPath();g.moveTo(ox,-4+oy);g.lineTo(ox-10,-22-fl*15+oy);g.lineTo(ox-18,-16-fl*19+oy);g.lineTo(ox-25,-7-fl*20+oy);g.lineTo(ox-12,-1+oy);g.lineTo(ox,1+oy);g.closePath();g.fill();g.stroke()}
 g.globalAlpha=al;g.beginPath();g.ellipse(0,0,13,6,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(14,-3,4.6,0,7);g.fill();g.beginPath();g.moveTo(17,-5);g.lineTo(26,-2);g.lineTo(17,0);g.closePath();g.fill();g.beginPath();g.moveTo(-12,0);g.lineTo(-32,7);g.lineTo(-26,-2);g.closePath();g.fill();g.stroke();g.fillStyle='#ffe27a';g.fillRect(15,-5,2.4,2);g.restore()}
/* cóc thần */
function jkToad(x,y,s,fc,al,open){const im=JK_IMG.frog;if(im&&im.naturalWidth){g.save();g.translate(x,y);g.scale(fc,1);g.globalAlpha=al;const w=92*s,h=w*im.naturalHeight/im.naturalWidth;g.drawImage(im,-w*.5,-h+4,w,h);g.restore();return}g.save();g.translate(x,y);g.scale(s*fc,s);g.globalAlpha=al;g.fillStyle='#2e3e52';g.strokeStyle='#7ea0c8';g.lineWidth=1.4;g.beginPath();g.ellipse(0,-18,30,20,0,0,7);g.fill();g.stroke();g.fillStyle='#6f8aa6';g.beginPath();g.ellipse(4,-8,18,10,0,0,3.14);g.fill();
 g.fillStyle='#2e3e52';for(const q of[-1,1]){g.beginPath();g.ellipse(q*16,-2,10,7,0,0,7);g.fill()}g.beginPath();g.ellipse(10,-36,8,8,0,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(-4,-36,7,7,0,0,7);g.fill();g.stroke();
 g.fillStyle='#ffd84c';g.beginPath();g.arc(11,-36,3.6,0,7);g.arc(-3,-36,3.2,0,7);g.fill();g.fillStyle='#0a0820';g.fillRect(10,-38,2,5);g.fillRect(-4,-38,2,5);
 g.strokeStyle='#0a0820';g.lineWidth=2;g.beginPath();g.moveTo(8,-18);g.lineTo(30,open?-14:-18);g.stroke();g.restore()}
/* ---------- tấn công / chiêu trên người thi triển ---------- */
function jkAtk(f){const m=f.mv,n=f.mf,k=f.mn,id=f.c.id,t=G.t,fc=f.face,hx=f.x+fc*30,hy=f.y-38,act=n>=m.su&&n<m.su+m.ac,P=JKPAL[id],pw=n<m.su?n/m.su:1,p=act?(n-m.su)/Math.max(1,m.ac):1,after=n-(m.su+m.ac);
 if(k[0]==='a'){if(!act)return;const r=bx(f,m.bx),cy=r[1]+r[3]/2,cx=r[0]+r[2]/2,big=k==='a3',rad=big?46:34,q=1-p;
  jkCres(f.x+fc*14,cy,fc,rad*(.8+p*.5),-1.25+p*.5,1.25+p*.5,P[0],P[1],q,.42);if(k!=='a1')jkCres(f.x+fc*10,cy,fc,rad*(.55+p*.5),-1.1-p*.3,1.1-p*.3,P[1],P[0],q*.8,.5);
  jkOrb(cx+fc*8,cy,(big?26:16)*(1-p*.4),P[0],P[1],.7*q);if(big)jkRays(cx+fc*8,cy,8,30+p*22,10,P[1],q,t*.2,1.5);return}
 if(id==='gojo'){
  if(k==='s1'){if(n<m.su)jkCharge(hx,hy,P[0],P[1],pw,1);else if(after<8){jkOrb(hx,hy,24-after*2,P[0],P[1],.8);jkRays(hx,hy,6,36,8,P[1],.8-after/10,t*.3,1.5)}return}
  if(k==='s2'){if(n<m.su){jkCharge(hx,hy,P[2],'#ffd0d0',pw,2);jkRing(hx,hy,14+pw*10,14+pw*10,'#18000a',3,.8*pw)}
   else if(after<14){const r=bx(f,m.bx),L=r[2],x0=f.x+fc*20,pp=Math.min(1,(n-m.su)/(m.ac+8)),front=x0+fc*L*Math.min(1,.18+pp*1.1),a=Math.max(0,1-Math.max(0,after)/14);
    g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(x0,0,front,0);gr.addColorStop(0,P[2]+'00');gr.addColorStop(1,P[2]);g.fillStyle=gr;g.globalAlpha=.55*a;g.fillRect(Math.min(x0,front),hy-18,Math.abs(front-x0),36);g.restore();
    g.save();g.translate(front,hy);g.scale(fc,1);jkArc(0,0,40,-1.3,1.3,P[2],4,a);jkArc(0,0,32,-1.2,1.2,'#ffffff',2,a);g.restore();
    for(let i=1;i<4;i++){const rx=front-fc*i*46;if(Math.abs(rx-x0)<Math.abs(front-x0))jkRing(rx,hy,8+i*3,34-i*3,P[2],2,a*.6)}
    jkOrb(front,hy,34,P[2],'#ffffff',.5*a);for(let i=0;i<10;i++){const u=((t*.1+i*.37)%1);jkOrb(x0+fc*(L*u),hy+(jkN(i,2)-.5)*50,2.5,'#ffd0d0','#ffffff',a*(1-u))}}return}
  if(k==='s3'){if(n<m.su+16){const a=Math.sin(Math.min(1,(n)/(m.su+16))*3.14);jkRing(f.x,f.y-34,34,40,'#9fe8ff',2,a*.8,t*.05,[8,6]);jkRing(f.x,f.y-34,28,34,'#ffffff',1,a*.6,-t*.07,[4,8])}return}
  if(k==='ult'){if(n<m.su){const u=1-pw;jkOrb(hx,hy-8-u*34,10+pw*10,P[0],P[1],.95);jkOrb(hx,hy+8+u*34,10+pw*10,P[2],'#ffd0d0',.95);jkRing(hx,hy,10+u*40,10+u*40,P[3],1.5,.6)}
   else{const a=Math.max(0,1-after/40);jkOrb(f.x,f.y-40,70*(1+(n-m.su)*.05),P[3],'#ffffff',.5*a);jkRing(f.x,f.y-40,30+(n-m.su)*3,30+(n-m.su)*3,P[0],3,a);jkRing(f.x,f.y-40,20+(n-m.su)*4,20+(n-m.su)*4,P[2],2,a*.8);jkRays(f.x,f.y-40,20,110,16,P[1],a*.7,t*.05,1.5)}return}return}
 if(id==='yuji'){
  if(k==='s1'){if(n<m.su){jkOrb(hx-fc*8,hy,10+pw*8,P[0],P[1],.5+.4*pw);jkOrb(hx+fc*4,hy+8,8+pw*8,P[0],P[1],.5+.4*pw);return}
   if(act){const r=bx(f,m.bx),i=((n-m.su)/4)|0,fin=n>=m.su+m.ac-3;for(let j=Math.max(0,i-1);j<=i;j++){const ag=(n-m.su)-j*4,qq=1-ag/9;if(qq<=0)continue;const px=hx+fc*(18+(j%3)*13),py=hy-10+((j*7)%3-1)*11;jkRays(px,py,3,13+j%2*5,8,P[1],qq,j,2);jkOrb(px,py,12*qq+3,P[0],P[1],.8*qq);jkRing(px,py,5+ag*2.2,5+ag*2.2,P[0],2,qq)}
    for(let i2=0;i2<5;i2++){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=P[1];g.globalAlpha=.35;g.lineWidth=1.2;const yy=hy-24+i2*11,xs=f.x-fc*(6+((t*7+i2*13)%24));g.beginPath();g.moveTo(xs,yy);g.lineTo(xs-fc*(18+i2*3),yy);g.stroke();g.restore()}
    if(fin){const cx=r[0]+r[2]/2;jkBF(cx,hy,0,44)}}
   else if(after<10){const a=1-after/10;jkRing(hx+fc*30,hy,10+after*4,26+after*2,P[0],2.5,a)}return}
  if(k==='s2'){if(n<m.su){jkOrb(hx,hy,8+pw*20,P[3],'#ffffff',.5+.45*pw);for(let i=0;i<3;i++)jkRing(hx,hy,18-pw*10+i*5,6+i*3,P[3],1.6,.4+.5*pw,t*.2+i*2.1);jkRays(hx,hy,8,26*pw+8,7,P[1],.8*pw,t*.4,1.5)}else if(after<9){jkOrb(hx,hy,28-after*2,P[3],'#ffffff',.8);jkRing(hx+fc*10,hy,6+after*3,22+after,P[3],3,1-after/9)}return}
  if(k==='s3'){if(n<m.su){const u=pw;jkOrb(hx,hy,16+u*18,'#ff2a3a','#ff8a8a',.35+.35*u);g.save();g.globalAlpha=.85*u;g.fillStyle='#08000a';g.beginPath();g.arc(hx,hy,3+u*10,0,7);g.fill();g.restore();
    for(let i=0;i<4;i++){const an=i*1.57+t*.3,d=40*(1-u)+6;jkBolt(hx+Math.cos(an)*d,hy+Math.sin(an)*d,hx+Math.cos(an)*3,hy+Math.sin(an)*3,'#ff2a3a',1.6,i+9)}
    g.save();g.globalAlpha=.25*u;g.fillStyle='#08000a';g.fillRect(f.x-44,f.y-86,88,92);g.restore()}
   else{const r=bx(f,m.bx),cx=r[0]+r[2]/2,cy=r[1]+r[3]/2,ag=n-m.su;jkBF(cx,cy,ag,50);if(ag<5)jkRays(cx,cy,10,90,14,'#ffffff',.7*(1-ag/5),0,2)}return}
  if(k==='ult'){if(n<m.su){jkOrb(f.x,f.y-36,50*pw,'#ff2a3a','#ff8a8a',.5*pw);jkRing(f.x,f.y-4,20+pw*40,8+pw*10,'#ff2a3a',2.5,pw);for(let i=0;i<5;i++){const x2=f.x+(jkN(i,t>>2)-.5)*60;jkBolt(x2,f.y-4,x2+(jkN(i,5)-.5)*20,f.y-70*pw,'#ff2a3a',1.6,i+3)}return}
   if(act){const r=bx(f,m.bx),cx=r[0]+r[2]/2,cy=r[1]+r[3]/2,i=((n-m.su)/6)|0,ln=r[2];for(let j=Math.max(0,i-1);j<=i;j++){const ag=(n-m.su)-j*6;if(ag>11)continue;const px=cx+(jkN(j,1)-.5)*ln*.7,py=cy+(jkN(j,2)-.5)*r[3]*.9;jkBF(px,py,ag,34+(j%3)*8)}
    if(n>=m.su+m.ac-3)jkBF(cx,cy,n-(m.su+m.ac-3),86);jkOrb(f.x,f.y-36,34,'#ff2a3a','#ff8a8a',.4)}
   else if(after<18){jkOrb(f.x,f.y-36,60*(1-after/18),'#ff2a3a','#ffffff',.5)}return}return}
 if(id==='megumi'){
  const sx=f.x+fc*(k==='s3'?60:k==='ult'?0:30),pool=(x,al,rr)=>{g.save();g.globalAlpha=al;g.fillStyle='#08061a';g.beginPath();g.ellipse(x,GY+2,rr,rr*.22,0,0,7);g.fill();g.restore();jkRing(x,GY+2,rr,rr*.22,P[2],2,al);jkRing(x,GY+2,rr*.7,rr*.15,P[0],1.2,al*.8,0,[5,5])};
  if(k==='s1'){const a=n<m.su?pw:Math.max(0,1-after/12);if(a>0){pool(sx,a,24+8*pw);for(let i=0;i<2;i++)jkOrb(sx+(i?10:-10),GY-4-pw*6,3,i?'#ff5c7c':'#ffd84c','#ffffff',a)}
   if(n<m.su){const sg=Math.sin(t*.3)*2;jkRing(hx,hy-4,10+sg,10+sg,P[1],1.2,.6);jkRing(hx,hy-4,6,6,P[2],1,.8)}return}
  if(k==='s2'){const a=n<m.su?pw:Math.max(0,1-after/10);if(a>0){pool(f.x,a,26+10*pw);jkRing(f.x,f.y-30,30,30,'#ffe27a',1.5,a*.6,t*.1,[4,6])}
   if(n<m.su){jkBolt(hx,hy-10,hx+fc*8,hy-34-pw*16,'#9cb4ff',1.6,4);jkBolt(hx+fc*2,hy-8,hx-fc*6,hy-30-pw*14,'#ffe27a',1.2,7)}return}
  if(k==='s3'){const a=n<m.su?pw:Math.max(0,1-after/14);if(a>0)pool(sx,a,34+18*pw);return}
  if(k==='ult'){const a=n<m.su?pw:Math.max(0,1-after/24);if(a>0){pool(f.x,a,60+90*pw);for(let i=0;i<6;i++){const ex=f.x+(jkN(i,1)-.5)*180*pw;jkOrb(ex,GY-3,2.5,'#c8d0ff','#ffffff',a*(Math.sin(t*.2+i*2)>0?1:.2))}}
   if(n<m.su){jkRing(hx-fc*6,f.y-44,9,14,P[1],1.4,.7);jkRing(hx-fc*6,f.y-44,6,10,P[2],1,.9)}return}}}
/* ---------- đạn ---------- */
function jkProj(tt,col){const t=G.t;
 if(tt==='jk_ao'){const r=13+Math.sin(t*.4)*2;g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-64,0,0,0);gr.addColorStop(0,'#4aa8ff00');gr.addColorStop(1,'#4aa8ffaa');g.fillStyle=gr;g.beginPath();g.moveTo(-64,0);g.lineTo(-4,-r*.7);g.lineTo(-4,r*.7);g.closePath();g.fill();g.restore();
  jkOrb(0,0,r*2.4,'#2a7aff','#bfe0ff',.65);jkOrb(0,0,r,'#6fb4ff','#ffffff',1);
  for(let a=0;a<3;a++){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#cfe8ff';g.globalAlpha=.85;g.lineWidth=1.5;g.beginPath();for(let i=0;i<=14;i++){const q=i/14,an=t*.35+a*2.094+q*3.2,rr=r*(.35+q*1.7);i?g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*.9):g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr*.9)}g.stroke();g.restore()}
  for(let i=0;i<5;i++){const ph=(t*.05+i/5)%1,an=i*1.3+t*.08,d=44*(1-ph)+r;jkOrb(Math.cos(an)*d,Math.sin(an)*d*.8,2.2,'#bfe0ff','#ffffff',ph)}
  jkRing(0,0,r*1.9,r*1.9,'#4aa8ff',1.5,.5+.3*Math.sin(t*.5));return}
 if(tt==='jk_fist'){g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-78,0,6,0);gr.addColorStop(0,'#6fd0ff00');gr.addColorStop(1,'#6fd0ffcc');g.fillStyle=gr;g.beginPath();g.moveTo(-78,-24);g.lineTo(2,-14);g.lineTo(2,14);g.lineTo(-78,24);g.closePath();g.fill();g.restore();
  jkOrb(4,0,36,'#2a8aff','#bfeaff',.55);g.save();g.globalCompositeOperation='lighter';g.fillStyle='#eaf8ff';g.strokeStyle='#6fd0ff';g.lineWidth=2;g.fillRect(-10,-10,20,20);for(let i=0;i<4;i++){g.beginPath();g.arc(11,-8+i*5.4,4.2,0,7);g.fill()}g.strokeRect(-10,-10,20,20);g.strokeStyle='#ff4a5a';g.globalAlpha=.8;g.lineWidth=1.2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-14-i*12,-8+i*8);g.lineTo(-40-i*14,-12+i*12);g.stroke()}g.restore();
  for(let i=0;i<3;i++){const u=((t*.12+i/3)%1);jkRing(10+u*30,0,5+u*4,12+u*14,'#9fe0ff',2,1-u)}return}
 if(tt==='jk_dogs'){g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-90,0,0,0);gr.addColorStop(0,'#5a6cff00');gr.addColorStop(1,'#8a4cff66');g.fillStyle=gr;g.fillRect(-90,-10,90,20);g.restore();
  const ph=t*.55;jkWolf(-26,3,1,'#14122e','#5a6cff',ph+1.5,0);jkWolf(4,-1,1.12,'#eef2ff','#a8c0ff',ph,1);for(let i=0;i<4;i++){const u=((t*.08+i/4)%1);jkOrb(-34-u*40,(jkN(i,1)-.5)*14,2.2,'#8a4cff','#ffffff',1-u)}return}}
/* ---------- thực thể (vùng / cột) ---------- */
function jkGround(x,rx,col,a,w){jkRing(x,GY+2,rx,rx*.22,col,w||2,a);jkRing(x,GY+2,rx*.6,rx*.13,col,1.2,a*.6,0,[5,5])}
function jkEnt(e){const t=G.t,o=e.o,id=o.c.id,col=o.c.col,w=e.w,p=Math.min(1,e.t/w),act=e.t>=w&&e.t<w+e.a,q=act?(e.t-w)/e.a:0,tail=e.t>=w+e.a?Math.max(0,1-(e.t-w-e.a)/10):1,x=e.x,cy=GY-40,fc=(o.x<=x)?1:-1;
 switch(e.jkd){
 case'inf':{if(!act){jkGround(x,e.r*p,'#9fe8ff',.4+.4*p,3);jkOrb(x,GY-6,e.r*.5*p,'#4aa8ff','#ffffff',.25*p);return}
  const R9=e.r,a=tail;jkOrb(x,cy,R9*1.1,'#2a7aff','#9fe8ff',.2*a);
  for(let i=0;i<3;i++)jkRing(x,cy,R9*(.92-i*.05),R9*(.92-i*.05)*(.35+.3*Math.sin(t*.03+i*2)),'#9fe8ff',1.6,.7*a,t*.012*(i+1)+i*1.05);
  jkRing(x,cy,R9*.95,R9*.95,'#ffffff',1.2,.45*a);
  for(let i=0;i<14;i++){const ph=((t*.012+i*.0713)%1),an=i*2.4+t*.004,d=R9*(1-ph*.85);jkOrb(x+Math.cos(an)*d,cy+Math.sin(an)*d*.7,2.2,'#cfe8ff','#ffffff',a*(.3+.7*ph))}
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#bfe0ff';g.globalAlpha=.35*a;g.lineWidth=1;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*R9*.28,cy-R9*.8);g.quadraticCurveTo(x+i*R9*.1,cy,x+i*R9*.28,cy+R9*.8);g.stroke()}g.restore();
  const pu=(e.t-w)%e.tick;if(pu<6)jkRing(x,cy,R9*(.5+pu*.08),R9*(.5+pu*.08),'#ffffff',2,1-pu/6);jkGround(x,R9*.95,'#9fe8ff',.6*a,2);return}
 case'void':{
  if(e.zone){const Rz=e.r*1.9*(.55+.45*Math.min(1,p)),a=(act?1:p)*tail,gx=x;
   g.save();const gr=g.createRadialGradient(gx,cy,0,gx,cy,Rz);gr.addColorStop(0,'rgba(6,2,30,'+(.78*a)+')');gr.addColorStop(.7,'rgba(10,6,50,'+(.6*a)+')');gr.addColorStop(1,'rgba(10,6,50,0)');g.fillStyle=gr;g.beginPath();g.arc(gx,cy,Rz,0,7);g.fill();g.restore();
   for(let i=0;i<46;i++){const an=i*2.399+t*.002*(1+i%3),d=Rz*(.1+.9*jkN(i,9)),sx=gx+Math.cos(an)*d,sy=cy+Math.sin(an)*d*.7;jkOrb(sx,sy,1.6+(i%4===0?1.4:0),i%5===0?'#b06cff':'#cfe8ff','#ffffff',a*(.4+.6*Math.abs(Math.sin(t*.08+i))))}
   for(let i=0;i<4;i++)jkRing(gx,cy,Rz*(.35+i*.17),Rz*(.35+i*.17)*.32,i%2?'#b06cff':'#4aa8ff',1.6,.55*a,t*.01*(i%2?1:-1)+i*.8);
   if(act){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffffff';g.globalAlpha=.22*a;g.lineWidth=1;for(let i=0;i<10;i++){const lx=gx-Rz*.8+((t*3+i*61)%(Rz*1.6));g.beginPath();g.moveTo(lx,cy-Rz*.5);g.lineTo(lx,cy+Rz*.5);g.stroke()}g.restore()}
   jkGround(gx,Rz*.9,'#b06cff',.5*a,2);return}
  if(e.pillar){if(!act){const pr=p;jkOrb(x,GY-30,18+pr*30,'#b06cff','#ffffff',.25+.5*pr);jkRing(x,GY+2,40*(1-pr)+10,(40*(1-pr)+10)*.22,'#ffffff',1.5,.4+.5*pr);if(e.t>w-30){const u=(e.t-(w-30))/30;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.25+.6*u;g.fillStyle='#ffffff';g.fillRect(x-1.5-u*2,0,3+u*4,GY);g.restore()}return}
   const a=tail*(1-q*.4),ww=e.r*(1-q*.4);g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(x-ww,0,x+ww,0);gr.addColorStop(0,'#4aa8ff00');gr.addColorStop(.35,'#b06cffcc');gr.addColorStop(.5,'#ffffff');gr.addColorStop(.65,'#b06cffcc');gr.addColorStop(1,'#4aa8ff00');g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-ww,0,ww*2,GY);g.restore();
   jkRays(x,GY-30,10,140,18,'#ffffff',a*.8,0,2);for(let i=0;i<4;i++)jkBolt(x+(jkN(i,2)-.5)*ww,0,x+(jkN(i,4)-.5)*ww*1.6,GY,'#b06cff',2.2,i+1);jkRing(x,GY+2,30+q*120,(30+q*120)*.2,'#ffffff',3,a);jkOrb(x,GY-30,80*(1-q*.5),'#b06cff','#ffffff',.6*a);return}return}
 case'nue':{const L=e.w,u=Math.min(1,e.t/L),ny=lerpY(-30,60,u),nx=x-fc*(120*(1-u)),ph=t*.45;
  if(!act){jkGround(x,28+20*u,'#ffe27a',.4+.4*u,2);jkNue(nx,ny,1.1,fc,ph,Math.min(1,e.t/6));jkBolt(nx,ny,x,GY-4,'#9cb4ff',.8,3);return}
  const a=tail;jkNue(x-fc*20,50,1.2,fc,ph,a);jkBolt(x,-20,x,GY,'#9cb4ff',4.5,7,'#ffffff');jkBolt(x,-20,x+(jkN(1,e.t>>1)-.5)*70,GY,'#ffe27a',2.2,11);jkBolt(x,30,x+(jkN(2,e.t>>1)-.5)*110,GY-10,'#9cb4ff',1.8,13);
  jkOrb(x,GY-20,60*(1-q*.5),'#6c8cff','#ffffff',.7*a);jkRing(x,GY+2,20+q*90,(20+q*90)*.22,'#ffe27a',3,a);jkRays(x,GY-6,6,60,12,'#ffffff',a*.8,0,1.6);return}
 case'toad':{const mx=o.x+(x-o.x)*.5,tx=mx-fc*0,face=x>=o.x?1:-1,ex=o.x+face*Math.max(60,Math.abs(x-o.x)*.5);
  const sc=Math.min(1,p*1.2);jkGround(ex,34+30*p,P0(),.7,2);g.save();g.globalAlpha=.7*Math.min(1,p*2);g.fillStyle='#08061a';g.beginPath();g.ellipse(ex,GY+2,40*sc,9*sc,0,0,7);g.fill();g.restore();
  jkToad(ex,GY+2-(1-sc)*18,sc*1.05,face,Math.min(1,p*2)*tail,act);
  if(act){const a=tail,len=Math.min(1,(e.t-w)/6),mx2=ex+face*40,my=GY-40,tx2=mx2+(x-mx2)*len,ty=cy+4,sag=Math.sin(t*.3)*5;g.save();g.lineCap='round';g.strokeStyle='#ff6a8a';g.lineWidth=7;g.globalAlpha=a;g.beginPath();g.moveTo(mx2,my);g.quadraticCurveTo((mx2+tx2)/2,Math.min(my,ty)-14+sag,tx2,ty);g.stroke();g.strokeStyle='#ffc0d0';g.lineWidth=2;g.stroke();g.restore();
   if(len>=1){for(let i=0;i<3;i++)jkRing(x,cy+6-i*10,16-i*2,5,'#ff6a8a',3,a*.9,0);for(let i=0;i<4;i++){const bx2=x+(i-1.5)*8;g.save();g.globalAlpha=.8*a;g.fillStyle='#08061a';g.beginPath();g.ellipse(bx2,GY,5,2+Math.sin(t*.2+i)*1,0,0,7);g.fill();g.restore()}}}return}
 case'garden':{
  if(e.zone){const Rg=e.r,a=(act?1:p)*tail,gx=x,span=Rg*(act?1:p);
   g.save();g.globalAlpha=.82*a;const gr=g.createRadialGradient(gx,GY+2,0,gx,GY+2,span);gr.addColorStop(0,'#05030f');gr.addColorStop(.75,'#0a0620');gr.addColorStop(1,'rgba(10,6,32,0)');g.fillStyle=gr;g.beginPath();g.ellipse(gx,GY+2,span,span*.24,0,0,7);g.fill();g.restore();
   jkRing(gx,GY+2,span,span*.24,'#5a6cff',2.5,.8*a);jkRing(gx,GY+2,span*.72,span*.17,'#8a4cff',1.6,.6*a,0,[6,6]);
   for(let i=0;i<11;i++){const hxp=gx+(i-5)*span*.17,gh=act?(.55+.45*Math.sin(t*.07+i*1.7)):p,hh=(14+jkN(i,1)*34)*gh*a,sw=Math.sin(t*.09+i)*7;g.save();g.lineCap='round';g.strokeStyle='#0a0820';g.lineWidth=5;g.globalAlpha=.95*a;g.beginPath();g.moveTo(hxp,GY+2);g.quadraticCurveTo(hxp+sw,GY-hh*.5,hxp+sw*1.4,GY-hh);g.stroke();g.strokeStyle='#5a6cff';g.lineWidth=1;g.globalCompositeOperation='lighter';g.stroke();g.restore();
    g.save();g.fillStyle='#0a0820';g.globalAlpha=.95*a;g.beginPath();g.arc(hxp+sw*1.4,GY-hh,3.4,0,7);g.fill();g.restore()}
   for(let i=0;i<8;i++){const ex=gx+(jkN(i,3)-.5)*span*1.7,ey=GY-2+((i*5)%7)*.6,bl=Math.sin(t*.07+i*1.9)>-.3;if(bl){jkOrb(ex-3,ey,2.2,i%2?'#ff5c7c':'#ffd84c','#ffffff',a);jkOrb(ex+3,ey,2.2,i%2?'#ff5c7c':'#ffd84c','#ffffff',a)}}
   if(act){const wv=(e.t-w)%20;jkRing(gx,GY+2,span*wv/20,span*wv/20*.24,'#8a4cff',2,.6*a*(1-wv/20))}return}
  if(e.pillar){const u=e.t/w;if(!act){jkRing(x,GY+2,40,9,'#8a4cff',2,.4+.5*u);jkOrb(x-4,GY-2,2.4,'#ff5c7c','#ffffff',.9);jkOrb(x+4,GY-2,2.4,'#ff5c7c','#ffffff',.9);return}
   const hh=GY-20-(1-Math.min(1,q*5))*80,a=tail,ww=e.r*.9;g.save();g.globalAlpha=a;g.fillStyle='#07051a';g.beginPath();g.moveTo(x-ww,GY+2);g.lineTo(x-ww*.7,GY-hh*.6);g.lineTo(x-ww*.5,hh*.12+10);for(let i=0;i<5;i++){g.lineTo(x-ww*.5+i*ww*.25+ww*.125,10+((i%2)?22:0)+(GY-hh))}g.lineTo(x+ww*.5,hh*.12+10);g.lineTo(x+ww*.7,GY-hh*.6);g.lineTo(x+ww,GY+2);g.closePath();g.fill();g.globalCompositeOperation='lighter';g.strokeStyle='#5a6cff';g.lineWidth=1.5;g.stroke();g.restore();
   jkOrb(x-ww*.28,GY-hh+34,3,'#ff5c7c','#ffffff',a);jkOrb(x+ww*.28,GY-hh+34,3,'#ff5c7c','#ffffff',a);jkRing(x,GY+2,30+q*70,(30+q*70)*.22,'#8a4cff',3,a);jkRays(x,GY-8,6,50,10,'#c8d0ff',a*.7,0,1.4)}return}}}
const P0=()=>'#8a4cff',lerpY=(a,b,u)=>a+(b-a)*u;
/* ---------- tia va chạm ---------- */
function jkHitDraw(){const L=G.jh;if(!L)return;for(const e of L){const q=e.l/e.ml,age=e.ml-e.l,x=e.x,y=e.y,sh=e.sh||2,big=sh>=5||e.k==='s2'||e.k==='ult';
  if(e.id==='gojo'){const c=e.k==='s2'?'#ff4a5a':e.k==='ult'?'#b06cff':'#4aa8ff';jkRays(x,y,4,16+sh*4,9,'#e8f4ff',q,e.s,2);jkRing(x,y,5+age*(big?4:2.6),5+age*(big?4:2.6),c,2.2,q);jkOrb(x,y,10+sh*2,c,'#ffffff',.8*q)}
  else if(e.id==='yuji'){if(e.k==='s3'||e.k==='ult'){if(age<12)jkBF(x,y,age,26+sh*3)}else{jkRays(x,y,3,14+sh*3,8,'#fff0d8',q,e.s,2.2);jkOrb(x,y,9+sh*2,'#ff7a3a','#fff0d8',.85*q);jkRing(x,y,4+age*2.4,4+age*2.4,'#ff7a3a',2,q);if(e.k==='s2')jkRing(x,y,6+age*3.4,6+age*3.4,'#6fd0ff',2,q)}}
  else if(OLDI[e.id]||NEWA[e.id]){oldHit(e,q,age,x,y,sh)}else{for(let i=0;i<7;i++){const an=i*.9+e.s,d=age*(2.2+jkN(i,1)*2.2)+3,r=Math.max(.5,(4+jkN(i,2)*4)*q);g.save();g.globalAlpha=q;g.fillStyle='#0a0820';g.beginPath();g.arc(x+Math.cos(an)*d,y+Math.sin(an)*d,r,0,7);g.fill();g.strokeStyle='#8a4cff';g.lineWidth=1;g.stroke();g.restore()}
   jkRing(x,y,4+age*2.6,4+age*2.6,'#5a6cff',2,q);jkOrb(x,y,8+sh*2,'#5a6cff','#c8d0ff',.6*q);if(e.k==='s2'){jkBolt(x,y-26,x,y+6,'#ffe27a',1.6,e.s|0,'#ffffff')}}
  e.l--}
 G.jh=L.filter(e=>e.l>0)}

function jkEv(f,o,m){const E=G.en,col=f.c.col,Z=(x,w,a,r,tick,d)=>E.push({k:'a',o:f,x:cl(x,40,600),t:0,w,a,r,h:90,tick,slow:1,m:EM({d,kb:[.4,-1],hs:12,hsp:1,sh:1}),zone:1,jkd:m.jk}),P=(w,d,kb)=>E.push({k:'a',o:f,x:o.x,t:0,w,a:16,r:40,h:300,track:1,m:EM({d,kb,hs:30,hsp:11,sh:7}),pillar:1,jkd:m.jk});
 switch(m.jk){
 case'inf':Z(o.x,24,110,90,20,14);txt(f.x,f.y-92,'VÔ HẠN',col);break;
 case'void':Z((f.x+o.x)/2,50,90,210,10,20);P(140,120,[8,-7]);txt(f.x,f.y-92,'VÔ LƯỢNG KHÔNG XỨ',col);break;
 case'nue':P(34,95,[6,-7]);txt(f.x,f.y-92,'NUE',col);break;
 case'toad':Z(o.x,20,90,75,18,13);txt(f.x,f.y-92,'CÓC KHỔNG LỒ',col);break;
 case'garden':Z((f.x+o.x)/2,40,150,170,20,16);[-1,0,1].forEach(q=>E.push({k:'a',o:f,x:cl(o.x+q*110,30,610),off:q*110,t:0,w:60+(q+1)*30,a:16,r:36,h:300,track:1,m:EM({d:70,kb:[5,-6],hs:26,hsp:9,sh:5}),pillar:1,jkd:m.jk}));txt(f.x,f.y-92,'CHIMERA SHADOW GARDEN',col);break}}

/* --- sự kiện chiêu: entity riêng (bom, vùng thời gian, phân thân, vòng năng lượng, cột phán quyết) --- */
function dalEv(f,o,m){const E=G.en,col=f.c.col;switch(m.ev){
 case'jk':jkEv(f,o,m);break;
 case'xf':xform(f);break;
 case'rain':txt(f.x,f.y-92,f.c.id==='doraemon'?'MƯA BÁNH RÁN':'MƯA KIẾM',col);break;
 case'wing':f.vy=-10;f.y-=1;f.vx=2*f.face;txt(f.x,f.y-92,'THIÊN KIẾM GIÁNG',col);sfx(420,.12,'sine',.1,500);break;
 case'bomb':E.push({k:'a',o:f,x:cl(o.x,20,620),t:0,w:55,a:10,r:48,h:90,m:EM({d:98,kb:[5,-6],hs:26,hsp:7,sh:4}),bomb:1});break;
 case'zone':E.push({k:'a',o:f,x:cl(o.x,60,580),t:0,w:50,a:170,r:120,h:70,tick:24,slow:1,m:EM({d:20,kb:[.5,-1],hs:12,hsp:1,sh:1}),zone:1});txt(f.x,f.y-92,'NIGHTMARE ZONE',col);break;
 case'clone':{const sg=o.x>=f.x?1:-1;[[cl(f.x-f.face*90,24,616),54],[cl(o.x+sg*120,24,616),60],[cl(f.x+f.face*70,24,616),66]].forEach(([x,iv])=>{E.push({k:'c',o:f,x,fc:f.face,t:0,life:200,iv,pre:0,m:EM({d:24,kb:[2,0],hs:12,hsp:3,sh:1,fx:'slow',fxT:50})});fxp(x,GY-40,14,'#ff3050',3,22,2,0)});txt(f.x,f.y-100,'3 PHÂN THÂN BAO VÂY',col);break}
 case'kult':{f._kx=o.x;E.push({k:'a',o:f,x:cl(o.x,60,580),t:0,w:50,a:170,r:120,h:70,tick:24,slow:1,m:EM({d:20,kb:[.5,-1],hs:12,hsp:1,sh:1}),zone:1});E.push({k:'b',o:f,x:o.x,tx:o.x,ty:o.y-34,ang:Math.PI/2,t:0,w:46,a:18,r:46,m:EM({d:130,kb:[6*(o.x>=f.x?1:-1),-8],hs:30,hsp:10,sh:7})});for(const sd of[-1,1])for(let i=0;i<3;i++)G.pj.push({o:f,x:cl(o.x-sd*(240+i*46),-30,WW+30),y:o.y-34,vx:15*sd,w:30,h:11,life:70,m:EM({d:26,kb:[2*sd,-1],hs:12,hsp:3,sh:2,fx:'slow',fxT:60}),t:'tbul',col:col,ph:0,hd:{}});txt(f.x,f.y-100,'HUYẾT NGUYỆT GIÁNG LÂM',col);sfx(180,.3,'sawtooth',.1,-120);break}
 case'lk_ult':{G.sh=14;txt(f.x,f.y-100,'ETERNAL LINK','#ffe27a');sfx(220,.5,'sawtooth',.12,900);break}
 case'sao_heal':{for(const x of G.f.filter(x=>x.tm===f.tm&&!x.sum&&x.hp>0&&x.st!=='ko')){const hp=Math.round(x.c.hp*(x===f?(m.lk?.16:.1):(m.lk?.26:.16)));x.hp=Math.min(x.c.hp,x.hp+hp);x.dh=Math.max(x.dh,x.hp);txt(x.x,x.y-86,'+'+hp,'#7dff9a');fxp(x.x,x.y-30,14,'#ffc8e8',3,26,3,-.06);if(m.lk){x.lnk=360;x.haste=Math.max(x.haste||0,240)}}sfx(700,.2,'sine',.1,500);break}
 case'sao_buff':{for(const x of G.f.filter(x=>x.tm===f.tm&&!x.sum&&x.hp>0&&x.st!=='ko')){x.lnk=360;x.haste=Math.max(x.haste||0,240);txt(x.x,x.y-86,'LINK BUFF ×1.25','#ffe27a');fxp(x.x,x.y-30,14,'#ffe27a',3,26,3,-.06)}break}
 case'duo_ult':{if(f.fromDuo){f.fromDuo=false;break}const pt=G.f.find(x=>x!==f&&x.tm===f.tm&&!x.sum&&x.hp>0&&x.st!=='ko'&&x.c.id===f.c.duo);for(const x of G.f.filter(x=>x.tm===f.tm&&!x.sum&&x.hp>0))x.lnk=360;if(pt&&pt.st!=='hit'&&pt.st!=='bk'){pt.fromDuo=true;go(pt,'ult');pt.inv=40}txt(f.x,f.y-100,'KIRITO × ASUNA','#ffe27a');sfx(300,.3,'sawtooth',.1,200);break}
 case'ndora':{for(const s of G.f)if(s.sum&&s.own===f)s.life=0;const bc=MV.chars().find(c=>c.id==='doraemon');if(!bc)break;const sx=cl(f.x+f.face*80,24,616),S=mkF({...bc,hp:Math.round(bc.hp/3)},sx,f.face,4+f.tm,true);S.sum=1;S.own=f;S.life=720;S.kt=0;S.inv=45;G.f.push(S);G.sp.push({n:'d_ring',x:sx,y:GY-30,w:60,l:20,ml:20,rot:0});fxp(sx,GY-40,22,'#9cd8ff',4,26,2,0);txt(f.x,f.y-100,'ĐÔRÊMON ƠI!','#3aa0ff');break}
 case'dult':{E.push({k:'a',o:f,x:cl(o.x,60,580),t:0,w:24,a:120,r:130,h:80,tick:14,slow:1,m:EM({d:24,kb:[.5,-1],hs:12,hsp:1,sh:1}),zone:1,blue:1});E.push({k:'a',o:f,x:cl(o.x,30,610),t:0,w:150,a:10,r:80,h:120,m:EM({d:150,kb:[9*(o.x>=f.x?1:-1),-8],hs:30,hsp:10,sh:6}),bomb:1,blue:1});txt(f.x,f.y-100,'BÃO THỜI GIAN',col);break}
 case'judge':txt(f.x,f.y-100,'3 TIA PHÁN QUYẾT',col);[[Math.PI/2,76,'DỌC'],[0,92,'NGANG'],[-Math.PI/4,108,'CHÉO']].forEach(([a,w,nm])=>E.push({k:'b',o:f,x:o.x,tx:o.x,ty:o.y-34,ang:a,t:0,w:w,a:16,r:40,m:EM({d:240,kb:[8*(f.face||1),-8],hs:34,hsp:12,sh:8})}));break}}
function dalTick(f,o,m,n){if(m.ev==='kblink'&&n===3){const sg=o.x>=f.x?1:-1;G.sp.push({n:'d_clock1',x:f.x,y:f.y-34,w:54,l:22,ml:22,rot:0});fxp(f.x,f.y-34,14,'#ff3050',3,22,2,0);f.x=cl(o.x+sg*110,24,616);f.face=-sg;G.sp.push({n:'d_clock2',x:f.x,y:f.y-34,w:54,l:22,ml:22,rot:0});fxp(f.x,f.y-34,14,'#ff3050',3,22,2,0);txt(f.x,f.y-92,'ẢO ẢNH','#ff3a5c')}if(m.ev==='wing'){const fe=m.su+m.ac,W=m.gw||44;
  if(n>=m.su&&n<fe+W){const dir=f.x<=o.x?1:-1,fl=n<fe,p=(n-m.su)/m.ac;f.face=dir;let tx,ty,gx,mx;
   if(fl){tx=o.x-dir*30;ty=p<.3?GY-125:o.y-14;gx=p<.3?.12:.28;mx=24}else{tx=o.x-dir*85;ty=GY-118;gx=.18;mx=9}
   f.vx=cl((tx-f.x)*gx,-mx,mx);f.vy=cl((ty-f.y)*(fl?.24:.2),-13,13);if(fl&&n%2===0)fxp(f.x,f.y-44,4,f.c.col,2.5,16)}
  if(n===fe){G.en.push({k:'a',gs:1,o:f,x:cl(o.x,30,610),t:0,w:W,a:16,r:62,h:420,track:1,m:EM({d:200,kb:[9,-8],hs:32,hsp:11,sh:9})});txt(f.x,f.y-104,'KIẾM KHỔNG LỒ',f.c.col)}}
 if(m.ev==='wing'&&f.c.id==='tohka_x'){const S=m.su+m.ac+(m.gw||44)+2;
  if(n===S){f._ax=o.x;f._ay=o.y-34;txt(f.x,f.y-110,'MƯA TÊN 3 HƯỚNG','#ffe27a')}
  if(n>=S&&n<S+40&&f._ax!=null){for(let r=0;r<3;r++)for(let j=0;j<6;j++){if(n!==S+j*4+r*2+14)continue;const lx=f._ax+(j-2.5)*16;if(Math.abs(o.x-lx)<24)dmg(f,o,EM({d:12,kb:[1.5*(lx>=f.x?1:-1),-2],hs:6,hsp:2,sh:1}),o.x,o.y-34)}}}
 if(m.ev==='rain'&&n>=m.su&&n<m.su+m.ac&&(n-m.su)%m.rn===0)dmg(f,o,m.rm,o.x,o.y-34);
 if(m.ev==='judge'){const e=G.en.find(q=>q.pillar&&q.o===f);if(e&&e.t%21===1&&e.t<84)txt(f.x,f.y-92-(e.t/21|0)*8,['THANH LỘ I','THANH LỘ II','THANH LỘ III','THANH LỘ IV'][e.t/21|0],'#e6b0ff')}}

/* ===== Tohka FX 5.0: Sandalphon (pháp trận + kiếm khổng lồ) & Thiên Cung Phán Quyết (3 tia) ===== */
function tkSand(f){const m=f.mv,n=f.mf,fc=f.face,t=G.t,su=m.su,ac=m.ac,x=f.x,cy=f.y-50,act=n>=su&&n<su+ac,pre=Math.min(1,n/su),p=act?(n-su)/ac:(n<su?0:1),out=Math.max(0,1-(n-su-ac)/18),al=n<su?pre:(act?1:out);if(al<=0)return;
 const R1=60+pre*36+(act?Math.sin(t*.3)*3:0),pv=[x+fc*70,f.y-70],ease=p*p*(3-2*p),th=-.8+(act||n>=su+ac?(n>=su+ac?1:ease):0)*2.7;
 /* pháp trận đứng sau lưng */
 g.save();g.globalCompositeOperation='lighter';g.fillStyle='#b58cff';g.globalAlpha=.1*al;g.beginPath();g.arc(x,cy,R1,0,7);g.fill();g.restore();
 jkRing(x,cy,R1,R1,'#c8a0ff',2.5,.85*al,t*.03);jkRing(x,cy,R1*.82,R1*.82,'#ffffff',1.2,.6*al,-t*.04,[7,5]);jkRing(x,cy,R1*.55,R1*.55,'#b58cff',1.6,.7*al,t*.06,[3,6]);
 g.save();g.globalCompositeOperation='lighter';g.lineWidth=1.5;for(let k=0;k<2;k++){g.strokeStyle=k?'#e6d4ff':'#b58cff';g.globalAlpha=.75*al;g.beginPath();for(let i=0;i<=3;i++){const an=-1.5708+k*3.1416+t*(k?-.015:.015)+i*2.0944,px=x+Math.cos(an)*R1*.78,py=cy+Math.sin(an)*R1*.78;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}
 g.fillStyle='#e6d4ff';g.globalAlpha=.8*al;for(let i=0;i<24;i++){const an=i*.2618+t*.03;g.save();g.translate(x+Math.cos(an)*R1*.93,cy+Math.sin(an)*R1*.93);g.rotate(an);g.fillRect(-1,-3-(i%3),2,6+(i%3)*2);g.restore()}g.restore();
 /* pháp trận dưới đất + cột sáng */
 jkRing(x,GY+2,R1*1.15,R1*.27,'#c8a0ff',2.5,.75*al,0);jkRing(x,GY+2,R1*.72,R1*.17,'#fff',1.4,.6*al,0,[6,6]);
 g.save();g.globalCompositeOperation='lighter';{const gr=g.createLinearGradient(0,GY,0,GY-150);gr.addColorStop(0,'rgba(200,160,255,.5)');gr.addColorStop(1,'rgba(200,160,255,0)');g.fillStyle=gr;g.globalAlpha=al*.6;g.fillRect(x-R1*.9,GY-150,R1*1.8,150)}g.restore();
 /* hạt hội tụ / cánh bướm ánh sáng */
 for(let i=0;i<20;i++){const u=((t*.012+i/20)%1),ax=x+(jkN(i,1)-.5)*R1*2.2,ay=GY-u*170;jkOrb(n<su?ax+(x-ax)*pre*.5:ax,ay,2+jkN(i,2)*2,'#e6d4ff','#fff',al*(1-u)*.9)}
 /* kiếm Sandalphon */
 const L=200,a0=th*fc;
 if(act||n>=su+ac){const tr=Math.min(1.3,th+.8);g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let k=0;k<10;k++){const ta=(th-k*.1)*fc,c=Math.cos(-1.5708+ta),s2=Math.sin(-1.5708+ta);g.strokeStyle=k<3?'#ffffff':'#b58cff';g.globalAlpha=(1-k/10)*.55*al*Math.min(1,tr);g.lineWidth=20-k*1.7;g.beginPath();g.moveTo(pv[0]+c*L*.45,pv[1]+s2*L*.45);g.lineTo(pv[0]+c*L*.98,pv[1]+s2*L*.98);g.stroke()}g.restore()}
 g.save();g.translate(pv[0],pv[1]);g.rotate(a0);g.globalAlpha=Math.min(1,al*(n<su?pre:1));
 {g.globalCompositeOperation='lighter';const gl=g.createLinearGradient(0,0,0,-L);gl.addColorStop(0,'rgba(181,140,255,.0)');gl.addColorStop(.5,'rgba(200,170,255,.55)');gl.addColorStop(1,'rgba(255,255,255,.7)');g.fillStyle=gl;g.fillRect(-26,-L*1.04,52,L*1.04);g.globalCompositeOperation='source-over';
 const bg=g.createLinearGradient(-12,0,12,0);bg.addColorStop(0,'#7a4cff');bg.addColorStop(.5,'#ffffff');bg.addColorStop(1,'#7a4cff');g.fillStyle=bg;g.beginPath();g.moveTo(-9,0);g.lineTo(-13,-L*.14);g.lineTo(-7,-L*.9);g.lineTo(0,-L);g.lineTo(7,-L*.9);g.lineTo(13,-L*.14);g.lineTo(9,0);g.closePath();g.fill();
 g.strokeStyle='#e6d4ff';g.lineWidth=1.4;g.stroke();g.fillStyle='#4a2a9a';g.fillRect(-20,-8,40,7);g.fillStyle='#e6d4ff';g.fillRect(-4,-8,8,7);g.fillStyle='#fff';g.globalAlpha*=.9;g.fillRect(-1,-L*.9,2,L*.86)}
 g.restore();
 /* chém xuống: chấn động mặt đất */
 if(n>=su+ac-10){const q=Math.min(1,(n-(su+ac-10))/16),tx=f.x+fc*180,a2=Math.max(0,1-q);jkRing(tx,GY+2,20+q*150,(20+q*150)*.25,'#ffffff',3.5,a2);jkRing(tx,GY+2,10+q*100,(10+q*100)*.22,'#c8a0ff',2.5,a2*.9);jkRays(tx,GY-6,8,40+q*110,16,'#e6d4ff',a2*.8,0,2);jkOrb(tx,GY-14,70*(1-q*.4),'#b58cff','#fff',.6*a2);
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#e6d4ff';g.globalAlpha=a2;g.lineWidth=2;for(let i=0;i<6;i++){const dir=(i%2?1:-1),xx=tx+dir*(10+i*10)*(.4+q);g.beginPath();g.moveTo(tx,GY);g.lineTo(xx,GY-8-(i%3)*10*(1-q*.5));g.stroke()}g.restore()}
}
function tkBeam(e){const L=1600,t=G.t,w=e.w,p=Math.min(1,e.t/w),R0=e.r;g.save();g.translate(e.tx,e.ty);g.rotate(e.ang);
 if(e.t<w){const al=.3+.6*p,pul=.5+.5*Math.sin(t*(.3+p*.7));g.save();g.globalCompositeOperation='lighter';
  {const gr=g.createLinearGradient(0,-R0,0,R0);gr.addColorStop(0,'rgba(255,48,80,0)');gr.addColorStop(.5,'rgba(255,100,150,'+(.15+.3*p)+')');gr.addColorStop(1,'rgba(255,48,80,0)');const hh=R0*(.4+.6*p);g.fillStyle=gr;g.fillRect(-L,-hh,2*L,2*hh)}
  g.strokeStyle=p>.7?'#ffd0e8':'#ff6a8a';g.globalAlpha=al*(.6+.4*pul);g.lineWidth=1.5+p*2.5;g.setLineDash([18,10]);g.lineDashOffset=-t*3;g.beginPath();g.moveTo(-L,0);g.lineTo(L,0);g.stroke();g.setLineDash([]);
  for(let i=0;i<14;i++){const u=((t*.03+i/14)%1),sx=(i%2?1:-1)*L*.7*(1-u);g.globalAlpha=al*u;g.fillStyle='#ffc0d8';g.fillRect(sx-3,-1.5+(jkN(i,4)-.5)*R0*.6,8,3)}g.restore();
  const rr=34*(1.3-p*.5);jkRing(0,0,rr,rr,'#ffd0e0',2,.5+.4*p,t*.08,[6,6]);jkRing(0,0,rr*.55,rr*.55,'#ff3050',2,.8*p,-t*.12);jkRing(0,0,rr*1.6,rr*1.6,'#e6b0ff',1.2,.4*p,t*.05,[3,9]);
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#fff';g.globalAlpha=.5+.4*p;g.lineWidth=1.5;g.beginPath();g.moveTo(-rr*1.3,0);g.lineTo(-rr*.5,0);g.moveTo(rr*.5,0);g.lineTo(rr*1.3,0);g.moveTo(0,-rr*1.3);g.lineTo(0,-rr*.5);g.moveTo(0,rr*.5);g.lineTo(0,rr*1.3);g.stroke();g.restore();
  jkOrb(0,0,8+p*p*34,'#e6b0ff','#ffffff',.35+.55*p)}
 else if(e.t<w+e.a){const q=(e.t-w)/e.a,fl=1-q*.85,w2=R0*(1.15-q*.55)*(1+.07*Math.sin(t*1.7));g.save();g.globalCompositeOperation='lighter';
  {const gr=g.createLinearGradient(0,-w2*2.6,0,w2*2.6);gr.addColorStop(0,'rgba(122,60,255,0)');gr.addColorStop(.28,'rgba(176,120,255,.55)');gr.addColorStop(.5,'rgba(255,255,255,1)');gr.addColorStop(.72,'rgba(176,120,255,.55)');gr.addColorStop(1,'rgba(122,60,255,0)');g.globalAlpha=fl;g.fillStyle=gr;g.fillRect(-L,-w2*2.6,2*L,w2*5.2)}
  g.globalAlpha=fl;g.fillStyle='#ffffff';g.fillRect(-L,-w2*.3,2*L,w2*.6);
  g.strokeStyle='#e6b0ff';g.lineWidth=2;g.globalAlpha=fl*.9;for(const sg of[-1,1]){g.beginPath();for(let i=0;i<=46;i++){const xx=-L+i*(2*L/46),yy=sg*w2*(1.0+.32*(jkN(i,(t>>1)+sg)-.5)*2);i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}
  g.fillStyle='#f4eaff';for(let i=0;i<18;i++){const xx=((i*131+t*30)%(2*L))-L,yy=(jkN(i,3)-.5)*w2*1.9;g.globalAlpha=fl*.85;g.fillRect(xx,yy-1,10+(i%3)*6,2)}
  jkOrb(0,0,100*(1-q*.5),'#e6b0ff','#ffffff',.85*fl);jkRing(0,0,20+q*150,20+q*150,'#ffffff',3,fl);jkRing(0,0,10+q*90,10+q*90,'#b58cff',2.5,fl*.9);jkRays(0,0,10,130,18,'#ffffff',fl*.8,t*.02,2);
  if(e.t-w<4){g.globalAlpha=.45*(1-(e.t-w)/4);g.fillStyle='#fff';g.fillRect(-4000,-4000,8000,8000)}g.restore()}
 g.restore()}
function tkGiant(e){const f=e.o,t=G.t,w=e.w,F0=w-16,col=f.c.col,x=e.x,form=Math.min(1,e.t/F0),fall=e.t<F0?0:Math.min(1,(e.t-F0)/16),act=e.t>=w,q=act?Math.min(1,(e.t-w)/e.a):0,hov=GY-190;
 if(!act){g.save();g.translate(x,GY+2);g.scale(1,.25);g.strokeStyle='#ff3050';g.lineWidth=3;g.globalAlpha=.4+.4*Math.sin(e.t/2.5);g.beginPath();g.arc(0,0,e.r,0,7);g.stroke();g.globalAlpha=.16;g.fillStyle='#ff3050';g.beginPath();g.arc(0,0,e.r*(e.t/w),0,7);g.fill();g.restore()}
 const tip=act?GY+4:hov+(GY+4-hov)*fall*fall,L=300,al=act?Math.max(0,1-q*1.3):Math.min(1,form*1.6);
 if(e.t<F0){const rr=40+form*50;jkRing(x,hov-6,rr,rr*.22,'#c8a0ff',2.5,.8*form,t*.05);jkRing(x,hov-6,rr*.66,rr*.15,'#ffffff',1.5,.7*form,-t*.07,[6,5]);
  for(let i=0;i<12;i++){const u=((t*.02+i/12)%1),ax=x+(jkN(i,1)-.5)*190*(1-form*.7),ay=hov-70+u*70;jkOrb(ax+(x-ax)*u,ay,2+jkN(i,2)*2,'#e6d4ff','#fff',(1-u)*.9*(.3+form))}}
 if(al>0){g.save();g.translate(x,tip);g.globalAlpha=al;g.globalCompositeOperation='lighter';
  const gl=g.createLinearGradient(0,0,0,-L);gl.addColorStop(0,'rgba(255,255,255,.8)');gl.addColorStop(.5,'rgba(200,170,255,.45)');gl.addColorStop(1,'rgba(181,140,255,0)');g.fillStyle=gl;g.fillRect(-40,-L,80,L);
  g.globalCompositeOperation='source-over';const bg=g.createLinearGradient(-26,0,26,0);bg.addColorStop(0,'#7a4cff');bg.addColorStop(.5,'#ffffff');bg.addColorStop(1,'#7a4cff');g.fillStyle=bg;
  g.beginPath();g.moveTo(0,0);g.lineTo(-26,-L*.2);g.lineTo(-22,-L*.82);g.lineTo(22,-L*.82);g.lineTo(26,-L*.2);g.closePath();g.fill();g.strokeStyle='#e6d4ff';g.lineWidth=2;g.stroke();
  g.fillStyle='#fff';g.globalAlpha=al*.9;g.fillRect(-2.5,-L*.8,5,L*.76);g.globalAlpha=al;
  g.fillStyle='#4a2a9a';g.fillRect(-52,-L*.82-12,104,14);g.fillStyle='#e6d4ff';g.fillRect(-8,-L*.82-12,16,14);g.fillStyle='#6a3acf';g.fillRect(-10,-L*.82-80,20,68);g.restore()}
 if(act){const a2=1-q;g.globalCompositeOperation='lighter';glow(x,GY-24,130,col,.8*a2);
  {const gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'rgba(230,176,255,0)');gr.addColorStop(.4,'#e6b0ff');gr.addColorStop(1,'#fff');g.globalAlpha=a2*.85;g.fillStyle=gr;g.fillRect(x-34*a2-6,0,(34*a2+6)*2,GY);g.globalAlpha=a2;g.fillStyle='#fff';g.fillRect(x-5*a2,0,10*a2,GY)}
  jkRing(x,GY+2,30+q*210,(30+q*210)*.25,'#ffffff',4,a2);jkRing(x,GY+2,20+q*150,(20+q*150)*.22,'#c8a0ff',3,a2*.9);jkRays(x,GY-8,10,60+q*130,18,'#e6d4ff',a2*.9,0,2)}}
function enDraw(){for(const e of G.en){g.save();const col=e.o.c.col;if(e.jkd){jkEnt(e);g.restore();continue}if(e.gs){tkGiant(e);g.restore();continue}
 if(e.k==='a'){const p=Math.min(1,e.t/e.w),act=e.t>=e.w&&e.t<e.w+e.a;
  if(e.t<e.w){g.save();g.translate(e.x,GY+2);g.scale(1,.25);g.strokeStyle=(e.blue?'#3aa0ff':'#ff3050');g.lineWidth=3;g.globalAlpha=.45+.4*Math.sin(e.t/3);g.beginPath();g.arc(0,0,e.r,0,7);g.stroke();g.globalAlpha=.18;g.fillStyle=(e.blue?'#3aa0ff':'#ff3050');g.beginPath();g.arc(0,0,e.r*p,0,7);g.fill();g.restore();
   if(e.pillar||e.sw){g.globalAlpha=.12+.25*p;g.fillStyle=(e.blue?'#3aa0ff':'#ff3050');g.fillRect(e.x-e.r,0,e.r*2,GY)}if(e.bomb)clk(e.x,GY-30,18,(e.blue?'#3aa0ff':'#ff3050'),e.t*3,.9);if(e.zone)clk(e.x,GY-40,e.r*p,(e.blue?'#3aa0ff':'#ff3050'),e.t*2,.6)}
  else if(act){g.globalCompositeOperation='lighter';if(e.zone){clk(e.x,GY-40,e.r,col,G.t,.8);if(e.blue){clk(e.x,GY-40,e.r*1.4,'#9cd8ff',-G.t*1.5,.7);clk(e.x,GY-40,e.r*.7,'#ffffff',G.t*2,.6)}else{fxI('ckB',e.x,GY-40,e.r*2.7,G.t*.015,.9);fxI('ckB',e.x,GY-40,e.r*1.7,-G.t*.03,.7);fxI('kb',e.x,GY-50,e.r*1.5,0,.55)}glow(e.x,GY-30,e.r,col,.25)}else if(e.sw){const q=(e.t-e.w)/e.a;glow(e.x,GY-30,46,col,.35*(1-q*.5));for(let i=0;i<7;i++){const ph=(((e.t-e.w)+i*7)%20)/20,sx=e.x+((i*37)%5-2)*e.r*.32,sy=-30+(GY+30)*ph*ph;dalSword(sx,sy,col,1-q*.3)}g.save();g.translate(e.x,GY+2);g.scale(1,.28);g.strokeStyle='#e6d4ff';g.globalAlpha=.6*(1-q);g.lineWidth=4;g.beginPath();g.arc(0,0,e.r*(.5+.5*((e.t-e.w)%11)/11),0,7);g.stroke();g.restore()}else if(e.pillar){const q=(e.t-e.w)/e.a,w=e.r*(1-q*.4),gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'rgba(230,176,255,0)');gr.addColorStop(.3,'#e6b0ff');gr.addColorStop(1,'#fff');g.fillStyle=gr;g.fillRect(e.x-w,0,w*2,GY);g.fillStyle='#fff';g.fillRect(e.x-w*.14,0,w*.28,GY);fxI('pil',e.x,GY/2,w*3.6,0,1-q*.4,GY);fxI('pil',e.x,GY/2,w*2.2,0,.8-q*.5,GY)}else{const q=(e.t-e.w)/e.a;glow(e.x,GY-30,70,'#ff5070',.7*(1-q));g.strokeStyle='#ff9ab0';g.lineWidth=3;g.globalAlpha=1-q;g.beginPath();g.arc(e.x,GY-30,20+q*60,0,7);g.stroke();fxI('ckA',e.x,GY-30,90+q*150,q*2,1-q);fxI('kb',e.x,GY-52,150+q*60,0,1-q)}}}
 else if(e.k==='c'){const al=Math.min(1,e.t/12)*Math.min(1,(e.life-e.t)/12);g.globalAlpha=(e.sc?1:.6)*al;drawS(e.sc?{id:e.sc}:e.o.c,e.x,GY,e.fc,['idle',(e.t/14|0)%4],0);g.globalAlpha=1;if(e.pre>0)glow(e.x+e.fc*18,GY-33,10+e.pre,e.sc?'#9cd8ff':'#ff3050',.7);if(!e.sc)clk(e.x,GY-86,9,col,e.t*3,al)}
 else if(e.k==='r'){g.globalCompositeOperation='lighter';g.save();g.translate(e.x,GY+2);g.scale(1,.22);g.strokeStyle='#e6b0ff';g.globalAlpha=Math.max(0,1-e.t/34);g.lineWidth=5;g.beginPath();g.arc(0,0,e.r,0,7);g.stroke();g.restore();g.save();g.translate(e.x,GY+2);g.scale(1,.3);fxI('mag',0,0,e.r*2.4,e.t*.05,Math.max(0,1-e.t/34));g.restore()}
 else if(e.k==='b'){tkBeam(e)}
 g.restore()}}
const DALFXI={};for(const[k,v]of Object.entries({cres:'assets/fx/dal_cres.png',beam:'assets/fx/dal_beam.png',mag:'assets/fx/dal_mag.png',pil:'assets/fx/dal_pil.png',ckA:'assets/fx/dal_ckA.png',ckB:'assets/fx/dal_ckB.png'})){const i=new Image();i.src=v;DALFXI[k]=i}
{const i=new Image();i.src='assets/fx/dal_kb.png';DALFXI.kb=i}
{const i=new Image();i.src='assets/fx/dal_wing.png';DALFXI.wing=i}
function fxI(n,x,y,w,rot,al,h,fl){const I=DALFXI[n];if(!I||!I.complete||!I.naturalWidth)return;h=h||w*I.naturalHeight/I.naturalWidth;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,Math.min(1,al));g.translate(x,y);g.rotate(rot||0);g.scale(fl||1,1);g.drawImage(I,-w/2,-h/2,w,h);g.restore()}
function dalSword(x,y,col,al){g.save();g.globalAlpha=al;const tg=g.createLinearGradient(0,y-150,0,y);tg.addColorStop(0,'rgba(180,140,255,0)');tg.addColorStop(1,'rgba(200,170,255,.55)');g.fillStyle=tg;g.fillRect(x-3,y-150,6,150);g.translate(x,y);g.fillStyle='#fff';g.beginPath();g.moveTo(-5,-52);g.lineTo(5,-52);g.lineTo(3.5,-10);g.lineTo(0,2);g.lineTo(-3.5,-10);g.closePath();g.fill();g.fillStyle=col;g.fillRect(-9,-56,18,4);g.fillRect(-2,-72,4,18);g.restore()}
function fxN(f){const m=f.mv;if(!m)return;const id=f.c.id,n=f.mf,k=f.mn,o=opp(f);
 if(id==='doraemon'&&k==='s2'&&m.ev==='rain'){for(let i=0;i<6;i++){const tk=m.su+i*m.rn,p=(n-(tk-10))/10;if(p<0||p>1.8)continue;const sx=o.x+((i*37)%5-2)*14,gy=Math.min(GY-6,o.y-34);g.save();if(p<=1){const y=-30+(gy+30)*p*p;g.translate(sx,y);g.fillStyle='#b9651f';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.fillStyle='#e9a548';g.beginPath();g.arc(0,-2,8,0,7);g.fill();g.fillStyle='#6b2d0e';g.fillRect(-6,-1,12,3)}else{const q=(p-1)/.8;g.globalAlpha=1-q;g.translate(sx,gy);g.scale(1,.4);g.strokeStyle='#ffd24c';g.lineWidth=3;g.beginPath();g.arc(0,0,6+q*22,0,7);g.stroke()}g.restore()}}
 if(id==='kurumi'&&k==='ult'&&m.ev==='kult'&&f._kx!=null&&n>=m.su&&n<m.su+50){const q=Math.min(1,(n-m.su)/46);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.2+.45*q;g.fillStyle='#ff3050';g.fillRect(f._kx-2-q*4,0,4+q*8,GY);g.globalAlpha=.5*q;g.beginPath();g.arc(f._kx,GY-4,10+q*34,0,7);g.strokeStyle='#ff5070';g.lineWidth=2;g.stroke();g.restore()}}
function fx3(f){const id=f.c.id;if(id!=='tohka'&&id!=='tohka_x')return;const m=f.mv,n=f.mf,k=f.mn;if(!m)return;
 if(k==='s3'&&id==='tohka_x'&&m.ev==='wing'&&f._ax!=null){const S=m.su+m.ac+(m.gw||44)+2,ly=Math.min(GY-6,f._ay+26),OFF=[[-230,-270],[0,-310],[230,-270]];
  for(let r=0;r<3;r++)for(let j=0;j<6;j++){const st=S+j*4+r*2,p=(n-st)/14;if(p<0||p>1.9)continue;const lx=f._ax+(j-2.5)*16;g.save();g.globalCompositeOperation='lighter';
   if(p<=1){const x=lx+OFF[r][0]*(1-p),y=ly+OFF[r][1]*(1-p),a=Math.atan2(-OFF[r][1],-OFF[r][0]);g.translate(x,y);g.rotate(a);g.globalAlpha=.9;g.strokeStyle='#ffe27a';g.lineWidth=2;g.beginPath();g.moveTo(-34,0);g.lineTo(0,0);g.stroke();g.fillStyle='#fff';g.beginPath();g.moveTo(8,0);g.lineTo(-3,-3);g.lineTo(-3,3);g.closePath();g.fill();g.globalAlpha=.4;g.strokeStyle='#e6b0ff';g.lineWidth=5;g.beginPath();g.moveTo(-34,0);g.lineTo(0,0);g.stroke()}
   else{const q=(p-1)/.9;g.translate(lx,ly);g.scale(1,.35);g.globalAlpha=1-q;g.strokeStyle='#ffe27a';g.lineWidth=2;g.beginPath();g.arc(0,0,4+q*16,0,7);g.stroke()}
   g.restore()}}
 if(k==='s1'&&n>=m.su-2&&n<m.su+m.ac+16){const u=(n-m.su)/(m.ac+16),q=Math.max(0,1-Math.max(0,u)*u*1.2);for(let i=0;i<3;i++)fxI('cres',f.x+f.face*(52+u*70-i*26),f.y-36,230-i*34,0,q*(1-i*.3),150-i*22,-f.face);glow(f.x+f.face*60,f.y-36,70,f.c.col,.35*q)}
 if(k==='s2'&&id==='tohka'&&n>=m.su&&n<m.su+m.ac+8){const q=Math.max(0,1-(n-m.su)/(m.ac+8)),L=WW*1.1,hh=70*q+10;g.save();g.globalCompositeOperation='lighter';fxI('beam',f.x+f.face*L/2,f.y-30,L,0,q,hh*1.6,f.face);fxI('beam',f.x+f.face*L/2,f.y-30,L*.9,0,q,hh*.8,f.face);glow(f.x+f.face*30,f.y-30,60*q+20,'#ffffff',.6*q);for(let i=0;i<8;i++){const px=f.x+f.face*(40+((i*97+n*23)%520)),py=f.y-30+Math.sin(i*5+n*.5)*22*q;g.globalAlpha=q*.8;g.fillStyle='#e6d4ff';g.fillRect(px,py,5,2)}g.restore()}
 if(k==='s3'&&id==='tohka'&&n>=m.su-4&&n<m.su+m.ac+30){const o=opp(f),N=9,gap=Math.max(2,Math.floor(m.ac/N));for(let j=0;j<N;j++){const st=m.su+j*gap,p=(n-st)/10;if(p<0||p>2.6)continue;const sx=o.x+(((j*53)%9)-4)*15,gy=GY-3;g.save();g.globalCompositeOperation='lighter';if(p<=1){const y=-30+(gy+30)*p*p;const tg=g.createLinearGradient(0,y-190,0,y);tg.addColorStop(0,'rgba(180,140,255,0)');tg.addColorStop(1,'rgba(200,170,255,.6)');g.fillStyle=tg;g.fillRect(sx-4,y-190,8,190);glow(sx,y,26,'#b58cff',.7);g.translate(sx,y);g.fillStyle='#fff';g.beginPath();g.moveTo(-6,-58);g.lineTo(6,-58);g.lineTo(4,-12);g.lineTo(0,2);g.lineTo(-4,-12);g.closePath();g.fill();g.fillStyle=f.c.col;g.fillRect(-10,-62,20,5);g.fillRect(-2,-80,4,20)}else{const q=(p-1)/.9;if(p<1.9+.9){g.save();g.globalAlpha=Math.max(0,1-(p-1)/1.6);g.translate(sx,gy);g.fillStyle='#fff';g.beginPath();g.moveTo(-5,-60);g.lineTo(5,-60);g.lineTo(3,-8);g.lineTo(0,2);g.lineTo(-3,-8);g.closePath();g.fill();g.fillStyle=f.c.col;g.fillRect(-10,-64,20,5);g.fillRect(-2,-82,4,20);g.restore()}g.translate(sx,gy);g.scale(1,.28);g.strokeStyle='#e6d4ff';g.globalAlpha=1-q;g.lineWidth=4;g.beginPath();g.arc(0,0,10+q*40,0,7);g.stroke();g.globalAlpha=(1-q)*.6;g.fillStyle=f.c.col;g.beginPath();g.arc(0,0,8+q*22,0,7);g.fill()}g.restore()}}
}
function wings(f,al,col){const fl=1+.05*Math.sin(G.t*.22);glow(f.x,f.y-48,60,col,.35*al);fxI('wing',f.x,f.y-54,230,0,al,154*fl);fxI('wing',f.x,f.y-54,200,0,al*.55,134*fl)}
function fx2(f){fx3(f);const id=f.c.id;if(id!=='tohka'&&id!=='tohka_x'&&id!=='kurumi')return 0;const m=f.mv,n=f.mf,k=f.mn,col=f.c.col,t=G.t,o=opp(f);
 if(id==='tohka'&&k==='s2'){const y=f.y-30,L=WW*f.face;g.save();g.globalCompositeOperation='lighter';
  if(n<m.su){g.globalAlpha=.3+.4*(n/m.su);g.strokeStyle='#fff';g.setLineDash([6,4]);g.beginPath();g.moveTo(f.x,y);g.lineTo(f.x+L,y);g.stroke()}
  else if(n<m.su+m.ac+6){const q=Math.max(0,1-(n-m.su)/(m.ac+6)),gr=g.createLinearGradient(f.x,0,f.x+L,0);gr.addColorStop(0,'#fff');gr.addColorStop(1,col);g.globalAlpha=q;g.fillStyle=gr;g.fillRect(Math.min(f.x,f.x+L),y-3*q-1,WW,6*q+2)}g.restore();return 0}
 if(k==='tf'){const u=Math.min(1,n/m.su);fxI('pil',f.x,f.y-90,150,0,.8*(1-u*.4),f.y+30);g.save();g.translate(f.x,GY);g.scale(1,.3);fxI('mag',0,0,200,n*.05,u);g.restore();wings(f,u,col);glow(f.x,f.y-40,50+n,col,.4);return 1}
 if(id==='tohka_x'&&k==='s3'){wings(f,1,col);return 0}
 if(id==='tohka'&&k==='ult'){tkSand(f);return 1}
 if(k==='ult'&&id==='tohka_x'){wings(f,1,col);const ph=Math.min(3,(n/21)|0);glow(f.x,f.y-50,50+ph*18,['#9cc8ff','#ffd8a0','#ff9ae0','#ffffff'][ph],.5);g.save();g.translate(f.x,GY);g.scale(1,.3);fxI('mag',0,0,120+ph*50,n*.04,.9);g.restore();return 1}
 if(id==='kurumi'&&m.ev){clk(f.x+f.face*26,f.y-40,16,col,t*2,.8);glow(f.x+f.face*26,f.y-40,24,col,.4);return 1}
 return 0}
function projX(tt,col){const t=G.t;if(tt==='ri_blade'){g.globalCompositeOperation='lighter';glow(0,0,30,'#4aa8ff',.7);g.fillStyle='#bfe8ff';g.beginPath();g.moveTo(-10,-14);g.quadraticCurveTo(20,-6,22,0);g.quadraticCurveTo(20,6,-10,14);g.quadraticCurveTo(4,0,-10,-14);g.fill();g.fillStyle='#fff';g.fillRect(-4,-1,18,2)}else if(tt==='ri_bolt'||tt==='ve_bolt'){const gd=tt==='ve_bolt',cc=gd?'#ffd040':'#9a4cff';g.globalCompositeOperation='lighter';glow(0,0,26,cc,.7);g.strokeStyle=gd?'#fff6c0':'#e8d0ff';g.lineWidth=2.5;g.beginPath();for(let i=0;i<=6;i++){const px=-i*8+16,py=((i%2)?-1:1)*5*Math.sin(t*.6+i);i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();g.strokeStyle=cc;g.lineWidth=5;g.globalAlpha=.4;g.stroke()}else if(tt==='mi_orb'){g.globalCompositeOperation='lighter';glow(0,0,36,'#ff4fb0',.8);g.fillStyle='#ffd0ec';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.globalAlpha=.7;g.beginPath();g.arc(0,0,16+Math.sin(t*.5)*2,0,7);g.stroke()}else if(tt==='tbul'){g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-64,0,8,0);gr.addColorStop(0,col+'00');gr.addColorStop(.65,col+'aa');gr.addColorStop(1,'#ffd0d8');g.fillStyle=gr;g.beginPath();g.moveTo(-64,0);g.lineTo(-4,-5);g.quadraticCurveTo(14,0,-4,5);g.closePath();g.fill();glow(2,0,22,col,.9);g.fillStyle='#fff';g.fillRect(-6,-1.5,14,3);clk(0,0,11,col,t*3,1)}else{g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(-34,0,34,0);gr.addColorStop(0,col+'00');gr.addColorStop(.7,col);gr.addColorStop(1,'#fff');g.fillStyle=gr;g.beginPath();g.moveTo(-34,0);g.quadraticCurveTo(0,-20,34,0);g.quadraticCurveTo(0,20,-34,0);g.fill();fxI('beam',-6,0,170,0,1,66)}}
function hudX(){for(let i=0;i<2;i++){const f=G.f[i];if(!f.c.tf)continue;const x=i?W-202:40,bw=97,bx0=i?x+162-bw:x,y=H-46,xf=f.c.tf===2,rdy=f.tg>=100;
 g.fillStyle='#000a';g.fillRect(bx0,y,bw,5);g.fillStyle=xf?'#ffd84c':rdy?'#7dffb0':'#c06cff';g.fillRect(bx0+1,y+1,(bw-2)*(xf?f.tfT/900:f.tg/100),3);
 g.font='bold 7px monospace';g.textAlign=i?'right':'left';g.fillStyle='#fff';g.fillText(xf?'TỐI THƯỢNG':rdy?'BIẾN HÌNH SẴN SÀNG':'BIẾN HÌNH',i?bx0+bw:bx0,y-2)}}

const {EVD,FXD,HEX,plan,descOf,PV,FX,pvStartLoop}=(()=>{
const EVD={rain:'Mưa vật thể rơi xuống đầu đối thủ',bomb:'Đặt bom hẹn giờ rồi phát nổ',clone:'Triệu hồi phân thân bao vây đối thủ',kult:'Mở vùng Nightmare Zone — huyết nguyệt và thời gian bị bóp méo',dult:'Máy thời gian: bão thời gian + tua ngược vị trí',judge:'Phán quyết nhiều tia sáng từ trời giáng xuống',wing:'Mọc cánh, mưa tên từ 3 hướng',xf:'Biến hình sang dạng Tối Thượng, hồi đầy máu',kblink:'Dịch chuyển ra sau lưng đối thủ rồi bắn',ndora:'Triệu hồi Doraemon ra hỗ trợ',jk_inf:'Vô Hạn: lớp chắn khiến đòn đánh bị chậm dần rồi dừng',jk_void:'Lãnh địa Vô Lượng Không Xứ: nhồi ngập thông tin, đối thủ bị khóa',jk_nue:'Triệu hồi Nue: chim sấm lao xuống kèm tia sét',jk_toad:'Triệu hồi Cóc Thần: lưỡi quấn kéo đối thủ lại',jk_garden:'Chimera Shadow Garden: bóng đen tràn ra cùng thức thần',door:'Mở Cửa Thần Kỳ để dịch chuyển',calm:'Bình tĩnh: vào trạng thái POWER (~8 giây), hồi 25 năng lượng'};
const FXD={slow:'Làm chậm đối thủ',mark:'Đánh dấu mục tiêu',ctl:'Đảo hướng khi đã bị đánh dấu',lock:'Khóa kỹ năng'};

const cl2=(v,a,b)=>Math.max(a,Math.min(b,v)),lp2=(a,b,t)=>a+(b-a)*t;
const N=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const GYp=232,PW=480,PH=270;
const HEX=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff';

/* ---------- vẽ sprite lên canvas riêng (giống drawS/drawK của game) ---------- */
function spr(c,id,st,i,x,y,fc,sc,al){const A=SP[id];if(!A)return false;
 c.save();c.globalAlpha=al==null?1:al;c.translate(Math.round(x),Math.round(y));c.scale(fc*sc,sc);
 if(!A.a){if(A.p&&A.p.complete&&A.p.naturalWidth)c.drawImage(A.p,-26,-84,52,65);c.restore();return true}
 if(A.k){const L=(A.spa&&A.spa[st])||A.spa.idle,k=L[i%L.length];c.imageSmoothingEnabled=false;c.drawImage(A.a,(k%8)*128,(k>>3)*128,128,128,-44,-82,88,88)}
 else{const L=(A.spa&&A.spa[st])||SPA[st]||SPA.idle,k=L[i%L.length];c.imageSmoothingEnabled=true;c.drawImage(A.a,(k%8)*CWs*ATS,((k/8)|0)*CHs*ATS,CWs*ATS,CHs*ATS,-AXs,-AYs,CWs,CHs)}
 c.restore();return true}
function pose(m,k,n,id){const A=SP[id],tot=m.su+m.ac+m.rc;
 if(n<tot){if(A&&A.spa&&A.spa[k]){const L=A.spa[k];return[k,Math.min(L.length-1,Math.floor(n/tot*L.length))]}
  if(k==='s1'||k==='ult'||k==='tf')return['skill',0];
  if(k==='s2'&&m.mvx>=5)return['run',n<m.su?0:2];
  return[(k==='a1')?'atk1':'atk2',n<m.su?0:n<m.su+m.ac+(m.rc>>1)?1:0]}
 return['idle',[0,1,2,1][(n/14|0)%4]]}

/* ---------- nét vẽ cơ bản ---------- */
function glow(c,x,y,r,col,a){if(r<=0)return;const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,HEX(col));gr.addColorStop(1,HEX(col)+'00');c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function burst(c,x,y,q,col,n,R){if(q<0||q>1)return;c.save();c.globalAlpha=1-q;c.fillStyle=col;for(let i=0;i<n;i++){const a=N(i,1)*6.283,r=q*(R*.4+N(i,2)*R),s=3+N(i,3)*3*(1-q);c.fillRect(x+Math.cos(a)*r-s/2,y+Math.sin(a)*r-s/2,s,s)}
 c.globalCompositeOperation='lighter';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,R*q*.9,0,7);c.stroke();c.restore();glow(c,x,y,R*(1-q*.5),col,.5*(1-q))}
function ring(c,x,y,r,col,a,w,sy){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,a);c.strokeStyle=col;c.lineWidth=w||2;c.beginPath();c.ellipse(x,y,r,r*(sy||1),0,0,7);c.stroke();c.restore()}
function slash(c,x,y,w,h,ang,al,col){if(al<=0)return;c.save();c.translate(x,y);c.rotate(ang);c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,al);c.fillStyle=col;c.beginPath();c.ellipse(0,0,w/2,h/2,0,Math.PI*1.04,Math.PI*1.96);c.ellipse(0,h*.14,w/2*.92,h*.3,0,Math.PI*1.96,Math.PI*1.04,true);c.closePath();c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.ellipse(0,0,w/2,h/2,0,Math.PI*1.1,Math.PI*1.9);c.stroke();c.restore()}
function clock(c,x,y,r,col,t,al){c.save();c.translate(x,y);c.globalCompositeOperation='lighter';c.strokeStyle=col;c.globalAlpha=al*.3;c.lineWidth=6;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.globalAlpha=al;c.lineWidth=1.5;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.beginPath();c.arc(0,0,r*.84,0,7);c.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6,q=i%3?.72:.6;c.lineWidth=i%3?1:2.5;c.beginPath();c.moveTo(Math.cos(a)*r*.84,Math.sin(a)*r*.84);c.lineTo(Math.cos(a)*r*q,Math.sin(a)*r*q);c.stroke()}
 c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(t*.14)*r*.62,Math.sin(t*.14)*r*.62);c.moveTo(0,0);c.lineTo(Math.cos(t*.02)*r*.4,Math.sin(t*.02)*r*.4);c.stroke();c.restore()}
function ball(c,x,y,r,col,core){glow(c,x,y,r*2.2,col,.7);c.save();c.fillStyle=core||'#fff';c.beginPath();c.arc(x,y,r*.55,0,7);c.fill();c.restore()}

/* ---------- đạn theo loại (pr.t) ---------- */
function proj(c,t,x,y,w,h,col,n,dir){c.save();switch(t){
 case'laser':glow(c,x,y,22,col,.6);c.globalCompositeOperation='lighter';c.fillStyle='#fff';c.fillRect(x-w/2*dir-(dir<0?w:0),y-2,w,4);c.fillStyle=col;c.globalAlpha=.7;c.fillRect(x-w/2*dir-(dir<0?w:0),y-5,w,10);break;
 case'airc':for(let i=0;i<3;i++){c.globalAlpha=.5-i*.13;c.strokeStyle=i?'#bfe4ff':'#fff';c.lineWidth=3;c.beginPath();c.ellipse(x-dir*i*8,y,h*.35+i*2,h*.55,0,0,7);c.stroke()}glow(c,x,y,h,'#9fd4ff',.3);break;
 case'torch':c.globalCompositeOperation='lighter';{const gr=c.createLinearGradient(x,y,x+dir*w*1.4,y);gr.addColorStop(0,'#fff6a0cc');gr.addColorStop(1,'#fff6a000');c.fillStyle=gr;c.beginPath();c.moveTo(x,y-3);c.lineTo(x+dir*w*1.4,y-h*.7);c.lineTo(x+dir*w*1.4,y+h*.7);c.lineTo(x,y+3);c.fill()}break;
 case'bul':glow(c,x,y,12,'#ffd84c',.6);c.fillStyle='#fff';c.fillRect(x-dir*w/2-(dir<0?0:0),y-2,w*dir<0?-w:w,4);c.fillStyle='#ffd84c';c.fillRect(x-dir*w,y-1,w,2);break;
 case'ks_antler':case'ks_slash':case'ks_heart':case'ks_rice':case'ks_paw':{const d=KSP[t],I=KSFX[d[0]];glow(c,x,y,d[1]*.5,d[2],.6);if(I&&I.naturalWidth){const hh=d[1]*I.naturalHeight/I.naturalWidth;c.translate(x,y);c.scale(dir,1);c.drawImage(I,-d[1]/2,-hh/2,d[1],hh)}break}
 case'ts_cres':case'ts_mbuster':case'ts_vtor':{const nm=t==='ts_cres'?'ri_cres1':t==='ts_mbuster'?'mi_wing':'ve_tornado',I=TSFX[nm];glow(c,x,y,28,col,.6);if(I&&I.naturalWidth){const ww=t==='ts_cres'?44:t==='ts_mbuster'?90:62,hh=ww*I.naturalHeight/I.naturalWidth;c.translate(x,y);c.scale(t==='ts_cres'?-dir:dir,1);c.drawImage(I,-ww/2,-hh/2,ww,hh)}break}
 case'ri_blade':glow(c,x,y,30,col,.6);c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(dir,1);c.fillStyle='#bfe8ff';c.beginPath();c.moveTo(-10,-h*.8);c.quadraticCurveTo(w*.6,-h*.3,w*.6,0);c.quadraticCurveTo(w*.6,h*.3,-10,h*.8);c.quadraticCurveTo(w*.15,0,-10,-h*.8);c.fill();c.fillStyle='#fff';c.fillRect(-2,-1,w*.5,2);break;
 case'ri_bolt':case've_bolt':{const gd=t==='ve_bolt',cc=gd?'#ffd040':'#9a4cff',cw=gd?'#fff6c0':'#e8d0ff';glow(c,x,y,24,cc,.6);c.globalCompositeOperation='lighter';c.strokeStyle=cw;c.lineWidth=2.5;c.beginPath();for(let i=0;i<=6;i++){const px=x-dir*(i*w/6)+dir*w*.4,py=y+((i%2)?-1:1)*(h*.3)*Math.sin(n*.6+i);i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.strokeStyle=cc;c.lineWidth=5;c.globalAlpha=.4;c.stroke();break}
 case'mi_orb':glow(c,x,y,h*1.6,col,.7);c.globalCompositeOperation='lighter';c.fillStyle='#ffd0ec';c.beginPath();c.arc(x,y,h*.38,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.globalAlpha=.7;c.beginPath();c.arc(x,y,h*.6+Math.sin(n*.5)*2,0,7);c.stroke();break;
 case'tbul':glow(c,x,y,14,'#ff3a5c',.7);c.strokeStyle='#ff9ab0';c.lineWidth=2;c.beginPath();c.arc(x,y,6,0,7);c.stroke();c.fillStyle='#fff';c.fillRect(x-1,y-5,2,5);break;
 case'cam':glow(c,x,y,16,'#ffffff',.5);c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(x-w/2,y-h/2,w,h);c.globalAlpha=.4+.3*Math.sin(n);c.fillStyle='#fff';c.fillRect(x-w/2+2,y-h/2+2,w-4,h-4);break;
 case'lblade':glow(c,x,y,34,'#b58cff',.6);c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(dir,1);c.fillStyle='#e6d6ff';c.beginPath();c.moveTo(-w*.35,-h*.8);c.quadraticCurveTo(w*.6,-h*.2,w*.5,0);c.quadraticCurveTo(w*.6,h*.2,-w*.35,h*.8);c.quadraticCurveTo(w*.1,0,-w*.35,-h*.8);c.fill();break;
 case'jk_ao':ball(c,x,y,10,'#3a9bff','#eaf6ff');ring(c,x,y,14,'#9fd0ff',.7,2,.5+.4*Math.sin(n*.5));ring(c,x,y,19,'#4aa8ff',.4,1,1);break;
 case'jk_fist':glow(c,x,y,26,'#ff7a3a',.6);c.fillStyle='#ffb070';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+dir*2,y,5,0,7);c.fill();for(let i=1;i<5;i++){c.globalAlpha=.5-i*.1;c.fillStyle='#ff7a3a';c.beginPath();c.arc(x-dir*i*9,y,8-i,0,7);c.fill()}break;
 case'jk_dogs':for(let j=0;j<2;j++){const yy=y+(j?8:-6),xx=x-dir*j*14,wc=j?'#f4f4f4':'#15122a';c.fillStyle=wc;c.strokeStyle=j?'#8a8aa0':'#6a5cff';c.lineWidth=1.5;c.beginPath();c.ellipse(xx,yy,13,6,0,0,7);c.fill();c.stroke();c.beginPath();c.arc(xx+dir*12,yy-3,5,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(xx+dir*10,yy-7);c.lineTo(xx+dir*12,yy-12);c.lineTo(xx+dir*14,yy-7);c.fill();const lg=Math.sin(n*.8+j*3)*4;c.beginPath();c.moveTo(xx-6,yy+5);c.lineTo(xx-6+lg,yy+12);c.moveTo(xx+6,yy+5);c.lineTo(xx+6-lg,yy+12);c.stroke()}break;
 default:ball(c,x,y,8,col)}c.restore()}

/* ---------- thân mục tiêu (hình nộm) ---------- */
function dummy(c,x,hitAge,hs,al,tint){const sh=(hitAge>=0&&hitAge<8)?Math.sin(hitAge*1.8)*5*(1-hitAge/8):0;c.save();c.globalAlpha=al==null?1:al;c.translate(x+sh,GYp);
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,1,22,5,0,0,7);c.fill();
 const fl=(hitAge>=0&&hitAge<4);const body=fl?'#fff':(tint||'#8d7a63'),dark=fl?'#fff':'#5e4e3d';
 c.fillStyle=dark;c.fillRect(-3,-30,6,30);c.fillStyle=body;c.fillRect(-14,-70,28,42);c.fillStyle=dark;c.fillRect(-14,-52,28,4);c.fillStyle=body;c.beginPath();c.arc(0,-82,12,0,7);c.fill();
 c.fillStyle=fl?'#fff':'#2b2118';c.fillRect(-6,-85,4,4);c.fillRect(3,-85,4,4);c.fillRect(-5,-77,10,2);c.restore()}

/* ---------- lập kế hoạch cho 1 chiêu ---------- */
function kindOf(m,k){if(m.ev==='jk')return'jk_'+m.jk;if(m.ev)return m.ev;if(m.door)return'door';if(m.calm)return'calm';if(m.pr)return'proj';return'melee'}
const PXS=108,DX=352;
function plan(form,k,v){const mm=form.mv;let seq;
 if(k==='a1'){seq=['a1','a2','a3'].filter(q=>mm[q]).map(q=>({m:mm[q],k:q}))}else{let m=mm[k];if(m&&m.rnd)m=m.rnd[v%m.rnd.length];seq=[{m,k}]}
 let S=0;seq.forEach(s=>{s.S=S;s.tot=s.m.su+s.m.ac+s.m.rc;s.kind=kindOf(s.m,s.k);S+=s.tot;
  s.hits=hitsOf(s)});
 const last=seq[seq.length-1];let T=S+46;if(['xf','judge','kult','dult','wing','jk_void','jk_garden','ndora'].includes(last.kind))T=Math.max(T,last.m.su+last.m.ac+90);
 return{seq,T:cl2(T,100,320),form,id:form.id}}
function hitsOf(s){const m=s.m,H=[];const add=(t,d,big)=>H.push({t:Math.round(t),d:d||0,big:!!big});
 switch(s.kind){
 case'melee':if(m.rehit){for(let t=m.su;t<m.su+m.ac;t+=m.rehit)add(t,m.d)}else add(m.su,m.d,m.d>=50);if(m.fin)add(m.su+m.ac,m.fin.d,1);break;
 case'proj':case'kblink':{const pn=m.pn||1,vx=Math.abs(m.pr.vx||10),dist=s.kind==='kblink'?110:(DX-PXS-28);for(let j=0;j<pn;j++)add(m.su+j*(m.pg||0)+(s.kind==='kblink'?4:0)+Math.ceil(dist/vx),m.d)}break;
 case'rain':for(let i=0,t=m.su;t<m.su+m.ac;i++,t+=m.rn)add(t+26,m.rm&&m.rm.d);break;
 case'bomb':add(m.su+58,0,1);break;case'clone':for(let i=0;i<5;i++)add(m.su+24+i*12,0);break;
 case'kult':for(let i=0;i<4;i++)add(m.su+30+i*14,0,i==3);break;
 case'dult':add(m.su+34,0,1);break;
 case'judge':for(let i=0;i<3;i++)add(m.su+22+i*21,0,i==2);break;
 case'wing':{const S=m.su+m.ac+(m.gw||44);for(let j=0;j<6;j++)add(S+14+j*5,12);add(m.su+10,m.d,1)}break;
 case'ndora':for(let t=m.su;t<m.su+m.ac;t+=m.rehit||4)add(t,m.d);if(m.fin)add(m.su+m.ac,m.fin.d,1);break;
 case'jk_void':add(m.su+30,0,1);break;case'jk_nue':add(m.su+30,0,1);break;case'jk_toad':add(m.su+32,0,1);break;case'jk_garden':for(let i=0;i<3;i++)add(m.su+30+i*14,0,i==2);break;
 }return H}

/* ---------- từng loại hiệu ứng: trả về {px,py,fc,id,al,dx} nếu muốn đổi vị trí người dùng chiêu ---------- */
function fxMelee(c,s,n,X){const m=s.m,bx=m.bx||[8,-40,24,14],col=X.col;const dash=m.mvx?Math.min(1,Math.max(0,(n-m.su)/Math.max(m.ac,1))):0;const adv=m.mvx?cl2(m.mvx*(m.ac+4)*dash,0,DX-X.px0-60):0;X.px=X.px0+adv;
 const cx=X.px+bx[0]+bx[2]/2,cy=GYp+bx[1]+bx[3]/2;
 if(m.mvx&&n>m.su&&n<m.su+m.ac+6){for(let i=1;i<5;i++){spr(X.c,X.id,'run',2,X.px-i*14*Math.sign(m.mvx),GYp,1,1,.14*(5-i)/4)}}
 s.hits.forEach((h,i)=>{const age=n-h.t;if(age<0||age>8)return;const q=age/8;
  if(h.big){slash(X.c,cx+10,cy,Math.max(90,bx[2]*1.6),Math.max(70,bx[3]*1.8),-.5+i*.2,1-q,col);burst(X.c,DX,GYp-48,q,col,16,50);ring(X.c,DX,GYp-4,20+q*60,'#fff',1-q,3,.25)}
  else{slash(X.c,cx+6,cy+(N(i,5)-.5)*(m.rehit?bx[3]:6),Math.max(46,bx[2]*.9),Math.max(30,bx[3]*.9),(N(i,6)-.5)*(m.rehit?1.6:.5),1-q,col);if(m.rehit)burst(X.c,DX+(N(i,7)-.5)*20,GYp-48+(N(i,8)-.5)*30,q,col,5,16)}})}
function fxProj(c,m,n,X,dir,ox,oy0){const p=m.pr,pn=m.pn||1,vx=Math.abs(p.vx||10),oy=GYp+p.y;
 for(let j=0;j<pn;j++){const t0=m.su+j*(m.pg||0),a=n-t0;if(a<0)continue;
  if(a<m.su+6&&m.su-a>0){}
  const x=ox+dir*(28+vx*a),lim=dir>0?DX-12:DX+12;if(a>p.life||(dir>0?x>lim:x<lim))continue;
  const yy=oy+((pn>1&&!m.stream)?(j-(pn-1)/2)*12:0);if(p.t==='jk_ao'||p.t==='jk_dogs'||p.t==='lblade')proj(c,p.t,x,yy,p.w,p.h,X.col,a,dir);else proj(c,p.t,x,yy,p.w,p.h,X.col,a,dir)}
 if(n<m.su)glow(c,ox+dir*28,oy,8+n/m.su*12,X.col,.5)}
function fxHitsGeneric(X,s,n){s.hits.forEach((h,i)=>{const age=n-h.t;if(age<0||age>10)return;const q=age/10;burst(X.c,DX,GYp-48,q,X.col,h.big?18:8,h.big?56:26)})}

const FX={
melee(s,n,X){fxMelee(null,s,n,X)},
proj(s,n,X){const m=s.m;fxProj(X.c,m,n,X,1,X.px,0);fxHitsGeneric(X,s,n)},
kblink(s,n,X){const m=s.m;const away=n>=3;X.px=away?DX+110:X.px0;X.fc=away?-1:1;
 if(n>=2&&n<26){clock(X.c,X.px0,GYp-34,26,'#ff3050',n,Math.max(0,1-(n-2)/24));clock(X.c,DX+110,GYp-34,26,'#ff3050',n,Math.max(0,1-(n-2)/24))}
 if(n>=3){const m2={...m,su:m.su};fxProj(X.c,m2,n,X,-1,DX+110,0)}else glow(X.c,X.px0,GYp-34,18,'#ff3050',.5);fxHitsGeneric(X,s,n)},
rain(s,n,X){const m=s.m,c=X.c,col=X.col,dora=X.id==='doraemon';
 if(m.fly){const up=n<m.su?0:n<m.su+m.ac?Math.min(1,(n-m.su)/12):Math.max(0,1-(n-m.su-m.ac)/18);X.py=GYp-up*62;X.px=X.px0+up*26;
  if(up>0){c.save();c.translate(X.px,X.py-90);c.strokeStyle='#ffd84c';c.lineWidth=3;const rot=n*.8;c.beginPath();c.moveTo(-14*Math.cos(rot),-3);c.lineTo(14*Math.cos(rot),-3);c.stroke();c.strokeStyle='#e08a2a';c.lineWidth=2;c.beginPath();c.moveTo(0,-3);c.lineTo(0,10);c.stroke();c.restore()}}
 const cnt=Math.floor(m.ac/m.rn)+1;
 for(let i=0;i<cnt;i++){const ts=m.su+i*m.rn,age=n-ts;if(age<0||age>38)continue;const x=DX+(N(i,3)-.5)*90;
  if(age<=26){const y=lp2(-20,GYp-26,age/26);c.save();c.translate(x,y);
   if(dora){c.fillStyle='#c98a3c';c.beginPath();c.ellipse(0,0,12,9,0,0,7);c.fill();c.fillStyle='#e8b060';c.beginPath();c.ellipse(0,-2,9,5,0,0,7);c.fill();c.strokeStyle='#8a5a22';c.lineWidth=1;c.beginPath();c.ellipse(0,0,12,9,0,0,7);c.stroke()}
   else{glow(c,0,0,16,col,.5);c.fillStyle='#fff';c.rotate(.6+Math.sin(i)*.4);c.beginPath();c.moveTo(0,-11);c.lineTo(4,0);c.lineTo(0,11);c.lineTo(-4,0);c.closePath();c.fill();c.fillStyle=col;c.globalAlpha=.7;c.fillRect(-2,-8,4,16)}c.restore()}
  else burst(c,x,GYp-26,(age-26)/12,col,6,18)}
 fxHitsGeneric(X,{hits:[]},n)},
bomb(s,n,X){const m=s.m,c=X.c,bx0=DX-72,a=n-m.su;if(a<0){glow(c,X.px+26,GYp-34,8+n/m.su*10,'#ffb44c',.5);return}
 const ex=58;if(a<ex){const y=GYp-14-Math.max(0,22-a*2.2);c.save();c.translate(bx0,y);c.fillStyle='#202030';c.beginPath();c.arc(0,0,11,0,7);c.fill();c.strokeStyle='#7a7a9a';c.lineWidth=2;c.stroke();c.fillStyle=((a/Math.max(4,12-a*.18)|0)%2)?'#ff4a4a':'#ffd84c';c.fillRect(-2,-16,4,6);c.strokeStyle='#ffb44c';c.beginPath();c.moveTo(0,-16);c.lineTo(5,-22);c.stroke();c.restore()}
 else{const q=Math.min(1,(a-ex)/16);burst(c,bx0,GYp-20,q,'#ffb44c',22,86);ring(c,bx0,GYp-6,18+q*90,'#fff',1-q,4,.3)}},
clone(s,n,X){const m=s.m,c=X.c,a=n-m.su;if(a<0){glow(c,X.px,GYp-40,10+n*2,'#ff3050',.5);return}
 [-90,92].forEach((o,i)=>{const al=Math.min(.7,a/10)*(a>80?Math.max(0,1-(a-80)/20):1);spr(c,X.id,'skill',0,DX+o,GYp,o<0?1:-1,1,al);glow(c,DX+o,GYp-40,24,'#ff3050',.3*al);
  for(let j=0;j<4;j++){const t0=14+j*14+i*7,b=a-t0;if(b<0||b>14)continue;const dir=o<0?1:-1,x=DX+o+dir*(20+b*10);if(Math.abs(x-DX)>10)proj(c,'tbul',x,GYp-34,22,8,'#ff3a5c',b,dir)}});
 fxHitsGeneric(X,s,n)},
kult(s,n,X){const m=s.m,c=X.c,a=n-m.su,q=cl2(a/46,0,1);if(a<0){glow(c,X.px,GYp-40,10+n*2.5,'#ff3050',.5);return}
 c.save();c.globalAlpha=.35*q;c.fillStyle='#3a0010';c.fillRect(0,0,PW,PH);c.restore();
 const gr=c.createRadialGradient(PW/2,40,4,PW/2,40,60);gr.addColorStop(0,'#ffb0b8');gr.addColorStop(.4,'#ff2a46');gr.addColorStop(1,'#ff2a4600');c.save();c.globalAlpha=q;c.fillStyle=gr;c.fillRect(0,0,PW,130);c.restore();
 clock(c,DX,GYp-70,70*q+10,'#ff5070',n*1.6,q);ring(c,DX,GYp-4,20+q*110,'#ff3050',.7,3,.22);
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.2+.45*q;c.fillStyle='#ff3050';c.fillRect(DX-3-q*4,0,6+q*8,GYp);c.restore();fxHitsGeneric(X,s,n)},
dult(s,n,X){const m=s.m,c=X.c,a=n-m.su,al=n<m.su?n/m.su:Math.max(0,1-(a-30)/28);
 c.save();c.globalAlpha=.25*Math.min(1,al);c.fillStyle='#0a2a5a';c.fillRect(0,0,PW,PH);c.restore();
 c.save();c.translate(X.px,GYp-34);c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.strokeStyle=['#6fd0ff','#fff','#3aa0ff'][k];c.globalAlpha=.7*Math.min(1,al+.2);c.lineWidth=2;c.beginPath();for(let i=0;i<60;i++){const th=i*.28+n*.2*(k%2?-1:1),r=3+i*(1.1+k*.25)*Math.min(1,al+.3);const x=Math.cos(th)*r,y=Math.sin(th)*r*.7;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.restore();
 clock(c,X.px,GYp-34,52*Math.min(1,al+.3),'#7fd8ff',n*2,Math.min(1,al+.2));
 if(a>=10&&a<70){const q=(a-10)/60;clock(c,DX,GYp-48,40+q*40,'#7fd8ff',n*3,1-q*.6);ring(c,DX,GYp-48,30+q*100,'#fff',1-q,2,.5);for(let i=0;i<5;i++){const ang=N(i,9)*6.283+n*.1,r=20+q*60;c.save();c.globalAlpha=1-q;c.fillStyle='#fff';c.fillRect(DX+Math.cos(ang)*r,GYp-48+Math.sin(ang)*r*.7,3,3);c.restore()}}
 if(m.rew&&a>=30&&a<62){c.save();c.globalAlpha=.7*(1-(a-30)/32);c.fillStyle='#fff';c.font='bold 16px sans-serif';c.fillText('◀◀',X.px+20,GYp-120);c.restore()}fxHitsGeneric(X,s,n)},
judge(s,n,X){const m=s.m,c=X.c,a=n-m.su,q=cl2(a/22,0,1);if(a<0){glow(c,X.px,GYp-40,10+n*2.5,X.col,.5);return}
 ring(c,DX,GYp-4,40+q*30,X.col,.9,3,.28);ring(c,DX,GYp-4,26+q*20,'#fff',.7,2,.28);
 for(let i=0;i<3;i++){const t0=22+i*21,b=a-t0;if(b<-8)continue;const w=b<0?3:Math.max(0,22*(1-b/26)),x=DX+(i-1)*34;if(b<26){c.save();c.globalCompositeOperation='lighter';const gr=c.createLinearGradient(0,0,0,GYp);gr.addColorStop(0,'#e6b0ff00');gr.addColorStop(1,'#ffffffee');c.fillStyle=gr;c.fillRect(x-w/2,0,w,GYp);c.fillStyle='#e6b0ff';c.globalAlpha=.4;c.fillRect(x-w,0,w*2,GYp);c.restore();if(b>=0&&b<10)burst(c,x,GYp-12,b/10,'#e6b0ff',10,40)}}
 fxHitsGeneric(X,{hits:[]},n)},
wing(s,n,X){const m=s.m,c=X.c,a=n-m.su,S=m.su+m.ac+(m.gw||44),col=X.col;
 if(a>=0){const o=Math.min(1,a/14);c.save();c.translate(X.px-6,GYp-60);c.globalCompositeOperation='lighter';c.globalAlpha=.8*o;[-1,1].forEach((sg,i)=>{c.fillStyle='#e6d0ff';for(let k=0;k<5;k++){c.beginPath();c.moveTo(0,0);c.lineTo(-sg*(24+k*10)*o+ (i?0:0),-38+k*10-Math.sin(n*.2+k)*3);c.lineTo(-sg*(18+k*8)*o,-24+k*10);c.closePath();c.globalAlpha=.55*o;c.fill()}});c.restore();glow(c,X.px,GYp-60,40,col,.35*o)}
 [[-230,-270],[0,-310],[230,-270]].forEach((of,i)=>{for(let j=0;j<6;j++){const t0=S+j*5+i*2,b=n-t0;if(b<0||b>16)continue;const q=b/16,x=lp2(DX+of[0]*.6,DX,q),y=lp2(GYp-60+of[1]*.5,GYp-30,q);c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x-(DX-x)*-.0-(of[0]*.06),y-(GYp-30-y)*-.0-(of[1]*.06));c.stroke();c.strokeStyle=col;c.lineWidth=7;c.globalAlpha=.35;c.stroke();c.restore();if(q>.9)burst(c,DX,GYp-30,(q-.9)*10,col,4,16)}});
 fxHitsGeneric(X,{hits:[]},n)},
xf(s,n,X){const m=s.m,c=X.c,a=n-m.su,col=X.altCol||X.col;if(n<m.su){glow(c,X.px,GYp-40,14+n*3,X.col,.5+.3*Math.sin(n));ring(c,X.px,GYp-4,10+n*3,X.col,.6,2,.25);return}
 const q=cl2(a/30,0,1);if(a<8){c.save();c.globalAlpha=1-a/8;c.fillStyle='#fff';c.fillRect(0,0,PW,PH);c.restore()}
 if(X.altId&&a>=4){X.id=X.altId}
 c.save();c.globalCompositeOperation='lighter';const gr=c.createLinearGradient(0,GYp-200,0,GYp);gr.addColorStop(0,col+'00');gr.addColorStop(1,col+'aa');c.fillStyle=gr;c.globalAlpha=1-q*.6;c.fillRect(X.px-26,GYp-200,52,200);c.restore();
 ring(c,X.px,GYp-4,20+q*80,col,1-q,3,.25);for(let i=0;i<10;i++){const yy=GYp-(a*3+i*20)%190;c.save();c.globalAlpha=.8*(1-q*.5);c.fillStyle=col;c.fillRect(X.px+(N(i,4)-.5)*50,yy,3,3);c.restore()}
 if(a>=6&&a<70){c.save();c.textAlign='center';c.font='bold 11px sans-serif';c.fillStyle='#7dffb0';c.globalAlpha=Math.min(1,(70-a)/20);c.fillText('HỒI ĐẦY MÁU',X.px,GYp-124-a*.2);c.fillStyle=col;c.fillText('DẠNG TỐI THƯỢNG',X.px,GYp-110-a*.2);c.restore()}},
ndora(s,n,X){const m=s.m,c=X.c,a=n-m.su,col=X.col;
 if(a>=0&&a<m.ac){for(let i=0;i<9;i++){const b=(a-i*4+m.ac*4)%(m.ac||1);const t=(a*2+i*17)%36;const x=X.px+28+t*(300/36);proj(c,'bul',x,GYp-33+(N(i,1)-.5)*14,26,9,col,a,1)}}
 if(a>=-4){const o=cl2((a+4)/10,0,1);if(o>0){ring(c,X.px+90,GYp-20,12+o*26,'#7fd8ff',1-o,2,.5);spr(c,'doraemon',a%18<9?'skill':'idle',(a/6|0)%2,X.px+90,GYp,1,1,Math.min(1,o*1.4));glow(c,X.px+90,GYp-40,26,'#3aa0ff',.3*o);if(a>6&&a%12<5)proj(c,'airc',X.px+120+(a%12)*10,GYp-30,44,36,'#3aa0ff',a,1)}}
 s.hits.forEach((h,i)=>{const age=n-h.t;if(age<0||age>10)return;burst(c,DX,GYp-48+(N(i,3)-.5)*20,age/10,col,h.big?20:5,h.big?60:18)})},
door(s,n,X){const m=s.m,c=X.c,a=n-m.su;const D=(x,al)=>{c.save();c.globalAlpha=al;c.fillStyle='#ff8ab0';c.fillRect(x-14,GYp-52,28,52);c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(x-14,GYp-52,28,52);c.fillStyle='#ffd84c';c.fillRect(x+6,GYp-26,4,4);glow(c,x,GYp-26,34,'#ff8ab0',.4*al);c.restore()};
 if(n<m.su){glow(c,X.px+26,GYp-34,6+n,'#ff8ab0',.5);return}
 const o=cl2(a/8,0,1),go=cl2((a-10)/8,0,1);D(X.px0+36,Math.min(1,o)*(1-cl2((a-40)/10,0,1)));
 if(a>=10){const y=cl2((a-18)/10,0,1);D(DX+70,Math.min(1,go)*(1-cl2((a-46)/10,0,1)));X.px=lp2(X.px0,DX+40,y);X.al=y<.05?1-go:1}
 if(a>=10&&a<12)burst(c,X.px0,GYp-30,0,'#ff8ab0',6,10)},
calm(s,n,X){const m=s.m,c=X.c,a=n-m.su,col=X.col;
 for(let i=0;i<3;i++){const r=60-((n*1.6+i*20)%60);ring(c,X.px,GYp-40,r,col,.8*(r/60),2,.9)}
 glow(c,X.px,GYp-40,26+Math.sin(n*.3)*4,'#7fd8ff',.4);
 if(a>=0&&a<70){c.save();c.textAlign='center';c.font='bold 10px sans-serif';c.fillStyle=col;c.globalAlpha=Math.min(1,(70-a)/20);c.fillText('BÌNH TĨNH · POWER',X.px,GYp-100-a*.25);c.restore()}
 if(a>=0){c.save();c.strokeStyle='#ffd84c';c.globalAlpha=.7;c.lineWidth=1.5;c.beginPath();c.arc(X.px+40,GYp-100,8,0,7);c.moveTo(X.px+28,GYp-100);c.lineTo(X.px+52,GYp-100);c.moveTo(X.px+40,GYp-112);c.lineTo(X.px+40,GYp-88);c.stroke();c.restore()}},
jk_inf(s,n,X){const m=s.m,c=X.c,a=n-m.su,o=cl2(a/10,0,1);X.dumX=a<0?DX:Math.max(X.px+58,lp2(DX,X.px+58,1-Math.pow(.96,Math.max(0,a))));
 if(o>0){c.save();c.translate(X.px,GYp-40);c.globalCompositeOperation='lighter';c.globalAlpha=.55*o;const gr=c.createRadialGradient(0,0,10,0,0,50*o);gr.addColorStop(0,'#4aa8ff10');gr.addColorStop(.85,'#4aa8ff55');gr.addColorStop(1,'#eaf6ff');c.fillStyle=gr;c.beginPath();c.arc(0,0,50*o,0,7);c.fill();c.strokeStyle='#9fd0ff';c.lineWidth=1;c.rotate(n*.01);for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(40*o,0);c.stroke()}c.restore();
  if(a>14)ring(c,X.px+52,GYp-40,6+(a%14)*1.4,'#fff',1-(a%14)/14,2,1.6)}},
jk_void(s,n,X){const m=s.m,c=X.c,a=n-m.su,q=cl2(a/26,0,1);if(a<0){glow(c,X.px,GYp-40,10+n*2.5,'#9b7bff',.5);return}
 c.save();c.globalAlpha=.88*q;c.fillStyle='#000';c.fillRect(0,0,PW,PH);c.restore();c.save();c.globalAlpha=q;for(let i=0;i<70;i++){const x=(N(i,1)*PW+a*(1+N(i,2)*5))%PW,y=N(i,3)*PH;c.fillStyle=['#fff','#9fd0ff','#c8b0ff'][i%3];const L=2+N(i,4)*(a%24)*.8;c.fillRect(x,y,i%4?2:L,i%4?2:1)}c.restore();
 ring(c,DX,GYp-48,10+q*90,'#c8b0ff',.8,2,.7);ring(c,DX,GYp-48,5+q*50,'#fff',.8,1,.7);
 if(a>=4&&a<80){c.save();c.textAlign='center';c.font='bold 11px sans-serif';c.fillStyle='#fff';c.globalAlpha=Math.min(1,(80-a)/20);c.fillText('VÔ LƯỢNG KHÔNG XỨ',PW/2,60);c.restore()}fxHitsGeneric(X,s,n)},
jk_nue(s,n,X){const m=s.m,c=X.c,a=n-m.su;if(a<0){glow(c,X.px+20,GYp-60,8+n*1.4,'#ffe27a',.5);return}
 const q=cl2(a/26,0,1),bx=lp2(X.px+40,DX-8,q),by=lp2(40,GYp-60,q*q);
 if(a<40){c.save();c.translate(bx,by);c.fillStyle='#13112a';c.strokeStyle='#8a6cff';c.lineWidth=2;c.beginPath();c.ellipse(0,0,16,7,.4,0,7);c.fill();c.stroke();const w=Math.sin(n*.9)*14;[-1,1].forEach(sg=>{c.beginPath();c.moveTo(0,0);c.lineTo(sg*30,-10+w);c.lineTo(sg*22,6);c.closePath();c.fill();c.stroke()});c.restore();glow(c,bx,by,30,'#ffe27a',.4)}
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#fff6a0';c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();let x=bx,y=by;c.moveTo(x,y);for(let i=0;i<8;i++){x=lp2(bx,DX+(N(n>>1,k)-.5)*20,(i+1)/8)+(N(i,k+n>>2)-.5)*18;y=lp2(by,GYp,(i+1)/8);c.lineTo(x,y)}c.globalAlpha=q>.8?.9:.3;c.stroke()}c.restore();fxHitsGeneric(X,s,n)},
jk_toad(s,n,X){const m=s.m,c=X.c,a=n-m.su;if(a<0){glow(c,DX+80,GYp-20,8+n*2,'#4adf7a',.5);return}
 const o=cl2(a/10,0,1),x=DX+90;c.save();c.globalAlpha=o;c.fillStyle='#2f9e4e';c.strokeStyle='#145a2a';c.lineWidth=3;c.beginPath();c.ellipse(x,GYp-34,40,32,0,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x-16,GYp-64,9,0,7);c.arc(x+10,GYp-64,9,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x-18,GYp-64,4,0,7);c.arc(x+8,GYp-64,4,0,7);c.fill();c.restore();
 if(a>=14&&a<46){const q=a<28?(a-14)/14:1-(a-28)/18,tx=lp2(x-30,DX+6,cl2(q,0,1));c.save();c.strokeStyle='#ff6a8a';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x-30,GYp-30);c.lineTo(tx,GYp-48);c.stroke();c.restore();if(a>=28)X.dumX=DX+Math.min(60,(a-28)*3)}
 fxHitsGeneric(X,s,n)},
jk_garden(s,n,X){const m=s.m,c=X.c,a=n-m.su,q=cl2(a/30,0,1);if(a<0){glow(c,X.px,GYp-10,10+n*2,'#5c3aff',.5);return}
 c.save();c.globalAlpha=.55*q;c.fillStyle='#0a0820';c.fillRect(0,0,PW,PH);c.restore();c.save();c.fillStyle='#05040f';c.beginPath();c.ellipse(DX,GYp+2,30+q*180,6+q*22,0,0,7);c.fill();c.strokeStyle='#6a5cff';c.lineWidth=2;c.stroke();c.restore();
 for(let i=0;i<8;i++){const rise=cl2((a-8-i*3)/14,0,1),x=DX-120+i*34;if(rise<=0)continue;c.save();c.fillStyle='#05040f';c.strokeStyle='#7a6cff';c.lineWidth=1.5;c.translate(x,GYp+4);c.beginPath();c.moveTo(-6,0);c.lineTo(-4,-24*rise);c.lineTo(0,-34*rise);c.lineTo(5,-26*rise);c.lineTo(7,0);c.closePath();c.fill();c.stroke();c.restore()}
 if(a>=10&&a<90){c.save();c.textAlign='center';c.font='bold 10px sans-serif';c.fillStyle='#c8b0ff';c.globalAlpha=Math.min(1,(90-a)/20);c.fillText('CHIMERA SHADOW GARDEN',PW/2,60);c.restore()}fxHitsGeneric(X,s,n)}
};
/* ---------- vòng lặp xem trước ---------- */
const PV={t:0,cv:null,c:null,plan:null,raf:0,last:0,form:null,k:null,v:0,real:true};
function frame(){const P=PV.plan,c=PV.c;if(!P)return;c.setTransform(2,0,0,2,0,0);const n=PV.t%P.T;const col=HEX(P.form.col);
 c.clearRect(0,0,PW,PH);
 const gr=c.createLinearGradient(0,0,0,PH);gr.addColorStop(0,'#1a1450');gr.addColorStop(1,'#07051a');c.fillStyle=gr;c.fillRect(0,0,PW,PH);
 c.fillStyle='#ffffff22';for(let i=0;i<30;i++)c.fillRect(N(i,1)*PW,N(i,2)*150,2,2);
 c.fillStyle='#241c5c';c.fillRect(0,GYp,PW,PH-GYp);c.fillStyle='#4535b0';c.fillRect(0,GYp,PW,2);
 let seq=null;for(const s of P.seq){if(n>=s.S)seq=s}if(!seq)seq=P.seq[0];const ln=n-seq.S;
 const m=seq.m,k=seq.k,id=P.form.id;
 const X={c,col,id,altId:null,altCol:null,px0:PXS,px:PXS,py:GYp,fc:1,al:1,dumX:DX};
 if(seq.kind==='melee'&&!m.mvx)X.px0=DX-76;if(seq.kind==='melee'&&m.mvx)X.px0=DX-250+(m.mvx>=7?30:70);
 if(seq.kind==='ndora')X.px0=PXS;if(seq.kind==='jk_inf')X.px0=DX-110;
 if(P.form.tf===1&&k==='tf'){X.altId=P.form.id+'_x';X.altCol=(CHX[X.altId]||{}).col}
 X.px=X.px0;
 // nhân vật bị đánh
 let hitAge=-1;const allHits=[];P.seq.forEach(s=>s.hits.forEach(h=>allHits.push({t:s.S+h.t,d:h.d,big:h.big})));
 allHits.forEach(h=>{const a=n-h.t;if(a>=0&&a<40&&(hitAge<0||a<hitAge))hitAge=a});
 // vẽ hiệu ứng (có thể đổi X.px/id)
 const fn=FX[seq.kind]||FX.melee;
 const pre=()=>{};
 if(seq.kind==='melee'){X.px=X.px0;fxMelee(c,seq,ln,X)}else fn(seq,ln,X);
 const ps=pose(m,k,ln,X.id),dx=X.dumX==null?DX:X.dumX;
 const tint=(seq.kind==='clone'||seq.kind==='kult')?'#8a6a7a':null;
 // bóng + dummy + người dùng chiêu
 dummy(c,dx,hitAge,0,1,tint);
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(X.px,GYp+1,24,5,0,0,7);c.fill();
 if(ps&&X.al>0.02){if(!spr(c,X.id,ps[0],ps[1],X.px,X.py,X.fc,1,X.al)){glow(c,X.px,GYp-40,30,col,.6)}}
 // chữ sát thương
 allHits.forEach(h=>{const a=n-h.t;if(a<0||a>34||!h.d)return;c.save();c.textAlign='center';c.font=(h.big?'bold 14px':'bold 11px')+' PS2P,monospace';c.fillStyle=h.big?'#ffd84c':'#fff';c.strokeStyle='#000';c.lineWidth=3;const y=GYp-110-a*1.1,t='-'+h.d;c.globalAlpha=1-a/34;c.strokeText(t,DX,y);c.fillText(t,DX,y);c.restore()});
 // tên chiêu
 c.save();c.font='bold 9px sans-serif';c.fillStyle='#ffffff99';c.fillText(PV.k==='a1'?'COMBO ĐÒN THƯỜNG':(P.seq[0].m.nm||''),10,PH-8);c.restore();
 // vòng đồng hồ cd ở góc
 c.fillStyle='#ffffff55';c.fillRect(10,10,PW-20,3);c.fillStyle=col;c.fillRect(10,10,(PW-20)*(n/P.T),3)}
function loop(ts){PV.raf=requestAnimationFrame(loop);const sc=$('#cd');if(!sc||!sc.classList.contains('on'))return;if(!PV.last)PV.last=ts;let d=ts-PV.last;if(d<16)return;PV.last=ts;if(PV.real){try{reTick(ts)}catch(e){console.warn('engine preview lỗi → chuyển sang mô phỏng',e);RE.fail();}return}PV.t+=Math.max(1,Math.min(3,Math.round(d/16.67)));try{frame()}catch(e){console.error('preview',e)}}
function startLoop(){if(!PV.raf)PV.raf=requestAnimationFrame(loop)}

/* ---------- mô tả chiêu ---------- */
function descOf(P){const s=P.seq[P.seq.length-1],m=s.m,L=[];const k=PV.k;
 if(k==='a1'){return[`Combo 3 nhịp: ${P.seq.map(q=>q.m.d?q.m.d:(q.m.pr?'đạn':'-')).join(' → ')} sát thương`]}
 const dmg=(m.d||0)+(m.rm&&m.rm.d?0:0);
 if(m.d)L.push(`Sát thương: ${m.d}${m.pn>1?` × ${m.pn} phát`:''}${m.rehit?' mỗi đòn':''}${m.fin?` + đòn kết ${m.fin.d}`:''}`);else if(m.rm&&m.rm.d)L.push(`Sát thương: ${m.rm.d} mỗi lần rơi`);else if(m.fin)L.push(`Đòn kết: ${m.fin.d}`);
 if(m.cd)L.push(`Hồi chiêu: ${(m.cd/60).toFixed(1)} giây`);
 if(m.en)L.push(`Cộng ${m.en} năng lượng khi dùng`);
 if(m.inv)L.push('Bất tử trong lúc ra chiêu');
 if(m.mvx>=5)L.push('Lướt tới khi ra chiêu');
 if(m.rehit&&!m.ev)L.push('Đòn nhiều nhịp liên tiếp');
 if(m.fx&&FXD[m.fx])L.push(FXD[m.fx]);
 const ev=s.kind;if(EVD[ev])L.unshift(EVD[ev]);
 return L}

return {EVD,FXD,HEX,plan,descOf,PV,FX,pvStartLoop:startLoop};
})();
