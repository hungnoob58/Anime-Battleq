'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const ORIG_HTML = path.join(ROOT, 'index.html');
const BAK_HTML = path.join(ROOT, 'index.html.bak');

if (!fs.existsSync(BAK_HTML)) {
  if (!fs.existsSync(ORIG_HTML)) {
    throw new Error('Không tìm thấy index.html hoặc index.html.bak');
  }
  fs.copyFileSync(ORIG_HTML, BAK_HTML);
  console.log('Đã tạo sao lưu index.html.bak');
}

const raw = fs.readFileSync(BAK_HTML, 'utf8');
const lines = raw.split(/\r?\n/);
if (lines.length !== 1935) {
  throw new Error(`Số dòng không khớp (dự kiến 1935, thực tế ${lines.length})`);
}

const extractedAssets = [];

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function writeAsset(relPath, base64Str) {
  const fullPath = path.join(ROOT, relPath);
  ensureDir(fullPath);
  const buf = Buffer.from(base64Str, 'base64');
  if (buf.length === 0) {
    throw new Error(`Asset rỗng: ${relPath}`);
  }
  fs.writeFileSync(fullPath, buf);
  extractedAssets.push(relPath.replace(/\\/g, '/'));
  return relPath.replace(/\\/g, '/');
}

function sliceLines(start1, end1) {
  return lines.slice(start1 - 1, end1).join('\n');
}

function replaceExact(src, target, replacement, label) {
  const idx = src.indexOf(target);
  if (idx === -1) {
    throw new Error(`Không tìm thấy chuỗi mục tiêu: ${label}`);
  }
  if (src.indexOf(target, idx + 1) !== -1) {
    throw new Error(`Chuỗi mục tiêu xuất hiện nhiều hơn 1 lần: ${label}`);
  }
  return src.slice(0, idx) + replacement + src.slice(idx + target.length);
}

function slugifyStage(name) {
  const map = {
    "Nobita's Room": 'nobitas_room',
    'Empty Lot': 'empty_lot',
    'School': 'school',
    'Future City': 'future_city',
    'Aincrad': 'aincrad',
    'Alfheim Online': 'alfheim_online',
    'GGO': 'ggo',
    'Underworld': 'underworld',
    'Thành Phố Shido': 'thanh_pho_shido',
    'Khu Dân Cư Tenguu': 'khu_dan_cu_tenguu',
    'Trường Raizen': 'truong_raizen',
    'Bờ Sông Shido': 'bo_song_shido',
    'Time Photo Studio': 'time_photo_studio',
    'City Street': 'city_street',
    'Memory Dimension': 'memory_dimension',
    'Old Town': 'old_town',
    'Rooftop': 'rooftop',
    'Future Lab': 'future_lab',
    'Trường Chú Thuật Tokyo': 'truong_chu_thuat_tokyo',
    'Khu Phố Shinjuku': 'khu_pho_shinjuku',
    'Đền Thờ': 'den_tho',
    'Thành Phố Ban Đêm': 'thanh_pho_ban_dem',
  };
  if (!map[name]) {
    throw new Error(`Chưa định nghĩa slug cho stage: ${name}`);
  }
  return map[name];
}

// 1. Extract HTML/CSS + Font (lines 1..227)
let htmlHeadAndBody = sliceLines(1, 227);
const fontRe = /url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/;
const fontMatch = htmlHeadAndBody.match(fontRe);
if (!fontMatch) throw new Error('Không tìm thấy font PS2P base64');
const fontPath = writeAsset('assets/fonts/ps2p.woff2', fontMatch[1]);
htmlHeadAndBody = htmlHeadAndBody.replace(fontRe, `url('${fontPath}')`);

const newIndexHtml =
  htmlHeadAndBody +
  '\n' +
  [
    '<script src="js/audio.js"></script>',
    '<script src="js/characters.js"></script>',
    '<script src="js/stages.js"></script>',
    '<script src="js/effects.js"></script>',
    '<script src="js/engine.js"></script>',
  ].join('\n') +
  '\n</body></html>\n';

// 2. Build js/audio.js
let coreAndSfx = sliceLines(229, 235);
coreAndSfx += `\nconst mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};`;
coreAndSfx = replaceExact(
  coreAndSfx,
  'function sfx(f,d=.08,t=\'square\',v=.1,sl=0){if(!S.vol)return;',
  'function sfx(f,d=.08,t=\'square\',v=.1,sl=0){if(!S.vol||(typeof RE!==\'undefined\'&&RE.mute))return;',
  'sfx RE.mute guard'
);

let musicBlock = sliceLines(1204, 1223);
musicBlock = musicBlock.replace(
  /const MUS=\{([^}]+)\};/,
  (full, inner) => {
    const out = {};
    const entryRe = /(\w+):'([A-Za-z0-9+/=]+)'/g;
    let m;
    while ((m = entryRe.exec(inner)) !== null) {
      out[m[1]] = writeAsset(`assets/audio/${m[1]}.mp3`, m[2]);
    }
    if (Object.keys(out).length !== 11) {
      throw new Error(`Số track MUS không khớp: ${Object.keys(out).length}`);
    }
    return `const MUS=${JSON.stringify(out)};`;
  }
);
musicBlock = replaceExact(
  musicBlock,
  "const b2u=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))};\n",
  '',
  'remove b2u'
);
musicBlock = replaceExact(
  musicBlock,
  "function mtrack(k){if(!MA[k]){const a=new Audio(b2u(MUS[k]));a.loop=true;a.preload='auto';MA[k]=a;\n try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const sr=AC.createMediaElementSource(a),n=AC.createGain();sr.connect(n);n.connect(AC.destination);a._g=n}catch(e){}}return MA[k]}",
  "function mtrack(k){if(!MA[k]){const a=new Audio(MUS[k]);a.loop=true;a.preload='auto';MA[k]=a;\n if(/^https?:$/.test(location.protocol)){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const sr=AC.createMediaElementSource(a),n=AC.createGain();sr.connect(n);n.connect(AC.destination);a._g=n}catch(e){}}}return MA[k]}",
  'mtrack file:// audio fallback'
);

const audioJs = coreAndSfx + '\n\n' + musicBlock + '\n';

// 3. Build js/characters.js
let mvLinkClick = sliceLines(237, 280);
let mvDora = sliceLines(285, 310);
let mvSao = sliceLines(312, 333);
let sprSection = sliceLines(358, 386);

// Remove mkC from sprSection (moved to audio.js)
sprSection = replaceExact(
  sprSection,
  "const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};\n",
  '',
  'remove duplicate mkC'
);

// Extract SPD base64 images
const mimeToExt = { 'image/png': 'png', 'image/jpeg': 'jpg' };
let spdCount = 0;
sprSection = sprSection.replace(
  /(\b[a-z]+):\{a:'data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)',p:'data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)'\}/g,
  (_, id, ma, ba, mp, bp) => {
    spdCount += 2;
    const pa = writeAsset(`assets/sprites/${id}_atlas.${mimeToExt[ma]}`, ba);
    const pp = writeAsset(`assets/portraits/${id}.${mimeToExt[mp]}`, bp);
    return `${id}:{a:'${pa}',p:'${pp}'}`;
  }
);
sprSection = sprSection.replace(
  /SPD\.([a-z]+)=\{a:'data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)',p:'data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)',/g,
  (_, id, ma, ba, mp, bp) => {
    spdCount += 2;
    const pa = writeAsset(`assets/sprites/${id}_atlas.${mimeToExt[ma]}`, ba);
    const pp = writeAsset(`assets/portraits/${id}.${mimeToExt[mp]}`, bp);
    return `SPD.${id}={a:'${pa}',p:'${pp}',`;
  }
);
if (spdCount !== 18) {
  throw new Error(`Số ảnh SPD trích xuất không khớp: ${spdCount}`);
}

let dalChars = sliceLines(630, 673);
const dalFileMap = {
  tohka: 'assets/sprites/tohka_normal.png',
  tohka_x: 'assets/sprites/tohka_ultimate.png',
  kurumi: 'assets/sprites/kurumi.png',
};
let dalCount = 0;
dalChars = dalChars.replace(
  /const DALIMG=\{([^}]+)\},DALPOR=\{([^}]+)\};/,
  (_, imgs, pors) => {
    const outImg = {};
    const outPor = {};
    const reImg = /([a-z_]+):'data:image\/png;base64,([A-Za-z0-9+/=]+)'/g;
    let m;
    while ((m = reImg.exec(imgs)) !== null) {
      dalCount++;
      outImg[m[1]] = writeAsset(dalFileMap[m[1]], m[2]);
    }
    const rePor = /([a-z_]+):'data:image\/png;base64,([A-Za-z0-9+/=]+)'/g;
    while ((m = rePor.exec(pors)) !== null) {
      dalCount++;
      outPor[m[1]] = writeAsset(`assets/portraits/${m[1]}.png`, m[2]);
    }
    return `const DALIMG=${JSON.stringify(outImg)},DALPOR=${JSON.stringify(outPor)};`;
  }
);
if (dalCount !== 6) {
  throw new Error(`Số ảnh DALIMG/DALPOR không khớp: ${dalCount}`);
}

let jkChars = sliceLines(675, 695);
let jkaBgObj = null;
jkChars = jkChars.replace(
  /const JKA=(\{.+?\});/,
  (_, jsonStr) => {
    const jka = JSON.parse(jsonStr);
    const newJka = { atlas: {}, por: {} };
    for (const id of Object.keys(jka.atlas)) {
      const b64 = jka.atlas[id].replace(/^data:image\/png;base64,/, '');
      newJka.atlas[id] = writeAsset(`assets/sprites/${id}_atlas.png`, b64);
    }
    for (const id of Object.keys(jka.por)) {
      const b64 = jka.por[id].replace(/^data:image\/png;base64,/, '');
      newJka.por[id] = writeAsset(`assets/portraits/${id}.png`, b64);
    }
    jkaBgObj = jka.bg;
    return `const JKA=${JSON.stringify(newJka)};`;
  }
);
if (!jkaBgObj || Object.keys(jkaBgObj).length !== 4) {
  throw new Error('Không trích xuất được JKA.bg');
}

const mvJjk = sliceLines(842, 846);
const jjkSpriteLoader = sliceLines(848, 848);
const bioBlock = sliceLines(1466, 1480);

const charactersJs =
  "'use strict';\n" +
  [mvLinkClick, mvDora, mvSao, sprSection, dalChars, jkChars, mvJjk, jjkSpriteLoader, bioBlock].join('\n\n') +
  '\n';

// 4. Build js/stages.js
let newBgLines = sliceLines(282, 284);
let newBgCount = 0;
newBgLines = newBgLines.replace(/"([^"]+)": "([A-Za-z0-9+/=]{200,})"/g, (_, name, b64) => {
  newBgCount++;
  const p = writeAsset(`assets/stages/${slugifyStage(name)}.jpg`, b64);
  return `${JSON.stringify(name)}: ${JSON.stringify(p)}`;
});
if (newBgCount !== 8) {
  throw new Error(`Số nền NEWBG không khớp: ${newBgCount}`);
}

let stageCore = sliceLines(584, 629);
let stageBgCount = 0;
stageCore = stageCore.replace(/"([^"]+)":"([A-Za-z0-9+/=]{200,})"/g, (_, name, b64) => {
  stageBgCount++;
  const p = writeAsset(`assets/stages/${slugifyStage(name)}.jpg`, b64);
  return `${JSON.stringify(name)}:${JSON.stringify(p)}`;
});
stageCore = stageCore.replace(/"([^"]+)": "([A-Za-z0-9+/=]{200,})"/g, (_, name, b64) => {
  stageBgCount++;
  const p = writeAsset(`assets/stages/${slugifyStage(name)}.jpg`, b64);
  return `${JSON.stringify(name)}: ${JSON.stringify(p)}`;
});
if (stageBgCount !== 10) {
  throw new Error(`Số nền DALBG/BGD không khớp: ${stageBgCount}`);
}

const jkaBgOut = {};
for (const name of Object.keys(jkaBgObj)) {
  jkaBgOut[name] = writeAsset(`assets/stages/${slugifyStage(name)}.jpg`, jkaBgObj[name]);
}

stageCore = replaceExact(
  stageCore,
  "Object.assign(BGD,NEWBG);Object.assign(BGD,DALBG);const BGI={};for(const k in BGD){const im=new Image();im.src='data:image/jpeg;base64,'+BGD[k];BGI[k]=im}",
  `const JKABG=${JSON.stringify(jkaBgOut)};Object.assign(BGD,NEWBG,DALBG,JKABG);const BGI={};for(const k in BGD){const im=new Image();im.src=BGD[k];BGI[k]=im}`,
  'BGD/BGI loader'
);

const dalStagesLayers = sliceLines(983, 1000);

const stagesJs =
  "'use strict';\n" +
  [newBgLines, stageCore, dalStagesLayers].join('\n\n') +
  '\n';

// 5. Build js/effects.js
const saoFxBlock = sliceLines(334, 356);
let skillVfxBlock = sliceLines(388, 582);

const fxc1Re = /im\.src='data:image\/png;base64,([A-Za-z0-9+/=]+)'/;
const fxc1Match = skillVfxBlock.match(fxc1Re);
if (!fxc1Match) throw new Error('Không tìm thấy FXC base64');
const fxc1Path = writeAsset('assets/fx/fx_sheet1.png', fxc1Match[1]);
skillVfxBlock = skillVfxBlock.replace(fxc1Re, `im.src='${fxc1Path}'`);

const fxc2Re = /FXC2\.src='data:image\/png;base64,([A-Za-z0-9+/=]+)'/;
const fxc2Match = skillVfxBlock.match(fxc2Re);
if (!fxc2Match) throw new Error('Không tìm thấy FXC2 base64');
const fxc2Path = writeAsset('assets/fx/fx_sheet2.png', fxc2Match[1]);
skillVfxBlock = skillVfxBlock.replace(fxc2Re, `FXC2.src='${fxc2Path}'`);

let jjkFxBlock = sliceLines(697, 841);
let jkImgCount = 0;
jjkFxBlock = jjkFxBlock.replace(
  /\['(frog|nue)','([A-Za-z0-9+/=]{200,})'\]/g,
  (_, k, b64) => {
    jkImgCount++;
    const p = writeAsset(`assets/sprites/jk_${k}.png`, b64);
    return `['${k}','${p}']`;
  }
);
if (jkImgCount !== 2) throw new Error(`Số ảnh JK_IMG không khớp: ${jkImgCount}`);
jjkFxBlock = replaceExact(
  jjkFxBlock,
  "im.src='data:image/png;base64,'+v;",
  'im.src=v;',
  'JK_IMG src'
);

const dalEvBlock = sliceLines(855, 877);
let dalFxDrawBlock = sliceLines(885, 981);
let dalFxiCount = 0;
dalFxDrawBlock = dalFxDrawBlock.replace(
  /(\w+):'data:image\/png;base64,([A-Za-z0-9+/=]+)'/g,
  (_, k, b64) => {
    dalFxiCount++;
    const p = writeAsset(`assets/fx/dal_${k}.png`, b64);
    return `${k}:'${p}'`;
  }
);
dalFxDrawBlock = dalFxDrawBlock.replace(
  /i\.src='data:image\/png;base64,([A-Za-z0-9+/=]+)';DALFXI\.(\w+)=i/g,
  (_, b64, k) => {
    dalFxiCount++;
    const p = writeAsset(`assets/fx/dal_${k}.png`, b64);
    return `i.src='${p}';DALFXI.${k}=i`;
  }
);
if (dalFxiCount !== 8) throw new Error(`Số ảnh DALFXI không khớp: ${dalFxiCount}`);

// Preview simulator (PV + FX) isolated in closure so internal glow/slash/loop don't shadow game globals
const pvDefsBlock = sliceLines(1482, 1655);
const pvLoopBlock = sliceLines(1685, 1734);
const pvIsolatedBlock =
  'const {EVD,FXD,HEX,plan,descOf,PV,FX,pvStartLoop}=(()=>{\n' +
  pvDefsBlock +
  '\n' +
  pvLoopBlock +
  '\nreturn {EVD,FXD,HEX,plan,descOf,PV,FX,pvStartLoop:startLoop};\n})();';

const effectsJs =
  "'use strict';\n" +
  [saoFxBlock, skillVfxBlock, jjkFxBlock, dalEvBlock, dalFxDrawBlock, pvIsolatedBlock].join('\n\n') +
  '\n';

// 6. Build js/engine.js
const xformBlock = sliceLines(849, 853);
const enUpBlock = sliceLines(878, 884);
const inputCombatRenderBlock = sliceLines(1002, 1201);
let flowUiHubBlock = sliceLines(1224, 1420);

flowUiHubBlock = replaceExact(
  flowUiHubBlock,
  'else{b.style.backgroundImage=BGD[it.n]?`linear-gradient(#0003,#0008),url(data:image/jpeg;base64,${BGD[it.n]})`:`linear-gradient(${it.sky[0]},${it.sky[1]})`;',
  'else{b.style.backgroundImage=BGD[it.n]?`linear-gradient(#0003,#0008),url(${BGD[it.n]})`:`linear-gradient(${it.sky[0]},${it.sky[1]})`;',
  'buildSel stage bg'
);
flowUiHubBlock = replaceExact(
  flowUiHubBlock,
  "$(\'#pvst\').style.backgroundImage=BGD[it.n]?`url(data:image/jpeg;base64,${BGD[it.n]})`:`linear-gradient(${it.sky[0]},${it.sky[1]})`",
  "$(\'#pvst\').style.backgroundImage=BGD[it.n]?`url(${BGD[it.n]})`:`linear-gradient(${it.sky[0]},${it.sky[1]})`",
  'selArm stage bg'
);
flowUiHubBlock = replaceExact(
  flowUiHubBlock,
  'url(data:image/jpeg;base64,${BGD[st.n]})',
  'url(${BGD[st.n]})',
  'panel stage bg'
);

const changelogBlock = sliceLines(1421, 1425) + '\n' + sliceLines(1427, 1464);
const reEngineBlock = replaceExact(
  sliceLines(1657, 1683),
  'const _sfx=sfx;sfx=function(...a){if(RE.mute)return;return _sfx.apply(this,a)};\n',
  '',
  'remove _sfx monkeypatch'
);

let v51UiBlock = sliceLines(1735, 1764);
v51UiBlock = replaceExact(v51UiBlock, 'startLoop()', 'pvStartLoop()', 'cdOpen pvStartLoop');

let loopIntroTierBlock = sliceLines(1767, 1934);
const introvRe = /const INTROV='([A-Za-z0-9+/=]{200,})';/;
const introvMatch = loopIntroTierBlock.match(introvRe);
if (!introvMatch) throw new Error('Không tìm thấy INTROV base64');
const introvPath = writeAsset('assets/video/intro.mp4', introvMatch[1]);
loopIntroTierBlock = loopIntroTierBlock.replace(introvRe, `const INTROV='${introvPath}';`);

loopIntroTierBlock = replaceExact(
  loopIntroTierBlock,
  "const setSrc=()=>{started=false;try{if(mode===0)v.src='data:video/mp4;base64,'+INTROV;else{const b=atob(INTROV),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);v.src=URL.createObjectURL(new Blob([u],{type:'video/mp4'}))}}catch(e){return false}try{v.load()}catch(e){return false}return true};",
  'const setSrc=()=>{started=false;try{v.src=INTROV}catch(e){return false}try{v.load()}catch(e){return false}return true};',
  'introStart setSrc'
);
loopIntroTierBlock = replaceExact(
  loopIntroTierBlock,
  "v.addEventListener('error',()=>{if(went)return;if(mode===0){mode=1;if(!setSrc())toLogo()}else toLogo()});",
  "v.addEventListener('error',()=>{if(went)return;toLogo()});",
  'introStart error handler'
);
loopIntroTierBlock = replaceExact(
  loopIntroTierBlock,
  'let went=false,mode=0,started=false;',
  'let went=false,started=false;',
  'introStart mode cleanup'
);
loopIntroTierBlock = replaceExact(
  loopIntroTierBlock,
  'url(data:image/jpeg;base64,${b})',
  'url(${b})',
  'tEl stage bg'
);
loopIntroTierBlock = replaceExact(
  loopIntroTierBlock,
  "cv.toBlob(bl=>{if(!bl){toast('Không lưu được ảnh');return}const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='tierlist-'+tmode+'.png';document.body.append(a);a.click();a.remove();toast('Đã tạo ảnh tier list');setTimeout(()=>URL.revokeObjectURL(u),20000)},'image/png')",
  "try{cv.toBlob(bl=>{if(!bl){toast('Không lưu được ảnh');return}const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='tierlist-'+tmode+'.png';document.body.append(a);a.click();a.remove();toast('Đã tạo ảnh tier list');setTimeout(()=>URL.revokeObjectURL(u),20000)},'image/png')}catch(e){toast('Không thể xuất PNG khi mở trực tiếp file://')}",
  'tSavePNG file:// guard'
);

const engineJs =
  "'use strict';\n" +
  [
    xformBlock,
    enUpBlock,
    inputCombatRenderBlock,
    flowUiHubBlock,
    changelogBlock,
    reEngineBlock,
    v51UiBlock,
    loopIntroTierBlock,
  ].join('\n\n') +
  '\n';

// Write all files
const outputs = [
  ['index.html', newIndexHtml],
  ['js/audio.js', audioJs],
  ['js/characters.js', charactersJs],
  ['js/stages.js', stagesJs],
  ['js/effects.js', effectsJs],
  ['js/engine.js', engineJs],
];

for (const [rel, content] of outputs) {
  if (/[A-Za-z0-9+/=]{200,}/.test(content)) {
    throw new Error(`Phát hiện chuỗi Base64 còn sót trong ${rel}`);
  }
  const full = path.join(ROOT, rel);
  ensureDir(full);
  fs.writeFileSync(full, content, 'utf8');
}

// 7. Update sw.js with all JS and extracted assets
const cacheList = [
  './',
  'index.html',
  'js/audio.js',
  'js/characters.js',
  'js/stages.js',
  'js/effects.js',
  'js/engine.js',
  ...extractedAssets.slice().sort(),
];

const swContent = `/* Service worker: chơi offline + tự cập nhật. Đặt cùng thư mục với index.html, phục vụ qua HTTPS.
   Chiến lược: luôn hỏi mạng trước (kiểm tra bản mới, nếu không đổi thì chỉ tốn vài byte - HTTP 304);
   mạng chậm quá 3,5 giây hoặc mất mạng thì dùng bản đã lưu để chơi offline. */
const V='linkclick-v5';
const ASSETS=${JSON.stringify(cacheList, null, 2)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(V);
  const hit=(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await c.match('./'):undefined);
  const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x&&x.ok&&new URL(r.url).origin===location.origin)c.put(r,x.clone());return x});
  if(!hit)return net;
  return Promise.race([net,new Promise(ok=>setTimeout(()=>ok(hit),3500))]).catch(()=>hit)})())});
`;
fs.writeFileSync(path.join(ROOT, 'sw.js'), swContent, 'utf8');

console.log(`Hoàn tất tách file!`);
console.log(`- Tổng số asset đã giải mã vào assets/: ${extractedAssets.length}`);
for (const [rel, content] of outputs) {
  console.log(`- ${rel}: ${(Buffer.byteLength(content, 'utf8') / 1024).toFixed(2)} KB`);
}
console.log(`- sw.js: ${(Buffer.byteLength(swContent, 'utf8') / 1024).toFixed(2)} KB (${cacheList.length} mục cache, phiên bản linkclick-v5)`);
