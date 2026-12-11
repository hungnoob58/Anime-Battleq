'use strict';
/* ===== CHEAT: bảng nhập mã =====
 PC: gõ chữ "code" (khi đang ở màn hình menu, không phải lúc đánh nhau).
 Điện thoại: dùng ngón tay vẽ chữ W trên màn hình (cũng dùng được bằng chuột kéo).
 Mã "Shido" = đầy tiền RPG (để mua vé Gacha). */
(function(){
 const inMenu=()=>!!document.querySelector('.scr.on');
 let box=null;
 function msg(t,c){const m=document.getElementById('rpgCodeMsg');if(m){m.textContent=t;m.style.color=c||'#cfc4ff'}}
 function close(){if(box){box.remove();box=null}}
 function submit(){const v=(document.getElementById('rpgCodeIn').value||'').trim().toLowerCase();
  if(v==='shido'){const d=RPG_SAVE.load();d.gold=RPG_DATA.goldCap;RPG_SAVE.save(d);if(window.rpgReload)rpgReload();msg('Đã nạp đầy tiền! Vào GACHA để mua vé.','#5adf6a')}
  else msg(v?'Mã không đúng':'Hãy nhập mã','#ff7a7a')}
 function open(){if(box){const i=box.querySelector('input');if(i)i.focus();return}
  box=document.createElement('div');box.id='rpgCode';box.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.65)';
  box.innerHTML='<div style="background:#0d0a33;box-shadow:0 0 0 3px #ffd24a,6px 6px 0 3px #02010c;padding:16px;color:#cfc4ff;width:min(340px,90vw);text-align:center;font-family:sans-serif"><div style="color:#ffd24a;font-weight:700;margin-bottom:8px">BẢNG NHẬP MÃ</div><input id="rpgCodeIn" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập mã..." style="width:100%;box-sizing:border-box;padding:9px;font-size:16px;background:#1a1450;border:2px solid #4535b0;color:#fff;text-align:center"><div id="rpgCodeMsg" style="min-height:20px;margin:8px 0;font-size:13px"></div><button id="rpgCodeOk" style="padding:8px 14px;font-weight:700;margin-right:6px">XÁC NHẬN</button><button id="rpgCodeX" style="padding:8px 14px;font-weight:700">ĐÓNG</button></div>';
  document.body.appendChild(box);const inp=box.querySelector('input');
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')submit();if(e.key==='Escape')close()});
  inp.addEventListener('keyup',e=>e.stopPropagation());
  box.querySelector('#rpgCodeOk').onclick=submit;box.querySelector('#rpgCodeX').onclick=close;setTimeout(()=>inp.focus(),30)}
 window.rpgCodeOpen=open;
 /* PC: gõ "code" */
 let buf='',tm=0;
 document.addEventListener('keydown',e=>{if(box||!inMenu())return;const t=(e.target&&e.target.tagName)||'';if(/^(INPUT|TEXTAREA|SELECT)$/.test(t)||e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey)return;
  clearTimeout(tm);buf=(buf+e.key.toLowerCase()).slice(-4);tm=setTimeout(()=>{buf=''},1800);if(buf==='code'){buf='';open()}});
 /* Điện thoại / chuột: vẽ chữ W */
 function isW(p){if(p.length<12)return false;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
  const w=x1-x0,h=y1-y0;if(w<110||h<60||w<h*.8)return false;const th=h*.4;let dirs='',dir=0,hi=p[0][1],lo=p[0][1];
  for(const q of p){const y=q[1];if(dir===0){if(y>hi)hi=y;if(y<lo)lo=y;if(y-lo>th){dir=1;dirs+='D';hi=y}else if(hi-y>th){dir=-1;dirs+='U';lo=y}}
   else if(dir===1){if(y>hi)hi=y;else if(hi-y>th){dir=-1;dirs+='U';lo=y}}else{if(y<lo)lo=y;else if(y-lo>th){dir=1;dirs+='D';hi=y}}}
  return dirs==='DUDU'&&(p[p.length-1][0]-p[0][0])>w*.6}
 let pts=null;
 const begin=(x,y)=>{pts=(!box&&inMenu())?[[x,y]]:null},add=(x,y)=>{if(pts)pts.push([x,y])},fin=()=>{if(pts&&isW(pts))open();pts=null};
 document.addEventListener('touchstart',e=>{if(e.touches.length===1)begin(e.touches[0].clientX,e.touches[0].clientY);else pts=null},{passive:true});
 document.addEventListener('touchmove',e=>{if(e.touches.length===1)add(e.touches[0].clientX,e.touches[0].clientY);else pts=null},{passive:true});
 document.addEventListener('touchend',fin,{passive:true});document.addEventListener('touchcancel',()=>{pts=null},{passive:true});
 document.addEventListener('mousedown',e=>{if(e.button===0)begin(e.clientX,e.clientY)});document.addEventListener('mousemove',e=>{if(e.buttons&1)add(e.clientX,e.clientY)});document.addEventListener('mouseup',fin);
})();
