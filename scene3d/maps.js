/*
  DEAD FILE: the rooms the table can stand in.
  Each room paints its own walls and floor, puts things in the dark around the table, hangs its own light over it,
  and keeps a few things moving (a television, candles, a neon sign, a fan). Everything is drawn at runtime.
*/
export function makeRooms(c) {
  const { THREE, cnv, tex, blot, splat, drip, grime, line, rand, v3, TABLE_Y, RoundedBoxGeometry, clothNormal } = c;
  const W = 7, H = 4.2, R = W / 2;

  /* ---------------- paint ---------------- */
  const rep = (t, x, y = x) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  function concrete(base, n, writing) {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
    grime(g, 1024, 1024, n, 0.55);
    for (let i = 0; i < 14; i++) drip(g, rand(0, 1024), rand(0, 300), rand(200, 700), rand(4, 14), `rgba(0,0,0,${rand(0.15, 0.35)})`);
    if (writing) writing(g, 1024, 1024);
    return cv;
  }
  // days counted on the wall, in fives, by someone who stopped counting
  function tallies(g, x0, y0, groups) {
    g.strokeStyle = 'rgba(205,195,175,.55)'; g.lineWidth = 3; g.lineCap = 'round';
    for (let k = 0; k < groups; k++) {
      const x = x0 + (k % 9) * 58, y = y0 + Math.floor(k / 9) * 70;
      for (let i = 0; i < 4; i++) line(g, x + i * 10 + rand(-2, 2), y + rand(-3, 3), x + i * 10 + rand(-2, 2), y + 44 + rand(-3, 3));
      if (k < groups - 1) line(g, x - 6, y + 34, x + 38, y + 8);
    }
  }
  function scrawl(g, text, x, y, size, col, rot = 0) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.font = `700 ${size}px 'IBM Plex Mono', monospace`;
    g.fillStyle = col;
    // letters drawn by a hand that shook
    let cx = 0;
    for (const ch of text) { g.save(); g.translate(cx, rand(-3, 3)); g.rotate(rand(-0.08, 0.08)); g.fillText(ch, 0, 0); g.restore(); cx += size * 0.62; }
    for (let i = 0; i < text.length; i += 2) drip(g, rand(0, cx), size * 0.1, rand(20, 90), rand(2, 4), col);
    g.restore();
  }
  function tiles(base, grout, n, size, blood) {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = grout; g.fillRect(0, 0, 1024, 1024);
    const s = 1024 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = rand(-10, 10);
      g.fillStyle = base; g.fillRect(i * s + size, j * s + size, s - size * 2, s - size * 2);
      g.fillStyle = `rgba(${k > 0 ? '255,255,255' : '0,0,0'},${Math.abs(k) / 120})`; g.fillRect(i * s + size, j * s + size, s - size * 2, s - size * 2);
      if (Math.random() < 0.06) { g.strokeStyle = 'rgba(20,18,16,.6)'; g.lineWidth = 1.5; line(g, i * s + rand(0, s), j * s, i * s + rand(0, s), j * s + s); }
    }
    grime(g, 1024, 1024, 40, 0.5);
    for (let i = 0; i < 18; i++) drip(g, rand(0, 1024), rand(0, 500), rand(150, 600), rand(3, 9), `rgba(${rand(60, 90) | 0},${rand(30, 45) | 0},${rand(10, 20) | 0},${rand(0.2, 0.45)})`);
    if (blood) {
      for (let i = 0; i < 7; i++) {
        const x = rand(40, 980), y = rand(560, 980);
        // hands that slid down the tiles
        g.save(); g.translate(x, y); g.rotate(rand(-0.4, 0.4));
        const gr = g.createLinearGradient(0, -160, 0, 30); gr.addColorStop(0, 'rgba(80,6,8,0)'); gr.addColorStop(1, `rgba(${rand(60, 90) | 0},6,8,${rand(0.5, 0.8)})`);
        g.fillStyle = gr; for (let f = 0; f < 4; f++) g.fillRect(f * 13 - 26, -rand(90, 170), 8, 200);
        g.restore();
      }
    }
    return cv;
  }
  function wallpaper() {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = '#5b4a30'; g.fillRect(0, 0, 1024, 1024);
    for (let x = 0; x < 1024; x += 128) { g.fillStyle = 'rgba(30,22,10,.22)'; g.fillRect(x, 0, 18, 1024); g.fillStyle = 'rgba(255,230,170,.05)'; g.fillRect(x + 64, 0, 40, 1024); }
    // a damask flower, over and over, gone brown
    g.strokeStyle = 'rgba(40,28,12,.45)'; g.fillStyle = 'rgba(40,28,12,.28)'; g.lineWidth = 3;
    for (let y = 0; y < 1024 + 128; y += 128) for (let x = (y / 128) % 2 ? 64 : 0; x < 1024 + 64; x += 128) {
      g.save(); g.translate(x, y);
      for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(sx * 40, -30, sx * 30, 10, 0, 40); g.stroke(); g.beginPath(); g.ellipse(sx * 18, -4, 8, 16, sx * 0.5, 0, Math.PI * 2); g.fill(); }
      g.beginPath(); g.arc(0, 0, 7, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    grime(g, 1024, 1024, 26, 0.45);
    // water came through the ceiling
    for (let i = 0; i < 4; i++) {
      const x = rand(0, 1024), w = rand(60, 200);
      const gr = g.createLinearGradient(0, 0, 0, rand(300, 800)); gr.addColorStop(0, 'rgba(60,40,10,.55)'); gr.addColorStop(1, 'rgba(60,40,10,0)');
      g.fillStyle = gr; g.fillRect(x, 0, w, 900);
      g.strokeStyle = 'rgba(50,30,8,.5)'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k <= 20; k++) g.lineTo(x + k * w / 20, rand(240, 320)); g.stroke();
    }
    // strips torn off, plaster underneath
    for (let i = 0; i < 5; i++) {
      const x = rand(0, 1000), y = rand(200, 900), w = rand(30, 90), h = rand(80, 260);
      g.fillStyle = '#8d8676'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + rand(-10, 10)); g.lineTo(x + w * rand(0.6, 1.1), y + h); g.lineTo(x + w * rand(-0.1, 0.3), y + h * rand(0.6, 1)); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(30,20,8,.6)'; g.lineWidth = 2; g.stroke();
    }
    return cv;
  }
  function carpet() {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = '#3c2216'; g.fillRect(0, 0, 1024, 1024);
    for (let y = 0; y < 1024; y += 64) for (let x = 0; x < 1024; x += 64) {
      g.fillStyle = (x / 64 + y / 64) % 2 ? 'rgba(120,60,20,.35)' : 'rgba(20,40,40,.25)';
      g.beginPath(); g.moveTo(x + 32, y + 4); g.lineTo(x + 60, y + 32); g.lineTo(x + 32, y + 60); g.lineTo(x + 4, y + 32); g.closePath(); g.fill();
    }
    for (let i = 0; i < 8000; i++) { g.fillStyle = `rgba(0,0,0,${rand(0.05, 0.2)})`; g.fillRect(rand(0, 1024), rand(0, 1024), 2, 2); }
    grime(g, 1024, 1024, 50, 0.6);
    for (let i = 0; i < 6; i++) blot(g, rand(0, 1024), rand(0, 1024), rand(40, 120), `rgba(${rand(30, 60) | 0},${rand(8, 18) | 0},6,${rand(0.4, 0.7)})`);
    return cv;
  }
  function stone() {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = '#1b1a18'; g.fillRect(0, 0, 1024, 1024);
    const bh = 96;
    for (let r = 0; r * bh < 1024; r++) {
      const off = r % 2 ? 0 : rand(60, 120);
      for (let x = -off; x < 1024; ) {
        const bw = rand(150, 260), k = rand(28, 52) | 0;
        g.fillStyle = `rgb(${k},${k - 2},${k - 5})`; g.fillRect(x + 4, r * bh + 4, bw - 8, bh - 8);
        g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(x + 4, r * bh + 4, bw - 8, 6);
        x += bw;
      }
    }
    grime(g, 1024, 1024, 60, 0.6);
    // moss where the water runs
    for (let i = 0; i < 16; i++) blot(g, rand(0, 1024), rand(500, 1024), rand(30, 90), `rgba(${rand(20, 35) | 0},${rand(35, 55) | 0},${rand(15, 25) | 0},${rand(0.3, 0.6)})`);
    for (let i = 0; i < 10; i++) drip(g, rand(0, 1024), rand(0, 400), rand(200, 600), rand(4, 10), 'rgba(0,0,0,.35)');
    return cv;
  }
  function wardWall(writing) {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = '#b3ad98'; g.fillRect(0, 0, 1024, 1024);
    g.fillStyle = '#34453a'; g.fillRect(0, 560, 1024, 464);
    g.fillStyle = '#1d2620'; g.fillRect(0, 548, 1024, 14);
    grime(g, 1024, 1024, 50, 0.5);
    // paint chipped off, plaster underneath
    for (let i = 0; i < 70; i++) { const x = rand(0, 1024), y = rand(0, 1024); g.fillStyle = y > 560 ? 'rgba(140,135,118,.8)' : 'rgba(110,104,90,.6)'; g.beginPath(); g.ellipse(x, y, rand(3, 22), rand(2, 12), rand(0, 3), 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < 12; i++) drip(g, rand(0, 1024), rand(0, 200), rand(200, 500), rand(3, 8), 'rgba(60,50,30,.35)');
    if (writing) writing(g, 1024, 1024);
    return cv;
  }
  function checker(a, b, n) {
    const [cv, g] = cnv(1024, 1024);
    const s = 1024 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * s, j * s, s, s); }
    grime(g, 1024, 1024, 70, 0.6);
    for (let i = 0; i < 4; i++) blot(g, rand(0, 1024), rand(0, 1024), rand(50, 140), 'rgba(60,40,20,.35)');
    return cv;
  }
  function steel(bloody) {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = '#5e605f'; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${rand(0.03, 0.09)})`; g.lineWidth = 1; const y = rand(0, 1024); line(g, 0, y, 1024, y + rand(-4, 4)); }
    for (let i = 0; i < 200; i++) { g.strokeStyle = `rgba(220,220,220,${rand(0.05, 0.18)})`; g.lineWidth = rand(0.5, 1.4); const x = rand(0, 1024), y = rand(0, 1024), a = rand(0, 6.3), l = rand(10, 90); line(g, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l); }
    grime(g, 1024, 1024, 30, 0.4);
    if (bloody) for (let i = 0; i < 9; i++) splat(g, rand(200, 820), rand(200, 820), rand(10, 30), `rgba(${rand(50, 80) | 0},6,8,${rand(0.35, 0.7)})`);
    return cv;
  }

  /* ---------------- pieces ---------------- */
  const std = (o) => new THREE.MeshStandardMaterial(o);
  function shell(group, walls, floor, ceil) {
    const mk = (mat, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.receiveShadow = true; group.add(m); return m; };
    const [n, s, e, w] = walls;
    mk(n, W, H).position.set(0, H / 2, -R);
    const sw = mk(s, W, H); sw.position.set(0, H / 2, R); sw.rotation.y = Math.PI;
    const ew = mk(e, W, H); ew.position.set(R, H / 2, 0); ew.rotation.y = -Math.PI / 2;
    const ww = mk(w, W, H); ww.position.set(-R, H / 2, 0); ww.rotation.y = Math.PI / 2;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), floor); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; group.add(fl);
    const cl = mk(ceil, W, W); cl.rotation.x = Math.PI / 2; cl.position.y = H;
  }
  const box = (g, mat, w, h, d, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  const cyl = (g, mat, r0, r1, h, x, y, z, seg = 16) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  function flameTex() {
    const [cv, g] = cnv(64, 128);
    const gr = g.createRadialGradient(32, 84, 2, 32, 74, 46);
    gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,190,90,.9)'); gr.addColorStop(0.6, 'rgba(255,90,20,.35)'); gr.addColorStop(1, 'rgba(255,60,0,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(32, 4); g.quadraticCurveTo(60, 70, 32, 124); g.quadraticCurveTo(4, 70, 32, 4); g.fill();
    return tex(cv);
  }
  let flameT = null;
  function candle(g, x, y, z, h, list) {
    const wax = std({ color: 0xcfc3a6, roughness: 0.7, emissive: new THREE.Color(0.06, 0.04, 0.02) });
    const body = cyl(g, wax, 0.018, 0.02, h, x, y + h / 2, z, 12);
    for (let i = 0; i < 3; i++) { const d = cyl(g, wax, 0.004, 0.006, rand(0.02, 0.06), x + rand(-0.02, 0.02), y + h - rand(0.01, 0.04), z + rand(-0.02, 0.02), 6); d.castShadow = false; }
    flameT = flameT || flameTex();
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameT, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    fl.scale.set(0.035, 0.07, 1); fl.position.set(x, y + h + 0.03, z); g.add(fl);
    list.push({ fl, ph: rand(0, 9), body });
    return body;
  }
  function stepFlames(list, t, dt) {
    for (const c of list) { const k = 0.85 + Math.sin(t * 9 + c.ph) * 0.08 + Math.sin(t * 23 + c.ph * 2) * 0.06; c.fl.scale.set(0.035 * k, 0.07 * (0.9 + 0.2 * Math.sin(t * 13 + c.ph)), 1); c.fl.material.rotation = Math.sin(t * 3 + c.ph) * 0.08; }
  }

  /* ---------------- the light over the table ---------------- */
  function fixture(style) {
    const g = new THREE.Group();
    let bulbMat;
    if (style === 'tube') {
      // a fluorescent fitting, one tube dead
      const housing = std({ color: 0xb8bcb8, metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide });
      box(g, housing, 1.25, 0.05, 0.2, 0, 0.02, 0).castShadow = false;
      bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 3.4, 3.6) });
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.15, 12), bulbMat); tube.rotation.z = Math.PI / 2; tube.position.set(0, -0.025, 0.045); g.add(tube);
      const dead = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.15, 12), std({ color: 0x8a8f8a, roughness: 0.3 })); dead.rotation.z = Math.PI / 2; dead.position.set(0, -0.025, -0.045); g.add(dead);
      for (const x of [-0.6, 0.6]) box(g, housing, 0.03, 0.05, 0.2, x, -0.02, 0).castShadow = false;
    } else if (style === 'bare') {
      bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.0, 1.8) });
      const sock = cyl(g, std({ color: 0x2a2520, roughness: 0.6 }), 0.016, 0.018, 0.05, 0, 0.0, 0, 12); sock.castShadow = false;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), bulbMat); b.scale.set(1, 1.3, 1); b.position.y = -0.055; g.add(b);
    } else if (style === 'ring') {
      // an iron ring of candles
      const iron = std({ color: 0x141312, metalness: 0.8, roughness: 0.6 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 8, 48), iron); ring.rotation.x = Math.PI / 2; g.add(ring);
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2, ch = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 6), iron); ch.position.set(Math.cos(a) * 0.17, 0.24, Math.sin(a) * 0.17); ch.rotation.z = Math.cos(a) * -0.6; ch.rotation.x = Math.sin(a) * 0.6; g.add(ch); }
      bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 1) });
      g.userData.flames = [];
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; candle(g, Math.cos(a) * 0.34, 0.01, Math.sin(a) * 0.34, rand(0.06, 0.12), g.userData.flames); }
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), bulbMat); glow.position.y = -0.04; glow.visible = false; g.add(glow);
    } else if (style === 'cage') {
      const wire = std({ color: 0x1d1f1c, metalness: 0.7, roughness: 0.5 });
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.2, 0.1, 32, 1, true), std({ color: 0x2f3a30, metalness: 0.5, roughness: 0.5, side: THREE.DoubleSide })); g.add(shade);
      bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 3.6, 2.6) });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), bulbMat); b.position.y = -0.09; g.add(b);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, bar = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.16, 4), wire); bar.position.set(Math.cos(a) * 0.075, -0.12, Math.sin(a) * 0.075); g.add(bar); }
      for (const y of [-0.06, -0.2]) { const r = new THREE.Mesh(new THREE.TorusGeometry(y < -0.1 ? 0.04 : 0.077, 0.003, 4, 24), wire); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
    } else {
      const shadeMat = std({ color: 0x1c1d1a, metalness: 0.7, roughness: 0.45, side: THREE.DoubleSide });
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.25, 0.17, 40, 1, true), shadeMat));
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.245, 0.165, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0x6b5a3e, side: THREE.BackSide })));
      bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.1, 2) });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 20, 16), bulbMat); b.position.y = -0.06; g.add(b);
    }
    return { g, bulbMat };
  }

  /* ---------------- the rooms ---------------- */
  const ROOMS = {
    // the clearing: no walls, only trees, rain, a car with its lights on the table, one bulb on a wire
    woods() {
      const g = new THREE.Group(), step = [];
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), std({ map: rep(tex(mud()), 8), roughness: 0.55, metalness: 0.05 }));
      ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
      const barkM = std({ map: rep(tex(bark()), 1, 3), roughness: 0.95 });
      for (let i = 0; i < 34; i++) {
        const a = rand(0, Math.PI * 2), r = i < 12 ? rand(2.4, 4.2) : rand(4.2, 11), rad = rand(0.1, 0.3), h = rand(7, 12);
        const t = cyl(g, barkM, rad * 0.7, rad, h, Math.cos(a) * r, h / 2, Math.sin(a) * r, 9);
        t.rotation.z = rand(-0.05, 0.05); t.rotation.x = rand(-0.05, 0.05);
        for (let k = 0; k < 3; k++) { const b = cyl(g, barkM, 0.02, rand(0.04, 0.07), rand(0.8, 2), t.position.x, rand(2.5, 6), t.position.z, 6); b.rotation.z = rand(0.6, 1.3) * (Math.random() < 0.5 ? -1 : 1); b.rotation.y = rand(0, 6.3); }
      }
      // the car, its lights left on, pointed at the table
      const car = new THREE.Group(); car.position.set(3.6, 0, 2.4); car.lookAt(0, 0, 0); g.add(car);
      const paint = std({ color: 0x15171a, metalness: 0.6, roughness: 0.35 });
      const bodyC = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.62, 4.3, 3, 0.12), paint); bodyC.position.y = 0.62; bodyC.castShadow = true; car.add(bodyC);
      const cab = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.55, 2.1, 3, 0.15), std({ color: 0x0b0c0e, metalness: 0.5, roughness: 0.2 })); cab.position.set(0, 1.18, -0.3); car.add(cab);
      for (const [x, z] of [[-0.85, 1.35], [0.85, 1.35], [-0.85, -1.35], [0.85, -1.35]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.24, 18), std({ color: 0x070707, roughness: 0.9 })); w.rotation.z = Math.PI / 2; w.position.set(x, 0.33, z); car.add(w); }
      const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 3.0, 2.4) });
      for (const x of [-0.6, 0.6]) {
        const hl = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), lampM); hl.position.set(x, 0.7, 2.152); car.add(hl);
        const sp = new THREE.SpotLight(0xfff0d0, 7, 12, 0.32, 0.6, 1.3); sp.position.set(x, 0.7, 2.2); car.add(sp);
        const tg = new THREE.Object3D(); tg.position.set(x * 0.3, 0.2, 8); car.add(tg); sp.target = tg;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9, 4.5, 24, 1, true), new THREE.ShaderMaterial({
          vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
          fragmentShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float h = clamp(0.5 + vY / 4.5, 0.0, 1.0); float f = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(vec3(1.0, 0.95, 0.85) * 0.05 * h * h * f, 1.0); }',
          transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        cone.position.set(x, 0.7, 2.2 + 2.25); cone.rotation.x = -Math.PI / 2; car.add(cone);
      }
      // a little moon through the branches, enough to see the trees stand there
      const moon = new THREE.DirectionalLight(0x4a5c80, 0.55); moon.position.set(-4, 9, -3); g.add(moon);
      // the wire the bulb hangs from, strung between two trees
      const wireM = std({ color: 0x0a0a0a });
      for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 4.6, 4), wireM); w.position.set(s * 2.1, 4.15, -0.3); w.rotation.z = s * Math.PI / 2.15; g.add(w); }
      // rain: streaks falling through the light
      const N = 1400, pos = new Float32Array(N * 6), seeds = [];
      for (let i = 0; i < N; i++) { const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 4.5; seeds.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: rand(0, 5), v: rand(6, 8) }); }
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0x8a96a0, transparent: true, opacity: 0.32, depthWrite: false }));
      rain.frustumCulled = false; g.add(rain);
      step.push((dt) => {
        for (let i = 0; i < N; i++) {
          const p = seeds[i]; p.y -= p.v * dt;
          const top = Math.hypot(p.x, p.z) < 0.78 ? 0.77 : 0.01; // it lands on the table or in the mud
          if (p.y < top) { p.y += 5; }
          pos.set([p.x, p.y, p.z, p.x + 0.01, p.y + 0.12, p.z], i * 6);
        }
        rg.attributes.position.needsUpdate = true;
      });
      return { g, step, lamp: { style: 'bare', color: 0xffd6a8, intensity: 8, beam: [0.9, 0.85, 0.75], bulb: [4, 3.2, 2.2] }, fog: [0x070a0d, 0.12], bg: 0x030405, fill: [0x2a3442, 0x0a0806, 0.45], table: 'wet', sound: 'woods' };
    },
    // a cellar: concrete, pipes, days counted on the wall, a mattress somebody slept on
    cellar() {
      const g = new THREE.Group(), step = [];
      const wall = std({ map: rep(tex(concrete('#26231f', 50)), 2, 1.2), roughness: 1 });
      const counted = std({ map: tex(concrete('#26231f', 50, (cg) => {
        tallies(cg, 120, 300, 23);
        scrawl(cg, 'LET ME OUT', 300, 640, 54, 'rgba(70,8,10,.75)', -0.04);
      })), roughness: 1 });
      shell(g, [counted, wall, wall, wall], std({ map: rep(tex(concrete('#2a2723', 70)), 3), roughness: 0.95 }), std({ color: 0x0d0c0b, roughness: 1 }));
      const rust = std({ color: 0x3b2618, metalness: 0.6, roughness: 0.75 });
      for (const [y, r] of [[3.2, 0.06], [3.42, 0.045], [3.6, 0.035]]) { const p = cyl(g, rust, r, r, W - 0.2, 0, y, -R + 0.25); p.rotation.z = Math.PI / 2; }
      cyl(g, rust, 0.07, 0.07, H, R - 0.3, H / 2, -R + 0.3);
      const valve = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.014, 6, 20), std({ color: 0x5a1010, metalness: 0.5, roughness: 0.6 })); valve.position.set(R - 0.3, 1.5, -R + 0.42); g.add(valve);
      // the shelf of jars
      const wood = std({ color: 0x2a1c12, roughness: 0.9 });
      for (const y of [0.6, 1.2, 1.8]) box(g, wood, 1.6, 0.04, 0.35, -R + 0.22, y, -0.8, Math.PI / 2);
      const jar = std({ color: 0x4f5a3a, roughness: 0.15, transparent: true, opacity: 0.55 });
      for (let i = 0; i < 14; i++) cyl(g, jar, 0.05, 0.05, rand(0.12, 0.22), -R + 0.22 + rand(-0.08, 0.08), [0.6, 1.2, 1.8][i % 3] + 0.1, -1.5 + rand(0, 1.4), 10);
      // a mattress on the floor, stained
      const [mc, mg] = cnv(512, 512); mg.fillStyle = '#5e5648'; mg.fillRect(0, 0, 512, 512); grime(mg, 512, 512, 30, 0.5);
      for (let i = 0; i < 4; i++) blot(mg, rand(100, 400), rand(100, 400), rand(40, 110), `rgba(${rand(40, 70) | 0},${rand(20, 30) | 0},8,.55)`);
      const mat = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.14, 1.9, 3, 0.05), std({ map: tex(mc), roughness: 0.95 })); mat.position.set(2.5, 0.07, 1.3); mat.rotation.y = 0.2; mat.castShadow = true; mat.receiveShadow = true; g.add(mat);
      cyl(g, std({ color: 0x3a3c3a, metalness: 0.7, roughness: 0.5 }), 0.13, 0.11, 0.28, -2.3, 0.14, 2.2, 18);
      // a chain hanging from the ceiling, swaying
      const chain = new THREE.Group(); chain.position.set(-1.9, H, -1.6); g.add(chain);
      const link = std({ color: 0x2a2a2a, metalness: 0.9, roughness: 0.4 });
      for (let i = 0; i < 22; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.006, 4, 10), link); l.position.y = -0.04 - i * 0.042; l.rotation.y = i % 2 ? Math.PI / 2 : 0; l.scale.y = 1.5; chain.add(l); }
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.01, 6, 16, Math.PI * 1.4), link); hook.position.y = -1.0; chain.add(hook);
      step.push((dt, t) => { chain.rotation.z = Math.sin(t * 0.7) * 0.03; chain.rotation.x = Math.sin(t * 0.53 + 1) * 0.02; });
      return { g, step, lamp: { style: 'shade', color: 0xffd6a0, intensity: 9, beam: [1, 0.82, 0.6], bulb: [4, 3.1, 2] }, fog: [0x050403, 0.13], bg: 0x030202, fill: [0x3a3a48, 0x1a0e08, 0.55], table: 'wood', sound: 'cellar' };
    },

    // the cold room: white tiles, a drain, meat hooks on a rail, a fluorescent tube that will not stay on
    cold() {
      const g = new THREE.Group(), step = [];
      const tileT = rep(tex(tiles('#a2a9a4', '#6b706c', 16, 1.2, true)), 2, 1.2);
      const wall = std({ map: tileT, roughness: 0.35, metalness: 0.05 });
      const floorT = rep(tex(tiles('#4a4f4c', '#2e312f', 12, 1.6, false)), 4);
      shell(g, [wall, wall, wall, wall], std({ map: floorT, roughness: 0.3, metalness: 0.05 }), std({ color: 0x1a1c1b, roughness: 0.9 }));
      // the drain, and what runs to it
      const drain = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), std({ color: 0x0d0e0d, metalness: 0.8, roughness: 0.4 })); drain.rotation.x = -Math.PI / 2; drain.position.set(1.9, 0.003, 1.4); g.add(drain);
      const [sc, sg] = cnv(512, 512); for (let i = 0; i < 6; i++) { sg.strokeStyle = `rgba(255,255,255,${rand(0.4, 0.8)})`; sg.lineWidth = rand(6, 20); sg.beginPath(); sg.moveTo(256, 256); sg.bezierCurveTo(rand(0, 512), rand(0, 512), rand(0, 512), rand(0, 512), rand(0, 512), rand(0, 512)); sg.stroke(); }
      const stain = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), std({ color: 0x2a0407, roughness: 0.2, transparent: true, alphaMap: new THREE.CanvasTexture(sc), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      stain.rotation.x = -Math.PI / 2; stain.position.set(1.9, 0.004, 1.4); g.add(stain);
      // hooks on rails, two of them carrying something wrapped in plastic
      const steelM = std({ color: 0x7b807d, metalness: 0.85, roughness: 0.35 });
      for (const z of [-2.3, 2.5]) {
        box(g, steelM, W - 0.4, 0.06, 0.06, 0, 3.4, z);
        for (let i = 0; i < 6; i++) {
          const x = -2.6 + i * 1.05 + rand(-0.15, 0.15), drop = rand(0.5, 1.1);
          const piv = new THREE.Group(); piv.position.set(x, 3.37, z); g.add(piv);
          const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, drop, 5), steelM); ch.position.y = -drop / 2; piv.add(ch);
          const hk = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.009, 6, 16, Math.PI * 1.5), steelM); hk.position.y = -drop - 0.05; hk.rotation.z = Math.PI * 0.75; piv.add(hk);
          if ((i === 1 && z < 0) || (i === 4 && z > 0)) {
            const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.8, 6, 12), std({ color: 0x3a0d0c, roughness: 0.6 }));
            inner.position.y = -drop - 0.62; inner.scale.set(1, 1, 0.7); piv.add(inner);
            const wrap = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.86, 6, 12), std({ color: 0xcfd6d2, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.4, depthWrite: false }));
            wrap.position.copy(inner.position); wrap.scale.set(1.02, 1, 0.75); piv.add(wrap);
          }
          const ph = rand(0, 9);
          step.push((dt, t) => { piv.rotation.z = Math.sin(t * 0.6 + ph) * 0.025; });
        }
      }
      // a strip curtain over the door
      const strip = std({ color: 0x9fb1ac, transparent: true, opacity: 0.32, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false });
      for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 2.2), strip); st.position.set(R - 0.05, 1.1, -0.75 + i * 0.17); st.rotation.y = -Math.PI / 2 + rand(-0.05, 0.05); g.add(st); }
      box(g, std({ color: 0x050605, roughness: 1 }), 0.02, 2.3, 1.6, R - 0.01, 1.15, 0);
      return { g, step, lamp: { style: 'tube', color: 0xdff4ff, intensity: 8.5, beam: [0.75, 0.92, 1], bulb: [2.6, 3.4, 3.6] }, fog: [0x050708, 0.11], bg: 0x030405, fill: [0x3d4850, 0x0e1213, 0.55], table: 'steel', flicker: 0.35, sound: 'cold' };
    },

    // room 13: wallpaper coming off, a bed nobody should sleep in, a television showing nothing, a sign outside that is lying
    motel() {
      const g = new THREE.Group(), step = [];
      const paper = std({ map: rep(tex(wallpaper()), 2, 1.2), roughness: 0.9 });
      shell(g, [paper, paper, paper, paper], std({ map: rep(tex(carpet()), 3), roughness: 1 }), std({ color: 0x2a241c, roughness: 1 }));
      // the bed
      const frame = std({ color: 0x2a1a10, roughness: 0.7 });
      box(g, frame, 1.7, 0.35, 2.1, -1.6, 0.18, -R + 1.15);
      box(g, frame, 1.7, 1.0, 0.08, -1.6, 0.5, -R + 0.08);
      const [mc, mg] = cnv(512, 512); mg.fillStyle = '#8e8571'; mg.fillRect(0, 0, 512, 512); grime(mg, 512, 512, 24, 0.4);
      for (let i = 0; i < 3; i++) blot(mg, rand(150, 360), rand(150, 380), rand(60, 120), `rgba(${rand(60, 90) | 0},${rand(14, 24) | 0},10,.6)`);
      const mattress = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.18, 2.0, 3, 0.06), std({ map: tex(mc), roughness: 0.95 })); mattress.position.set(-1.6, 0.44, -R + 1.15); mattress.castShadow = mattress.receiveShadow = true; g.add(mattress);
      const pillow = new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.1, 0.35, 3, 0.05), std({ color: 0x7d7564, roughness: 1 })); pillow.position.set(-1.9, 0.57, -R + 0.4); pillow.rotation.y = 0.2; g.add(pillow);
      // the dresser and the television
      box(g, std({ color: 0x3a2717, roughness: 0.6 }), 1.2, 0.8, 0.5, 2.2, 0.4, -R + 0.3);
      const tvBody = box(g, std({ color: 0x1c1a17, roughness: 0.5 }), 0.62, 0.5, 0.48, 2.2, 1.05, -R + 0.34);
      const [tc, tg] = cnv(160, 120);
      const tvTex = new THREE.CanvasTexture(tc); tvTex.colorSpace = THREE.SRGBColorSpace;
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.36), new THREE.MeshBasicMaterial({ map: tvTex, color: new THREE.Color(1.4, 1.5, 1.7) }));
      screen.position.set(2.2, 1.06, tvBody.position.z + 0.245); g.add(screen);
      const tvLight = new THREE.PointLight(0x9fb8ff, 1.2, 4.5, 1.6); tvLight.position.set(2.2, 1.1, -R + 0.9); g.add(tvLight);
      let tvT = 0;
      step.push((dt, t) => {
        tvT -= dt; if (tvT > 0) return; tvT = 0.06;
        const img = tg.createImageData(160, 120), d = img.data;
        const roll = (t * 40) % 120;
        for (let i = 0; i < d.length; i += 4) { const y = (i / 4 / 160) | 0, v = Math.random() * 200 * (Math.abs(y - roll) < 6 ? 1.3 : 1); d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
        tg.putImageData(img, 0, 0); tvTex.needsUpdate = true;
        tvLight.intensity = 0.9 + Math.random() * 0.7;
      });
      // the window: blinds, and a red sign outside
      const [wc, wg] = cnv(256, 256);
      wg.fillStyle = '#0a0203'; wg.fillRect(0, 0, 256, 256);
      const wt = new THREE.CanvasTexture(wc); wt.colorSpace = THREE.SRGBColorSpace;
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.4), new THREE.MeshBasicMaterial({ map: wt })); win.position.set(-R + 0.02, 1.7, 1.2); win.rotation.y = Math.PI / 2; g.add(win);
      const neon = new THREE.PointLight(0xff2030, 2.2, 5, 1.5); neon.position.set(-R + 0.5, 1.8, 1.2); g.add(neon);
      const drawWin = (no) => {
        wg.fillStyle = '#060102'; wg.fillRect(0, 0, 256, 256);
        const glow = wg.createRadialGradient(128, 120, 10, 128, 120, 160); glow.addColorStop(0, 'rgba(255,40,50,.85)'); glow.addColorStop(1, 'rgba(120,0,10,.2)');
        wg.fillStyle = glow; wg.fillRect(0, 0, 256, 256);
        wg.font = "700 30px 'IBM Plex Mono', monospace"; wg.textAlign = 'center';
        wg.fillStyle = no ? 'rgba(255,220,220,.95)' : 'rgba(80,10,14,.9)'; wg.fillText('NO', 128, 104);
        wg.fillStyle = 'rgba(255,220,220,.95)'; wg.fillText('VACANCY', 128, 140);
        wg.fillStyle = 'rgba(20,10,8,.92)'; for (let y = 0; y < 256; y += 16) wg.fillRect(0, y, 256, 10);
        wt.needsUpdate = true;
      };
      drawWin(true);
      let nT = 0, on = true;
      step.push((dt) => { nT -= dt; if (nT > 0) return; nT = on ? rand(0.05, 3) : rand(0.04, 0.3); on = !on || Math.random() < 0.6; drawWin(on); neon.intensity = on ? 2.2 : 1.5; });
      // a ceiling fan turning slowly over the lamp
      const fan = new THREE.Group(); fan.position.set(0, H - 0.25, 0); g.add(fan);
      const fm = std({ color: 0x3a2c1f, roughness: 0.7 });
      cyl(fan, fm, 0.06, 0.06, 0.1, 0, 0, 0, 12);
      for (let i = 0; i < 4; i++) { const b = box(fan, fm, 0.7, 0.01, 0.14, Math.cos(i * Math.PI / 2) * 0.4, -0.02, Math.sin(i * Math.PI / 2) * 0.4, -i * Math.PI / 2); b.rotation.x = 0.12; }
      step.push((dt) => { fan.rotation.y += dt * 1.1; });
      // a picture that hangs crooked
      const [pc, pg] = cnv(256, 200); pg.fillStyle = '#2d3a2a'; pg.fillRect(0, 0, 256, 200); blot(pg, 128, 140, 90, 'rgba(80,90,60,.6)'); grime(pg, 256, 200, 10, 0.5);
      const pic = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.47, 0.03), [frame, frame, frame, frame, std({ map: tex(pc), roughness: 0.8 }), frame]);
      pic.position.set(R - 0.03, 1.9, -1.0); pic.rotation.set(0, -Math.PI / 2, 0.12); g.add(pic);
      return { g, step, lamp: { style: 'bare', color: 0xffc890, intensity: 7.5, beam: [1, 0.75, 0.5], bulb: [4, 3.0, 1.8] }, fog: [0x070304, 0.12], bg: 0x040102, fill: [0x3a2c3a, 0x1a0c08, 0.5], table: 'laminate', sound: 'motel' };
    },

    // the chapel: stone, pews, a window where the moon gets in, candles everywhere and nobody praying
    chapel() {
      const g = new THREE.Group(), step = [], flames = [];
      const st = std({ map: rep(tex(stone()), 2, 1.2), roughness: 0.95 });
      shell(g, [st, st, st, st], std({ map: rep(tex(stone()), 3), roughness: 0.9 }), std({ color: 0x0b0a09, roughness: 1 }));
      // pews on both sides
      const pewM = std({ color: 0x24170e, roughness: 0.75 });
      for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) {
        const p = new THREE.Group(); p.position.set(sx * 2.55, 0, -1.4 + r * 1.15); p.rotation.y = sx * Math.PI / 2; g.add(p);
        box(p, pewM, 1.8, 0.06, 0.45, 0, 0.45, 0); box(p, pewM, 1.8, 0.55, 0.05, 0, 0.75, -0.22);
        for (const x of [-0.85, 0.85]) box(p, pewM, 0.06, 0.9, 0.5, x, 0.45, 0);
        if (r === 1 && sx > 0) p.rotation.z = 0.25; // one has fallen against the next
      }
      // the altar and its cloth, and the window above it
      box(g, std({ color: 0x302c27, roughness: 0.9 }), 1.6, 1.0, 0.6, 0, 0.5, -R + 0.4);
      const [cc, cg2] = cnv(256, 256); cg2.fillStyle = '#6d6455'; cg2.fillRect(0, 0, 256, 256); grime(cg2, 256, 256, 14, 0.4); for (let i = 0; i < 3; i++) drip(cg2, rand(40, 220), rand(0, 60), rand(100, 200), rand(4, 8), 'rgba(70,8,10,.8)');
      box(g, std({ map: tex(cc), roughness: 0.95 }), 1.7, 0.02, 0.7, 0, 1.01, -R + 0.4);
      for (let i = 0; i < 7; i++) candle(g, -0.7 + i * 0.23, 1.02, -R + 0.35 + rand(-0.1, 0.1), rand(0.12, 0.35), flames);
      for (let i = 0; i < 14; i++) { const a = rand(0, Math.PI * 2), r = rand(1.9, 3.1); candle(g, Math.cos(a) * r, 0, Math.sin(a) * r, rand(0.08, 0.4), flames); }
      const [wc, wg] = cnv(256, 512);
      wg.fillStyle = '#05070c'; wg.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 60; i++) { const h = [220, 30, 200, 40, 280][i % 5]; wg.fillStyle = `hsla(${h},${rand(30, 70)}%,${rand(10, 30)}%,${rand(0.5, 0.9)})`; wg.beginPath(); const x = rand(0, 256), y = rand(0, 512); wg.moveTo(x, y); for (let k = 0; k < 4; k++) wg.lineTo(x + rand(-40, 40), y + rand(-40, 40)); wg.fill(); }
      wg.strokeStyle = '#020202'; wg.lineWidth = 7; for (let y = 0; y < 512; y += 64) line(wg, 0, y, 256, y); line(wg, 128, 0, 128, 512);
      wg.fillStyle = '#000'; wg.beginPath(); wg.moveTo(70, 200); wg.lineTo(120, 180); wg.lineTo(150, 260); wg.lineTo(90, 300); wg.fill(); // a pane broken out
      const arch = new THREE.Shape(); arch.moveTo(-0.5, 0); arch.lineTo(0.5, 0); arch.lineTo(0.5, 1.6); arch.quadraticCurveTo(0.5, 2.3, 0, 2.5); arch.quadraticCurveTo(-0.5, 2.3, -0.5, 1.6); arch.lineTo(-0.5, 0);
      const wgeo = new THREE.ShapeGeometry(arch); const pos = wgeo.attributes.position, uv = wgeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) + 0.5, pos.getY(i) / 2.5);
      const glassWin = new THREE.Mesh(wgeo, new THREE.MeshBasicMaterial({ map: tex(wc), color: new THREE.Color(1.3, 1.4, 1.8) })); glassWin.position.set(0, 1.45, -R + 0.02); g.add(glassWin);
      const moon = new THREE.SpotLight(0x8aa6ff, 6, 9, 0.38, 0.8, 1.2); moon.position.set(0, 3.2, -R + 0.3); moon.target.position.set(0.3, 0, 0.6); g.add(moon, moon.target);
      const shaft = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.6, 32, 1, true), new THREE.ShaderMaterial({
        vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float h = clamp(0.5 + vY / 3.6, 0.0, 1.0); float f = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(vec3(0.35, 0.45, 0.8) * 0.05 * h * f, 1.0); }',
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      shaft.position.set(0.15, 1.6, -R + 1.7); shaft.rotation.x = -0.55; g.add(shaft);
      const warm = [new THREE.PointLight(0xff9a40, 1.2, 4, 1.8), new THREE.PointLight(0xff8a30, 1.0, 4, 1.8)];
      warm[0].position.set(0, 1.4, -R + 0.6); warm[1].position.set(-2.4, 0.4, 1.8); g.add(...warm);
      step.push((dt, t) => { stepFlames(flames, t, dt); warm[0].intensity = 1.1 + Math.sin(t * 9) * 0.12 + Math.sin(t * 23) * 0.08; warm[1].intensity = 0.9 + Math.sin(t * 7 + 2) * 0.12; });
      return { g, step, flames, lamp: { style: 'ring', color: 0xffb070, intensity: 7, beam: [1, 0.7, 0.4], bulb: [3, 2, 1] }, fog: [0x050404, 0.1], bg: 0x020203, fill: [0x2c3448, 0x140a06, 0.5], table: 'dark', sound: 'chapel', candles: true };
    },

    // ward 6: green paint to the waist, beds with the sheets still on, something under a sheet on a trolley, writing on the walls
    ward() {
      const g = new THREE.Group(), step = [];
      const plain = std({ map: rep(tex(wardWall()), 1.5, 1), roughness: 0.85 });
      const written = std({ map: tex(wardWall((cg) => {
        scrawl(cg, "IT'S IN THE CHAMBER", 70, 260, 52, 'rgba(70,6,8,.8)', -0.03);
        scrawl(cg, 'DONT PULL', 420, 420, 64, 'rgba(25,22,18,.75)', 0.05);
        tallies(cg, 600, 120, 8);
      })), roughness: 0.85 });
      const written2 = std({ map: tex(wardWall((cg) => { scrawl(cg, 'SEVEN', 380, 330, 110, 'rgba(70,6,8,.7)', -0.06); scrawl(cg, 'it was only a file', 300, 470, 34, 'rgba(25,22,18,.7)', 0.02); })), roughness: 0.85 });
      shell(g, [written, plain, written2, plain], std({ map: rep(tex(checker('#3a3b33', '#7a7766', 8)), 3), roughness: 0.6 }), std({ color: 0x8c877a, roughness: 1 }));
      const iron = std({ color: 0xc9c8bf, metalness: 0.4, roughness: 0.5 });
      const bed = (x, z, ry, dead) => {
        const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; g.add(b);
        for (const [bx, bz] of [[-0.45, -0.95], [0.45, -0.95], [-0.45, 0.95], [0.45, 0.95]]) cyl(b, iron, 0.02, 0.02, 0.9, bx, 0.45, bz, 8);
        for (const bz of [-0.95, 0.95]) { const r = cyl(b, iron, 0.015, 0.015, 0.9, 0, 0.88, bz, 8); r.rotation.z = Math.PI / 2; }
        const [sc, sg] = cnv(256, 256); sg.fillStyle = '#b8b2a0'; sg.fillRect(0, 0, 256, 256); grime(sg, 256, 256, 16, 0.4);
        blot(sg, rand(80, 180), rand(80, 180), rand(30, 70), 'rgba(90,20,14,.5)');
        const sheet = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.14, 1.85, 3, 0.05), std({ map: tex(sc), roughness: 1 })); sheet.position.y = 0.55; sheet.castShadow = sheet.receiveShadow = true; b.add(sheet);
        if (dead) {
          // somebody under it
          const shape = std({ map: tex(sc), roughness: 1 });
          const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 1.1, 6, 12), shape); body.rotation.x = Math.PI / 2; body.position.set(0, 0.68, 0.05); body.scale.set(1, 1, 0.55); b.add(body);
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), shape); head.position.set(0, 0.7, -0.72); head.scale.y = 0.8; b.add(head);
          for (const s of [-1, 1]) { const foot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), shape); foot.position.set(s * 0.08, 0.72, 0.78); b.add(foot); }
        }
        return b;
      };
      bed(-2.6, -1.6, 0, false); bed(2.6, -1.4, 0, true); bed(-2.6, 1.7, 0.1, false);
      // a drip stand, and the bag still dripping
      cyl(g, iron, 0.012, 0.012, 1.8, 1.7, 0.9, -2.6, 8);
      const bag = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.22, 0.04, 2, 0.02), std({ color: 0x7a1a1a, roughness: 0.2, transparent: true, opacity: 0.75 })); bag.position.set(1.7, 1.65, -2.6); g.add(bag);
      // the door, and a light in the corridor behind its window
      box(g, std({ color: 0x2b3a30, roughness: 0.6, metalness: 0.3 }), 1.0, 2.1, 0.06, 0.8, 1.05, R - 0.04);
      const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.4, 1.8) })); slit.position.set(0.8, 1.6, R - 0.08); slit.rotation.y = Math.PI; g.add(slit);
      const corridor = new THREE.PointLight(0xd8ffc8, 0.9, 3, 1.6); corridor.position.set(0.8, 1.6, R - 0.4); g.add(corridor);
      let cT = 0; step.push((dt) => { cT -= dt; if (cT <= 0) { cT = rand(0.05, 2.5); corridor.intensity = Math.random() < 0.15 ? 0.1 : 0.9; slit.material.color.setScalar(corridor.intensity > 0.5 ? 2.2 : 0.3); } });
      return { g, step, lamp: { style: 'cage', color: 0xe8f2d0, intensity: 8, beam: [0.85, 1, 0.75], bulb: [3.2, 3.6, 2.6] }, fog: [0x040605, 0.12], bg: 0x020302, fill: [0x34403a, 0x0c100c, 0.5], table: 'enamel', flicker: 0.25, sound: 'ward' };
    }
  };

  function bark() {
    const [cv, g] = cnv(256, 512);
    g.fillStyle = '#1c1915'; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '70,64,56'},${rand(0.3, 0.7)})`; g.lineWidth = rand(2, 7); const x = rand(0, 256); g.beginPath(); for (let y = 0; y <= 512; y += 16) g.lineTo(x + Math.sin(y * 0.02 + i) * 6 + rand(-2, 2), y); g.stroke(); }
    for (let i = 0; i < 10; i++) blot(g, rand(0, 256), rand(0, 512), rand(10, 40), `rgba(${rand(25, 40) | 0},${rand(40, 55) | 0},${rand(20, 30) | 0},.4)`);
    return cv;
  }
  function mud() {
    const [cv, g] = cnv(1024, 1024);
    g.fillStyle = '#17130e'; g.fillRect(0, 0, 1024, 1024);
    grime(g, 1024, 1024, 80, 0.6);
    // dead leaves pressed into the mud
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(${rand(50, 90) | 0},${rand(30, 50) | 0},${rand(12, 22) | 0},${rand(0.3, 0.7)})`;
      g.save(); g.translate(rand(0, 1024), rand(0, 1024)); g.rotate(rand(0, 6.3)); g.beginPath(); g.ellipse(0, 0, rand(4, 11), rand(2, 5), 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
    for (let i = 0; i < 12; i++) blot(g, rand(0, 1024), rand(0, 1024), rand(40, 120), 'rgba(4,6,8,.55)'); // puddles
    return cv;
  }

  const tableMats = {};
  function tableMat(kind, woodTex) {
    if (tableMats[kind]) return tableMats[kind];
    let m;
    if (kind === 'steel') m = std({ map: tex(steel(true)), metalness: 0.75, roughness: 0.38 });
    else if (kind === 'enamel') { const [cv, g] = cnv(1024, 1024); g.fillStyle = '#8a867b'; g.fillRect(0, 0, 1024, 1024); grime(g, 1024, 1024, 40, 0.45); for (let i = 0; i < 30; i++) { g.fillStyle = '#1a1816'; g.beginPath(); g.ellipse(rand(0, 1024), rand(0, 1024), rand(3, 16), rand(2, 10), rand(0, 3), 0, 7); g.fill(); } for (let i = 0; i < 8; i++) splat(g, rand(200, 820), rand(200, 820), rand(8, 22), `rgba(${rand(60, 90) | 0},8,8,${rand(0.4, 0.7)})`); m = std({ map: tex(cv), roughness: 0.55, metalness: 0.05 }); }
    else if (kind === 'laminate') { const t = woodTex(); m = std({ map: t, color: 0xc89a70, roughness: 0.35, metalness: 0.02 }); }
    else if (kind === 'dark') { const t = woodTex(); m = std({ map: t, color: 0x6a5a50, roughness: 0.7, metalness: 0.02 }); }
    else if (kind === 'wet') { const t = woodTex(); m = new THREE.MeshPhysicalMaterial({ map: t, color: 0x8a7a6a, roughness: 0.4, metalness: 0.02, clearcoat: 0.9, clearcoatRoughness: 0.15 }); }
    else m = std({ map: woodTex(), roughness: 0.55, metalness: 0.05 });
    tableMats[kind] = m;
    return m;
  }

  function build(kind) {
    const make = ROOMS[kind] || ROOMS.cellar;
    const room = make();
    room.kind = ROOMS[kind] ? kind : 'cellar';
    const fx = fixture(room.lamp.style);
    room.fixture = fx.g; room.bulbMat = fx.bulbMat;
    if (fx.g.userData.flames) { const fl = fx.g.userData.flames; room.step.push((dt, t) => stepFlames(fl, t, dt)); }
    return room;
  }
  return { build, tableMat, kinds: Object.keys(ROOMS) };
}
