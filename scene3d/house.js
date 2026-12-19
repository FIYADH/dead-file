/*
  DEAD FILE: the other games of the house, on the 3D table.
  The bone die (thrown, bouncing and settling on the face the server rolled), the deck with one Death card,
  the poisoned cups, the coin and the candles, the rope over the table, and the wheel.
  Everything here only shows what the server already decided. index.js calls into this every frame.
*/
import * as THREE from 'three';

export function makeHouse(C) {
  const { scene, figs, TABLE_Y, v3, rand, cnv, tex, UP, handBasis, sm, lerpV, camAxes, glassMat } = C;
  const S = () => C.state();
  const ME = () => C.me();
  const root = new THREE.Group();
  scene.add(root);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const outOf = f => v3(Math.cos(f.angle), 0, Math.sin(f.angle));
  const sideOf = f => v3(-Math.sin(f.angle), 0, Math.cos(f.angle));
  const at = (f, r, s = 0, y = TABLE_Y) => outOf(f).multiplyScalar(r).addScaledVector(sideOf(f), s).setY(y);
  const clamp01 = k => Math.max(0, Math.min(1, k));

  let game = null;       // what is laid on the table now
  let seal = null;       // which table (a new seal: a fresh deck, new cups, a new word)
  const anims = [];      // what is moving: { kind, t, dur, ... }
  const P = {};          // the props of the current game

  /* ============================== painting ============================== */
  function boneCanvas(face) {
    const [c, g] = cnv(128, 128);
    const gr = g.createRadialGradient(54, 50, 10, 64, 64, 90);
    gr.addColorStop(0, '#efe6d2'); gr.addColorStop(0.7, '#d7c9ad'); gr.addColorStop(1, '#9d8b6a');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    // age: cracks, stains, a thumbprint of something dark
    for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(90,70,40,${rand(0.15, 0.35)})`; g.lineWidth = rand(0.5, 1.2); g.beginPath(); let x = rand(0, 128), y = rand(0, 128); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += rand(-14, 14); y += rand(-14, 14); g.lineTo(x, y); } g.stroke(); }
    g.fillStyle = 'rgba(80,10,10,.18)'; g.beginPath(); g.arc(rand(20, 108), rand(20, 108), rand(6, 14), 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(60,45,25,.55)'; g.lineWidth = 6; g.strokeRect(3, 3, 122, 122);
    const pip = (x, y) => { const p = g.createRadialGradient(x - 2, y - 2, 1, x, y, 11); p.addColorStop(0, '#000'); p.addColorStop(0.8, '#1a0e0a'); p.addColorStop(1, 'rgba(40,20,10,.4)'); g.fillStyle = p; g.beginPath(); g.arc(x, y, 10, 0, 6.3); g.fill(); };
    const L = { 2: [[38, 38], [90, 90]], 3: [[34, 34], [64, 64], [94, 94]], 4: [[38, 38], [90, 38], [38, 90], [90, 90]], 5: [[34, 34], [94, 34], [64, 64], [34, 94], [94, 94]], 6: [[38, 30], [90, 30], [38, 64], [90, 64], [38, 98], [90, 98]] }[face];
    if (L) L.forEach(([x, y]) => pip(x, y));
    else {
      // the skull, carved and stained red
      g.fillStyle = '#5a0a0c';
      g.beginPath(); g.ellipse(64, 56, 32, 30, 0, 0, 6.3); g.fill();
      g.fillRect(44, 70, 40, 22);
      g.fillStyle = '#efe6d2';
      g.beginPath(); g.ellipse(51, 58, 9, 10, 0.2, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(77, 58, 9, 10, -0.2, 0, 6.3); g.fill();
      g.fillStyle = '#0c0202'; g.beginPath(); g.ellipse(51, 59, 6.5, 7.5, 0.2, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(77, 59, 6.5, 7.5, -0.2, 0, 6.3); g.fill();
      g.beginPath(); g.moveTo(64, 68); g.lineTo(60, 78); g.lineTo(68, 78); g.fill();
      g.strokeStyle = '#efe6d2'; g.lineWidth = 2.4; for (let x = 50; x <= 78; x += 7) { g.beginPath(); g.moveTo(x, 82); g.lineTo(x, 92); g.stroke(); }
    }
    return c;
  }
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  function cardBack() {
    const [c, g] = cnv(256, 360);
    g.fillStyle = '#1b0607'; g.fillRect(0, 0, 256, 360);
    g.strokeStyle = '#7d5a2e'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 340);
    g.lineWidth = 1.5; g.strokeRect(20, 20, 216, 320);
    g.strokeStyle = 'rgba(125,90,46,.5)';
    for (let i = -360; i < 360; i += 14) { g.beginPath(); g.moveTo(20 + i, 20); g.lineTo(20 + i + 320, 340); g.stroke(); g.beginPath(); g.moveTo(236 - i, 20); g.lineTo(236 - i - 320, 340); g.stroke(); }
    g.fillStyle = '#1b0607'; g.beginPath(); g.arc(128, 180, 52, 0, 6.3); g.fill();
    g.strokeStyle = '#a07a3e'; g.lineWidth = 3; g.beginPath(); g.arc(128, 180, 48, 0, 6.3); g.stroke();
    // an eye that never closes
    g.fillStyle = '#a07a3e'; g.beginPath(); g.ellipse(128, 180, 30, 14, 0, 0, 6.3); g.fill();
    g.fillStyle = '#1b0607'; g.beginPath(); g.arc(128, 180, 9, 0, 6.3); g.fill();
    g.fillStyle = '#a0141c'; g.beginPath(); g.arc(128, 180, 4, 0, 6.3); g.fill();
    return c;
  }
  function cardFace(name, n) {
    const [c, g] = cnv(256, 360);
    const death = name === 'death', mirror = name === 'mirror';
    const paper = g.createLinearGradient(0, 0, 0, 360);
    paper.addColorStop(0, death ? '#2a0507' : '#e4d8bd'); paper.addColorStop(1, death ? '#120203' : '#c4b28a');
    g.fillStyle = paper; g.fillRect(0, 0, 256, 360);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${death ? '120,10,10' : '90,60,30'},${rand(0.03, 0.1)})`; g.beginPath(); g.arc(rand(0, 256), rand(0, 360), rand(4, 30), 0, 6.3); g.fill(); }
    const ink = death ? '#e2c48a' : mirror ? '#2c3a48' : '#2a1a0c';
    g.strokeStyle = ink; g.lineWidth = 4; g.strokeRect(12, 12, 232, 336); g.lineWidth = 1.2; g.strokeRect(20, 20, 216, 320);
    g.fillStyle = ink; g.textAlign = 'center';
    g.font = '600 26px Georgia, serif'; g.fillText(death ? 'XIII' : mirror ? '∞' : ROMAN[n % ROMAN.length], 128, 52);
    // the picture
    g.save(); g.translate(128, 182);
    if (death) {
      // a skeleton's head and a scythe
      g.strokeStyle = '#e2c48a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-70, 90); g.lineTo(60, -90); g.stroke();
      g.beginPath(); g.moveTo(60, -90); g.quadraticCurveTo(-10, -110, -70, -60); g.lineWidth = 7; g.stroke();
      g.fillStyle = '#efe0c0'; g.beginPath(); g.ellipse(0, -10, 44, 48, 0, 0, 6.3); g.fill(); g.fillRect(-26, 20, 52, 34);
      g.fillStyle = '#1a0203'; g.beginPath(); g.ellipse(-17, -8, 12, 14, 0.2, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(17, -8, 12, 14, -0.2, 0, 6.3); g.fill();
      g.beginPath(); g.moveTo(0, 8); g.lineTo(-7, 22); g.lineTo(7, 22); g.fill();
      g.strokeStyle = '#1a0203'; g.lineWidth = 3; for (let x = -20; x <= 20; x += 8) { g.beginPath(); g.moveTo(x, 34); g.lineTo(x, 54); g.stroke(); }
      g.fillStyle = 'rgba(200,0,10,.85)'; g.beginPath(); g.arc(-17, -8, 3.5, 0, 6.3); g.fill(); g.beginPath(); g.arc(17, -8, 3.5, 0, 6.3); g.fill();
    } else if (mirror) {
      const m = g.createLinearGradient(-50, -70, 50, 70); m.addColorStop(0, '#e9f0f4'); m.addColorStop(0.5, '#8ea3b3'); m.addColorStop(1, '#d6e0e8');
      g.fillStyle = '#2c3a48'; g.beginPath(); g.ellipse(0, 0, 62, 86, 0, 0, 6.3); g.fill();
      g.fillStyle = m; g.beginPath(); g.ellipse(0, 0, 52, 76, 0, 0, 6.3); g.fill();
      g.strokeStyle = 'rgba(40,50,60,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-30, -40); g.lineTo(10, 20); g.lineTo(-5, 60); g.stroke();
    } else {
      const k = n % 6;
      g.strokeStyle = ink; g.fillStyle = ink; g.lineWidth = 3;
      if (k === 0) { g.beginPath(); g.arc(0, 0, 40, 0, 6.3); g.stroke(); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; g.beginPath(); g.moveTo(Math.cos(a) * 50, Math.sin(a) * 50); g.lineTo(Math.cos(a) * 70, Math.sin(a) * 70); g.stroke(); } }
      else if (k === 1) { g.beginPath(); g.arc(0, 0, 52, 0.5, 5.8); g.arc(18, 0, 44, 5.6, 0.7, true); g.fill(); }
      else if (k === 2) { g.strokeRect(-22, -80, 44, 150); g.beginPath(); g.moveTo(-30, -80); g.lineTo(0, -105); g.lineTo(30, -80); g.stroke(); g.beginPath(); g.moveTo(-40, -30); g.lineTo(40, 10); g.stroke(); }
      else if (k === 3) { g.beginPath(); g.moveTo(0, -80); g.lineTo(0, 80); g.moveTo(-50, 40); g.lineTo(50, 40); g.stroke(); g.beginPath(); g.arc(0, -40, 22, 0, 6.3); g.stroke(); }
      else if (k === 4) { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; g.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); } g.closePath(); g.stroke(); }
      else { g.beginPath(); g.moveTo(-60, 60); g.quadraticCurveTo(0, -120, 60, 60); g.stroke(); g.beginPath(); g.arc(0, 10, 14, 0, 6.3); g.fill(); }
    }
    g.restore();
    g.font = `${death ? 700 : 600} 21px Georgia, serif`; g.fillStyle = ink;
    g.fillText((death ? 'DEATH' : mirror ? 'THE MIRROR' : name.toUpperCase()).slice(0, 18), 128, 326);
    return c;
  }
  function coinCanvas(heads) {
    const [c, g] = cnv(256, 256);
    const gr = g.createRadialGradient(100, 90, 10, 128, 128, 130);
    gr.addColorStop(0, '#f6e2ad'); gr.addColorStop(0.55, '#b68f45'); gr.addColorStop(1, '#5b4318');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#6b501f'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 118, 0, 6.3); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(128, 128, 104, 0, 6.3); g.stroke();
    g.fillStyle = '#5e4519'; g.strokeStyle = '#5e4519';
    if (heads) {
      // a face in profile, eyes closed
      g.beginPath(); g.moveTo(150, 60); g.quadraticCurveTo(80, 55, 85, 120); g.lineTo(70, 140); g.lineTo(86, 146); g.lineTo(84, 160);
      g.quadraticCurveTo(95, 175, 110, 172); g.quadraticCurveTo(120, 200, 150, 200); g.quadraticCurveTo(190, 150, 170, 90); g.closePath(); g.fill();
      g.strokeStyle = '#e7cf93'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(96, 112); g.quadraticCurveTo(104, 116, 112, 112); g.stroke();
    } else {
      // crossed bones and R I P
      g.lineWidth = 12; g.lineCap = 'round';
      g.beginPath(); g.moveTo(80, 80); g.lineTo(176, 176); g.moveTo(176, 80); g.lineTo(80, 176); g.stroke();
      g.fillStyle = '#e7cf93'; g.font = '700 30px Georgia, serif'; g.textAlign = 'center'; g.fillText('R I P', 128, 138);
    }
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(40,25,5,${rand(0.05, 0.2)})`; g.fillRect(rand(0, 256), rand(0, 256), rand(1, 4), rand(1, 4)); }
    return c;
  }
  const SLICE_COL = { death: '#060303', skip: '#5a4a26', reverse: '#233848', curse: '#4a2052', safe: null };
  function wheelCanvas(slices, fresh = -1, ink = 1) {
    const [c, g] = cnv(512, 512);
    const n = slices.length;
    g.fillStyle = '#120c09'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < n; i++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
      let col = SLICE_COL[slices[i]] || (i % 2 ? '#c9b996' : '#a8936a');
      if (i === fresh && ink < 1) col = (i % 2 ? '#c9b996' : '#a8936a');
      g.fillStyle = col; g.beginPath(); g.moveTo(256, 256); g.arc(256, 256, 246, a0, a1); g.closePath(); g.fill();
      if (i === fresh && ink < 1) { g.save(); g.clip(); g.fillStyle = SLICE_COL.death; g.beginPath(); g.arc(256 + Math.cos((a0 + a1) / 2) * 170, 256 + Math.sin((a0 + a1) / 2) * 170, 140 * ink, 0, 6.3); g.fill(); g.restore(); }
      g.strokeStyle = '#2a1d12'; g.lineWidth = 3; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(a0) * 246, 256 + Math.sin(a0) * 246); g.stroke();
      const am = (a0 + a1) / 2;
      g.save(); g.translate(256 + Math.cos(am) * 176, 256 + Math.sin(am) * 176); g.rotate(am + Math.PI / 2);
      g.textAlign = 'center'; g.font = '700 22px Georgia, serif';
      const s = slices[i];
      g.fillStyle = s === 'death' ? '#b3121d' : s === 'safe' ? '#3a2812' : '#e8dcc0';
      g.fillText({ death: '✝', skip: 'SKIP', reverse: '↺', curse: '☽', safe: 'MERCY' }[s], 0, 0);
      if (s === 'death') { g.font = '600 14px Georgia, serif'; g.fillText('DEATH', 0, 22); }
      g.restore();
    }
    g.strokeStyle = '#8a6a32'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 248, 0, 6.3); g.stroke();
    const hub = g.createRadialGradient(250, 250, 4, 256, 256, 40); hub.addColorStop(0, '#f0d9a0'); hub.addColorStop(1, '#5b4318');
    g.fillStyle = hub; g.beginPath(); g.arc(256, 256, 36, 0, 6.3); g.fill();
    return c;
  }

  /* ============================== materials ============================== */
  const brass = new THREE.MeshStandardMaterial({ color: 0x8c6a2a, metalness: 1, roughness: 0.32 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.7 });
  const wineMat = new THREE.MeshPhysicalMaterial({ color: 0x3a0206, roughness: 0.08, transparent: true, opacity: 0.92, clearcoat: 1 });
  const poisonMat = new THREE.MeshPhysicalMaterial({ color: 0x1c3a0c, roughness: 0.08, emissive: new THREE.Color(0.05, 0.18, 0.02), transparent: true, opacity: 0.95 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0x6b5232, roughness: 0.95 });
  const waxMat = new THREE.MeshStandardMaterial({ color: 0xd8ccb2, roughness: 0.75 });
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, 0.6), transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });
  let backTex = null;
  const cardTex = new Map();

  /* ============================== laying the table ============================== */
  function clear() {
    while (root.children.length) {
      const o = root.children.pop();
      o.traverse(m => { if (m.geometry) m.geometry.dispose(); });
    }
    for (const k of Object.keys(P)) delete P[k];
    anims.length = 0;
    for (const f of figs.values()) unhang(f);
  }

  function lay(t) {
    clear();
    game = t.game; seal = t.seal;
    if (game === 'dice') layDice();
    if (game === 'cards') layCards(t);
    if (game === 'cups') layCups(t);
    if (game === 'coin') layCoin(t);
    if (game === 'rope') layRope(t);
    if (game === 'wheel') layWheel(t);
  }

  /* ---------------- dice: a rigid body ---------------- */
  // which local axis shows which face: +x 2, -x 5, +y 1 (the skull), -y 6, +z 3, -z 4
  const FACE_AXIS = { 1: v3(0, 1, 0), 2: v3(1, 0, 0), 3: v3(0, 0, 1), 4: v3(0, 0, -1), 5: v3(-1, 0, 0), 6: v3(0, -1, 0) };
  const DIE = 0.034;
  function layDice() {
    const mats = [2, 5, 1, 6, 3, 4].map(n => new THREE.MeshStandardMaterial({ map: tex(boneCanvas(n)), roughness: 0.55, bumpMap: tex(boneCanvas(n)), bumpScale: 0.6 }));
    const body = new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(DIE, DIE, DIE), mats);
    mesh.castShadow = true; mesh.receiveShadow = true;
    body.add(mesh);
    root.add(body);
    body.position.set(0, TABLE_Y + DIE / 2, 0);
    P.die = { body, mesh, pre: new THREE.Quaternion(), rest: v3(0, TABLE_Y + DIE / 2, 0), track: null };
  }
  // throw it: simulate the whole flight now, find where it settles, then turn the faces so the rolled one is up
  function simulateThrow(from, dir, face) {
    const p = from.clone(), v = dir.clone().multiplyScalar(rand(1.3, 1.8)).add(v3(0, rand(0.6, 1.1), 0));
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(0, 6.3), rand(0, 6.3), rand(0, 6.3)));
    const w = v3(rand(-22, 22), rand(-14, 14), rand(-22, 22));
    const h = DIE / 2, invM = 1, invI = 6 / (DIE * DIE), e = 0.32, mu = 0.38, g = -9.8;
    const corners = [];
    for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) corners.push(v3(x, y, z));
    const frames = [], dt = 1 / 480, R = 0.74;
    for (let step = 0; step < 480 * 2.2; step++) {
      v.y += g * dt;
      p.addScaledVector(v, dt);
      const wq = new THREE.Quaternion(w.x * dt * 0.5, w.y * dt * 0.5, w.z * dt * 0.5, 0).multiply(q);
      q.set(q.x + wq.x, q.y + wq.y, q.z + wq.z, q.w + wq.w).normalize();
      // the table top
      let deepest = 0;
      for (const c of corners) {
        const r = c.clone().applyQuaternion(q), cy = p.y + r.y;
        if (cy >= TABLE_Y) continue;
        deepest = Math.max(deepest, TABLE_Y - cy);
        const vc = v.clone().add(w.clone().cross(r));
        if (vc.y >= 0) continue;
        const rn = r.clone().cross(UP);
        const j = -(1 + e) * vc.y / (invM + invI * rn.lengthSq());
        v.y += j * invM;
        w.addScaledVector(rn, invI * j);
        // friction against the slide
        const vt = vc.clone().setY(0), sp = vt.length();
        if (sp > 1e-5) {
          const tdir = vt.divideScalar(sp), rt = r.clone().cross(tdir);
          const jt = Math.min(mu * j, sp / (invM + invI * rt.lengthSq()));
          v.addScaledVector(tdir, -jt * invM);
          w.addScaledVector(rt, -invI * jt);
        }
      }
      if (deepest > 0) p.y += deepest * 0.9;
      // the edge of the table throws it back
      const hr = Math.hypot(p.x, p.z);
      if (hr > R) { const n = v3(p.x / hr, 0, p.z / hr); const vn = v.dot(n); if (vn > 0) v.addScaledVector(n, -1.6 * vn); p.x = n.x * R; p.z = n.z * R; }
      // rolling resistance, so it stops instead of skating forever
      if (p.y < TABLE_Y + h * 1.8) { w.multiplyScalar(Math.exp(-2.2 * dt)); v.x *= Math.exp(-1.4 * dt); v.z *= Math.exp(-1.4 * dt); }
      if (step % 8 === 0) frames.push({ p: p.clone(), q: q.clone() });
      if (step > 480 * 0.7 && v.length() < 0.02 && w.length() < 0.25 && deepest < 0.003) break;
    }
    // settle flat: snap the orientation to the face closest to up
    const inv = q.clone().invert(), upLocal = UP.clone().applyQuaternion(inv);
    let best = null, bd = -2;
    for (const ax of Object.values(FACE_AXIS)) { const d = ax.dot(upLocal); if (d > bd) { bd = d; best = ax; } }
    const flat = q.clone().multiply(new THREE.Quaternion().setFromUnitVectors(upLocal, best).invert());
    // make sure the snap is a rotation that puts `best` exactly up
    const fix = new THREE.Quaternion().setFromUnitVectors(best.clone().applyQuaternion(flat), UP);
    const finalQ = fix.multiply(flat);
    const last = p.clone().setY(TABLE_Y + h);
    for (let i = 0; i < 10; i++) frames.push({ p: frames[frames.length - 1].p.clone().lerp(last, (i + 1) / 10), q: frames[frames.length - 1].q.clone().slerp(finalQ, (i + 1) / 10) });
    // the face that ended up on top is `best`; turn the cube in its own frame so the rolled face is there instead
    const pre = new THREE.Quaternion().setFromUnitVectors(FACE_AXIS[face], best);
    return { frames, pre };
  }

  /* ---------------- cards ---------------- */
  const CW = 0.066, CH = 0.096, CT = 0.0009;
  function layCards(t) {
    if (!backTex) backTex = tex(cardBack());
    const n = t.left;
    const deck = new THREE.Group();
    const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.7 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xcdbf9f, roughness: 0.9 });
    P.cards = { deck, stack: [], drawn: [], backMat, edgeMat, slide: v3(0, TABLE_Y, 0), target: v3(0, TABLE_Y, 0), yaw: 0.3, tyaw: 0.3 };
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(CW, CT, CH), [edgeMat, edgeMat, backMat, edgeMat, edgeMat, edgeMat]);
      m.position.set(rand(-0.0008, 0.0008), CT * (i + 0.5), rand(-0.0008, 0.0008)); m.rotation.y = rand(-0.03, 0.03);
      m.castShadow = true; m.receiveShadow = true;
      deck.add(m); P.cards.stack.push(m);
    }
    deck.position.set(0, TABLE_Y, 0);
    root.add(deck);
  }
  function faceMat(name, n) {
    const key = name + n;
    if (!cardTex.has(key)) cardTex.set(key, tex(cardFace(name, n)));
    return new THREE.MeshStandardMaterial({ map: cardTex.get(key), roughness: 0.6, emissive: name === 'death' ? new THREE.Color(0.08, 0, 0) : new THREE.Color(0, 0, 0) });
  }

  /* ---------------- cups ---------------- */
  function gobletGeo() {
    const prof = [[0, 0], [0.034, 0], [0.036, 0.004], [0.012, 0.01], [0.006, 0.016], [0.006, 0.07], [0.01, 0.078], [0.03, 0.09], [0.038, 0.115], [0.039, 0.142], [0.036, 0.142], [0.035, 0.116], [0.028, 0.094], [0.008, 0.082], [0, 0.082]];
    return new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 28);
  }
  const pewter = new THREE.MeshStandardMaterial({ color: 0x6d6a64, metalness: 0.85, roughness: 0.38 });
  function cupSpot(i, n) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    return v3(Math.cos(a) * 0.2, TABLE_Y, Math.sin(a) * 0.2);
  }
  function layCups(t) {
    const geo = gobletGeo();
    P.cups = [];
    for (let i = 0; i < t.n; i++) {
      const g = new THREE.Group();
      const m = new THREE.Mesh(geo, pewter); m.castShadow = true; m.receiveShadow = true; g.add(m);
      const wine = new THREE.Mesh(new THREE.CircleGeometry(0.0345, 24), wineMat.clone());
      wine.rotation.x = -Math.PI / 2; wine.position.y = 0.128; g.add(wine);
      const home = cupSpot(i, t.n);
      g.position.copy(home);
      root.add(g);
      P.cups.push({ g, wine, home, gone: t.gone.includes(i), tipped: t.gone.includes(i) ? 1 : 0, pos: home.clone(), q: new THREE.Quaternion(), owner: null });
      if (t.gone.includes(i)) { wine.visible = false; g.quaternion.setFromAxisAngle(v3(1, 0, 0), Math.PI); g.position.y = TABLE_Y + 0.142; }
    }
  }

  /* ---------------- coin and candles ---------------- */
  function layCoin(t) {
    const r = 0.034, th = 0.004;
    const edge = new THREE.MeshStandardMaterial({ color: 0xa8843f, metalness: 1, roughness: 0.3 });
    const hm = new THREE.MeshStandardMaterial({ map: tex(coinCanvas(true)), metalness: 0.9, roughness: 0.32 });
    const tm = new THREE.MeshStandardMaterial({ map: tex(coinCanvas(false)), metalness: 0.9, roughness: 0.32 });
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(r, r, th, 40), [edge, hm, tm]); // [side, top (heads), bottom (tails)]
    coin.castShadow = true;
    const body = new THREE.Group(); body.add(coin); root.add(body);
    body.position.set(0, TABLE_Y + th / 2, 0);
    P.coin = { body, coin, th, slide: null, flight: null, side: 'h' };
    P.candles = new Map();
    syncCandles(t);
  }
  function makeCandle() {
    const g = new THREE.Group();
    const h = rand(0.06, 0.09);
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.01, h, 14), waxMat); wax.position.y = h / 2; wax.castShadow = true; g.add(wax);
    const drip = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.003, 6, 14), waxMat); drip.rotation.x = Math.PI / 2; drip.position.y = h - 0.004; g.add(drip);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.0045, 0.02, 10), flameMat); flame.position.y = h + 0.012; g.add(flame);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: C.glowTex, color: 0xffa040, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.scale.setScalar(0.07); glow.position.y = h + 0.012; g.add(glow);
    return { g, flame, glow, lit: true, h, smokeT: 0 };
  }
  function syncCandles(t) {
    if (!P.candles) return;
    for (const p of S().players) {
      const f = figs.get(p.id);
      if (!f) continue;
      let row = P.candles.get(p.id);
      if (!row) {
        row = [];
        for (let i = 0; i < t.lives; i++) { const c = makeCandle(); root.add(c.g); row.push(c); }
        P.candles.set(p.id, row);
      }
      const lit = t.candles[p.id] ?? 0;
      row.forEach((c, i) => {
        c.g.position.copy(at(f, f.isMe ? 0.3 : 0.56, (i - (row.length - 1) / 2) * 0.035 - (f.isMe ? 0.3 : 0.1)));
        const on = i < lit;
        if (c.lit && !on) { c.lit = false; c.smokeT = 2.5; if (window.SFX && SFX.exhale) SFX.exhale(0.15); }
        if (!c.lit && on) c.lit = true;
      });
    }
  }

  /* ---------------- the rope: a chain of points under gravity ---------------- */
  const ROPE_N = 18, ROPE_TOP = 2.55;
  function layRope(t) {
    const pts = [];
    for (let i = 0; i < ROPE_N; i++) pts.push({ p: v3(0, ROPE_TOP - i * 0.05, 0), o: v3(0, ROPE_TOP - i * 0.05, 0) });
    const segs = [];
    const seg = new THREE.CylinderGeometry(0.0075, 0.0075, 1, 7);
    for (let i = 0; i < ROPE_N - 1; i++) { const m = new THREE.Mesh(seg, ropeMat); m.castShadow = true; root.add(m); segs.push(m); }
    const noose = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.009, 8, 28), ropeMat); noose.castShadow = true; root.add(noose);
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.09, 10), ropeMat); root.add(coil);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.12), darkWood); beam.position.set(0, ROPE_TOP + 0.05, 0); beam.castShadow = true; root.add(beam);
    P.rope = { pts, segs, noose, coil, beam, anchor: v3(0, ROPE_TOP, 0), len: 0.3, tlen: 0.3, victim: null, knots: t.knots, max: t.max };
    setRopeLen(t);
  }
  function setRopeLen(t) {
    if (!P.rope) return;
    // the noose comes down a little with every knot, toward the height of a head
    const k = t.knots / Math.max(1, t.max);
    P.rope.tlen = 0.45 + k * 0.62;
    if (t.knots > P.rope.knots) jerkRope(0.6);
    P.rope.knots = t.knots;
  }
  function jerkRope(amt) {
    if (!P.rope) return;
    const last = P.rope.pts[P.rope.pts.length - 1];
    last.o.add(v3(rand(-1, 1) * 0.02 * amt, 0.01 * amt, rand(-1, 1) * 0.02 * amt));
  }
  function stepRope(dt) {
    const R = P.rope;
    if (!R) return;
    // when somebody has lost, the beam slides over their chair and the noose comes for them
    const who = R.victim || R.target;
    const home = who ? neckOf(who).setY(ROPE_TOP) : v3(0, ROPE_TOP, 0);
    if (who) home.addScaledVector(outOf(who), -0.04);
    R.anchor.lerp(home, 1 - Math.exp(-(who ? 2.2 : 1) * dt));
    R.beam.position.set(R.anchor.x, ROPE_TOP + 0.05, R.anchor.z);
    if (who) {
      R.beam.rotation.y = -who.angle - Math.PI / 2;
      R.tlen = R.anchor.distanceTo(neckOf(who)) + (R.victim ? 0.0 : 0.12);
    }
    R.len += (R.tlen - R.len) * (1 - Math.exp(-(who ? 3 : 1.6) * dt));
    const segL = R.len / (ROPE_N - 1);
    const sub = 3, h = dt / sub;
    for (let s = 0; s < sub; s++) {
      R.pts[0].p.copy(R.anchor); R.pts[0].o.copy(R.anchor);
      for (let i = 1; i < ROPE_N; i++) {
        const q = R.pts[i], vel = q.p.clone().sub(q.o).multiplyScalar(0.995);
        q.o.copy(q.p);
        q.p.add(vel).add(v3(0, -9.8 * h * h, 0));
      }
      // when it has someone, the end is held at their neck
      if (R.victim) { const nk = neckOf(R.victim); R.pts[ROPE_N - 1].p.copy(nk.clone().add(v3(0, 0.06, 0))); }
      for (let it = 0; it < 8; it++) {
        for (let i = 0; i < ROPE_N - 1; i++) {
          const a = R.pts[i], b = R.pts[i + 1];
          const d = b.p.clone().sub(a.p), L = d.length() || 1e-6, diff = (L - segL) / L;
          if (i === 0) b.p.addScaledVector(d, -diff);
          else if (R.victim && i + 1 === ROPE_N - 1) a.p.addScaledVector(d, diff);
          else { a.p.addScaledVector(d, diff * 0.5); b.p.addScaledVector(d, -diff * 0.5); }
        }
        R.pts[0].p.copy(R.anchor);
      }
    }
    for (let i = 0; i < ROPE_N - 1; i++) {
      const a = R.pts[i].p, b = R.pts[i + 1].p, m = R.segs[i];
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
      m.scale.set(1, a.distanceTo(b) + 0.004, 1);
    }
    const end = R.pts[ROPE_N - 1].p, prev = R.pts[ROPE_N - 2].p;
    const dir = end.clone().sub(prev).normalize();
    R.coil.position.copy(end); R.coil.quaternion.setFromUnitVectors(UP, dir);
    // the loop hangs below the coil, or closes round the neck
    if (R.victim) {
      const nk = neckOf(R.victim);
      R.noose.position.copy(nk);
      R.noose.quaternion.setFromUnitVectors(v3(0, 0, 1), UP);
      R.noose.scale.setScalar(0.62);
    } else {
      R.noose.position.copy(end).addScaledVector(dir, 0.07);
      R.noose.quaternion.setFromUnitVectors(v3(0, 1, 0), dir).multiply(new THREE.Quaternion().setFromAxisAngle(v3(1, 0, 0), 0));
      R.noose.scale.setScalar(1);
    }
  }
  const neckOf = f => f.torso.localToWorld(v3(0, 0.56, 0.048));

  /* ---------------- the wheel ---------------- */
  function layWheel(t) {
    const R = 0.3;
    const top = new THREE.MeshStandardMaterial({ map: tex(wheelCanvas(t.slices)), roughness: 0.55 });
    const rim = new THREE.MeshStandardMaterial({ color: 0x3a2414, roughness: 0.6 });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 1.02, 0.024, 64), [rim, top, rim]);
    disc.castShadow = true; disc.receiveShadow = true;
    const spinG = new THREE.Group(); spinG.add(disc);
    // pegs round the rim: the pointer clacks over them
    const peg = new THREE.CylinderGeometry(0.004, 0.004, 0.03, 8);
    for (let i = 0; i < t.slices.length; i++) { const a = i / t.slices.length * Math.PI * 2; const m = new THREE.Mesh(peg, brass); m.position.set(Math.cos(a) * (R - 0.012), 0.024, Math.sin(a) * (R - 0.012)); spinG.add(m); }
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.03, 32), darkWood); base.position.y = 0.015; base.castShadow = true;
    const g = new THREE.Group(); g.add(base); spinG.position.y = 0.042; g.add(spinG);
    g.position.set(0, TABLE_Y, 0); root.add(g);
    // the pointer: a brass post and a leather tongue over the rim
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.13, 10), brass);
    const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.003, 0.07), new THREE.MeshStandardMaterial({ color: 0x5a0a0e, roughness: 0.5 }));
    const pg = new THREE.Group(); post.position.y = 0.065; pg.add(post); tongue.position.set(0, 0.075, -0.03); pg.add(tongue);
    root.add(pg);
    P.wheel = { g, spinG, top, R, ang: 0, from: 0, to: 0, t: 1, dur: 1, slices: t.slices.slice(), post: pg, tongue, flap: 0, lastPeg: 0, fresh: -1, ink: 1 };
    placePointer();
  }
  // the pointer stands on the far side from you, so you see the slice it picks
  function placePointer() {
    const W = P.wheel;
    if (!W) return;
    const meF = figs.get(ME());
    const a = meF ? meF.angle + Math.PI : -Math.PI / 2;
    W.pa = a;
    W.post.position.set(Math.cos(a) * (W.R + 0.03), TABLE_Y, Math.sin(a) * (W.R + 0.03));
    W.post.rotation.y = -a - Math.PI / 2;
  }
  // the wheel's angle that puts slice i (and the spot inside it) under the pointer
  function wheelAngleFor(i, spot) {
    const W = P.wheel, n = W.slices.length;
    const local = (i + spot) / n * Math.PI * 2; // angle of that point on the canvas (texture u goes round the top face)
    // a cylinder's top face maps canvas angle a to world angle -a; spinning by A adds A
    return W.pa + local;
  }

  /* ============================== following the game ============================== */
  function sync(state) {
    const t = state && state.table;
    const want = state && state.settings && state.settings.game !== 'revolver' && t && state.phase !== 'lobby' ? t.game : null;
    if (!want) { if (game) { clear(); game = null; seal = null; } return; }
    if (want !== game || (t.seal !== seal && !(game === 'rope' && P.rope))) lay(t);
    seal = t.seal;
    if (game === 'coin') syncCandles(t);
    if (game === 'rope') setRopeLen(t);
    if (game === 'wheel' && P.wheel) {
      const W = P.wheel;
      const fed = t.slices.findIndex((s, i) => s !== W.slices[i]);
      if (fed >= 0) { W.slices = t.slices.slice(); W.fresh = fed; W.ink = 0; }
    }
    if (game === 'cups' && P.cups) t.gone.forEach(i => { const c = P.cups[i]; if (c && !c.gone && !c.busy) { c.gone = true; c.wine.visible = false; } });
    // who is at the table: the die, the deck and the coin come to them
    const turnF = state.phase === 'turn' || state.phase === 'suspense' ? figs.get(state.turnId) : null;
    P.turn = turnF;
  }

  function play(e) {
    const f = figs.get(e.id);
    if (!f) return;
    const sec = e.ms / 1000;
    if (e.a === 'roll' && P.die) {
      const D = P.die;
      const from = at(f, f.isMe ? 0.36 : 0.42, -0.08, TABLE_Y + 0.18);
      const dir = outOf(f).negate().add(v3(rand(-0.35, 0.35), 0, rand(-0.35, 0.35))).normalize();
      const sim = simulateThrow(from, dir, e.face);
      anims.push({ kind: 'roll', f, t: 0, dur: sec, sim, throwAt: 0.95, picked: D.body.position.clone() });
    }
    if (e.a === 'draw' && P.cards) {
      const Cd = P.cards, card = Cd.stack.pop();
      if (card) {
        const n = Cd.drawn.length + 1;
        anims.push({ kind: 'draw', f, t: 0, dur: sec, card, name: e.card, n, flipped: false });
      }
    }
    if (e.a === 'pass') anims.push({ kind: 'pass', f, t: 0, dur: Math.min(1.4, sec) });
    if ((e.a === 'drink' || e.a === 'serve') && P.cups) {
      const c = P.cups[e.cup], d = figs.get(e.drinker) || f;
      if (c) { c.busy = true; anims.push({ kind: 'cup', f: d, server: e.a === 'serve' ? f : null, t: 0, dur: sec, c, poisoned: e.poisoned }); }
    }
    if (e.a === 'call' && P.coin) anims.push({ kind: 'coin', f, t: 0, dur: sec, side: e.side, right: e.right, spinAx: sideOf(f), turns: 9 + Math.floor(rand(0, 4)) });
    if ((e.a === 'guess' || e.a === 'solve') && P.rope) {
      anims.push({ kind: 'point', f, t: 0, dur: 1.2 });
      if (!e.hit && !e.right) setTimeout(() => jerkRope(e.a === 'solve' ? 2 : 1.2), 400);
    }
    if (e.a === 'spin' && P.wheel) {
      const W = P.wheel;
      const target = wheelAngleFor(e.slice, e.spot);
      const twoPi = Math.PI * 2;
      let to = target + twoPi * Math.ceil((W.ang - target) / twoPi) + twoPi * e.turns;
      W.from = W.ang; W.to = to; W.t = 0; W.dur = sec * 0.86;
      anims.push({ kind: 'flick', f, t: 0, dur: 1.1 });
    }
    if (e.a === 'curse' || e.a === 'mirror') {
      const tf = figs.get(e.target);
      anims.push({ kind: 'accuse', f, target: tf, t: 0, dur: 1.4 });
      if (tf) tf.shock = Math.max(tf.shock || 0, 1.8);
    }
  }

  /* ============================== the dying ============================== */
  const dying = new Map(); // id -> { how, t }
  function exec(id, how, ms) {
    const f = figs.get(id);
    if (!f) return;
    dying.set(id, { how, t: 0, dur: ms / 1000 });
    if (how === 'rope' && P.rope) { P.rope.victim = null; P.rope.target = f; }
  }
  function die(id, how) {
    const f = figs.get(id);
    if (!f) return;
    const d = dying.get(id) || { how, t: 0, dur: 0 };
    d.dead = true; d.deadT = 0;
    dying.set(id, d);
    f.how = how;
    if (how === 'rope') hang(f);
  }
  function hang(f) {
    if (P.rope) P.rope.victim = f;
    f.hanging = { t: 0, lift: 0, swing: v3(rand(-0.3, 0.3), 0, rand(0.2, 0.5)), sv: v3() };
    if (f.legParts) for (const m of f.legParts) m.visible = false;
    if (f.hangLegs) f.hangLegs.visible = !f.isMe;
  }
  function unhang(f) {
    f.hanging = null;
    if (f.legParts) for (const m of f.legParts) m.visible = true;
    if (f.hangLegs) f.hangLegs.visible = false;
    if (f.torso) f.torso.position.y = 0.5;
  }

  /* ============================== every frame ============================== */
  function step(dt, now) {
    const st = S();
    if (!game) return;
    const turnF = P.turn;
    // the house slides the die, the deck, the coin to whoever's turn it is
    if (P.die && !anims.some(a => a.kind === 'roll')) {
      const D = P.die;
      if (turnF && st.phase === 'turn' && !turnF.dead) {
        const tgt = at(turnF, turnF.isMe ? 0.38 : 0.46, -0.07, TABLE_Y + DIE / 2);
        D.body.position.lerp(tgt, 1 - Math.exp(-3 * dt));
      }
    }
    if (P.cards && !anims.some(a => a.kind === 'draw')) {
      const Cd = P.cards;
      if (turnF && st.phase === 'turn' && !turnF.dead) { Cd.target.copy(at(turnF, turnF.isMe ? 0.34 : 0.4, 0)); Cd.tyaw = -turnF.angle + Math.PI / 2; }
      else if (!turnF) { Cd.target.set(0, TABLE_Y, 0); }
      Cd.deck.position.lerp(Cd.target, 1 - Math.exp(-3 * dt));
      Cd.yaw += (Cd.tyaw - Cd.yaw) * (1 - Math.exp(-3 * dt));
      Cd.deck.rotation.y = Cd.yaw;
    }
    if (P.coin && !anims.some(a => a.kind === 'coin')) {
      const K = P.coin;
      if (turnF && st.phase === 'turn' && !turnF.dead) K.body.position.lerp(at(turnF, turnF.isMe ? 0.36 : 0.44, -0.06, TABLE_Y + K.th / 2), 1 - Math.exp(-3 * dt));
    }
    // candle flames
    if (P.candles) for (const row of P.candles.values()) for (const c of row) {
      c.flame.visible = c.glow.visible = c.lit;
      if (c.lit) { const k = 1 + Math.sin(now * 13 + c.h * 99) * 0.08 + (Math.random() - 0.5) * 0.08; c.flame.scale.set(1, k, 1); c.glow.material.opacity = 0.42 * k; }
      if (c.smokeT > 0 && !reduced) {
        c.smokeT -= dt;
        if (Math.random() < dt * 30) { const p = c.g.localToWorld(v3(0, c.h + 0.01, 0)); C.smoke.add({ x: p.x, y: p.y, z: p.z, vx: rand(-0.01, 0.01), vy: rand(0.04, 0.08), vz: rand(-0.01, 0.01), t: 0, life: rand(1.5, 2.5), drag: 0.3, rise: 0.02, color: () => [0.55, 0.55, 0.57], alpha: k => 0.18 * (1 - k), size: k => 0.004 + k * 0.05 }); }
      }
    }
    stepRope(dt);
    // the wheel turns: fast, then slower, clicking over every peg
    if (P.wheel) {
      const W = P.wheel;
      if (W.t < 1) {
        W.t = Math.min(1, W.t + dt / Math.max(0.1, W.dur));
        const k = 1 - Math.pow(1 - W.t, 3.2);
        W.ang = W.from + (W.to - W.from) * k;
        const pegs = Math.floor(W.ang / (Math.PI * 2) * W.slices.length);
        if (pegs !== W.lastPeg) { W.lastPeg = pegs; W.flap = 1; }
      }
      W.spinG.rotation.y = W.ang;
      W.flap = Math.max(0, W.flap - dt * 9);
      W.tongue.rotation.y = Math.sin(W.flap * 3) * 0.35 * W.flap;
      if (W.ink < 1) { W.ink = Math.min(1, W.ink + dt * 0.7); W.top.map.image = wheelCanvas(W.slices, W.fresh, W.ink); W.top.map.needsUpdate = true; }
    }
    for (let i = anims.length - 1; i >= 0; i--) {
      const A = anims[i];
      A.t += dt;
      stepAnim(A, dt, now);
      if (A.t >= A.dur + (A.kind === 'roll' ? 0.4 : 0)) { endAnim(A); anims.splice(i, 1); }
    }
    for (const [id, d] of dying) { d.t += dt; if (d.dead) d.deadT += dt; if (!figs.has(id)) dying.delete(id); }
    for (const f of figs.values()) if (f.hanging) stepHang(f, dt, now);
  }

  function stepAnim(A, dt, now) {
    const f = A.f;
    if (A.kind === 'roll') {
      const D = P.die, ta = A.throwAt;
      if (A.t < ta) {
        // in the hand: picked up, shaken, the arm drawn back
        if (A.t > 0.35) {
          const hand = f.arms[0].H || f.arms[0].hand;
          D.body.position.copy(hand).add(v3(0, -0.01, 0));
          D.body.rotation.set(now * 9, now * 7, 0);
          if (!A.shook) { A.shook = true; if (window.SFX && SFX.shake) SFX.shake(0.5); }
        }
      } else {
        const fr = A.sim.frames, k = Math.min(fr.length - 1, Math.floor((A.t - ta) * 60));
        if (!A.thrown) { A.thrown = true; D.mesh.quaternion.copy(A.sim.pre); }
        D.body.position.copy(fr[k].p); D.body.quaternion.copy(fr[k].q);
      }
    }
    if (A.kind === 'draw') {
      const card = A.card, Cd = P.cards;
      const hand = f.arms[0].H || f.arms[0].hand;
      if (A.t > 0.45 && !A.lifted) { A.lifted = true; card.removeFromParent(); root.add(card); if (window.SFX && SFX.card) SFX.card(false); }
      if (A.lifted) {
        // up to the eyes, turned over, then laid in front of them face up
        const show = A.t < 1.5;
        const face = f.isMe ? C.camera.position.clone().addScaledVector(camAxes().F, 0.24).addScaledVector(camAxes().U, -0.05) : f.head.localToWorld(v3(0, -0.04, 0.2));
        const lay = at(f, f.isMe ? 0.42 : 0.5, 0.1 + (Cd.drawn.length % 3) * 0.02, TABLE_Y + CT * (Cd.drawn.length + 1));
        let pos;
        if (A.t < 1.0) pos = lerpV(hand.clone(), face, (A.t - 0.45) / 0.55);
        else if (show) pos = face;
        else pos = lerpV(face, lay, (A.t - 1.5) / Math.max(0.2, A.dur - 1.7));
        card.position.copy(pos);
        // turn it so the face shows: toward the drawer first, then flipped toward the table
        const look = f.isMe ? C.camera.position.clone() : f.head.localToWorld(v3(0, 0, 0.5));
        const flip = clamp01((A.t - 0.95) / 0.4);
        if (A.t >= 0.95 && !A.flipped) {
          A.flipped = true;
          card.material = [Cd.edgeMat, Cd.edgeMat, faceMat(A.name, A.n), Cd.backMat, Cd.edgeMat, Cd.edgeMat];
          if (window.SFX && SFX.card) SFX.card(true);
        }
        const toward = look.clone().sub(pos).normalize();
        const qShow = new THREE.Quaternion().setFromUnitVectors(UP, toward.clone().lerp(UP, 0.15).normalize());
        // shown to the table: the face turned outward, away from the drawer
        const outward = new THREE.Quaternion().setFromUnitVectors(UP, toward.clone().negate().setY(0.5).normalize());
        const qLay = new THREE.Quaternion().setFromAxisAngle(UP, -f.angle + Math.PI / 2 + rand(-0.001, 0.001));
        if (show) card.quaternion.copy(flip < 1 ? qShow.clone().slerp(outward, sm(flip)) : outward);
        else card.quaternion.copy(outward.clone().slerp(qLay, sm((A.t - 1.5) / Math.max(0.2, A.dur - 1.7))));
      }
    }
    if (A.kind === 'cup') {
      const c = A.c, d = A.f;
      const slideEnd = A.server ? 1.0 : 0.7;
      const place = at(d, d.isMe ? 0.36 : 0.44, 0.02);
      if (A.t < slideEnd) { c.g.position.lerp(place, clamp01(A.t / slideEnd) * 0.25 + 0.05); c.g.quaternion.identity(); }
      else if (A.t < A.dur - 0.5) {
        // lifted to the mouth and drunk
        const hand = d.arms[0].H || d.arms[0].hand;
        const k = clamp01((A.t - slideEnd) / 0.35);
        const tilt = clamp01((A.t - slideEnd - 0.7) / 0.45) * (1 - clamp01((A.t - (A.dur - 0.9)) / 0.4));
        // in first person the goblet stays in frame: below the eyes, a forearm away, rising as it tips
        const held = d.isMe
          ? C.camera.position.clone().addScaledVector(camAxes().F, 0.46 - tilt * 0.12).addScaledVector(camAxes().U, -0.26 + tilt * 0.1)
          : hand.clone().add(v3(0, -0.07, 0));
        c.g.position.lerp(held, k > 0.6 ? 0.6 : 0.2);
        const toFace = d.isMe ? camAxes().F.clone().negate() : outOf(d);
        const ax = UP.clone().cross(toFace).normalize();
        c.g.quaternion.setFromAxisAngle(ax, -tilt * 1.9);
        if (tilt > 0.8 && !A.gulp) { A.gulp = true; c.wine.visible = false; if (A.poisoned) c.wine.material = poisonMat; }
      } else {
        // set down, empty, upside down: drunk
        c.g.position.lerp(place.clone().setY(TABLE_Y + (A.t > A.dur - 0.25 ? 0.142 : 0.05)), 0.25);
        const k = clamp01((A.t - (A.dur - 0.5)) / 0.4);
        c.g.quaternion.slerp(new THREE.Quaternion().setFromAxisAngle(sideOf(d), Math.PI), k * 0.4);
      }
    }
    if (A.kind === 'coin') {
      const K = P.coin, flipAt = 0.7, flight = 0.62, settle = Math.max(0.4, A.dur - flipAt - flight - 0.3);
      const hand = f.arms[0].H || f.arms[0].hand;
      if (A.t < flipAt) {
        if (A.t > 0.35) { K.body.position.copy(hand).add(v3(0, 0.01, 0)); K.body.quaternion.identity(); }
        A.start = K.body.position.clone();
      } else if (A.t < flipAt + flight) {
        const tt = A.t - flipAt, vy = 3.1, g = 9.8;
        if (!A.flew) { A.flew = true; A.land = at(f, 0.18, rand(-0.08, 0.08), TABLE_Y + K.th / 2).lerp(v3(0, TABLE_Y + K.th / 2, 0), 0.3); }
        const k = tt / flight;
        const y = A.start.y + vy * tt - 0.5 * g * tt * tt;
        const p = A.start.clone().lerp(A.land, k); p.y = Math.max(TABLE_Y + K.th / 2, y);
        K.body.position.copy(p);
        K.body.quaternion.setFromAxisAngle(A.spinAx, tt * A.turns * Math.PI * 2 / flight);
      } else {
        // it lands on its edge, rings, wobbles round and falls flat on the side it fell
        const tt = A.t - flipAt - flight, k = clamp01(tt / settle);
        const want = A.side === 'h' ? 0 : Math.PI;
        const wob = (1 - k) * 0.9;
        const spin = tt * 18 * (1 - k * 0.7);
        const tiltAx = v3(Math.cos(spin), 0, Math.sin(spin));
        K.body.position.copy(A.land).setY(TABLE_Y + K.th / 2 + Math.sin(wob) * 0.024 * (1 - k));
        K.body.quaternion.setFromAxisAngle(tiltAx, wob).multiply(new THREE.Quaternion().setFromAxisAngle(v3(1, 0, 0), want));
      }
    }
  }
  function endAnim(A) {
    if (A.kind === 'roll' && P.die) { const fr = A.sim.frames; P.die.body.position.copy(fr[fr.length - 1].p); P.die.body.quaternion.copy(fr[fr.length - 1].q); }
    if (A.kind === 'draw' && P.cards) P.cards.drawn.push(A.card);
    if (A.kind === 'cup') {
      const c = A.c, d = A.f;
      c.busy = false; c.gone = true; c.wine.visible = false;
      c.g.position.copy(at(d, d.isMe ? 0.36 : 0.44, 0.02 + rand(-0.03, 0.03), TABLE_Y + 0.142));
      c.g.quaternion.setFromAxisAngle(sideOf(d), Math.PI);
    }
  }

  /* ============================== the body ============================== */
  // where the right hand (and sometimes the left) goes this frame: { R, L, qR, qL, curlR, curlL } or null
  function hands(f, o) {
    if (!game && !f.hanging) return null;
    const out = {};
    const fp = f.isMe && !C.mirror();
    // the dying
    const d = dying.get(f.id);
    if (f.hanging) {
      // limp: the arms hang straight down from the shoulders
      out.R = o.shoulderR.clone().add(v3(0, -0.55, 0)).addScaledVector(o.fwd, 0.04);
      out.L = o.shoulderL.clone().add(v3(0, -0.55, 0)).addScaledVector(o.fwd, 0.04);
      out.curlR = out.curlL = 0.3;
      return out;
    }
    if (d && !d.dead && d.how === 'poison') {
      // both hands at the throat, clawing
      const throat = fp ? C.camera.position.clone().addScaledVector(camAxes().U, -0.14).addScaledVector(camAxes().F, 0.12) : f.torso.localToWorld(v3(0, 0.55, 0.12));
      const tr = v3(Math.sin(o.now * 23), Math.sin(o.now * 19), Math.sin(o.now * 29)).multiplyScalar(0.008);
      out.R = throat.clone().addScaledVector(o.right, 0.035).add(tr);
      out.L = throat.clone().addScaledVector(o.right, -0.035).sub(tr);
      out.curlR = out.curlL = 0.7 + Math.sin(o.now * 9) * 0.2;
      return out;
    }
    if (d && !d.dead && d.how === 'rope') {
      const neck = fp ? C.camera.position.clone().addScaledVector(camAxes().U, -0.15).addScaledVector(camAxes().F, 0.1) : neckOf(f).addScaledVector(o.fwd, 0.08);
      out.R = neck.clone().addScaledVector(o.right, 0.05); out.L = neck.clone().addScaledVector(o.right, -0.05);
      out.curlR = out.curlL = 0.8;
      return out;
    }
    for (const A of anims) {
      if (A.f !== f && A.server !== f) continue;
      const rest = o.onTable(-1);
      if (A.kind === 'roll') {
        const D = P.die;
        if (A.t < 0.35) out.R = lerpV(rest, A.picked.clone().add(v3(0, 0.03, 0)), A.t / 0.35);
        else if (A.t < A.throwAt - 0.15) { const shake = Math.sin(A.t * 40) * 0.02; out.R = at(f, f.isMe ? 0.3 : 0.36, -0.08, TABLE_Y + 0.16 + shake); out.curlR = 0.85; }
        else if (A.t < A.throwAt + 0.25) { out.R = lerpV(at(f, 0.3, -0.08, TABLE_Y + 0.16), at(f, 0.05, -0.02, TABLE_Y + 0.12), (A.t - A.throwAt + 0.15) / 0.4); out.curlR = 0.1; }
        else if (A.t < A.throwAt + 0.8) out.R = lerpV(at(f, 0.05, -0.02, TABLE_Y + 0.12), rest, (A.t - A.throwAt - 0.25) / 0.55);
        void D;
      }
      if (A.kind === 'draw') {
        const deck = P.cards.deck.position.clone().add(v3(0, 0.03 + P.cards.stack.length * CT, 0));
        if (A.t < 0.45) out.R = lerpV(rest, deck, A.t / 0.45);
        else if (A.t < 1.5 && A.card) { out.R = A.card.position.clone().add(v3(0, -0.04, 0)).addScaledVector(o.fwd, -0.02); out.curlR = 0.6; }
        else if (A.card && A.t < A.dur - 0.2) { out.R = A.card.position.clone().add(v3(0, 0.025, 0)); out.curlR = 0.5; }
      }
      if (A.kind === 'pass') {
        // two knocks on the table: not this time
        const k = A.t / A.dur;
        out.R = rest.clone().add(v3(0, Math.abs(Math.sin(k * Math.PI * 3)) * 0.06, 0)).addScaledVector(o.fwd, 0.08);
        out.curlR = 1;
      }
      if (A.kind === 'cup') {
        const c = A.c;
        if (A.server === f && A.f !== f) {
          // pushing the cup across to the one who must drink it
          if (A.t < 1.0) { out.R = lerpV(rest, c.g.position.clone().add(v3(0, 0.07, 0)), A.t / 0.5); out.curlR = 0.2; }
          continue;
        }
        const slideEnd = A.server ? 1.0 : 0.7;
        const cupAt = c.g.position.clone().add(v3(0, 0.075, 0));
        const mouth = fp ? C.camera.position.clone().addScaledVector(camAxes().F, 0.2).addScaledVector(camAxes().U, -0.05) : f.head.localToWorld(f.mouth.clone()).addScaledVector(o.fwd, 0.07).add(v3(0, -0.02, 0));
        if (A.t < slideEnd) out.R = lerpV(rest, cupAt, A.t / slideEnd);
        else if (A.t < slideEnd + 0.7) out.R = lerpV(cupAt, mouth, (A.t - slideEnd) / 0.7);
        else if (A.t < A.dur - 0.6) out.R = mouth.clone().add(v3(0, Math.sin(o.now * 30) * 0.002, 0));
        else out.R = lerpV(mouth, at(f, f.isMe ? 0.36 : 0.44, 0.02, TABLE_Y + 0.2), (A.t - (A.dur - 0.6)) / 0.4);
        out.curlR = 0.8;
      }
      if (A.kind === 'coin') {
        const K = P.coin;
        if (A.t < 0.35) out.R = lerpV(rest, K.body.position.clone().add(v3(0, 0.02, 0)), A.t / 0.35);
        else if (A.t < 0.7) { out.R = at(f, f.isMe ? 0.3 : 0.36, -0.06, TABLE_Y + 0.1); out.curlR = 0.9; }
        else if (A.t < 1.0) { out.R = at(f, f.isMe ? 0.3 : 0.36, -0.06, TABLE_Y + 0.16); out.curlR = 0.2; }
      }
      if (A.kind === 'point') {
        // a finger raised toward the rope
        const k = Math.sin(clamp01(A.t / A.dur) * Math.PI);
        out.R = lerpV(rest, at(f, 0.2, 0, TABLE_Y + 0.35), k);
        out.curlR = 0.4;
      }
      if (A.kind === 'flick' && P.wheel) {
        const W = P.wheel, rim = outOf(f).multiplyScalar(W.R * 0.95).setY(TABLE_Y + 0.08).addScaledVector(sideOf(f), -0.12);
        if (A.t < 0.45) out.R = lerpV(rest, rim, A.t / 0.45);
        else if (A.t < 0.7) out.R = lerpV(rim, rim.clone().addScaledVector(sideOf(f), 0.3), (A.t - 0.45) / 0.25);
        else out.R = lerpV(rim.clone().addScaledVector(sideOf(f), 0.3), rest, (A.t - 0.7) / 0.4);
        out.curlR = 0.1;
      }
      if (A.kind === 'accuse' && A.target) {
        // the arm straight out at whoever gets it
        const k = Math.sin(clamp01(A.t / A.dur) * Math.PI);
        const tgt = A.target.headWorld();
        const sh = o.shoulderR;
        out.R = lerpV(rest, sh.clone().add(tgt.clone().sub(sh).normalize().multiplyScalar(0.55)), Math.min(1, k * 1.6));
        out.curlR = 0.6;
      }
    }
    return out.R || out.L ? out : null;
  }

  // how the body leans and the head hangs: overrides, or null
  function body(f, now) {
    const d = dying.get(f.id);
    if (f.hanging) {
      const H = f.hanging;
      return { lean: 0.02 + H.swing.x * 0.2, headP: 0.55, headY: 0.0, headR: 0.55, roll: H.swing.z * 0.15 };
    }
    if (d && !d.dead && d.how === 'poison') {
      // retching, convulsing
      const k = clamp01(d.t / 1.2);
      return { lean: 0.35 + Math.sin(now * 17) * 0.08 * k + (d.t > 2.4 ? 0.25 : 0), headP: 0.5 + Math.sin(now * 23) * 0.15 * k, headY: Math.sin(now * 6) * 0.3 * k, shake: 0.012 * k };
    }
    if (d && d.dead && d.how === 'poison') return null; // falls onto the table like the rest
    if (d && !d.dead && d.how === 'rope') return { lean: -0.05, headP: -0.25, headY: Math.sin(now * 7) * 0.2, shake: 0.008 };
    for (const A of anims) {
      if (A.f !== f) continue;
      if (A.kind === 'cup' && A.t > 1 && A.t < A.dur - 0.5) return { lean: 0.12, headP: -0.25 * clamp01((A.t - 1.3) / 0.4) };
      if (A.kind === 'roll' && A.t > A.throwAt - 0.2 && A.t < A.dur) return { lean: 0.32, headP: 0.6 };
      if (A.kind === 'draw' && A.t > 0.7 && A.t < 1.6) return { lean: 0.2, headP: 0.25 };
      if (A.kind === 'flick') return { lean: 0.42, headP: 0.7 };
      if (A.kind === 'coin' && A.t > 0.7) return { lean: 0.2, headP: A.t < 1.1 ? -0.3 : 0.6 };
    }
    return null;
  }

  // hanging: lifted from the chair, then the slow swing of a weight on a rope
  function stepHang(f, dt, now) {
    const H = f.hanging;
    H.t += dt;
    H.lift = Math.min(1, H.lift + dt * 2.6);
    // a pendulum about the rope's top: length about a meter
    const g = 9.8 / 1.1;
    H.sv.x += (-g * H.swing.x - 0.18 * H.sv.x) * dt;
    H.sv.z += (-g * H.swing.z - 0.18 * H.sv.z) * dt;
    if (H.t < 0.4) H.sv.z += dt * 3;
    // the kicking stops after a few seconds
    if (H.t < 3.2 && Math.random() < dt * 4) { H.sv.x += rand(-0.6, 0.6); H.sv.z += rand(-0.6, 0.6); }
    H.swing.x += H.sv.x * dt; H.swing.z += H.sv.z * dt;
    f.torso.position.y = 0.5 + sm(H.lift) * 0.3;
    f.torso.position.z = -0.05 + sm(H.lift) * 0.12;
    if (f.hangLegs) {
      f.hangLegs.rotation.x = H.swing.x * 0.4 + (H.t < 3.2 ? Math.sin(now * 14) * 0.15 * (1 - H.t / 3.2) : 0);
      f.hangLegs.rotation.z = H.swing.z * 0.3;
    }
    // the chair is kicked away
    if (f.chair && H.t < 1.2) { f.chair.rotation.x = -Math.min(1.3, H.t * 2.2); f.chair.position.z = -Math.min(0.25, H.t * 0.4); }
  }

  // somebody is at risk right now: their face shows it
  function atRisk(f) {
    const st = S();
    if (!game || !st || f.dead) return false;
    if (st.exec && st.exec.id === f.id) return true;
    for (const A of anims) if (A.f === f && (A.kind === 'roll' || A.kind === 'draw' || A.kind === 'cup' || A.kind === 'coin' || A.kind === 'flick')) return A.t > 0.3;
    return false;
  }

  // where the gun waits while the other games are played
  function gunPark() {
    if (!game) return null;
    const meF = figs.get(ME());
    const a = (meF ? meF.angle : Math.PI / 2) + Math.PI * 0.75;
    return v3(Math.cos(a) * 0.5, TABLE_Y + 0.016, Math.sin(a) * 0.5);
  }
  // who everyone is looking at
  function active() {
    const st = S();
    if (!game || !st) return null;
    if (st.exec) return figs.get(st.exec.id) || null;
    return P.turn || null;
  }
  // what the camera should look at when it is your turn
  function focus() {
    if (!game) return null;
    if (P.die) return P.die.body.position.clone();
    if (P.cards) return P.cards.deck.position.clone();
    if (P.coin) return P.coin.body.position.clone();
    if (P.wheel) return v3(0, TABLE_Y, 0);
    if (P.cups) return v3(0, TABLE_Y + 0.05, 0);
    if (P.rope) return P.rope.pts[ROPE_N - 1].p.clone();
    return null;
  }
  function pickCup(i) {
    if (!P.cups) return;
    P.cups.forEach((c, k) => { if (!c.gone && !c.busy) c.g.position.y = TABLE_Y + (k === i ? 0.012 : 0); });
  }
  function reset() { clear(); game = null; seal = null; dying.clear(); }
  function forget(id) { dying.delete(id); const f = figs.get(id); if (f) unhang(f); }
  return { sync, play, exec, die, step, hands, body, atRisk, gunPark, active, focus, pickCup, reset, forget, dying: id => dying.get(id) || null };
}
