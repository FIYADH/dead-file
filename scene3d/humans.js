/*
  The ones who came without a mask. Real faces: skin gone grey from not sleeping, eyes cried raw, the brows
  pulled up in the middle the way grief pulls them, a mouth that will not stay shut. Each face is painted
  around a sphere (front at u = 0.25, eyes at v 0.47, mouth near 0.68) and the paint is also the shape:
  sockets sink, the brow and the cheekbones stand out. Then real eyes go in, with lids that blink, go wide
  in the sights and shut when it comes; a jaw that trembles open; and tears that run when they cannot stop them.
*/
export function makeHumans(C) {
  const { THREE, cnv, blot, line, rand, v3, tex, eyeCanvas, hairMesh } = C;

  // skin, build, how the head is shaped, what they do with the other hand
  const STYLE = {
    mourner: { coat: '#16131a', bare: true, human: true, skin: '#b9a69b', sc: [0.92, 1.06, 0.98], disp: 0.06, base: 0.58, nose: 0.13, chin: 0.2, rough: 0.62, habit: 'none', hair: { parted: true, color: 0x8d8a85 }, age: 0.9 },
    inmate: { coat: '#2b2c1d', bare: true, human: true, skin: '#ab917f', sc: [0.99, 1.06, 1.03], disp: 0.06, base: 0.52, nose: 0.15, chin: 0.1, rough: 0.55, habit: 'smoke', shaved: true, bruise: true, stubble: 0.7, age: 0.4 },
    boy: { coat: '#1c1a18', bare: true, human: true, skin: '#c6aa95', sc: [0.93, 1.07, 0.99], disp: 0.055, base: 0.6, nose: 0.11, chin: 0.2, rough: 0.5, habit: 'none', hair: { fringe: true, color: 0x2a1c12 }, age: 0 },
    father: { coat: '#30190f', bare: true, human: true, skin: '#b48a77', sc: [0.99, 1.06, 1.04], disp: 0.06, base: 0.5, nose: 0.15, chin: 0.12, rough: 0.58, habit: 'drink', balding: true, stubble: 1, ruddy: true, age: 0.6 },
  };
  const KINDS = Object.keys(STYLE);

  const hex = (h, a = 1) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const mix = (h, k, to = [0, 0, 0]) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]; return c.map((x, i) => Math.round(x + (to[i] - x) * k)); };

  function paint(kind) {
    const st = STYLE[kind];
    const W = 1024, H = 512;
    const [c, g] = cnv(W, H);
    const fx = W * 0.25, ey = H * 0.47, ex = W * 0.046, my = H * 0.68, ny = H * 0.565;
    const ell = (x, y, rx, ry, col, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.restore(); };
    const stroke = (col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; };
    const curve = (pts) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 4) g.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); g.stroke(); };

    // skin: one tone, uneven, grey where the blood has left it
    g.fillStyle = st.skin; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) {
      const [r, gg, b] = mix(st.skin, rand(-0.12, 0.12) < 0 ? rand(0, 0.1) : 0, Math.random() < 0.5 ? [120, 60, 70] : [90, 95, 100]);
      blot(g, rand(0, W), rand(0, H), rand(10, 60), `rgba(${r},${gg},${b},${rand(0.08, 0.22).toFixed(2)})`);
    }
    // pores and blemishes, fine
    const img = g.getImageData(0, 0, W, H), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const k = rand(-7, 7); d[i] += k; d[i + 1] += k * 0.9; d[i + 2] += k * 0.85; }
    g.putImageData(img, 0, 0);
    // the light falls on the middle of the face; the temples and under the jaw go dark
    const lg = g.createRadialGradient(fx, H * 0.52, 20, fx, H * 0.52, 190);
    lg.addColorStop(0, 'rgba(255,240,230,.12)'); lg.addColorStop(1, 'rgba(30,20,25,.25)');
    g.fillStyle = lg; g.fillRect(0, 0, W, H);
    const jaw = g.createLinearGradient(0, H * 0.74, 0, H);
    jaw.addColorStop(0, 'rgba(40,25,30,0)'); jaw.addColorStop(1, 'rgba(40,25,30,.3)');
    g.fillStyle = jaw; g.fillRect(0, 0, W, H);
    if (st.ruddy) { for (const s of [-1, 1]) blot(g, fx + s * 62, H * 0.6, 46, 'rgba(150,40,40,.28)'); blot(g, fx, ny + 6, 22, 'rgba(160,40,40,.35)'); }

    // hollow cheeks: the shadow under the cheekbone
    for (const s of [-1, 1]) {
      ell(fx + s * 70, H * 0.64, 22, 34, 'rgba(60,35,40,.08)', s * 0.3);
      ell(fx + s * 64, H * 0.545, 34, 10, 'rgba(255,235,225,.08)', s * -0.2); // the bone catches light
    }
    // grief lines: the forehead pulled up in the middle
    stroke('rgba(70,45,45,.22)', 2.2);
    for (let i = 0; i < 3 + st.age * 3; i++) { const y = H * 0.33 + i * 9; curve([fx - 70, y + 8, fx - 20, y - 6 - i, fx, y - 3, fx + 20, y - 6 - i, fx + 70, y + 8]); }
    stroke('rgba(70,40,40,.3)', 2);
    for (const s of [-1, 1]) curve([fx + s * 8, H * 0.43, fx + s * 6, H * 0.4, fx + s * 9, H * 0.37]); // the crease between the brows

    // sockets: sunk, bruised with no sleep
    for (const s of [-1, 1]) {
      const x = fx + s * ex;
      blot(g, x, ey + 2, 48, 'rgba(45,22,30,.55)');
      blot(g, x + s * 4, ey + 16, 36, 'rgba(70,35,55,.45)'); // dark circles
      ell(x, ey + 15, 26, 7, 'rgba(60,30,45,.35)');
      // the lids, raw from crying
      ell(x, ey, 24, 13, 'rgba(150,60,62,.55)');
      ell(x, ey, 17, 9, 'rgba(20,8,8,.95)'); // the eye sits here; the paint makes the hole
      // creases under the eye
      stroke('rgba(60,35,40,.3)', 1.6);
      curve([x - 22, ey + 12, x, ey + 22, x + 22, ey + 12]);
      if (st.age > 0.5) curve([x - 20, ey + 22, x, ey + 32, x + 22, ey + 20]);
      // crow's feet for the older ones
      if (st.age > 0.5) for (let k = 0; k < 4; k++) line(g, x + s * 26, ey - 4 + k * 5, x + s * (40 + rand(0, 8)), ey - 10 + k * 8);
    }
    // brows: the inner ends lifted, the outer ends dropped. Fear and grief together.
    for (const s of [-1, 1]) {
      const x0 = fx + s * 12, x1 = fx + s * 82, yIn = ey - 34, yOut = ey - 16;
      const col = st.hair ? hex('#' + (st.hair.color).toString(16).padStart(6, '0'), 0.85) : st.shaved ? 'rgba(40,28,22,.8)' : 'rgba(45,32,25,.85)';
      stroke(col, 2);
      for (let k = 0; k < 70; k++) {
        const t = Math.random(), x = x0 + (x1 - x0) * t, y = yIn + (yOut - yIn) * t + Math.sin(t * Math.PI) * -6 + rand(-3, 3);
        line(g, x, y, x + s * rand(4, 9), y + rand(-3, 1));
      }
    }
    // nose: the shadow down each side and the nostrils
    stroke('rgba(70,45,45,.28)', 6);
    for (const s of [-1, 1]) curve([fx + s * 12, ey + 6, fx + s * 14, ny - 20, fx + s * 18, ny + 2]);
    for (const s of [-1, 1]) ell(fx + s * 10, ny + 8, 6, 3.5, 'rgba(25,10,12,.85)', s * 0.4);
    ell(fx, ny - 4, 12, 16, 'rgba(255,235,225,.1)');
    // the folds from nose to mouth, deep
    stroke('rgba(60,35,38,.35)', 3);
    for (const s of [-1, 1]) curve([fx + s * 24, ny + 4, fx + s * 34, my - 14, fx + s * 34, my + 12]);

    // mouth: the corners pulled down, lips dry and grey-pink, open a little: the dark sinks in
    const lip = 'rgba(132,78,80,.9)';
    ell(fx, my - 4, 30, 6, lip);
    ell(fx, my + 6, 26, 7, 'rgba(140,84,84,.9)');
    ell(fx, my + 1, 24, 4.5, 'rgba(18,6,6,.97)');
    stroke('rgba(50,25,25,.5)', 2);
    for (const s of [-1, 1]) line(g, fx + s * 26, my + 1, fx + s * 33, my + 9);
    stroke('rgba(200,150,150,.35)', 1);
    for (let k = 0; k < 10; k++) { const x = fx + rand(-22, 22); line(g, x, my - 8, x + rand(-1, 1), my - 2); } // cracks in the lips
    blot(g, fx, my + 22, 16, 'rgba(60,35,38,.25)'); // under the lower lip

    // stubble: a few days of not caring
    if (st.stubble) {
      for (let k = 0; k < 2600 * st.stubble; k++) {
        const a = rand(-1.25, 1.25), r = rand(0.5, 1), y = rand(H * 0.6, H * 0.97);
        const x = fx + Math.sin(a) * 120 * r;
        if (y < my + 14 && Math.abs(x - fx) < 30 && y > my - 22) continue; // not on the lips
        if (y < ny + 12 && Math.abs(x - fx) > 40) continue;
        g.fillStyle = `rgba(30,22,18,${rand(0.25, 0.6).toFixed(2)})`; g.fillRect(x, y, 1.6, 1.6);
      }
    }
    // hair painted on the scalp: shaved close, or what is left of it
    if (st.shaved) {
      for (let k = 0; k < 16000; k++) { const x = rand(0, W), y = rand(0, H * 0.36) * (Math.abs(((x / W - 0.25 + 1.5) % 1) - 0.5) < 0.2 ? 1 : 1.5); g.fillStyle = `rgba(28,20,16,${rand(0.2, 0.5).toFixed(2)})`; g.fillRect(x, y, 1.5, 1.5); }
      const sg = g.createLinearGradient(0, 0, 0, H * 0.32); sg.addColorStop(0, 'rgba(60,50,45,.3)'); sg.addColorStop(1, 'rgba(60,50,45,0)');
      g.fillStyle = sg; g.fillRect(0, 0, W, H * 0.32);
    }
    if (st.balding) {
      // bare on top, a dark horseshoe round the back and over the ears
      for (let k = 0; k < 9000; k++) {
        const u = rand(0, 1), du = Math.abs(((u - 0.25 + 1.5) % 1) - 0.5);
        const top = du < 0.17 ? H * 0.0 : H * (0.12 + 0.1 * (0.5 - du));
        const y = rand(Math.max(top, H * 0.12), H * 0.55);
        if (du < 0.17) continue;
        stroke(`rgba(35,25,20,${rand(0.3, 0.7).toFixed(2)})`, rand(1, 2)); line(g, u * W, y, u * W + rand(-2, 2), y + rand(4, 9));
      }
      const sh = g.createRadialGradient(fx, H * 0.05, 10, fx, H * 0.05, 180); sh.addColorStop(0, 'rgba(255,240,230,.18)'); sh.addColorStop(1, 'rgba(255,240,230,0)');
      g.fillStyle = sh; g.fillRect(0, 0, W, H * 0.4);
    }
    // veins at the temples, thin and blue under the grey
    stroke('rgba(70,80,120,.28)', 1.4);
    for (const s of [-1, 1]) { let x = fx + s * 100, y = H * 0.3; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += s * rand(0, 6); y += rand(6, 12); g.lineTo(x, y); } g.stroke(); }
    // the inmate's face has been hit
    if (st.bruise) {
      blot(g, fx + 60, H * 0.53, 40, 'rgba(80,40,90,.45)');
      blot(g, fx + 66, H * 0.55, 26, 'rgba(120,110,40,.25)');
      stroke('rgba(110,20,20,.9)', 2.5); line(g, fx - 58, ey - 30, fx - 40, ey - 22);
      blot(g, fx - 50, ey - 26, 10, 'rgba(90,10,10,.6)');
    }
    // tear tracks: wet lines from each eye down the cheek
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
      let x = fx + s * (ex + rand(-8, 10)), y = ey + 12;
      stroke('rgba(255,240,240,.16)', 3);
      g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 9; j++) { x += rand(-2, 2) + s * 0.6; y += 9; g.lineTo(x, y); }
      g.stroke();
    }
    // sweat on the brow
    for (let k = 0; k < 40; k++) { const x = fx + rand(-80, 80), y = H * rand(0.27, 0.4); ell(x, y, rand(1, 2.6), rand(1.2, 3), 'rgba(255,250,245,.35)'); }
    return c;
  }

  // the shape under the paint: a brow ridge, cheekbones, a jaw, lips that stand out a little
  function shape(kind, du, v) {
    const g = (a, b, sa, sb) => Math.exp(-((a / sa) ** 2) - ((b / sb) ** 2));
    let k = 0;
    k += 0.028 * g(du, v - 0.415, 0.085, 0.028);                          // brow ridge
    k -= 0.045 * (g(du - 0.046, v - 0.475, 0.024, 0.032) + g(du + 0.046, v - 0.475, 0.024, 0.032)); // sockets
    k += 0.02 * (g(du - 0.075, v - 0.55, 0.03, 0.035) + g(du + 0.075, v - 0.55, 0.03, 0.035));  // cheekbones
    k -= 0.016 * (g(du - 0.07, v - 0.64, 0.03, 0.05) + g(du + 0.07, v - 0.64, 0.03, 0.05));     // hollow cheeks
    k += 0.013 * g(du, v - 0.675, 0.035, 0.018);                          // lips
    k += 0.018 * g(du, v - 0.8, 0.05, 0.04);                              // chin
    k += 0.05 * g(du, v - 0.53, 0.014, 0.045) + 0.06 * g(du, v - 0.575, 0.02, 0.022); // the bridge and tip of the nose
    k -= 0.012 * (g(du - 0.022, v - 0.6, 0.008, 0.008) + g(du + 0.022, v - 0.6, 0.008, 0.008)); // nostrils
    k += 0.02 * (g(du - 0.09, v - 0.76, 0.04, 0.06) + g(du + 0.09, v - 0.76, 0.04, 0.06)); // the angle of the jaw
    return k;
  }

  // eyes, lids, jaw, ears, hair, tears: everything that moves
  function build(f, surf, add) {
    const st = STYLE[f.look];
    const skin = f.skinMat || new THREE.MeshStandardMaterial({ color: st.skin, roughness: 0.55, envMapIntensity: 0.5 });
    f.skinMat = skin;
    const eyeTex = tex(eyeCanvas());
    const eyeMat = new THREE.MeshPhysicalMaterial({ map: eyeTex, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.3 });
    const lidMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(st.skin).multiplyScalar(0.82), roughness: 0.5 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x7a3a3a, roughness: 0.35 });
    f.eyes = [];
    for (const s of [-1, 1]) {
      const at = surf(0.25 + s * 0.046, 0.474, -0.0125);
      const eye = add(new THREE.Mesh(new THREE.SphereGeometry(0.0122, 24, 16), eyeMat), at);
      // the lids are two halves of a shell round the eye; the top one comes down to blink
      const pivot = new THREE.Group(); pivot.position.copy(at); f.head.add(pivot);
      const upper = new THREE.Mesh(new THREE.SphereGeometry(0.0134, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat);
      const lower = new THREE.Mesh(new THREE.SphereGeometry(0.0132, 24, 8, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), lidMat);
      const edge = new THREE.Mesh(new THREE.TorusGeometry(0.0128, 0.001, 6, 28, Math.PI), rimMat); // the raw wet rim of the lid
      edge.rotation.z = Math.PI; upper.add(edge); edge.rotation.y = 0;
      upper.castShadow = lower.castShadow = true;
      pivot.add(upper, lower);
      f.eyes.push({ eye, upper, lower, pivot, base: at.clone() });
    }
    // the mouth: a dark hollow behind the lips, and a jaw that drops open when it gets close
    const mouthAt = surf(0.25, 0.682, -0.004);
    const hollow = add(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshStandardMaterial({ color: 0x0c0303, roughness: 0.9 })), mouthAt);
    hollow.scale.set(0.021, 0.004, 0.008);
    const teeth = add(new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.004, 0.004), new THREE.MeshStandardMaterial({ color: 0xbfb39a, roughness: 0.4 })), surf(0.25, 0.672, -0.006));
    const lowerLip = add(new THREE.Mesh(new THREE.CapsuleGeometry(0.0042, 0.024, 4, 10), new THREE.MeshStandardMaterial({ color: 0x8a5455, roughness: 0.4 })), surf(0.25, 0.694, -0.002));
    lowerLip.rotation.z = Math.PI / 2;
    f.mouthParts = { hollow, teeth, lowerLip, lipBase: lowerLip.position.clone() };
    // ears
    for (const s of [-1, 1]) {
      const ear = add(new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), skin), surf(0.25 + s * 0.245, 0.5, 0.001));
      ear.scale.set(0.009, 0.027, 0.016); ear.rotation.y = s * 0.3;
    }
    if (st.hair) f.head.add(hairMesh(surf, st.hair));
    // tears: they gather at the lid and run down
    const tearMat = new THREE.MeshPhysicalMaterial({ color: 0xb8c4cc, roughness: 0, clearcoat: 1, clearcoatRoughness: 0, transparent: true, opacity: 0.45, envMapIntensity: 2.2 });
    f.tears = [-1, 1, -1, 1].map((s, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.0017, 10, 8), tearMat); m.scale.set(1, 1.5, 0.7); m.visible = false; f.head.add(m);
      return { m, s, t: rand(0, 1) + i * 0.4, du: rand(-0.01, 0.012), speed: rand(0.25, 0.4) };
    });
    f.surfFn = surf;
  }

  // every frame: blink, widen, shut, gasp, tremble, cry
  function step(f, dt, o) {
    if (!f.eyes || f.ruin) return;
    const { lookAt, clench, now } = o;
    const fear = f.fear || 0, dead = f.dead;
    // how open: half-lidded with despair at rest, wide in the sights, shut when it comes, half-open in death
    let open = 0.55 - (f.st.age || 0) * 0.08 + fear * 0.4 + (f.wide || 0) * 0.25;
    if (f.blinkT > 0) open = 0.02;
    if (clench) open = 0;
    if (dead) open = 0.32;
    f.lidOpen = f.lidOpen === undefined ? open : f.lidOpen + (open - f.lidOpen) * Math.min(1, dt * (f.blinkT > 0 || clench ? 40 : 10));
    for (const E of f.eyes) {
      // the eye looks at the thing it fears, and darts when the fear is high
      if (!dead && lookAt) {
        E.eye.lookAt(lookAt); E.eye.rotateY(-Math.PI / 2);
        if (fear > 0.4) { E.eye.rotateY(Math.sin(now * 6.3) * 0.12 * fear); E.eye.rotateZ(Math.sin(now * 4.1) * 0.06 * fear); }
      } else if (dead) { E.eye.rotation.set(0.3, -Math.PI / 2 + 0.2, 0.25); }
      else E.eye.rotation.set(0.15, -Math.PI / 2, 0); // nothing to look at: down at the table
      // the top lid swings down over the front of the eye
      E.upper.rotation.x = 0.38 - f.lidOpen * 1.0;
      E.lower.rotation.x = -0.1 - fear * 0.12;
    }
    // the mouth: a slit at rest, open and quivering when afraid, slack in death
    const M = f.mouthParts;
    let gape = 0.15 + fear * 0.8 + (f.noT > 0 ? 0.3 : 0);
    if (dead) gape = 0.7;
    if (clench && !dead) gape = 0.05;
    const quiver = !dead && fear > 0.2 ? Math.sin(now * 31) * 0.12 * fear + Math.sin(now * 13) * 0.08 * fear : 0;
    f.gape = f.gape === undefined ? gape : f.gape + (gape - f.gape) * Math.min(1, dt * 8);
    const gp = Math.max(0.05, f.gape + quiver);
    M.hollow.scale.set(0.021 - gp * 0.004, 0.004 + gp * 0.011, 0.008);
    M.lowerLip.position.copy(M.lipBase).add(v3(0, -gp * 0.009, gp * 0.002));
    M.teeth.visible = gp > 0.35;
    // tears run when it gets bad, and for a while after
    f.crying = Math.max(f.crying || 0, fear) ;
    f.crying = Math.max(0, f.crying - dt * 0.03);
    for (const T of f.tears) {
      const on = !dead && f.crying > 0.45;
      if (!on && T.t >= 1) { T.m.visible = false; continue; }
      T.t += dt * T.speed * (0.6 + f.crying);
      if (T.t >= 1) { if (!on) { T.m.visible = false; continue; } T.t = 0; T.du = rand(-0.01, 0.012); T.speed = rand(0.25, 0.42); }
      const v = 0.495 + T.t * 0.24 * (T.t < 0.12 ? 0.3 : 1);
      T.m.position.copy(f.surfFn(0.25 + T.s * (0.046 + T.du) + T.s * T.t * 0.006, v, 0.0015));
      T.m.visible = true;
      T.m.scale.setScalar(T.t < 0.12 ? 0.6 + T.t * 3 : 1).multiply(v3(1, 1.6, 0.7));
    }
  }

  return { STYLE, KINDS, paint, shape, build, step };
}
