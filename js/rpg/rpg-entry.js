'use strict';
/* ===== RPG ENTRY — vào game là vào thẳng thế giới mở (ChaosWars) =====
 Trước đây bấm RPG MODE ở Hub luôn mở màn menu cũ "RPG MODE" (rpg0) rồi mới bấm "BẮT ĐẦU KHÁM PHÁ".
 File này bọc window.rpgOpen của rpg-mode.js (không sửa logic gốc):
  - Đã có đội hình  -> tự vào bản đồ (tiếp tục đúng vị trí đã lưu). Mọi menu (Đội hình, Gacha, Bản đồ, Nhiệm vụ...)
    mở từ nút MENU trong thế giới, nút QUAY LẠI sẽ trở về thế giới thay vì màn cũ.
  - Chưa có tướng   -> màn chọn tướng khởi đầu mang tên ChaosWars; chọn xong tự vào thế giới.
 Muốn xem lại màn menu cũ để debug: mở game với đuôi ?oldhome=1 */
(function(){
 const orig=window.rpgOpen;
 if(typeof orig!=='function'){console.warn('rpg-entry: chưa có rpgOpen');return}
 const old=/[?&]oldhome=1/.test(location.search);
 const goWorld=()=>{const b=document.querySelector('#rpg0 [data-a="go"]');if(b){b.click();return true}return false};
 const brand=()=>{
  const h=document.querySelector('#rpgS h2');if(h)h.textContent='ANIME BATTLE: CHAOSWARS';
  const s=document.querySelector('#rpgS small');
  if(s)s.textContent='Đại Hỗn Mang đã xé toạc đa vũ trụ. Chọn 1 anh hùng khởi đầu để bước vào Rừng Linh Hồn — các tướng khác nhận qua Cổng Triệu Hồi. Tặng kèm 3 Vé Triệu Hồi.';
  const h0=document.querySelector('#rpg0 h2');if(h0)h0.textContent='ANIME BATTLE: CHAOSWARS';
 };
 window.rpgOpen=function(){
  const r=orig.apply(this,arguments);
  try{
   const X=window.RPG_CTX;
   if(!old&&X&&X.R&&X.R.party&&X.R.party.length)goWorld();
   brand();
  }catch(e){console.warn('rpg-entry:',e)}
  return r};
 /* chọn tướng khởi đầu xong -> vào thẳng thế giới (listener này chạy SAU listener gốc của rpg-mode.js) */
 document.addEventListener('click',e=>{
  if(old)return;
  const b=e.target.closest&&e.target.closest('#rpgS [data-a="sp"]');if(!b)return;
  try{goWorld()}catch(err){console.warn('rpg-entry:',err)}
 });
 /* phím M: mở Bản đồ thế giới ngay trong game (như Genshin) */
 document.addEventListener('keydown',e=>{if((e.key==='m'||e.key==='M')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&window.RPGW&&RPGW.run&&!RPGW.pause&&window.RPG_CTX&&RPG_CTX.openMap&&!(window.RPG_STORY&&RPG_STORY.isPlaying())){const w=document.getElementById('rpgW');if(w&&w.classList.contains('on')){e.preventDefault();RPG_CTX.openMap()}}});
})();
