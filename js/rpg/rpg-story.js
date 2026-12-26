'use strict';
/* ===== RPG STORY — CỐT TRUYỆN 4 CHƯƠNG & HỘP THOẠI (ANIME BATTLE: CHAOSWARS) =====
 Khung thoại kiểu RPG: chân dung pixel + tên + chữ chạy. Chạm/Space/Enter để tiếp, nút BỎ QUA để qua cả cảnh.
 Cảnh tự phát: prologue (lần đầu vào rừng) · in_<vùng> (lần đầu bước vào vùng) · out_<vùng> (sau khi hạ boss vùng, khi bấm TIẾP TỤC).
 Trạng thái lưu ở R.story (đã xem) và R.storyQ (hàng đợi cảnh chờ). Thêm/sửa lời thoại: chỉnh bảng SCENES.
 Dòng thoại: [người nói, nội dung]. Người nói: narr (dẫn truyện) · leader (tướng dẫn đầu) · elder · shop · smith · priest · astro · guard · bounty · girl · captain · sage. {hero} = tên tướng dẫn đầu. */
const RPG_STORY=(function(){
 const WHO={narr:{n:''},leader:{n:'{hero}'},elder:{n:'Trưởng Làng Eldrin',look:'elder'},shop:{n:'Thương Nhân Lữ Hành',look:'shop'},smith:{n:'Thợ Rèn Vũ Khí',look:'npc03'},priest:{n:'Nữ Tu Sĩ Đền Thờ',look:'npc04'},
  astro:{n:'Nhà Chiêm Tinh',look:'npc05'},guard:{n:'Vệ Binh Biên Giới',look:'npc06'},bounty:{n:'Hội Trưởng Tiền Thưởng',look:'npc07'},girl:{n:'Thiếu Nữ Làng',look:'npc08'},captain:{n:'Thuyền Trưởng Bến Cảng',look:'npc09'},sage:{n:'Nhà Nghiên Cứu Quái Vật',look:'npc10'}};
 const SCENES={
  /* ---------- CHƯƠNG 1 · RỪNG LINH HỒN ---------- */
  prologue:[
   ['narr','Đêm Hỗn Mang. Bầu trời nứt toác — vô số thế giới anime va vào nhau, tan chảy thành một đại lục duy nhất: ChaosWars.'],
   ['elder','Tỉnh rồi à, {hero}? Ta là Eldrin, trưởng làng Khởi Nguyên. Cổng Triệu Hồi Đa Vũ Trụ đã mang cháu tới đây.'],
   ['leader','Đây là… đâu vậy? Cảm giác như mọi thế giới đều bị trộn vào nhau.'],
   ['elder','Đúng thế. Vết Nứt Hỗn Mang đã hợp nhất các thế giới. Quái vật tràn ra, và bốn vùng đất bị Kết Giới phong ấn bởi những kẻ trấn giữ.'],
   ['elder','Nơi này là Rừng Linh Hồn. Vua Slime Hoàng Kim đang giữ Kết Giới ở phía đông. Hạ hắn, cây cầu đá sang Thành Phố Đổ Nát sẽ mở ra.'],
   ['astro','Hi hi… ta là Nhà Chiêm Tinh. Dùng Đá Tinh Tú và Vé Triệu Hồi ở Cổng, cháu sẽ gọi được anh hùng từ khắp đa vũ trụ — từ N cho tới UR.'],
   ['elder','Hãy bắt đầu bằng vài con Slime quanh làng, rồi nhận nhiệm vụ nơi ta. Mệt thì nghỉ bên Đài Phun Nước. Lên đường nào, {hero}!']],
  out_forest:[
   ['narr','Vua Slime Hoàng Kim vỡ tan thành những mảnh vàng lấp lánh. Kết Giới trên cây cầu đá chớp sáng rồi tan biến.'],
   ['elder','Giỏi lắm! Con đường sang Thành Phố Đổ Nát đã mở. Nhưng đó mới chỉ là khởi đầu…'],
   ['leader','Cháu sẽ đi tiếp. Phải tìm cách khép Vết Nứt lại.']],
  /* ---------- CHƯƠNG 2 · THÀNH PHỐ ĐỔ NÁT ---------- */
  in_ruins:[
   ['narr','Qua cầu đá, gió mang theo mùi tro và rỉ sét. Những bức tường vỡ trải dài bất tận.'],
   ['guard','Dừng bước, lữ khách! Đây là Thành Phố Đổ Nát — thủ đô cũ sụp đổ trong đêm Hỗn Mang.'],
   ['guard','Bộ xương vẫn tuần tra, Orc và Golem cổ đại canh giữ các quảng trường. Kẻ cầm đầu là Kỵ Sĩ Tử Vong Hắc Ám, hắn giữ hẻm núi dung nham ở phía bắc.'],
   ['leader','Vậy cháu sẽ hạ hắn. Còn Cổng Dịch Chuyển kia?'],
   ['guard','Chạm vào để kích hoạt, rồi bấm A để đi lại giữa các cổng đã mở. Chúc may mắn.']],
  out_ruins:[
   ['narr','Kỵ Sĩ Tử Vong Hắc Ám quỳ xuống, thanh kiếm tím vỡ vụn. Một luồng gió lạnh buốt từ phương Tây Bắc thổi tới.'],
   ['guard','Kết Giới ở hẻm núi tuyết, phía bắc Rừng Linh Hồn, bắt đầu rung chuyển. Vùng Đất Băng đang chờ cháu.'],
   ['leader','Vậy là phải quay về rừng rồi đi lên phía bắc. May là có Cổng Dịch Chuyển.']],
  /* ---------- CHƯƠNG 3 · VÙNG ĐẤT BĂNG ---------- */
  in_ice:[
   ['narr','Gió buốt cắt da. Hồ băng phản chiếu bầu trời nứt toác. Sâu trong tuyết, một ngọn lửa đỏ rực đang bị phong ấn.'],
   ['sage','Ôi! Một người sống sót! Ta đang ghi chép quái vật vùng này… chúng bị cái lạnh ép tới phát điên.'],
   ['sage','Hỏa Ngục Ma Vương rơi xuống đây khi Vết Nứt mở ra. Băng giữ hắn lại, nhưng sức nóng làm băng nứt dần. Hắn nắm Chìa Khóa Ma Vực — thứ mở cổng Tháp Ma Vương.'],
   ['leader','Vậy cháu phải hạ hắn để lấy chìa khóa.'],
   ['sage','Cẩn thận! Và nhớ ghé tìm ta — ta thưởng hậu hĩnh cho ai lấp đầy Bách Khoa Quái!']],
  out_ice:[
   ['narr','Hỏa Ngục Ma Vương gầm lên rồi tan thành tro. Chìa Khóa Ma Vực rơi xuống nền băng, tỏa ánh tím.'],
   ['leader','Chìa Khóa Ma Vực… Hẻm dung nham phía đông đang rung lên.'],
   ['narr','Kết Giới của Tháp Ma Vương tan biến. Cuộc chiến cuối cùng đang gọi tên bạn.']],
  /* ---------- CHƯƠNG 4 · THÁP MA VƯƠNG ---------- */
  in_tower:[
   ['narr','Tháp Ma Vương — đại điện đá hắc diện thạch, sông dung nham chảy quanh. Tiếng gầm từ đỉnh tháp làm nền đá rung lên.'],
   ['astro','(giọng vang trong đầu) Các vì sao nói rằng Hắc Long Hỗn Mang chính là nguồn gốc của Vết Nứt. Hạ nó, trật tự đa vũ trụ sẽ trở lại.'],
   ['leader','Dù là rồng hay ma vương… cháu sẽ không lùi bước.']],
  /* ---------- VÙNG MỞ RỘNG (mở tự do, không Kết Giới) ---------- */
  in_coast:[
   ['narr','Gió biển mặn mòi thổi tới. Bãi cát vàng trải dài, sóng bạc đầu vỗ vào rặng dừa.'],
   ['captain','Ha ha! Lữ khách mới! Ta là thuyền trưởng bến cảng này. Cua Hoàng Đại Dương chiếm mất bến, thuyền không ra khơi được.'],
   ['leader','Ở đây không có Kết Giới chặn đường sao?'],
   ['captain','Không! Đại lục này rộng lắm, cháu cứ đi đâu tùy thích — chỉ cần đủ mạnh. Chạm vào Cổng Dịch Chuyển để mở dần bản đồ nhé!']],
  in_plains:[
   ['narr','Đồng lúa vàng rực lay trong gió. Những bù nhìn đứng lặng giữa ruộng… cho tới khi chúng quay đầu nhìn bạn.'],
   ['girl','Cẩn thận ong thợ khổng lồ! Và đừng lại gần bù nhìn khi trăng lên.'],
   ['leader','Bù nhìn mà biết đi sao?'],
   ['girl','Từ ngày Vết Nứt mở ra, cái gì cũng có thể xảy ra mà.']],
  in_swamp:[
   ['narr','Sương độc phủ kín mặt đầm. Nấm phát sáng chập chờn, ván cầu mục kêu cọt kẹt dưới chân.'],
   ['sage','Nơi này nguy hiểm hơn cháu nghĩ — ếch và rắn độc đầy rẫy. Nhớ mang thuốc hồi phục!'],
   ['leader','Cháu sẽ cẩn thận.']],
  in_canyon:[
   ['narr','Hẻm núi đỏ rực dưới nắng, những khối đá mesa cao như tháp. Tiếng vo ve của bầy bọ cạp vọng ra từ khe núi.'],
   ['guard','Dừng lại! Phía tây là cửa hẻm dung nham dẫn tới Tháp Ma Vương, nhưng Kết Giới vẫn niêm phong cho tới khi vùng băng giá được giải phóng.'],
   ['leader','Vậy cháu sẽ săn Bọ Cạp Chúa trước.']],
  out_tower:[
   ['narr','Hắc Long Hỗn Mang rống lên lần cuối, lõi đỏ tan rã. Vết Nứt trên bầu trời khép lại từng chút một.'],
   ['elder','Cháu đã làm được, {hero}. Các thế giới trở về đúng chỗ của chúng — hoặc ít nhất, giờ chúng ta có thể sống chung với nhau.'],
   ['leader','Còn rất nhiều anh hùng cháu chưa gặp… và rất nhiều bí mật chưa khám phá.'],
   ['narr','— HẾT CHƯƠNG 4 · Bạn có thể tiếp tục khám phá, lấp đầy Bách Khoa Quái và triệu hồi các anh hùng UR. —']]
 };
 let box=null,queue=[],playing=false,cur=null,idx=0,typed=0,timer=null,onDone=null;
 const C=()=>window.RPG_CTX,Rr=()=>C()&&C().R;
 const st=()=>{const R=Rr();return R?(R.story=R.story||{}):{}};
 const hero=()=>{const c=C(),R=c&&c.R;try{return R&&R.party[0]?c.cfind(R.party[0]).n:'Lữ khách'}catch(e){return'Lữ khách'}};
 const fill=t=>t.replace(/\{hero\}/g,hero());
 function css(){if(document.getElementById('cwStoryCss'))return;const s=document.createElement('style');s.id='cwStoryCss';s.textContent=
  '#cwStory{position:fixed;left:0;right:0;bottom:0;top:0;z-index:99990;display:none;font-family:inherit}'+
  '#cwStory .shade{position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(8,6,28,.82))}'+
  '#cwStory .bx{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(760px,calc(100% - 20px));min-height:112px;display:flex;gap:12px;align-items:stretch;background:linear-gradient(#1a1648,#100c34);border:3px solid #f2c14e;border-radius:12px;padding:10px 12px;box-shadow:0 0 0 3px #141824,0 8px 30px rgba(0,0,0,.6);color:#fff}'+
  '#cwStory canvas{width:84px;height:84px;flex:none;align-self:center;image-rendering:pixelated;background:radial-gradient(#3a3a8a,#1a1a4a);border:2px solid #f2c14e;border-radius:8px}'+
  '#cwStory canvas.hid{display:none}#cwStory .tx{flex:1;display:flex;flex-direction:column;min-width:0}'+
  '#cwStory .nm{color:#ffd24a;font-weight:bold;font-size:14px;margin-bottom:4px;letter-spacing:.5px}#cwStory .nm:empty{display:none}'+
  '#cwStory .ln{font-size:15px;line-height:1.5;flex:1}#cwStory .ln.nr{font-style:italic;color:#cfd6ff}'+
  '#cwStory .nx{align-self:flex-end;color:#ffd24a;font-size:13px;animation:cwb .8s infinite}@keyframes cwb{50%{transform:translateY(3px)}}'+
  '#cwStory .sk{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:10px;background:#141824cc;color:#fff;border:2px solid #f2c14e;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}'+
  '#cwStory .ch{position:absolute;top:30%;left:0;right:0;text-align:center;color:#ffd24a;font-size:20px;font-weight:bold;text-shadow:0 2px 0 #000,0 0 12px #f2c14e;opacity:0}';
  document.head.appendChild(s)}
 function mkBox(){if(box)return;css();box=document.createElement('div');box.id='cwStory';
  box.innerHTML='<div class="shade"></div><button class="sk">BỎ QUA ▶▶</button><div class="bx"><canvas width="26" height="26"></canvas><div class="tx"><div class="nm"></div><div class="ln"></div><div class="nx">▼ chạm để tiếp</div></div></div>';
  document.body.appendChild(box);
  box.addEventListener('click',e=>{if(e.target.closest('.sk'))finish();else advance()});
  document.addEventListener('keydown',e=>{if(!playing)return;if(e.key===' '||e.key==='Enter'||e.key==='z'||e.key==='Z'){e.preventDefault();e.stopPropagation();advance()}else if(e.key==='Escape'){e.stopPropagation();finish()}},true)}
 function portrait(who){const cv=box.querySelector('canvas'),g=cv.getContext('2d');g.clearRect(0,0,26,26);const H=window.RPG_HEROES;let src=null;
  if(who==='narr'){cv.classList.add('hid');return}
  if(who==='leader'){const R=Rr();if(R&&R.party[0]&&H&&H.has(R.party[0]))src=H.sprite(R.party[0])}else if(WHO[who]&&WHO[who].look&&H)src=H.npcSprite(WHO[who].look);
  if(src){cv.classList.remove('hid');g.imageSmoothingEnabled=false;g.drawImage(src,0,0)}else cv.classList.add('hid')}
 function show(){const L=cur[idx],who=L[0],tx=fill(L[1]);const nm=box.querySelector('.nm'),ln=box.querySelector('.ln');
  const w=WHO[who]||{n:''};nm.textContent=fill(w.n||'');ln.className='ln'+(who==='narr'?' nr':'');ln.textContent='';portrait(who);typed=0;clearInterval(timer);
  timer=setInterval(()=>{typed+=2;ln.textContent=tx.slice(0,typed);if(typed>=tx.length){clearInterval(timer);timer=null}},28);box._full=tx;box._ln=ln;
  box.querySelector('.nx').style.visibility='visible'}
 function advance(){if(!playing)return;if(timer){clearInterval(timer);timer=null;box._ln.textContent=box._full;return}
  idx++;if(idx>=cur.length)finish();else show()}
 function finish(){clearInterval(timer);timer=null;box.style.display='none';playing=false;const d=onDone;onDone=null;cur=null;
  if(queue.length){const n=queue.shift();setTimeout(()=>start(n.id,n.done,n.keep),30)}else{try{window.RPGW&&RPGW.resume&&RPGW.resume()}catch(e){}}
  if(d)try{d()}catch(e){console.warn(e)}}
 function start(id,done,keep){const sc=SCENES[id];if(!sc){done&&done();return}mkBox();
  try{if(window.RPGW){RPGW.pause=true;RPGW.keys={};RPGW.pad=null}}catch(e){}
  const s=st();s[id]=1;try{C().save()}catch(e){}
  cur=sc;idx=0;playing=true;onDone=done||null;box.style.display='block';show()}
 /* ---- API ---- */
 function play(id,done,keep){if(playing){queue.push({id,done,keep});return}start(id,done,keep)}
 function zoneEnter(zid){const s=st(),R0=Rr();if(R0&&(R0.kills||0)>0&&!s.prologue){s.prologue=1;s.in_forest=1}
  if(zid==='forest'&&!s.prologue){s.prologue=1;s.in_forest=1;play('prologue');return}
  const k='in_'+zid;if(SCENES[k]&&!s[k])play(k)}
 function queueOut(id){const R=Rr();if(!R||!SCENES[id])return;R.storyQ=R.storyQ||[];if(!R.storyQ.includes(id)&&!(R.story&&R.story[id]))R.storyQ.push(id);try{C().save()}catch(e){}}
 function flush(){const R=Rr();if(!R||!R.storyQ||!R.storyQ.length)return;const q=R.storyQ.splice(0);try{C().save()}catch(e){}q.forEach(id=>play(id))}
 return{play,zoneEnter,queue:queueOut,flush,SCENES,isPlaying:()=>playing}
})();
window.RPG_STORY=RPG_STORY;
