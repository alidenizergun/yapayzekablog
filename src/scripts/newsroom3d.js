// "Bir haber nasıl hazırlanır?": haber hattını izometrik, low-poly 3B bir ofis olarak canlandırır.
// Bir evrak masadan masaya taşınır; o an çalışan masa aydınlanır, altta ne yapıldığı yazar.
// three.js yalnızca bölüm görünüme yaklaşınca yüklenir. Hareketi azalt ayarında tek kare çizilir.

export async function initNewsroom(root) {
  const S = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const stage = root.querySelector('.nr-stage');
  const labelsEl = root.querySelector('.nr-labels');
  const legend = [...root.querySelectorAll('.nr-steps li')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;

  let THREE, OrbitControls;
  try {
    THREE = await import('three');
    ({ OrbitControls } = await import('three/addons/controls/OrbitControls.js'));
  } catch {
    root.classList.add('nr-nogl');
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    root.classList.add('nr-nogl');
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 200);
  const TX = -1.1, TZ = -0.5;
  const BASE = new THREE.Vector3(22 + TX, 19, 22 + TZ);
  camera.position.copy(BASE);
  camera.lookAt(TX, 0.6, TZ);

  scene.add(new THREE.HemisphereLight(0xfff6ea, 0xb9a48a, 1.35));
  const sun = new THREE.DirectionalLight(0xffffff, 1.9);
  sun.position.set(9, 16, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  // --- yardımcılar ---
  const mats = new Map();
  const M = (c, o = {}) => {
    const k = c + JSON.stringify(o);
    if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.85, metalness: 0, ...o }));
    return mats.get(k);
  };
  const mesh = (geo, mat, parent, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w, h, d, c, parent, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? M(c) : c, parent, x, y, z);
  const cyl = (rt, rb, h, seg, c, parent, x, y, z) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'string' ? M(c) : c, parent, x, y, z);
  const ico = (r, det, c, parent, x, y, z) => mesh(new THREE.IcosahedronGeometry(r, det), typeof c === 'string' ? M(c) : c, parent, x, y, z);
  const group = (parent, x = 0, y = 0, z = 0, ry = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    parent.add(g);
    return g;
  };
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // Ekranlar: her biri küçük bir tuval dokusu
  function screen(parent, w, h, x, y, z, draw, res = 256) {
    const cv = document.createElement('canvas');
    cv.width = res; cv.height = Math.round((res * h) / w);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    m.position.set(x, y, z);
    parent.add(m);
    const ctx = cv.getContext('2d');
    const s = { ctx, cv, tex, draw, last: -1 };
    s.update = (p, t, state) => { draw(ctx, cv.width, cv.height, p, t, state); tex.needsUpdate = true; };
    s.update(0, 0);
    return s;
  }
  const bar = (ctx, x, y, w, h, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); };

  // --- oda ---
  const W = 9.5, D = 6; // zemin yarı genişlik/derinlik
  const world = group(scene);
  box(W * 2 + 0.6, 0.5, D * 2 + 0.6, '#E8D5B7', world, 0, -0.25, 0);
  const floor = box(W * 2, 0.06, D * 2, '#F6EBDA', world, 0, 0.03, 0);
  floor.castShadow = false;
  // döşeme çizgileri
  for (let i = -W + 2; i < W; i += 2) box(0.02, 0.005, D * 2, '#EADCC6', world, i, 0.065, 0).castShadow = false;
  // duvarlar (arka ve sol)
  const wallC = '#FBF5EC';
  box(W * 2 + 0.3, 3.4, 0.3, wallC, world, 0.15, 1.7, -D - 0.15);
  box(0.3, 3.4, D * 2, wallC, world, -W - 0.15, 1.7, 0);
  box(W * 2 + 0.3, 0.16, 0.34, '#D9C3A3', world, 0.15, 0.08, -D - 0.12);
  box(0.34, 0.16, D * 2, '#D9C3A3', world, -W - 0.12, 0.08, 0);
  // pencereler
  // pencereler: dışarıda şehir silueti
  const skyline = (seed) => (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9FD8F4'); gr.addColorStop(1, '#DDF1FB');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(w * 0.25, h * 0.2, 30, 9, 0, 0, 7); c.ellipse(w * 0.7, h * 0.14, 22, 7, 0, 0, 7); c.fill();
    let x = -10, k = seed;
    while (x < w) {
      k = (k * 9301 + 49297) % 233280; const r = k / 233280;
      const bw = 22 + r * 30, bh = h * (0.25 + r * 0.45);
      c.fillStyle = r > 0.5 ? '#7E9AB5' : '#93ABC2'; c.fillRect(x, h - bh, bw, bh);
      c.fillStyle = 'rgba(255,255,255,.55)';
      for (let yy = h - bh + 8; yy < h - 6; yy += 10) for (let xx = x + 5; xx < x + bw - 6; xx += 8) if (((xx * 7 + yy * 3) | 0) % 5) c.fillRect(xx, yy, 3, 4);
      x += bw + 2;
    }
  };
  [5.1, 7.6].forEach((x, i) => {
    box(2.2, 1.5, 0.08, '#FFFFFF', world, x, 2.05, -D + 0.02);
    const wg = group(world, x, 2.05, -D + 0.07);
    screen(wg, 2.0, 1.3, 0, 0, 0, skyline(7 + i * 13));
    box(0.06, 1.3, 0.04, '#FFFFFF', world, x, 2.05, -D + 0.09);
  });
  // tabela
  const sign = group(world, -1.95, 2.95, -D + 0.04);
  box(2.6, 0.5, 0.06, '#E5452A', sign, 0, 0, 0);
  screen(sign, 2.5, 0.42, 0, 0, 0.04, (c, w, h) => {
    c.fillStyle = '#E5452A'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; c.font = `800 ${Math.round(h * 0.62)}px system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('YZ GÜNDEMİ', w / 2, h / 2 + 1);
  });

  // bitkiler
  function plant(parent, x, z, s = 1) {
    const g = group(parent, x, 0, z);
    cyl(0.22 * s, 0.17 * s, 0.38 * s, 7, '#D97A4A', g, 0, 0.19 * s, 0);
    ico(0.34 * s, 0, '#4DAA6A', g, 0, 0.62 * s, 0);
    ico(0.24 * s, 0, '#5FC27C', g, 0.14 * s, 0.86 * s, 0.05 * s);
    ico(0.2 * s, 0, '#3F9A5C', g, -0.12 * s, 0.82 * s, -0.08 * s);
    return g;
  }
  plant(world, -W + 0.5, D - 0.6, 1.2);
  plant(world, W - 0.5, -1.2, 1.3);
  plant(world, 3.75, -D + 0.6, 0.9);
  plant(world, W - 0.5, D - 0.6, 1);


  // --- gazete ofisi ayrıntıları ---
  // Dünya saatleri (arka duvar)
  const CITIES = [[S.ui.cities[0], 3], [S.ui.cities[1], -5], [S.ui.cities[2], -8], [S.ui.cities[3], 8]];
  const clocks = CITIES.map(([name, off], k) => {
    const g = group(world, -3.45 + k * 0.95, 2.05, -D + 0.04);
    return screen(g, 0.78, 0.98, 0, 0, 0.02, (c, w, h, p, t) => {
      c.clearRect(0, 0, w, h);
      const r = w * 0.42, cx = w / 2, cy = r + 8;
      c.fillStyle = '#16202E'; c.beginPath(); c.arc(cx, cy, r + 6, 0, 7); c.fill();
      c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
      c.fillStyle = '#16202E';
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.fillRect(cx + Math.sin(a) * r * 0.82 - 2, cy - Math.cos(a) * r * 0.82 - 2, 4, 4); }
      const d = new Date(Date.now() + off * 3600e3);
      const hh = d.getUTCHours() % 12, mm = d.getUTCMinutes();
      const hand = (ang, len, wd, col) => { c.strokeStyle = col; c.lineWidth = wd; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ang) * len, cy - Math.cos(ang) * len); c.stroke(); };
      hand(((hh + mm / 60) / 12) * Math.PI * 2, r * 0.5, 8, '#16202E');
      hand((mm / 60) * Math.PI * 2, r * 0.75, 5, '#16202E');
      hand((d.getUTCSeconds() / 60) * Math.PI * 2, r * 0.8, 2, '#E5452A');
      c.fillStyle = '#16202E'; c.font = '800 22px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText(name, cx, h - 12);
    });
  });
  // Gazete ön sayfası çizimi (çerçeveler ve pano için)
  const frontPage = (title, hue) => (c, w, h) => {
    c.fillStyle = '#FBF8F1'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#16202E'; c.font = `900 ${Math.round(w * 0.13)}px Georgia, serif`; c.textAlign = 'center';
    c.fillText(title, w / 2, h * 0.13);
    c.fillRect(w * 0.06, h * 0.16, w * 0.88, 3);
    c.fillStyle = '#16202E'; c.fillRect(w * 0.06, h * 0.2, w * 0.88, h * 0.05); c.fillRect(w * 0.06, h * 0.27, w * 0.6, h * 0.05);
    c.fillStyle = hue; c.fillRect(w * 0.06, h * 0.36, w * 0.52, h * 0.3);
    for (let i = 0; i < 9; i++) { c.fillStyle = '#9A958B'; c.fillRect(w * 0.62, h * (0.37 + i * 0.033), w * 0.32, h * 0.012); }
    for (let col = 0; col < 3; col++) for (let i = 0; i < 7; i++) { c.fillStyle = '#9A958B'; c.fillRect(w * (0.06 + col * 0.3), h * (0.71 + i * 0.035), w * 0.26, h * 0.012); }
  };
  // Çerçeveli ön sayfalar (müdür odası)
  [[-7.7, 'GÜNDEM', '#6FB7E9'], [-5.9, 'YZ', '#F2A541']].forEach(([x, t, hue]) => {
    const g = group(world, x, 2.0, -D + 0.04);
    box(1.0, 1.36, 0.05, '#2B2F3A', g, 0, 0, 0);
    screen(g, 0.9, 1.26, 0, 0, 0.03, frontPage(t, hue));
  });
  // Mantar pano: iğnelenmiş sayfalar (yayın yönetmeninin arkası)
  {
    const g = group(world, 1.8, 2.05, -D + 0.04);
    box(2.6, 1.5, 0.05, '#C99A63', g, 0, 0, 0);
    [[-0.85, 0.15, 'A1', '#E5452A', 0.06], [-0.25, -0.05, 'A2', '#1F9E89', -0.05], [0.4, 0.12, 'A3', '#2F8FD8', 0.04], [0.95, -0.1, 'A4', '#8E5BD9', -0.06]].forEach(([x, y, t, hue, rz]) => {
      const pg = group(g, x, y, 0.03); pg.rotation.z = rz;
      screen(pg, 0.5, 0.7, 0, 0, 0, frontPage(t, hue));
      ico(0.035, 0, '#E5452A', pg, 0, 0.33, 0.02);
    });
  }
  // Kitaplık: dergiler ve ciltler (sol duvar, müdür odası)
  {
    // Çerçeve (arka pano, yanlar, raflar) ayrı parçalar; kitaplar rafların önünde, hiçbir yüzey üst üste binmez
    const g = group(world, -W + 0.24, 0, -3.6);
    box(0.04, 2.2, 1.9, '#6E4528', g, -0.17, 1.1, 0);
    for (const sz of [-0.93, 0.93]) box(0.38, 2.2, 0.04, '#8A5A36', g, 0.02, 1.1, sz);
    box(0.38, 0.05, 1.9, '#8A5A36', g, 0.02, 2.2, 0);
    const BK = ['#E5452A', '#2F8FD8', '#F6C85F', '#1F9E89', '#8E5BD9', '#F28B66', '#3E4A61', '#E85D9A'];
    for (let r = 0; r < 4; r++) {
      const y0 = 0.3 + r * 0.5;
      box(0.38, 0.04, 1.82, '#8A5A36', g, 0.02, y0 - 0.02, 0);
      let z = -0.86;
      for (let k = 0; ; k++) {
        if ((k + r) % 6 === 4) {
          // yatık dergi yığını
          const n = 4 + ((k + r) % 3);
          if (z + 0.34 > 0.86) break;
          for (let m = 0; m < n; m++) box(0.26, 0.022, 0.32, BK[(k + m + r) % BK.length], g, 0.04 + (m % 2) * 0.01, y0 + 0.012 + m * 0.024, z + 0.17);
          z += 0.36;
          continue;
        }
        const thin = (k + r) % 3 === 0; // ince dergi
        const th = thin ? 0.03 : 0.07 + ((k * 7 + r * 3) % 4) * 0.022;
        const ht = thin ? 0.34 : 0.26 + ((k * 5 + r) % 4) * 0.035;
        if (z + th > 0.86) break;
        box(0.26, ht, th, BK[(k + r * 3) % BK.length], g, 0.05, y0 + ht / 2 + 0.001, z + th / 2);
        z += th + 0.015;
      }
    }
  }
  // Dergi standı
  {
    const g = group(world, 8.5, 0, 0.6, Math.PI / 2);
    box(1.4, 1.3, 0.3, '#3E4A61', g, 0, 0.65, -0.1);
    const MC = ['#E5452A', '#F6C85F', '#2F8FD8', '#1F9E89', '#E85D9A', '#8E5BD9'];
    for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const m = box(0.36, 0.48, 0.03, MC[(r * 3 + k) % 6], g, -0.44 + k * 0.44, 0.42 + r * 0.6, 0.08); m.rotation.x = -0.18; box(0.28, 0.08, 0.032, '#FFFFFF', m, 0, 0.16, 0.002); }
  }
  // Kahve köşesi
  {
    const g = group(world, 8.75, 0, -4.9);
    box(1.2, 0.9, 0.9, '#B47A48', g, 0, 0.45, 0);
    box(1.26, 0.06, 0.96, '#E9E4DA', g, 0, 0.93, 0);
    box(0.42, 0.55, 0.38, '#2B2F3A', g, -0.2, 1.24, -0.1);
    box(0.3, 0.08, 0.12, '#E5452A', g, -0.2, 1.42, 0.1);
    for (let k = 0; k < 3; k++) cyl(0.06, 0.05, 0.12, 8, ['#FFFFFF', '#F6C85F', '#1F9E89'][k], g, 0.18 + k * 0.15, 1.02, 0.18);
  }

  // --- karakterler ---
  const skins = ['#F2C9A0', '#D9A066', '#A8724A', '#F5D3B3', '#C58C5C', '#8D5A3B', '#EAB98E', '#B97E52', '#F0C49A'];
  function person(parent, o) {
    const g = group(parent);
    const shirt = M(o.shirt), pants = M(o.pants || '#3B4A6B'), skin = M(o.skin), hairM = M(o.hair || '#2E2420');
    const r = { g, arms: [] };
    if (o.sit) {
      for (const sx of [-0.11, 0.11]) {
        box(0.16, 0.15, 0.48, pants, g, sx, 0.55, -0.2);
        box(0.15, 0.48, 0.15, pants, g, sx, 0.32, -0.42);
        box(0.16, 0.08, 0.26, '#2A2A2A', g, sx, 0.05, -0.5);
      }
      r.torsoY = 0.9;
    } else {
      r.legs = [];
      for (const sx of [-0.11, 0.11]) {
        const hip = group(g, sx, 0.9, 0);
        box(0.16, 0.86, 0.17, pants, hip, 0, -0.44, 0);
        box(0.17, 0.08, 0.27, '#2A2A2A', hip, 0, -0.86, -0.05);
        r.legs.push(hip);
      }
      r.torsoY = 1.22;
    }
    const torso = group(g, 0, r.torsoY, 0);
    r.torso = torso;
    mesh(new THREE.CylinderGeometry(0.19, 0.25, 0.6, 7), shirt, torso, 0, 0, 0);
    const headG = group(torso, 0, 0.5, 0);
    r.head = headG;
    ico(0.2, 1, skin, headG, 0, 0, 0);
    // saç
    const cap = mesh(new THREE.SphereGeometry(0.215, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM, headG, 0, 0.02, 0.02);
    cap.rotation.x = 0.25;
    if (o.long) box(0.36, 0.34, 0.12, hairM, headG, 0, -0.12, 0.13);
    if (o.bun) ico(0.1, 0, hairM, headG, 0, 0.16, 0.17);
    if (o.cap) { box(0.3, 0.04, 0.2, M(o.cap), headG, 0, 0.12, -0.17); }
    if (o.glasses) { box(0.32, 0.04, 0.02, '#1E1E1E', headG, 0, 0.02, -0.19); }
    if (o.headset) { mesh(new THREE.TorusGeometry(0.22, 0.025, 4, 10, Math.PI), M('#222'), headG, 0, 0.02, 0); box(0.06, 0.12, 0.1, '#E5452A', headG, 0.21, 0, 0); box(0.06, 0.12, 0.1, '#E5452A', headG, -0.21, 0, 0); }
    // kollar
    for (const side of [-1, 1]) {
      const sh = group(torso, side * 0.26, 0.2, 0);
      box(0.12, 0.36, 0.12, shirt, sh, 0, -0.16, 0);
      const el = group(sh, 0, -0.33, 0);
      box(0.11, 0.34, 0.11, shirt, el, 0, -0.15, 0);
      ico(0.07, 0, skin, el, 0, -0.34, 0);
      // pozitif x dönüşü kolu öne (masaya doğru) uzatır
      sh.rotation.x = o.sit ? 0.5 : 0.1;
      el.rotation.x = o.sit ? 1.1 : 0.2;
      if (o.sit && side > 0) sh.rotation.z = 0.22; // sağ el fareye
      r.arms.push({ sh, el, side });
    }
    return r;
  }

  function chair(parent, c) {
    const g = group(parent, 0, 0, 0.12);
    box(0.52, 0.08, 0.5, c, g, 0, 0.47, -0.05);
    box(0.5, 0.55, 0.08, c, g, 0, 0.8, 0.24);
    cyl(0.03, 0.03, 0.4, 6, '#444', g, 0, 0.25, 0);
    box(0.5, 0.04, 0.06, '#444', g, 0, 0.05, 0);
    box(0.06, 0.04, 0.5, '#444', g, 0, 0.05, 0);
    return g;
  }

  function desk(parent, w = 1.7, lamp = true, kbd = true) {
    // Masa derin: monitör uzak kenarda, klavye çalışanın önünde
    const g = group(parent, 0, 0, -0.84);
    box(w, 0.08, 1.24, '#C98B55', g, 0, 0.78, 0);
    for (const sx of [-1, 1]) box(0.07, 0.74, 1.12, '#8A5A36', g, sx * (w / 2 - 0.08), 0.37, 0);
    box(w - 0.2, 0.5, 0.04, '#B47A48', g, 0, 0.5, -0.57);
    // klavye ve fare: çalışanın ellerinin altında
    // kalemlik ve not defteri
    const pc = group(g, -w / 2 + 0.16, 0.82, -0.42);
    cyl(0.05, 0.045, 0.12, 8, '#3E4A61', pc, 0, 0.06, 0);
    [['#E5452A', 0.02, 0.15], ['#2F8FD8', -0.015, 0.14], ['#16202E', 0, 0.16]].forEach(([c, dx, h]) => { const pn = cyl(0.008, 0.008, h, 5, c, pc, dx, 0.1 + h / 2 - 0.04, dx); pn.rotation.z = dx * 6; });
    const nb = box(0.2, 0.02, 0.27, '#1F6E5C', g, -w / 2 + 0.2, 0.83, 0.12); nb.rotation.y = 0.25;
    box(0.19, 0.022, 0.26, '#F4F0E6', nb, 0.004, 0.001, 0);
    const kb = group(g, -0.05, 0.82, 0.36);
    kb.visible = kbd;
    box(0.54, 0.03, 0.18, '#3A3F4B', kb, 0, 0.015, 0);
    for (let r = 0; r < 3; r++) box(0.48, 0.012, 0.035, '#D9D6CF', kb, 0, 0.036, -0.05 + r * 0.05);
    const ms = group(g, 0.42, 0.82, 0.36);
    box(0.24, 0.006, 0.21, '#2B2F3A', ms, 0, 0.003, 0);
    box(0.07, 0.035, 0.11, '#F1EDE4', ms, 0, 0.023, 0);
    if (lamp) {
      // başlık klavyeye (dizüstü masalarda dizüstünün klavyesine) bakar
      const lx = w / 2 - 0.1, lz = -0.42, kx = -0.05, kz = 0.36;
      const l = group(g, lx, 0.82, lz, Math.atan2(kz - lz, -(kx - lx)));
      cyl(0.09, 0.1, 0.03, 10, '#2B2F3A', l, 0, 0.015, 0);
      const a1 = box(0.03, 0.4, 0.03, '#2B2F3A', l, 0, 0.2, 0); a1.rotation.z = 0.25;
      const hd = mesh(new THREE.ConeGeometry(0.1, 0.16, 10, 1, true), M('#E5452A', { side: THREE.DoubleSide }), l, -0.12, 0.42, 0.04); hd.rotation.z = 0.9;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); bulb.position.set(-0.15, 0.39, 0.04); l.add(bulb);
    }
    return g;
  }

  function monitor(parent, x, draw) {
    const g = group(parent, x, 0.82, -1.34);
    box(0.24, 0.03, 0.16, '#2B2F3A', g, 0, 0.015, 0);
    box(0.05, 0.3, 0.05, '#2B2F3A', g, 0, 0.17, 0);
    box(0.96, 0.6, 0.05, '#2B2F3A', g, 0, 0.55, 0);
    const s = screen(g, 0.88, 0.52, 0, 0.55, 0.03, draw);
    // yapışkan notlar
    const sn = box(0.09, 0.09, 0.005, '#F6E05E', g, 0.52, 0.78, 0.03); sn.rotation.z = 0.15; sn.castShadow = false;
    const sn2 = box(0.08, 0.08, 0.005, '#F59AB5', g, 0.53, 0.66, 0.03); sn2.rotation.z = -0.1; sn2.castShadow = false;
    return s;
  }

  // Dizüstü: tabanı çalışanın önünde, ekranı geriye yatık
  function laptop(parent, draw) {
    const g = group(parent, -0.05, 0.82, -0.5);
    box(0.56, 0.025, 0.38, '#B9BEC8', g, 0, 0.0125, 0);
    box(0.48, 0.006, 0.16, '#3A3F4B', g, 0, 0.028, -0.04);
    box(0.16, 0.004, 0.09, '#9AA0AA', g, 0, 0.027, 0.12);
    const lid = group(g, 0, 0.025, -0.19);
    lid.rotation.x = -0.28;
    box(0.56, 0.36, 0.02, '#B9BEC8', lid, 0, 0.18, -0.01);
    const s = screen(lid, 0.5, 0.31, 0, 0.185, 0.002, draw);
    return s;
  }

  // --- ekran çizimleri ---
  const BG = '#16202E';
  const SCR = {
    budget: (c, w, h, p, t) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      c.fillStyle = '#8FA3BF'; c.font = '700 15px system-ui'; c.fillText(S.ui.budget, 14, 24);
      c.strokeStyle = '#3DDC97'; c.lineWidth = 4; c.beginPath();
      for (let i = 0; i <= 8; i++) { const x = 14 + i * 28, y = h - 28 - Math.sin(i * 0.9 + t * 0.6) * 12 - i * 5; i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.stroke();
      bar(c, 14, h - 16, 228, 6, '#2B3A50'); bar(c, 14, h - 16, 228 * (0.25 + 0.75 * p), 6, '#E5452A');
    },
    feeds: (c, w, h, p, t) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      const off = (t * 40) % 24;
      for (let i = 0; i < 8; i++) {
        const y = 14 + i * 24 - off;
        const dup = (i + Math.floor(t * 1.66)) % 3 === 1;
        c.fillStyle = dup ? '#5A6478' : '#F6C85F'; c.beginPath(); c.arc(18, y + 4, 5, 0, 7); c.fill();
        bar(c, 32, y, 150 + ((i * 37) % 60), 8, dup ? '#3A4558' : '#DDE6F2');
        if (dup) { c.fillStyle = '#E5452A'; c.fillRect(30, y + 3, 190, 2); }
      }
    },
    agenda: (c, w, h, p) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      c.fillStyle = '#8FA3BF'; c.font = '700 15px system-ui'; c.fillText(S.ui.agenda, 14, 24);
      for (let i = 0; i < 5; i++) {
        const y = 40 + i * 22, pick = i % 2 === 0, on = p > 0.2 + i * 0.13;
        bar(c, 36, y, 150 + ((i * 41) % 50), 8, pick && on ? '#DDE6F2' : '#3A4558');
        if (on) { c.strokeStyle = pick ? '#3DDC97' : '#E5452A'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath();
          if (pick) { c.moveTo(16, y + 4); c.lineTo(21, y + 9); c.lineTo(29, y - 1); } else { c.moveTo(17, y); c.lineTo(27, y + 8); c.moveTo(27, y); c.lineTo(17, y + 8); }
          c.stroke(); }
      }
    },
    search: (c, w, h, p, t) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; c.beginPath(); c.roundRect(12, 10, w - 24, 26, 13); c.fill();
      const q = S.ui.query.slice(0, Math.floor(clamp(p * 1.6) * S.ui.query.length));
      c.fillStyle = '#16202E'; c.font = '600 13px system-ui'; c.fillText(q + (Math.floor(t * 3) % 2 ? '|' : ''), 24, 28);
      const n = Math.floor(clamp((p - 0.35) * 2) * 3 + (p > 0.35 ? 1 : 0));
      for (let i = 0; i < Math.min(3, n); i++) { bar(c, 14, 50 + i * 30, 120, 7, '#6FB7E9'); bar(c, 14, 61 + i * 30, 200, 6, '#5A6A82'); }
      if (p > 0.8) { c.strokeStyle = '#3DDC97'; c.lineWidth = 3; c.strokeRect(10, 46, w - 20, 26); }
    },
    write: (c, w, h, p) => {
      c.fillStyle = '#F7F5F0'; c.fillRect(0, 0, w, h);
      bar(c, 14, 12, 190, 12, '#16202E');
      const lines = Math.floor(clamp(p * 1.1) * 7);
      for (let i = 0; i < lines; i++) bar(c, 14, 34 + i * 12, i === lines - 1 ? 90 : 210 - (i % 3) * 18, 6, '#8A94A6');
      if (p > 0.75) { c.strokeStyle = '#E5452A'; c.lineWidth = 2; c.strokeRect(12, h - 34, w - 24, 24); bar(c, 20, h - 26, 120, 6, '#E5452A'); }
    },
    check: (c, w, h, p, t, state) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) bar(c, 14, 14 + i * 16, 150 - (i % 3) * 20, 7, '#8FA3BF');
      const scan = 14 + clamp(p * 1.2) * 90;
      c.fillStyle = 'rgba(246,200,95,.35)'; c.fillRect(10, scan - 6, 170, 14);
      if (p > 0.85) {
        const ok = state !== 'reject';
        c.fillStyle = state === 'repair' ? '#F2A541' : ok ? '#3DDC97' : '#E5452A'; c.beginPath(); c.arc(w - 44, h / 2, 26, 0, 7); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath();
        if (state === 'repair') { c.fillStyle = '#E5452A'; c.fillRect(14, 46, 150, 7); c.moveTo(w - 56, h / 2); c.lineTo(w - 47, h / 2 + 9); c.lineTo(w - 31, h / 2 - 9); }
        else if (ok) { c.moveTo(w - 56, h / 2); c.lineTo(w - 47, h / 2 + 9); c.lineTo(w - 31, h / 2 - 9); }
        else { c.moveTo(w - 54, h / 2 - 10); c.lineTo(w - 34, h / 2 + 10); c.moveTo(w - 34, h / 2 - 10); c.lineTo(w - 54, h / 2 + 10); }
        c.stroke();
      }
    },
    photo: (c, w, h, p) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      const k = Math.floor(clamp(p * 1.2) * 3);
      for (let i = 0; i < 3; i++) {
        const x = 12 + i * 80, sel = i === 1 && p > 0.7;
        c.fillStyle = i === 2 ? '#F6EBDA' : '#6FB7E9'; c.fillRect(x, 26, 70, 56);
        if (i < 2) { c.fillStyle = '#4DAA6A'; c.beginPath(); c.moveTo(x, 82); c.lineTo(x + 26, 50); c.lineTo(x + 44, 70); c.lineTo(x + 58, 58); c.lineTo(x + 70, 82); c.fill(); c.fillStyle = '#F6C85F'; c.beginPath(); c.arc(x + 54, 38, 6, 0, 7); c.fill(); }
        else { c.fillStyle = '#16202E'; c.font = '800 14px system-ui'; c.fillText('LOGO', x + 15, 59); }
        if (i >= k) { c.fillStyle = 'rgba(22,32,46,.75)'; c.fillRect(x, 26, 70, 56); }
        if (sel) { c.strokeStyle = '#3DDC97'; c.lineWidth = 4; c.strokeRect(x - 2, 24, 74, 60); }
      }
    },
    publish: (c, w, h, p) => {
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      c.fillStyle = '#8FA3BF'; c.font = '700 14px system-ui'; c.fillText(p < 0.7 ? S.ui.building : S.ui.live, 14, 26);
      bar(c, 14, 40, 228, 10, '#2B3A50'); bar(c, 14, 40, 228 * clamp(p * 1.4), 10, p < 0.7 ? '#F6C85F' : '#3DDC97');
      for (let i = 0; i < 4; i++) bar(c, 14, 64 + i * 12, 60 + ((i * 53) % 120), 5, '#3A4558');
    },
    site: (c, w, h, p, t, state) => {
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#F4F3F0'; c.fillRect(0, 0, w, 22);
      c.fillStyle = '#E5452A'; c.fillRect(8, 5, 34, 12);
      c.fillStyle = '#16202E'; c.font = '700 10px system-ui'; c.fillText('yzgundemi.com', 50, 15);
      const fresh = state === 'live';
      c.fillStyle = fresh ? '#6FB7E9' : '#D9D4CB'; c.fillRect(10, 32, 110, 70);
      if (fresh) { c.fillStyle = '#4DAA6A'; c.beginPath(); c.moveTo(10, 102); c.lineTo(50, 60); c.lineTo(80, 85); c.lineTo(120, 102); c.fill(); }
      bar(c, 130, 36, 110, 9, fresh ? '#16202E' : '#C9C4BA'); bar(c, 130, 52, 90, 9, fresh ? '#16202E' : '#C9C4BA');
      for (let i = 0; i < 3; i++) bar(c, 130, 72 + i * 11, 110 - i * 15, 5, '#B9B3A8');
      if (fresh) { c.fillStyle = '#E5452A'; c.font = '800 10px system-ui'; c.fillText(S.ui.new, 130, 30); }
      for (let i = 0; i < 3; i++) { c.fillStyle = '#ECE8E0'; c.fillRect(10 + i * 80, 112, 70, 30); }
    },
  };

  // --- duvar ekranı: sitenin gerçek haberleri, sırayla ---
  const NEWS = S.site || [];
  const imgs = NEWS.map((n) => {
    if (!n.img) return null;
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.decoding = 'async';
    const o = { im, ok: false };
    im.onload = () => { o.ok = true; if (siteScreen) siteScreen.update(0, 0, siteScreen.state); };
    im.src = n.img;
    return o;
  });
  let siteIdx = 0, siteScreen = null, siteNext = 0;
  function wrapText(c, text, x, y, maxW, lh, maxLines) {
    const words = String(text).split(' ');
    let line = '', n = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (c.measureText(test).width > maxW && line) {
        if (n === maxLines - 1) { while (c.measureText(line + '…').width > maxW) line = line.slice(0, -1); c.fillText(line + '…', x, y + n * lh); return; }
        c.fillText(line, x, y + n * lh); n++; line = words[i];
      } else line = test;
    }
    c.fillText(line, x, y + n * lh);
  }
  function siteDraw(c, w, h, p, t, state) {
    const F = 'system-ui, -apple-system, sans-serif';
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h);
    // üst bant ve başlık
    c.fillStyle = '#F4F3F0'; c.fillRect(0, 0, w, 44);
    c.fillStyle = '#E5452A'; c.fillRect(0, 0, w, 6);
    c.fillStyle = '#CF2E13'; c.beginPath(); c.roundRect(28, 56, 74, 54, 8); c.fill();
    c.fillStyle = '#fff'; c.font = `900 38px ${F}`; c.textBaseline = 'middle'; c.fillText('YZ', 40, 84);
    c.fillStyle = '#CF2E13'; c.font = `800 15px ${F}`; c.fillText('YAPAY ZEKA', 114, 70);
    c.fillStyle = '#141414'; c.font = `800 32px ${F}`; c.fillText('Gündemi', 114, 96);
    c.fillStyle = '#5A5753'; c.font = `600 17px ${F}`; c.fillText('yzgundemi.com', 26, 25);
    c.fillStyle = '#141414'; c.font = `600 20px ${F}`;
    [['Haberler', 0], ['Araçlar', 110], ['Rehber', 205], ['Sözlük', 295]].forEach(([tx, dx]) => c.fillText(tx, w - 420 + dx, 84));
    c.fillStyle = '#E6E4E0'; c.fillRect(0, 128, w, 2);
    if (!NEWS.length) return;
    const n = NEWS[siteIdx % NEWS.length], im = imgs[siteIdx % NEWS.length];
    // görsel
    const ix = 28, iy = 150, iw = 640, ih = 400;
    c.fillStyle = '#F4F3F0'; c.fillRect(ix, iy, iw, ih);
    if (im && im.ok) {
      if (n.logo) {
        const tile = 230; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(ix + iw / 2 - tile / 2, iy + ih / 2 - tile / 2 - 20, tile, tile, 50); c.fill();
        c.strokeStyle = '#E6E4E0'; c.lineWidth = 2; c.stroke();
        c.drawImage(im.im, ix + iw / 2 - tile / 2, iy + ih / 2 - tile / 2 - 20, tile, tile);
        c.fillStyle = '#141414'; c.font = `800 30px ${F}`; c.textAlign = 'center'; c.fillText(n.brand || '', ix + iw / 2, iy + ih - 40); c.textAlign = 'left';
      } else {
        const r = Math.max(iw / im.im.naturalWidth, ih / im.im.naturalHeight);
        const sw = iw / r, sh = ih / r;
        c.drawImage(im.im, (im.im.naturalWidth - sw) / 2, (im.im.naturalHeight - sh) / 2, sw, sh, ix, iy, iw, ih);
      }
    }
    if (state === 'live') { c.fillStyle = '#CF2E13'; c.beginPath(); c.roundRect(ix + 16, iy + 16, 150, 40, 6); c.fill(); c.fillStyle = '#fff'; c.font = `800 20px ${F}`; c.fillText(S.ui.breaking, ix + 30, iy + 37); }
    // metin
    const tx = 700, tw = w - tx - 32;
    c.fillStyle = '#B32610'; c.font = `700 20px ${F}`; c.fillText(n.c, tx, 168);
    c.fillStyle = '#141414'; c.font = `800 40px ${F}`; c.textBaseline = 'top';
    wrapText(c, n.t, tx, 186, tw, 48, 4);
    c.fillStyle = '#5A5753'; c.font = `400 22px ${F}`;
    wrapText(c, n.s, tx, 400, tw, 30, 4);
    c.fillStyle = '#8A867F'; c.font = `500 18px ${F}`; c.fillText(n.d, tx, 528);
    c.textBaseline = 'middle';
    // alt şerit: sıradaki başlıklar
    c.fillStyle = '#141414'; c.fillRect(28, 568, w - 56, 3);
    for (let k = 1; k <= 3; k++) {
      const m = NEWS[(siteIdx + k) % NEWS.length], x = 28 + (k - 1) * ((w - 56) / 3);
      c.fillStyle = '#B32610'; c.font = `700 15px ${F}`; c.fillText(m.c, x, 592);
      c.fillStyle = '#141414'; c.font = `700 19px ${F}`; c.textBaseline = 'top';
      wrapText(c, m.t, x, 606, (w - 56) / 3 - 24, 24, 2);
      c.textBaseline = 'middle';
    }
    // sıradaki habere geçiş çubuğu
    c.fillStyle = '#E6E4E0'; c.fillRect(0, h - 6, w, 6);
    c.fillStyle = '#E5452A'; c.fillRect(0, h - 6, w * clamp(p), 6);
  }

  // --- istasyonlar ---
  // Arka sıra soldan sağa 1-4, ön sıra sağdan sola 5-8; karakterler arka duvara (−z) bakar
  const ZB = -2.6, ZF = 2.5;
  const POS = [[-6.6, ZB], [-2.4, ZB], [1.8, ZB], [6.1, ZB], [6.1, ZF], [1.8, ZF], [-2.4, ZF], [-6.6, ZF]];
  const RUGS = ['#9B8CE8', '#F6C85F', '#7FC8A9', '#6FB7E9', '#F59AB5', '#A3D977', '#FFB26B', '#F28B66'];
  const SHIRTS = ['#5B6CFF', '#E5452A', '#1F9E89', '#F2A541', '#8E5BD9', '#2F8FD8', '#E85D9A', '#3E4A61'];
  const st = [];
  POS.forEach(([x, z], i) => {
    const g = group(world, x, 0, z);
    const rug = box(3.3, 0.03, 3.2, RUGS[i], g, 0, 0.07, -0.25);
    rug.castShadow = false;
    // aktif halka
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.52, 40), new THREE.MeshBasicMaterial({ color: 0xe5452a, transparent: true, opacity: 0 }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.1, -0.25);
    g.add(ring);
    st.push({ g, ring, i, active: 0, anchor: new THREE.Vector3(x, 2.35, z), tray: new THREE.Vector3(x + 0.62, 0.9, z - 1.0) });
  });

  const P = (i, o) => person(st[i].g, { skin: skins[i], shirt: SHIRTS[i], sit: true, ...o });

  // 1 Genel müdür: cam oda, saat, başlat düğmesi
  {
    const s = st[0];
    chair(s.g, '#3E4A61'); desk(s.g, 1.9, true, false);
    s.scr = laptop(s.g, SCR.budget);
    s.p = P(0, { hair: '#9A9A9A', glasses: true });
    const btn = cyl(0.11, 0.13, 0.06, 10, '#E5452A', s.g, -0.62, 0.86, -0.65);
    s.btn = btn;
    // pulse halkası
    s.pulse = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.05, 48), new THREE.MeshBasicMaterial({ color: 0xe5452a, transparent: true, opacity: 0 }));
    s.pulse.rotation.x = -Math.PI / 2; s.pulse.position.set(POS[0][0], 0.12, POS[0][1]);
    world.add(s.pulse);
  }
  // 2 Ajans masası: kulaklık, yazıcı, duvar ekranı
  {
    const s = st[1];
    chair(s.g, '#C9852C'); desk(s.g);
    s.scr = monitor(s.g, 0.15, SCR.feeds);
    s.p = P(1, { long: true, hair: '#6B3A2A', headset: true });
    const pr = group(s.g, -0.55, 0.82, -0.75);
    box(0.5, 0.22, 0.38, '#E9E4DA', pr, 0, 0.11, 0);
    box(0.36, 0.03, 0.2, '#2B2F3A', pr, 0, 0.23, -0.05);
    s.sheets = [0, 1, 2].map(() => { const m = box(0.3, 0.012, 0.4, '#FFFFFF', pr, 0, 0.12, 0.05); m.visible = false; return m; });
  }
  // 3 Genel yayın yönetmeni: masa, dizüstü; yanında gündem panosu
  {
    const s = st[2];
    chair(s.g, '#1F6E5C'); desk(s.g, 1.7, true, false);
    s.scr = laptop(s.g, SCR.agenda);
    s.p = P(2, { pants: '#2E2E38', bun: true, glasses: true, hair: '#2E2420' });
    const bd = group(s.g, -1.45, 0, -0.55, Math.PI / 2);
    box(2.2, 1.35, 0.06, '#FFFFFF', bd, 0, 1.55, 0);
    box(2.3, 0.06, 0.12, '#9AA7B5', bd, 0, 0.86, 0.04);
    for (const sx of [-1, 1]) box(0.05, 0.9, 0.05, '#9AA7B5', bd, sx * 0.95, 0.45, 0.1);
    s.notes = [];
    const NC = ['#E5452A', '#2F8FD8', '#1F9E89', '#F2A541', '#8E5BD9', '#E85D9A'];
    for (let k = 0; k < 6; k++) {
      const n = box(0.34, 0.42, 0.02, '#FFFFFF', bd, -0.7 + (k % 3) * 0.6, 1.83 - Math.floor(k / 3) * 0.52, 0.05);
      box(0.34, 0.07, 0.025, NC[k], n, 0, 0.17, 0.005);
      box(0.24, 0.12, 0.022, '#C9C4BA', n, -0.02, 0.02, 0.005);
      s.notes.push(n);
    }
    s.checks = [0, 2, 4].map((k) => { const c = box(0.1, 0.1, 0.02, '#1F9E89', bd, -0.7 + (k % 3) * 0.6 + 0.12, 1.92 - Math.floor(k / 3) * 0.5, 0.075); c.visible = false; return c; });
    cyl(0.07, 0.06, 0.13, 8, '#FFFFFF', s.g, 0.62, 0.89, -0.5);
  }
  // 4 Muhabir: dünya küresi, büyüteç
  {
    const s = st[3];
    chair(s.g, '#2F6FB2'); desk(s.g, 1.7, true, false);
    s.scr = laptop(s.g, SCR.search);
    s.p = P(3, { hair: '#1E1A18', cap: '#E5452A' });
    const gl = group(s.g, -0.58, 0.82, -0.72);
    cyl(0.12, 0.14, 0.05, 8, '#8A5A36', gl, 0, 0.025, 0);
    box(0.03, 0.2, 0.03, '#8A5A36', gl, 0, 0.12, 0);
    s.globe = ico(0.17, 1, '#2F8FD8', gl, 0, 0.36, 0);
    ico(0.18, 0, M('#4DAA6A'), s.globe, 0.02, 0.02, 0).scale.set(0.6, 0.6, 1.02);
    s.mag = group(s.g, 0.62, 1.05, -0.55);
    mesh(new THREE.TorusGeometry(0.11, 0.025, 6, 14), M('#2B2F3A'), s.mag, 0, 0, 0);
    box(0.04, 0.18, 0.04, '#8A5A36', s.mag, 0.08, -0.15, 0).rotation.z = 0.6;
  }
  // 5 Editör: kâğıt yığını, kupa
  {
    const s = st[4];
    chair(s.g, '#B04A86'); desk(s.g);
    s.scr = monitor(s.g, 0.1, SCR.write);
    s.p = P(4, { long: true, hair: '#C98B3A', glasses: true });
    s.stack = group(s.g, -0.58, 0.83, -0.68);
    s.stackPages = [0, 1, 2, 3, 4, 5].map((k) => { const m = box(0.3, 0.02, 0.4, '#FFFFFF', s.stack, (k % 2) * 0.01, 0.02 + k * 0.025, 0); m.visible = k < 2; return m; });
    cyl(0.07, 0.06, 0.13, 8, '#F6C85F', s.g, 0.62, 0.89, -0.5);
  }
  // 6 Teyit: mühür, çöp kutusu
  {
    const s = st[5];
    chair(s.g, '#4C8C3A'); desk(s.g);
    s.scr = monitor(s.g, 0.15, SCR.check);
    s.p = P(5, { hair: '#2E2420', glasses: true, bun: true });
    box(0.3, 0.015, 0.4, '#FFFFFF', s.g, -0.5, 0.83, -0.62);
    s.stamp = group(s.g, -0.5, 1.15, -0.62);
    cyl(0.1, 0.1, 0.06, 10, '#E5452A', s.stamp, 0, 0, 0);
    cyl(0.03, 0.03, 0.14, 6, '#8A5A36', s.stamp, 0, 0.1, 0);
    ico(0.06, 0, '#8A5A36', s.stamp, 0, 0.2, 0);
    s.bin = group(s.g, 1.25, 0, -0.3);
    mesh(new THREE.CylinderGeometry(0.24, 0.19, 0.5, 9, 1, true), M('#5A6478', { side: THREE.DoubleSide }), s.bin, 0, 0.25, 0);
    cyl(0.19, 0.19, 0.02, 9, '#5A6478', s.bin, 0, 0.01, 0);
    ico(0.09, 0, '#F1EDE4', s.bin, 0.05, 0.42, 0.03);
    s.binPos = new THREE.Vector3(POS[5][0] + 1.25, 0.45, POS[5][1] - 0.3);
  }
  // 7 Foto editörü: tripodlu kamera
  {
    const s = st[6];
    chair(s.g, '#C9852C'); desk(s.g);
    s.scr = monitor(s.g, 0.15, SCR.photo);
    s.p = P(6, { hair: '#1E1A18', long: true });
    const tri = group(s.g, 1.3, 0, -0.9, -0.6);
    for (let k = 0; k < 3; k++) { const l = box(0.04, 1.2, 0.04, '#2B2F3A', tri, 0, 0.58, 0); l.rotation.set(Math.cos(k * 2.1) * 0.25, 0, Math.sin(k * 2.1) * 0.25); }
    box(0.34, 0.24, 0.22, '#2B2F3A', tri, 0, 1.25, 0);
    cyl(0.08, 0.09, 0.14, 10, '#16202E', tri, 0, 1.25, -0.16).rotation.x = Math.PI / 2;
    s.flash = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
    s.flash.position.set(0, 1.42, -0.05); tri.add(s.flash);
    s.flashLight = new THREE.PointLight(0xfff3d6, 0, 4);
    s.flashLight.position.set(0, 1.45, -0.2); tri.add(s.flashLight);
  }
  // 8 Yayın: sunucu dolabı, duvar ekranı, telefon, anten
  {
    const s = st[7];
    chair(s.g, '#3E4A61'); desk(s.g);
    s.scr = monitor(s.g, 0.15, SCR.publish);
    s.p = P(7, { hair: '#2E2420', cap: '#1F9E89' });
    const rack = group(world, -W + 0.55, 0, -D + 0.55, Math.PI / 4);
    box(0.8, 2, 0.8, '#2B2F3A', rack, 0, 1, 0);
    s.leds = [];
    for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) {
      const m = new THREE.MeshBasicMaterial({ color: 0x3ddc97 });
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.02), m);
      led.position.set(-0.22 + k * 0.12, 0.35 + r * 0.28, 0.41);
      rack.add(led); s.leds.push(led);
    }
    // sol duvardaki büyük ekran
    const tv = group(world, -W + 0.03, 1.6, 1.4, Math.PI / 2);
    box(4.6, 2.5, 0.08, '#2B2F3A', tv, 0, 0, 0);
    s.site = screen(tv, 4.44, 2.34, 0, 0, 0.05, siteDraw, 1280);
    s.siteState = 'old';
    // telefon
    s.phone = group(s.g, -0.55, 0.83, -0.55);
    box(0.16, 0.02, 0.3, '#16202E', s.phone, 0, 0.01, 0);
    s.phoneDot = box(0.05, 0.02, 0.05, '#E5452A', s.phone, 0.03, 0.025, -0.08);
    s.phoneDot.visible = false;
    // anten (arama motorları)
    const ant = group(world, -W + 0.7, 0, D - 0.9);
    cyl(0.25, 0.3, 0.2, 8, '#9AA7B5', ant, 0, 0.1, 0);
    cyl(0.04, 0.05, 2.2, 6, '#9AA7B5', ant, 0, 1.2, 0);
    ico(0.1, 0, '#E5452A', ant, 0, 2.35, 0);
    s.waves = [0, 1, 2].map(() => {
      const w = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 6, 32), new THREE.MeshBasicMaterial({ color: 0xe5452a, transparent: true, opacity: 0 }));
      w.position.set(0, 2.35, 0); w.rotation.y = Math.PI / 4; ant.add(w); return w;
    });
  }

  // Su sebili
  {
    const g = group(world, 7.55, 0, -5.5);
    box(0.42, 0.95, 0.42, '#E9E4DA', g, 0, 0.475, 0);
    box(0.3, 0.04, 0.12, '#2B2F3A', g, 0, 0.7, 0.2);
    cyl(0.17, 0.17, 0.45, 12, M('#8FD3F4', { transparent: true, opacity: 0.75 }), g, 0, 1.2, 0);
    for (let k = 0; k < 3; k++) cyl(0.035, 0.03, 0.09, 8, '#FFFFFF', g, 0.3, 0.05 + k * 0.09, 0.05);
  }
  // Son dakika kayan yazısı (sol duvar)
  let ticker;
  {
    const g = group(world, -W + 0.03, 3.02, 0, Math.PI / 2);
    box(10.6, 0.36, 0.06, '#16202E', g, 0, 0, 0);
    const cv = document.createElement('canvas'); cv.width = 4096; cv.height = 64;
    const c = cv.getContext('2d');
    c.fillStyle = '#16202E'; c.fillRect(0, 0, cv.width, cv.height);
    c.font = '700 34px system-ui, sans-serif'; c.textBaseline = 'middle';
    let x = 20;
    const items = S.ticker.length ? S.ticker : [S.ui.tickerFallback];
    for (let k = 0; x < cv.width; k++) {
      c.fillStyle = '#E5452A'; c.fillRect(x, 20, 24, 24); x += 40;
      const t = items[k % items.length];
      c.fillStyle = '#FFFFFF'; c.fillText(t, x, 33); x += c.measureText(t).width + 50;
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = 0.6;
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 0.28), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    pl.position.z = 0.035; g.add(pl);
    const lab = group(g, -5.0, 0, 0.04);
    box(1.2, 0.34, 0.01, '#E5452A', lab, 0.15, 0, 0);
    screen(lab, 1.14, 0.28, 0.15, 0, 0.008, (c2, w2, h2) => { c2.fillStyle = '#E5452A'; c2.fillRect(0, 0, w2, h2); c2.fillStyle = '#fff'; c2.font = `800 ${Math.round(h2 * 0.55)}px system-ui`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillText(S.ui.breaking, w2 / 2, h2 / 2 + 1); });
    ticker = tex;
  }
  // Kahve buharı
  const steams = [];
  function steam(x, y, z) {
    for (let k = 0; k < 3; k++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
      m.position.set(x, y, z); world.add(m); steams.push({ m, x, y, z, ph: k / 3 });
    }
  }
  steam(POS[4][0] + 0.62, 0.98, POS[4][1] - 0.5);
  steam(POS[2][0] + 0.62, 0.98, POS[2][1] - 0.5);
  // Kahvesini alıp masalar arasında dolaşan çalışan
  const walker = person(world, { skin: '#E0AC7E', shirt: '#F2A541', pants: '#3B4A6B', hair: '#5A3A22', long: true });
  const wArm = walker.arms[1];
  wArm.sh.rotation.x = 0.55; wArm.el.rotation.x = 1.0;
  const wMug = cyl(0.05, 0.045, 0.1, 8, '#FFFFFF', wArm.el, 0, -0.38, -0.04);
  const WP = [[8.1, -4.0, 2.5], [8.1, -0.25, 0], [2.5, -0.3, 1.2], [-5.0, -0.25, 1.8], [2.5, -0.3, 0], [8.1, -0.25, 0]];
  const wSegs = []; let wT = 0;
  for (let k = 0; k < WP.length; k++) {
    const [ax, az, pause] = WP[k], [bx, bz] = WP[(k + 1) % WP.length];
    if (pause) { wSegs.push({ t0: wT, t1: wT + pause, ax, az, bx: ax, bz: az, stop: true, look: [bx, bz] }); wT += pause; }
    const len = Math.hypot(bx - ax, bz - az);
    wSegs.push({ t0: wT, t1: wT + len / 1.0, ax, az, bx, bz }); wT += len / 1.0;
  }
  const W_LEN = wT;
  function animWalker(T) {
    const t = T % W_LEN;
    const sg = wSegs.find((x) => t >= x.t0 && t < x.t1) || wSegs[0];
    const k = (t - sg.t0) / (sg.t1 - sg.t0);
    walker.g.position.set(sg.ax + (sg.bx - sg.ax) * k, 0, sg.az + (sg.bz - sg.az) * k);
    const [dx, dz] = sg.stop ? [sg.look[0] - sg.ax, sg.look[1] - sg.az] : [sg.bx - sg.ax, sg.bz - sg.az];
    const target = Math.atan2(-dx, -dz);
    let dr = target - walker.g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
    walker.g.rotation.y += dr * 0.12;
    const sw = sg.stop ? 0 : Math.sin(T * 7) * 0.45;
    walker.legs[0].rotation.x = sw; walker.legs[1].rotation.x = -sw;
    walker.arms[0].sh.rotation.x = -sw * 0.6;
    walker.g.position.y = sg.stop ? 0 : Math.abs(Math.sin(T * 7)) * 0.03;
  }

  // --- evrak (masadan masaya giden haber) ---
  const doc = group(world);
  const docPaper = box(0.34, 0.025, 0.44, '#FFFFFF', doc, 0, 0, 0);
  const docStripe = box(0.34, 0.03, 0.08, '#E5452A', doc, 0, 0.002, -0.17);
  for (let k = 0; k < 3; k++) box(0.24, 0.03, 0.025, '#B9B3A8', doc, 0, 0.002, -0.05 + k * 0.08);
  const docMat = docPaper.material;
  docPaper.material = docMat.clone();

  // --- zaman çizelgesi ---
  const DWELL = [2.2, 2.6, 2.6, 2.8, 2.8, 2.8, 2.4, 3.2];
  const MOVE = 1.0;
  const segs = [];
  let t0 = 0;
  // Gerçek haber merkezi sırası: ajans → yönetmen → muhabir → editör → teyit → foto → müdür onayı → yayın
  // (istasyon dizinleri: 0 müdür, 1 ajans, 2 yönetmen, 3 muhabir, 4 editör, 5 teyit, 6 foto, 7 yayın)
  const ORDER = [1, 2, 3, 4, 5, 6, 0, 7];
  const stepOf = (r) => ORDER.indexOf(r);
  ORDER.forEach((r, k) => {
    segs.push({ type: 'work', i: r, start: t0, end: t0 + DWELL[r] });
    t0 += DWELL[r];
    if (k < 7) { segs.push({ type: 'move', from: r, to: ORDER[k + 1], start: t0, end: t0 + MOVE }); t0 += MOVE; }
  });
  const ws = (r) => segs.find((x) => x.type === 'work' && x.i === r);
  segs.push({ type: 'rest', start: t0, end: t0 + 2.2 });
  const CYCLE = t0 + 2.2;
  // ret turunda: teyitte elenir, çöpe gider, tur yeniden başlar
  const rejectCut = segs.find((s) => s.type === 'work' && s.i === 5).end;
  const REJECT_LEN = rejectCut + 1.4 + 1.6;

  let lastClock = -9, cycle = 0, ct = 0, last = performance.now(), running = false, swayT = 0, userUntil = 0, curStep = -1, curState = '';
  const isReject = () => cycle % 3 === 1;
  const isRepair = () => cycle % 3 === 2;

  function setStep(i, state) {
    if (i === curStep && state === curState) return;
    curStep = i; curState = state;
    legend.forEach((li, k) => li.classList.toggle('is-on', k === stepOf(i)));
    labels.forEach((l, k) => l.classList.toggle('is-on', k === i));
    const d = S.steps[stepOf(i)];
    let text = d ? d.now : '';
    if (state === 'reject') text = S.ui.rejected;
    if (state === 'repair') text = S.ui.repaired;
    if (state === 'done') text = S.ui.done;
    labels.forEach((l, k) => { l.querySelector('.nr-say').textContent = k === i ? text : ''; });
  }

  const tmp = new THREE.Vector3();
  function placeDoc(a, b, k, lift = 1.5) {
    const e = ease(k);
    tmp.lerpVectors(a, b, e);
    tmp.y += Math.sin(Math.PI * e) * lift;
    doc.position.copy(tmp);
    doc.rotation.set(Math.sin(Math.PI * e) * 0.6, e * Math.PI * 2, 0);
  }

  function animate(dt, now) {
    const reject = isReject();
    const len = reject ? REJECT_LEN : CYCLE;
    ct += dt;
    if (ct >= len) { ct -= len; cycle++; resetCycle(); }
    const T = now / 1000;

    // hangi bölüm
    let seg = segs.find((s) => ct >= s.start && ct < s.end) || segs[segs.length - 1];
    let state = '';
    if (reject && ct >= rejectCut) seg = { type: 'reject', start: rejectCut, end: len };

    st.forEach((s) => { s.target = 0; });
    if (seg.type === 'work') {
      st[seg.i].target = 1;
      const p = (ct - seg.start) / (seg.end - seg.start);
      st[seg.i].p01 = p;
      doc.position.copy(st[seg.i].tray);
      doc.rotation.set(0, 0, 0);
      doc.visible = seg.i > 1 || p > 0.6;
      doc.visible = !(seg.i === 1 && p < 0.7);
      state = seg.i === 5 && p > 0.85 ? (reject ? 'reject' : isRepair() ? 'repair' : '') : '';
      setStep(seg.i, state);
    } else if (seg.type === 'move') {
      doc.visible = true;
      const k = (ct - seg.start) / (seg.end - seg.start);
      placeDoc(st[seg.from].tray, st[seg.to].tray, k);
      st[seg.to].target = 0.4;
    } else if (seg.type === 'reject') {
      const k = clamp((ct - seg.start) / 1.4);
      doc.visible = k < 1;
      placeDoc(st[5].tray, st[5].binPos, k, 0.9);
      doc.scale.setScalar(1 - k * 0.5);
      docPaper.material.color.set(0xffc9bd);
      st[5].target = 1; st[5].p01 = 1;
      setStep(5, 'reject');
    } else {
      doc.visible = false;
      setStep(7, 'done');
    }

    // istasyon yoğunlukları
    st.forEach((s) => {
      s.active += (s.target - s.active) * Math.min(1, dt * 5);
      s.ring.material.opacity = s.active * (0.55 + 0.25 * Math.sin(T * 5));
      const r = s.p;
      if (r && r.arms && r.torsoY < 1) {
        const speed = 6 + s.active * 16;
        r.arms.forEach((a, k) => { a.el.rotation.x = 1.1 + Math.sin(T * speed + k * 1.7 + s.i) * (0.05 + s.active * 0.09); });
        r.head.rotation.y = Math.sin(T * 0.7 + s.i * 2) * 0.25;
        r.head.rotation.x = s.active * Math.sin(T * 3) * 0.06;
      }
      if (s.scr && (s.active > 0.05 || (T * 4 + s.i) % 1 < dt * 4)) s.scr.update(s.active > 0.3 ? (s.p01 ?? 0) : 1, T);
    });

    // 1: düğme, nabız, saat
    const s0 = st[0];
    animWalker(T);
    if (ticker) ticker.offset.x = (T * 0.025) % 1;
    steams.forEach((p) => { const k = (T * 0.5 + p.ph) % 1; p.m.position.set(p.x + Math.sin(k * 6 + p.ph * 9) * 0.03, p.y + k * 0.35, p.z); p.m.material.opacity = Math.sin(k * Math.PI) * 0.5; p.m.scale.setScalar(0.7 + k); });
    if (T - lastClock > 1) { lastClock = T; clocks.forEach((c) => c.update(0, T)); }
    const p0 = s0.active > 0.5 ? s0.p01 : 0;
    s0.btn.position.y = 0.86 - (p0 > 0.1 && p0 < 0.3 ? 0.03 : 0);
    if (s0.active > 0.5 && p0 > 0.15) {
      const k = (p0 - 0.15) / 0.85;
      s0.pulse.scale.setScalar(1 + k * 9);
      s0.pulse.material.opacity = (1 - k) * 0.7;
    } else s0.pulse.material.opacity = 0;
    if (s0.active > 0.5 && p0 < 0.35) { s0.p.arms[0].sh.rotation.x = 0.9; s0.p.arms[0].sh.rotation.z = -0.25; s0.p.arms[0].el.rotation.x = 0.6 + Math.sin(p0 * 30) * 0.15; }
    else { s0.p.arms[0].sh.rotation.x = 0.5; s0.p.arms[0].sh.rotation.z = 0; }

    // 2: yazıcı sayfaları
    const s1 = st[1];
    s1.sheets.forEach((m, k) => {
      const p = s1.active > 0.5 ? clamp((s1.p01 - k * 0.22) / 0.3) : 0;
      m.visible = p > 0 && s1.active > 0.5;
      m.position.z = 0.05 + p * 0.3; m.position.y = 0.12 + k * 0.015;
    });

    // 3: yönetmen tahtada not işaretler
    const s2 = st[2];
    const p2 = s2.active > 0.5 ? s2.p01 : (ct > ws(2).end ? 1 : 0);
    s2.checks.forEach((c, k) => { c.visible = p2 > 0.2 + k * 0.22; });
    s2.notes.forEach((n, k) => { n.material = n.material; n.scale.setScalar(k % 2 && p2 > 0.85 ? 0.85 : 1); });
    // yönetmen panoya bakıp ekrana döner
    s2.p.head.rotation.y = s2.active > 0.5 ? Math.sin(T * 1.4) * 0.6 + 0.4 : s2.p.head.rotation.y;

    // 4: küre ve büyüteç
    const s3 = st[3];
    s3.globe.rotation.y += dt * (0.4 + s3.active * 3);
    s3.mag.position.x = 0.62 + Math.sin(T * 2) * 0.08 * (0.3 + s3.active);
    s3.mag.position.y = 1.05 + Math.cos(T * 2.6) * 0.05 * (0.3 + s3.active);

    // 5: kâğıt yığını büyür
    const s4 = st[4];
    const p4 = s4.active > 0.5 ? s4.p01 : 0;
    s4.stackPages.forEach((m, k) => { m.visible = k < 2 + Math.floor(p4 * 4.5); });

    // 6: mühür
    const s5 = st[5];
    const p5 = s5.active > 0.5 ? s5.p01 : 0;
    s5.stamp.position.y = 1.15 - (p5 > 0.6 ? Math.max(0, Math.sin((p5 - 0.6) * 25)) * 0.28 : 0);
    s5.scr.update(s5.active > 0.3 ? p5 : 1, T, reject ? 'reject' : isRepair() ? 'repair' : 'ok');

    // 7: flaş
    const s6 = st[6];
    const p6 = s6.active > 0.5 ? s6.p01 : 0;
    const fl = p6 > 0.55 && p6 < 0.7 ? 1 - Math.abs(p6 - 0.62) / 0.08 : 0;
    s6.flash.material.opacity = fl; s6.flashLight.intensity = fl * 6;

    // 8: sunucu ışıkları, duvar ekranı, telefon, anten
    const s7 = st[7];
    s7.leds.forEach((l, k) => { const on = Math.sin(T * (3 + s7.active * 12) + k * 1.9) > (s7.active > 0.5 ? -0.2 : 0.4); l.material.color.set(on ? (k % 5 ? 0x3ddc97 : 0xf6c85f) : 0x1b3a2c); });
    const p7 = s7.active > 0.5 ? s7.p01 : 0;
    const live = (s7.active > 0.5 && p7 > 0.6) || (seg.type === 'rest' && !reject);
    siteScreen = s7.site; s7.site.state = live ? 'live' : 'old';
    if ((live ? 'live' : 'old') !== s7.siteState) { s7.siteState = live ? 'live' : 'old'; if (live) { siteIdx = 0; siteNext = T + 8; } }
    if (!live && T > siteNext) { siteIdx = (siteIdx + 1) % Math.max(1, NEWS.length); siteNext = T + 6; }
    if (T - (s7.siteDrawn || 0) > 0.2) { s7.siteDrawn = T; s7.site.update(live ? 1 : 1 - (siteNext - T) / 6, T, s7.site.state); }
    s7.phoneDot.visible = live;
    s7.phone.position.x = -0.55 + (live && p7 > 0.6 && p7 < 0.9 ? Math.sin(T * 60) * 0.01 : 0);
    s7.waves.forEach((w, k) => {
      if (!live) { w.material.opacity = 0; return; }
      const ph = ((T * 0.8 + k / 3) % 1);
      w.scale.setScalar(1 + ph * 4); w.material.opacity = (1 - ph) * 0.8;
    });
    if (s7.active > 0.3) s7.scr.update(p7, T);
  }

  function resetCycle() {
    doc.scale.setScalar(1);
    docPaper.material.color.set(0xffffff);
  }

  // --- etiketler ---
  const labels = st.map((_, ri) => {
    const i = stepOf(ri), d = S.steps[i];
    const el = document.createElement('div');
    el.className = 'nr-label';
    const r = document.createElement('span'); r.className = 'nr-label-r'; r.textContent = d.role;
    const say = document.createElement('span'); say.className = 'nr-say';
    const top = document.createElement('span'); top.className = 'nr-label-top'; top.append(r);
    el.append(top, say);
    labelsEl.append(el);
    return el;
  });

  // --- boyut, kamera ---
  let w = 0, h = 0;
  function resize() {
    w = stage.clientWidth; h = stage.clientHeight;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const view = aspect < 1.2 ? 16.5 / aspect : Math.max(13, 20.5 / aspect);
    camera.left = (-view * aspect) / 2; camera.right = (view * aspect) / 2;
    camera.top = view / 2; camera.bottom = -view / 2;
    camera.updateProjectionMatrix();
  }

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true;
  controls.minPolarAngle = 0.55; controls.maxPolarAngle = 1.15;
  controls.target.set(TX, 0.6, TZ);
  if (coarse || reduce) controls.enabled = false;
  renderer.domElement.style.touchAction = 'pan-y';
  controls.addEventListener('start', () => { userUntil = performance.now() + 8000; root.classList.add('nr-dragged'); });

  const baseAz = Math.atan2(BASE.x - TX, BASE.z - TZ), baseR = Math.hypot(BASE.x - TX, BASE.z - TZ);
  function sway(dt) {
    if (performance.now() < userUntil) return;
    swayT += dt;
    const az = baseAz + Math.sin(swayT * 0.09) * 0.32;
    const cur = Math.atan2(camera.position.x - TX, camera.position.z - TZ);
    const next = cur + (az - cur) * Math.min(1, dt * 0.8);
    camera.position.x = TX + Math.sin(next) * baseR; camera.position.z = TZ + Math.cos(next) * baseR;
    camera.position.y += (BASE.y - camera.position.y) * Math.min(1, dt * 0.8);
    camera.lookAt(TX, 0.6, TZ);
  }

  const v = new THREE.Vector3();
  function placeLabels() {
    st.forEach((s, i) => {
      s.p.head.getWorldPosition(v); v.y += 0.5; v.project(camera);
      labels[i].style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -100%)`;
    });
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    animate(dt, now);
    sway(dt);
    controls.update();
    renderer.render(scene, camera);
    placeLabels();
    requestAnimationFrame(frame);
  }
  function start() { if (running || reduce) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function stop() { running = false; }
  function still() { animate(0, performance.now()); renderer.render(scene, camera); placeLabels(); }

  // adıma atla
  legend.forEach((li, i) => {
    li.querySelector('button')?.addEventListener('click', () => {
      const seg = ws(ORDER[i]);
      if (isReject() && i > stepOf(5)) cycle++;
      ct = seg.start + 0.01;
      if (reduce) { ct = seg.start + (seg.end - seg.start) * 0.7; still(); }
    });
  });

  resize();
  new ResizeObserver(() => { resize(); if (!running) still(); }).observe(stage);
  if (reduce) { ct = ws(3).start + 1.6; still(); }
  new IntersectionObserver((es) => { es[0].isIntersecting ? start() : stop(); }, { threshold: 0.05 }).observe(stage);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  root.classList.add('nr-ready');
}
