'use strict';
/* ===== RPG MODE — ART (toàn bộ vẽ bằng code, chờ asset thật) =====
 mon(): quái/boss · chibi(): nhân vật từ sprite có sẵn · tile(): ô bản đồ top-down theo chủ đề vùng */
const RPGArt=(function(){
 const OL='#150a2a';
 const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const mix=(c,t,k)=>{const a=hex(c),b=hex(t);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')};
 const eye=(g,x,y,r,col)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=col||OL;g.beginPath();g.arc(x+r*.25,y,r*.5,0,7);g.fill()};
 /* vẽ quái ở gốc (0,0)=chân, quay mặt sang phải. p={bob,lean,atk,flash,dead} */
 function mon(g,kind,col,p){p=p||{};if(typeof RPG_MONSTERS!=='undefined'&&RPG_MONSTERS.has(kind)){RPG_MONSTERS.draw(g,kind,p);return}const bob=p.bob||0,lean=p.lean||0,at=p.atk||0,c=p.flash?mix(col,'#ffffff',.65):col,dk=mix(c,'#000000',.45),lt=mix(c,'#ffffff',.3);
  g.save();g.lineWidth=3;g.strokeStyle=OL;g.lineJoin='round';if(p.dead){g.rotate(-1.45);g.translate(30,0);g.globalAlpha=.85}
  const blob=(rx,ry,y)=>{g.fillStyle=c;g.beginPath();g.ellipse(lean,y+bob,rx,ry,0,0,7);g.fill();g.stroke();g.fillStyle=lt;g.beginPath();g.ellipse(lean-rx*.25,y+bob-ry*.35,rx*.45,ry*.3,0,0,7);g.fill()};
  if(kind==='slime'){blob(46+at*8,36-at*4,-36);eye(g,lean+8,-44+bob,7);eye(g,lean+26,-44+bob,7);g.fillStyle=OL;g.beginPath();g.ellipse(lean+17+at*4,-28+bob,9,4+at*5,0,0,7);g.fill()}
  else if(kind==='goblin'){const y=-4+bob*.5;g.fillStyle=mix(c,'#000',.25);g.fillRect(lean-12,-26+y,10,24);g.fillRect(lean+4,-26+y,10,24);g.strokeRect(lean-12,-26+y,10,24);g.strokeRect(lean+4,-26+y,10,24);
   g.fillStyle=c;g.beginPath();g.roundRect(lean-18,-62+y,38,40,8);g.fill();g.stroke();g.beginPath();g.arc(lean+2,-72+y,20,0,7);g.fill();g.stroke();
   g.beginPath();g.moveTo(lean-16,-78+y);g.lineTo(lean-42,-86+y);g.lineTo(lean-16,-66+y);g.fill();g.stroke();g.beginPath();g.moveTo(lean+20,-78+y);g.lineTo(lean+46,-86+y);g.lineTo(lean+20,-66+y);g.fill();g.stroke();
   eye(g,lean-6,-74+y,5,'#c01818');eye(g,lean+10,-74+y,5,'#c01818');g.save();g.translate(lean+16,-50+y);g.rotate(-1.6+at*2.4);g.fillStyle='#7a5a34';g.fillRect(0,-4,38,8);g.strokeRect(0,-4,38,8);g.beginPath();g.arc(40,0,10,0,7);g.fill();g.stroke();g.restore()}
  else if(kind==='mage'){const y=bob*.6;g.fillStyle=c;g.beginPath();g.moveTo(lean-30,-2);g.lineTo(lean,-78+y);g.lineTo(lean+30,-2);g.closePath();g.fill();g.stroke();g.fillStyle='#e8c8a0';g.beginPath();g.arc(lean,-84+y,13,0,7);g.fill();g.stroke();
   g.fillStyle=dk;g.beginPath();g.moveTo(lean-20,-90+y);g.lineTo(lean+2,-128+y);g.lineTo(lean+20,-90+y);g.closePath();g.fill();g.stroke();eye(g,lean+4,-84+y,3);
   g.save();g.translate(lean+22,-44+y);g.rotate(-.2-at*1.1);g.fillStyle='#6a4a2a';g.fillRect(-2,-50,6,86);g.strokeRect(-2,-50,6,86);g.fillStyle=at>.3?'#ffe8ff':lt;g.beginPath();g.arc(1,-56,9+at*7,0,7);g.fill();g.stroke();g.restore()}
  else if(kind==='brute'||kind==='chief'){const S=kind==='chief'?1.35:1.1;g.save();g.scale(S,S);const y=bob*.4;g.fillStyle=mix(c,'#000',.3);g.fillRect(lean-26,-34+y,20,34);g.fillRect(lean+6,-34+y,20,34);g.strokeRect(lean-26,-34+y,20,34);g.strokeRect(lean+6,-34+y,20,34);
   g.fillStyle=c;g.beginPath();g.roundRect(lean-34,-98+y,68,70,12);g.fill();g.stroke();g.fillStyle=lt;g.fillRect(lean-26,-90+y,26,16);
   g.fillStyle=mix(c,'#000',.15);g.beginPath();g.arc(lean+2,-108+y,20,0,7);g.fill();g.stroke();eye(g,lean-5,-110+y,4,'#e02020');eye(g,lean+11,-110+y,4,'#e02020');
   if(kind==='chief'){g.fillStyle='#e0b030';g.beginPath();g.moveTo(lean-18,-122+y);g.lineTo(lean-12,-140+y);g.lineTo(lean-2,-126+y);g.lineTo(lean+6,-142+y);g.lineTo(lean+14,-126+y);g.lineTo(lean+22,-140+y);g.lineTo(lean+22,-122+y);g.closePath();g.fill();g.stroke();
    g.fillStyle='#e8e0c8';g.beginPath();g.moveTo(lean-18,-118+y);g.lineTo(lean-34,-146+y);g.lineTo(lean-8,-122+y);g.fill();g.stroke();g.beginPath();g.moveTo(lean+22,-118+y);g.lineTo(lean+38,-146+y);g.lineTo(lean+12,-122+y);g.fill();g.stroke()}
   g.save();g.translate(lean+26,-74+y);g.rotate(-1.9+at*2.6);g.fillStyle='#6a4a2a';g.fillRect(0,-5,56,10);g.strokeRect(0,-5,56,10);g.fillStyle='#9a9aa8';g.beginPath();g.arc(58,0,15,0,7);g.fill();g.stroke();g.restore();g.restore()}
  else if(kind==='wraith'){const y=-38+bob*1.6;g.fillStyle=c;g.beginPath();g.moveTo(lean-28,y);g.quadraticCurveTo(lean-34,y-60,lean,y-66);g.quadraticCurveTo(lean+34,y-60,lean+28,y);for(let i=0;i<4;i++)g.quadraticCurveTo(lean+22-i*14,y+14+(i%2?6:-4),lean+14-i*14,y);g.closePath();g.fill();g.stroke();
   g.fillStyle='#10102a';g.beginPath();g.ellipse(lean-9,y-36,6,9,0,0,7);g.fill();g.beginPath();g.ellipse(lean+11,y-36,6,9,0,0,7);g.fill();g.fillStyle=lt;g.beginPath();g.arc(lean+26+at*14,y-20,6+at*4,0,7);g.fill()}
  else if(kind==='wolf'){const y=bob*.5;g.fillStyle=mix(c,'#000',.25);for(const dx of[-26,-10,14,30]){g.fillRect(lean+dx-4+(at?4:0),-28+y,9,28);g.strokeRect(lean+dx-4+(at?4:0),-28+y,9,28)}
   g.fillStyle=c;g.beginPath();g.ellipse(lean+2,-42+y,40,24,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(lean+42+at*8,-52+y,18,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(lean+52+at*8,-52+y);g.lineTo(lean+70+at*8,-46+y);g.lineTo(lean+54+at*8,-40+y);g.fill();g.stroke();
   g.beginPath();g.moveTo(lean+36,-66+y);g.lineTo(lean+34,-82+y);g.lineTo(lean+46,-68+y);g.fill();g.stroke();eye(g,lean+46+at*8,-56+y,4,'#e02020');g.fillStyle=OL;g.beginPath();g.moveTo(lean-38,-48+y);g.lineTo(lean-62,-62+y);g.lineTo(lean-40,-38+y);g.fill();g.stroke()}
  else if(kind==='skeleton'){const y=bob*.5;g.fillStyle=c;for(const dx of[-12,6]){g.fillRect(lean+dx,-30+y,8,30);g.strokeRect(lean+dx,-30+y,8,30)}
   g.fillRect(lean-16,-70+y,34,40);g.strokeRect(lean-16,-70+y,34,40);g.strokeStyle=dk;g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(lean-14,-64+y+i*9);g.lineTo(lean+16,-64+y+i*9);g.stroke()}g.strokeStyle=OL;g.lineWidth=3;
   g.beginPath();g.arc(lean+1,-84+y,16,0,7);g.fill();g.stroke();g.fillStyle=OL;g.beginPath();g.arc(lean-5,-86+y,4,0,7);g.fill();g.beginPath();g.arc(lean+8,-86+y,4,0,7);g.fill();
   g.save();g.translate(lean+16,-56+y);g.rotate(-1.4+at*2.2);g.fillStyle='#bfc8d4';g.fillRect(0,-3,44,6);g.strokeRect(0,-3,44,6);g.fillStyle='#7a5a34';g.fillRect(-6,-5,8,10);g.restore()}
  else if(kind==='bat'){const y=-52+bob*2,fl=Math.sin(bob*.9)*.5+(at?.5:0);g.fillStyle=c;g.beginPath();g.ellipse(lean,y,14,18,0,0,7);g.fill();g.stroke();
   for(const s of[-1,1]){g.beginPath();g.moveTo(lean+s*10,y-6);g.quadraticCurveTo(lean+s*46,y-30-fl*20,lean+s*52,y+6);g.quadraticCurveTo(lean+s*34,y-4,lean+s*28,y+10);g.quadraticCurveTo(lean+s*18,y,lean+s*10,y+8);g.closePath();g.fill();g.stroke()}
   g.beginPath();g.moveTo(lean-10,y-14);g.lineTo(lean-14,y-28);g.lineTo(lean-2,y-16);g.fill();g.stroke();g.beginPath();g.moveTo(lean+10,y-14);g.lineTo(lean+14,y-28);g.lineTo(lean+2,y-16);g.fill();g.stroke();eye(g,lean-5,y-4,3.5,'#e02020');eye(g,lean+6,y-4,3.5,'#e02020')}
  else if(kind==='golem'){const y=bob*.3;g.fillStyle=mix(c,'#000',.25);g.fillRect(lean-28,-30+y,22,30);g.fillRect(lean+6,-30+y,22,30);g.strokeRect(lean-28,-30+y,22,30);g.strokeRect(lean+6,-30+y,22,30);
   g.fillStyle=c;g.beginPath();g.roundRect(lean-38,-96+y,76,70,6);g.fill();g.stroke();g.fillStyle=lt;g.fillRect(lean-30,-88+y,20,14);g.fillStyle=mix(c,'#000',.1);g.fillRect(lean-14,-122+y,32,28);g.strokeRect(lean-14,-122+y,32,28);
   g.fillStyle='#ffb040';g.fillRect(lean-8,-112+y,8,6);g.fillRect(lean+6,-112+y,8,6);g.fillStyle=c;g.fillRect(lean+36,-92+y+at*8,16,48);g.strokeRect(lean+36,-92+y+at*8,16,48)}
  g.restore()}
 /* nhân vật: dùng khung đứng của sprite có sẵn (SP[id]); h = chiều cao vẽ (px), (x,y)=chân */
 function chibi(g,id,x,y,h,flip,alpha){if(typeof RPG_HEROES!=='undefined'&&RPG_HEROES.has(id))return RPG_HEROES.draw(g,id,x,y,h,flip,alpha);const A=typeof SP!=='undefined'&&SP[id];if(!A||!A.a)return false;const L=(A.spa&&A.spa.idle)||[0];let i=L[0],s,cw,ch,sx,sy,fx,fy;
  if(A.k){cw=ch=128;sx=(i%8)*128;sy=(i>>3)*128;s=h/100;fx=64;fy=122}else{cw=320;ch=180;sx=(i%8)*320;sy=Math.floor(i/8)*180;s=h/150;fx=112;fy=170}
  g.save();g.globalAlpha=alpha==null?1:alpha;g.translate(x,y);if(flip)g.scale(-1,1);g.imageSmoothingEnabled=true;g.drawImage(A.a,sx,sy,cw,ch,-fx*s,-fy*s,cw*s,ch*s);g.restore();return true}
 /* hash ngẫu nhiên có seed cho họa tiết ô */
 const hs=(x,y,s)=>{let h=(x*374761393+y*668265263+s*982451653)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295};
 const TH={forest:{g:['#5aa85a','#4f9a52','#63b061'],p:'#c9b27a',o:'#2d6a3a',w:'#3a7ad8',wall:'#8a5a3a'},ruins:{g:['#8c8698','#7c7688','#938da0'],p:'#b8b1a2',o:'#5f596f',w:'#4a6a9a',wall:'#6a5a6a'},
  ice:{g:['#dfeaf7','#cfe0f2','#e8f1fb'],p:'#b6d4ee',o:'#7aa8d8',w:'#5a98e0',wall:'#8fb0cf'},tower:{g:['#3a2e58','#33284e','#42366a'],p:'#5a4a82',o:'#1c1430',w:'#d4502a',wall:'#2a2040'},
  coast:{g:['#e8d49a','#ddc88a','#f0dca8'],p:'#c9a868',o:'#2f8a3a',w:'#2fb4e8',wall:'#b98a5a'},plains:{g:['#86c452','#7bb84a','#92cc5e'],p:'#d8b070',o:'#c9a030',w:'#3a8ad8',wall:'#8a5a3a'},
  swamp:{g:['#35503f','#2f4a3a','#3d5c48'],p:'#6a4a2a',o:'#1f3a2a',w:'#3a7a4a',wall:'#3a2a1a'},canyon:{g:['#b8603f','#b5573a','#c4694a'],p:'#c9825a',o:'#8a3a24',w:'#d9774a',wall:'#6a2e1e'}};
 /* vẽ 1 ô. t: 0 nền,1 vật cản,2 nước,3 đường,4 cầu,5 tường nhà,6 mái nhà,7 cửa */
 function tile(g,theme,t,x,y,ts,seed){const T=TH[theme]||TH.forest,px=x*ts,py=y*ts,r=hs(x,y,seed);
  const ground=T.g[Math.floor(r*3)%3];g.fillStyle=(t===3||t===4)?T.p:ground;g.fillRect(px,py,ts,ts);
  if(t===0||t===1){g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<3;i++){const a=hs(x,y,seed+i+7);g.fillRect(px+a*ts*.9,py+hs(x,y,seed+i+9)*ts*.9,2,2)}}
  if(t===3){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(px+(r*ts*.7),py+ts*.5,3,3);g.fillRect(px+ts*.2,py+(r*ts*.6),2,2)}
  if(t===2){g.fillStyle=T.w;g.fillRect(px,py,ts,ts);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;g.beginPath();const o=(x+y)%2*4;g.moveTo(px+3,py+ts*.35+o);g.quadraticCurveTo(px+ts*.3,py+ts*.2+o,px+ts*.5,py+ts*.35+o);g.quadraticCurveTo(px+ts*.7,py+ts*.5+o,px+ts-3,py+ts*.35+o);g.stroke()}
  if(t===4){g.fillStyle='#8a5a3a';g.fillRect(px,py,ts,ts);g.fillStyle='#a8743e';for(let i=0;i<4;i++)g.fillRect(px+2,py+i*ts/4+1,ts-4,ts/4-2)}
  if(t===1){if(theme==='forest'){g.fillStyle='#5a3a1e';g.fillRect(px+ts*.42,py+ts*.55,ts*.16,ts*.4);g.fillStyle=T.o;g.beginPath();g.arc(px+ts*.5,py+ts*.42,ts*.38,0,7);g.fill();g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(px+ts*.4,py+ts*.32,ts*.14,0,7);g.fill()}
   else if(theme==='ruins'){g.fillStyle=T.o;g.fillRect(px+ts*.18,py+ts*.15,ts*.64,ts*.78);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(px+ts*.18,py+ts*.15,ts*.64,ts*.12);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(px+ts*.55,py+ts*.5,ts*.27,ts*.43)}
   else if(theme==='ice'){g.fillStyle=T.o;g.beginPath();g.moveTo(px+ts*.5,py+ts*.05);g.lineTo(px+ts*.85,py+ts*.9);g.lineTo(px+ts*.15,py+ts*.9);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(px+ts*.5,py+ts*.05);g.lineTo(px+ts*.55,py+ts*.9);g.lineTo(px+ts*.35,py+ts*.9);g.closePath();g.fill()}
   else{g.fillStyle=T.o;g.fillRect(px+ts*.2,py+ts*.08,ts*.6,ts*.86);g.fillStyle='#7a3acf';g.fillRect(px+ts*.44,py+ts*.2,ts*.12,ts*.5)}}
  if(t===5){g.fillStyle=T.wall;g.fillRect(px,py,ts,ts);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(px,py+ts*.5,ts,2);g.fillRect(px+ts*.5,py,2,ts*.5)}
  if(t===6){g.fillStyle='#b8453a';g.fillRect(px,py,ts,ts);g.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<4;i++)g.fillRect(px,py+i*ts/4,ts,2)}
  if(t===7){g.fillStyle=T.wall;g.fillRect(px,py,ts,ts);g.fillStyle='#4a2c18';g.fillRect(px+ts*.25,py+ts*.15,ts*.5,ts*.85)}}
 return{mon,chibi,tile,mix,hs,TH};
})();
