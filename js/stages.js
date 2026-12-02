'use strict';
/* ================= DORAEMON UPDATE: Doraemon + Nobita + 4 bản đồ ================= */
const NEWBG={"Nobita's Room": "assets/stages/nobitas_room.jpg", "Empty Lot": "assets/stages/empty_lot.jpg", "School": "assets/stages/school.jpg", "Future City": "assets/stages/future_city.jpg"};
Object.assign(NEWBG,{"Aincrad": "assets/stages/aincrad.jpg", "Alfheim Online": "assets/stages/alfheim_online.jpg", "GGO": "assets/stages/ggo.jpg", "Underworld": "assets/stages/underworld.jpg"});

/* ================= STAGES (parallax + môi trường) ================= */
const BC={};
function bl(seed,col,lit,hm,y0){const A=BC[seed]||(BC[seed]=(()=>{let r=[],x=-260,s=seed;const rn=()=>(s=s*16807%2147483647)/2147483647;while(x<WW+260){const w=26+rn()*40;r.push({x,w,h:40+rn()*hm});x+=w+rn()*8}return r})());
 for(const b of A){g.fillStyle=col;g.fillRect(b.x,y0-b.h,b.w,b.h);g.fillStyle=lit;for(let y=y0-b.h+6;y<y0-10;y+=11)for(let x=b.x+4;x<b.x+b.w-5;x+=8)if(((x*7+y*13)|0)%5<2)g.fillRect(x,y,3,4)}}
const RC=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},CI=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const LY={
wall(){RC('#3d3280',-300,0,WW+600,GY);RC('#4f43a0',-300,0,WW+600,30);RC('#9aa8ff',470,26,150,150);bl(5,'#5560c0','#c8d0ff',60,176);for(let i=0;i<6;i++)RC('#2c2468',470+i*30,26,3,150);RC('#2c2468',470,100,150,3)},
panels(){RC('#7a78bc',200,36,240,150);for(let i=0;i<12;i++)for(let j=0;j<4;j++)if((i+j)%2)RC('#6a68ac',200+i*20,36+j*37,20,37);g.fillStyle='#e8e6ff';g.font='bold 12px monospace';g.textAlign='center';g.fillText('LINK·CLICK',320,114);
 for(const x of[40,90,150])RC('#e8e0ff',x,60+(x%30),28,36),RC('#6a4ac8',x+3,63+(x%30),22,26)},
lights(G2){const t=G.t;CI('rgba(255,255,255,'+(.14+.05*Math.sin(t/20))+')',320,86,52);CI('#fff',320,86,15);RC('#222244',319,100,3,GY-100);RC('#2a2258',4,150,100,6);for(let i=0;i<3;i++)RC('#101030',12+i*30,122,24,18),RC('#6fd0ff',14+i*30,124,20,14)},
stands(){RC('#222244',60,100,3,GY-100);g.fillStyle='#fff';g.beginPath();for(let i=0;i<6;i++)g.lineTo(62+Math.cos(i*1.047)*24,84+Math.sin(i*1.047)*24);g.fill();RC('#222244',560,120,3,GY-120);CI('#f0e8ff',561,116,16)},
sky2(){bl(11,'#101840','#ffe08a88',110,GY-30)},sky1(){bl(23,'#0a1030','#ffd77a99',70,GY-8)},
train(){const t=G.t,tx=(t*1.4)%900-300;RC('#1b2250',-300,128,WW+600,26);for(let i=-1;i<8;i++){const x=tx+i*130-300+300;RC('#2a3470',x,126,124,28);for(let j=0;j<5;j++)RC('#9fe8ff',x+6+j*24,134,18,10)}RC('#222a60',-300,GY-30,WW+600,4)},
lamps(){for(const x of[90,330,560]){RC('#333c70',x,50,3,GY-50);RC('#333c70',x-12,50,16,3);CI('rgba(255,230,150,.22)',x-6,56,30);CI('#fff6c0',x-6,55,4)}},
sun(){const gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,'#3a2a6a');gr.addColorStop(1,'#f08a6a');g.fillStyle=gr;g.fillRect(-300,0,WW+600,GY);CI('#ffd890',320,GY-60,34);CI('#ffb070',320,GY-60,24)},
clouds(){const t=G.t;for(let i=0;i<5;i++)RC('rgba(255,150,150,.4)',((i*190+t*.15)%900)-250,50+i*20,150,5)},
hut(){RC('#4a4068',440,GY-96,150,96);RC('#3a3058',436,GY-102,158,8);RC('#e8d8ff',500,GY-66,20,40);RC('#6a6088',40,GY-26,40,26);RC('#6a6088',100,GY-26,40,26)},
fence(){g.strokeStyle='rgba(120,100,170,.6)';g.lineWidth=1;for(let x=-300;x<WW+300;x+=10){g.beginPath();g.moveTo(x,GY-64);g.lineTo(x+64,GY-4);g.moveTo(x+64,GY-64);g.lineTo(x,GY-4);g.stroke()}RC('#5a4a80',-300,GY-66,WW+600,3)},
mclock(){clk(320,105,95,'#d8c8ff',G.t,.7);clk(320,105,60,'#9cc8ff',-G.t*.6,.4);for(let i=0;i<10;i++){const x=40+i*62;RC('rgba(120,90,220,.35)',x,150+(i%3)*10,3,GY-150)}},
photos(){const t=G.t;for(let i=0;i<9;i++){const x=20+i*72,y=40+(i*37)%90+Math.sin(t/40+i)*6;g.save();g.translate(x,y);g.rotate(Math.sin(t/70+i)*.3+(i%2?.2:-.2));RC('#efe8ff',-14,-18,28,34);RC(['#6a4ac8','#4a6cd8','#c060c0'][i%3],-11,-15,22,24);RC('#1b1440',-4,-9,8,8);RC('#1b1440',-7,0,14,6);g.restore()}},
pillars(){for(const x of[50,150,470,590]){RC('#2a2060',x,GY-70,22,70);RC('#4a3c9a',x,GY-70,22,4);RC('rgba(185,156,255,.35)',x+4,GY-64,14,60)}for(let i=0;i<6;i++)RC('#3a2d80',250+i*12,GY-i*5-5,12,5+i*5)},
oskyline(){bl(41,'#7f93c0','#fff0c0',60,GY-18);RC('rgba(255,225,180,.25)',-300,GY-90,WW+600,60)},
houses(){for(const x of[20,170,420,540]){RC('#8a6a5a',x,GY-70,100,70);g.fillStyle='#4a3a4a';g.beginPath();g.moveTo(x-10,GY-70);g.lineTo(x+50,GY-100);g.lineTo(x+110,GY-70);g.fill();RC('#e8d8b8',x+14,GY-52,18,24);RC('#3a2a2a',x+60,GY-46,24,46)}
 RC('#b83a3a',270,GY-80,110,80);RC('#7a2020',264,GY-86,122,8);RC('#f6e8d0',286,GY-62,78,16);g.fillStyle='#b83a3a';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText('小卖部',325,GY-50);RC('#2a1a1a',300,GY-40,50,40)},
poles(){for(const x of[60,300,560]){RC('#3a3038',x,GY-120,4,120);RC('#3a3038',x-14,GY-116,32,3)}g.strokeStyle='rgba(40,30,40,.7)';g.lineWidth=1;g.beginPath();g.moveTo(-300,GY-112);g.quadraticCurveTo(60,GY-96,300,GY-112);g.quadraticCurveTo(430,GY-96,560,GY-112);g.stroke();RC('#5a4a48',-300,GY-14,WW+600,3)},
labwall(){RC('#0b1a44',-300,0,WW+600,GY);for(let i=-4;i<14;i++){RC('#122a62',i*60,20,54,GY-30);RC('rgba(90,208,255,.22)',i*60+8,34+(i%3)*14,38,24)}for(const x of[80,230,430,560])RC('rgba(120,220,255,.5)',x,60,40,26)},
capsule(){const t=G.t;RC('#16306a',250,GY-14,140,14);g.fillStyle='rgba(90,208,255,'+(.22+.06*Math.sin(t/20))+')';g.fillRect(262,50,116,GY-62);g.strokeStyle='#8ae4ff';g.lineWidth=2;g.strokeRect(262,50,116,GY-62);RC('#0a1840',296,100,48,70);CI('#0a1840',320,92,12);RC('rgba(255,255,255,.12)',270,56,10,GY-76)},
rails(){RC('#1b3a7a',-300,GY-18,WW+600,4);for(let x=-300;x<WW+300;x+=40)RC('#1b3a7a',x,GY-18,3,18);RC('rgba(90,208,255,.5)',-300,GY-14,WW+600,2)}};
function envUp(){const st=G.st,e=G.env,N=S.low?35:90;while(e.length<N)e.push({x:R()*(WW+200)-100,y:R()*GY,v:R()});
 for(const p of e){if(st.env==='rain'){p.y+=7+p.v*4;p.x-=1.5;if(p.y>GY+6){p.y=-8;p.x=R()*(WW+200)}}else{p.y+=st.env==='ember'?-.25-p.v*.4:Math.sin(G.t/50+p.v*9)*.2;p.x+=Math.sin(G.t/70+p.v*9)*.3;if(p.y<-5)p.y=GY;if(p.y>GY)p.y=0}}}
function envDraw(){const e=G.env,t=G.st.env;for(const p of e){if(t==='rain'){RC('rgba(170,200,255,.45)',p.x,p.y,1,7)}else if(t==='ember')RC('rgba(255,170,120,.7)',p.x,p.y,2,2);else RC('rgba(220,200,255,.5)',p.x,p.y,2,2)}}
const DALBG={"Thành Phố Shido":"assets/stages/thanh_pho_shido.jpg","Khu Dân Cư Tenguu":"assets/stages/khu_dan_cu_tenguu.jpg","Trường Raizen":"assets/stages/truong_raizen.jpg","Bờ Sông Shido":"assets/stages/bo_song_shido.jpg"};
const BGD={"Time Photo Studio": "assets/stages/time_photo_studio.jpg", "City Street": "assets/stages/city_street.jpg", "Memory Dimension": "assets/stages/memory_dimension.jpg", "Old Town": "assets/stages/old_town.jpg", "Rooftop": "assets/stages/rooftop.jpg", "Future Lab": "assets/stages/future_lab.jpg"};const JKABG={"Trường Chú Thuật Tokyo":"assets/stages/truong_chu_thuat_tokyo.jpg","Khu Phố Shinjuku":"assets/stages/khu_pho_shinjuku.jpg","Đền Thờ":"assets/stages/den_tho.jpg","Thành Phố Ban Đêm":"assets/stages/thanh_pho_ban_dem.jpg"};Object.assign(BGD,NEWBG,DALBG,JKABG);const BGI={};for(const k in BGD){const im=new Image();im.src=BGD[k];BGI[k]=im}
LY.pic=function(){const im=BGI[G.st.n];if(!im||!im.complete||!im.naturalWidth)return;const sc=H/im.naturalHeight,w=im.naturalWidth*sc;g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,WW/2-w/2,0,w,H);g.restore()}
const LT={'Time Photo Studio':[[150,120,95,'#fff0c8',.42],[490,118,95,'#fff0c8',.36],[320,100,130,'#c8b0ff',.26]],'City Street':[[70,96,110,'#ffe6a0',.4],[570,96,110,'#ffe6a0',.34],[320,130,160,'#8fa8ff',.16]],'Rooftop':[[320,150,190,'#ff9a60',.4],[320,180,260,'#ff7a90',.16]],'Memory Dimension':[[320,105,150,'#c8b0ff',.36],[120,150,80,'#9cc8ff',.22],[520,150,80,'#ff9ce0',.22]],'Old Town':[[325,140,120,'#ffd8a0',.3],[100,120,90,'#ffe6c0',.2]],'Future Lab':[[320,120,160,'#5ad0ff',.42],[100,110,80,'#5ad0ff',.22],[540,110,80,'#5ad0ff',.22]]};
LT['Aincrad']=[[320,110,170,'#a8d0ff',.22],[120,150,80,'#ffffff',.12]];LT['Alfheim Online']=[[320,100,160,'#b99cff',.3],[560,120,90,'#7ae0ff',.2]];LT['GGO']=[[320,110,160,'#ffd8a0',.16]];LT['Underworld']=[[320,120,170,'#9c7cff',.34],[100,150,80,'#7ae0ff',.18],[540,150,80,'#c08cff',.18]];
function floorFx(st){g.save();g.strokeStyle=st.gl;g.lineWidth=1;g.globalAlpha=.17;
 for(let i=0;i<5;i++){const y=GY+6+i*i*3.2;g.beginPath();g.moveTo(-300,y);g.lineTo(WW+300,y);g.stroke()}
 g.globalAlpha=.1;for(let wx=-300;wx<=WW+300;wx+=40){g.beginPath();g.moveTo(wx,GY);g.lineTo(wx+(wx-cam.x)*.55,H);g.stroke()}g.restore();
 const L=LT[st.n]||[];for(const[x,y,r,c,a]of L){glow(x,y,r,c,a);g.save();g.translate(x,GY+12);g.scale(1,.2);glow(0,0,r,c,a*.9);g.restore()}
 const sh=g.createLinearGradient(0,GY-40,0,GY);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=sh;g.fillRect(-300,GY-40,WW+600,40)}
let VG=null;function vig(){if(!VG){VG=g.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.62);VG.addColorStop(0,'rgba(0,0,0,0)');VG.addColorStop(1,'rgba(0,0,0,.42)')}g.fillStyle=VG;g.fillRect(0,0,W,H)}
function drawStage(fg){const st=G.st;if(!fg){const gr=g.createLinearGradient(0,0,0,GY);gr.addColorStop(0,st.sky[0]);gr.addColorStop(1,st.sky[1]);g.fillStyle=gr;g.fillRect(-300,-300,WW+600,GY+300)}
 for(const[l,p]of st.L)if((p>=1)===fg){g.save();g.translate((cam.x-WW/2)*(1-p),0);LY[l]();g.restore()}
 if(!fg&&!st.pic){RC(st.fl,-300,GY,WW+600,H);const rg=g.createLinearGradient(0,GY,0,H);rg.addColorStop(0,st.gl+'77');rg.addColorStop(1,st.gl+'00');g.fillStyle=rg;g.fillRect(-300,GY,WW+600,H-GY);RC(st.gl,-300,GY,WW+600,2);floorFx(st)}}


/* --- 4 map: sky / far / mid / near / foreground, cùng sàn GY, camera, spawn; collision riêng qua st.bl/st.br --- */
const dk=()=>G.st.k,lamp=x=>{RC('#333c70',x,GY-100,3,100);RC('#333c70',x-10,GY-100,14,3);glow(x-6,GY-94,34,'#ffe6a0',.35);CI('#fff6c0',x-6,GY-96,4)},
sak=(x,y)=>{RC('#4a2f48',x-3,y,6,GY-y);for(const[a,b,r]of[[0,-8,26],[-22,6,20],[22,4,20],[-8,-26,17],[12,-22,16]])CI('rgba(255,168,214,.9)',x+a,y+b,r)};
LY.dsky=()=>{const k=dk(),t=G.t;if(k%3===0){for(let i=0;i<40;i++)RC('rgba(255,255,255,.6)',(i*97)%900-130,(i*53)%110,1,1);const mx=k?470:520;glow(mx,56,100,'#d8c8ff',.4);CI('#f4ecff',mx,56,k?26:17)}
 else{glow(110,50,90,'#fff2b0',.45);CI('#fff6d0',110,50,18);for(let i=0;i<5;i++){const x=((i*170+t*.1)%900)-200;RC('rgba(255,255,255,.78)',x,30+i*14,90,10);RC('rgba(255,255,255,.78)',x+16,22+i*14,56,10)}}};
LY.dfar=()=>{const k=dk(),c=[['#241a58','#c8a0ff',140],['#8aa0c8','#fff0c0',34],['#9cb0d0','#fff0c0',80],['#1a1650','#9ab0ff',130]][k];bl(61+k,c[0],c[1],c[2],GY-14)};
LY.dmid=()=>{const k=dk();
 if(k===0){bl(71,'#16104a','#ffe08a',60,GY-2);RC('#ff6aa8',60,GY-34,70,8);RC('#6fd0ff',420,GY-40,80,8)}
 else if(k===1){for(const x of[-30,120,300,470,600]){RC('#b58a7a',x,GY-62,92,62);g.fillStyle='#5a4a68';g.beginPath();g.moveTo(x-8,GY-62);g.lineTo(x+46,GY-92);g.lineTo(x+100,GY-62);g.fill();RC('#f4e4c4',x+12,GY-48,18,22);RC('#4a3640',x+58,GY-40,22,40)}}
 else if(k===2){RC('#ece8f8',130,GY-112,380,112);RC('#c9c2e8',130,GY-118,380,8);RC('#ece8f8',290,GY-178,60,70);RC('#c9c2e8',284,GY-184,72,8);CI('#fff',320,GY-150,16);clk(320,GY-150,13,'#6a58c0',G.t,.9);for(let r=0;r<2;r++)for(let i=0;i<12;i++)RC('#8ab4e8',142+i*30,GY-96+r*40,18,24);RC('#7a6aa8',296,GY-34,48,34)}
 else{RC('#2a2060',-300,GY-70,WW+600,8);for(let i=-3;i<12;i++){g.strokeStyle='#4a3c9a';g.lineWidth=3;g.beginPath();g.arc(i*70+35,GY-62,35,Math.PI,0);g.stroke();RC('#3a2d80',i*70,GY-62,6,62)}RC('rgba(120,140,255,.25)',-300,GY-8,WW+600,8)}};
LY.dnear=()=>{const k=dk();
 if(k===0){for(const x of[90,330,560])lamp(x);sak(30,GY-96);sak(210,GY-86);sak(450,GY-100);sak(610,GY-90)}
 else if(k===1){for(const x of[60,300,560]){RC('#3a3038',x,GY-120,4,120);RC('#3a3038',x-14,GY-116,32,3)}g.strokeStyle='rgba(40,30,40,.7)';g.lineWidth=1;g.beginPath();g.moveTo(-300,GY-112);g.quadraticCurveTo(60,GY-96,300,GY-112);g.quadraticCurveTo(430,GY-96,560,GY-112);g.stroke();RC('#8a7a98',-300,GY-22,WW+600,22);sak(200,GY-90);sak(500,GY-84)}
 else if(k===2){sak(60,GY-90);sak(580,GY-90);g.strokeStyle='#3a3a58';g.lineWidth=1.5;for(let x=-300;x<WW+300;x+=9){g.beginPath();g.moveTo(x,GY-40);g.lineTo(x,GY-2);g.stroke()}RC('#3a3a58',-300,GY-40,WW+600,3);for(const x of[210,430]){RC('#6a6a90',x,GY-58,10,58);RC('#6a6a90',x+86,GY-58,10,58)}}
 else{for(const x of[80,320,560])lamp(x);RC('#2a2468',-300,GY-30,WW+600,4);for(let x=-300;x<WW+300;x+=14)RC('#2a2468',x,GY-30,3,30)}};
LY.dfg=()=>{const k=dk();g.save();if(k<3){for(const[x,y]of[[10,10],[70,0],[560,6],[620,18]])for(let i=0;i<6;i++)CI('rgba(255,150,200,.8)',x+i*9,y+Math.sin(i*2)*10,11);for(let i=0;i<8;i++)RC('rgba(255,200,230,.8)',(G.t*.4+i*83)%700-30,(G.t*.6+i*41)%GY,3,2)}
 else{for(let x=-300;x<WW+300;x+=18)RC('rgba(20,16,70,.8)',x,H-16-(x%5),2,18);RC('rgba(10,8,40,.45)',-300,H-6,WW+600,6)}g.restore()};


/* ================= TENSURA 6.0: 4 map vẽ bằng code (không cần ảnh nền) ================= */
const tree=(x,h,w,col,col2)=>{RC(col,x-3,GY-h,6,h);for(const[a,b,r]of[[0,-h,w],[-w*.6,-h*.7,w*.8],[w*.6,-h*.72,w*.8],[0,-h*.55,w*.9]])CI(col2,x+a,GY+b,r)};
LY.tsky=()=>{const k=G.st.n,t=G.t;if(k==='Thành Tempest'){for(let i=0;i<46;i++)RC('rgba(255,255,255,.65)',(i*97)%900-130,(i*53)%120,1,1);glow(500,54,100,'#d8e4ff',.4);CI('#f2f6ff',500,54,22)}
 else{glow(130,52,110,'#e8ffd8',.4);CI('#f6ffe8',130,52,20);for(let i=0;i<14;i++){const x=((i*83+t*.3)%760)-60,y=70+(i*37)%110+Math.sin(t/30+i)*8;glow(x,y,7,'#d8ff80',.55);RC('#f6ffb0',x,y,2,2)}}};
LY.tforest=()=>{for(let x=-300;x<WW+300;x+=46)tree(x,70+(x*7%30),26,'#0f2a22','#14402e')};
LY.tforest2=()=>{for(let x=-300;x<WW+300;x+=120)tree(x+((x*13)%40),120+(x*11%40),40,'#0a1e18','#0d3224');RC('rgba(120,230,170,.18)',-300,GY-18,WW+600,18)};
LY.tcity=()=>{bl(81,'#1a2460','#ffe08a',90,GY-6);for(const x of[140,330,500]){RC('#2a3680',x,GY-120,56,120);RC('#3a4aa0',x-4,GY-126,64,8);RC('#ffe8a0',x+10,GY-100,12,16);RC('#ffe8a0',x+34,GY-100,12,16);RC('#ffe8a0',x+22,GY-70,12,16)}};
LY.tlamps=()=>{for(const x of[70,260,450,600])lamp(x);RC('#1c2250',-300,GY-14,WW+600,3)};
LY.tcave=()=>{RC('#12082c',-300,0,WW+600,GY);for(let x=-300;x<WW+300;x+=40){const h=26+((x*7)%50);g.fillStyle='#1c0e44';g.beginPath();g.moveTo(x,0);g.lineTo(x+20,h+((x*3)%30));g.lineTo(x+40,0);g.fill()}
 for(const[x,h,c]of[[40,60,'#ffd060'],[130,90,'#ffb030'],[250,50,'#ffe08a'],[420,80,'#ffd060'],[520,110,'#ffb030'],[600,60,'#ffe08a']]){glow(x+8,GY-h/2,h,c,.28);g.fillStyle=c;g.beginPath();g.moveTo(x,GY);g.lineTo(x+8,GY-h);g.lineTo(x+16,GY);g.fill();g.fillStyle='#fff6c0';g.fillRect(x+7,GY-h+6,2,h-14)}
 glow(320,100,170,'#ffd060',.14)};
LY.tarena=()=>{glow(320,GY-70,150,'#ff9a60',.35);CI('#ffd0a0',320,GY-70,46);CI('#ff9a70',320,GY-70,34);for(const x of[40,160,480,590]){RC('#4a2a58',x,GY-110,26,110);RC('#6a3a78',x-4,GY-116,34,8);RC('#2e1a3a',x+4,GY-100,6,100)}RC('#3a2048',-300,GY-18,WW+600,18);for(let x=-300;x<WW+300;x+=30)RC('#2a1838',x,GY-18,2,18)};
Object.assign(LT,{'Rừng Jura Tempest':[[130,70,140,'#d8ff90',.25],[420,120,120,'#7affc0',.18]],'Thành Tempest':[[500,70,150,'#9ab4ff',.2],[150,110,100,'#ffe08a',.18]],'Hang Rồng Veldora':[[320,110,190,'#ffd060',.3],[100,130,80,'#ffb030',.2]],'Đấu Trường Ma Vương':[[320,120,190,'#ff9a60',.32],[100,150,90,'#ff7ab0',.2]]});
