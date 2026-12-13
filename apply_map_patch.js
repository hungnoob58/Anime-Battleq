/* Chạy trong thư mục gốc repo:  node apply_map_patch.js   (sau khi đã chép js/rpg/rpg-tiles.js)
   Vá js/rpg/rpg-world.js: nạp bộ tile mới, bake/animation tile, rương+cổng bằng sprite, sông/dung nham cho vùng Băng & Tháp, đài phun + bảng chỉ đường ở làng. Sai neo thì không ghi gì. */
const fs=require('fs');const F='js/rpg/rpg-world.js';
if(!fs.existsSync('js/rpg/rpg-tiles.js')){console.error('Thiếu js/rpg/rpg-tiles.js');process.exit(1)}
let s=fs.readFileSync(F,'utf8');if(s.includes('RPGTiles')){console.log('rpg-world.js đã được vá rồi.');process.exit(0)}
const once=(a,w)=>{const n=s.split(a).length-1;if(n!==1){console.error('Neo "'+w+'" thấy '+n+' lần, cần đúng 1');process.exit(1)}};
const rep=(a,b,w)=>{once(a,w);s=s.replace(a,()=>b)};
rep("const RPGW=(function(){","if(typeof RPGTiles==='undefined'){const u='js/rpg/rpg-tiles.js';if(document.readyState==='loading')document.write('<script src=\"'+u+'\"><\\/script>');else{const e=document.createElement('script');e.src=u;document.head.appendChild(e)}}\nconst RPGW=(function(){",'mở đầu RPGW');
rep("const BLOCK={1:1,2:1,5:1,6:1};","const BLOCK={1:1,2:1,5:1,6:1,8:1,9:1};",'BLOCK');
rep("if(z.theme==='forest'){for(let y=1;y<h-1;y++){T[y][rx]=2;T[y][rx+1]=2}}","if(z.theme!=='ruins'){for(let y=1;y<h-1;y++){T[y][rx]=2;T[y][rx+1]=2}}",'sông');
rep("if(T[Y][X]===2&&z.theme==='forest')T[Y][X]=4;","if(T[Y][X]===2&&z.theme!=='ruins')T[Y][X]=4;",'cầu');
rep("house(3,sy-6);house(9,sy-6);house(9,sy+4);","house(3,sy-6);house(9,sy-6);house(9,sy+4);T[sy-2][8]=8;T[sy-1][4]=9;",'nhà làng');
rep("function bake(z,m,ts){","function bake(z,m,ts){if(typeof RPGTiles!=='undefined')return RPGTiles.bake(z,m,ts);",'bake');
rep("W.cam={ox,oy};g.drawImage(W.bk,ox,oy);","W.cam={ox,oy};g.drawImage(W.bk,ox,oy);if(typeof RPGTiles!=='undefined')RPGTiles.anim(g,W,ox,oy);",'draw nền');
rep("W.ts=Math.max(30,Math.min(60,Math.floor(Math.min(cv.width/14,cv.height/9))));","W.ts=(typeof RPGTiles!=='undefined')?RPGTiles.pickTs(cv.width,cv.height):Math.max(30,Math.min(60,Math.floor(Math.min(cv.width/14,cv.height/9))));",'cỡ ô');
const blk=(a,b,nw,w)=>{const i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<0||j<i){console.error('Không thấy khối '+w);process.exit(1)}s=s.slice(0,i)+nw+'\n   '+s.slice(j)};
blk("else if(o.t==='chest'){","else if(o.t==='mob'){","else if(o.t==='chest'){if(typeof RPGTiles!=='undefined')RPGTiles.chest(g,!!RPGW.R.opened[o.id],X,Y,ts,t)}",'rương');
blk("else if(o.t==='gate'){","else if(o.t==='pl'){","else if(o.t==='gate'){const lock=!o.back&&!RPGW.R.zone[W.z.id].clear;if(typeof RPGTiles!=='undefined')RPGTiles.portal(g,!lock,X,Y,ts,t);g.fillStyle='#fff';g.font='bold '+Math.round(ts*.2)+'px sans-serif';g.textAlign='center';g.fillText(lock?'KHÓA':(o.back?'◄':'►'),X+ts/2,Y-ts*.12)}",'cổng');
fs.writeFileSync(F,s);console.log('Đã vá',F);
if(fs.existsSync('sw.js')){let w=fs.readFileSync('sw.js','utf8');if(!w.includes('rpg-tiles.js')&&w.includes('"js/rpg/rpg-world.js",')){w=w.replace('"js/rpg/rpg-world.js",','"js/rpg/rpg-world.js",\n  "js/rpg/rpg-tiles.js",').replace(/const V='linkclick-v(\d+)'/,(m,n)=>"const V='linkclick-v"+(+n+1)+"'");fs.writeFileSync('sw.js',w);console.log('Đã vá sw.js')}}
