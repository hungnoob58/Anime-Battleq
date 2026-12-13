/* Chạy trong thư mục gốc repo:  node apply_gacha_patch.js
   Sửa js/rpg/rpg-mode.js (nạp module gacha, pull/gachaUI mới, phát hoạt ảnh) và sw.js (thêm asset + tăng cache). Có kiểm tra neo, lỗi thì không ghi gì. */
const fs=require('fs');
const MODE='js/rpg/rpg-mode.js',SW='sw.js';
if(!fs.existsSync('js/rpg/rpg-gacha.js')){console.error('Thiếu js/rpg/rpg-gacha.js — chép file đó vào trước.');process.exit(1)}
let s=fs.readFileSync(MODE,'utf8');
const once=(str,what)=>{const n=s.split(str).length-1;if(n!==1){console.error('Không tìm đúng 1 neo cho: '+what+' (thấy '+n+')');process.exit(1)}};
if(s.includes('RPG_GACHA')){console.log('rpg-mode.js đã được vá rồi.');process.exit(0)}

/* 1) nạp module gacha ngay sau khi parse rpg-mode.js (document.write chỉ khi trang đang tải) */
const A="const D=RPG_DATA,GT=D.gacha;let R=RPG_SAVE.load();";
once(A,'khai báo D/GT/R');
s=s.replace(A,A+`
if(typeof RPG_GACHA==='undefined'){const u='js/rpg/rpg-gacha.js';if(document.readyState==='loading')document.write('<script src="'+u+'"><\\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}
const GG=()=>typeof RPG_GACHA!=='undefined'?RPG_GACHA:null;`);

/* 2) thay pull() + gachaUI() */
const i0=s.indexOf('function pull(n){'),i1=s.indexOf('/* ---------- điều khiển UI');
if(i0<0||i1<0||i1<i0){console.error('Không tìm thấy khối pull()/gachaUI()');process.exit(1)}
const NEW=`function pull(n){const G=GG();if(!G||(R.st.ticket||0)<n)return null;R.st.ticket-=n;
 const out=G.pull(R,n);
 for(const r of out){r.isNew=!R.own.includes(r.id);if(r.isNew){R.own.push(r.id);mem(r.id)}else{const dp=G.cfg.tiers[r.t].dup;R.st.stone=(R.st.stone||0)+dp.stone;addG(dp.gold)}}
 save();return out}
function gachaUI(res){const G=GG();
 if(!G){scr('rpgG','<h2>GACHA TRIỆU HỒI</h2><div class="pn">Không tải được js/rpg/rpg-gacha.js.</div><div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div>');return}
 const C=G.cfg,TT=C.tiers,PI=C.pity,gc=R.gc,tk=R.st.ticket||0,P=GT.ticketPrice,p10=Math.round(P*10*(1-GT.tenOff)),p100=Math.round(P*100*(1-GT.tenOff));
 const nm=i=>(cfind(i)||{n:i}).n,names=k=>TT[k].pool.map(nm).join(', ');
 const bar=(lab,v,mx,col)=>\`<div class="it"><span>\${lab} <b>\${v}/\${mx}</b></span><div class="bar" style="width:55%"><i style="width:\${Math.min(100,v/mx*100)}%;background:\${col}"></i></div></div>\`;
 scr('rpgG',\`<h2>GACHA TRIỆU HỒI</h2><div class="pn"><div class="gold">Vàng: \${fmt(R.gold)} · Vé: \${tk} · Đã quay: \${gc.total||0}</div>
  \${bar('Bảo hiểm SSR+',gc.pity||0,PI.ssrHard,TT.SSR.c)}\${bar('Bảo hiểm UR',gc.pityUR||0,PI.urHard,TT.UR.c)}\${gc.upG?'<small>Lần UR tới chắc chắn là nhân vật UP.</small>':''}
  <div class="row" style="margin-top:6px"><button class="rb" data-a="buy" data-n="1" \${R.gold>=P?'':'disabled'}>MUA 1 VÉ (\${fmt(P)})</button><button class="rb" data-a="buy" data-n="10" \${R.gold>=p10?'':'disabled'}>MUA 10 VÉ (\${fmt(p10)})</button><button class="rb" data-a="buy" data-n="100" \${R.gold>=p100?'':'disabled'}>MUA 100 VÉ (\${fmt(p100)})</button></div>
  <div class="row"><button class="rb" data-a="pull" data-n="1" \${tk>=1?'':'disabled'} style="box-shadow:0 0 0 3px #ffd24a">QUAY x1</button><button class="rb" data-a="pull" data-n="10" \${tk>=10?'':'disabled'} style="box-shadow:0 0 0 3px #ffd24a">QUAY x10 (chắc chắn có SR+)</button></div></div>
 \${res?\`<div class="pn"><h3>KẾT QUẢ</h3><div class="row">\${res.map(r=>\`<div class="cd" style="box-shadow:0 0 0 3px \${TT[r.t].c}">\${portrait(r.id)}<br>\${nm(r.id)}<br><b style="color:\${TT[r.t].c}">\${r.t}</b> <small>\${r.isNew?'MỚI!':'trùng → +'+TT[r.t].dup.stone+' đá'}</small></div>\`).join('')}</div></div>\`:''}
 <div class="pn"><h3>TỈ LỆ</h3>\${C.order.map(k=>\`<div class="it"><span><b style="color:\${TT[k].c}">\${k} \${TT[k].rate}%</b>\${TT[k].up?' <small>(UP: '+TT[k].up.map(nm).join(', ')+')</small>':''}<br><small>\${names(k)}</small></span></div>\`).join('')}
  <small>Quay x10 chắc chắn có SR trở lên. Tỉ lệ SSR tăng dần từ lượt \${PI.ssrSoft}, chắc chắn SSR+ ở lượt \${PI.ssrHard}. UR chắc chắn sau \${PI.urHard} lượt; ra UR thì \${Math.round(PI.urUp*100)}% là nhân vật UP, nếu trượt thì UR kế tiếp chắc chắn là nhân vật UP. Nhân vật trùng đổi thành Đá Nâng Cấp + vàng.</small></div>
 <div class="row"><button class="rb" data-a="back">&lt; QUAY LẠI</button></div>\`)}
`;
s=s.slice(0,i0)+NEW+s.slice(i1);

/* 3) bấm QUAY → phát hoạt ảnh rồi hiện kết quả */
const C="else if(a==='pull'){gachaUI(pull(+b.dataset.n))}";
once(C,'nút quay');
s=s.replace(C,"else if(a==='pull'){const r=pull(+b.dataset.n);if(!r){gachaUI();return}GG().play(r,{name:id=>(cfind(id)||{n:id}).n,done:()=>gachaUI(r)})}");
fs.writeFileSync(MODE,s);console.log('Đã vá',MODE);

/* 4) sw.js: thêm asset + tăng phiên bản cache */
if(fs.existsSync(SW)){let w=fs.readFileSync(SW,'utf8');
 if(!w.includes('rpg-gacha.js')&&w.includes('"js/rpg/rpg-mode.js",')){w=w.replace('"js/rpg/rpg-mode.js",','"js/rpg/rpg-mode.js",\n  "js/rpg/rpg-gacha.js",');
  w=w.replace(/const V='linkclick-v(\d+)'/,(m,n)=>"const V='linkclick-v"+(+n+1)+"'");fs.writeFileSync(SW,w);console.log('Đã vá',SW)}}
