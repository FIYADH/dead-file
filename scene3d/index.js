/*
  DEAD FILE: the table, in 3D and in first person.
  You sit at your own chair; your gloved hands rest on the table. The others sit around it in masks under one
  hanging lamp. The gun slides to whoever holds the turn; they put the barrel in their own mouth or aim it at a friend.
  A shot bursts blood across the table, the body falls onto it, and when the file is really deleted its sheet of
  paper burns where it lies.
  Every motion follows a real game event (a turn, a hold, a pull, a shot, a deletion) or the heartbeat the odds set.
  Built with three.js (MIT). The page loads the flat 2D table instead when WebGL is not available.
*/
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeRooms } from './maps.js';
import { makeHumans } from './humans.js';
import { makeHouse } from './house.js';

const Flat = window.Scene; // the 2D table: the fallback, and the loser's own burning sheet

function canWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}
if (Flat && canWebGL() && !new URLSearchParams(location.search).has('flat')) window.Scene = build3D();

function build3D() {
  const TABLE_Y = 0.76, TABLE_R = 0.78, SEAT_R = 1.12;
  const L1 = 0.31, L2 = 0.29;
  const HOLD_MS = 1300;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOW = localStorage.getItem('df_gfx') === 'low'; // for weak laptops: fewer pixels, softer shadows, no glow
  const UP = new THREE.Vector3(0, 1, 0);
  const ease = (v, t, k, dt) => v + (t - v) * (1 - Math.exp(-k * dt));
  const rand = (a, b) => a + Math.random() * (b - a);
  const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const easeV = (v, t, k, dt) => v.lerp(t, 1 - Math.exp(-k * dt));

  let renderer, scene, camera, composer, fxPass, bloom, host, labelLayer, lampPivot, lampLight, bulbMat, fillLight;
  let S = null, ME = null, X = {};
  const figs = new Map();
  const chairs = [];
  let danger = 0, timerF = null, shake = 0, aberr = 0, swing = { x: 0, z: 0, vx: 0, vz: 0 }, flicker = 0;
  let camState = { yaw: 0, pitch: 0, mx: 0, my: 0, deadT: -1, hangT: -1 };
  let gun, blood, fire, smoke, decals, decalCount = 0, dust, beam, house = null;
  const burns = [];
  const fireLights = [];

  /* ======================= textures, all painted at runtime ======================= */
  const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  function tex(c, { color = true, repeat = 0 } = {}) {
    const t = new THREE.CanvasTexture(c);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
    return t;
  }
  function blot(g, x, y, r, col) {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  function splat(g, x, y, r, col) {
    g.fillStyle = col;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 14; i++) {
      const a = rand(0, Math.PI * 2), d = rand(r * 0.8, r * 2.6);
      g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, rand(r * 0.08, r * 0.3), 0, Math.PI * 2); g.fill();
    }
  }
  function drip(g, x, y, len, w = 3, col = 'rgba(90,6,10,.92)') {
    g.strokeStyle = col; g.lineCap = 'round';
    let cx = x, cy = y;
    for (let i = 0; i < 6; i++) {
      g.lineWidth = w * (1 - i / 8);
      const nx = cx + rand(-1.5, 1.5), ny = cy + len / 6;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(nx, ny); g.stroke();
      cx = nx; cy = ny;
    }
    g.fillStyle = col; g.beginPath(); g.arc(cx, cy, w * 0.9, 0, Math.PI * 2); g.fill();
  }
  const line = (g, a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
  function grime(g, W, H, n, a) {
    for (let i = 0; i < n; i++) blot(g, rand(0, W), rand(0, H), rand(W * 0.02, W * 0.12), `rgba(0,0,0,${rand(a * 0.4, a)})`);
    const img = g.getImageData(0, 0, W, H), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const k = rand(-14, 14); d[i] += k; d[i + 1] += k; d[i + 2] += k; }
    g.putImageData(img, 0, 0);
  }
  function radialTex(stops) {
    const [c, g] = cnv(128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    stops.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    return tex(c);
  }
  function blobTex() {
    const [c, g] = cnv(256, 256);
    g.fillStyle = '#fff';
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = i / 40 * Math.PI * 2, r = 92 + Math.sin(a * 3) * 10 + Math.sin(a * 7 + 1) * 6 + rand(-6, 6);
      const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.fill();
    for (let i = 0; i < 18; i++) { const a = rand(0, 6.3), d = rand(100, 122); g.beginPath(); g.arc(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, rand(3, 9), 0, 7); g.fill(); }
    const t = new THREE.CanvasTexture(c);
    return t;
  }

  // The face of each look, painted around a sphere: the front (+z) sits at u = 0.25, eyes at v 0.47, the mouth near 0.68.
  function maskCanvas(kind) {
    if (Humans.STYLE[kind]) return Humans.paint(kind);
    const W = 1024, H = 512;
    const [c, g] = cnv(W, H);
    const fx = W * 0.25, ey = H * 0.47;
    const fill = col => { g.fillStyle = col; g.fillRect(0, 0, W, H); };
    const ell = (x, y, rx, ry, col, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.restore(); };
    const cracks = (n, col, x0, x1, y0, y1) => {
      g.strokeStyle = col; g.lineWidth = 1.4;
      for (let k = 0; k < n; k++) {
        let x = rand(x0, x1), y = rand(y0, y1);
        g.beginPath(); g.moveTo(x, y);
        for (let i = 0; i < 12; i++) { x += rand(-14, 14); y += rand(-12, 12); g.lineTo(x, y); }
        g.stroke();
      }
    };
    const stitches = (x0, y0, x1, y1, n, col) => {
      g.strokeStyle = col; g.lineWidth = 2;
      const nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny) || 1;
      for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; line(g, x - nx / l * 6, y - ny / l * 6, x + nx / l * 6, y + ny / l * 6); }
      line(g, x0, y0, x1, y1);
    };
    const curve = (x0, y0, cx, cy, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); };
    if (kind === 'grin') {
      // an old plaster mask: empty eyes, and a grin someone cut wider than a face can go
      fill('#cfc6b4');
      const gr = g.createLinearGradient(0, H * 0.3, 0, H); gr.addColorStop(0, 'rgba(255,250,240,.1)'); gr.addColorStop(1, 'rgba(70,55,40,.35)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      grime(g, W, H, 22, 0.22);
      cracks(9, 'rgba(40,30,24,.8)', fx - 110, fx + 110, H * 0.2, H * 0.85);
      for (const s of [-1, 1]) {
        const x = fx + s * W * 0.046, y = ey + 4;
        blot(g, x, y + 6, W * 0.06, 'rgba(40,22,16,.55)');
        const rg = g.createRadialGradient(0, 0, 2, 0, 0, W * 0.034);
        rg.addColorStop(0, '#000'); rg.addColorStop(0.72, '#050202'); rg.addColorStop(1, 'rgba(30,14,10,0)');
        g.save(); g.translate(x, y); g.rotate(s * 0.28); g.scale(1, 1.55); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, W * 0.034, 0, Math.PI * 2); g.fill(); g.restore();
        drip(g, x + rand(-4, 4), y + H * 0.075, rand(40, 90), 3, 'rgba(30,18,14,.6)');
      }
      for (const s of [-1, 1]) ell(fx + s * 9, H * 0.6, 3, 9, '#120806', s * 0.3);
      const mx0 = fx - W * 0.082, mx1 = fx + W * 0.082, my = H * 0.625, up = H * 0.715, lo = H * 0.83;
      g.fillStyle = '#140705';
      g.beginPath(); g.moveTo(mx0, my); g.quadraticCurveTo(fx, up, mx1, my); g.quadraticCurveTo(fx, lo, mx0, my); g.fill();
      const qy = (t, cY) => (1 - t) * (1 - t) * my + 2 * (1 - t) * t * cY + t * t * my;
      const tooth = (x, y, w, h, upward) => {
        g.fillStyle = `rgb(${rand(185, 215) | 0},${rand(170, 196) | 0},${rand(120, 150) | 0})`;
        g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + rand(-1, 1), y + (upward ? -h : h)); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(40,20,10,.7)'; g.lineWidth = 1; g.stroke();
      };
      for (let i = 1; i < 24; i++) { const t = i / 24; tooth(mx0 + (mx1 - mx0) * t, qy(t, up) - 1, (mx1 - mx0) / 24 * 0.95, rand(9, 15) * Math.sin(t * Math.PI) + 3, false); }
      for (let i = 1; i < 22; i++) { const t = i / 22; tooth(mx0 + (mx1 - mx0) * t, qy(t, lo) + 1, (mx1 - mx0) / 22 * 0.95, rand(8, 13) * Math.sin(t * Math.PI) + 3, true); }
      g.strokeStyle = 'rgba(90,20,18,.85)'; g.lineWidth = 3;
      curve(mx0, my, fx, up, mx1, my); curve(mx0, my, fx, lo, mx1, my);
      stitches(mx0 - 28, my - 16, mx0 + 2, my, 4, 'rgba(30,14,10,.9)');
      stitches(mx1 - 2, my, mx1 + 28, my - 16, 4, 'rgba(30,14,10,.9)');
      g.fillStyle = '#1a1614'; g.fillRect(W * 0.47, 0, W * 0.53, H); g.fillRect(0, 0, W * 0.03, H);
    } else if (kind === 'smiler') {
      // a face that has been smiling for far too long: yellow light, violet shadows, eyes sliding sideways, every tooth
      fill('#d2b76f');
      for (const [x, y, r] of [[fx - 75, H * 0.5, 64], [fx + 75, H * 0.5, 64], [fx, H * 0.88, 100], [fx - 120, H * 0.64, 58], [fx + 120, H * 0.64, 58], [fx, H * 0.3, 44]]) blot(g, x, y, r, 'rgba(120,40,130,.55)');
      blot(g, fx - 30, H * 0.37, 60, 'rgba(255,245,170,.35)'); blot(g, fx + 44, H * 0.57, 40, 'rgba(255,245,170,.3)');
      grime(g, W, H, 14, 0.2);
      for (const s of [-1, 1]) {
        const x = fx + s * W * 0.04, y = ey + 6;
        blot(g, x, y, 46, 'rgba(45,8,55,.8)');
        ell(x, y, W * 0.02, H * 0.012, '#e4dcc0', s * 0.1);
        g.strokeStyle = '#0c0606'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 2, W * 0.022, H * 0.016, s * 0.1, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
        g.strokeStyle = 'rgba(50,14,50,.8)'; g.lineWidth = 3; curve(x - 22, y + 13, x, y + 24, x + 22, y + 13);
        g.strokeStyle = '#140a08'; g.lineWidth = 4; curve(x - s * 26, y - 32, x, y - 52, x + s * 26, y - 26);
      }
      g.strokeStyle = 'rgba(60,20,50,.7)'; g.lineWidth = 3; line(g, fx - 4, H * 0.5, fx - 9, H * 0.585);
      for (const s of [-1, 1]) ell(fx + s * 10, H * 0.6, 7, 4, 'rgba(30,8,16,.9)');
      // the grin: far too wide, up into the cheeks, teeth clenched
      const mx0 = fx - W * 0.086, mx1 = fx + W * 0.086, my = H * 0.62, up = H * 0.69, lo = H * 0.79;
      const mouthPath = () => { g.beginPath(); g.moveTo(mx0, my); g.quadraticCurveTo(fx, up, mx1, my); g.quadraticCurveTo(fx, lo, mx0, my); g.closePath(); };
      mouthPath(); g.fillStyle = '#240a0e'; g.fill();
      g.save(); mouthPath(); g.clip();
      g.fillStyle = '#ebe1c2';
      g.beginPath(); g.moveTo(mx0, my); g.quadraticCurveTo(fx, up, mx1, my); g.lineTo(mx1, my + 18); g.quadraticCurveTo(fx, up + 18, mx0, my + 18); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(mx0, my); g.quadraticCurveTo(fx, lo, mx1, my); g.lineTo(mx1, my - 14); g.quadraticCurveTo(fx, lo - 14, mx0, my - 14); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(60,20,20,.85)'; g.lineWidth = 1.8;
      for (let x = mx0 + 6; x < mx1; x += 10) line(g, x, H * 0.55, x + 0.5, H * 0.85);
      g.restore();
      g.strokeStyle = '#5a1830'; g.lineWidth = 5; curve(mx0, my, fx, up, mx1, my); curve(mx0, my, fx, lo, mx1, my);
      g.strokeStyle = 'rgba(60,14,60,.85)'; g.lineWidth = 6;
      for (const s of [-1, 1]) curve(fx + s * 20, H * 0.585, fx + s * 70, H * 0.6, (s < 0 ? mx0 : mx1) + s * 10, my - 18);
      blot(g, fx, H * 0.84, 26, 'rgba(60,14,60,.5)');
      // hair: black over the crown and down the back, ragged over the brow
      g.fillStyle = '#060505';
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H * 0.2);
      for (let x = W; x >= 0; x -= 12) g.lineTo(x, H * (0.2 + (Math.abs(x - fx) < W * 0.1 ? 0.15 : Math.abs(x - fx) < W * 0.14 ? 0.1 : 0.02)) + rand(-6, 10));
      g.closePath(); g.fill();
      g.fillRect(W * 0.42, 0, W * 0.6, H); g.fillRect(0, 0, W * 0.08, H);
    } else if (kind === 'officer') {
      // stitched leather pulled tight over the face
      fill('#1c1814');
      grime(g, W, H, 40, 0.5);
      for (let i = 0; i < 12; i++) { g.strokeStyle = `rgba(255,240,220,${rand(0.03, 0.07)})`; g.lineWidth = rand(1, 3); line(g, rand(0, W), rand(0, H), rand(0, W), rand(0, H)); }
      for (const x of [fx - W * 0.09, fx + W * 0.09, fx]) stitches(x, H * 0.22, x + rand(-6, 6), H * 0.9, 18, 'rgba(120,100,80,.5)');
      splat(g, fx + 60, H * 0.62, 9, 'rgba(70,6,8,.8)');
    } else if (kind === 'plague') {
      fill('#221d18');
      grime(g, W, H, 30, 0.45);
      ell(fx, H * 0.56, W * 0.095, H * 0.3, '#9e8f74');
      grime(g, W, H, 10, 0.2);
      g.strokeStyle = 'rgba(50,38,26,.9)'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(fx, H * 0.56, W * 0.095, H * 0.3, 0, 0, Math.PI * 2); g.stroke();
      for (let a = 0; a < Math.PI * 2; a += 0.2) { const x = fx + Math.cos(a) * W * 0.095, y = H * 0.56 + Math.sin(a) * H * 0.3; line(g, x - 4, y - 4, x + 4, y + 4); }
    } else if (kind === 'gp5') {
      // grey rubber, creased where it was folded in a box for forty years
      fill('#8b877d');
      for (let y = 0; y < H; y += rand(5, 11)) {
        g.strokeStyle = `rgba(${Math.random() < 0.5 ? '30,28,24' : '200,196,186'},${rand(0.08, 0.2)})`; g.lineWidth = rand(1, 3);
        g.beginPath(); for (let x = 0; x <= W; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + y) * 4); g.stroke();
      }
      grime(g, W, H, 34, 0.38);
      g.strokeStyle = 'rgba(30,28,24,.5)'; g.lineWidth = 4;
      g.beginPath(); g.ellipse(fx, H * 0.58, W * 0.105, H * 0.3, 0, 0, Math.PI * 2); g.stroke();
      splat(g, fx - 70, H * 0.7, 8, 'rgba(70,8,8,.7)');
    } else if (kind === 'sack') {
      // a feed sack pulled down over the head: coarse weave, two holes hacked out with a knife, the mouth sewn shut
      fill('#6f5a3e');
      for (let y = 0; y < H; y += 3) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '38,26,14' : '170,140,98'},${rand(0.05, 0.16)})`; g.fillRect(0, y, W, 1.5); }
      for (let x = 0; x < W; x += 3) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '38,26,14' : '170,140,98'},${rand(0.05, 0.14)})`; g.fillRect(x, 0, 1.5, H); }
      grime(g, W, H, 44, 0.5);
      g.save(); g.globalAlpha = 0.32; g.fillStyle = '#24160c'; g.font = "700 70px 'IBM Plex Mono', monospace"; g.fillText('No 7', W * 0.6, H * 0.5);
      g.font = "700 38px 'IBM Plex Mono', monospace"; g.fillText('FEED  50 KG', W * 0.57, H * 0.62); g.restore();
      for (const s of [-1, 1]) {
        const x = fx + s * W * 0.045, y = ey + 2, r0 = W * 0.024;
        for (let k = 0; k < 2; k++) drip(g, x + rand(-8, 8), y + 22, rand(60, 130), rand(3, 6), 'rgba(48,18,8,.55)');
        g.fillStyle = '#040302'; g.beginPath();
        for (let i = 0; i <= 22; i++) { const a = i / 22 * Math.PI * 2, r = r0 * (1 + rand(-0.22, 0.22)); i ? g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.82) : g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.82); }
        g.fill();
        g.strokeStyle = 'rgba(40,26,12,.85)'; g.lineWidth = 1.3;
        for (let k = 0; k < 30; k++) { const a = rand(0, 6.3); line(g, x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.8, x + Math.cos(a) * (r0 + rand(4, 13)), y + Math.sin(a) * (r0 * 0.8 + rand(3, 11))); }
      }
      const my = H * 0.68;
      g.strokeStyle = '#140a04'; g.lineWidth = 3; line(g, fx - W * 0.052, my, fx + W * 0.052, my + 2);
      for (let i = 0; i < 9; i++) { const x = fx - W * 0.045 + i * W * 0.0112; g.lineWidth = 3.4; line(g, x - 6, my - 10, x + 6, my + 10); line(g, x + 6, my - 10, x - 6, my + 10); }
      blot(g, fx, my + 12, 46, 'rgba(70,10,8,.45)');
      drip(g, fx + 10, my + 8, 130, 5, 'rgba(70,10,8,.72)'); drip(g, fx - 24, my + 8, 80, 4, 'rgba(70,10,8,.6)');
    } else if (kind === 'bandage') {
      // gauze wound round and round, yellowed, gone brown where it seeps; one eye left out
      fill('#958a72');
      // each turn of gauze goes round the head on a slant: up on one side, down on the other
      for (let i = 0; i < 46; i++) {
        const y0 = rand(-20, H + 10), amp = rand(10, 46) * (Math.random() < 0.5 ? -1 : 1), ph = rand(0, 6.3), wdt = rand(16, 30);
        g.lineCap = 'butt';
        g.strokeStyle = `rgba(${rand(150, 200) | 0},${rand(140, 185) | 0},${rand(110, 150) | 0},${rand(0.35, 0.7)})`; g.lineWidth = wdt;
        g.beginPath(); for (let x = -20; x <= W + 20; x += 16) g.lineTo(x, y0 + Math.sin(x / W * Math.PI * 2 + ph) * amp); g.stroke();
        g.strokeStyle = `rgba(40,32,22,${rand(0.18, 0.35)})`; g.lineWidth = 1.6;
        g.beginPath(); for (let x = -20; x <= W + 20; x += 16) g.lineTo(x, y0 + wdt / 2 + Math.sin(x / W * Math.PI * 2 + ph) * amp); g.stroke();
      }
      for (let k = 0; k < 6000; k++) { g.fillStyle = `rgba(70,60,40,${rand(0.04, 0.12)})`; g.fillRect(rand(0, W), rand(0, H), 1, 1); }
      grime(g, W, H, 30, 0.32);
      blot(g, fx - 120, H * 0.3, 80, 'rgba(120,80,30,.3)'); blot(g, fx + 160, H * 0.62, 70, 'rgba(120,80,30,.3)');
      const cx = fx + W * 0.045;
      blot(g, cx, ey, 60, 'rgba(110,34,14,.5)'); blot(g, cx, ey + 4, 30, 'rgba(96,10,10,.75)');
      drip(g, cx + 4, ey + 26, 120, 4, 'rgba(96,12,10,.7)');
      const ex = fx - W * 0.045;
      ell(ex, ey + 2, W * 0.032, H * 0.036, '#3a2016'); ell(ex, ey + 2, W * 0.023, H * 0.026, '#0e0605');
      ell(fx, H * 0.69, W * 0.032, H * 0.013, '#160604');
      blot(g, fx, H * 0.71, 34, 'rgba(90,14,12,.5)'); drip(g, fx - 6, H * 0.7, 100, 4, 'rgba(90,10,10,.8)');
    } else if (kind === 'porcelain') {
      // an old doll's face: painted cheeks and lips, empty eyes, a crack, and a piece missing
      fill('#c9bfb0');
      const gr = g.createLinearGradient(0, H * 0.2, 0, H); gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(70,60,50,.4)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      grime(g, W, H, 10, 0.12);
      for (const s of [-1, 1]) blot(g, fx + s * W * 0.06, H * 0.6, 44, 'rgba(186,84,86,.36)');
      g.strokeStyle = 'rgba(70,40,30,.85)'; g.lineWidth = 2.5;
      for (const s of [-1, 1]) curve(fx + s * W * 0.022, ey - 30, fx + s * W * 0.048, ey - 46, fx + s * W * 0.076, ey - 28);
      for (const s of [-1, 1]) {
        const x = fx + s * W * 0.046, y = ey + 4;
        ell(x, y, W * 0.026, H * 0.031, '#000');
        g.strokeStyle = 'rgba(40,20,20,.9)'; g.lineWidth = 2;
        for (let k = 0; k < 7; k++) { const a = Math.PI * (1.1 + k * 0.13); line(g, x + Math.cos(a) * W * 0.026, y + Math.sin(a) * H * 0.031, x + Math.cos(a) * (W * 0.026 + 10), y + Math.sin(a) * (H * 0.031 + 10)); }
        drip(g, x + rand(-3, 3), y + H * 0.03, rand(40, 90), 2.6, 'rgba(22,14,14,.72)');
      }
      const lx = fx, ly = H * 0.68;
      g.fillStyle = '#962a30'; g.beginPath(); g.moveTo(lx - 30, ly); g.quadraticCurveTo(lx - 14, ly - 13, lx, ly - 5); g.quadraticCurveTo(lx + 14, ly - 13, lx + 30, ly); g.quadraticCurveTo(lx, ly + 17, lx - 30, ly); g.fill();
      g.strokeStyle = '#3a0a0c'; g.lineWidth = 2; line(g, lx - 26, ly, lx + 26, ly);
      g.strokeStyle = 'rgba(30,24,20,.9)'; g.lineWidth = 2.2;
      let x = fx + W * 0.09, y = H * 0.22; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 14; i++) { x -= rand(4, 16); y += rand(9, 21); g.lineTo(x, y); } g.stroke();
      const sx = fx + W * 0.072, sy = H * 0.38;
      g.fillStyle = '#050403'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 28, sy + 9); g.lineTo(sx + 31, sy + 42); g.lineTo(sx + 8, sy + 60); g.lineTo(sx - 11, sy + 31); g.closePath(); g.fill();
      cracks(6, 'rgba(40,30,24,.5)', fx - 120, fx + 120, H * 0.2, H * 0.85);
      g.fillStyle = '#140e0a'; g.fillRect(W * 0.45, 0, W * 0.55, H); g.fillRect(0, 0, W * 0.05, H);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H * 0.16);
      for (let xx = W; xx >= 0; xx -= 16) g.lineTo(xx, H * (0.16 + (Math.abs(xx - fx) < W * 0.12 ? 0.02 + Math.abs(xx - fx) / W * 0.4 : 0.07)) + rand(-4, 6));
      g.closePath(); g.fill();
    } else {
      fill('#2a2622'); grime(g, W, H, 20, 0.3);
    }
    return c;
  }

  function fabricTex(tint, stained) {
    const [c, g] = cnv(512, 512);
    g.fillStyle = tint; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${rand(0.02, 0.06)})`; g.fillRect(rand(0, 512), rand(0, 512), rand(1, 3), rand(4, 14)); }
    // old sweat and damp running down the cloth
    for (let i = 0; i < 26; i++) {
      const x = rand(0, 512), w = rand(6, 30), y = rand(-100, 300), gr = g.createLinearGradient(0, y, 0, y + rand(140, 380));
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.3, `rgba(0,0,0,${rand(0.12, 0.3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x, y, w, 400);
    }
    grime(g, 512, 512, 22, 0.45);
    if (stained) {
      // blood that dried there long ago
      for (let i = 0; i < 5; i++) {
        const x = rand(40, 470), y = rand(60, 420);
        blot(g, x, y, rand(14, 40), `rgba(${rand(40, 62) | 0},${rand(6, 12) | 0},6,${rand(0.4, 0.7)})`);
        for (let k = 0; k < 3; k++) drip(g, x + rand(-14, 14), y, rand(40, 140), rand(2, 5), `rgba(48,8,6,${rand(0.35, 0.6)})`);
      }
    }
    return tex(c, { repeat: 2 });
  }

  function woodTex() {
    const [c, g] = cnv(2048, 2048);
    g.fillStyle = '#2a1a10'; g.fillRect(0, 0, 2048, 2048);
    for (let p = 0; p < 9; p++) {
      const x0 = p * 2048 / 9;
      g.fillStyle = `rgba(${rand(0, 30) | 0},${rand(0, 16) | 0},0,${rand(0.15, 0.4)})`; g.fillRect(x0, 0, 2048 / 9, 2048);
      for (let k = 0; k < 40; k++) {
        g.strokeStyle = `rgba(${rand(60, 110) | 0},${rand(35, 60) | 0},${rand(15, 30) | 0},${rand(0.08, 0.22)})`;
        g.lineWidth = rand(1, 4);
        const x = x0 + rand(0, 2048 / 9), amp = rand(2, 12), f = rand(0.002, 0.008);
        g.beginPath();
        for (let y = 0; y <= 2048; y += 16) g.lineTo(x + Math.sin(y * f + k) * amp, y);
        g.stroke();
      }
      g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(x0, 0, 3, 2048);
    }
    grime(g, 2048, 2048, 60, 0.45);
    for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(200,170,130,${rand(0.04, 0.12)})`; g.lineWidth = rand(0.5, 1.5); const x = rand(0, 2048), y = rand(0, 2048), a = rand(0, 6.3), l = rand(30, 200); line(g, x, y, x + Math.cos(a) * l, y + Math.sin(a) * l); }
    for (let i = 0; i < 5; i++) { g.strokeStyle = `rgba(0,0,0,${rand(0.25, 0.4)})`; g.lineWidth = rand(6, 12); g.beginPath(); g.arc(rand(400, 1600), rand(400, 1600), rand(40, 60), 0, 7); g.stroke(); }
    for (let i = 0; i < 10; i++) splat(g, rand(300, 1750), rand(300, 1750), rand(10, 26), `rgba(${rand(40, 70) | 0},4,6,${rand(0.4, 0.75)})`);
    return tex(c);
  }

  function concreteTex(base, n) {
    const [c, g] = cnv(1024, 1024);
    g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
    grime(g, 1024, 1024, n, 0.55);
    for (let i = 0; i < 14; i++) drip(g, rand(0, 1024), rand(0, 300), rand(200, 700), rand(4, 14), `rgba(0,0,0,${rand(0.15, 0.35)})`);
    return tex(c, { repeat: 3 });
  }

  function paperCanvas(file, stamp, calm) {
    const [c, g] = cnv(640, 380);
    const gr = g.createLinearGradient(0, 0, 640, 380); gr.addColorStop(0, '#b4a991'); gr.addColorStop(1, '#8a7e68');
    g.fillStyle = gr; g.fillRect(0, 0, 640, 380);
    grime(g, 640, 380, 10, 0.2);
    g.fillStyle = '#9c907a'; g.beginPath(); g.moveTo(560, 0); g.lineTo(640, 80); g.lineTo(560, 80); g.closePath(); g.fill();
    g.strokeStyle = '#3a332a'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(50, 90); g.lineTo(100, 90); g.lineTo(126, 116); g.lineTo(126, 200); g.lineTo(50, 200); g.closePath(); g.stroke();
    g.fillStyle = '#1d1814'; g.font = "600 46px 'IBM Plex Mono', monospace";
    if (file && file.sealed) {
      // folded shut, a blood-red seal on it: nobody knows what is inside
      g.fillText('? ? ? ? ?', 160, 150);
      g.fillStyle = '#4b4236'; g.font = "400 30px 'IBM Plex Mono', monospace";
      g.fillText('sealed by the gun', 160, 206);
      g.strokeStyle = 'rgba(40,30,22,.5)'; g.lineWidth = 3; line(g, 0, 250, 640, 250);
      if (!stamp) {
        g.fillStyle = '#5e0a0e'; blot(g, 470, 300, 46, '#5e0a0e');
        g.fillStyle = '#7d1016'; g.beginPath(); g.arc(470, 300, 34, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#3b0508'; g.lineWidth = 4; g.beginPath(); g.arc(470, 300, 22, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#3b0508'; g.font = "700 30px 'IBM Plex Mono', monospace"; g.textAlign = 'center'; g.fillText('X', 470, 311); g.textAlign = 'left';
      }
    } else {
      const name = file ? file.name : '';
      g.fillText(name.length > 17 ? name.slice(0, 16) + '…' : name, 160, 150);
      g.fillStyle = '#4b4236'; g.font = "400 32px 'IBM Plex Mono', monospace";
      g.fillText(file ? fmtSize(file.size) : '', 160, 206);
    }
    if (stamp) {
      g.save(); g.translate(330, 290); g.rotate(-0.15);
      g.strokeStyle = calm ? '#6d665d' : '#c8121e'; g.lineWidth = 9; g.strokeRect(-190, -48, 380, 96);
      g.fillStyle = calm ? '#6d665d' : '#c8121e'; g.font = "700 62px 'IBM Plex Mono', monospace"; g.textAlign = 'center';
      g.fillText(stamp.toUpperCase(), 0, 22);
      g.restore();
    }
    return c;
  }
  function fmtSize(n) {
    if (n == null || !(n >= 0)) return '';
    const u = ['bytes', 'KB', 'MB', 'GB', 'TB'];
    let v = n, i = 0;
    while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
    return (i ? v.toFixed(v < 10 ? 1 : 0) : v) + ' ' + u[i];
  }

  function noiseField(w, h) {
    const grid = (gw, gh) => { const g = new Float32Array((gw + 1) * (gh + 1)); for (let i = 0; i < g.length; i++) g[i] = Math.random(); return { g, gw, gh }; };
    const A = grid(9, 5), B = grid(24, 13);
    const sample = ({ g, gw, gh }, u, v) => {
      const x = u * gw, y = v * gh, x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), i = y0 * (gw + 1) + x0;
      const a = g[i], b = g[i + 1], c = g[i + gw + 1], d = g[i + gw + 2];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
    const ig = { x: Math.random() < 0.5 ? 0.08 : 0.92, y: 0.1 };
    const out = new Float32Array(w * h);
    let lo = 9, hi = -9;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = Math.min(0.999, x / w), v = Math.min(0.999, y / h);
      const n = sample(A, u, v) * 0.32 + sample(B, u, v) * 0.14 + Math.hypot((u - ig.x) * 1.3, v - ig.y) * 0.95;
      out[y * w + x] = n; if (n < lo) lo = n; if (n > hi) hi = n;
    }
    const data = new Uint8Array(w * h * 4);
    for (let i = 0; i < out.length; i++) { out[i] = (out[i] - lo) / (hi - lo); data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = out[i] * 255; data[i * 4 + 3] = 255; }
    const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
    t.needsUpdate = true;
    t.flipY = false;
    return { tex: t, field: out, w, h };
  }

  /* ======================= particles ======================= */
  class Particles {
    constructor(max, additive, texture) {
      this.max = max; this.list = [];
      this.geo = new THREE.BufferGeometry();
      this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.alp = new Float32Array(max); this.siz = new Float32Array(max);
      this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
      this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
      this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alp, 1));
      this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.siz, 1));
      this.mat = new THREE.ShaderMaterial({
        uniforms: { uTex: { value: texture }, uScale: { value: 500 } },
        vertexShader: `attribute vec3 aColor; attribute float aAlpha; attribute float aSize; varying vec3 vC; varying float vA; uniform float uScale;
          void main(){ vC = aColor; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform sampler2D uTex; varying vec3 vC; varying float vA;
          void main(){ float a = texture2D(uTex, gl_PointCoord).a * vA; if (a < 0.004) discard; gl_FragColor = vec4(vC, a); }`,
        transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
      });
      this.points = new THREE.Points(this.geo, this.mat);
      this.points.frustumCulled = false;
      this.points.renderOrder = additive ? 3 : 2;
      scene.add(this.points);
    }
    add(p) { if (this.list.length < this.max) this.list.push(p); }
    step(dt, fn) {
      const L = this.list;
      for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.t += dt; if (fn(p, dt) === false || p.t > p.life) L.splice(i, 1); }
      for (let i = 0; i < L.length; i++) {
        const p = L[i], k = p.t / p.life;
        this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
        const c = p.color(k); this.col[i * 3] = c[0]; this.col[i * 3 + 1] = c[1]; this.col[i * 3 + 2] = c[2];
        this.alp[i] = p.alpha(k); this.siz[i] = p.size(k);
      }
      this.geo.setDrawRange(0, L.length);
      for (const n of ['position', 'aColor', 'aAlpha', 'aSize']) this.geo.attributes[n].needsUpdate = true;
    }
  }

  /* ======================= the room ======================= */
  // the table, the lamp, and the room around them: the room is swapped when the host chooses another
  let rooms = null, room = null, lampGroup = null, fixtureG = null, tableTop = null, wideLight = null, lampBase = 9;
  function buildRoom() {
    scene.fog = new THREE.FogExp2(0x050403, 0.13);
    scene.background = new THREE.Color(0x030202);
    tableTop = new THREE.Mesh(new THREE.CylinderGeometry(TABLE_R, TABLE_R, 0.05, 96), new THREE.MeshStandardMaterial({ color: 0x222222 }));
    tableTop.position.y = TABLE_Y - 0.025; tableTop.receiveShadow = true; tableTop.castShadow = true; scene.add(tableTop);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(TABLE_R, 0.026, 12, 120), new THREE.MeshStandardMaterial({ color: 0x1a100a, roughness: 0.5 }));
    rim.rotation.x = Math.PI / 2; rim.position.y = TABLE_Y - 0.026; scene.add(rim);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.32, TABLE_Y - 0.05, 24), new THREE.MeshStandardMaterial({ color: 0x120c08, roughness: 0.7 }));
    leg.position.y = (TABLE_Y - 0.05) / 2; leg.castShadow = true; scene.add(leg);
    // the lamp hangs on a cord from the dark
    lampPivot = new THREE.Group(); lampPivot.position.set(0, 4.1, 0); scene.add(lampPivot);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.9, 6), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
    cord.position.y = -0.95; lampPivot.add(cord);
    lampGroup = new THREE.Group(); lampGroup.position.y = -1.95; lampPivot.add(lampGroup);
    lampLight = new THREE.SpotLight(0xffd6a0, 9, 0, 1.12, 0.75, 1.4);
    lampLight.position.set(0, -0.07, 0);
    lampLight.castShadow = true;
    lampLight.shadow.mapSize.set(LOW ? 1024 : 2048, LOW ? 1024 : 2048);
    lampLight.shadow.bias = -0.0004;
    lampLight.shadow.normalBias = 0.02;
    lampLight.shadow.camera.near = 0.1; lampLight.shadow.camera.far = 6;
    lampGroup.add(lampLight);
    // the beam itself, faint in the dark
    beam = new THREE.Mesh(new THREE.ConeGeometry(1.08, 1.4, 48, 1, true), new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0.06 }, uCol: { value: new THREE.Vector3(1, 0.82, 0.6) } },
      vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform float uOp; uniform vec3 uCol; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float h = clamp(0.5 + vY / 1.4, 0.0, 1.0); float f = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(uCol * uOp * h * h * f, 1.0); }',
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    }));
    beam.position.y = -0.07 - 0.7; lampGroup.add(beam);
    const tgt = new THREE.Object3D(); tgt.position.set(0, -2, 0); lampGroup.add(tgt); lampLight.target = tgt;
    fillLight = new THREE.HemisphereLight(0x3a3a48, 0x1a0e08, 0.55);
    scene.add(fillLight);
    wideLight = new THREE.SpotLight(0xffcf9a, 4, 0, 1.45, 1, 1.3);
    wideLight.position.set(0, -0.07, 0); lampGroup.add(wideLight);
    const wt = new THREE.Object3D(); wt.position.set(0, -2, 0); lampGroup.add(wt); wideLight.target = wt;
    rooms = makeRooms({ THREE, cnv, tex, blot, splat, drip, grime, line, rand, v3, TABLE_Y, RoundedBoxGeometry, clothNormal });
    setRoom('cellar');
  }
  function setRoom(kind) {
    if (room && room.kind === kind) return;
    if (!rooms.kinds.includes(kind)) kind = 'cellar';
    if (room && room.kind === kind) return;
    if (room) { scene.remove(room.g); disposeTree(room.g); }
    if (fixtureG) { lampGroup.remove(fixtureG); disposeTree(fixtureG); }
    room = rooms.build(kind);
    scene.add(room.g);
    fixtureG = room.fixture; lampGroup.add(fixtureG); bulbMat = room.bulbMat;
    scene.fog.color.set(room.fog[0]); scene.fog.density = room.fog[1]; scene.background.set(room.bg);
    lampLight.color.set(room.lamp.color); wideLight.color.set(room.lamp.color); lampBase = room.lamp.intensity;
    beam.material.uniforms.uCol.value.set(...room.lamp.beam);
    fillLight.color.set(room.fill[0]); fillLight.groundColor.set(room.fill[1]); fillLight.intensity = room.fill[2];
    tableTop.material = rooms.tableMat(room.table, woodTex);
    if (window.SFX && SFX.room) SFX.room(room.kind);
  }

  /* ======================= the gun ======================= */
  // blued steel worn back to silver where hands have held it, with pits of rust
  function gunMetalCanvas() {
    const [c, g] = cnv(512, 256);
    g.fillStyle = '#2a2c31'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${Math.random() < 0.5 ? '200,205,215' : '0,0,0'},${rand(0.03, 0.1)})`; g.lineWidth = rand(0.5, 1.2); const y = rand(0, 256), x = rand(0, 512); line(g, x, y, x + rand(20, 160), y + rand(-2, 2)); }
    for (let i = 0; i < 60; i++) blot(g, rand(0, 512), rand(0, 256), rand(6, 30), `rgba(165,170,178,${rand(0.06, 0.18)})`);
    for (let i = 0; i < 18; i++) blot(g, rand(0, 512), rand(0, 256), rand(3, 12), `rgba(90,44,20,${rand(0.15, 0.35)})`);
    return c;
  }
  // walnut, checkered where the hand goes, the varnish worn through
  function gripCanvas() {
    const [c, g] = cnv(256, 256);
    g.fillStyle = '#3a2213'; g.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${rand(70, 110) | 0},${rand(40, 60) | 0},${rand(20, 30) | 0},${rand(0.2, 0.45)})`; g.lineWidth = rand(1, 3); g.beginPath(); const x = rand(0, 256); for (let y = 0; y <= 256; y += 8) g.lineTo(x + Math.sin(y * 0.03 + k) * 6, y); g.stroke(); }
    g.save(); g.beginPath(); g.ellipse(128, 128, 84, 104, 0, 0, Math.PI * 2); g.clip();
    g.strokeStyle = 'rgba(12,6,2,.55)'; g.lineWidth = 1.4;
    for (let d = -300; d < 300; d += 7) { line(g, d, 0, d + 256, 256); line(g, d + 256, 0, d, 256); }
    g.restore();
    grime(g, 256, 256, 10, 0.3);
    return c;
  }
  function buildGun() {
    const g = new THREE.Group();
    const metalCanvas = gunMetalCanvas(), gripC = gripCanvas();
    const metalTex = tex(metalCanvas), gripT = tex(gripC);
    const metal = new THREE.MeshPhysicalMaterial({ map: metalTex, color: 0xb8bcc4, metalness: 0.9, roughness: 0.32, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.8 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x050506, metalness: 0.6, roughness: 0.6 });
    const wood = new THREE.MeshStandardMaterial({ map: gripT, roughness: 0.6, envMapIntensity: 0.4, bumpMap: gripT, bumpScale: 0.6 });
    const brass = new THREE.MeshStandardMaterial({ color: 0x9a7a3a, metalness: 1, roughness: 0.35 });
    const mesh = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
    const shape = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
    const ext = (s, depth, bevel = 0.002) => { const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 10 }); geo.translate(0, 0, -depth / 2); return geo; };
    // the frame: a top strap over the cylinder, the recoil shield behind it, the lug in front
    const frame = shape([[-0.036, 0.048], [0.057, 0.052], [0.061, 0.016], [0.054, 0.006], [0.022, 0.0], [0.006, -0.012], [-0.006, -0.01], [-0.032, 0.012]]);
    const win = new THREE.Path(); win.moveTo(0.012, 0.042); win.lineTo(0.052, 0.044); win.lineTo(0.052, 0.012); win.lineTo(0.012, 0.01); win.lineTo(0.012, 0.042); frame.holes.push(win);
    mesh(ext(frame, 0.02), metal, 0, 0, 0);
    mesh(new THREE.BoxGeometry(0.006, 0.036, 0.024), metal, 0.009, 0.028, 0); // recoil shield
    const grip = new THREE.Shape();
    grip.moveTo(-0.032, 0.012); grip.lineTo(0.0, 0.0); grip.bezierCurveTo(0.006, -0.04, 0.0, -0.08, -0.014, -0.102);
    grip.lineTo(-0.048, -0.098); grip.bezierCurveTo(-0.054, -0.06, -0.046, -0.02, -0.032, 0.012);
    const gripGeo = ext(grip, 0.027, 0.003);
    { const p = gripGeo.attributes.position, uv = gripGeo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.06) / 0.07, (p.getY(i) + 0.105) / 0.12); }
    mesh(gripGeo, wood, 0, 0, 0);
    mesh(new THREE.BoxGeometry(0.036, 0.006, 0.03), metal, -0.031, -0.1, 0).rotation.z = 0.12; // butt cap
    const ring = mesh(new THREE.TorusGeometry(0.008, 0.0018, 6, 16), metal, -0.04, -0.11, 0); ring.rotation.y = Math.PI / 2;
    for (const z of [-0.0148, 0.0148]) { const sc = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.002, 12), metal, -0.024, -0.05, z); sc.rotation.x = Math.PI / 2; }
    // the barrel: eight flats, a rib on top, the front sight, the ejector rod beneath
    const barrel = mesh(new THREE.CylinderGeometry(0.0088, 0.0098, 0.135, 8), metal, 0.124, 0.034, 0); barrel.rotation.z = Math.PI / 2; barrel.rotation.x = Math.PI / 8;
    mesh(new THREE.BoxGeometry(0.128, 0.004, 0.0055), metal, 0.126, 0.0445, 0);
    mesh(new THREE.BoxGeometry(0.006, 0.008, 0.0025), metal, 0.184, 0.048, 0);
    mesh(new THREE.BoxGeometry(0.004, 0.004, 0.008), dark, -0.03, 0.051, 0); // rear notch
    const rod = mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.085, 10), metal, 0.104, 0.0195, 0); rod.rotation.z = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.0048, 10, 8), metal, 0.147, 0.0195, 0);
    // the cylinder: seven chambers, seven flutes; it turns a chamber at every pull
    const drum = new THREE.Group(); drum.position.set(0.032, 0.03, 0); g.add(drum);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0215, 0.0215, 0.04, 56), metal); body.rotation.z = Math.PI / 2; body.castShadow = true; drum.add(body);
    for (const x of [-0.0205, 0.0205]) { const bev = new THREE.Mesh(new THREE.TorusGeometry(0.0205, 0.0012, 6, 42), metal); bev.position.x = x; bev.rotation.y = Math.PI / 2; drum.add(bev); }
    const chamberMat = new THREE.MeshBasicMaterial({ color: 0x020202 });
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2, a2 = a + Math.PI / 7;
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.0046, 16), chamberMat);
      hole.position.set(0.0203, Math.cos(a) * 0.0128, Math.sin(a) * 0.0128); hole.rotation.y = Math.PI / 2; drum.add(hole);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0048, 0.0007, 4, 16), brass); rim.position.copy(hole.position).setX(-0.0203); rim.rotation.y = Math.PI / 2; drum.add(rim);
      const flute = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.0036, 0.0055), dark);
      flute.position.set(0.002, Math.cos(a2) * 0.0198, Math.sin(a2) * 0.0198); flute.rotation.x = -a2; drum.add(flute);
    }
    const pin = new THREE.Mesh(new THREE.CircleGeometry(0.0022, 10), chamberMat); pin.position.x = 0.0205; pin.rotation.y = Math.PI / 2; drum.add(pin);
    // guard and trigger
    const guard = mesh(new THREE.TorusGeometry(0.016, 0.0028, 8, 22, Math.PI), metal, 0.014, -0.004, 0); guard.rotation.z = Math.PI;
    const trig = mesh(new THREE.TorusGeometry(0.012, 0.0022, 6, 12, Math.PI * 0.45), metal, 0.016, 0.002, 0); trig.rotation.z = Math.PI * 1.15;
    const hammer = new THREE.Group(); hammer.position.set(-0.03, 0.046, 0); g.add(hammer);
    const hm = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.026, 0.007), metal); hm.position.set(-0.004, 0.01, 0); hm.rotation.z = 0.5; hm.castShadow = true; hammer.add(hm);
    const spur = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.004, 0.009), metal); spur.position.set(-0.012, 0.021, 0); spur.rotation.z = 0.25; hammer.add(spur);
    const muzzle = new THREE.Object3D(); muzzle.position.set(0.192, 0.034, 0); g.add(muzzle);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.0052, 16), chamberMat);
    hole.position.set(0.1918, 0.034, 0); hole.rotation.y = Math.PI / 2; g.add(hole);
    const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex(), color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    flash.scale.set(0.3, 0.3, 1); muzzle.add(flash);
    const flashLight = new THREE.PointLight(0xffb060, 0, 5, 2); muzzle.add(flashLight);
    // a gloved hand that comes with the gun when someone holds it
    const fist = makeHand(true);
    fist.remove(fist.getObjectByName('cuff')); // the sleeve covers the wrist; seen end-on the cuff is only a dark disc
    { const Yh = v3(0, 0, 1), Zh = v3(0.9, -0.42, 0).normalize(), Xh = new THREE.Vector3().crossVectors(Yh, Zh);
      fist.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xh, Yh, Zh)); fist.position.set(-0.03, -0.035, 0.024); }
    g.add(fist);
    g.position.set(0, TABLE_Y + 0.016, 0);
    g.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0.4, 0));
    scene.add(g);
    const laserMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.1, 0.1), transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending });
    const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 1, 6), laserMat);
    laser.visible = false; scene.add(laser);
    const dot = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, 'rgba(255,60,60,1)'], [0.3, 'rgba(255,30,30,.6)'], [1, 'rgba(255,0,0,0)']]), color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    dot.scale.set(0.05, 0.05, 1); dot.visible = false; scene.add(dot);
    return {
      g, hammer, muzzle, flash, flashLight, fist, laser, dot, drum, metalCanvas, metalTex, gripC, gripT,
      pos: v3(0, TABLE_Y + 0.016, 0), quat: new THREE.Quaternion(), holder: null, slideFrom: null,
      target: v3(0, TABLE_Y + 0.016, 0), yaw: 0.4, tyaw: 0.4, flashT: 0, hammerVal: 0, dropped: false,
      drumAng: 0, drumTarget: 0, drumSpeed: 14, kick: 0, bloody: false
    };
  }
  // the cylinder turns: one chamber after a pull, many when it is spun
  function turnDrum(chambers, sec) {
    gun.drumTarget += chambers * Math.PI * 2 / 7;
    gun.drumSpeed = sec ? 3.2 / sec : 14;
  }
  // blood on the gun: the barrel was in a mouth, or close enough to a face
  function bloodyGun(heavy) {
    const g = gun.metalCanvas.getContext('2d'), gg = gun.gripC.getContext('2d');
    for (let i = 0; i < (heavy ? 16 : 7); i++) splat(g, rand(0, 512), rand(0, 256), rand(4, heavy ? 16 : 9), `rgba(${rand(70, 110) | 0},4,8,${rand(0.6, 0.95)})`);
    for (let i = 0; i < (heavy ? 6 : 2); i++) drip(g, rand(0, 512), rand(0, 120), rand(40, 120), rand(2, 5), 'rgba(80,4,8,.9)');
    for (let i = 0; i < (heavy ? 6 : 2); i++) splat(gg, rand(0, 256), rand(0, 256), rand(4, 10), `rgba(${rand(60, 90) | 0},4,6,.85)`);
    gun.metalTex.needsUpdate = true; gun.gripT.needsUpdate = true; gun.bloody = true;
  }
  function cleanGun() {
    if (!gun.bloody) return;
    const c = gunMetalCanvas(), cg = gripCanvas();
    gun.metalCanvas.getContext('2d').drawImage(c, 0, 0); gun.gripC.getContext('2d').drawImage(cg, 0, 0);
    gun.metalTex.needsUpdate = true; gun.gripT.needsUpdate = true; gun.bloody = false;
  }
  function flashTex() {
    const [c, g] = cnv(256, 256);
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.2, 'rgba(255,210,120,.9)'); gr.addColorStop(1, 'rgba(255,100,20,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(255,240,200,.9)';
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(a - 0.08) * 128, 128 + Math.sin(a - 0.08) * 128); g.lineTo(128 + Math.cos(a + 0.08) * 128, 128 + Math.sin(a + 0.08) * 128); g.fill(); }
    return tex(c);
  }

  /* ======================= people ======================= */
  // a height map painted on a canvas, turned into a normal map
  function normalFromHeight(W, H, paint, strength = 2) {
    const [c, g] = cnv(W, H);
    g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
    paint(g, W, H);
    const src = g.getImageData(0, 0, W, H).data, out = g.createImageData(W, H), d = out.data;
    const hAt = (x, y) => src[(((y + H) % H) * W + ((x + W) % W)) * 4] / 255;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const dx = (hAt(x + 1, y) - hAt(x - 1, y)) * strength, dy = (hAt(x, y + 1) - hAt(x, y - 1)) * strength;
      const l = Math.hypot(dx, dy, 1), i = (y * W + x) * 4;
      d[i] = (-dx / l * 0.5 + 0.5) * 255; d[i + 1] = (-dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
    }
    g.putImageData(out, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  const clothNormal = normalFromHeight(512, 512, (g, W, H) => {
    for (let y = 0; y < H; y += 2) { g.fillStyle = `rgba(255,255,255,${rand(0.05, 0.14)})`; g.fillRect(0, y, W, 1); }
    for (let x = 0; x < W; x += 2) { g.fillStyle = `rgba(0,0,0,${rand(0.05, 0.12)})`; g.fillRect(x, 0, 1, H); }
    for (let i = 0; i < 34; i++) {
      const gr = g.createLinearGradient(-20, 0, 20, 0);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, Math.random() < 0.5 ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.translate(rand(0, W), rand(0, H)); g.rotate(rand(-0.35, 0.35)); g.fillStyle = gr; g.fillRect(-20, -H * 0.35, 40, H * 0.7); g.restore();
    }
  }, 3);
  clothNormal.repeat.set(3, 2);
  const leatherNormal = normalFromHeight(256, 256, (g, W, H) => {
    for (let i = 0; i < 110; i++) {
      g.strokeStyle = Math.random() < 0.5 ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,.45)'; g.lineWidth = rand(1, 3);
      const x = rand(0, W), y = rand(0, H), a = rand(-0.4, 0.4);
      line(g, x, y, x + Math.cos(a) * rand(10, 40), y + Math.sin(a) * rand(4, 12));
    }
  }, 2.5);
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0x110f0e, roughness: 0.36, metalness: 0.04, normalMap: leatherNormal, normalScale: new THREE.Vector2(0.7, 0.7) });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xb3a596, roughness: 0.6, normalMap: leatherNormal, normalScale: new THREE.Vector2(0.3, 0.3) });

  // a hand. +z is where the fingers point, +y is the back of the hand. Every finger has three joints that move.
  const nailMat = new THREE.MeshStandardMaterial({ color: 0xc9a59a, roughness: 0.25, envMapIntensity: 0.8 });
  function makeHand(grip, mat = gloveMat, bony = false, human = false) {
    if (human) return makeHumanHand(grip, mat);
    const h = new THREE.Group();
    const palm = new THREE.Mesh(new RoundedBoxGeometry(bony ? 0.066 : 0.078, bony ? 0.02 : 0.026, bony ? 0.078 : 0.082, 3, bony ? 0.009 : 0.011), mat);
    palm.castShadow = true; h.add(palm);
    const cuff = new THREE.Mesh(bony ? new THREE.CylinderGeometry(0.016, 0.02, 0.08, 14) : new THREE.CylinderGeometry(0.031, 0.035, 0.055, 18), mat);
    cuff.rotation.x = Math.PI / 2; cuff.position.z = bony ? -0.07 : -0.058; cuff.castShadow = true; cuff.name = 'cuff'; h.add(cuff);
    const xs = bony ? [-0.023, -0.0075, 0.0075, 0.023] : [-0.027, -0.009, 0.009, 0.027];
    const lens = bony ? [0.047, 0.058, 0.06, 0.052] : [0.037, 0.045, 0.047, 0.043];
    const bends = grip ? [1.25, 1.35, 0.95] : [0.2, 0.3, 0.2];
    const fingers = [];
    xs.forEach((x, i) => {
      let parent = new THREE.Group(); parent.position.set(x, -0.002, bony ? 0.036 : 0.039); h.add(parent);
      let r = bony ? 0.0066 : 0.0092;
      const segs = [];
      [0.45, 0.32, 0.23].forEach((f, j) => {
        const seg = new THREE.Group(); seg.rotation.x = bends[j]; parent.add(seg); segs.push(seg);
        const len = lens[i] * f;
        const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len - r), 3, 8), mat);
        m.rotation.x = Math.PI / 2; m.position.z = len / 2; m.castShadow = true; seg.add(m);
        if (bony) seg.add(new THREE.Mesh(new THREE.SphereGeometry(r * 1.32, 8, 6), mat)); // knuckles
        const next = new THREE.Group(); next.position.z = len; seg.add(next);
        parent = next; r *= 0.88;
      });
      fingers.push(segs);
    });
    let tp = new THREE.Group(); tp.position.set(bony ? 0.036 : 0.04, -0.006, -0.008); tp.rotation.set(grip ? 0.5 : 0.25, grip ? 0.9 : 0.75, 0); h.add(tp);
    for (const [len, b] of [[bony ? 0.034 : 0.03, 0], [bony ? 0.03 : 0.026, grip ? 0.6 : 0.25]]) {
      const seg = new THREE.Group(); seg.rotation.x = b; tp.add(seg);
      const rr = bony ? 0.0078 : 0.0105;
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(rr, len - rr, 3, 8), mat);
      m.rotation.x = Math.PI / 2; m.position.z = len / 2; seg.add(m);
      const n = new THREE.Group(); n.position.z = len; seg.add(n); tp = n;
    }
    h.userData.fingers = fingers;
    return h;
  }
  // a real hand: a palm a little wider at the knuckles, four fingers of different lengths that fan out and taper,
  // a knuckle at every joint, nails bitten short, a thumb that sits low on the side
  function makeHumanHand(grip, mat) {
    const h = new THREE.Group();
    const palmGeo = new RoundedBoxGeometry(0.07, 0.024, 0.078, 4, 0.011);
    const pp = palmGeo.attributes.position;
    for (let i = 0; i < pp.count; i++) { const z = pp.getZ(i), k = 1 + z * 1.6; pp.setX(i, pp.getX(i) * k); pp.setY(i, pp.getY(i) * (1 - Math.abs(pp.getX(i)) * 3)); }
    palmGeo.computeVertexNormals();
    const palm = new THREE.Mesh(palmGeo, mat); palm.castShadow = true; h.add(palm);
    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.021, 0.045, 16), mat);
    wrist.rotation.x = Math.PI / 2; wrist.scale.set(1.2, 1, 0.75); wrist.position.z = -0.052; wrist.castShadow = true; wrist.name = 'cuff'; h.add(wrist);
    const xs = [-0.025, -0.0085, 0.0085, 0.025];
    const lens = [0.054, 0.07, 0.076, 0.068];
    const radii = [0.0066, 0.0074, 0.0078, 0.0076];
    const fingers = [];
    xs.forEach((x, i) => {
      let parent = new THREE.Group(); parent.position.set(x, -0.001, 0.038 - Math.abs(x) * 0.25); parent.rotation.y = -x * 2.4; h.add(parent);
      let r = radii[i];
      const segs = [];
      const curl = grip ? [1.25, 1.35, 0.95] : [0.18 + rand(0, 0.15), 0.28 + rand(0, 0.2), 0.2 + rand(0, 0.15)];
      [0.46, 0.31, 0.23].forEach((f, j) => {
        const seg = new THREE.Group(); seg.rotation.x = curl[j]; parent.add(seg); segs.push(seg);
        const len = lens[i] * f;
        const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len - r), 4, 10), mat);
        m.rotation.x = Math.PI / 2; m.position.z = len / 2; m.scale.set(1.08, 0.9, 1); m.castShadow = true; seg.add(m);
        const kn = new THREE.Mesh(new THREE.SphereGeometry(r * 1.12, 10, 8), mat); kn.scale.set(1.05, 0.95, 1); seg.add(kn);
        if (j === 2) { const nail = new THREE.Mesh(new RoundedBoxGeometry(r * 1.5, r * 0.35, len * 0.55, 2, r * 0.15), nailMat); nail.position.set(0, r * 0.82, len * 0.6); seg.add(nail); }
        const next = new THREE.Group(); next.position.z = len; seg.add(next);
        parent = next; r *= 0.9;
      });
      fingers.push(segs);
    });
    let tp = new THREE.Group(); tp.position.set(0.034, -0.008, -0.018); tp.rotation.set(grip ? 0.5 : 0.25, grip ? 0.9 : 0.7, -0.3); h.add(tp);
    [[0.034, 0, 0.0098], [0.03, grip ? 0.6 : 0.3, 0.0088]].forEach(([len, b, rr], j) => {
      const seg = new THREE.Group(); seg.rotation.x = b; tp.add(seg);
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(rr, len - rr, 4, 10), mat);
      m.rotation.x = Math.PI / 2; m.position.z = len / 2; m.castShadow = true; seg.add(m);
      if (j === 1) { const nail = new THREE.Mesh(new RoundedBoxGeometry(rr * 1.5, rr * 0.35, len * 0.5, 2, rr * 0.15), nailMat); nail.position.set(0, rr * 0.85, len * 0.62); seg.add(nail); }
      const n = new THREE.Group(); n.position.z = len; seg.add(n); tp = n;
    });
    h.userData.fingers = fingers;
    return h;
  }
  // fingers curl into a fist, or drum on the table, one after another, when it gets bad
  function poseFingers(hand, curl, drum, t, seed) {
    const F = hand.userData.fingers;
    if (!F) return;
    F.forEach((segs, i) => {
      const lift = drum > 0 ? Math.pow(Math.max(0, Math.sin(t * 9 + seed - (3 - i) * 0.85)), 6) * drum : 0;
      segs[0].rotation.x = 0.2 + curl * 1.05 - lift * 0.75;
      segs[1].rotation.x = 0.3 + curl * 1.1 - lift * 0.2;
      segs[2].rotation.x = 0.2 + curl * 0.75;
    });
  }

  // A thin body in a heavy coat: wider than deep, shoulders rolled forward, the upper back bowed, the chest sunk.
  // Rows: height, half width, half depth, centre (z), how far the back bulges.
  const TORSO = [
    [-0.03, 0.17, 0.12, 0.0, 1.0], [0.08, 0.162, 0.112, 0.0, 1.0], [0.18, 0.15, 0.1, 0.006, 1.02], [0.28, 0.156, 0.104, 0.014, 1.08],
    [0.36, 0.17, 0.106, 0.022, 1.18], [0.42, 0.188, 0.098, 0.03, 1.22], [0.455, 0.178, 0.084, 0.036, 1.15], [0.482, 0.122, 0.07, 0.042, 1.05],
    [0.505, 0.07, 0.058, 0.046, 1.0], [0.53, 0.062, 0.054, 0.047, 1.0]
  ];
  function torsoRow(y) {
    const T = TORSO, n = T.length;
    if (y <= T[0][0]) return T[0];
    if (y >= T[n - 1][0]) return T[n - 1];
    let i = 0;
    while (T[i + 1][0] < y) i++;
    const t = (y - T[i][0]) / (T[i + 1][0] - T[i][0]);
    const p0 = T[Math.max(0, i - 1)], p1 = T[i], p2 = T[i + 1], p3 = T[Math.min(n - 1, i + 2)];
    const cr = k => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
    return [y, cr(1), cr(2), cr(3), cr(4)];
  }
  function torsoAt(th, y, out = 0) {
    const [, a, b, zc, bulge] = torsoRow(y);
    const s = Math.sin(th), c = Math.cos(th), e = 0.78;
    const x = Math.sign(s) * Math.pow(Math.abs(s), e) * (a + out);
    let z = Math.sign(c) * Math.pow(Math.abs(c), e) * (b + out);
    if (c < 0) z *= bulge; else z *= 1 - 0.1 * Math.exp(-(((y - 0.3) / 0.09) ** 2));
    return v3(x, y, zc + z);
  }
  // u runs around the body with the front at 0.5; v runs up
  function torsoGeometry(seed) {
    const SEG = 64, ROWS = 48, y0 = TORSO[0][0], y1 = TORSO[TORSO.length - 1][0];
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= ROWS; j++) {
      const y = y0 + (y1 - y0) * j / ROWS;
      const zc = torsoRow(y)[3];
      for (let i = 0; i <= SEG; i++) {
        const th = -Math.PI + 2 * Math.PI * i / SEG;
        const p = torsoAt(th, y);
        // the coat hangs in folds from the shoulders and creases where the body bends
        const low = Math.max(0, Math.min(1, (0.44 - y) / 0.44));
        let fold = (Math.sin(th * 9 + seed) * 0.0065 + Math.sin(th * 15 + seed * 2.1 + y * 6) * 0.003) * low;
        fold += Math.sin(y * 130 + th * 3 + seed) * 0.0025 * Math.exp(-(((y - 0.13) / 0.07) ** 2)) * Math.max(0, Math.cos(th));
        const n = v3(p.x, 0, p.z - zc).normalize();
        p.addScaledVector(n, fold);
        pos.push(p.x, p.y, p.z); uv.push(i / SEG, j / ROWS);
      }
    }
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < SEG; i++) {
      const a = j * (SEG + 1) + i, b = a + SEG + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  // an arm in a sleeve, closed at both ends. The -y end is the shoulder (or the elbow).
  function limbGeometry(rA, rB, len, seed, cuff) {
    const pts = [new THREE.Vector2(0.0005, -len / 2 - rA * 0.35)];
    const N = 18;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      let r = rA + (rB - rA) * t;
      if (i === 0) r *= 0.75;
      if (i === N) r *= 0.8;
      if (cuff && t > 0.84 && i < N) r *= 1.1;
      pts.push(new THREE.Vector2(r, -len / 2 + len * t));
    }
    pts.push(new THREE.Vector2(0.0005, len / 2 + rB * 0.3));
    const g = new THREE.LatheGeometry(pts, 22);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), a = Math.atan2(x, z), t = (y + len / 2) / len;
      const k = 1 + Math.sin(y * 75 + a * 2 + seed) * 0.03 * (0.3 + t) + Math.sin(a * 5 + seed) * 0.018;
      pos.setXYZ(i, x * k, y, z * k);
    }
    g.computeVertexNormals();
    return g;
  }
  function hoodGeometry() {
    const g = new THREE.SphereGeometry(0.13, 40, 28, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, 0, Math.PI * 0.7);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const v = v3(pos.getX(i), pos.getY(i), pos.getZ(i));
      v.multiplyScalar(1 + Math.sin(v.x * 60 + v.y * 25) * 0.025 + Math.sin(v.y * 70) * 0.015);
      pos.setXYZ(i, v.x, v.y * 1.14 + 0.05, v.z - 0.012);
    }
    g.computeVertexNormals();
    return g;
  }
  // the hood's cloth falls over the shoulders
  function cowlGeometry(seed) {
    const prof = [[0.205, 0.4], [0.195, 0.44], [0.165, 0.47], [0.125, 0.5], [0.098, 0.53], [0.088, 0.57], [0.085, 0.6]];
    const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 56);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), a = Math.atan2(x, z);
      const k = 1 + Math.sin(a * 11 + seed) * 0.04 + Math.sin(a * 5 + y * 30) * 0.02;
      pos.setXYZ(i, x * k, y, z * k * 0.76 + 0.04);
    }
    g.computeVertexNormals();
    return g;
  }
  function beakGeometry() {
    const prof = [[0.001, 0.0], [0.034, 0.003], [0.036, 0.02], [0.032, 0.06], [0.024, 0.11], [0.015, 0.16], [0.007, 0.2], [0.001, 0.225]];
    const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 28);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), t = y / 0.225;
      // turned to point forward (+z), drooping as it goes
      pos.setXYZ(i, x * 0.82, -z - 0.11 * t * t - 0.01 * t, y);
    }
    g.computeVertexNormals();
    return g;
  }
  function beakCanvas() {
    const [c, g] = cnv(256, 256);
    g.fillStyle = '#a2937a'; g.fillRect(0, 0, 256, 256);
    grime(g, 256, 256, 16, 0.3);
    g.strokeStyle = 'rgba(40,30,20,.9)'; g.lineWidth = 2; line(g, 128, 0, 128, 256);
    for (let y = 6; y < 256; y += 12) line(g, 122, y, 134, y + 5);
    for (const x of [64, 192]) { g.strokeStyle = 'rgba(50,38,26,.6)'; line(g, x, 0, x, 256); }
    g.fillStyle = '#4a3c2a'; for (let a = 0; a < 256; a += 32) { g.beginPath(); g.arc(a + 16, 14, 4, 0, Math.PI * 2); g.fill(); }
    return c;
  }
  function hairMesh(surf, o = {}) {
    const geos = [];
    const strand = (u, v0, v1, hang, w) => {
      const pts = [];
      const vEnd = Math.min(v1, 0.64);
      for (let i = 0; i <= 6; i++) pts.push(surf(u + rand(-0.004, 0.004), v0 + (vEnd - v0) * i / 6, 0.0035 + i * 0.0004));
      if (hang > 0) {
        const last = pts[pts.length - 1].clone();
        for (let i = 1; i <= 3; i++) pts.push(last.clone().add(v3(last.x * 0.05 * i + rand(-0.004, 0.004), -hang * i / 3, (last.z - 0.0) * 0.05 * i)));
      }
      geos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, w, 4, false));
    };
    if (o.parted) {
      // parted down the middle and pulled back behind the ears, dry and thin
      for (let i = 0; i < 70; i++) { const side = Math.random() < 0.5 ? -1 : 1; strand(0.25 + side * rand(0.1, 0.16), rand(0.02, 0.06), rand(0.34, 0.5), 0, rand(0.0032, 0.0046)); }
      for (let i = 0; i < 120; i++) strand(rand(0.4, 1.1) % 1, rand(0.02, 0.1), rand(0.56, 0.66), 0, rand(0.0035, 0.0055));
    } else {
      // a fringe down to the brows; the rest hangs past the jaw
      for (let i = 0; i < 46; i++) strand(0.25 + rand(-0.09, 0.09), rand(0.02, 0.08), rand(0.36, 0.42), 0, rand(0.0042, 0.0058));
      for (let i = 0; i < 7; i++) strand(0.25 + rand(-0.05, 0.05), rand(0.03, 0.08), rand(0.5, 0.6), 0, rand(0.0025, 0.0035)); // a few fall across the face
      for (let i = 0; i < 110; i++) strand(rand(0.36, 1.14) % 1, rand(0.02, 0.12), rand(0.58, 0.66), 0, rand(0.004, 0.006));
    }
    return new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ color: o.color || 0x070606, roughness: 0.42, metalness: 0.1 }));
  }
  function makeCrow() {
    const g = new THREE.Group();
    const feather = new THREE.MeshStandardMaterial({ color: 0x09090c, roughness: 0.32, metalness: 0.15, envMapIntensity: 1, normalMap: clothNormal, normalScale: new THREE.Vector2(0.4, 0.4) });
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), feather);
    body.scale.set(0.032, 0.034, 0.058); body.position.set(0, 0.05, -0.005); body.rotation.x = -0.45; body.castShadow = true; g.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.075, 4), feather);
    tail.scale.set(1, 1, 0.3); tail.position.set(0, 0.03, -0.062); tail.rotation.x = Math.PI / 2 - 0.5; g.add(tail);
    const wings = [-1, 1].map(s => {
      const p = new THREE.Group(); p.position.set(s * 0.027, 0.066, 0.008); g.add(p);
      const w = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), feather);
      w.scale.set(0.008, 0.026, 0.056); w.position.set(s * 0.004, -0.012, -0.022); w.rotation.x = -0.45; p.add(w);
      return p;
    });
    const headG = new THREE.Group(); headG.position.set(0, 0.088, 0.042); g.add(headG);
    headG.add(new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), feather));
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.0075, 0.036, 8), new THREE.MeshStandardMaterial({ color: 0x1c1c1f, roughness: 0.4, metalness: 0.3 }));
    beak.rotation.x = Math.PI / 2; beak.position.set(0, -0.004, 0.032); headG.add(beak);
    const eye = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.12, 0.08) });
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 8, 6), eye); e.position.set(s * 0.0135, 0.006, 0.012); headG.add(e); }
    const legM = new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.6 });
    for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.03, 6), legM); l.position.set(s * 0.01, 0.015, 0); g.add(l); }
    g.userData = { headG, wings, next: 0, yaw: 0, tyaw: 0, pitch: 0, tpitch: 0, flap: 0 };
    return g;
  }
  // a bird moves its head in snaps, not glides; it looks at you a lot
  function stepCrow(f, dt, t) {
    const c = f.crow.userData;
    if (f.dead && !reduced) {
      // it does not stay with the dead: up, away, into the dark
      c.away = (c.away || 0) + dt;
      const k = Math.min(1, c.away / 3.2);
      f.crow.position.set(0.15 + k * k * 0.9, 0.458 + k * 1.6, 0.012 - k * k * 1.4);
      const w = Math.sin(t * 34) * 0.95;
      c.wings[0].rotation.z = -0.08 - w; c.wings[1].rotation.z = 0.08 + w;
      f.crow.visible = k < 1;
      return;
    }
    if (c.away) { c.away = 0; f.crow.visible = true; f.crow.position.set(0.15, 0.458, 0.012); }
    c.next -= dt;
    if (c.next <= 0) {
      c.next = rand(0.35, 2.0);
      let yaw = rand(-1.5, 1.5);
      if (Math.random() < 0.45 && ME && figs.get(ME)) { const l = f.crow.worldToLocal(camera.position.clone()); yaw = Math.atan2(l.x, l.z); }
      c.tyaw = Math.max(-2, Math.min(2, yaw));
      c.tpitch = f.dead ? rand(0.5, 1.0) : rand(-0.35, 0.25);
    }
    c.yaw = ease(c.yaw, c.tyaw, 28, dt); c.pitch = ease(c.pitch, c.tpitch, 28, dt);
    c.headG.rotation.set(c.pitch, c.yaw, 0, 'YXZ');
    c.flap = Math.max(0, c.flap - dt);
    const w = c.flap > 0 ? Math.sin(t * 38) * 0.9 * Math.min(1, c.flap * 2) : 0;
    c.wings[0].rotation.z = -0.08 - w; c.wings[1].rotation.z = 0.08 + w;
    f.crow.position.y = 0.458 + (c.flap > 0 ? Math.abs(Math.sin(t * 19)) * 0.025 : 0);
  }
  const hoseGeo = (() => {
    const g = new THREE.CylinderGeometry(0.012, 0.012, 1, 12, 4, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 1 + 0.18 * Math.abs(Math.sin((p.getY(i) + 0.5) * Math.PI * 2)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    g.computeVertexNormals();
    return g;
  })();
  function stepHose(f) {
    const A = f.head.localToWorld(f.hoseStart.clone()), D = f.torso.localToWorld(f.hoseEnd.clone());
    const fwd = v3(0, 0, 1).applyQuaternion(f.torso.getWorldQuaternion(new THREE.Quaternion()));
    const B = A.clone().add(v3(0, -0.08, 0)).addScaledVector(fwd, 0.05), C = D.clone().add(v3(0, 0.12, 0)).addScaledVector(fwd, 0.07);
    const P = t => { const u = 1 - t; return A.clone().multiplyScalar(u * u * u).addScaledVector(B, 3 * u * u * t).addScaledVector(C, 3 * u * t * t).addScaledVector(D, t * t * t); };
    let prev = P(0);
    f.hose.forEach((m, i) => {
      const next = P((i + 1) / f.hose.length);
      placeLimb(m, prev, next);
      m.scale.set(1, prev.distanceTo(next) * 1.08, 1);
      m.visible = f.op > 0.3;
      prev = next;
    });
  }

  // The ones who come to the table. Each look: coat, hands, head shape, how much the painted face sinks in,
  // and where a barrel goes in.
  const LOOKS = ['grin', 'smiler', 'officer', 'plague', 'gp5', 'sack', 'bandage', 'porcelain'];
  const COATS = { ash: '#1c1a18', oxblood: '#2c0d0f', olive: '#2b2c1d', rust: '#30190f', bone: '#58534a', night: '#0f111a' };
  const STYLE = {
    grin: { coat: '#141211', hood: '#0f0d0c', bare: true, sc: [0.93, 1.17, 0.99], disp: 0.16, base: 0.76, chin: 0.22, rough: 0.55, habit: 'smoke' },
    smiler: { coat: '#1b191c', sc: [0.94, 1.2, 1.04], disp: 0.03, base: 0.62, nose: 0.1, chin: 0.18, rough: 0.6, habit: 'drink' },
    officer: { coat: '#201f1b', sc: [0.98, 1.12, 1.05], disp: 0.02, base: 0.1, rough: 0.5, habit: 'both' },
    plague: { coat: '#121010', hood: '#131110', sc: [0.95, 1.15, 1.02], disp: 0, rough: 0.7, habit: 'none' },
    gp5: { coat: '#37372a', hood: '#34342a', sc: [1.02, 1.14, 1.08], disp: 0.035, base: 0.5, rough: 0.45, habit: 'drink' },
    sack: { coat: '#30190f', sc: [1.02, 1.17, 1.06], disp: 0.07, base: 0.4, chin: 0.1, rough: 0.97, habit: 'drink' },
    bandage: { coat: '#58534a', sc: [0.94, 1.17, 1.02], disp: 0.04, base: 0.52, chin: 0.16, nose: 0.05, rough: 0.92, habit: 'smoke' },
    porcelain: { coat: '#2c0d0f', sc: [0.92, 1.13, 0.98], disp: 0.075, base: 0.66, nose: 0.05, chin: 0.18, rough: 0.38, habit: 'none' }
  };
  // and the ones who came with nothing over their faces
  const Humans = makeHumans({ THREE, cnv, blot, line, rand, v3, tex, eyeCanvas, hairMesh });
  for (const k of Humans.KINDS) { LOOKS.push(k); STYLE[k] = Humans.STYLE[k]; }
  // a face for anyone who did not choose one (old games): the same at every table, one per face
  function pickLook(id) {
    const used = new Set([...figs.values()].map(f => f.look));
    let h = 0;
    for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    for (let k = 0; k < LOOKS.length; k++) { const l = LOOKS[(h + k) % LOOKS.length]; if (!used.has(l)) return l; }
    return LOOKS[h % LOOKS.length];
  }
  // what each one at the table wears and does with the other hand
  function lookOf(p, f) {
    const l = p.look || {};
    const mask = LOOKS.includes(l.mask) ? l.mask : f ? f.look : pickLook(p.id);
    const habit = ['none', 'smoke', 'drink', 'both'].includes(l.habit) ? l.habit : STYLE[mask].habit;
    return { mask, coat: COATS[l.coat] ? l.coat : null, habit, key: `${mask}|${l.coat || ''}|${habit}` };
  }

  class Figure {
    constructor(id, lk, isMe) {
      this.id = id; this.isMe = isMe; this.look = lk.mask; this.lookKey = lk.key; this.habit = lk.habit;
      const st = STYLE[this.look]; this.st = st;
      this.seed = rand(0, 100);
      this.root = new THREE.Group(); scene.add(this.root);
      this.angle = 0; this.tangle = 0;
      this.lean = 0.24; this.roll = 0; this.yaw = 0; this.headP = 0.3; this.headY = 0; this.headR = 0;
      this.hold = 0; this.holdTarget = 0; this.holdRamp = 0;
      this.breath = rand(0, 6); this.dead = false; this.deadT = 0; this.shut = 0; this.wide = 0; this.snap = v3();
      this.hand = null; this.gunAxis = v3(0, 0, 1); this.alive = true; this.gone = false; this.op = 1;
      const coat = new THREE.MeshStandardMaterial({ map: fabricTex(lk.coat ? COATS[lk.coat] : st.coat, true), normalMap: clothNormal, normalScale: new THREE.Vector2(1.9, 1.9), roughness: 0.93, side: THREE.DoubleSide });
      this.coat = coat;
      if (st.human) this.skinMat = new THREE.MeshStandardMaterial({ color: st.skin, roughness: 0.55, envMapIntensity: 0.5, normalMap: leatherNormal, normalScale: new THREE.Vector2(0.15, 0.15) });
      this.handMat = st.human ? this.skinMat : st.bare ? skinMat : gloveMat;
      // the chair, the body and the legs move together when the chair goes over backwards
      this.seat = new THREE.Group(); this.root.add(this.seat);
      this.chair = makeChair(); this.seat.add(this.chair);
      this.torso = new THREE.Group(); this.torso.position.set(0, 0.5, -0.05); this.seat.add(this.torso);
      const parts = [];
      const tg = torsoGeometry(this.seed);
      const body = new THREE.Mesh(tg, coat); body.castShadow = true; body.receiveShadow = true; this.torso.add(body); parts.push(body);
      for (const s of [-1, 1]) { // the round of each shoulder
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.056, 24, 16), coat);
        d.scale.set(0.95, 0.85, 1.1); d.position.set(s * 0.165, 0.418, 0.032); d.castShadow = true; this.torso.add(d); parts.push(d);
      }
      // blood soaking down the front of the coat, painted as it spreads
      [this.soakCanvas] = cnv(256, 256);
      this.soakTex = new THREE.CanvasTexture(this.soakCanvas);
      this.soak = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: 0x3a0409, roughness: 0.24, metalness: 0.05, transparent: true, alphaMap: this.soakTex, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }));
      this.soak.scale.setScalar(1.004); this.soak.visible = false; this.torso.add(this.soak);
      const neckMat = this.look === 'porcelain' ? new THREE.MeshStandardMaterial({ color: 0xcfc6b8, roughness: 0.3 })
        : this.look === 'bandage' ? new THREE.MeshStandardMaterial({ color: 0x6f6756, roughness: 0.95, normalMap: clothNormal, normalScale: new THREE.Vector2(2, 2) })
        : st.human ? this.skinMat : st.bare ? skinMat : this.look === 'smiler' ? new THREE.MeshStandardMaterial({ color: 0x9c8458, roughness: 0.6 }) : new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 0.8 });
      const neck = new THREE.Mesh(st.human ? new THREE.CylinderGeometry(0.047, 0.056, 0.1, 18) : new THREE.CylinderGeometry(0.04, 0.047, 0.11, 16), neckMat);
      neck.position.set(0, 0.55, 0.048); this.torso.add(neck); parts.push(neck);
      this.head = new THREE.Group(); this.head.position.set(0, 0.6, 0.05); this.torso.add(this.head); parts.push(this.head);
      this.buildHead();
      this.dress(parts);
      this.bodyParts = parts;
      // legs under the table
      this.legParts = [];
      for (const s of [-1, 1]) {
        const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.34, 4, 10), coat); th.rotation.x = Math.PI / 2; th.position.set(s * 0.1, 0.5, 0.15); th.castShadow = true; this.seat.add(th);
        const sh = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.38, 4, 10), coat); sh.position.set(s * 0.1, 0.26, 0.34); this.seat.add(sh);
        this.legParts.push(th, sh);
      }
      // the same legs hanging straight down, for the rope
      this.hangLegs = new THREE.Group(); this.hangLegs.position.set(0, 0.02, 0); this.hangLegs.visible = false; this.torso.add(this.hangLegs);
      for (const s of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.72, 4, 10), coat); leg.position.set(s * 0.085, -0.4, 0.02); leg.rotation.z = s * 0.04; leg.castShadow = true; this.hangLegs.add(leg);
        const shoe = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.07, 0.2, 2, 0.02), new THREE.MeshStandardMaterial({ color: 0x0c0a09, roughness: 0.4 })); shoe.position.set(s * 0.085, -0.8, 0.06); shoe.castShadow = true; this.hangLegs.add(shoe);
      }
      // arms: [right (the gun arm), left]
      this.arms = [0, 1].map(k => {
        const up = new THREE.Mesh(limbGeometry(0.05, 0.041, L1, this.seed + k * 3), coat);
        const fo = new THREE.Mesh(limbGeometry(isMe ? 0.037 : 0.042, isMe ? 0.031 : 0.034, L2 * 0.9, this.seed * 2 + k, true), coat);
        const elbow = new THREE.Mesh(new THREE.SphereGeometry(isMe ? 0.036 : 0.042, 16, 12), coat);
        up.castShadow = fo.castShadow = elbow.castShadow = true;
        const flat = makeHand(false, this.handMat, !!st.bare, !!st.human);
        scene.add(up, fo, elbow, flat);
        return { up, fo, elbowBall: elbow, flat, hand: v3(), elbow: v3(), handT: v3(), init: false, curl: 0 };
      });
      // things on the table
      this.paperMat = null; this.paper = null; this.paperInfo = '';
      this.poolParts = []; this.poolLobes = null;
      this.poolR = 0;
      // the name plate
      this.label = document.createElement('div');
      this.label.className = 'sc3-label';
      this.label.dataset.id = id;
      this.label.innerHTML = '<b></b><span></span><i><em></em></i>';
      labelLayer.appendChild(this.label);
      this.bodyShown = true;
      this.props = buildProps(this);
    }

    buildHead() {
      const h = this.head, look = this.look, st = this.st;
      this.pupils = [];
      const R = 0.094, sc = v3(...st.sc);
      // a point on the head's surface: u around (the face at 0.25), v from the crown (0) to under the chin (1)
      const surf = (u, v, out = 0) => {
        const phi = u * Math.PI * 2, th = v * Math.PI;
        return v3(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th)).multiply(sc).multiplyScalar(R + out).add(v3(0, 0.05, 0));
      };
      const outward = p => p.clone().sub(v3(0, 0.05, 0)).normalize();
      this.maskCanvas = maskCanvas(look);
      this.maskTex = tex(this.maskCanvas);
      // the painted face is also the shape: what is dark sinks in (empty eyes, an open mouth)
      const W = this.maskCanvas.width, H = this.maskCanvas.height;
      const img = st.disp ? this.maskCanvas.getContext('2d').getImageData(0, 0, W, H).data : null;
      const lum = (u, v) => {
        const x = Math.min(W - 1, Math.max(0, Math.round(u * W))), y = Math.min(H - 1, Math.max(0, Math.round(v * H))), i = (y * W + x) * 4;
        return (img[i] * 0.3 + img[i + 1] * 0.59 + img[i + 2] * 0.11) / 255;
      };
      const geo = new THREE.SphereGeometry(R, 80, 60);
      const pos = geo.attributes.position, uva = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const p = v3(pos.getX(i), pos.getY(i), pos.getZ(i));
        const u = uva.getX(i), v = 1 - uva.getY(i);
        let du = u - 0.25; if (du > 0.5) du -= 1; if (du < -0.5) du += 1;
        let k = 1;
        const face = Math.max(0, 1 - Math.abs(du) / 0.16) * (v > 0.28 && v < 0.9 ? 1 : 0);
        if (img && face > 0) k += Math.max(-0.2, Math.min(0.03, (lum(u, v) - st.base) * st.disp)) * Math.min(1, face * 2);
        if (st.nose) k += st.nose * Math.exp(-((du / 0.02) ** 2) - (((v - 0.565) / 0.055) ** 2));
        if (look === 'gp5') k += Math.sin(v * 90 + Math.sin(u * 40) * 2) * 0.008;
        if (look === 'sack') k += Math.sin(u * 37 + v * 9) * 0.014 + Math.sin(u * 13 - v * 23) * 0.012 + Math.max(0, 0.18 - v) * 0.12 * Math.sin(u * 6.28 * 2 + 1);
        if (look === 'bandage') k += Math.abs(Math.sin(v * 70 + u * 3)) * 0.01;
        if (st.human) k += Humans.shape(look, du, v) * 1.8;
        p.multiplyScalar(k).multiply(sc);
        if (st.chin && v > 0.68) { const c = Math.min(1, (v - 0.68) / 0.3); p.x *= 1 - st.chin * c; p.z *= 1 - st.chin * 0.3 * c; }
        pos.setXYZ(i, p.x, p.y + 0.05, p.z);
      }
      geo.computeVertexNormals();
      this.maskMat = new THREE.MeshStandardMaterial({ map: this.maskTex, roughness: st.rough, bumpMap: this.maskTex, bumpScale: 1.2, envMapIntensity: 0.3 });
      const skull = new THREE.Mesh(geo, this.maskMat); skull.castShadow = true; h.add(skull);
      const add = (m, at, n, axis = 'y') => {
        m.position.copy(at);
        if (n) m.quaternion.setFromUnitVectors(axis === 'y' ? UP : v3(0, 0, 1), n);
        m.castShadow = true; h.add(m); return m;
      };
      const hoodOn = () => add(new THREE.Mesh(hoodGeometry(), new THREE.MeshStandardMaterial({ color: st.hood, roughness: 0.95, normalMap: clothNormal, side: THREE.DoubleSide })), v3());
      this.mouth = surf(0.25, 0.68, -0.004);
      if (st.human) Humans.build(this, surf, add);

      if (look === 'grin') {
        hoodOn();
        // a pinprick of light deep in each empty eye
        const pm = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.2, 1.9) });
        for (const s of [-1, 1]) {
          const base = surf(0.25 + s * 0.046, 0.478, -0.017);
          const p = add(new THREE.Mesh(new THREE.SphereGeometry(0.0026, 8, 6), pm), base);
          this.pupils.push({ m: p, base });
        }
        // a cigarette in the corner of the grin
        const cig = new THREE.Group();
        const paper = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.036, 10), new THREE.MeshStandardMaterial({ color: 0x9e978a, roughness: 0.95 }));
        paper.position.y = 0.031; cig.add(paper);
        const filt = new THREE.Mesh(new THREE.CylinderGeometry(0.0031, 0.0031, 0.013, 10), new THREE.MeshStandardMaterial({ color: 0x8a6034, roughness: 0.8 }));
        filt.position.y = 0.0065; cig.add(filt);
        const ember = new THREE.Mesh(new THREE.CylinderGeometry(0.0031, 0.0031, 0.004, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.9, 0.2) }));
        ember.position.y = 0.051; cig.add(ember);
        cig.position.copy(surf(0.25 + 0.062, 0.655, -0.006));
        cig.quaternion.setFromUnitVectors(UP, v3(0.45, -0.4, 1).normalize());
        h.add(cig);
        this.cig = { g: cig, ember, tip: v3(0, 0.054, 0), puff: 0 };
        cig.visible = this.habit === 'smoke' || this.habit === 'both';
      }
      if (look === 'smiler') {
        const pm = new THREE.MeshStandardMaterial({ color: 0x140a06, roughness: 0.15 });
        for (const s of [-1, 1]) {
          const base = surf(0.25 + s * 0.04 + 0.006, 0.482, 0.0015);
          const p = add(new THREE.Mesh(new THREE.SphereGeometry(0.0058, 12, 8), pm), base);
          p.scale.set(1, 0.85, 0.45);
          this.pupils.push({ m: p, base });
        }
        h.add(hairMesh(surf));
      }
      if (look === 'officer') {
        const brass = new THREE.MeshStandardMaterial({ color: 0x8c6a2a, metalness: 1, roughness: 0.32 });
        const rubber = new THREE.MeshStandardMaterial({ color: 0x14110e, roughness: 0.55 });
        const glass = new THREE.MeshStandardMaterial({ color: 0x0b0906, metalness: 0.9, roughness: 0.06, emissive: new THREE.Color(0.26, 0.15, 0.02), envMapIntensity: 1.4 });
        for (const s of [-1, 1]) {
          const p = surf(0.25 + s * 0.043, 0.462), n = outward(p);
          add(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.029, 0.022, 28, 1, true), rubber), p.clone().addScaledVector(n, 0.008), n);
          add(new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.0055, 10, 32), brass), p.clone().addScaledVector(n, 0.019), n, 'z');
          add(new THREE.Mesh(new THREE.CircleGeometry(0.0245, 32), glass), p.clone().addScaledVector(n, 0.017), n, 'z');
        }
        // the filter, hanging from the snout
        const fp = surf(0.25, 0.7), fn = v3(0, -0.55, 1).normalize();
        add(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.03, 24), rubber), fp.clone().addScaledVector(fn, 0.008), fn);
        add(new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.072, 28), new THREE.MeshStandardMaterial({ color: 0x3b3a2c, metalness: 0.55, roughness: 0.45 })), fp.clone().addScaledVector(fn, 0.055), fn);
        for (const d of [0.03, 0.055, 0.08]) add(new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.0028, 6, 28), brass), fp.clone().addScaledVector(fn, d), fn, 'z');
        // straps around the head
        for (const y of [0.462, 0.37]) {
          const sp = new THREE.Mesh(new THREE.TorusGeometry(1, 0.042, 6, 48), rubber);
          const at = surf(0.75, y);
          sp.scale.set(R * sc.x * Math.sin(y * Math.PI) * 1.02, R * sc.z * Math.sin(y * Math.PI) * 1.02, 0.09);
          sp.rotation.x = Math.PI / 2; sp.position.set(0, at.y, 0); h.add(sp);
        }
        // the cap
        const capMat = new THREE.MeshStandardMaterial({ color: 0x1e1d19, roughness: 0.75, normalMap: clothNormal, normalScale: new THREE.Vector2(0.6, 0.6) });
        const cap = new THREE.Group(); cap.position.set(0, 0.05 + R * sc.y * 0.55, 0.004); cap.rotation.x = 0.1; h.add(cap);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.081, 0.08, 0.034, 40), new THREE.MeshStandardMaterial({ color: 0x0d0c0b, roughness: 0.6 })); band.scale.z = 1.08; cap.add(band);
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.083, 0.04, 40), capMat); crown.position.y = 0.036; crown.scale.z = 1.12; cap.add(crown);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.104, 0.006, 40), capMat); top.position.y = 0.058; top.scale.z = 1.12; cap.add(top);
        const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.005, 32, 1, false, -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.15, metalness: 0.2 }));
        visor.scale.z = 0.75; visor.position.set(0, -0.016, 0.03); visor.rotation.x = 0.32; cap.add(visor);
        const badge = new THREE.Mesh(new THREE.CircleGeometry(0.012, 5), new THREE.MeshStandardMaterial({ color: 0xb08a3a, metalness: 1, roughness: 0.25, emissive: new THREE.Color(0.12, 0.08, 0.01) }));
        badge.position.set(0, 0.03, 0.103); badge.rotation.x = -0.25; cap.add(badge);
        for (const m of [band, crown, top, visor]) m.castShadow = true;
        this.mouth = surf(0.25, 0.8, 0.01);
      }
      if (look === 'plague') {
        hoodOn();
        const leather = new THREE.MeshStandardMaterial({ map: tex(beakCanvas()), roughness: 0.6, envMapIntensity: 0.4 });
        add(new THREE.Mesh(beakGeometry(), leather), surf(0.25, 0.6, -0.012));
        const silver = new THREE.MeshStandardMaterial({ color: 0x9a968c, metalness: 1, roughness: 0.3 });
        const glass = new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.9, roughness: 0.04, envMapIntensity: 1.6 });
        for (const s of [-1, 1]) {
          const p = surf(0.25 + s * 0.044, 0.45), n = outward(p);
          add(new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0045, 10, 28), silver), p.clone().addScaledVector(n, 0.006), n, 'z');
          add(new THREE.Mesh(new THREE.CircleGeometry(0.0195, 28), glass), p.clone().addScaledVector(n, 0.005), n, 'z');
        }
        const felt = new THREE.MeshStandardMaterial({ color: 0x0b0a0a, roughness: 0.85, normalMap: clothNormal, normalScale: new THREE.Vector2(0.4, 0.4) });
        const hat = new THREE.Group(); hat.position.set(0, 0.05 + R * sc.y * 0.72, 0.0); hat.rotation.x = 0.08; h.add(hat);
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.005, 48), felt); hat.add(brim);
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.083, 0.094, 0.1, 40), felt); crown.position.y = 0.05; hat.add(crown);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0955, 0.0955, 0.018, 40), new THREE.MeshStandardMaterial({ color: 0x1d1814, roughness: 0.6 })); band.position.y = 0.012; hat.add(band);
        for (const m of [brim, crown]) { m.castShadow = true; m.receiveShadow = true; }
        this.mouth = surf(0.25, 0.8, 0.01);
      }
      if (look === 'gp5') {
        hoodOn();
        const metal = new THREE.MeshStandardMaterial({ color: 0x8e8d88, metalness: 0.9, roughness: 0.35 });
        const glass = new THREE.MeshStandardMaterial({ color: 0x0c100c, metalness: 0.8, roughness: 0.04, envMapIntensity: 1.6 });
        const glint = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.5, 1.4) });
        for (const s of [-1, 1]) {
          const p = surf(0.25 + s * 0.046, 0.462), n = outward(p);
          add(new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.03, 0.016, 32, 1, true), metal), p.clone().addScaledVector(n, 0.006), n);
          add(new THREE.Mesh(new THREE.TorusGeometry(0.027, 0.0036, 8, 32), metal), p.clone().addScaledVector(n, 0.014), n, 'z');
          add(new THREE.Mesh(new THREE.CircleGeometry(0.0265, 32), glass), p.clone().addScaledVector(n, 0.012), n, 'z');
          // somebody is in there: two glints that follow you
          const base = p.clone().addScaledVector(n, 0.002);
          const e = add(new THREE.Mesh(new THREE.SphereGeometry(0.0024, 8, 6), glint), base);
          this.pupils.push({ m: e, base });
        }
        const vp = surf(0.25, 0.68), vn = v3(0, -0.45, 1).normalize();
        add(new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.028, 0.036, 24), new THREE.MeshStandardMaterial({ color: 0x2a2a28, metalness: 0.6, roughness: 0.4 })), vp.clone().addScaledVector(vn, 0.012), vn);
        add(new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.003, 6, 24), metal), vp.clone().addScaledVector(vn, 0.03), vn, 'z');
        this.hoseStart = vp.clone().addScaledVector(vn, 0.02).add(v3(0, -0.012, 0));
        this.mouth = surf(0.25, 0.8, 0.01);
      }
      if (look === 'sack') {
        // somebody is in there: wet eyes in the holes, looking at you
        const pm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.2, 1.1) });
        for (const s of [-1, 1]) {
          const base = surf(0.25 + s * 0.045, 0.474, -0.008);
          const p = add(new THREE.Mesh(new THREE.SphereGeometry(0.0022, 8, 6), pm), base);
          this.pupils.push({ m: p, base });
        }
        // the neck of the sack, gathered and tied with rope
        const ropeMat = new THREE.MeshStandardMaterial({ color: 0x5a4630, roughness: 0.9, normalMap: clothNormal });
        const rope = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.0075, 8, 32), ropeMat);
        rope.rotation.x = Math.PI / 2 - 0.15; rope.position.set(0, -0.045, 0.004); rope.castShadow = true; h.add(rope);
        const knot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), ropeMat); knot.position.set(-0.04, -0.05, 0.03); h.add(knot);
        for (const d of [-1, 1]) { const end = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.004, 0.09, 6), ropeMat); end.position.set(-0.044 + d * 0.008, -0.095, 0.034); end.rotation.z = d * 0.12; h.add(end); }
        const skirt = new THREE.Mesh(new THREE.LatheGeometry([[0.05, 0.0], [0.066, -0.022], [0.085, -0.045], [0.098, -0.06]].map(([r, y]) => new THREE.Vector2(r, y)), 28), new THREE.MeshStandardMaterial({ color: 0x3a2c1c, roughness: 0.98, normalMap: clothNormal, normalScale: new THREE.Vector2(2, 2), side: THREE.DoubleSide }));
        skirt.position.y = -0.04; skirt.castShadow = true; h.add(skirt);
      }
      if (look === 'bandage') {
        // one eye left out of the wrapping: bloodshot, and it follows you
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0135, 20, 14), new THREE.MeshStandardMaterial({ map: tex(eyeCanvas()), roughness: 0.12, envMapIntensity: 1.2 }));
        eye.position.copy(surf(0.25 - 0.045, 0.474, -0.008));
        h.add(eye);
        this.eyeball = eye;
      }
      if (look === 'porcelain') {
        const pm = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.85, 0.8) });
        for (const s of [-1, 1]) {
          const base = surf(0.25 + s * 0.046, 0.478, -0.014);
          const p = add(new THREE.Mesh(new THREE.SphereGeometry(0.0022, 8, 6), pm), base);
          this.pupils.push({ m: p, base });
        }
        h.add(hairMesh(surf, { parted: true, color: 0x1c130d }));
        // a bow of faded ribbon in the hair
        const ribbon = new THREE.MeshStandardMaterial({ color: 0x2a0508, roughness: 0.7 });
        const bow = new THREE.Group(); bow.position.copy(surf(0.14, 0.17, 0.004)); h.add(bow);
        for (const d of [-1, 1]) { const loop = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), ribbon); loop.scale.set(1, 0.55, 0.35); loop.position.x = d * 0.02; bow.add(loop); }
        bow.add(new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), ribbon));
        bow.quaternion.setFromUnitVectors(v3(0, 0, 1), outward(bow.position));
      }
      this.temple = v3(-0.098, 0.07, 0.01);
      this.headC = v3(0, 0.055, 0);
    }

    // what each one wears besides the coat
    dress(parts) {
      const st = this.st, T = this.torso;
      const put = (m, at) => { if (at) m.position.copy(at); m.castShadow = true; T.add(m); parts.push(m); return m; };
      const collar = (r0, r1, hgt, gap, mat, y) => put(new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, hgt, 32, 1, true, gap, Math.PI * 2 - gap * 2), mat), v3(0, y, 0.047));
      if (st.hood) put(new THREE.Mesh(cowlGeometry(this.seed), new THREE.MeshStandardMaterial({ color: st.hood, roughness: 0.95, normalMap: clothNormal, normalScale: new THREE.Vector2(1.4, 1.4), side: THREE.DoubleSide })));
      if (this.look === 'smiler') {
        collar(0.058, 0.063, 0.04, 0.35, new THREE.MeshStandardMaterial({ color: 0x8f897d, roughness: 0.8, side: THREE.DoubleSide }), 0.528);
        collar(0.082, 0.073, 0.05, 0.6, this.coat, 0.515);
      }
      if (st.human) {
        // a shirt with the collar open, slept in
        const shirt = new THREE.MeshStandardMaterial({ color: this.look === 'inmate' ? 0x6b6a58 : this.look === 'mourner' ? 0x1a1718 : 0x8b8576, roughness: 0.9, normalMap: clothNormal, side: THREE.DoubleSide });
        collar(0.056, 0.066, 0.055, 0.42, shirt, 0.528);
        collar(0.078, 0.07, 0.04, 0.7, this.coat, 0.508);
      }
      if (this.look === 'officer') {
        collar(0.072, 0.068, 0.062, 0.32, this.coat, 0.532);
        const brass = new THREE.MeshStandardMaterial({ color: 0x8c6a2a, metalness: 1, roughness: 0.3 });
        for (const y of [0.16, 0.24, 0.32, 0.4]) for (const th of [-0.4, 0.4]) put(new THREE.Mesh(new THREE.SphereGeometry(0.0085, 12, 8), brass), torsoAt(th, y, 0.003));
        for (const s of [-1, 1]) {
          const e = put(new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.01, 0.05, 2, 0.004), this.coat), v3(s * 0.135, 0.468, 0.036));
          e.rotation.z = -s * 0.36;
          put(new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), brass), v3(s * 0.105, 0.48, 0.05));
        }
        const ring = [];
        for (let i = 0; i < 32; i++) ring.push(torsoAt(-Math.PI + Math.PI * 2 * i / 32, 0.19, 0.006));
        put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring, true), 64, 0.011, 5, true), new THREE.MeshStandardMaterial({ color: 0x17110c, roughness: 0.5 })));
        put(new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.03, 0.012, 2, 0.003), brass), torsoAt(0, 0.19, 0.014));
      }
      if (this.look === 'plague') {
        const pts = [];
        for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(torsoAt(1.45 - 2.3 * t, 0.47 - 0.4 * t, 0.009)); }
        put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.009, 5, false), new THREE.MeshStandardMaterial({ color: 0x3a2414, roughness: 0.55 })));
        put(new THREE.Mesh(new RoundedBoxGeometry(0.026, 0.03, 0.01, 2, 0.003), new THREE.MeshStandardMaterial({ color: 0x9a968c, metalness: 1, roughness: 0.3 })), torsoAt(0.25, 0.28, 0.014));
        this.crow = put(makeCrow(), v3(0.15, 0.458, 0.012));
      }
      if (this.look === 'gp5') {
        const bag = put(new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.12, 0.05, 2, 0.012), new THREE.MeshStandardMaterial({ color: 0x3d3c2c, roughness: 0.95, normalMap: clothNormal })), torsoAt(0.55, 0.16, 0.03));
        bag.rotation.y = 0.5;
        this.hoseEnd = bag.position.clone().add(v3(0, 0.06, 0.0));
        const hoseMat = new THREE.MeshStandardMaterial({ color: 0x55544c, roughness: 0.5, metalness: 0.1 });
        this.hose = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(hoseGeo, hoseMat); m.castShadow = true; scene.add(m); return m; });
      }
    }

    // the cigarette burns, the crow watches, the hose follows the head
    animate(dt, t) {
      if (this.cig && this.cig.g.visible) {
        const c = this.cig;
        c.ember.material.color.setRGB(1.5 + Math.sin(t * 7 + this.seed) * 0.5 + (Math.random() < 0.04 ? 1.2 : 0), 0.38, 0.06);
        c.puff -= dt;
        if (c.puff <= 0 && !reduced && this.op > 0.3) {
          c.puff = this.dead ? 0.4 : 0.17;
          const p = c.g.localToWorld(c.tip.clone());
          smoke.add({ x: p.x, y: p.y, z: p.z, vx: rand(-0.01, 0.01), vy: rand(0.03, 0.07), vz: rand(-0.01, 0.01), t: 0, life: rand(2.2, 3.6), drag: 0.3, rise: 0.015,
            color: () => [0.46, 0.46, 0.48], alpha: k => 0.13 * Math.min(1, k * 6) * (1 - k), size: k => 0.006 + k * 0.07 });
        }
      }
      if (this.crow) stepCrow(this, dt, t);
      if (this.hose) stepHose(this);
    }

    // paint blood onto the mask where the shot came out (and, through the mouth, all down the chin)
    bloodyMask(exitLocal, mouth) {
      const g = this.maskCanvas.getContext('2d'), W = this.maskCanvas.width, H = this.maskCanvas.height;
      const n = exitLocal.clone().normalize();
      const u = ((Math.atan2(n.z, -n.x) / (Math.PI * 2)) + 1) % 1, v = Math.acos(Math.max(-1, Math.min(1, n.y))) / Math.PI;
      for (let i = 0; i < 4; i++) splat(g, u * W + rand(-60, 60), v * H + rand(-40, 40), rand(14, 34), `rgba(${rand(80, 130) | 0},4,8,.95)`);
      for (let i = 0; i < 6; i++) drip(g, u * W + rand(-60, 60), v * H + rand(-20, 30), rand(60, 180), rand(3, 7));
      const mx = W * 0.25, my = H * 0.68;
      if (mouth) {
        splat(g, mx, my, 20, 'rgba(100,4,10,.95)');
        for (let i = 0; i < 8; i++) drip(g, mx + rand(-55, 55), my + rand(0, 14), rand(80, 190), rand(3, 8), 'rgba(92,4,10,.95)');
      } else splat(g, mx + rand(-30, 30), H * 0.55, 18, 'rgba(110,6,10,.9)');
      this.maskDrips = Array.from({ length: 10 }, () => mouth || Math.random() < 0.4
        ? { x: mx + rand(-50, 50), y: my + rand(0, 10), len: 0, max: rand(90, 230), w: rand(3, 7), speed: rand(18, 45) }
        : { x: u * W + rand(-70, 70), y: v * H + rand(-10, 40), len: 0, max: rand(80, 230), w: rand(2.5, 6), speed: rand(18, 45) });
      this.maskDripT = 0;
      this.maskTex.needsUpdate = true;
    }

    worldOf(local, obj = this.torso) { return obj.localToWorld(local.clone()); }
    headWorld() { return this.head.localToWorld(this.headC.clone()); }
  }

  // an eyeball: the iris faces +x (u 0.5), veins run out from it
  function eyeCanvas() {
    const [c, g] = cnv(256, 128);
    g.fillStyle = '#d9cdb8'; g.fillRect(0, 0, 256, 128);
    blot(g, 128, 64, 120, 'rgba(160,40,30,.25)');
    g.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      let a = rand(0, Math.PI * 2), r = rand(20, 26), x = 128 + Math.cos(a) * r, y = 64 + Math.sin(a) * r * 0.9;
      g.strokeStyle = `rgba(${rand(120, 170) | 0},${rand(10, 30) | 0},${rand(10, 30) | 0},${rand(0.4, 0.9)})`; g.lineWidth = rand(0.6, 1.8);
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 7; k++) { a += rand(-0.4, 0.4); r += rand(6, 14); x = 128 + Math.cos(a) * r; y = 64 + Math.sin(a) * r * 0.9; g.lineTo(x, y); }
      g.stroke();
    }
    const ig = g.createRadialGradient(128, 64, 2, 128, 64, 17);
    ig.addColorStop(0, '#2d2418'); ig.addColorStop(0.55, '#5d5040'); ig.addColorStop(0.9, '#2a2016'); ig.addColorStop(1, 'rgba(40,30,20,0)');
    g.fillStyle = ig; g.beginPath(); g.ellipse(128, 64, 17, 16, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#050403'; g.beginPath(); g.ellipse(128, 64, 7, 6.5, 0, 0, Math.PI * 2); g.fill();
    return c;
  }

  /* ======================= things on the table: a bottle, a glass, an ashtray, the cigarette ======================= */
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x7f8f8a, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.4, specularIntensity: 1, side: THREE.DoubleSide, depthWrite: false });
  const vodkaMat = new THREE.MeshPhysicalMaterial({ color: 0x8e9ca4, roughness: 0.02, transparent: true, opacity: 0.14, envMapIntensity: 1.2, depthWrite: false });
  function labelCanvas() {
    const [c, g] = cnv(512, 160);
    g.fillStyle = '#9c927f'; g.fillRect(0, 0, 512, 160);
    grime(g, 512, 160, 18, 0.45);
    g.fillStyle = '#6a0c10'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 138, 512, 22);
    g.fillStyle = '#1a1410'; g.font = "700 64px 'IBM Plex Mono', monospace"; g.textAlign = 'center';
    for (const x of [128, 384]) { g.fillText('ВОДКА', x, 100); }
    g.font = "500 20px 'IBM Plex Mono', monospace"; for (const x of [128, 384]) g.fillText('40 %  0,5 L', x, 128);
    blot(g, 300, 60, 40, 'rgba(90,60,30,.35)');
    return c;
  }
  function packCanvas() {
    const [c, g] = cnv(256, 256);
    g.fillStyle = '#16120f'; g.fillRect(0, 0, 256, 256);
    grime(g, 256, 256, 8, 0.3);
    g.fillStyle = '#e8e2d6'; g.fillRect(20, 60, 216, 120);
    g.fillStyle = '#0a0807'; g.font = "700 44px 'IBM Plex Mono', monospace"; g.textAlign = 'center';
    g.fillText('SMOKING', 128, 112); g.fillText('KILLS', 128, 160);
    g.fillStyle = '#8e1016'; g.fillRect(20, 196, 216, 10);
    return c;
  }
  function makeCig() {
    const g = new THREE.Group();
    const paper = new THREE.Mesh(new THREE.CylinderGeometry(0.0029, 0.0029, 0.046, 8), new THREE.MeshStandardMaterial({ color: 0xbdb5a6, roughness: 0.9 }));
    paper.rotation.x = Math.PI / 2; paper.position.z = 0.023; g.add(paper);
    const filt = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.016, 8), new THREE.MeshStandardMaterial({ color: 0x9a6a3a, roughness: 0.8 }));
    filt.rotation.x = Math.PI / 2; filt.position.z = -0.008; g.add(filt);
    const ember = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.0029, 0.004, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 0.5, 0.1) }));
    ember.rotation.x = Math.PI / 2; ember.position.z = 0.048; g.add(ember);
    g.userData = { ember, tip: v3(0, 0, 0.05), puff: 0, glow: 0 };
    return g;
  }
  // where the things stand, in the seat's own frame (+z toward the middle of the table, +x to its left)
  function buildProps(f) {
    const hab = f.habit, P = { root: f.root, spots: {} };
    if (hab === 'none') return P;
    const me = f.isMe;
    const put = (m, x, z) => { m.position.set(x, TABLE_Y, z); f.root.add(m); P.spots[m.uuid] = v3(x, TABLE_Y, z); return m; };
    if (hab === 'drink' || hab === 'both') {
      const prof = [[0.0, 0.0], [0.021, 0.0], [0.024, 0.004], [0.026, 0.062], [0.0238, 0.062], [0.0215, 0.01], [0.0, 0.01]];
      const glass = new THREE.Group();
      const gm = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 24), glassMat); gm.renderOrder = 4; glass.add(gm);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.0228, 0.0212, 1, 20), vodkaMat); liq.renderOrder = 3; glass.add(liq);
      P.glass = put(glass, me ? 0.34 : 0.24, me ? 0.52 : 0.5); P.glassLiq = liq; P.glassLevel = rand(0, 0.6);
      const bprof = [[0.0, 0.0], [0.036, 0.0], [0.039, 0.006], [0.039, 0.19], [0.033, 0.22], [0.016, 0.25], [0.0135, 0.27], [0.0135, 0.3], [0.0155, 0.305], [0.0155, 0.312], [0.0, 0.312]];
      const bottle = new THREE.Group();
      const bm = new THREE.Mesh(new THREE.LatheGeometry(bprof.map(([r, y]) => new THREE.Vector2(r, y)), 28), glassMat); bm.renderOrder = 4; bottle.add(bm);
      const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 24), vodkaMat); bl.renderOrder = 3; bottle.add(bl);
      const label = new THREE.Mesh(new THREE.CylinderGeometry(0.0396, 0.0396, 0.085, 28, 1, true), new THREE.MeshStandardMaterial({ map: tex(labelCanvas()), roughness: 0.8 }));
      label.position.y = 0.1; bottle.add(label);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0158, 0.0158, 0.02, 16), new THREE.MeshStandardMaterial({ color: 0x8a8a86, metalness: 1, roughness: 0.35 }));
      cap.position.y = 0.3; bottle.add(cap);
      for (const m of [bm, label, cap]) m.castShadow = true;
      // every prop stays inside the table's edge (radius 0.78 from the middle)
      P.bottle = put(bottle, me ? 0.6 : 0.36, me ? 0.76 : 0.6); P.bottleLiq = bl; P.bottleLevel = rand(0.35, 0.9); P.cap = cap;
      P.byaw = bottle.rotation.y = rand(0, 6.3);
    }
    if (hab === 'smoke' || hab === 'both') {
      const tray = new THREE.Group();
      P.trayOnly = f.look === 'grin'; // the grin keeps its cigarette in its teeth
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.016, 28), new THREE.MeshStandardMaterial({ color: 0x1a1a1c, metalness: 0.6, roughness: 0.35 }));
      dish.position.y = 0.008; dish.castShadow = true; tray.add(dish);
      const ash = new THREE.Mesh(new THREE.CircleGeometry(0.04, 20), new THREE.MeshStandardMaterial({ color: 0x3a3836, roughness: 1 }));
      ash.rotation.x = -Math.PI / 2; ash.position.y = 0.0165; tray.add(ash);
      for (let i = 0; i < 5; i++) {
        const b = makeCig(); b.scale.set(1, 1, rand(0.3, 0.55)); b.userData.ember.visible = false;
        b.position.set(Math.cos(i * 1.3) * 0.022, 0.019, Math.sin(i * 1.3) * 0.022); b.rotation.y = i * 1.3 + rand(-0.3, 0.3); tray.add(b);
      }
      P.tray = put(tray, me ? -0.4 : -0.3, me ? 0.55 : 0.55);
      const pack = new THREE.Mesh(new RoundedBoxGeometry(0.056, 0.022, 0.088, 2, 0.004), new THREE.MeshStandardMaterial({ map: tex(packCanvas()), roughness: 0.6 }));
      pack.castShadow = true;
      P.pack = put(pack, me ? -0.46 : -0.36, me ? 0.6 : 0.52); pack.position.y += 0.011; pack.rotation.y = rand(-0.6, 0.6);
      // the one being smoked lives between two fingers of the free hand
      if (!P.trayOnly) {
        P.cig = makeCig();
        P.cig.position.set(-0.004, -0.004, 0.052); P.cig.rotation.set(0.15, -0.35, 0);
        f.arms[1].flat.add(P.cig);
      }
    }
    return P;
  }

  function makeChair() {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color: 0x1a120c, roughness: 0.75 });
    const box = (w, h, d, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
    box(0.46, 0.04, 0.44, 0, 0.46, 0);
    for (const x of [-0.2, 0.2]) for (const z of [-0.19, 0.19]) box(0.035, 0.46, 0.035, x, 0.23, z);
    for (const x of [-0.2, 0.2]) box(0.04, 0.6, 0.035, x, 0.78, -0.2);
    box(0.44, 0.09, 0.03, 0, 1.02, -0.2);
    box(0.44, 0.05, 0.025, 0, 0.8, -0.2);
    return g;
  }

  /* ======================= seating ======================= */
  function seatAngles(n, meIndex) {
    // the angle of each seat around the table; you (if you play) sit nearest the camera at +z
    const base = Math.PI / 2;
    const others = { 1: [-Math.PI / 2], 2: [-Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62], 3: [Math.PI + 0.62, -Math.PI / 2, -0.62] };
    if (meIndex >= 0) return [base, ...(others[n - 1] || [])];
    const step = Math.PI * 2 / Math.max(2, n);
    return Array.from({ length: n }, (_, i) => base + step * i + (n === 2 ? Math.PI / 2 : step / 2));
  }

  let empties = [];
  function sync(state, me, extras) {
    S = state; ME = me; X = extras || {};
    if (!S) return;
    if (rooms) setRoom((S.settings && S.settings.map) || 'cellar');
    const lobby = S.phase === 'lobby';
    const mine = S.players.find(p => p.id === ME);
    const list = S.players.slice().sort((a, b) => mine ? ((a.seat - mine.seat + 4) % 4) - ((b.seat - mine.seat + 4) % 4) : a.seat - b.seat);
    const nEmpty = lobby ? Math.max(0, Math.min(4, Math.max(2, list.length + (list.length < 4 ? 1 : 0))) - list.length) : 0;
    const angles = seatAngles(list.length + nEmpty, mine ? 0 : -1);
    const seen = new Set();
    list.forEach((p, i) => {
      let f = figs.get(p.id);
      const lk = lookOf(p, f);
      let keepAngle = null;
      if (f && f.lookKey !== lk.key) { keepAngle = f.angle; removeFig(f); figs.delete(p.id); f = null; } // a new face: dress them again
      if (!f) { f = new Figure(p.id, lk, p.id === ME); f.angle = f.tangle = keepAngle ?? angles[i]; figs.set(p.id, f); }
      f.tangle = angles[i];
      f.p = p;
      f.gone = !!p.gone;
      if (p.fate === 'shot' && !f.dead) kill(f, true);
      if (p.fate !== 'shot' && f.dead && lobby) revive(f);
      syncPaper(f);
      seen.add(p.id);
    });
    for (const [id, f] of figs) if (!seen.has(id)) { removeFig(f); figs.delete(id); }
    if (house) house.sync(S);
    while (empties.length > nEmpty) scene.remove(empties.pop());
    while (empties.length < nEmpty) { const c = makeChair(); scene.add(c); empties.push(c); }
    empties.forEach((c, j) => { const a = angles[list.length + j]; c.position.set(Math.cos(a) * SEAT_R, 0, Math.sin(a) * SEAT_R); c.lookAt(0, 0, 0); });
  }

  function syncPaper(f) {
    const p = f.p, file = p.file;
    const lab = (X.labels && X.labels[p.id]) || {};
    const st = lab.stamp;
    const key = file ? `${file.name}|${file.size}|${st ? st[0] : ''}` : '';
    if (key === f.paperInfo) return;
    f.paperInfo = key;
    if (!file) { if (f.paper) f.paper.visible = false; return; }
    const c = paperCanvas(file, st && st[0], st && st[1] === 'calm');
    if (!f.paper) {
      const { tex: nt, field, w, h } = noiseField(128, 76);
      const u = { uBurn: { value: 0 }, uNoise: { value: nt } };
      const mat = new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -1 });
      mat.onBeforeCompile = sh => {
        sh.uniforms.uBurn = u.uBurn; sh.uniforms.uNoise = u.uNoise;
        sh.fragmentShader = 'uniform float uBurn;\nuniform sampler2D uNoise;\n' + sh.fragmentShader
          .replace('#include <map_fragment>', `#include <map_fragment>
            float bn = texture2D(uNoise, vec2(vMapUv.x, 1.0 - vMapUv.y)).r;
            if (uBurn > 0.0 && bn < uBurn) discard;
            float be = bn - uBurn;
            diffuseColor.rgb *= mix(0.06, 1.0, uBurn > 0.0 ? smoothstep(0.035, 0.13, be) : 1.0);`)
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            totalEmissiveRadiance += vec3(1.0, 0.42, 0.08) * (1.0 - smoothstep(0.0, 0.035, be)) * 5.0 * step(0.0001, uBurn);`);
      };
      mat.customProgramCacheKey = () => 'df-burn';
      f.paper = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.16), mat);
      f.paper.rotation.x = -Math.PI / 2;
      f.paper.receiveShadow = true;
      f.paperU = u; f.paperField = { field, w, h };
      scene.add(f.paper);
    } else {
      f.paper.material.map.image = c;
      f.paper.material.map.needsUpdate = true;
    }
    f.paper.visible = true;
  }

  // free what a figure put on the graphics card; the shared materials stay
  function disposeTree(o) {
    const keep = new Set([gloveMat, skinMat, nailMat, glassMat, vodkaMat, clothNormal, leatherNormal, hoseGeo]);
    o.traverse(m => {
      if (!m.isMesh && !m.isPoints) return;
      if (m.geometry && !keep.has(m.geometry)) m.geometry.dispose();
      for (const mat of [].concat(m.material || [])) {
        if (keep.has(mat)) continue;
        for (const k of ['map', 'alphaMap', 'bumpMap', 'emissiveMap', 'roughnessMap']) if (mat[k] && !keep.has(mat[k])) mat[k].dispose();
        mat.dispose();
      }
    });
  }
  function removeFig(f) {
    scene.remove(f.root);
    const parts = [f.root, ...f.poolParts, ...(f.hose || []), ...f.arms.flatMap(a => [a.up, a.fo, a.flat, a.elbowBall])];
    if (f.run) parts.push(f.run, f.floorPool);
    if (f.paper) parts.push(f.paper);
    if (f.ash) parts.push(f.ash);
    for (const m of parts) { scene.remove(m); disposeTree(m); }
    f.label.remove();
    for (const s of f.says || []) s.el.remove();
    if (f.act) f.act = null;
    if (gun.holder === f) release();
  }

  /* ======================= events ======================= */
  const holderId = () => {
    if (!S) return null;
    // the other games: the gun only comes out for whoever lost
    if (S.settings && S.settings.game && S.settings.game !== 'revolver') return S.exec && S.exec.how === 'gun' && S.phase === 'suspense' ? S.exec.id : null;
    if (S.phase === 'turn' || S.phase === 'suspense') return S.turnId;
    if (S.phase === 'aftermath' && !X.bangId) return S.turnId;
    return null;
  };
  function holdAnim(id, on) { const f = figs.get(id); if (f) { f.holdTarget = on ? 1 : 0; f.holdRamp = on ? HOLD_MS : 180; } }
  function holdProgress(id, p) { const f = figs.get(id); if (f) { f.hold = p; f.holdTarget = p; f.holdRamp = 0; } }
  function pull(id) { const f = figs.get(id); if (f) { f.holdTarget = 1; f.holdRamp = 120; } }
  function click(shooterId, targetId) {
    turnDrum(1);
    for (const id of [shooterId, targetId]) { const f = figs.get(id); if (f) { f.shut = 0.45; f.hold = 0; f.holdTarget = 0; f.snap.add(v3(0, 0, -0.05)); } }
    if (shooterId === ME || targetId === ME) shake = Math.max(shake, 0.35);
    flicker = 0.35;
    smokeAt(muzzleWorld(), 4);
  }
  function muzzleWorld() { return gun.muzzle.getWorldPosition(v3()); }
  function muzzleDir() { const a = gun.muzzle.getWorldPosition(v3()), b = gun.g.localToWorld(v3(0.1, 0.034, 0)); return a.sub(b).normalize(); }

  // the same shot looks the same at every table: its choices come from the seal, not from each screen's dice
  function seeded(str) {
    let h = 1779033703 ^ String(str).length;
    for (const c of String(str)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  function bang(shooterId, victimId, seed) {
    const v = figs.get(victimId), sh = figs.get(shooterId) || v;
    const roll = seeded(seed || Math.random());
    if (sh) { sh.hold = 0; sh.holdTarget = 0; }
    gun.flashT = 1; gun.kick = 1; turnDrum(1);
    const at = muzzleWorld(), dir = muzzleDir();
    smokeAt(at, 14);
    for (let i = 0; i < 24; i++) fire.add(spark(at, dir));
    shake = 1; aberr = 1; flicker = 0.8;
    swing.vx += dir.z * 1.4 + rand(-0.5, 0.5); swing.vz += -dir.x * 1.4 + rand(-0.5, 0.5);
    if (!v) return;
    const head = v.headWorld(), selfShot = shooterId === victimId;
    // where it went in: the mouth, or the face that looked down the barrel. That is where it keeps bleeding.
    const entry = selfShot && !v.isMe ? v.head.localToWorld(v.mouth.clone()) : head.clone().addScaledVector(dir, -0.09);
    v.wound = v.head.worldToLocal(entry.clone());
    if (v.isMe) { paintLens(); burstBlood(head.clone().addScaledVector(dir, 0.3), dir, true); }
    else burstBlood(head.clone().addScaledVector(dir, 0.06), dir);
    const local = v.head.worldToLocal(head.clone().addScaledVector(dir, 0.2)).sub(v.headC);
    v.bloodyMask(local, selfShot);
    startSoak(v, selfShot);
    // at that range a revolver round does not leave a head: it opens it
    if (!v.isMe && gore()) explodeHead(v, dir, selfShot);
    for (const f of figs.values()) if (f.crow) f.crow.userData.flap = 1.4;
    v.snapV = (v.snapV || v3()).copy(dir).multiplyScalar(7);
    // the barrel was in a mouth, or close enough to a face: the gun comes away bloody
    if (selfShot || (sh && sh.headWorld().distanceTo(head) < 1.25)) bloodyGun(selfShot);
    // sitting close, it reaches your face too
    if (ME && figs.get(ME) && !v.isMe && !mirrorOn && !dbgCam) { const d = camera.position.distanceTo(head); if (d < 1.8) spatterLens(head, Math.max(0.3, 1.5 - d * 0.7)); }
    // the table reacts: hands over faces, a scream caught in the throat; a betrayer may laugh
    for (const o of figs.values()) {
      if (o === v || o.isMe || o.dead) continue;
      if (o === sh && !selfShot) {
        if (roll() < 0.5) { o.laughT = 2.6; setTimeout(() => { voice(o, 'laugh'); say(o, Math.random() < 0.5 ? '(laughing)' : 'hahaha', 'soft'); }, 700); }
        else o.shock = rand(2.5, 3.5);
      } else if (roll() < 0.75) o.shock = 2.2 + roll() * 2;
    }
    // the ones sitting close wear some of it
    for (const o of figs.values()) {
      if (o === v || o.isMe || o.dead) continue;
      const d = o.headWorld().distanceTo(head);
      if (d < 1.5) spatterOn(o, head, Math.min(1, (1.5 - d) / 0.8));
    }
    // the chair goes back; what stood on the table goes over
    knockProps(v, dir);
    // most fall forward onto the table; some are thrown back, chair and all, onto the floor
    v.fall = !v.isMe && !reduced && (forceFall ? forceFall === 'back' : roll() < (selfShot ? 0.25 : 0.4)) ? 'back' : 'table';
    kill(v, false);
    if (victimId === ME) camState.deadT = 0;
    if (window.SFX && SFX.splat) setTimeout(() => SFX.splat(), 90);
  }

  // poison and the rope: no shot. The poisoned fall onto the table; the hanged hang.
  // the dead stop talking: whatever they were saying is cut off
  function hush(f) { if (f && f.says) { for (const s of f.says) s.el.remove(); f.says = []; } }
  function quietDeath(id, how, by, seed) {
    const v = figs.get(id);
    if (!v) return;
    const roll = seeded(seed || Math.random());
    if (house) house.die(id, how);
    hush(v);
    v.how = how;
    v.fall = how === 'rope' ? 'rope' : 'table';
    kill(v, false);
    if (how === 'poison') {
      // black froth at the mouth, a dark spill where the face lands
      v.bile = true;
      if (!v.isMe && !reduced) for (let i = 0; i < 26; i++) {
        const m = v.head.localToWorld(v.mouth.clone());
        blood.add({ x: m.x, y: m.y, z: m.z, vx: rand(-0.2, 0.2), vy: rand(-0.1, 0.3), vz: rand(-0.2, 0.2), t: 0, life: rand(0.6, 1.2), drag: 1, rise: -2.5,
          color: () => [0.12, 0.16, 0.06], alpha: k => 0.9 * (1 - k), size: () => rand(0.004, 0.009) });
      }
    }
    for (const o of figs.values()) { if (o === v || o.isMe || o.dead) continue; if (roll() < 0.8) o.shock = 2 + roll() * 2; }
    if (id === ME && how !== 'rope') camState.deadT = 0;
    if (id === ME && how === 'rope') camState.hangT = 0;
  }

  function kill(f, quiet) {
    f.dead = true; f.deadT = quiet ? 5 : 0; f.thud = !!quiet;
    if (quiet || !f.fall) f.fall = 'table';
    if (quiet) { f.lean = 0.92; f.headP = 1.15; }
    if (gun.holder === f) setTimeout(() => { if (gun.holder === f) { release(); dropGun(f); } }, quiet ? 0 : 140);
  }
  function revive(f) {
    if (house) house.forget(f.id);
    mendHead(f);
    f.rollD = undefined; f.offSide = 0; for (const a of f.arms || []) a.limp = null;
    f.how = null; f.bile = false;
    if (f.chair) { f.chair.rotation.set(0, 0, 0); f.chair.position.set(0, 0, 0); }
    for (const m of f.poolParts) m.visible = false;
    f.poolLobes = null; f.wound = null; f.soakOn = false;
    f.soak.visible = false; f.soakCanvas.getContext('2d').clearRect(0, 0, 256, 256); f.soakTex.needsUpdate = true;
    f.dead = false; f.poolR = 0; f.beats = undefined; f.lean = 0.24; f.snap.set(0, 0, 0); if (f.snapV) f.snapV.set(0, 0, 0); f.deadT = 0; f.maskDrips = null; f.runDir = null; f.runT = 0;
    if (f.run) f.run.visible = false;
    if (f.floorPool) f.floorPool.scale.setScalar(0.001);
    f.maskCanvas = maskCanvas(f.look); f.maskTex.image = f.maskCanvas; f.maskTex.needsUpdate = true;
    if (f.paperU) f.paperU.uBurn.value = 0;
    if (f.ash) f.ash.visible = false;
    f.burned = false;
    f.fall = undefined; f.tip = undefined; f.tipV = 0; f.poolY = undefined;
    f.seat.rotation.set(0, 0, 0); f.seat.position.set(0, 0, 0);
    if (f.props) {
      const P = f.props;
      if (P.fall) { for (const o of P.fall.objs) { o.m.position.copy(o.spot); o.m.quaternion.identity(); } if (P.bottle) P.bottle.rotation.y = P.byaw || 0; P.fall = null; }
      if (P.spill) { f.root.remove(P.spill); P.spill.geometry.dispose(); P.spill.material.alphaMap.dispose(); P.spill.material.dispose(); P.spill = null; }
      if (P.glass) { P.glassLevel = rand(0, 0.6); P.bottleLevel = rand(0.35, 0.9); }
    }
    if (f.isMe) { camState.deadT = -1; camState.hangT = -1; }
  }

  function burn(id) {
    const f = figs.get(id);
    if (!f || !f.paper || f.burned) return;
    f.burned = true;
    const light = fireLights.find(l => !l.userData.busy) || null;
    if (light) light.userData.busy = true;
    burns.push({ f, t: 0, dur: 3.8, light });
    if (window.SFX && SFX.burn) SFX.burn(3.8);
  }

  function reset() {
    if (house) house.reset();
    for (const f of figs.values()) revive(f);
    clearGibs();
    drops.length = 0; fire.list.length = 0; smoke.list.length = 0;
    decalCount = 0; decals.count = 0;
    for (const m of [...splatMeshes, ...floorSplats]) { m.count = 0; m.instanceMatrix.needsUpdate = true; }
    for (const l of fireLights) { l.intensity = 0; l.userData.busy = false; }
    burns.length = 0;
    release(); gun.dropped = false; cleanGun();
    camState.deadT = -1;
  }

  function haunt(ghostId, targetId) {
    const t = figs.get(targetId), gh = figs.get(ghostId);
    if (!t || !gh) return;
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.6, 1.8), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const ghost = gh.head.clone(true);
    ghost.traverse(o => { if (o.isMesh) o.material = mat; });
    scene.add(ghost);
    const at = t.headWorld();
    const out = v3(Math.cos(t.angle), 0, Math.sin(t.angle));
    ghost.position.copy(at).addScaledVector(out, 0.35).add(v3(0, 0.05, 0));
    ghost.lookAt(at.x, at.y, at.z);
    ghost.scale.setScalar(1.3);
    const t0 = performance.now();
    t.haunted = 2.6;
    const step = () => {
      const k = (performance.now() - t0) / 2600;
      if (k >= 1) { scene.remove(ghost); return; }
      mat.opacity = (k < 0.15 ? k / 0.15 : k > 0.75 ? (1 - k) / 0.25 : 1) * (0.22 + 0.08 * Math.sin(k * 70));
      ghost.position.y += 0.0006;
      requestAnimationFrame(step);
    };
    step();
  }

  /* ======================= blood, fire, smoke ======================= */
  const drops = [];
  let dropMesh = null;
  const splatMeshes = [], floorSplats = [];
  // your own blood on your eyes: painted once per death, shown through the last pass
  let lensCanvas = null, lensTex = null, lensDrips = [];
  function paintLens() {
    if (!lensCanvas) { lensCanvas = cnv(512, 512)[0]; lensTex = new THREE.CanvasTexture(lensCanvas); if (fxPass) fxPass.uniforms.tLens.value = lensTex; }
    const g = lensCanvas.getContext('2d');
    g.clearRect(0, 0, 512, 512);
    g.filter = 'blur(1.2px)';
    lensDrips = []; lensFade = 0;
    const side = Math.random() < 0.5 ? 1 : -1;
    for (let i = 0; i < 5; i++) {
      const x = 256 + side * rand(30, 250), y = rand(30, 360), r = rand(9, 30), a0 = rand(0, Math.PI * 2);
      // the fine spray thrown out one way from each hit
      for (let k = 0; k < 160; k++) {
        const a = a0 + rand(-1, 1), t = Math.pow(Math.random(), 1.7), d = r * (0.7 + t * 3.6);
        g.fillStyle = `rgba(${rand(110, 180) | 0},0,0,${rand(0.3, 0.9)})`;
        g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 0.4 + rand(0.3, 2.4) * (1 - t * 0.8), 0, Math.PI * 2); g.fill();
      }
      // the hit itself: a ragged stain pulled out the way it flew, with a few tails
      g.fillStyle = `rgba(${rand(110, 160) | 0},0,0,${rand(0.82, 0.95)})`;
      g.beginPath();
      const ph = rand(0, 6);
      for (let j = 0; j <= 48; j++) {
        const a = j / 48 * Math.PI * 2, rr = r * (0.8 + 0.16 * Math.sin(a * 3 + ph) + 0.08 * Math.sin(a * 7 + ph * 2)) * (1 + 0.6 * Math.max(0, Math.cos(a - a0)) ** 3);
        j ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      g.fill();
      for (let k = 0; k < 4; k++) {
        const a = a0 + rand(-0.5, 0.5), d = r * rand(1.4, 2.6), w = rand(1.5, 4);
        g.beginPath(); g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, w * rand(2, 4), w, a, 0, Math.PI * 2); g.fill();
      }
      if (r > 15) for (let k = 0; k < (r > 24 ? 2 : 1); k++) lensDrips.push({ x: x + rand(-r, r) * 0.5, y: y + r * 0.4, len: 0, max: rand(70, 280), w: rand(2.2, 4.8), sp: rand(90, 220) });
    }
    g.filter = 'none';
    lensTex.needsUpdate = true;
  }
  // somebody else's blood on your face: it runs, then you blink it away
  let lensFade = 0;
  function spatterLens(from, amount) {
    if (!lensCanvas) { lensCanvas = cnv(512, 512)[0]; lensTex = new THREE.CanvasTexture(lensCanvas); if (fxPass) fxPass.uniforms.tLens.value = lensTex; }
    const g = lensCanvas.getContext('2d');
    if (lensFade < 0.05) { g.clearRect(0, 0, 512, 512); lensDrips = []; }
    const p = from.clone().project(camera);
    const cx = Math.max(40, Math.min(472, (p.x + 1) / 2 * 512)), cy = Math.max(40, Math.min(472, (1 - p.y) / 2 * 512));
    g.filter = 'blur(0.8px)';
    for (let k = 0; k < 220 * amount; k++) {
      const a = rand(0, Math.PI * 2), d = Math.pow(Math.random(), 0.7) * 260 * amount, r = rand(0.5, 3.2) * (1 - d / 300) + 0.4;
      g.fillStyle = `rgba(${rand(110, 170) | 0},0,0,${rand(0.4, 0.95)})`;
      g.beginPath(); g.arc(cx + Math.cos(a) * d * 1.2, cy + Math.sin(a) * d * 0.8, r, 0, Math.PI * 2); g.fill();
    }
    for (let k = 0; k < 4 * amount; k++) {
      const x = cx + rand(-120, 120) * amount, y = cy + rand(-80, 80) * amount, r = rand(6, 16) * amount;
      g.fillStyle = `rgba(${rand(110, 150) | 0},0,0,.92)`; g.beginPath(); g.ellipse(x, y, r * rand(0.8, 1.5), r, rand(0, 3), 0, Math.PI * 2); g.fill();
      if (r > 8) lensDrips.push({ x, y: y + r * 0.4, len: 0, max: rand(50, 180), w: rand(2, 3.6), sp: rand(60, 140) });
    }
    g.filter = 'none';
    lensTex.needsUpdate = true;
    lensFade = 1;
  }
  // the drips run down while you fall
  function stepLens(dt) {
    if (!lensDrips.length) return;
    const g = lensCanvas.getContext('2d');
    g.strokeStyle = 'rgba(130,0,0,.95)'; g.fillStyle = 'rgba(130,0,0,.95)'; g.lineCap = 'round';
    let grew = false;
    for (const d of lensDrips) {
      if (d.len >= d.max) continue;
      const step = Math.min(d.max - d.len, dt * d.sp * (1 - d.len / d.max * 0.7));
      if (d.x0 === undefined) { d.x0 = d.x; d.ph = rand(0, 6); }
      const w = d.w * (1 - d.len / d.max * 0.55), nx = d.x0 + Math.sin((d.len + step) * 0.035 + d.ph) * 2.5;
      g.lineWidth = w; g.beginPath(); g.moveTo(d.x, d.y + d.len); d.len += step; g.lineTo(nx, d.y + d.len); g.stroke();
      d.x = nx; grew = true;
      if (d.len >= d.max) { g.beginPath(); g.ellipse(d.x, d.y + d.len + w * 0.3, w * 0.75, w, 0, 0, Math.PI * 2); g.fill(); }
    }
    if (grew) lensTex.needsUpdate = true; else lensDrips = [];
  }
  function burstBlood(at, dir, mine) {
    const n = reduced ? 60 : 640;
    for (let i = 0; i < n; i++) {
      const cone = Math.random() < 0.82 ? 0.45 : 1.2;
      const d = dir.clone().add(v3(rand(-cone, cone), rand(-cone * 0.5, cone), rand(-cone, cone))).normalize();
      const sp = rand(0.9, 4.4) * (Math.random() < 0.15 ? 0.4 : 1);
      drops.push({ x: at.x, y: at.y, z: at.z, vx: d.x * sp, vy: d.y * sp + rand(0, 1.0), vz: d.z * sp, t: 0, r: Math.random() < 0.8 ? rand(0.002, 0.006) : rand(0.007, 0.013) });
    }
    // a fine red mist hangs where the head was
    for (let i = 0; i < 90; i++) {
      const d = dir.clone().add(v3(rand(-0.6, 0.6), rand(-0.4, 0.5), rand(-0.6, 0.6))).normalize();
      smoke.add({ x: at.x, y: at.y, z: at.z, vx: d.x * rand(0.5, 3.2), vy: d.y * rand(0.3, 1.6), vz: d.z * rand(0.5, 3.2), t: 0, life: rand(0.4, 1.1), drag: 6, rise: -0.25,
        color: () => [0.24, 0.006, 0.012], alpha: k => 0.2 * (1 - k) * (1 - k), size: k => 0.012 + k * 0.07 });
    }
    // back-spatter from the entry side
    for (let i = 0; i < (mine ? 0 : 40); i++) {
      const d = dir.clone().multiplyScalar(-1).add(v3(rand(-0.5, 0.5), rand(-0.3, 0.5), rand(-0.5, 0.5))).normalize();
      const sp = rand(0.6, 2.2);
      drops.push({ x: at.x - dir.x * 0.08, y: at.y - dir.y * 0.08, z: at.z - dir.z * 0.08, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp, t: 0, r: rand(0.001, 0.003) });
    }
  }
  /* ---------- the head opens: skull, mask and what was inside go across the room ---------- */
  const gibs = [];
  let gibGeos = null, gibMats = null;
  const gore = () => { try { return localStorage.getItem('df_gore') !== 'off'; } catch { return true; } };
  function fleshTex() {
    const [c, g] = cnv(256, 256);
    g.fillStyle = '#3a0207'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 260; i++) blot(g, rand(0, 256), rand(0, 256), rand(4, 26), `rgba(${rand(90, 170) | 0},${rand(8, 30) | 0},${rand(14, 34) | 0},${rand(0.25, 0.6).toFixed(2)})`);
    // folds of something that should never be seen
    g.lineCap = 'round';
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = `rgba(${rand(160, 210) | 0},${rand(70, 110) | 0},${rand(80, 110) | 0},${rand(0.25, 0.5).toFixed(2)})`; g.lineWidth = rand(2, 6);
      let x = rand(0, 256), y = rand(0, 256); g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += rand(-18, 18); y += rand(-18, 18); g.lineTo(x, y); }
      g.stroke();
    }
    for (let i = 0; i < 60; i++) blot(g, rand(0, 256), rand(0, 256), rand(2, 8), 'rgba(20,0,2,.7)');
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }
  function gibStuff() {
    if (gibGeos) return;
    const rough = (detail, amt) => {
      const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const k = 1 + rand(-amt, amt); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
      g.computeVertexNormals(); return g;
    };
    gibGeos = { chunk: [rough(1, 0.35), rough(1, 0.45), rough(0, 0.3)], shard: [rough(0, 0.5), rough(0, 0.7)] };
    const ft = fleshTex();
    gibMats = {
      flesh: new THREE.MeshPhysicalMaterial({ map: ft, color: 0xffffff, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.1 }),
      brain: new THREE.MeshPhysicalMaterial({ map: ft, color: 0xd29a98, roughness: 0.4, clearcoat: 0.9, clearcoatRoughness: 0.2 }),
      bone: new THREE.MeshStandardMaterial({ color: 0xcfc2a4, roughness: 0.62 }),
      wetBone: new THREE.MeshPhysicalMaterial({ color: 0xb99c8a, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }),
      gore: new THREE.MeshPhysicalMaterial({ map: ft, color: 0xffffff, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }),
    };
  }
  // what is left on the neck: the jaw, a torn bowl of bone, wet inside, splinters standing up from the rim
  function headRuin(f) {
    const r = new THREE.Group(), C0 = f.headC;
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.093, 28, 10, 0, Math.PI * 2, Math.PI * 0.64, Math.PI * 0.36), f.maskMat);
    jaw.position.copy(C0); jaw.castShadow = true; r.add(jaw);
    // the torn wall: a band of the skull, its top edge ragged
    const band = new THREE.SphereGeometry(0.09, 30, 6, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.24);
    const bp = band.attributes.position, top = 0.09 * Math.cos(Math.PI * 0.42);
    for (let i = 0; i < bp.count; i++) {
      const y = bp.getY(i);
      if (y > top - 0.004) {
        const a = Math.atan2(bp.getZ(i), bp.getX(i));
        bp.setY(i, y - Math.abs(Math.sin(a * 7.3 + f.seed) * 0.024 + Math.sin(a * 17.1) * 0.012) - rand(0, 0.012));
      }
    }
    band.computeVertexNormals();
    const wall = new THREE.Mesh(band, gibMats.gore); wall.position.copy(C0); wall.castShadow = true; r.add(wall);
    // inside: dark, wet, still moving a little with the last beats
    const inner = new THREE.Mesh(new THREE.CircleGeometry(0.078, 24), gibMats.flesh);
    inner.rotation.x = -Math.PI / 2; inner.position.copy(C0).add(v3(0, top - 0.03, 0)); r.add(inner);
    const lump = new THREE.Mesh(gibGeos.chunk[0], gibMats.brain); lump.scale.set(0.045, 0.022, 0.04); lump.position.copy(C0).add(v3(rand(-0.02, 0.02), top - 0.022, rand(-0.02, 0.02))); r.add(lump);
    for (let i = 0; i < 9; i++) {
      const a = rand(0, Math.PI * 2), sh = new THREE.Mesh(gibGeos.shard[i % 2], i % 3 ? gibMats.bone : gibMats.wetBone);
      sh.scale.set(rand(0.006, 0.012), rand(0.016, 0.03), rand(0.004, 0.008));
      sh.position.copy(C0).add(v3(Math.cos(a) * 0.084, top - rand(0.01, 0.025), Math.sin(a) * 0.084));
      sh.rotation.set(rand(-0.5, 0.5), a, rand(-0.6, 0.6)); sh.castShadow = true; r.add(sh);
    }
    return r;
  }
  function explodeHead(f, dir, selfShot) {
    gibStuff();
    if (f.ruin) return;
    // everything that was the head goes; only the ruin stays
    f.headHidden = [];
    for (const c of f.head.children) if (c.visible) { c.visible = false; f.headHidden.push(c); }
    for (const p of f.pupils || []) if (p.m.visible) { p.m.visible = false; f.headHidden.push(p.m); }
    f.ruin = headRuin(f); f.head.add(f.ruin);
    if (f.hose) for (const m of f.hose) m.visible = false;
    f.exploded = true;
    const c = f.headWorld(), out = dir.clone().normalize();
    const spawn = (geo, mat, size, sp, wet) => {
      const m = new THREE.Mesh(geo, mat);
      m.scale.set(size * rand(0.7, 1.3), size * rand(0.5, 1.1), size * rand(0.7, 1.3));
      m.castShadow = true;
      const d = out.clone().add(v3(rand(-0.75, 0.75), rand(-0.15, 1.0), rand(-0.75, 0.75))).normalize();
      m.position.copy(c).addScaledVector(d, 0.03);
      m.rotation.set(rand(0, 6), rand(0, 6), rand(0, 6));
      scene.add(m);
      gibs.push({ m, v: d.multiplyScalar(sp * rand(0.6, 1.2)).add(v3(0, rand(0.6, 1.8), 0)), w: v3(rand(-18, 18), rand(-18, 18), rand(-18, 18)), r: size, wet, rest: false, hits: 0 });
    };
    const n = reduced ? 0.35 : 1;
    for (let i = 0; i < 16 * n; i++) spawn(gibGeos.chunk[i % 3], gibMats.flesh, rand(0.011, 0.026), rand(0.9, 2.6), true);
    for (let i = 0; i < 7 * n; i++) spawn(gibGeos.chunk[i % 3], gibMats.brain, rand(0.013, 0.028), rand(0.8, 2.2), true);
    for (let i = 0; i < 18 * n; i++) spawn(gibGeos.shard[i % 2], i % 2 ? gibMats.bone : gibMats.wetBone, rand(0.008, 0.02), rand(1.2, 3.2), i % 2 === 0);
    // the mask (or the face) breaks into pieces you can still recognise
    if (f.maskMat) for (let i = 0; i < 8 * n; i++) spawn(gibGeos.shard[i % 2], f.maskMat, rand(0.018, 0.032), rand(1.0, 2.8), false);
    // and a second, heavier wave of blood: the open skull empties
    for (let i = 0; i < (reduced ? 60 : 520); i++) {
      const d = out.clone().add(v3(rand(-0.9, 0.9), rand(-0.1, 1.3), rand(-0.9, 0.9))).normalize(), sp = rand(0.6, 3.6);
      drops.push({ x: c.x, y: c.y + 0.04, z: c.z, vx: d.x * sp, vy: d.y * sp + rand(0.3, 1.4), vz: d.z * sp, t: 0, r: Math.random() < 0.7 ? rand(0.003, 0.007) : rand(0.008, 0.016) });
    }
    // a red cloud hangs there for a breath
    for (let i = 0; i < 40; i++) {
      const d = v3(rand(-1, 1), rand(-0.2, 1), rand(-1, 1)).normalize();
      smoke.add({ x: c.x, y: c.y + 0.03, z: c.z, vx: d.x * rand(0.2, 1.4), vy: d.y * rand(0.2, 0.9), vz: d.z * rand(0.2, 1.4), t: 0, life: rand(0.9, 2.0), drag: 4, rise: -0.06,
        color: () => [0.2, 0.006, 0.012], alpha: k => 0.14 * (1 - k) * Math.min(1, k * 8), size: k => 0.02 + k * 0.1 });
    }
    // the heart keeps going a while: the neck pumps, higher and longer than a wound
    f.beats = 0; f.pulseT = 0.35; f.neckPump = true;
    void selfShot;
  }
  function stepGibs(dt) {
    for (const g of gibs) {
      if (g.rest) continue;
      g.v.y -= 9.8 * dt;
      const p = g.m.position;
      p.addScaledVector(g.v, dt);
      g.m.rotation.x += g.w.x * dt; g.m.rotation.y += g.w.y * dt; g.m.rotation.z += g.w.z * dt;
      const onTable = Math.hypot(p.x, p.z) < TABLE_R, floor = onTable ? TABLE_Y : 0;
      if (p.y - g.r * 0.6 <= floor && g.v.y < 0 && (onTable ? p.y > TABLE_Y - 0.05 : true)) {
        p.y = floor + g.r * 0.6;
        // a wet piece lands with a slap and leaves itself on the wood
        if (g.wet && g.hits < 2) splatAt(p.x, floor, p.z, g.v.x, g.v.z, g.r * (g.hits ? 0.6 : 1.2));
        g.hits++;
        const bounce = g.wet ? 0.12 : 0.34;
        g.v.y = -g.v.y * bounce; g.v.x *= g.wet ? 0.35 : 0.6; g.v.z *= g.wet ? 0.35 : 0.6; g.w.multiplyScalar(0.5);
        if (Math.abs(g.v.y) < 0.25 && Math.hypot(g.v.x, g.v.z) < 0.15) { g.rest = true; g.v.set(0, 0, 0); }
      }
      if (p.y < -1) g.rest = true;
    }
  }
  function clearGibs() {
    for (const g of gibs) scene.remove(g.m);
    gibs.length = 0;
  }
  function mendHead(f) {
    if (!f.ruin) return;
    f.head.remove(f.ruin);
    f.ruin.traverse(o => { if (o.geometry && o.geometry !== gibGeos.chunk[0] && !gibGeos.shard.includes(o.geometry)) o.geometry.dispose(); });
    for (const c of f.headHidden || []) c.visible = true;
    if (f.hose) for (const m of f.hose) m.visible = true;
    f.ruin = null; f.headHidden = null; f.exploded = false; f.neckPump = false;
  }
  function splatTex() {
    const [c, g] = cnv(256, 256);
    g.fillStyle = '#fff'; g.strokeStyle = '#fff';
    const cx = 96, cy = 128;
    g.beginPath();
    for (let i = 0; i <= 30; i++) {
      const a = i / 30 * Math.PI * 2, r = 34 + rand(-9, 9) + Math.sin(a * 5) * 6;
      const x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.fill();
    for (let i = 0; i < 8; i++) {
      const a = rand(-0.45, 0.45), d = rand(48, 118), r = rand(2.5, 10);
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
      g.lineWidth = r * 0.65; line(g, cx + Math.cos(a) * 26, cy + Math.sin(a) * 26, x, y);
      g.beginPath(); g.ellipse(x, y, r * 1.7, r, a, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 26; i++) { const a = rand(-1.2, 1.2), d = rand(40, 125); g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rand(0.8, 3.5), 0, Math.PI * 2); g.fill(); }
    return new THREE.CanvasTexture(c);
  }
  const splatCol = new THREE.Color();
  const _m4 = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _s3 = v3(), _p3 = v3(), _d3 = v3(), _zAxis = v3(0, 0, 1);
  // a drop lands: a splatter whose tails point the way it was flying
  function splatAt(x, y, z, vx, vz, r) {
    const set = y > 0.1 ? splatMeshes : floorSplats;
    const m = set[(Math.random() * set.length) | 0];
    if (!m || m.count >= m.instanceMatrix.count) return;
    const hs = Math.hypot(vx, vz), size = r * rand(4.5, 9);
    _q4.setFromAxisAngle(UP, Math.atan2(-vz, vx)).multiply(new THREE.Quaternion().setFromAxisAngle(v3(1, 0, 0), -Math.PI / 2));
    _m4.compose(_p3.set(x, y + 0.0012 + m.count * 0.0000015, z), _q4, _s3.set(size * (1 + Math.min(1.5, hs * 0.25)), size, 1));
    // fresh blood is bright where it is thin, near black where it pooled thick
    const fresh = Math.random();
    splatCol.setRGB(0.19 + fresh * 0.2, 0.006 + fresh * 0.014, 0.018 + fresh * 0.026, THREE.SRGBColorSpace);
    if (y < 0.1) splatCol.multiplyScalar(0.7);
    m.setColorAt(m.count, splatCol);
    m.setMatrixAt(m.count++, _m4);
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }
  function stepDrops(dt) {
    for (let i = drops.length - 1; i >= 0; i--) {
      const p = drops[i];
      p.t += dt; p.vy -= 9.8 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const r = Math.hypot(p.x, p.z);
      if (p.y <= TABLE_Y + 0.002 && r < TABLE_R && p.vy < 0) { splatAt(p.x, TABLE_Y, p.z, p.vx, p.vz, p.r); drops.splice(i, 1); continue; }
      if (p.y <= 0.002) { splatAt(p.x, 0, p.z, p.vx, p.vz, p.r); if (p.drip && window.SFX && SFX.drip) SFX.drip(); drops.splice(i, 1); continue; }
      if (p.t > 4) drops.splice(i, 1);
    }
    let n = 0;
    for (const p of drops) {
      if (n >= dropMesh.instanceMatrix.count) break;
      _d3.set(p.vx, p.vy, p.vz);
      const sp = _d3.length();
      _q4.setFromUnitVectors(_zAxis, _d3.normalize());
      dropMesh.setMatrixAt(n++, _m4.compose(_p3.set(p.x, p.y, p.z), _q4, _s3.set(p.r, p.r, p.r * (1 + Math.min(7, sp * 0.9)))));
    }
    dropMesh.count = n;
    dropMesh.instanceMatrix.needsUpdate = true;
  }
  // A dead arm has no muscle left: the hand is a weight on the end of two bones. It falls, lands on the wood or
  // the floor, drags, and now and then one slips over the edge and swings there until it is still.
  function deadRoll(f, dt) {
    if (f.rollD === undefined) { f.rollD = 0; f.rollV = (f.offSide || 1) * rand(0.6, 1.4); f.rollT = (f.offSide || 1) * rand(0.14, 0.3); }
    f.rollV += ((f.rollT - f.rollD) * 40 - f.rollV * 5) * dt;
    f.rollD += f.rollV * dt;
    return f.rollD;
  }
  function limpHand(f, arm, target, shoulder, side, dt) {
    if (!arm.limp) {
      if (!f.offSide) f.offSide = Math.random() < 0.5 ? -1 : 1;
      arm.limp = { v: v3(rand(-0.4, 0.4), rand(0, 0.6), rand(-0.4, 0.4)).add(f.snapV ? f.snapV.clone().multiplyScalar(0.12) : v3()), off: f.fall !== 'back' && side === f.offSide && Math.random() < 0.45 };
    }
    const Lm = arm.limp, h = arm.hand, reach = L1 + L2 - 0.005;
    // where it comes to rest: where it was going, or hanging off the edge under the shoulder
    const want = Lm.off ? shoulder.clone().add(v3(0, -reach, 0)) : target;
    Lm.v.addScaledVector(want.clone().sub(h), (Lm.off ? 4 : 14) * dt);
    Lm.v.y -= 9.8 * dt * 0.6;
    Lm.v.multiplyScalar(Math.exp(-(Lm.off ? 1.6 : 5) * dt));
    h.addScaledVector(Lm.v, dt);
    // the bones only reach so far: past that, it swings on them like a pendulum
    const d = h.clone().sub(shoulder), len = d.length();
    if (len > reach) { d.multiplyScalar(reach / len); h.copy(shoulder).add(d); const n = d.normalize(); Lm.v.addScaledVector(n, -Lm.v.dot(n)); }
    // the table top and the floor hold it up; resting there it drags, it does not slide on ice
    const onT = Math.hypot(h.x, h.z) < TABLE_R - 0.01 && !Lm.off;
    const floor = onT ? TABLE_Y + 0.02 : 0.03;
    if (h.y < floor && (onT ? h.y > TABLE_Y - 0.08 : true)) {
      h.y = floor;
      Lm.v.y = Math.max(0, -Lm.v.y * 0.15); Lm.v.x *= Math.exp(-14 * dt); Lm.v.z *= Math.exp(-14 * dt);
    }
    // a twitch runs down the arm once or twice
    if (f.twitch > 0.15) Lm.v.add(v3(rand(-0.3, 0.3), rand(0.2, 0.5), rand(-0.3, 0.3)));
  }
  // the pool reaches the edge of the table, then it drips to the floor
  function stepRun(f, dt) {
    if (!f.poolAt || !f.runDir || f.poolY !== undefined) return; // on the floor it has nowhere to run
    f.runT += dt;
    if (!f.run) {
      f.run = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x46020b, roughness: 0.06, envMapIntensity: 1.2, transparent: true, alphaMap: blobTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
      f.floorPool = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: 0x3a0109, roughness: 0.08, envMapIntensity: 1.2, transparent: true, alphaMap: blobTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      f.floorPool.rotation.x = -Math.PI / 2; f.floorPool.scale.setScalar(0.001);
      scene.add(f.run, f.floorPool);
    }
    const start = Math.hypot(f.poolAt.x, f.poolAt.z), toEdge = Math.max(0, TABLE_R - start);
    const k = Math.max(0, Math.min(1, (f.runT - 2.5) / 5));
    const len = toEdge * k + 0.001;
    const mid = f.poolAt.clone().setY(TABLE_Y + 0.0022).addScaledVector(f.runDir, len / 2);
    f.run.position.copy(mid);
    f.run.quaternion.setFromAxisAngle(UP, Math.atan2(-f.runDir.z, f.runDir.x)).multiply(new THREE.Quaternion().setFromAxisAngle(v3(1, 0, 0), -Math.PI / 2));
    f.run.scale.set(len, 0.045, 1);
    f.run.visible = true;
    if (k >= 1) {
      const edge = v3(f.runDir.x * (TABLE_R + 0.005), TABLE_Y - 0.01, f.runDir.z * (TABLE_R + 0.005));
      f.dripT = (f.dripT || 0) - dt;
      const rate = Math.max(0.25, 0.3 + (f.runT - 7.5) * 0.06);
      if (f.dripT <= 0 && f.runT < 40) { f.dripT = rand(rate, rate * 2); drops.push({ x: edge.x, y: edge.y, z: edge.z, vx: f.runDir.x * 0.05, vy: 0, vz: f.runDir.z * 0.05, t: 0, r: rand(0.003, 0.005), drip: true }); }
      const fr = Math.min(1, (f.runT - 7.5) / 20);
      f.floorPool.position.set(edge.x + f.runDir.x * 0.02, 0.002, edge.z + f.runDir.z * 0.02);
      f.floorPool.scale.set(0.01 + fr * 0.16, 0.01 + fr * 0.12, 1);
    }
  }
  // the heart does not know yet: it keeps pushing blood out of the wound, weaker each beat
  function stepPulse(f, dt) {
    const max = f.neckPump ? 11 : 7;
    if (reduced || f.beats === undefined || f.beats >= max || (!f.poolAt && !f.neckPump)) return;
    f.pulseT -= dt;
    if (f.pulseT > 0) return;
    f.beats++; f.pulseT = 0.62 + f.beats * 0.1;
    const pump = f.neckPump;
    const w = pump ? f.head.localToWorld(f.headC.clone().add(v3(0, 0.03, 0))) : f.head.localToWorld((f.wound || f.temple).clone());
    const out = pump ? f.head.localToWorld(f.headC.clone().add(v3(0, 1, 0))).sub(f.headWorld()).normalize() : w.clone().sub(f.headWorld()).setY(0).normalize();
    const k = 1 - f.beats / (max + 1);
    for (let i = 0; i < (pump ? 44 : 26) * k + 6; i++) {
      const d = out.clone().add(v3(rand(-0.35, 0.35), pump ? rand(-0.1, 0.3) : rand(0.3, 0.9), rand(-0.35, 0.35))).normalize(), sp = rand(0.5, pump ? 2.3 : 1.7) * k;
      drops.push({ x: w.x, y: w.y, z: w.z, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp, t: 0, r: rand(0.002, 0.005) });
    }
    if (window.SFX && SFX.drip && f.beats < 4) SFX.drip();
  }
  // A pool is several lobes, each spreading at its own pace: it creeps out unevenly, wet and glossy, darker where it is deep.
  function startPool(f) {
    if (!f.poolParts.length) {
      const cols = [0x40020a, 0x4a030c, 0x380108, 0x45020a, 0x1e0103];
      for (let i = 0; i < 5; i++) {
        const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshPhysicalMaterial({
          color: cols[i], roughness: i === 4 ? 0.22 : 0.1, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3,
          transparent: true, alphaMap: blobTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 - i, polygonOffsetUnits: -2 - i }));
        m.rotation.x = -Math.PI / 2; m.renderOrder = 1 + i; m.receiveShadow = true; scene.add(m); f.poolParts.push(m);
      }
    }
    const lobes = [[-0.07, 0, 0.19, 0.15, 2.0], [-0.16, 0.03, 0.13, 0.1, 3.5], [-0.05, 0.13, 0.11, 0.08, 4.5], [0.03, -0.11, 0.09, 0.07, 6], [-0.1, 0.0, 0.085, 0.065, 8]];
    f.poolLobes = lobes.map(([a, b, rx, ry, tau]) => ({ a: a * rand(0.7, 1.3), b: b * rand(0.6, 1.4), rx: rx * rand(0.85, 1.15), ry: ry * rand(0.85, 1.15), tau, rot: rand(0, 6.3) }));
    f.poolT = 0;
    // poison: what comes up is black-green, and there is less of it
    const bile = [0x0e1406, 0x141c08, 0x0a0f04, 0x121a07, 0x050703], blood = [0x40020a, 0x4a030c, 0x380108, 0x45020a, 0x1e0103];
    f.poolParts.forEach((m, i) => m.material.color.setHex((f.bile ? bile : blood)[i]));
    if (f.bile) for (const l of f.poolLobes) { l.rx *= 0.45; l.ry *= 0.45; l.a *= 0.5; l.b *= 0.5; }
    for (const m of f.poolParts) { m.visible = true; m.scale.setScalar(0.001); }
  }
  function stepPool(f, dt) {
    if (!f.poolLobes || !f.poolAt) return;
    f.poolT += dt;
    const perp = v3(-f.runDir.z, 0, f.runDir.x);
    f.poolLobes.forEach((l, i) => {
      const m = f.poolParts[i], k = 1 - Math.exp(-f.poolT / l.tau);
      m.position.set(f.poolAt.x + f.runDir.x * l.a + perp.x * l.b, (f.poolY ?? TABLE_Y + 0.002) + i * 0.0003, f.poolAt.z + f.runDir.z * l.a + perp.z * l.b);
      m.scale.set(0.01 + l.rx * k, 0.01 + l.ry * k, 1);
      m.rotation.z = l.rot;
    });
  }
  // blood runs from the neck down the front of the coat and soaks in
  function startSoak(f, mouth) {
    if (f.isMe || reduced) return;
    f.soakCanvas.getContext('2d').clearRect(0, 0, 256, 256);
    f.soak.visible = true; f.soakOn = true; f.soakT = 0; f.soakTick = 0;
    f.soakStreams = Array.from({ length: mouth ? 12 : 8 }, () => ({ x: 128 + rand(-48, 48), y: rand(28, 50), len: 0, max: rand(50, 175), w: rand(3, 10), speed: rand(14, 42) }));
  }
  function stepSoak(f, dt) {
    if (!f.soakOn) return;
    f.soakT += dt;
    if (f.soakT > 18) return;
    const g = f.soakCanvas.getContext('2d');
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineCap = 'round';
    for (const s of f.soakStreams) {
      if (s.len >= s.max) continue;
      g.lineWidth = s.w * (1 - s.len / s.max * 0.45);
      if (s.x0 === undefined) { s.x0 = s.x; s.ph = rand(0, 6); }
      g.beginPath(); g.moveTo(s.x, s.y + s.len); s.len += dt * s.speed * (1 - s.len / s.max * 0.6); s.x = s.x0 + Math.sin(s.len * 0.05 + s.ph) * 2; g.lineTo(s.x, s.y + s.len); g.stroke();
    }
    // the stain at the collar keeps spreading as the cloth drinks it
    const r = Math.min(64, 10 + f.soakT * 7);
    const gr = g.createRadialGradient(128, 36, 0, 128, 36, r);
    gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(128, 36, r * 1.3, r, 0, 0, Math.PI * 2); g.fill();
    f.soakTick += dt;
    if (f.soakTick > 0.15) { f.soakTick = 0; f.soakTex.needsUpdate = true; }
  }
  // the blood on the mask keeps running for a while
  function stepMaskDrips(f, dt) {
    f.maskDripT = (f.maskDripT || 0) + dt;
    if (f.maskDripT > 9 || reduced) return;
    const g = f.maskCanvas.getContext('2d');
    let grew = false;
    for (const d of f.maskDrips) {
      if (d.len >= d.max) continue;
      const step = dt * d.speed;
      g.strokeStyle = 'rgba(92,4,10,.95)'; g.lineCap = 'round'; g.lineWidth = d.w;
      if (d.x0 === undefined) { d.x0 = d.x; d.ph = rand(0, 6); }
      g.beginPath(); g.moveTo(d.x, d.y + d.len); d.len += step; d.x = d.x0 + Math.sin(d.len * 0.04 + d.ph) * 2.2; g.lineTo(d.x, d.y + d.len); g.stroke();
      grew = true;
    }
    f.maskTick = (f.maskTick || 0) + dt;
    if (grew && f.maskTick > 0.12) { f.maskTick = 0; f.maskTex.needsUpdate = true; }
  }
  function spark(at, dir) {
    const d = dir.clone().add(v3(rand(-0.4, 0.4), rand(-0.4, 0.4), rand(-0.4, 0.4))).normalize();
    const sp = rand(2, 6);
    return { x: at.x, y: at.y, z: at.z, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp, t: 0, life: rand(0.1, 0.3), drag: 3, rise: 0,
      color: () => [1, 0.7, 0.3], alpha: k => 1 - k, size: () => 0.012 };
  }
  function smokeAt(at, n) {
    if (reduced) return;
    for (let i = 0; i < n; i++) smoke.add({ x: at.x, y: at.y, z: at.z, vx: rand(-0.1, 0.1), vy: rand(0.05, 0.25), vz: rand(-0.1, 0.1), t: 0, life: rand(1.2, 2.4), drag: 1, rise: 0.12,
      color: () => [0.18, 0.17, 0.16], alpha: k => 0.28 * (1 - k), size: k => 0.05 + k * 0.25 });
  }
  function addDecal(x, z, r, y = TABLE_Y + 0.0015) {
    if (decalCount >= decals.instanceMatrix.count) return;
    const m = new THREE.Matrix4().compose(v3(x, y + decalCount * 0.000002, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, rand(0, 6.3))), v3(r * rand(1, 1.8), r, 1));
    decals.setMatrixAt(decalCount++, m);
    decals.count = decalCount;
    decals.instanceMatrix.needsUpdate = true;
  }

  function stepFX(dt) {
    // drops fall in real time even when the frames come slowly (a weak laptop must not see blood hang in the air)
    let left = Math.min(0.3, realDt);
    while (left > 1e-4) { const h = Math.min(0.05, left); stepDrops(h); stepGibs(h); left -= h; }
    const drift = (p, dt) => {
      const k = Math.exp(-(p.drag || 0) * dt);
      p.vx *= k; p.vy *= k; p.vz *= k; p.vy += (p.rise || 0) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      return true;
    };
    fire.step(dt, drift);
    smoke.step(dt, drift);
    // burning sheets
    for (let i = burns.length - 1; i >= 0; i--) {
      const b = burns[i], f = b.f;
      b.t += dt;
      const k = b.t / b.dur;
      f.paperU.uBurn.value = Math.min(1.2, k * 1.12);
      const { field, w, h } = f.paperField, t = f.paperU.uBurn.value;
      let hot = 0;
      for (let s = 0; s < 80; s++) {
        const j = (Math.random() * field.length) | 0, e = field[j] - t;
        if (e < 0 || e > 0.05) continue;
        hot++;
        const u = (j % w) / w, vv = Math.floor(j / w) / h;
        const p = f.paper.localToWorld(v3((u - 0.5) * 0.27, (0.5 - vv) * 0.16, 0.002));
        if (Math.random() < 0.7) fire.add({ x: p.x, y: p.y, z: p.z, vx: rand(-0.03, 0.03), vy: rand(0.12, 0.3), vz: rand(-0.03, 0.03), t: 0, life: rand(0.35, 0.8), drag: 0.5, rise: 0.25,
          color: k2 => (k2 < 0.3 ? [1, 0.78, 0.4] : k2 < 0.65 ? [1, 0.42, 0.1] : [0.6, 0.12, 0.03]), alpha: k2 => 0.85 * (1 - k2), size: k2 => 0.05 * (1 - k2 * 0.6) });
        if (Math.random() < 0.14) fire.add({ x: p.x, y: p.y, z: p.z, vx: rand(-0.08, 0.08), vy: rand(0.2, 0.5), vz: rand(-0.08, 0.08), t: 0, life: rand(1, 2.4), drag: 0.3, rise: 0.05,
          color: () => [1, 0.6, 0.2], alpha: k2 => (1 - k2) * rand(0.5, 1), size: () => 0.006 });
        if (Math.random() < 0.1) smoke.add({ x: p.x, y: p.y + 0.05, z: p.z, vx: rand(-0.03, 0.03), vy: rand(0.1, 0.2), vz: rand(-0.03, 0.03), t: 0, life: rand(1.8, 3), drag: 0.4, rise: 0.06,
          color: () => [0.1, 0.09, 0.08], alpha: k2 => 0.35 * (1 - k2), size: k2 => 0.06 + k2 * 0.3 });
      }
      const pc = f.paper.getWorldPosition(v3());
      if (b.light) {
        b.light.position.set(pc.x, pc.y + 0.12, pc.z);
        b.light.intensity = Math.min(4, hot * 0.18) * rand(0.75, 1.25);
      }
      if (t >= 1.15) {
        if (b.light) { b.light.intensity = 0; b.light.userData.busy = false; }
        burns.splice(i, 1);
        if (!f.ash) {
          f.ash = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), new THREE.MeshStandardMaterial({ color: 0x0c0b0a, roughness: 1, transparent: true, alphaMap: blobTex(), polygonOffset: true, polygonOffsetFactor: -1 }));
          f.ash.rotation.x = -Math.PI / 2;
          f.ash.scale.set(1, 0.6, 1);
          scene.add(f.ash);
        }
        f.ash.position.copy(pc).setY(TABLE_Y + 0.001);
        f.ash.visible = true;
      }
    }
  }

  /* ======================= posing, every frame ======================= */
  function ik(S0, T, l1, l2, pole) {
    const d = T.clone().sub(S0);
    let dist = d.length() || 1e-4;
    const dir = d.clone().divideScalar(dist);
    dist = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(l1 + l2 - 0.005, dist));
    const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
    const hgt = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const p = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    const E = S0.clone().addScaledVector(dir, a).addScaledVector(p, hgt);
    const H = S0.clone().addScaledVector(dir, dist);
    return { E, H };
  }
  function placeLimb(mesh, A, B) {
    mesh.position.copy(A).add(B).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize());
  }
  function basisQuat(x, y) {
    const X = x.clone().normalize();
    const Z = new THREE.Vector3().crossVectors(X, y).normalize();
    const Y = new THREE.Vector3().crossVectors(Z, X).normalize();
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  }

  function release() {
    if (gun.holder) {
      gun.pos.copy(gun.g.position);
      const fwd = v3(1, 0, 0).applyQuaternion(gun.g.quaternion);
      gun.yaw = Math.atan2(-fwd.z, fwd.x);
    }
    gun.holder = null;
  }
  function dropGun(f) {
    const out = v3(Math.cos(f.angle), 0, Math.sin(f.angle));
    gun.target.set(out.x * 0.45 + rand(-0.06, 0.06), TABLE_Y + 0.016, out.z * 0.45 + rand(-0.06, 0.06));
    gun.tyaw = rand(0, 6.3);
    gun.dropped = true;
  }

  /* ======================= habits, fear, voices ======================= */
  let mirrorOn = false;
  const sm = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const lerpV = (a, b, k) => a.clone().lerp(b, sm(k));
  function handBasis(z, y) {
    const Z = z.clone().normalize(), Y = y.clone().addScaledVector(Z, -y.dot(Z)).normalize(), Xv = new THREE.Vector3().crossVectors(Y, Z);
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xv, Y, Z));
  }
  // smooth shaking: the same at 30 or 240 frames a second
  const tremor = (f, now, amp) => v3(Math.sin(now * 31 + f.seed) + Math.sin(now * 17.3 + f.seed * 2) * 0.6, Math.sin(now * 27 + f.seed * 3) + Math.sin(now * 13.1) * 0.5, Math.sin(now * 35 + f.seed * 5)).multiplyScalar(amp);
  const camAxes = () => { const q = camera.quaternion; return { R: v3(1, 0, 0).applyQuaternion(q), U: v3(0, 1, 0).applyQuaternion(q), F: v3(0, 0, -1).applyQuaternion(q) }; };

  const LINES = {
    gasp: ['oh—', 'oh god', 'no. no no no', 'wait—', 'oh no', 'please—'],
    plead: ['please', 'not me', 'i have a family', 'put it down', 'please. please.', "i don't want to die", 'it was just a file', 'mama', "i'm sorry", "don't", 'look at me. please'],
    relief: ['oh god. oh god.', '(sobbing)', "i can't. i can't.", 'it clicked', '(shaking)'],
    self: ['forgive me', 'come on. come on.', 'please be empty', '(praying)', "i'm sorry"]
  };
  function say(f, text, cls = '') {
    if (!f || f.isMe || !labelLayer) return;
    f.says = f.says || [];
    while (f.says.length > 1) f.says.shift().el.remove();
    const el = document.createElement('div');
    el.className = 'sc3-say' + (cls ? ' ' + cls : '');
    el.textContent = text;
    labelLayer.appendChild(el);
    f.says.push({ el, t: 0 });
  }
  const voiceOf = f => ({ f0: f.vpitch || (f.vpitch = 98 + (f.seed % 1) * 70), muffled: ['officer', 'plague', 'gp5', 'sack', 'bandage'].includes(f.look), pan: f.pan || 0 });
  function voice(f, kind) { if (window.SFX && SFX.voice && !f.isMe) SFX.voice(kind, voiceOf(f)); }

  // someone just looked down the barrel
  function onTargeted(f, shock) {
    // how they break is the same on every screen at the table
    const r = seeded(`${S && S.gun ? S.gun.seal + S.gun.pulls : ''}|${f.id}|${S ? S.turnId : ''}|${shock ? 's' : 'a'}`);
    f.panic = shock ? (r() < 0.7 ? 1 : 2) : Math.floor(r() * 3);
    f.away = r() < 0.5 ? -1 : 1;
    f.sobT = rand(1.2, 2.2); f.pleadT = rand(2.4, 4); f.noT = 0.9;
    f.heave = 1;
    if (f.act) endAct(f);
    voice(f, 'gasp');
    say(f, LINES.gasp[(r() * LINES.gasp.length) | 0]);
  }
  function stepFear(f, dt) {
    if (f.fear < 0.5 || f.dead) return;
    f.noT = Math.max(0, (f.noT || 0) - dt);
    f.sobT -= dt; f.pleadT -= dt;
    if (f.sobT <= 0) { f.sobT = rand(0.9, 2.1); f.heave = 1; if (Math.random() < 0.7) voice(f, 'sob'); }
    if (f.pleadT <= 0 && f.targetedNow) {
      f.pleadT = rand(3.2, 5.5); f.noT = Math.random() < 0.5 ? 0.8 : 0;
      say(f, LINES.plead[(Math.random() * LINES.plead.length) | 0]);
      voice(f, Math.random() < 0.5 ? 'plead' : 'whimper');
    }
  }
  // the hands go up, or over the face, or one held out against the barrel
  function fearHands(f, fwd, right, now) {
    const tr = () => tremor(f, now + rand(0, 0.001), 0.0035 + f.fear * 0.003);
    if (f.isMe && !mirrorOn) {
      const { R, U, F } = camAxes();
      const base = camera.position.clone().addScaledVector(F, 0.44).addScaledVector(U, -0.13 + Math.sin(now * 2.6) * 0.006);
      const q = handBasis(U.clone().addScaledVector(F, 0.35), F.clone().negate());
      return { L: base.clone().addScaledVector(R, -0.21).add(tr()), R: base.clone().addScaledVector(R, 0.21).add(tr()), qL: q, qR: q };
    }
    if (f.panic === 1) {
      const q = handBasis(UP.clone().addScaledVector(fwd, 0.2), fwd);
      return { L: f.head.localToWorld(v3(0.045, 0.04, 0.1)).add(tr()), R: f.head.localToWorld(v3(-0.045, 0.04, 0.1)).add(tr()), qL: q, qR: q };
    }
    if (f.panic === 2) {
      return { L: f.head.localToWorld(v3(0.0, -0.005, 0.105)).add(tr()), qL: handBasis(right.clone().negate().addScaledVector(UP, 0.3), fwd),
        R: f.root.localToWorld(v3(-0.1, TABLE_Y + 0.34, 0.34)).add(tr()), qR: handBasis(UP.clone().addScaledVector(fwd, 0.5), fwd.clone().negate()) };
    }
    const q = handBasis(UP.clone().addScaledVector(fwd, 0.15), fwd.clone().negate());
    return { L: f.root.localToWorld(v3(0.22, TABLE_Y + 0.36, 0.18)).add(tr()), R: f.root.localToWorld(v3(-0.22, TABLE_Y + 0.36, 0.18)).add(tr()), qL: q, qR: q };
  }

  // a drink, a pour, a drag on the cigarette: the free hand's little rituals
  function startAct(f, kind) {
    const P = f.props;
    if (!P || f.dead) return false;
    if (kind === 'drink' && !P.glass) kind = P.cig ? 'smoke' : null;
    if (kind === 'smoke' && !P.cig) kind = P.glass ? 'drink' : null;
    if (!kind) return false;
    if (kind === 'drink' && P.glassLevel < 0.15 && P.bottleLevel > 0.06) {
      // your own bottle stands out of reach and out of view: the glass is simply full again
      if (f.isMe) { P.glassLevel = 0.8; P.bottleLevel = Math.max(0, P.bottleLevel - 0.1); } else kind = 'pour';
    }
    if (f.act && f.act.kind === kind) return false;
    if (f.act) endAct(f);
    f.act = { kind, t: 0, then: kind === 'pour' ? 'drink' : null };
    return true;
  }
  function endAct(f) {
    const P = f.props, A = f.act;
    f.act = null;
    if (!P) return;
    if (A && A.pourStream) A.pourStream.visible = false;
    for (const k of ['glass', 'bottle']) if (P[k]) { const sp = P.spots[P[k].uuid]; P[k].position.copy(sp); P[k].quaternion.identity(); if (k === 'bottle') P[k].rotation.y = P.byaw || 0; P.held = null; }
  }
  const pickHabit = f => (f.habit === 'both' ? (Math.random() < 0.5 ? 'drink' : 'smoke') : f.habit === 'drink' ? 'drink' : 'smoke');
  let pourStream = null;
  // returns where the free hand goes and how it turns, and moves what it holds
  function actPose(f, dt, now, fwd, right, rest) {
    const A = f.act, P = f.props;
    A.t += dt;
    const t = A.t, fp = f.isMe && !mirrorOn;
    const cam = fp ? camAxes() : null;
    const mouth = fp ? camera.position.clone().addScaledVector(cam.U, -0.075).addScaledVector(cam.F, 0.04) : f.head.localToWorld(f.mouth.clone());
    const face = fp ? cam.F.clone() : v3(0, 0, 1).applyQuaternion(f.head.getWorldQuaternion(new THREE.Quaternion())); // the way the face points
    const side = fp ? cam.R.clone().negate() : right.clone().negate();
    const world = m => f.root.localToWorld(P.spots[m.uuid].clone());
    const grip = handBasis(fwd.clone().addScaledVector(side, -0.25), side); // fingers forward, palm in, thumb up
    const Zg = v3(0, 0, 1).applyQuaternion(grip), Yg = v3(0, 1, 0).applyQuaternion(grip);
    const off = Zg.clone().multiplyScalar(0.034).addScaledVector(Yg, -0.03); // from the palm to the middle of what it holds
    let pos = rest.clone(), q = grip, curl = 0.15, end = 4;
    if (A.kind === 'drink' || A.kind === 'pour') {
      const isPour = A.kind === 'pour', obj = isPour ? P.bottle : P.glass, spot = world(obj);
      const up = isPour ? 0.15 : 0.035;
      const atObj = spot.clone().add(v3(0, up, 0)).sub(off);
      if (isPour) {
        const gs = world(P.glass), over = gs.clone().add(v3(0, 0.2, 0)).addScaledVector(side, 0.05).sub(off);
        end = 3.5;
        if (t < 0.7) { pos = lerpV(rest, atObj, t / 0.7); curl = 0.2 + t; }
        else if (t < 1.3) { pos = lerpV(atObj, over, (t - 0.7) / 0.6); curl = 0.85; }
        else if (t < 2.4) { pos = over; curl = 0.85; }
        else if (t < 3.0) { pos = lerpV(over, atObj, (t - 2.4) / 0.6); curl = 0.85; }
        else { pos = lerpV(atObj, rest, (t - 3.0) / 0.5); curl = 0.85 - (t - 3) * 1.4; }
        const held = t >= 0.7 && t < 3.0;
        const tilt = t < 1.3 ? 0 : t < 1.6 ? sm((t - 1.3) / 0.3) * 1.9 : t < 2.2 ? 1.9 : t < 2.4 ? (1 - sm((t - 2.2) / 0.2)) * 1.9 : 0;
        if (held) {
          if (!A.grabbed) { A.grabbed = true; if (window.SFX && SFX.clink) SFX.clink(0.25); }
          A.hold = { m: P.bottle, tilt, axis: side.clone().cross(UP).normalize(), down: -0.15 };
          if (tilt > 1.6) {
            if (!A.poured) { A.poured = true; if (window.SFX && SFX.pour) SFX.pour(0.8); }
            P.glassLevel = Math.min(0.85, P.glassLevel + dt * 0.9); P.bottleLevel = Math.max(0, P.bottleLevel - dt * 0.12);
            const neck = P.bottle.localToWorld(v3(0, 0.3, 0)), into = world(P.glass).add(v3(0, 0.04, 0));
            if (!pourStream) { pourStream = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0016, 1, 6), vodkaMat); scene.add(pourStream); }
            placeLimb(pourStream, neck, into); pourStream.scale.set(1, neck.distanceTo(into), 1); pourStream.visible = true; A.pourStream = pourStream;
          } else if (A.pourStream) A.pourStream.visible = false;
        } else { A.hold = null; if (A.grabbed && !A.down) { A.down = true; endAct(f); f.act = A; if (window.SFX && SFX.glassDown) SFX.glassDown(0.5); } }
      } else {
        // in first person the glass comes up into view, low in front of your eyes
        const lip = (fp ? camera.position.clone().addScaledVector(cam.F, 0.17).addScaledVector(cam.U, -0.04) : mouth.clone().addScaledVector(face, 0.045).add(v3(0, -0.035, 0))).sub(off);
        end = 3.7;
        if (t < 0.7) { pos = lerpV(rest, atObj, t / 0.7); curl = 0.2 + t; }
        else if (t < 1.5) { pos = lerpV(atObj, lip, (t - 0.7) / 0.8); curl = 0.8; }
        else if (t < 2.6) { pos = lip; curl = 0.8; }
        else if (t < 3.2) { pos = lerpV(lip, atObj, (t - 2.6) / 0.6); curl = 0.8; }
        else { pos = lerpV(atObj, rest, (t - 3.2) / 0.5); curl = 0.8 - (t - 3.2) * 1.4; }
        A.tilt = t < 1.4 ? 0 : t < 1.9 ? sm((t - 1.4) / 0.5) : t < 2.4 ? 1 : t < 2.8 ? 1 - sm((t - 2.4) / 0.4) : 0;
        const held = t >= 0.7 && t < 3.2;
        if (held) {
          if (!A.grabbed) { A.grabbed = true; if (window.SFX && SFX.clink) SFX.clink(0.2); }
          A.hold = { m: P.glass, tilt: A.tilt * 1.5, axis: side.clone().cross(UP).normalize().negate(), down: -0.03 };
          if (A.tilt > 0.9 && !A.gulped) { A.gulped = true; P.glassLevel = 0; if (window.SFX && SFX.gulp) SFX.gulp(fp ? 0.7 : 0.35); }
        } else { A.hold = null; if (A.grabbed && !A.down) { A.down = true; endAct(f); f.act = A; if (window.SFX && SFX.glassDown) SFX.glassDown(fp ? 0.8 : 0.45); } }
      }
    } else if (A.kind === 'smoke') {
      const lip = fp ? camera.position.clone().addScaledVector(cam.F, 0.2).addScaledVector(cam.U, -0.045).addScaledVector(cam.R, -0.03) : mouth.clone().addScaledVector(face, 0.1).add(v3(0, -0.01, 0));
      const toMouth = mouth.clone().sub(lip).normalize();
      const qm = handBasis(toMouth, UP);
      end = 4.8;
      if (t < 0.9) { pos = lerpV(rest, lip, t / 0.9); q = qm; }
      else if (t < 2.2) { pos = lip; q = qm; P.cig.userData.glow = 1; if (!A.drag) { A.drag = true; if (window.SFX && SFX.drag) SFX.drag(fp ? 0.6 : 0.25); } }
      else if (t < 3.0) { pos = lerpV(lip, rest, (t - 2.2) / 0.8); q = qm; }
      else q = null;
      if (t > 2.6 && t < 4.4 && !reduced) {
        A.puffT = (A.puffT || 0) - dt;
        if (A.puffT <= 0) {
          A.puffT = 0.035;
          if (!A.exhaled) { A.exhaled = true; if (window.SFX && SFX.exhale) SFX.exhale(fp ? 0.5 : 0.2); }
          const k = (t - 2.6) / 1.8, out = face.clone().add(v3(0, fp ? -0.15 : 0.1, 0)).normalize();
          const at = fp ? camera.position.clone().addScaledVector(cam.F, 0.12).addScaledVector(cam.U, -0.06) : mouth;
          smoke.add({ x: at.x, y: at.y, z: at.z, vx: out.x * rand(0.12, 0.3) * (1 - k) + rand(-0.02, 0.02), vy: out.y * 0.2 + rand(0.0, 0.04), vz: out.z * rand(0.12, 0.3) * (1 - k) + rand(-0.02, 0.02),
            t: 0, life: rand(2, 3.4), drag: 0.9, rise: 0.03, color: () => [0.5, 0.5, 0.52], alpha: kk => 0.16 * Math.min(1, kk * 5) * (1 - kk), size: kk => 0.02 + kk * 0.14 });
        }
      }
      curl = 0.3;
    }
    if (A.t >= end) { endAct(f); if (A.then) startAct(f, A.then); }
    return { pos, q, curl, tilt: A.tilt || 0 };
  }

  // a body hits the table: the bottle and the glass go over, the vodka runs out
  // somebody else's blood: flecks on the side of the mask that faced the shot, and on the coat
  function spatterOn(f, from, amount) {
    const local = f.head.worldToLocal(from.clone()).sub(f.headC).normalize();
    const u = ((Math.atan2(local.z, -local.x) / (Math.PI * 2)) + 1) % 1, vv = Math.acos(Math.max(-1, Math.min(1, local.y))) / Math.PI;
    const g = f.maskCanvas.getContext('2d'), W = f.maskCanvas.width, H = f.maskCanvas.height;
    for (let i = 0; i < 40 * amount; i++) {
      const x = u * W + rand(-110, 110) * amount, y = Math.max(H * 0.25, Math.min(H * 0.85, vv * H + rand(-70, 70)));
      g.fillStyle = `rgba(${rand(90, 140) | 0},4,8,${rand(0.6, 0.95)})`; g.beginPath(); g.arc(x, y, rand(1.2, 4.5) * (0.5 + amount * 0.6), 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 3 * amount; i++) drip(g, u * W + rand(-70, 70) * amount, vv * H + rand(-30, 30), rand(30, 90), rand(1.6, 3), 'rgba(92,4,10,.85)');
    f.maskTex.needsUpdate = true;
    const sg = f.soakCanvas.getContext('2d'), side = f.root.worldToLocal(from.clone()).x > 0 ? 1 : -1;
    sg.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 26 * amount; i++) { sg.beginPath(); sg.arc(128 + side * rand(10, 110) * -1 + rand(-20, 20), rand(20, 150), rand(1, 4), 0, Math.PI * 2); sg.fill(); }
    f.soak.visible = true; f.soakTex.needsUpdate = true;
  }
  function knockProps(f, dir) {
    f.chairKick = 1;
    const P = f.props;
    if (!P || P.fall) return;
    const away = f.root.worldToLocal(f.root.position.clone().add(v3(dir.x, 0, dir.z).normalize())).normalize();
    const objs = [];
    const add = (m, r, h, t0) => {
      if (!m) return;
      const d = away.clone().add(v3(rand(-0.5, 0.5), 0, rand(-0.5, 0.5))).setY(0).normalize();
      objs.push({ m, r, h, t0, dur: rand(0.28, 0.4), d, axis: new THREE.Vector3().crossVectors(UP, d).normalize(), spot: P.spots[m.uuid].clone(), roll: 0 });
    };
    add(P.bottle, 0.039, 0.31, rand(0.25, 0.5));
    add(P.glass, 0.026, 0.06, rand(0.15, 0.35));
    if (!objs.length) return;
    P.fall = { t: 0, objs };
    if (P.bottle && P.bottleLevel > 0.05) {
      P.spill = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshPhysicalMaterial({ color: 0x8a9aa0, roughness: 0.02, transparent: true, opacity: 0.35, clearcoat: 1, envMapIntensity: 1.6, alphaMap: blobTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
      P.spill.rotation.x = -Math.PI / 2; P.spill.scale.setScalar(0.001); f.root.add(P.spill);
    }
  }
  // the liquid levels, the ember, the thread of smoke
  function stepProps(f, dt, now) {
    const P = f.props;
    // in the mirror your own bottle and glass would stand between you and yourself
    if (P && f.isMe) { const show = !mirrorOn; if (P.bottle) P.bottle.visible = show; if (P.glass) P.glass.visible = show; }
    f.chairKick = Math.max(0, (f.chairKick || 0) - dt * 2.5);
    const back = f.dead && f.fall !== 'back' ? 0.085 : 0;
    f.chairBack = ease(f.chairBack || 0, back, f.chairKick > 0 ? 14 : 3, dt);
    f.chair.position.z = -f.chairBack; f.chair.rotation.x = -f.chairBack * 0.9;
    if (!P) return;
    if (P.fall) {
      P.fall.t += dt;
      for (const o of P.fall.objs) {
        const k = Math.max(0, Math.min(1, (P.fall.t - o.t0) / o.dur));
        let ang = k * k * Math.PI / 2;
        if (k >= 1) { o.after = (o.after || 0) + dt; ang = Math.PI / 2 - Math.abs(Math.sin(o.after * 18)) * Math.exp(-o.after * 9) * 0.25; }
        const q = new THREE.Quaternion().setFromAxisAngle(o.axis, ang);
        const e = o.d.clone().multiplyScalar(o.r);
        o.m.position.copy(o.spot).add(e).sub(e.clone().applyQuaternion(q));
        if (o.after) { o.roll = Math.min(0.06, o.roll + dt * 0.05 * Math.exp(-o.after)); o.m.position.addScaledVector(o.axis, o.roll); }
        o.m.quaternion.copy(q);
        if (k >= 1 && !o.hit) { o.hit = true; if (window.SFX && SFX.glassDown) SFX.glassDown(o.m === P.bottle ? 0.7 : 0.4); }
      }
      if (P.spill) {
        const b = P.fall.objs.find(o => o.m === P.bottle);
        if (b && b.after) {
          const k = Math.min(1, b.after / 4);
          P.spill.position.copy(b.spot).addScaledVector(b.d, 0.24 + k * 0.05).setY(TABLE_Y + 0.0018);
          P.spill.scale.set(0.02 + k * 0.13, 0.02 + k * 0.09, 1);
          P.bottleLevel = Math.max(0, P.bottleLevel - dt * 0.15);
        }
      }
    }
    if (P.glassLiq) {
      const h = 0.05 * P.glassLevel;
      P.glassLiq.visible = P.glassLevel > 0.02; P.glassLiq.scale.y = Math.max(1e-4, h); P.glassLiq.position.y = 0.011 + h / 2;
      const hb = 0.18 * P.bottleLevel;
      P.bottleLiq.visible = P.bottleLevel > 0.01; P.bottleLiq.scale.y = Math.max(1e-4, hb); P.bottleLiq.position.y = 0.007 + hb / 2;
    }
    if (P.cig) {
      const c = P.cig.userData;
      P.cig.visible = f.op > 0.3;
      c.glow = Math.max(0, c.glow - dt * 1.2);
      c.ember.material.color.setRGB(1.1 + c.glow * 2.8 + Math.sin(now * 5 + f.seed) * 0.2, 0.28 + c.glow * 0.5, 0.05);
      c.puff -= dt;
      if (c.puff <= 0 && !reduced && f.op > 0.3) {
        c.puff = f.dead ? 0.45 : 0.2;
        const p = P.cig.localToWorld(c.tip.clone());
        smoke.add({ x: p.x, y: p.y, z: p.z, vx: rand(-0.006, 0.006), vy: rand(0.03, 0.06), vz: rand(-0.006, 0.006), t: 0, life: rand(2.4, 3.8), drag: 0.25, rise: 0.012,
          color: () => [0.5, 0.5, 0.53], alpha: k => 0.12 * Math.min(1, k * 6) * (1 - k), size: k => 0.004 + k * 0.06 });
      }
    }
  }

  function frame(dt) {
    if (!S) return;
    const now = performance.now() / 1000;
    const hid = holderId();
    const hf = hid ? figs.get(hid) : null;
    const aimF = S.aimId ? figs.get(S.aimId) : null;
    const phase = S.phase;
    const live = phase === 'turn' || phase === 'suspense';

    // the gun changes hands: it is let go, then slides across the table to the next one
    if (gun.holder && gun.holder !== hf && !gun.holder.dead) release();
    const park = house && house.gunPark();
    if (!hf && !gun.holder && !gun.dropped) { if (park) gun.target.copy(park); else gun.target.set(0, TABLE_Y + 0.016, 0); gun.tyaw = 0.4; }
    const actF = house ? house.active() : null; // in the other games: whoever is playing, or dying
    if (hf && gun.holder !== hf && !hf.dead) {
      const out = v3(Math.cos(hf.angle), 0, Math.sin(hf.angle));
      gun.target.set(out.x * 0.6 - out.z * 0.1, TABLE_Y + 0.016, out.z * 0.6 + out.x * 0.1);
      gun.tyaw = -hf.angle + Math.PI;
      gun.dropped = false;
    }

    for (const f of figs.values()) {
      f.angle += (f.tangle - f.angle) * (1 - Math.exp(-4 * dt));
      f.root.position.set(Math.cos(f.angle) * SEAT_R, 0, Math.sin(f.angle) * SEAT_R);
      f.root.lookAt(0, 0, 0);
      const isHolder = f === hf, targeted = live && aimF === f && hf && hf !== f;
      f.shock = Math.max(0, (f.shock || 0) - dt);
      const atRisk = !!house && house.atRisk(f);
      const fearOn = (!!targeted || f.shock > 0 || atRisk || f.forceFear) && !f.dead;
      if (fearOn && !f.wasTargeted) { onTargeted(f, !targeted); }
      if (!targeted && f.wasAimed && !f.dead && phase === 'aftermath') { f.relief = 2.4; if (Math.random() < 0.8) { voice(f, 'relief'); say(f, LINES.relief[(Math.random() * LINES.relief.length) | 0], 'soft'); } }
      f.wasTargeted = fearOn; f.wasAimed = !!targeted && !f.dead; f.targetedNow = !!targeted;
      f.fear = ease(f.fear || 0, fearOn ? 1 : 0, fearOn ? 6 : 1.4, dt);
      f.relief = Math.max(0, (f.relief || 0) - dt);
      f.heave = Math.max(0, (f.heave || 0) - dt * 3.2);
      stepFear(f, dt);
      if (f.holdRamp) f.hold = ease(f.hold, f.holdTarget, f.holdTarget > f.hold ? 1000 / f.holdRamp * 1.6 : 12, dt);
      f.breath += dt * Math.PI * 2 * (0.22 + danger * 0.5 + (isHolder ? 0.25 : 0));
      const br = Math.sin(f.breath);
      // the body: hunched and bowed; it straightens when aiming, curls when the gun is at its own head
      let tLean = 0.24 + br * 0.014, tHeadP = 0.4, tYaw = 0, tHeadY = 0;
      const meCam = ME && figs.get(ME) && !f.isMe ? camera.position.clone() : null;
      let lookAt;
      if (f.isMe && mirrorOn) lookAt = camera.position.clone();
      else if (targeted) lookAt = hf.isMe ? (meCam || camera.position.clone()) : hf.headWorld();
      else if (isHolder) lookAt = aimF && aimF !== f ? aimF.headWorld() : meCam;
      else if (hf && aimF && aimF !== hf && live) lookAt = aimF.isMe ? meCam : aimF.headWorld();
      else if (hf && !hf.isMe) lookAt = meCam ? meCam.lerp(hf.headWorld(), 0.55) : hf.headWorld();
      else if (actF && actF !== f) lookAt = actF.isMe ? (meCam || camera.position.clone()) : actF.headWorld();
      else if (actF === f && house.focus()) lookAt = house.focus();
      else lookAt = meCam || (hf ? hf.headWorld() : gun.g.position);
      if (lookAt) {
        const loc = f.root.worldToLocal(lookAt.clone());
        tHeadY = Math.max(-1.1, Math.min(1.1, Math.atan2(loc.x, loc.z)));
        tYaw = tHeadY * 0.25;
      }
      // never quite still: the head drifts, and when the odds get bad they rock
      if (!f.dead && !reduced) {
        tHeadY += Math.sin(now * 0.41 + f.seed) * 0.07; tHeadP += Math.sin(now * 0.27 + f.seed * 1.7) * 0.035;
        if (!isHolder) tLean += Math.sin(now * 1.5 + f.seed) * 0.045 * danger;
      }
      if (f.dead && f.fall === 'back') { tLean = -0.3; tHeadP = -0.55; tYaw = f.yaw; tHeadY = 0.35; } // thrown back against the chair
      else if (f.dead) { tLean = 0.92; tHeadP = 1.15; tYaw = f.yaw; tHeadY = 0; } // chest against the edge, face on the table
      else if (isHolder && (!aimF || aimF === f) && phase !== 'aftermath') { tHeadP = 0.02 + f.hold * 0.05; tLean = 0.26; }
      else if (isHolder) { tHeadP = 0.05; tLean = 0.1; }
      else if (targeted) { tHeadP = 0.0; tLean = 0.05; }
      const hb = house ? house.body(f, now) : null;
      if (hb) { if (hb.lean !== undefined) tLean = hb.lean; if (hb.headP !== undefined) tHeadP = hb.headP; if (hb.headY !== undefined) tHeadY = hb.headY; }
      f.houseBody = hb;
      if (!f.dead && f.fear > 0.01 && !hb) {
        // they pull away from the barrel, turn the face, shake the head
        tLean += (-0.13 - tLean) * f.fear;
        tHeadY += f.away * 0.55 * f.fear + (f.noT > 0 ? Math.sin(now * 11) * 0.3 * f.fear : 0);
        tHeadP += ((f.panic === 1 ? 0.5 : f.panic === 2 ? 0.2 : -0.1) - tHeadP) * f.fear;
      }
      if (!f.dead && f.relief > 0) { const k = Math.min(1, f.relief); tHeadP += 0.4 * k; tLean += 0.16 * k; }
      // laughing: the head goes back, the shoulders jump
      f.laughT = Math.max(0, (f.laughT || 0) - dt);
      if (!f.dead && f.laughT > 0 && f.laughT < 2.0) { tHeadP -= 0.25; tLean -= 0.06; if (Math.sin(now * 22) > 0.6) f.heave = Math.max(f.heave, 0.6); }
      if (f.act && f.act.tilt) tHeadP -= f.act.tilt * 0.6; // the head goes back with the glass
      if (f.isMe && mirrorOn && !f.dead) { tHeadP = 0.1 + Math.sin(now * 0.3) * 0.03; tLean = 0.14 + br * 0.01; } // you look back at yourself
      // now and then a sharp look over the shoulder, at something nobody else heard
      if (!f.dead && !f.isMe && !isHolder && f.fear < 0.1 && !reduced) {
        f.glanceIn = (f.glanceIn === undefined ? rand(8, 30) : f.glanceIn) - dt;
        if (f.glanceIn <= 0) { f.glanceIn = rand(14, 40); f.glanceT = 1.4; f.glanceDir = Math.random() < 0.5 ? -1 : 1; }
      }
      f.glanceT = Math.max(0, (f.glanceT || 0) - dt);
      if (f.glanceT > 0) { const k = Math.sin(Math.min(1, (1.4 - f.glanceT) / 1.4) * Math.PI); tHeadY += f.glanceDir * 1.05 * Math.min(1, k * 1.6); tHeadP -= 0.12 * k; }
      if (f.dead && !reduced) {
        // dead weight: it drops, hits, bounces once and settles
        f.leanV = (f.leanV || 0) + ((tLean - f.lean) * 55 - f.leanV * 9) * dt;
        f.lean += f.leanV * dt;
      } else { f.lean = ease(f.lean, tLean, 4, dt); f.leanV = 0; }
      f.yaw = ease(f.yaw, tYaw, 3, dt);
      f.headP = ease(f.headP, tHeadP, 4, dt);
      f.headY = ease(f.headY, tHeadY * 0.75, 4, dt);
      // the head whips on a spring: a hard snap, a rebound, then still
      f.snapV = f.snapV || v3();
      f.snapV.addScaledVector(f.snap, -140 * dt).multiplyScalar(Math.exp(-9 * dt));
      f.snap.addScaledVector(f.snapV, dt);
      if (!f.dead && !reduced && Math.random() < dt * (0.03 + danger * 0.35)) f.snapV.add(v3(rand(-0.6, 0.6), rand(-0.3, 0.3), rand(-0.6, 0.6)));
      if (f.dead) {
        f.deadT += dt;
        for (const tw of [2.3, 3.9]) if (f.deadT - dt < tw && f.deadT >= tw && !reduced) { f.snapV.add(v3(rand(-1, 1), 0.4, rand(-1, 1))); f.twitch = 0.18; }
      }
      f.twitch = Math.max(0, (f.twitch || 0) - dt);
      if (f.dead && !f.thud && f.lean > 0.86) {
        f.thud = true; if (window.SFX && SFX.thud) SFX.thud();
        f.poolAt = f.headWorld(); f.runT = 0; f.pulseT = 0; f.beats = 0;
        f.runDir = v3(f.poolAt.x, 0, f.poolAt.z).normalize();
        startPool(f);
        if (!reduced && !f.bile) for (let i = 0; i < 110; i++) {
          const a = rand(0, Math.PI * 2), sp = rand(0.25, 1.3);
          drops.push({ x: f.poolAt.x, y: TABLE_Y + 0.03, z: f.poolAt.z, vx: Math.cos(a) * sp, vy: rand(0.4, 1.4), vz: Math.sin(a) * sp, t: 0, r: rand(0.002, 0.006) });
        }
      }
      // the chair tips over its back legs, hits the floor, bounces once
      if (f.dead && f.fall === 'back') {
        if (f.tip === undefined) { f.tip = 0; f.tipV = 0.9; }
        if (f.tip < 1.36 || f.tipV > 0) {
          f.tipV += (2.4 + Math.sin(f.tip) * 9) * dt; f.tip += f.tipV * dt;
          if (f.tip >= 1.36) {
            f.tip = 1.36;
            if (!f.thud) {
              f.thud = true; if (window.SFX && SFX.thud) { SFX.thud(); setTimeout(() => SFX.thud(), 180); }
              const hw = f.headWorld();
              f.poolY = 0.003; f.poolAt = v3(hw.x, 0, hw.z); f.runT = 0; f.pulseT = 0; f.beats = 0;
              f.runDir = v3(hw.x - f.root.position.x, 0, hw.z - f.root.position.z).normalize();
              startPool(f);
            }
            f.tipV = Math.abs(f.tipV) > 1 ? -f.tipV * 0.22 : 0;
          }
        }
        const tip = f.tip;
        f.seat.rotation.x = -tip;
        f.seat.position.set(0, 0.22 * Math.sin(tip), -0.22 * (1 - Math.cos(tip)));
      }
      if (f.dead && f.thud && !f.bile) { f.poolR = Math.min(1, f.poolR + dt / 3.5); stepRun(f, dt); stepPulse(f, dt); }
      else if (f.dead && f.neckPump) stepPulse(f, dt);
      if (f.dead && f.maskDrips) stepMaskDrips(f, dt);
      if (f.dead) stepSoak(f, dt);
      stepPool(f, dt);
      const shakeAmt = reduced ? 0 : (isHolder ? f.hold * 0.006 + (phase === 'suspense' ? 0.004 : 0) : 0) + f.fear * 0.009 + (f.haunted > 0 ? 0.01 : 0) + ((f.houseBody && f.houseBody.shake) || 0);
      f.haunted = Math.max(0, (f.haunted || 0) - dt);
      f.torso.rotation.set(f.lean + f.snap.y * 0.3, f.yaw, f.hanging ? (f.houseBody ? f.houseBody.roll : 0) : f.dead ? deadRoll(f, dt) : Math.sin(f.breath * 0.5) * 0.01);
      const tq = tremor(f, now, shakeAmt);
      if (!f.hanging) f.torso.position.set(tq.x, 0.5 + br * 0.003 + f.heave * 0.012, -0.05 + tq.z);
      const localSnap = f.root.worldToLocal(f.root.position.clone().add(f.snap)).sub(f.root.worldToLocal(f.root.position.clone()));
      // the doll's head snaps to one side now and then, the way a doll's does
      if (f.look === 'porcelain' && !f.dead && !reduced) {
        f.tiltIn = (f.tiltIn === undefined ? rand(3, 8) : f.tiltIn) - dt;
        if (f.tiltIn <= 0) { f.tiltIn = rand(4, 11); f.tiltT = (Math.random() < 0.5 ? -1 : 1) * rand(0.3, 0.5); }
        f.tilt = ease(f.tilt || 0, f.tiltIn > 2.5 ? f.tiltT || 0 : 0, f.tiltIn > 2.5 ? 30 : 6, dt);
      }
      f.head.rotation.set(f.headP + localSnap.z * 1.2, f.headY - localSnap.x * 1.2, (f.houseBody && f.houseBody.headR) || (f.dead ? 0.3 : 0.08 + (f.tilt || 0)));
      f.root.updateMatrixWorld(true);
      f.animate(dt, now);

      // eyes follow the gun; wide in the sights; shut tight when the hammer falls on them
      f.shut = Math.max(0, f.shut - dt);
      const clench = (isHolder && phase === 'suspense' && (!aimF || aimF === f)) || f.shut > 0;
      f.wide = ease(f.wide, targeted ? 1 : 0, 6, dt);
      const lt = lookAt ? f.head.worldToLocal(lookAt.clone()) : v3(0, -0.4, 1);
      // a blink every few seconds, more often when it gets bad
      f.blinkIn = (f.blinkIn === undefined ? rand(1, 5) : f.blinkIn) - dt;
      if (f.blinkIn <= 0) { f.blinkIn = rand(2, 6) / (1 + danger * 1.5 + f.fear); f.blinkT = 0.13; }
      f.blinkT = Math.max(0, (f.blinkT || 0) - dt);
      for (const pp of f.pupils) {
        const d = lt.clone().sub(pp.base).normalize();
        pp.m.position.copy(pp.base).add(v3(d.x * 0.006, d.y * 0.004, 0));
        pp.m.visible = !f.dead && !clench && f.blinkT <= 0;
        pp.m.scale.setScalar(1 - f.wide * 0.4);
      }
      if (f.eyes) Humans.step(f, dt, { lookAt, clench, now });
      if (f.eyeball) { if (lookAt) f.eyeball.lookAt(lookAt); f.eyeball.rotateY(-Math.PI / 2); f.eyeball.visible = !clench || f.dead; }

      // the arms. The shoulders rise with every breath, and higher with fear.
      const breathUp = br * 0.004 + f.fear * 0.016 + f.heave * 0.02;
      const shoulderR = f.worldOf(v3(-0.165, 0.425 + breathUp, 0.03)), shoulderL = f.worldOf(v3(0.165, 0.425 + breathUp, 0.03));
      const fwd = v3(0, 0, 1).applyQuaternion(f.root.quaternion), right = v3(-1, 0, 0).applyQuaternion(f.root.quaternion);
      const fp = f.isMe && !mirrorOn; // seen from inside: your arms come up from below the camera
      const onTable = (side) => f.root.localToWorld(v3(side * (f.isMe ? 0.2 : 0.15), TABLE_Y + 0.02, f.isMe ? 0.56 : 0.42));
      const armR = f.arms[0], armL = f.arms[1];
      let handR = onTable(-1), gunAxis = fwd.clone(), gunUp = UP.clone();
      const holding = gun.holder === f;
      const selfAim = isHolder && (!aimF || aimF === f) && phase !== 'aftermath' && !f.dead;
      if (f.dead && f.fall === 'back') { handR = shoulderR.clone().addScaledVector(right, 0.16).add(v3(0, -0.5, 0)); handR.y = Math.max(0.03, handR.y); }
      else if (f.dead) handR = f.root.localToWorld(v3(-0.3 + (f.twitch > 0 ? 0.04 : 0), TABLE_Y + 0.02 + (f.twitch > 0 ? 0.03 : 0), 0.55));
      else if (isHolder && !holding) handR = gun.g.position.clone().add(v3(0, 0.03, 0));
      else if (isHolder && phase === 'aftermath') { handR = onTable(-1).add(v3(0, 0.04, 0)); gunAxis = fwd.clone(); }
      else if (selfAim) {
        // the barrel goes in the mouth, pointing up and back into the head
        let mouth, into;
        if (fp) {
          const { R, U, F } = camAxes();
          mouth = camera.position.clone().addScaledVector(U, -0.08).addScaledVector(F, 0.03);
          into = F.clone().multiplyScalar(-0.8).addScaledVector(U, 0.55).addScaledVector(R, 0.04).normalize();
        } else {
          mouth = f.head.localToWorld(f.mouth.clone());
          into = fwd.clone().multiplyScalar(-0.84).addScaledVector(right, -0.42).addScaledVector(UP, 0.3).normalize();
        }
        gunAxis = into;
        gunUp = UP.clone().addScaledVector(into, -UP.dot(into)).normalize();
        handR = mouth.clone().addScaledVector(into, -0.21).addScaledVector(gunUp, -0.066);
      } else if (isHolder) {
        const th = aimF.headWorld();
        if (fp) {
          const { R, U, F } = camAxes();
          handR = camera.position.clone().addScaledVector(F, 0.48).addScaledVector(R, 0.15).addScaledVector(U, -0.11);
          gunAxis = th.clone().sub(handR.clone().addScaledVector(U, 0.066)).normalize(); gunUp = U.clone();
        } else {
          const d = th.clone().sub(shoulderR), dist = d.length();
          d.normalize();
          gunAxis = d; gunUp = UP.clone();
          handR = shoulderR.clone().addScaledVector(d, Math.min(L1 + L2 - 0.07, Math.max(0.22, dist - 0.56)));
        }
      }
      if (holding && f.hold > 0 && !reduced) handR.add(tremor(f, now, f.hold * 0.004));
      // in the sights: the hands go up
      const hh = house ? house.hands(f, { fwd, right, shoulderR, shoulderL, now, onTable }) : null;
      const fh = f.fear > 0.04 && !f.dead && !isHolder && !(hh && hh.L) ? fearHands(f, fwd, right, now) : null;
      if (fh && !(hh && hh.R)) handR = fh.R;
      if (hh && hh.R) handR = hh.R;
      if (!armR.init) { armR.hand.copy(handR); armR.init = true; }
      const kHand = hh && hh.R ? 11 : isHolder && !holding ? 7 : fh ? 9 : 6.5;
      if (f.dead && !f.hanging && !(hh && hh.R) && !fp && !reduced) limpHand(f, armR, handR, shoulderR, -1, dt);
      else { easeV(armR.hand, handR, kHand, dt); armR.limp = null; }
      f.gunAxis.lerp(gunAxis, 1 - Math.exp(-9 * dt)).normalize();
      f.gunUp = (f.gunUp || UP.clone()).lerp(gunUp, 1 - Math.exp(-9 * dt)).normalize();
      const poleR = UP.clone().multiplyScalar(-1).addScaledVector(right, 0.7).addScaledVector(fwd, -0.4);
      const sR = fp ? camera.position.clone().add(v3(0, -0.3, 0)).addScaledVector(right, 0.24).addScaledVector(fwd, -0.1) : shoulderR;
      const ikR = ik(sR, armR.hand, L1, L2, poleR);
      placeLimb(armR.up, sR, ikR.E); placeLimb(armR.fo, ikR.E, ikR.E.clone().lerp(ikR.H, 0.88)); armR.elbowBall.position.copy(ikR.E);
      if (fp && holding && !selfAim) {
        const { R: cR, U: cU } = camAxes();
        const from = ikR.H.clone().addScaledVector(f.gunAxis, -0.3).addScaledVector(cU, -0.34).addScaledVector(cR, 0.13);
        placeLimb(armR.fo, from, from.clone().lerp(ikR.H, 0.9));
      }
      armR.flat.visible = !holding;
      armR.flat.position.copy(ikR.H);
      armR.flat.quaternion.copy(basisQuat(ikR.H.clone().sub(ikR.E).setY(0).lengthSq() > 1e-6 ? ikR.H.clone().sub(ikR.E).setY(0) : fwd, UP));
      armR.flat.rotateY(Math.PI / 2);
      armR.qk = ease(armR.qk || 0, fh && !(hh && hh.R) ? 1 : 0, 8, dt);
      if (fh && !(hh && hh.R)) armR.lastQ = fh.qR;
      if (armR.qk > 0.001 && armR.lastQ) armR.flat.quaternion.slerp(armR.lastQ, Math.min(1, armR.qk));
      armR.H = ikR.H;
      // grabbing the gun when the hand reaches it
      if (isHolder && !holding && !f.dead && ikR.H.distanceTo(gun.g.position) < 0.07 && gun.g.position.distanceTo(gun.target) < 0.03) {
        gun.holder = f;
        if (window.SFX && SFX.clack) SFX.clack();
      }
      // the other hand: it rests, keeps its habits (a drink, a smoke), or goes up in the sights
      const freeHand = !f.dead && !fh && !isHolder && f.op > 0.5 && !(hh && hh.L) && !(hh && hh.R && f.isMe); // with the gun in hand there is no drinking
      if (f.act && !freeHand) endAct(f);
      if (!f.isMe && freeHand && f.habit !== 'none' && f.props) {
        f.nextAct = (f.nextAct === undefined ? rand(2, 9) : f.nextAct) - dt * (1 + danger * 1.5);
        if (!f.act && f.nextAct <= 0) { f.nextAct = rand(8, 18); startAct(f, pickHabit(f)); }
      }
      const smoker = !!(f.props && f.props.cig) && !f.dead;
      const restL = f.dead && f.fall === 'back' ? (() => { const h = shoulderL.clone().addScaledVector(right, -0.16).add(v3(0, -0.5, 0)); h.y = Math.max(0.03, h.y); return h; })()
        : f.dead ? f.root.localToWorld(v3(0.3, TABLE_Y + 0.02, 0.52))
        : selfAim ? f.root.localToWorld(v3(f.isMe ? 0.22 : 0.17, TABLE_Y + 0.03, f.isMe ? 0.5 : 0.37))
        : smoker && !fp ? f.root.localToWorld(v3(0.17, TABLE_Y + 0.1, 0.4)) : onTable(1);
      const ap = f.act && freeHand ? actPose(f, dt, now, fwd, right, restL) : null;
      const handL = hh && hh.L ? hh.L : fh ? fh.L : ap ? ap.pos : restL;
      if (!armL.init) { armL.hand.copy(handL); armL.init = true; }
      if (f.dead && !f.hanging && !(hh && hh.L) && !fp && !reduced) limpHand(f, armL, handL, shoulderL, 1, dt);
      else { easeV(armL.hand, handL, ap ? 14 : fh ? 9 : 5, dt); armL.limp = null; }
      const sL = fp ? camera.position.clone().add(v3(0, -0.3, 0)).addScaledVector(right, -0.24).addScaledVector(fwd, -0.1) : shoulderL;
      const ikL = ik(sL, armL.hand, L1, L2, UP.clone().multiplyScalar(-1).addScaledVector(right, -0.7).addScaledVector(fwd, -0.4));
      placeLimb(armL.up, sL, ikL.E); placeLimb(armL.fo, ikL.E, ikL.E.clone().lerp(ikL.H, 0.88)); armL.elbowBall.position.copy(ikL.E);
      armL.flat.position.copy(ikL.H);
      armL.flat.quaternion.copy(basisQuat(ikL.H.clone().sub(ikL.E).setY(0).lengthSq() > 1e-6 ? ikL.H.clone().sub(ikL.E).setY(0) : fwd, UP));
      armL.flat.rotateY(Math.PI / 2);
      const qL = fh ? fh.qL : ap && ap.q ? ap.q : smoker && !selfAim && !fp ? handBasis(UP.clone().multiplyScalar(0.75).addScaledVector(fwd, 0.6), fwd.clone().multiplyScalar(-0.7).addScaledVector(UP, 0.7)) : null;
      armL.qk = ease(armL.qk || 0, qL ? 1 : 0, ap ? 12 : 8, dt);
      if (qL) armL.lastQ = qL;
      if (armL.qk > 0.001 && armL.lastQ) armL.flat.quaternion.slerp(armL.lastQ, Math.min(1, armL.qk));
      // what the free hand holds follows the hand, not where the hand was meant to be
      if (f.act && f.act.hold) {
        // it turns about the grip, not about its own base
        const Hh = f.act.hold, q0 = armL.flat.quaternion;
        const gripAt = ikL.H.clone().addScaledVector(v3(0, 0, 1).applyQuaternion(q0), 0.034).addScaledVector(v3(0, 1, 0).applyQuaternion(q0), -0.03);
        const qw = new THREE.Quaternion().setFromAxisAngle(Hh.axis.clone().normalize(), Hh.tilt);
        const at = gripAt.add(v3(0, Hh.down, 0).applyQuaternion(qw));
        Hh.m.position.copy(f.root.worldToLocal(at));
        Hh.m.quaternion.copy(f.root.quaternion.clone().invert().multiply(qw));
      }
      const showBody = !f.isMe || mirrorOn;
      if (f.bodyShown !== showBody) { for (const p of f.bodyParts) p.visible = showBody; f.bodyShown = showBody; }
      for (const a of f.arms) { a.up.visible = a.elbowBall.visible = f.op > 0.3 && !fp; a.fo.visible = f.op > 0.3; }
      // fingers drum on the table as the odds get worse; the free hand makes a fist while the barrel is in the mouth
      const drum = f.dead ? 0 : Math.min(1, danger * 1.3) * (0.6 + 0.4 * Math.sin(now * 0.7 + f.seed));
      armR.curl = ease(armR.curl, hh && hh.curlR !== undefined ? hh.curlR : f.dead ? 0.4 : fh ? 0.05 : 0, 6, dt);
      poseFingers(armR.flat, armR.curl, isHolder || fh ? 0 : drum, now, f.seed);
      armL.curl = ease(armL.curl, hh && hh.curlL !== undefined ? hh.curlL : ap ? ap.curl : fh ? 0.05 : selfAim || (isHolder && phase === 'suspense') ? 1 : f.dead ? 0.4 : smoker ? 0.35 : 0, ap ? 12 : 6, dt);
      poseFingers(armL.flat, armL.curl, isHolder || fh || ap || smoker ? 0 : drum, now, f.seed + 1.3);
      stepProps(f, dt, now);

      // the sheet in front, the pool under the head
      if (f.paper) {
        const out = v3(Math.cos(f.angle), 0, Math.sin(f.angle));
        const pr = f.isMe ? 0.3 : 0.47;
        f.paper.position.set(out.x * pr, TABLE_Y + 0.0025, out.z * pr);
        f.paper.rotation.set(-Math.PI / 2, 0, Math.PI / 2 - f.angle + 0.06);
      }
      f.op = ease(f.op, f.gone && !f.dead ? 0.2 : 1, 3, dt);
    }

    // the gun
    gun.flashT = Math.max(0, gun.flashT - dt * 11);
    gun.flash.material.opacity = gun.flashT;
    gun.flash.material.rotation = rand(0, 6.3);
    gun.flashLight.intensity = gun.flashT * 30;
    const h = gun.holder;
    gun.fist.visible = !!h;
    if (h && gun.fistMat !== h.handMat) { gun.fist.traverse(o => { if (o.isMesh) o.material = h.handMat; }); gun.fistMat = h.handMat; }
    if (h) {
      const hand = h.arms[0].H || h.arms[0].hand;
      const q = basisQuat(h.gunAxis, h.gunUp || UP);
      // the recoil throws the muzzle up and the gun back into the hand
      if (gun.kick > 0) q.multiply(new THREE.Quaternion().setFromAxisAngle(v3(0, 0, 1), gun.kick * gun.kick * 0.55));
      const grip = v3(-0.02, -0.032, 0).applyQuaternion(q);
      gun.g.position.copy(hand).sub(grip).addScaledVector(h.gunAxis, -gun.kick * gun.kick * 0.035);
      gun.g.quaternion.copy(q);
      gun.hammerVal = h.hold;
    } else {
      easeV(gun.g.position, gun.target, 4.5, dt);
      gun.yaw += Math.atan2(Math.sin(gun.tyaw - gun.yaw), Math.cos(gun.tyaw - gun.yaw)) * (1 - Math.exp(-4 * dt));
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
      gun.g.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(UP, gun.yaw).multiply(q));
      gun.hammerVal = ease(gun.hammerVal, 0, 10, dt);
    }
    gun.hammer.rotation.z = gun.hammerVal * 0.9;
    gun.drumAng = ease(gun.drumAng, gun.drumTarget, gun.drumSpeed, dt);
    gun.drum.rotation.x = gun.drumAng;
    gun.kick = Math.max(0, gun.kick - dt * 5);
    // the laser, when the gun points at somebody else
    const aiming = h && aimF && aimF !== h && live;
    gun.laser.visible = gun.dot.visible = !!aiming;
    if (aiming) {
      const a = muzzleWorld();
      let b = aimF.isMe ? camera.position.clone() : aimF.headWorld();
      if (aimF.isMe) { const d = b.clone().sub(a); b = a.clone().addScaledVector(d.normalize(), Math.max(0.05, a.distanceTo(camera.position) - 0.35)); gun.dot.visible = false; }
      placeLimb(gun.laser, a, b);
      gun.laser.scale.set(1, a.distanceTo(b), 1);
      gun.dot.position.copy(b).add(v3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(h.hold * 0.006));
    }

    if (house) house.step(dt, now);
    stepFX(dt);
  }

  /* ======================= the title: the table goes on without you ======================= */
  let attract = null, resizeObs = null;
  const ATTRACT_IDS = ['s1', 's2', 's3', 's4'];
  function attractState(phase, turn = null, aim = null, dead = []) {
    return {
      code: '----', phase, hostId: null, settings: { mode: 'last', turnSec: 20, spins: 0, rounds: 1, betrayals: 1, map: attract.map }, round: 1,
      turnId: turn, aimId: aim, mustSelf: false, deadline: null, now: Date.now(), spun: false, gun: { pulls: 0, seal: '', rounds: 1 }, winners: null, witnesses: [],
      players: ATTRACT_IDS.map((id, i) => ({ id, name: '', seat: i, armed: true, look: attract.looks[i], file: null, alive: !dead.includes(id), fate: dead.includes(id) ? 'shot' : null, deleteState: null, spins: 0, betrayals: 1, haunts: 0, connected: true }))
    };
  }
  function moveTo(el) {
    el.appendChild(renderer.domElement); el.appendChild(labelLayer);
    host = el;
    if (resizeObs) resizeObs.observe(el);
    resize();
  }
  function clearTable() { for (const f of figs.values()) removeFig(f); figs.clear(); reset(); S = null; }
  function setAttract(el, map) {
    if (el) {
      if (attract) { if (map && map !== attract.map) { attract.map = map; setRoom(map); } return; }
      const pool = LOOKS.slice().sort(() => Math.random() - 0.5);
      const habits = ['drink', 'smoke', 'both', 'drink'];
      attract = { home: host, map: map || 'cellar', looks: pool.slice(0, 4).map((mask, i) => ({ mask, habit: habits[i] })), stage: 'idle', next: rand(3, 5), cycles: 0, t: 0 };
      clearTable();
      moveTo(el);
      labelLayer.style.visibility = 'hidden';
      sync(attractState('lobby'), null, { labels: {}, canAim: false });
    } else if (attract) {
      const home = attract.home;
      attract = null;
      clearTable();
      camera.clearViewOffset();
      labelLayer.style.visibility = '';
      moveTo(home);
    }
  }
  // now and then one of them takes the gun and points it somewhere; once in a long while it fires
  function stepAttract(dt) {
    const A = attract;
    A.t += dt; A.next -= dt;
    if (A.next > 0) return;
    const alive = ATTRACT_IDS.filter(id => { const f = figs.get(id); return f && !f.dead; });
    const go = (st) => sync(st, null, { labels: {}, canAim: false });
    if (A.stage === 'idle') {
      A.h = alive[(Math.random() * alive.length) | 0];
      const others = alive.filter(id => id !== A.h);
      A.tg = Math.random() < 0.6 && others.length ? others[(Math.random() * others.length) | 0] : A.h;
      go(attractState('turn', A.h, A.tg)); danger = 0.35;
      A.stage = 'hold'; A.next = rand(4.5, 6.5);
    } else if (A.stage === 'hold') {
      holdAnim(A.h, true); danger = 0.6;
      A.stage = 'pull'; A.next = 1.6;
    } else if (A.stage === 'pull') {
      go(attractState('suspense', A.h, A.tg)); pull(A.h);
      A.stage = 'fire'; A.next = rand(1.6, 2.6);
    } else if (A.stage === 'fire') {
      A.cycles++;
      if (A.cycles % 4 === 3) {
        bang(A.h, A.tg);
        if (window.SFX && SFX.bang) SFX.bang();
        go(attractState('aftermath', A.h, A.tg, [A.tg]));
        A.stage = 'clean'; A.next = 10; danger = 0.4;
      } else {
        click(A.h, A.tg);
        if (window.SFX && SFX.dryFire) SFX.dryFire();
        go(attractState('aftermath', A.h, A.tg));
        A.stage = 'rest'; A.next = 2.4; danger = 0.1;
      }
    } else if (A.stage === 'rest') {
      go(attractState('lobby')); A.stage = 'idle'; A.next = rand(5, 9); danger = 0;
    } else {
      reset(); go(attractState('lobby')); A.stage = 'idle'; A.next = rand(6, 9); danger = 0;
    }
  }

  let dbgCam = null; // tests only: look at one thing up close
  let forceFall = null; // tests only
  let mirrorLight = null;
  function updateCamera(dt) {
    if (dbgCam) { camera.position.copy(dbgCam.pos); camera.lookAt(dbgCam.look); camera.fov = dbgCam.fov || 30; camera.updateProjectionMatrix(); return; }
    if (attract) {
      // a slow walk round the table, the picture pushed to the right of the words
      const a = (reduced ? 0 : attract.t * 0.035) + 0.6, w = host.clientWidth, h = host.clientHeight;
      camera.position.set(Math.sin(a) * 2.6, 1.78 + Math.sin(attract.t * 0.11) * 0.05, Math.cos(a) * 2.6);
      camera.lookAt(0, 0.95, 0);
      camera.rotateZ(Math.sin(attract.t * 0.07) * 0.015);
      camera.fov = 50;
      if (w > 900) camera.setViewOffset(w, h, -w * 0.17, 0, w, h); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      return;
    }
    const meF = ME && figs.get(ME);
    const hf = holderId() ? figs.get(holderId()) : null;
    let pos, look;
    if (!mirrorLight) { mirrorLight = new THREE.PointLight(0xffe2c0, 0, 2.2, 1.6); scene.add(mirrorLight); }
    mirrorLight.intensity = ease(mirrorLight.intensity, meF && mirrorOn ? 1.6 : 0, 4, dt);
    if (meF && mirrorOn) {
      // the mirror: you, from the middle of the table
      const head = meF.headWorld(), out = v3(Math.cos(meF.angle), 0, Math.sin(meF.angle));
      pos = head.clone().addScaledVector(out, -0.95).add(v3(0, -0.02, 0));
      look = head.clone().add(v3(0, -0.13, 0));
      mirrorLight.position.copy(head).addScaledVector(out, -0.55).add(v3(0.25, 0.1, 0));
    } else if (meF) {
      const head = meF.headWorld();
      pos = head.clone();
      const out = v3(Math.cos(meF.angle), 0, Math.sin(meF.angle));
      look = v3(0, 0.9, 0).addScaledVector(out, -0.3);
      // you watch whoever has the gun, or whoever you aim at
      const aimF = S && S.aimId ? figs.get(S.aimId) : null;
      const watch = hf === meF ? (aimF && aimF !== meF ? aimF.headWorld() : null) : hf ? hf.headWorld() : null;
      if (watch) look.lerp(watch, 0.45);
      if (hf === meF && (!aimF || aimF === meF) && S && (S.phase === 'turn' || S.phase === 'suspense')) look.lerp(pos.clone().addScaledVector(out, -0.4).add(v3(0, -0.3, 0)), 0.6);
    } else {
      // a witness walks slowly round the table, and leans in toward whoever holds the gun
      const t = performance.now() / 1000, a = reduced ? 0 : t * 0.025;
      pos = v3(Math.sin(a) * 2.45, 1.8, Math.cos(a) * 2.45);
      look = v3(0, TABLE_Y + 0.1, 0);
      if (hf) { look.lerp(hf.headWorld(), 0.35); pos.lerp(hf.headWorld().multiplyScalar(-1).setY(1.7), 0.15); }
    }
    camState.look = camState.look ? easeV(camState.look, look, 3, dt) : look.clone();
    camState.pos = camState.pos ? easeV(camState.pos, pos, 6, dt) : pos.clone();
    camera.position.copy(camState.pos);
    camera.lookAt(camState.look);
    // a little of where the mouse is, so the room has depth
    // the mouse turns your head: a little near the middle, a real look to the side at the edges
    const curve = m => Math.sign(m) * Math.pow(Math.min(1, Math.abs(m)), 1.6);
    const free = mirrorOn ? 0.3 : 1;
    camState.yaw = ease(camState.yaw, curve(camState.mx) * 0.36 * free, 3.5, dt);
    camState.pitch = ease(camState.pitch, curve(camState.my) * 0.17 * free, 3.5, dt);
    camera.rotateY(-camState.yaw); camera.rotateX(-camState.pitch);
    // a drink: the head goes back
    camState.tilt = ease(camState.tilt || 0, meF && meF.act && !mirrorOn ? (meF.act.tilt || 0) : 0, 7, dt);
    if (camState.tilt > 0.001) camera.rotateX(camState.tilt * 0.3);
    // breathing, fear, the shot
    const t = performance.now() / 1000;
    const targeted = S && meF && S.aimId === ME && S.turnId !== ME && (S.phase === 'turn' || S.phase === 'suspense');
    const fear = (targeted ? 0.6 : 0) + (meF ? meF.hold : 0) * 0.5 + (S && S.phase === 'suspense' && (S.turnId === ME || targeted) ? 0.5 : 0);
    if (!reduced) {
      camera.position.y += Math.sin(t * (1.3 + danger * 2)) * 0.004;
      const sh = shake * 0.03 + fear * 0.003;
      camera.rotateZ(rand(-sh, sh)); camera.rotateX(rand(-sh, sh) * 0.6);
    }
    shake = Math.max(0, shake - dt * 1.8);
    // dying: the shot throws the head aside and it falls onto the table
    if (camState.deadT >= 0 && meF) {
      camState.deadT += dt;
      const k = Math.min(1, camState.deadT / 1.1), e = k * k * (3 - 2 * k);
      camera.position.y -= e * 0.36;
      camera.position.addScaledVector(v3(-Math.cos(meF.angle), 0, -Math.sin(meF.angle)), e * 0.28);
      camera.rotateZ(e * 1.25); camera.rotateX(-e * 0.5);
    }
    // hanged: the view jerks up with the body, then turns slowly on the rope and goes down to the table
    if (camState.hangT >= 0 && meF) {
      camState.hangT += dt;
      const k = Math.min(1, camState.hangT / 0.5);
      camera.rotateX(-0.55 * k - Math.min(0.5, camState.hangT * 0.05));
      camera.rotateZ(0.45 * k + Math.sin(camState.hangT * 1.4) * 0.12 / (1 + camState.hangT * 0.2));
      camera.rotateY(Math.sin(camState.hangT * 0.9) * 0.25);
    }
    const fovT = mirrorOn && meF ? 40 : 55 - (meF ? meF.hold * 6 : 0) - (targeted ? 4 : 0);
    camera.fov = ease(camera.fov, fovT, 5, dt);
    camera.updateProjectionMatrix();
  }

  /* ======================= name plates ======================= */
  function renderPlates() {
    if (!S) return;
    for (const f of figs.values()) {
      const p = f.p;
      if (!p) continue;
      const lab = (X.labels && X.labels[p.id]) || {};
      const tag = [p.id === S.hostId ? 'host' : '', p.id === ME ? 'you' : ''].filter(Boolean).join(' · ');
      f.label.querySelector('b').textContent = p.name.toUpperCase() + (tag ? `  ${tag}` : '');
      f.label.querySelector('span').textContent = lab.state || '';
      f.label.classList.toggle('turn', !!lab.turn);
      f.label.classList.toggle('dead', p.fate === 'shot');
      f.label.querySelector('i').style.display = lab.turn && S.phase === 'turn' ? '' : 'none';
      const aimable = X.canAim && p.alive && (p.id !== ME || S.aimId !== ME);
      if (aimable) f.label.dataset.aimable = '1'; else delete f.label.dataset.aimable;
      syncPaper(f);
    }
  }
  let hudEl = null, hudBox = null, hudAt = 0;
  function placeLabels(dt = 0) {
    const w = host.clientWidth, h = host.clientHeight;
    // where the table's numbers sit, measured a few times a second
    hudAt -= dt;
    if (hudAt <= 0) {
      hudAt = 0.25;
      hudEl = hudEl || document.getElementById('center');
      const hr = hudEl && hudEl.offsetParent ? hudEl.getBoundingClientRect() : null, base = host.getBoundingClientRect();
      hudBox = hr && hr.width ? { r: hr.right - base.left, b: hr.bottom - base.top } : null;
    }
    for (const f of figs.values()) {
      // what they say floats beside the head and fades
      if (f.says && f.says.length) {
        const hp = f.headWorld().add(v3(0, 0.12, 0)).project(camera);
        f.says.forEach((s, i) => {
          s.t += dt;
          if (s.t > 3.2) { s.el.remove(); s.dead = true; return; }
          s.el.style.display = hp.z < 1 && hp.z > -1 ? '' : 'none';
          s.el.style.opacity = String(Math.min(1, s.t * 5) * Math.min(1, (3.2 - s.t) * 1.6));
          s.el.style.transform = `translate(${((hp.x + 1) / 2 * w).toFixed(1)}px, ${((1 - hp.y) / 2 * h - (f.says.length - 1 - i) * 22).toFixed(1)}px) translate(-50%, -100%)`;
        });
        f.says = f.says.filter(s => !s.dead);
      }
      if (f.isMe) { f.label.style.display = 'none'; continue; }
      const p = f.headWorld().add(v3(0, 0.27, 0)).project(camera);
      const vis = p.z < 1 && p.z > -1;
      f.pan = Math.max(-1, Math.min(1, p.x * (p.z < 1 ? 1 : -1)));
      f.label.style.display = vis ? '' : 'none';
      let lx = (p.x + 1) / 2 * w, ly = (1 - p.y) / 2 * h;
      // a name never runs through the table's numbers: it ducks below them
      if (hudBox && lx - 90 < hudBox.r && ly - 44 < hudBox.b) ly = hudBox.b + 46;
      f.label.style.transform = `translate(${lx.toFixed(1)}px, ${ly.toFixed(1)}px) translate(-50%, -100%)`;
      const em = f.label.querySelector('em');
      if (em && timerF !== null && S && S.turnId === f.id) em.style.transform = `scaleX(${timerF})`;
    }
  }
  function toScreen(world) {
    const r = host.getBoundingClientRect(), p = world.clone().project(camera);
    return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height };
  }
  function anchor(id) {
    const f = figs.get(id);
    if (!f || !host) return null;
    if (f.isMe) { const r = host.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom - 40 }; }
    return toScreen(f.headWorld().add(v3(0, 0.33, 0)));
  }
  function paperRect(id) {
    const f = figs.get(id);
    if (!f || !host) return null;
    const out = v3(Math.cos(f.angle), 0, Math.sin(f.angle));
    const pr = f.isMe ? 0.3 : 0.47;
    return toScreen(v3(out.x * pr, TABLE_Y, out.z * pr));
  }

  /* ======================= the loop ======================= */
  const FX = {
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.03 }, uVig: { value: 0.25 }, uAb: { value: 0 }, uRed: { value: 0 }, tLens: { value: null }, uLens: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse, tLens; uniform float uTime, uGrain, uVig, uAb, uRed, uLens; varying vec2 vUv;
      float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime * 3.7) * 43758.5453); }
      void main(){
        vec2 c = vUv - 0.5;
        float ab = uAb * 0.04 * dot(c, c) * 4.0;
        vec3 col = vec3(texture2D(tDiffuse, vUv + c * ab).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - c * ab).b);
        float v = smoothstep(0.95, 0.25, length(c) * (1.0 + uVig));
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float mx = max(col.r, 1e-4), red = smoothstep(0.72, 0.93, (col.r - max(col.g, col.b)) / mx);
        col = mix(vec3(lum), col, mix(0.6, 1.1, red));
        col.r *= 1.0 + red * 0.06;
        col += vec3(-0.012, 0.0, 0.016) * (1.0 - smoothstep(0.0, 0.25, lum));
        col *= mix(vec3(1.0), vec3(1.07, 1.0, 0.88), smoothstep(0.3, 0.9, lum));
        col *= mix(0.08, 1.0, v);
        col = mix(col, col * vec3(1.5, 0.45, 0.4), uRed);
        if (uLens > 0.0) { float m = texture2D(tLens, vUv).a; vec3 bl = mix(vec3(0.3, 0.0, 0.016), vec3(0.11, 0.0, 0.006), smoothstep(0.55, 1.0, m)); col = mix(col, bl + col * vec3(0.45, 0.03, 0.03), m * 0.92 * uLens); }
        col += (rnd(vUv * 900.0) - 0.5) * uGrain;
        gl_FragColor = vec4(col, 1.0);
      }`
  };

  let last = performance.now(), realDt = 0, paused = false;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - last) / 1000);
    realDt = Math.max(0, (now - last) / 1000);
    last = now;
    if (!host || !host.offsetParent || paused) return;
    if (attract) stepAttract(dt);
    frame(dt);
    updateCamera(dt);
    // the lamp swings and settles; it can not hold steady when the odds are bad
    swing.vx += (-9.8 / 1.95 * swing.x - 0.35 * swing.vx) * dt; swing.vz += (-9.8 / 1.95 * swing.z - 0.35 * swing.vz) * dt;
    swing.x += swing.vx * dt; swing.z += swing.vz * dt;
    lampPivot.rotation.set(swing.x, 0, swing.z);
    flicker = Math.max(0, flicker - dt * 2.5);
    if (!reduced && danger > 0.45 && Math.random() < dt * 0.6) flicker = 0.4;
    const dim = flicker > 0 ? (Math.random() < 0.5 ? 0.25 : 1) : 1;
    if (room && room.flicker && !reduced && Math.random() < dt * room.flicker) flicker = Math.max(flicker, 0.25);
    lampLight.intensity = lampBase * dim;
    wideLight.intensity = 4 * dim * (lampBase / 9);
    if (room) for (const fn of room.step) fn(dt, now / 1000);
    if (beam) beam.material.uniforms.uOp.value = 0.06 * dim;
    if (dust) dust.step(dt, p => {
      p.ph += dt * 0.4;
      p.x += Math.sin(p.ph * 1.3) * dt * 0.01; p.z += Math.cos(p.ph * 0.9) * dt * 0.01; p.y += Math.sin(p.ph * 0.7) * dt * 0.006 + swing.vx * dt * 0.02;
      const coneR = 0.08 + (2.05 - p.y) * 0.78, d = Math.hypot(p.x, p.z);
      p.lit = Math.max(0, 1 - d / Math.max(0.05, coneR)) * dim;
      return true;
    });
    const bc = room ? room.lamp.bulb : [4, 3.1, 2];
    bulbMat.color.setRGB(bc[0] * dim, bc[1] * dim, bc[2] * dim);
    aberr = Math.max(0, aberr - dt * 1.5);
    const meF = ME && figs.get(ME);
    const targeted = S && meF && S.aimId === ME && S.turnId !== ME && (S.phase === 'turn' || S.phase === 'suspense');
    fxPass.uniforms.uTime.value = now / 1000;
    fxPass.uniforms.uAb.value = aberr * 1.2 + (meF ? meF.hold * 0.3 : 0);
    lensFade = Math.max(0, lensFade - dt * (lensFade > 0.6 ? 0.06 : 0.18));
    fxPass.uniforms.uLens.value = camState.deadT >= 0 && lensTex ? Math.min(1, camState.deadT * 10) : lensTex ? Math.min(1, lensFade * 1.4) * 0.85 : 0;
    if (fxPass.uniforms.uLens.value > 0) stepLens(dt);
    fxPass.uniforms.uRed.value = ease(fxPass.uniforms.uRed.value, targeted ? 0.35 : meF && meF.dead ? 0.6 : 0, 3, dt);
    fxPass.uniforms.uVig.value = 0.25 + danger * 0.35 + (meF ? meF.hold * 0.4 : 0);
    bloom.strength = 0.28 + gun.flashT * 1.4;
    composer.render();
    placeLabels(dt);
  }

  function resize() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const scale = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    for (const ps of [blood, fire, smoke]) ps.mat.uniforms.uScale.value = scale;
  }

  function mount(container) {
    host = container;
    renderer = new THREE.WebGLRenderer({ antialias: !LOW, powerPreference: 'high-performance' });
    renderer.setPixelRatio(LOW ? Math.min(1, window.devicePixelRatio || 1) * 0.85 : Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.85;
    renderer.domElement.className = 'sc3-canvas';
    host.appendChild(renderer.domElement);
    labelLayer = document.createElement('div');
    labelLayer.className = 'sc3-labels';
    host.appendChild(labelLayer);
    scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.12;
    camera = new THREE.PerspectiveCamera(55, 1, 0.03, 30);
    camera.position.set(0, 1.2, 1.4);
    buildRoom();
    gun = buildGun();
    const soft = radialTex([[0, 'rgba(255,255,255,1)'], [0.45, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']]);
    const drop = radialTex([[0, 'rgba(255,255,255,1)'], [0.7, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]);
    blood = new Particles(1400, false, drop);
    smoke = new Particles(900, false, soft);
    fire = new Particles(1200, true, soft);
    house = makeHouse({ scene, figs, TABLE_Y, v3, rand, cnv, tex, UP, handBasis, sm, lerpV, camAxes, glassMat, camera, smoke, glowTex: soft,
      state: () => S, me: () => ME, mirror: () => mirrorOn });
    decals = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), new THREE.MeshStandardMaterial({ color: 0x48020b, roughness: 0.2, transparent: true, alphaMap: blobTex(), metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2 }), 900);
    decals.count = 0; decals.frustumCulled = false; scene.add(decals);
    for (let i = 0; i < 2; i++) { const l = new THREE.PointLight(0xff8a30, 0, 3.5, 2); l.userData.busy = false; scene.add(l); fireLights.push(l); }
    dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshPhysicalMaterial({ color: 0x5e030e, roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.3 }), 2600);
    dropMesh.count = 0; dropMesh.frustumCulled = false; scene.add(dropMesh);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.14, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.25, transparent: true, alphaMap: splatTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 700);
      m.setColorAt(0, splatCol.setHex(0x50030c));
      m.count = 0; m.frustumCulled = false; scene.add(m); splatMeshes.push(m);
    }
    // on the floor it soaks into the dust: dark and dull
    for (let i = 0; i < 2; i++) {
      const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0, envMapIntensity: 0.5, transparent: true, alphaMap: splatTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 500);
      m.setColorAt(0, splatCol.setHex(0x300108));
      m.count = 0; m.frustumCulled = false; scene.add(m); floorSplats.push(m);
    }
    // dust turning slowly in the light
    dust = new Particles(420, true, soft);
    for (let i = 0; i < 420; i++) {
      const a = rand(0, Math.PI * 2), rr = Math.sqrt(Math.random()) * 0.95;
      dust.add({ x: Math.cos(a) * rr, y: rand(0.85, 2.05), z: Math.sin(a) * rr, vx: 0, vy: 0, vz: 0, t: 0, life: 1e9, ph: rand(0, 6.3), lit: 0, sz: rand(0.004, 0.009),
        color: () => [1, 0.85, 0.65], alpha() { return 0.5 * this.lit * (0.6 + 0.4 * Math.sin(this.ph * 3)); }, size() { return this.sz; } });
    }
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.28, 0.5, 0.92);
    if (!LOW) composer.addPass(bloom);
    fxPass = new ShaderPass(FX);
    composer.addPass(fxPass);
    composer.addPass(new OutputPass());
    resizeObs = new ResizeObserver(resize);
    resizeObs.observe(host);
    resize();
    // the mouse leans your view a little; clicking a figure aims at them
    host.addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect();
      camState.mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      camState.my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      host.style.cursor = pickFig(e) ? 'crosshair' : '';
    });
    host.addEventListener('pointerleave', () => { camState.mx = camState.my = 0; });
    host.addEventListener('click', e => { const f = pickFig(e); if (f) f.label.click(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { for (const f of figs.values()) f.paperInfo = null; renderPlates(); });
    requestAnimationFrame(loop);
  }

  const ray = new THREE.Raycaster();
  function pickFig(e) {
    if (!X.canAim) return null;
    const r = host.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    let best = null, bd = 1e9;
    for (const f of figs.values()) {
      if (!f.p || !f.p.alive || f.isMe || !f.label.dataset.aimable) continue;
      const c = f.headWorld().add(v3(0, -0.2, 0));
      const d = ray.ray.distanceToPoint(c);
      if (d < 0.3 && d < bd) { bd = d; best = f; }
    }
    return best;
  }

  return {
    mount, sync, renderPlates, holdAnim, holdProgress, pull, click, bang, burn, reset, haunt, anchor, paperRect,
    // the other games of the house
    play: e => { if (house) house.play(e); },
    exec: (id, how, ms) => { if (house) house.exec(id, how, ms); },
    die: (id, how, by, seed) => quietDeath(id, how, by, seed),
    gameLoad: () => {},
    gameTurn: () => {},
    pickCup: i => { if (house) house.pickCup(i); },
    // your free hand: 'drink' or 'smoke'. Returns false when the hand is busy or there is nothing to do it with.
    act: (id, kind) => { const f = figs.get(id); if (!f || f.dead || f.fear > 0.1) return false; return startAct(f, kind); },
    habit: id => { const f = figs.get(id); return f ? f.habit : null; },
    mirror: on => { mirrorOn = !!on; },
    attract: (el, map) => setAttract(el, map),
    spin: sec => turnDrum(14 + ((Math.random() * 7) | 0), sec),
    forceFall: k => { forceFall = k || null; },
    pause: on => { paused = !!on; },
    camInfo: () => ({ pos: camera.position.toArray().map(v => +v.toFixed(2)), fov: camera.fov, paused, room: room && room.kind, cs: camState.pos && camState.pos.toArray().map(v => +v.toFixed(2)), look: camState.look && camState.look.toArray().map(v => +v.toFixed(2)), lamp: lampLight.intensity }),
    splatInfo: () => ({ table: splatMeshes.map(m => m.count), floor: floorSplats.map(m => m.count), decals: decals.count, drops: drops.length,
      sample: floorSplats.flatMap(m => Array.from({ length: Math.min(3, m.count) }, (_, i) => { const mm = new THREE.Matrix4(); m.getMatrixAt(i, mm); return new THREE.Vector3().setFromMatrixPosition(mm).toArray().map(v => +v.toFixed(2)); })),
      tsample: splatMeshes.flatMap(m => Array.from({ length: Math.min(2, m.count) }, (_, i) => { const mm = new THREE.Matrix4(); m.getMatrixAt(i, mm); return new THREE.Vector3().setFromMatrixPosition(mm).toArray().map(v => +v.toFixed(2)); })) }),
    gunInfo: () => ({ drum: +gun.drumAng.toFixed(2), target: +gun.drumTarget.toFixed(2), bloody: gun.bloody, kick: gun.kick }),
    looks: () => LOOKS.slice(),
    burnAlone: (...a) => Flat.burnAlone(...a),
    mood: d => { danger = d; },
    timer: f => { timerF = f; },
    is3D: true, deathDelay: 1500,
    debugBang: (s, v) => { bang(s, v); const f = figs.get(v); return f ? f.headWorld().toArray() : null; },
    debugFear: (id, on) => { const f = figs.get(id); if (f) f.forceFear = !!on; },
    headAt: id => { const f = figs.get(id); return f ? f.headWorld().toArray() : null; },
    debugCam: o => { dbgCam = o ? { pos: v3(...o.pos), look: v3(...o.look), fov: o.fov } : null; },
    heads: () => [...figs.values()].map(f => ({ id: f.id, look: f.look, head: f.headWorld().toArray().map(v => +v.toFixed(3)), out: [Math.cos(f.angle), 0, Math.sin(f.angle)] })),
    pools: () => [...figs.values()].map(f => ({ id: f.id, dead: f.dead, thud: !!f.thud, lobes: !!f.poolLobes, parts: f.poolParts.map(m => [m.visible, +m.scale.x.toFixed(3), m.position.toArray().map(v => +v.toFixed(2))]), soak: f.soakOn, lean: +f.lean.toFixed(2) })),
    debug: () => ({ holder: gun.holder && gun.holder.id, gun: gun.g.position.toArray().map(v => +v.toFixed(3)), target: gun.target.toArray().map(v => +v.toFixed(3)),
      hands: [...figs.values()].map(f => ({ id: f.id, H: f.arms[0].H ? f.arms[0].H.toArray().map(v => +v.toFixed(3)) : null, hand: f.arms[0].hand.toArray().map(v => +v.toFixed(3)) })) })
  };
}
