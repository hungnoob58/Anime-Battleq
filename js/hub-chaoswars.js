/* Anime Battle: ChaosWars — HUB SKIN
   Thay giao diện Hub (menu chính) bằng artwork ChaosWars nhưng GIỮ NGUYÊN logic của engine.js:
   FIGHT / CHARACTER / STAGE / TRAINING / COLLECTION / SETTINGS / RPG MODE, 6 nút góc phải,
   phím W/S/↑/↓/Enter, menu con VS CPU / 2P / 2v2...
   Nút trong ảnh nền chỉ là hình; ở trên là các nút HTML thật trong suốt đặt khớp toạ độ ảnh.
   Nếu ảnh chưa được tải lên repo, file này tự bỏ qua và Hub cũ vẫn chạy bình thường.
   Ảnh: assets/chaoswars/hub-bg.webp, logo-title.webp, icons/* */
(() => {
  'use strict';
  const BASE = 'assets/chaoswars/';
  const NAME = 'Anime Battle: ChaosWars';
  const K = 1672 / 1344;                       // ảnh gốc 1344x756 -> hệ toạ độ hub (1672 đơn vị --u)
  const px = n => `calc(${(n * K).toFixed(2)}*var(--u))`;

  /* ---------- 1. Tên game + icon (tab, PWA, iOS) ---------- */
  document.title = NAME + ' — HUNGSHIDO';
  const head = document.head;
  const setMeta = (name, val) => {
    let m = head.querySelector(`meta[name="${name}"]`);
    if (!m) { m = document.createElement('meta'); m.name = name; head.append(m); }
    m.content = val;
  };
  setMeta('apple-mobile-web-app-title', 'ChaosWars');
  setMeta('application-name', NAME);
  setMeta('theme-color', '#0d1f17');
  const addLink = (rel, href, extra) => {
    const l = document.createElement('link'); l.rel = rel; l.href = href;
    if (extra) Object.assign(l, extra); head.append(l); return l;
  };
  const cleanLinks = () => {
    head.querySelectorAll('link[rel="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon"],link[rel="manifest"]').forEach(l => {
      if (!l.dataset.cw) l.remove();
    });
  };
  cleanLinks();
  [['icon', BASE + 'icons/favicon.ico', { sizes: 'any' }],
   ['icon', BASE + 'icons/favicon-32.png', { type: 'image/png', sizes: '32x32' }],
   ['apple-touch-icon', BASE + 'icons/apple-touch-icon.png', {}],
   ['manifest', 'manifest.webmanifest', {}]].forEach(([r, h, e]) => { const l = addLink(r, h, e); l.dataset.cw = 1; });
  // pwaInit() của engine.js tạo icon + manifest từ sprite Xiaoshi (chạy muộn) → gỡ đi
  const mo = new MutationObserver(cleanLinks);
  mo.observe(head, { childList: true });
  setTimeout(() => mo.disconnect(), 20000);
  const sbr = document.querySelector('#setk .sub:last-child');
  if (sbr && /LINK/i.test(sbr.textContent)) sbr.textContent = '© HUNGSHIDO · ' + NAME.toUpperCase();

  /* ---------- 2. CSS ---------- */
  const st = document.createElement('style');
  st.textContent = `
#hub.cw{background:#0d1f17}
#hub.cw #cwbg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;image-rendering:auto}
#hub.cw #hbg,#hub.cw #hscan,#hub.cw #hvig,#hub.cw #hlogo{display:none}
#hub.cw .hb,#hub.cw .ht{background:transparent!important;box-shadow:none!important;color:transparent;border-radius:calc(8*var(--u));
  animation:none!important;transition:box-shadow .12s,background .12s}
#hub.cw .hb i,#hub.cw .hb span,#hub.cw .hb b{display:none}
#hub.cw .ht svg{opacity:0!important}
#hub.cw .hb.on,#hub.cw .hb:hover,#hub.cw .ht:hover,#hub.cw .ht:focus-visible{transform:none!important;background:rgba(255,230,140,.13)!important;
  box-shadow:0 0 0 calc(2.5*var(--u)) #ffe27a,0 0 calc(24*var(--u)) rgba(255,214,90,.7)!important}
#hub.cw .hb:active,#hub.cw .ht:active{background:rgba(255,230,140,.28)!important}
#hub.cw .ht.mut{background:rgba(0,0,0,.5)!important}
#hub.cw .ht.mut::after{content:'';position:absolute;left:14%;right:14%;top:calc(50% - 1.5px);height:3px;background:#ff5a5a;transform:rotate(-45deg);box-shadow:0 0 0 1px #000}
#hub.cw #hsub button,#hub.cw #hsub2 button{background:#10372a;color:#f6e7ad;border-radius:calc(6*var(--u));
  box-shadow:0 0 0 calc(3*var(--u)) #d6a93a,calc(6*var(--u)) calc(6*var(--u)) 0 calc(3*var(--u)) #04140d}
#hub.cw #hsub button:hover,#hub.cw #hsub2 button:hover,#hub.cw #hsub button:focus-visible,#hub.cw #hsub2 button:focus-visible{background:#1d6044;color:#fff}
#hub.cw #hfoot{left:calc(78*var(--u));right:calc(78*var(--u));bottom:calc(30*var(--u));color:#f6e7ad;text-shadow:calc(2*var(--u)) calc(2*var(--u)) 0 #04140d}
#htoast{background:#10372a;box-shadow:0 0 0 3px #d6a93a,5px 5px 0 3px #04140d}
#lg{image-rendering:auto}
`;
  head.append(st);

  /* ---------- 3. Skin Hub ---------- */
  const BY = [305, 362, 420, 477, 534, 592, 649];   // y từng nút trái (ảnh 1344x756), x=160 w=250 h=50
  function skin(img) {
    const hub = document.getElementById('hub');
    if (!hub || hub.classList.contains('cw')) return;
    hub.classList.add('cw');
    const bg = document.createElement('img');
    bg.id = 'cwbg'; bg.alt = NAME; bg.draggable = false; bg.src = img.src;
    hub.prepend(bg);
    try { HS.c = null; } catch (e) {}               // ngừng vẽ cảnh thành phố cũ trên canvas #hbg
    hub.querySelectorAll('.hb').forEach((b, i) => {
      Object.assign(b.style, { left: px(160), top: px(BY[i]), width: px(250), height: px(50) });
      b.setAttribute('aria-label', (b.dataset.k || '').toUpperCase());
    });
    hub.querySelectorAll('.ht').forEach((b, i) => {
      Object.assign(b.style, { left: px(921 + i * 62), top: px(50), width: px(50), height: px(50) });
    });
    const sub = (id, y) => { const e = document.getElementById(id); if (e) Object.assign(e.style, { left: px(430), top: px(y) }); };
    sub('hsub', 305); sub('hsub2', 477);
  }
  const art = new Image();
  art.onload = () => skin(art);
  art.onerror = () => console.warn('[ChaosWars] chưa có ' + BASE + 'hub-bg.webp — giữ Hub cũ');
  art.src = BASE + 'hub-bg.webp';


  /* ---------- 3b. Ảnh phụ cho các màn RPG ---------- */
  const mapArt = new Image();
  mapArt.onload = () => { window.CW_MAP_OK = true; };
  mapArt.src = BASE + 'world-map.webp';
  const forest = new Image();
  forest.onload = () => { try { HS.c2 = null; } catch (e) {} };   // ngừng vẽ nền thành phố cũ (#sbg) khi đã có nền rừng
  forest.src = BASE + 'forest-bg.webp';

  /* ---------- 4. Màn logo mở đầu (sau video intro) ---------- */
  const origLogoRun = window.logoRun;
  window.logoRun = function (done) {
    const L = document.getElementById('logo'), c = document.getElementById('lg');
    const logo = new Image();
    logo.onerror = () => { if (typeof origLogoRun === 'function') origLogoRun(done); else done(); };
    logo.onload = () => {
      c.width = 1344; c.height = 756;
      const x = c.getContext('2d');
      L.style.display = 'flex'; L.style.opacity = 1;
      const rnd = Math.random;
      const sp = Array.from({ length: 46 }, () => ({ x: rnd() * 1344, y: 756 + rnd() * 200, v: .4 + rnd() * 1.1, p: rnd() * 6, z: 2 + (rnd() * 3 | 0), g: rnd() < .5 }));
      let t0 = 0, fin = false, chimed = false;
      const finish = () => { if (fin) return; fin = true; L.onpointerdown = null; document.removeEventListener('keydown', kd); done(); };
      const kd = e => { if (t0 && performance.now() - t0 > 300 && /Enter|Space|Escape/.test(e.code)) finish(); };
      document.addEventListener('keydown', kd);
      L.onpointerdown = () => { if (t0 && performance.now() - t0 > 300) finish(); };
      const IN = 900, HOLD = 2300, OUT = 600;
      (function fr(now) {
        if (fin) return; requestAnimationFrame(fr);
        if (!t0) t0 = now; const t = now - t0;
        const a = Math.min(1, t / IN), sc = .92 + .08 * (1 - Math.pow(1 - a, 3));
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.fillStyle = '#000'; x.fillRect(0, 0, 1344, 756);
        x.save(); x.globalAlpha = a; x.translate(672, 378); x.scale(sc, sc); x.translate(-672, -378);
        x.drawImage(logo, 0, 0, 1344, 756); x.restore();
        const vg = x.createRadialGradient(672, 378, 300, 672, 378, 800);
        vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.9)');
        x.fillStyle = vg; x.fillRect(0, 0, 1344, 756);
        sp.forEach(q => {
          q.y -= q.v; q.x += Math.sin(t / 700 + q.p) * .4; if (q.y < -6) { q.y = 760; q.x = rnd() * 1344; }
          x.globalAlpha = Math.max(0, a * (.35 + .5 * Math.sin(t / 300 + q.p)));
          x.fillStyle = q.g ? '#ffe27a' : '#7ff0ff'; x.fillRect(q.x | 0, q.y | 0, q.z, q.z);
        });
        x.globalAlpha = 1;
        if (!chimed && t > 150) { chimed = true; try { sfx(660, .12, 'triangle', .08, 500); sfx(990, .2, 'sine', .06, 300); } catch (e) {} }
        const o = t - IN - HOLD;
        if (o > 0) { x.fillStyle = 'rgba(0,0,0,' + Math.min(1, o / OUT) + ')'; x.fillRect(0, 0, 1344, 756); if (o > OUT + 80) finish(); }
      })(performance.now());
    };
    logo.src = BASE + 'logo-title.webp';
  };
})();

/* ---------- 5. Vào RPG thẳng thế giới mở (js/rpg/rpg-entry.js) ---------- */
(function () { const s = document.createElement('script'); s.src = 'js/rpg/rpg-entry.js'; document.head.appendChild(s); })();
