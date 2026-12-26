'use strict';
/* ===== RPG FX — hiệu ứng chiêu thức + nền sân đấu (tách riêng khỏi rpg-battle.js) =====
 Toạ độ hiệu ứng tính theo ô (tile). Sửa hiệu ứng/nền chỉ cần sửa file này. */
const RPGFX=(function(){
 const F={},rnd=Math.random,E=S=>S.fx||(S.fx=[]),PT=S=>S.pt||(S.pt=[]);
 const hs=(a,b)=>{const h=(a*73856093^b*19349663)>>>0;return(h%1000)/1000};
 const dk=(hex,k)=>{const n=parseInt(hex.slice(1),16);return'rgb('+Math.round((n>>16)*k)+','+Math.round((n>>8&255)*k)+','+Math.round((n&255)*k)+')'};
 const pos=u=>[u.rx!=null?u.rx:u.x,u.ry!=null?u.ry:u.y];
 F.add=(S,o)=>{E(S).push(Object.assign({t:0,life:.4},o))};
 F.burst=(S,x,y,col,n,sp,o)=>{o=o||{};for(let i=0;i<n;i++){const a=rnd()*6.283,v=(.4+rnd())*sp;PT(S).push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),g:o.g||0,t:0,life:.35+rnd()*.35,c:rnd()<.3?'#fff':col,s:1+rnd()*1.5,k:o.k||'sq'})}};
 F.slash=(S,t,col,ang,big)=>{const[x,y]=pos(t);F.add(S,{type:'slash',x,y,col,ang,big,life:.26});F.burst(S,x,y-.2,col,big?14:7,big?5:3)};
 F.impact=(S,t,col,a,u)=>{const[x,y]=pos(t),ang=Math.atan2((t.y-u.y)||0,(t.x-u.x)||1);S.sa=(S.sa||0)+1;
  if(a.en){F.add(S,{type:'ring',x,y,r:2.2,col,life:.5});F.add(S,{type:'flash',life:.2});F.slash(S,t,col,ang,true);F.burst(S,x,y,col,28,6)}
  else if(a.area){F.add(S,{type:'ring',x,y,r:(a.area||1)*.9+.5,col,life:.38});F.burst(S,x,y,col,14,4.5)}
  else if(u.cls==='archer'||u.cls==='mage'||(!u.cls&&a.rng>1)){F.burst(S,x,y-.2,col,10,4)}
  else F.slash(S,t,col,ang+(S.sa%2?.55:-.55),false)};
 F.proj=(S,u,t,kind,col,cb,icon)=>{const[ux,uy]=pos(u),[tx,ty]=pos(t),d=Math.hypot(tx-ux,ty-uy);F.add(S,{type:'proj',kind,col,icon,fx:ux,fy:uy-.3,tx,ty:ty-.3,x:ux,y:uy-.3,life:.2+d*.035,cb})};
 F.rain=(S,tg,icon,col,cb)=>{tg.forEach((t,i)=>{const[x,y]=pos(t),d=i*.09;F.add(S,{type:'fall',x,y,icon,col,delay:d,life:.5+d,cb:i===tg.length-1?cb:null})})};
 F.blink=(S,x,y,col)=>{F.burst(S,x,y-.3,col,12,3);F.add(S,{type:'ring',x,y,r:.8,col,life:.3})};
 F.beam=(S,x,y,col)=>{F.add(S,{type:'beam',x,y,col,life:.6});F.add(S,{type:'flash',life:.15})};
 F.heal=(S,u)=>{const[x,y]=pos(u);F.add(S,{type:'ring',x,y,r:.9,col:'#7dff9a',life:.5});F.burst(S,x,y-.3,'#7dff9a',8,.8,{up:1.4,k:'plus'})};
 F.aura=(S,u,col,kind)=>{const[x,y]=pos(u);F.add(S,{type:'aura',x,y,col,kind,life:.8})};
 F.banner=(S,u,text,col,spr)=>{F.add(S,{type:'banner',text,col,name:u.name,spr,life:.95})};
 F.update=(S,dt)=>{const L=S.fx;if(L){for(const f of L){f.t+=dt;if(f.type==='proj'){const p=Math.min(1,f.t/f.life);f.x=f.fx+(f.tx-f.fx)*p;f.y=f.fy+(f.ty-f.fy)*p;if(f.kind==='orb')PT(S).push({x:f.x,y:f.y,vx:(rnd()-.5)*.6,vy:(rnd()-.5)*.6,g:0,t:0,life:.25,c:f.col,s:1.2,k:'sq'});if(p>=1&&!f.done){f.done=1;f.cb&&f.cb()}}if(f.type==='fall'&&f.t>=f.life&&!f.done){f.done=1;F.burst(S,f.x,f.y,f.col,10,4);F.add(S,{type:'ring',x:f.x,y:f.y,r:.9,col:f.col,life:.3});f.cb&&f.cb()}}S.fx=L.filter(f=>f.t<f.life)}
  const P=S.pt;if(P){for(const p of P){p.t+=dt;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}S.pt=P.filter(p=>p.t<p.life)}};
 F.draw=(g,S,ox,oy,ts)=>{const W=g.canvas.width,H=g.canvas.height,X=x=>ox+x*ts+ts/2,Y=y=>oy+y*ts+ts/2;g.save();
  for(const f of S.fx||[]){const p=Math.min(1,f.t/f.life);g.save();
   if(f.type==='slash'){g.translate(X(f.x),Y(f.y)-ts*.2);g.rotate(f.ang);const R=ts*(f.big?.85:.55),a0=-1.1,a1=a0+2.2*Math.min(1,p*1.8);g.lineCap='round';g.globalAlpha=1-p*p;g.strokeStyle=f.col;g.lineWidth=ts*.16*(1-p*.5);g.beginPath();g.arc(0,0,R,a0,a1);g.stroke();g.strokeStyle='#fff';g.lineWidth=ts*.06;g.beginPath();g.arc(0,0,R,a0+.1,a1);g.stroke()}
   else if(f.type==='ring'){g.globalAlpha=(1-p)*.9;g.strokeStyle=f.col;g.lineWidth=ts*.1*(1-p)+2;g.beginPath();g.ellipse(X(f.x),Y(f.y)+ts*.25,ts*f.r*p+2,(ts*f.r*p+2)*.5,0,0,7);g.stroke();g.globalAlpha=(1-p)*.22;g.fillStyle=f.col;g.fill()}
   else if(f.type==='fall'){if(f.t<f.delay){g.restore();continue}const q=Math.min(1,(f.t-f.delay)/(f.life-f.delay)),x=X(f.x),yy=Y(f.y-4.5+4.5*q*q);g.globalAlpha=.3*q;g.fillStyle='#000';g.beginPath();g.ellipse(x,Y(f.y)+ts*.25,ts*.3*q,ts*.1*q,0,0,7);g.fill();g.globalAlpha=1;g.fillStyle=f.col;g.font=Math.round(ts*.6)+'px sans-serif';g.textAlign='center';g.fillText(f.icon||'✦',x,yy)}
   else if(f.type==='proj'){const cx=X(f.x),cy=Y(f.y);if(f.kind==='icon'){g.globalAlpha=.35;g.fillStyle=f.col;g.beginPath();g.arc(cx,cy,ts*.3,0,7);g.fill();g.globalAlpha=1;g.translate(cx,cy);g.rotate(f.t*10);g.font=Math.round(ts*.5)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(f.icon||'✦',0,0)}else if(f.kind==='arrow'){g.translate(cx,cy);g.rotate(Math.atan2(f.ty-f.fy,f.tx-f.fx));g.fillStyle='#e8d8b0';g.fillRect(-ts*.35,-1.5,ts*.4,3);g.fillStyle=f.col;g.beginPath();g.moveTo(ts*.12,0);g.lineTo(0,-ts*.07);g.lineTo(0,ts*.07);g.fill()}else{g.globalAlpha=.4;g.fillStyle=f.col;g.beginPath();g.arc(cx,cy,ts*.22,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,ts*.1,0,7);g.fill()}}
   else if(f.type==='beam'){const w=ts*.9*(p<.25?p/.25:1-(p-.25)/.75),x=X(f.x),yb=Y(f.y)+ts*.25;g.globalAlpha=.85*(1-p*.5);g.fillStyle=f.col;g.fillRect(x-w/2,0,w,yb);g.fillStyle='#fff';g.fillRect(x-w/5,0,w*.4,yb);g.globalAlpha=(1-p)*.6;g.beginPath();g.ellipse(x,yb,w*1.3,w*.45,0,0,7);g.fillStyle=f.col;g.fill()}
   else if(f.type==='aura'){const x=X(f.x),y=Y(f.y);g.strokeStyle=f.col;g.fillStyle=f.col;if(f.kind==='shield'){g.globalAlpha=(1-p)*.9;g.lineWidth=3;g.beginPath();for(let i=0;i<6;i++){const a=i*1.047+p*2;g.lineTo(x+Math.cos(a)*ts*.5,y-ts*.1+Math.sin(a)*ts*.5)}g.closePath();g.stroke();g.globalAlpha=(1-p)*.2;g.fill()}else{for(let i=0;i<3;i++){const q=(p+i/3)%1;g.globalAlpha=(1-q)*.9;const yy=y+ts*.2-q*ts*.9;g.beginPath();g.moveTo(x,yy-ts*.12);g.lineTo(x-ts*.14,yy+ts*.04);g.lineTo(x+ts*.14,yy+ts*.04);g.fill()}}}
   else if(f.type==='flash'){g.globalAlpha=(1-p)*.55;g.fillStyle='#fff';g.fillRect(0,0,W,H)}
   else if(f.type==='banner'){const e=p<.15?p/.15:p>.8?(1-p)/.2:1,bh=ts*1.1,by=H*.34,slide=(1-Math.min(1,p/.2))*W*.3;g.globalAlpha=.5*e;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=.93*e;g.fillStyle='#0d0a33';g.fillRect(0,by,W,bh);g.fillStyle=f.col;g.fillRect(0,by,W,4);g.fillRect(0,by+bh-4,W,4);g.globalAlpha=.25*e;g.fillStyle='#fff';for(let i=0;i<10;i++){const yy=by+hs(i,7)*bh,ll=W*.3*hs(i,3)+30,xx=((f.t*W*1.6)+hs(i,9)*W)%(W+ll)-ll;g.fillRect(xx,yy,ll,2)}g.globalAlpha=e;if(f.spr)f.spr(g,W*.16-slide,by+bh+ts*.35,ts*2.3);g.textAlign='left';g.lineWidth=5;g.strokeStyle='#000';g.fillStyle='#ffd24a';g.font='bold '+Math.round(ts*.42)+'px sans-serif';g.strokeText(f.text,W*.3+slide,by+bh*.66);g.fillText(f.text,W*.3+slide,by+bh*.66);g.font='bold '+Math.round(ts*.2)+'px sans-serif';g.fillStyle='#fff';g.fillText(f.name,W*.3+slide,by+bh*.3)}
   g.restore()}
  for(const q of S.pt||[]){const p=q.t/q.life;g.globalAlpha=1-p;g.fillStyle=q.c;const s=Math.max(2,ts*.05*q.s);if(q.k==='plus'){g.font='bold '+Math.round(ts*.24)+'px sans-serif';g.textAlign='center';g.fillText('+',X(q.x),Y(q.y))}else g.fillRect(X(q.x)-s/2,Y(q.y)-s/2,s,s)}
  g.restore()};
 /* nền sân đấu: trời + núi xa + mặt đất + hạt khí quyển + lưới ô mờ */
 const SKY={forest:['#7ec8f0','#d8f1ff'],ruins:['#8b7fa8','#e0c8c4'],ice:['#a9d4f5','#f4faff'],tower:['#150c28','#7a2a38'],coast:['#5ec4f2','#fdf0c8'],plains:['#8ad0f4','#fff4d0'],swamp:['#3a5a4a','#a8c89a'],canyon:['#e8a070','#ffd8a8']},MTN={forest:'#6fae8a',ruins:'#6d6385',ice:'#c9def2',tower:'#2a1238',coast:'#3aa0c8',plains:'#9ac06a',swamp:'#2a4a3a',canyon:'#8f4128'};
 F.arena=(g,W,H,theme,TH,t,ox,oy,ts,COLS,ROWS,phase)=>{const sk=SKY[theme]||SKY.forest,hz=Math.floor(oy+ts*.2);
  let gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,sk[0]);gr.addColorStop(1,sk[1]);g.fillStyle=gr;g.fillRect(0,0,W,hz);
  g.fillStyle=MTN[theme]||MTN.forest;g.beginPath();g.moveTo(0,hz);for(let x=0;x<=W;x+=24)g.lineTo(x,hz-ts*(.3+.5*Math.abs(Math.sin(x*.011+1)))*(.6+.4*Math.sin(x*.003)));g.lineTo(W,hz);g.fill();
  gr=g.createLinearGradient(0,hz,0,H);gr.addColorStop(0,TH.g[2]);gr.addColorStop(1,dk(TH.g[1],.62));g.fillStyle=gr;g.fillRect(0,hz,W,H-hz);
  if(theme==='tower'){g.globalAlpha=.28;g.fillStyle='#d4502a';g.fillRect(0,hz-8,W,16);g.globalAlpha=1}
  for(let i=0;i<150;i++){const x=hs(i,1)*W,y=hz+4+hs(i,2)*(H-hz-4),s=2+Math.floor(hs(i,3)*3)*ts/40;g.globalAlpha=.45;g.fillStyle=i%3?TH.g[0]:dk(TH.g[1],.8);g.fillRect(x,y,s*2,s);if(theme==='forest'&&i%5===0){g.fillStyle=dk(TH.g[1],.7);g.fillRect(x,y-s*1.5,s*.6,s*1.5);g.fillRect(x+s*1.5,y-s*1.2,s*.6,s*1.2)}}
  g.globalAlpha=.25;g.fillStyle='#000';g.fillRect(ox-6,oy-6,ts*COLS+12,ts*ROWS+12);
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const px=ox+x*ts,py=oy+y*ts;g.globalAlpha=.32;g.fillStyle=TH.g[(x+y)%2];g.fillRect(px,py,ts,ts);g.globalAlpha=x<=2?(phase==='place'?.24:.1):x>=6?.1:0;g.fillStyle=x<=2?'#3c8cff':'#ff4646';if(g.globalAlpha)g.fillRect(px,py,ts,ts);g.globalAlpha=.13;g.strokeStyle='#000';g.strokeRect(px+.5,py+.5,ts-1,ts-1)}
  if(phase==='place'){g.globalAlpha=.9;g.fillStyle='#fff';g.font='bold '+Math.max(10,Math.round(ts*.15))+'px sans-serif';g.textAlign='center';g.strokeStyle='#000';g.lineWidth=3;[[2,'TIỀN TUYẾN'],[1,'TRUNG'],[0,'HẬU TUYẾN']].forEach(([c,s])=>{const tx=ox+c*ts+ts/2,ty=oy+ROWS*ts+Math.max(14,ts*.2);g.strokeText(s,tx,ty);g.fillText(s,tx,ty)})}
  g.globalAlpha=.8;if(theme==='ice'||theme==='tower'){g.fillStyle=theme==='ice'?'#fff':'#ff9a3a';for(let i=0;i<40;i++){const up=theme==='tower'?-1:1,x=(hs(i,4)*W+Math.sin(t+i)*12)%W,y=((hs(i,5)*H+up*t*(theme==='ice'?35:25))%H+H)%H;g.fillRect(x,y,2,2)}}
  g.globalAlpha=1};
 return F})();
