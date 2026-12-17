/*
  DEAD FILE: the table, in 3D and in first person.
  You sit at your own chair; your gloved hands rest on the table. The others sit around it in masks under one
  hanging lamp. The gun slides to whoever holds the turn; they hold it to their own temple or aim it at a friend.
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
  let camState = { yaw: 0, pitch: 0, mx: 0, my: 0, deadT: -1 };
  let gun, blood, fire, smoke, decals, decalCount = 0, dust, beam;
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

  // a sphere's front (+z) sits at u = 0.25 on its texture
  function maskCanvas(kind) {
    const W = 1024, H = 512;
    const [c, g] = cnv(W, H);
    const fx = W * 0.25, ey = H * 0.47;
    const hole = (x, y, rx, ry, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#020101'; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.restore(); };
    if (kind === 'sack') {
      g.fillStyle = '#5c4830'; g.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 3) { g.fillStyle = `rgba(${rand(16, 50) | 0},${rand(12, 36) | 0},${rand(6, 22) | 0},${rand(0.18, 0.42)})`; g.fillRect(0, y, W, 1.5); }
      for (let x = 0; x < W; x += 3) { g.fillStyle = `rgba(160,128,84,${rand(0.04, 0.15)})`; g.fillRect(x, 0, 1.3, H); }
      grime(g, W, H, 46, 0.45);
      for (const s of [-1, 1]) {
        const x = fx + s * W * 0.043, y = ey + (s > 0 ? 6 : -4);
        hole(x, y, W * (s > 0 ? 0.022 : 0.026), H * (s > 0 ? 0.058 : 0.048), s * 0.2);
        g.strokeStyle = 'rgba(96,12,12,.95)'; g.lineWidth = 3;
        for (let a = 0; a < Math.PI * 2; a += 0.55) line(g, x + Math.cos(a) * W * 0.03, y + Math.sin(a) * H * 0.07, x + Math.cos(a) * W * 0.04, y + Math.sin(a) * H * 0.09);
        drip(g, x + rand(-6, 6), y + H * 0.06, rand(60, 140), 4);
      }
      const my = H * 0.67;
      g.strokeStyle = '#140a05'; g.lineWidth = 4; line(g, fx - W * 0.05, my, fx + W * 0.05, my + 4);
      g.strokeStyle = 'rgba(120,14,14,.95)'; g.lineWidth = 3;
      for (let i = -5; i <= 5; i++) { const x = fx + i * W * 0.0095; line(g, x - 5, my - 11, x + 5, my + 12); line(g, x + 5, my - 11, x - 5, my + 12); }
      drip(g, fx + 10, my + 8, 90, 3);
    } else if (kind === 'doll') {
      g.fillStyle = '#d9d1c2'; g.fillRect(0, 0, W, H);
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(60,50,40,.25)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      grime(g, W, H, 14, 0.18);
      // cracks
      g.strokeStyle = 'rgba(30,24,20,.85)'; g.lineWidth = 1.6;
      for (let k = 0; k < 7; k++) {
        let x = fx + rand(-90, 90), y = rand(H * 0.25, H * 0.8);
        g.beginPath(); g.moveTo(x, y);
        for (let i = 0; i < 14; i++) { x += rand(-16, 16); y += rand(-14, 14); g.lineTo(x, y); }
        g.stroke();
      }
      for (const s of [-1, 1]) {
        const x = fx + s * W * 0.04, y = ey;
        hole(x, y, W * 0.022, H * 0.042, s * -0.25);
        blot(g, x, y, W * 0.035, 'rgba(10,6,6,.45)');
        drip(g, x + s * 4, y + H * 0.05, rand(110, 170), 4, 'rgba(120,6,12,.95)');
        blot(g, x + s * W * 0.02, H * 0.6, W * 0.025, 'rgba(170,70,70,.35)');
      }
      g.fillStyle = 'rgba(80,6,10,.95)';
      g.beginPath(); g.ellipse(fx, H * 0.69, W * 0.012, H * 0.012, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(40,8,8,.9)'; g.lineWidth = 2; line(g, fx - W * 0.02, H * 0.69, fx + W * 0.02, H * 0.695);
      // the back is hair
      g.fillStyle = '#070606'; g.fillRect(W * 0.45, 0, W * 0.55, H); g.fillRect(0, 0, W * 0.06, H);
      g.fillRect(0, 0, W, H * 0.16);
    } else if (kind === 'gas') {
      g.fillStyle = '#15161a'; g.fillRect(0, 0, W, H);
      grime(g, W, H, 30, 0.5);
      for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(255,255,255,${rand(0.03, 0.07)})`; g.lineWidth = rand(1, 3); line(g, rand(0, W), rand(0, H), rand(0, W), rand(0, H)); }
      splat(g, fx + 60, H * 0.62, 9, 'rgba(70,6,8,.8)');
    } else {
      g.fillStyle = '#7f7a6e'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 46; i++) {
        const y = rand(-40, H), h = rand(14, 34), tilt = rand(-0.22, 0.22);
        g.save(); g.translate(rand(-200, 0), y); g.rotate(tilt);
        const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(196,190,174,.4)'); gr.addColorStop(0.55, 'rgba(140,134,120,.25)'); gr.addColorStop(1, 'rgba(26,22,18,.45)');
        g.fillStyle = gr; g.fillRect(0, 0, W + 400, h);
        g.strokeStyle = 'rgba(20,16,12,.35)'; g.lineWidth = 1.2; line(g, 0, h, W + 400, h);
        g.restore();
      }
      grime(g, W, H, 30, 0.35);
      for (let i = 0; i < 8; i++) blot(g, rand(0, W), rand(H * 0.2, H), rand(14, 50), `rgba(110,10,12,${rand(0.35, 0.75)})`);
      // one eye shows through the wrapping; the other is soaked through
      blot(g, fx - W * 0.042, ey, W * 0.04, 'rgba(8,4,4,.95)');
      blot(g, fx + W * 0.042, ey, W * 0.03, 'rgba(120,8,12,.8)');
      g.strokeStyle = 'rgba(20,10,8,.9)'; g.lineWidth = 5; line(g, fx - W * 0.03, H * 0.68, fx + W * 0.035, H * 0.69);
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
  function buildRoom() {
    scene.fog = new THREE.FogExp2(0x050403, 0.13);
    scene.background = new THREE.Color(0x030202);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: concreteTex('#2a2723', 70), roughness: 0.95 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const wallMat = new THREE.MeshStandardMaterial({ map: concreteTex('#26231f', 50), roughness: 1, side: THREE.BackSide });
    const room = new THREE.Mesh(new THREE.BoxGeometry(7, 4.2, 7), wallMat);
    room.position.y = 2.1; room.receiveShadow = true; scene.add(room);
    // the table
    const wood = new THREE.MeshStandardMaterial({ map: woodTex(), roughness: 0.55, metalness: 0.05 });
    const top = new THREE.Mesh(new THREE.CylinderGeometry(TABLE_R, TABLE_R, 0.05, 96), wood);
    top.position.y = TABLE_Y - 0.025; top.receiveShadow = true; top.castShadow = true; scene.add(top);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(TABLE_R, 0.026, 12, 120), new THREE.MeshStandardMaterial({ color: 0x1a100a, roughness: 0.5 }));
    rim.rotation.x = Math.PI / 2; rim.position.y = TABLE_Y - 0.026; scene.add(rim);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.32, TABLE_Y - 0.05, 24), new THREE.MeshStandardMaterial({ color: 0x120c08, roughness: 0.7 }));
    leg.position.y = (TABLE_Y - 0.05) / 2; leg.castShadow = true; scene.add(leg);
    // the lamp hangs on a cord from the dark
    lampPivot = new THREE.Group(); lampPivot.position.set(0, 4.1, 0); scene.add(lampPivot);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.9, 6), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
    cord.position.y = -0.95; lampPivot.add(cord);
    const lamp = new THREE.Group(); lamp.position.y = -1.95; lampPivot.add(lamp);
    const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1c1d1a, metalness: 0.7, roughness: 0.45, side: THREE.DoubleSide });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.25, 0.17, 40, 1, true), shadeMat);
    lamp.add(shade);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.245, 0.165, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0x6b5a3e, side: THREE.BackSide }));
    lamp.add(inner);
    bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.1, 2) });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 20, 16), bulbMat);
    bulb.position.y = -0.06; lamp.add(bulb);
    lampLight = new THREE.SpotLight(0xffd6a0, 9, 0, 1.12, 0.75, 1.4);
    lampLight.position.set(0, -0.07, 0);
    lampLight.castShadow = true;
    lampLight.shadow.mapSize.set(2048, 2048);
    lampLight.shadow.bias = -0.0004;
    lampLight.shadow.normalBias = 0.02;
    lampLight.shadow.camera.near = 0.1; lampLight.shadow.camera.far = 6;
    lamp.add(lampLight);
    // the beam itself, faint in the dark
    beam = new THREE.Mesh(new THREE.ConeGeometry(1.08, 1.4, 48, 1, true), new THREE.ShaderMaterial({
      uniforms: { uOp: { value: 0.06 } },
      vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform float uOp; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float h = clamp(0.5 + vY / 1.4, 0.0, 1.0); float f = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(vec3(1.0, 0.82, 0.6) * uOp * h * h * f, 1.0); }',
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    }));
    beam.position.y = -0.07 - 0.7; lamp.add(beam);
    const tgt = new THREE.Object3D(); tgt.position.set(0, -2, 0); lamp.add(tgt); lampLight.target = tgt;
    fillLight = new THREE.HemisphereLight(0x3a3a48, 0x1a0e08, 0.55);
    scene.add(fillLight);
    const wide = new THREE.SpotLight(0xffcf9a, 4, 0, 1.45, 1, 1.3);
    wide.position.set(0, -0.07, 0); lamp.add(wide);
    const wt = new THREE.Object3D(); wt.position.set(0, -2, 0); lamp.add(wt); wide.target = wt;
  }

  /* ======================= the gun ======================= */
  function buildGun() {
    const g = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({ color: 0x2b2b2e, metalness: 0.92, roughness: 0.3, envMapIntensity: 0.6 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x3a2213, roughness: 0.55, envMapIntensity: 0.3 });
    const mesh = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
    const shape = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
    const ext = (s, depth) => { const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2, curveSegments: 8 }); geo.translate(0, 0, -depth / 2); return geo; };
    mesh(ext(shape([[-0.034, 0.046], [0.056, 0.046], [0.06, 0.014], [0.022, 0.0], [0.006, -0.012], [-0.006, -0.01], [-0.03, 0.012]]), 0.02), metal, 0, 0, 0);
    const grip = new THREE.Shape();
    grip.moveTo(-0.03, 0.012); grip.lineTo(0.0, 0.0); grip.bezierCurveTo(0.006, -0.04, 0.0, -0.08, -0.014, -0.102);
    grip.lineTo(-0.048, -0.098); grip.bezierCurveTo(-0.054, -0.06, -0.046, -0.02, -0.03, 0.012);
    mesh(ext(grip, 0.026), wood, 0, 0, 0);
    const barrel = mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.135, 20), metal, 0.122, 0.034, 0); barrel.rotation.z = Math.PI / 2;
    mesh(new THREE.BoxGeometry(0.11, 0.012, 0.016), metal, 0.114, 0.02, 0);
    mesh(new THREE.BoxGeometry(0.004, 0.006, 0.004), metal, 0.186, 0.046, 0);
    const drum = mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.042, 24), metal, 0.032, 0.03, 0); drum.rotation.z = Math.PI / 2;
    for (let i = 0; i < 6; i++) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.004, 0.006), new THREE.MeshStandardMaterial({ color: 0x111112, metalness: 0.8, roughness: 0.5 }));
      const a = i / 6 * Math.PI * 2; f.position.set(0.032, 0.03 + Math.cos(a) * 0.02, Math.sin(a) * 0.02); f.rotation.x = a; g.add(f);
    }
    const guard = mesh(new THREE.TorusGeometry(0.016, 0.0028, 8, 18, Math.PI), metal, 0.014, -0.004, 0); guard.rotation.z = Math.PI;
    mesh(new THREE.BoxGeometry(0.004, 0.018, 0.006), metal, 0.012, -0.006, 0).rotation.z = 0.3;
    const hammer = new THREE.Group(); hammer.position.set(-0.03, 0.044, 0); g.add(hammer);
    const hm = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.026, 0.008), metal); hm.position.set(-0.004, 0.01, 0); hm.rotation.z = 0.5; hm.castShadow = true; hammer.add(hm);
    const muzzle = new THREE.Object3D(); muzzle.position.set(0.19, 0.034, 0); g.add(muzzle);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.006, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    hole.position.set(0.1905, 0.034, 0); hole.rotation.y = Math.PI / 2; g.add(hole);
    const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex(), color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    flash.scale.set(0.3, 0.3, 1); muzzle.add(flash);
    const flashLight = new THREE.PointLight(0xffb060, 0, 5, 2); muzzle.add(flashLight);
    // a gloved hand that comes with the gun when someone holds it
    const fist = makeHand(true);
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
      g, hammer, muzzle, flash, flashLight, fist, laser, dot,
      pos: v3(0, TABLE_Y + 0.016, 0), quat: new THREE.Quaternion(), holder: null, slideFrom: null,
      target: v3(0, TABLE_Y + 0.016, 0), yaw: 0.4, tyaw: 0.4, flashT: 0, hammerVal: 0, dropped: false
    };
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

  // a leather-gloved hand. +z is where the fingers point, +y is the back of the hand. Fingers have three joints.
  function makeHand(grip) {
    const h = new THREE.Group();
    const palm = new THREE.Mesh(new RoundedBoxGeometry(0.078, 0.026, 0.082, 3, 0.011), gloveMat); palm.castShadow = true; h.add(palm);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.035, 0.055, 18), gloveMat);
    cuff.rotation.x = Math.PI / 2; cuff.position.z = -0.058; cuff.castShadow = true; h.add(cuff);
    const xs = [-0.027, -0.009, 0.009, 0.027], lens = [0.037, 0.045, 0.047, 0.043];
    const bends = grip ? [1.25, 1.35, 0.95] : [0.2, 0.3, 0.2];
    xs.forEach((x, i) => {
      let parent = new THREE.Group(); parent.position.set(x, -0.002, 0.039); h.add(parent);
      let r = 0.0092;
      [0.45, 0.32, 0.23].forEach((f, j) => {
        const seg = new THREE.Group(); seg.rotation.x = bends[j] + (grip ? 0 : rand(-0.1, 0.1)); parent.add(seg);
        const len = lens[i] * f;
        const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len - r), 3, 8), gloveMat);
        m.rotation.x = Math.PI / 2; m.position.z = len / 2; m.castShadow = true; seg.add(m);
        const next = new THREE.Group(); next.position.z = len; seg.add(next);
        parent = next; r *= 0.9;
      });
    });
    let tp = new THREE.Group(); tp.position.set(0.04, -0.006, -0.008); tp.rotation.set(grip ? 0.5 : 0.25, grip ? 0.9 : 0.75, 0); h.add(tp);
    for (const [len, b] of [[0.03, 0], [0.026, grip ? 0.6 : 0.25]]) {
      const seg = new THREE.Group(); seg.rotation.x = b; tp.add(seg);
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, len - 0.0105, 3, 8), gloveMat);
      m.rotation.x = Math.PI / 2; m.position.z = len / 2; seg.add(m);
      const n = new THREE.Group(); n.position.z = len; seg.add(n); tp = n;
    }
    return h;
  }

  // a heavy cloak over a hunched body: folds below, a bowed upper back, shoulders rolled forward
  function cloakGeometry(seed) {
    const prof = [[0.25, -0.08], [0.255, 0.0], [0.228, 0.09], [0.19, 0.2], [0.188, 0.3], [0.2, 0.37], [0.207, 0.42], [0.19, 0.46], [0.135, 0.49], [0.085, 0.515], [0.06, 0.55], [0.054, 0.6]];
    const geo = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 72);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(x, z);
      const low = Math.max(0, Math.min(1, (0.42 - y) / 0.5));
      let k = 1 + (Math.sin(a * 9 + seed) * 0.03 + Math.sin(a * 17 + seed * 2.3) * 0.015 + Math.sin(a * 5 + y * 20 + seed) * 0.012) * low;
      const back = Math.max(0, -Math.cos(a));
      k += back * 0.16 * Math.exp(-(((y - 0.38) / 0.09) ** 2));
      k += Math.abs(Math.sin(a)) * 0.1 * Math.exp(-(((y - 0.43) / 0.05) ** 2));
      x *= k; z *= k;
      z += 0.035 * Math.exp(-(((y - 0.45) / 0.08) ** 2)) * (1 - back);
      // the chest caves in under the rolled shoulders
      const front = Math.max(0, Math.cos(a));
      z *= 1 - 0.16 * front * front * Math.exp(-(((y - 0.3) / 0.1) ** 2));
      // a long crease down from each collarbone
      x += Math.sin(a) * 0.012 * Math.exp(-(((Math.abs(a) - 0.55) / 0.12) ** 2)) * Math.max(0, Math.min(1, (y + 0.05) / 0.4));
      pos.setXYZ(i, x, y, z * 0.74);
    }
    geo.computeVertexNormals();
    return geo;
  }
  // a sleeve: an open, wrinkled tube. The +y end is the far end of the limb.
  function sleeveGeometry(rFar, rNear, len, seed) {
    const g = new THREE.CylinderGeometry(rFar, rNear, len, 22, 8, true);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), a = Math.atan2(x, z);
      const k = 1 + Math.sin(a * 6 + y * 40 + seed) * 0.06 + Math.sin(a * 11 + seed) * 0.03 + Math.sin(y * 70 + a * 2) * 0.025;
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
  const LOOKS = ['sack', 'doll', 'gas', 'wrap'];
  const COATS = ['#221e1a', '#1c1e22', '#201c18', '#231e1a'];

  class Figure {
    constructor(id, li, isMe) {
      this.id = id; this.li = li; this.look = LOOKS[li]; this.isMe = isMe;
      this.root = new THREE.Group(); scene.add(this.root);
      this.angle = 0; this.tangle = 0;
      this.lean = 0.2; this.roll = 0; this.yaw = 0; this.headP = 0.3; this.headY = 0; this.headR = 0;
      this.hold = 0; this.holdTarget = 0; this.holdRamp = 0;
      this.breath = rand(0, 6); this.dead = false; this.deadT = 0; this.shut = 0; this.wide = 0; this.snap = v3();
      this.hand = null; this.gunAxis = v3(0, 0, 1); this.alive = true; this.gone = false; this.op = 1;
      const coat = new THREE.MeshStandardMaterial({ map: fabricTex(COATS[li], true), normalMap: clothNormal, normalScale: new THREE.Vector2(1.9, 1.9), roughness: 0.93, side: THREE.DoubleSide });
      this.coat = coat;
      this.chair = makeChair(); this.root.add(this.chair);
      this.torso = new THREE.Group(); this.torso.position.set(0, 0.5, -0.05); this.root.add(this.torso);
      const body = new THREE.Mesh(cloakGeometry(li * 1.7 + 0.3), coat); body.castShadow = true; body.receiveShadow = true; this.torso.add(body);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.12, 16), new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 0.8 }));
      neck.position.set(0, 0.58, 0.015); this.torso.add(neck);
      this.head = new THREE.Group(); this.head.position.set(0, 0.62, 0.025); this.torso.add(this.head);
      this.buildHead();
      if (this.look === 'gas' || this.look === 'wrap') {
        const hood = new THREE.Mesh(hoodGeometry(), coat); hood.castShadow = true; this.head.add(hood);
      }
      this.bodyParts = [body, neck, this.head];
      // legs under the table
      for (const s of [-1, 1]) {
        const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.34, 4, 10), coat); th.rotation.x = Math.PI / 2; th.position.set(s * 0.1, 0.5, 0.15); th.castShadow = true; this.root.add(th);
        const sh = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.38, 4, 10), coat); sh.position.set(s * 0.1, 0.26, 0.34); this.root.add(sh);
      }
      // arms: [right (the gun arm), left]
      this.arms = [0, 1].map(k => {
        const up = new THREE.Mesh(sleeveGeometry(0.046, 0.056, L1 + 0.03, li + k * 3), coat);
        const fo = new THREE.Mesh(sleeveGeometry(isMe ? 0.044 : 0.054, isMe ? 0.036 : 0.044, L2 * 0.88, li * 2 + k), coat);
        const elbow = new THREE.Mesh(new THREE.SphereGeometry(isMe ? 0.038 : 0.046, 16, 12), coat);
        up.castShadow = fo.castShadow = elbow.castShadow = true;
        const flat = makeHand(false);
        scene.add(up, fo, elbow, flat);
        return { up, fo, elbowBall: elbow, flat, hand: v3(), elbow: v3(), handT: v3(), init: false };
      });
      // things on the table
      this.paperMat = null; this.paper = null; this.paperInfo = '';
      this.pool = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ color: 0x52030c, roughness: 0.05, metalness: 0.1, envMapIntensity: 1.4, transparent: true, alphaMap: blobTex(), polygonOffset: true, polygonOffsetFactor: -2 }));
      this.pool.rotation.x = -Math.PI / 2; this.pool.visible = false; this.pool.scale.setScalar(0.001); scene.add(this.pool);
      this.poolR = 0;
      // the name plate
      this.label = document.createElement('div');
      this.label.className = 'sc3-label';
      this.label.dataset.id = id;
      this.label.innerHTML = '<b></b><span></span><i><em></em></i>';
      labelLayer.appendChild(this.label);
      if (isMe) for (const p of this.bodyParts) p.visible = false;
    }

    buildHead() {
      const h = this.head, look = this.look;
      this.pupils = [];
      const R = 0.094, sc = v3(0.95, 1.2, 1.06);
      const eyeAt = (u, v, inset = 0.006) => {
        const phi = u * Math.PI * 2, th = v * Math.PI;
        const p = v3(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th)).multiply(sc).multiplyScalar(R - inset);
        return p.add(v3(0, 0.05, 0));
      };
      this.maskCanvas = maskCanvas(look);
      this.maskTex = tex(this.maskCanvas);
      const geo = new THREE.SphereGeometry(R, 64, 48);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const p = v3(pos.getX(i), pos.getY(i), pos.getZ(i));
        let k = 1;
        if (look === 'sack') {
          k += Math.sin(p.x * 70 + p.y * 30) * 0.012 + Math.sin(p.y * 90 + p.z * 40) * 0.01;
          if (p.y < -0.045) k *= 1 - (Math.min(1, (-0.045 - p.y) / 0.045)) * 0.35;
        }
        if (look === 'wrap') { k += Math.sin(p.y * 160 + p.x * 20) * 0.006 + Math.sin(p.x * 50 + p.z * 30) * 0.01; p.y *= 1.06; }
        p.multiplyScalar(k).multiply(sc);
        pos.setXYZ(i, p.x, p.y + 0.05, p.z);
      }
      geo.computeVertexNormals();
      const rough = look === 'doll' ? 0.3 : look === 'gas' ? 0.55 : 0.95;
      this.maskMat = new THREE.MeshStandardMaterial({ map: this.maskTex, roughness: rough, bumpMap: look === 'doll' ? null : this.maskTex, bumpScale: 1.5, envMapIntensity: look === 'doll' ? 0.5 : 0.15 });
      const skull = new THREE.Mesh(geo, this.maskMat); skull.castShadow = true; h.add(skull);
      if (look === 'sack') {
        const rope = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.009, 8, 32), new THREE.MeshStandardMaterial({ color: 0x3b2e1e, roughness: 1 }));
        rope.rotation.x = Math.PI / 2; rope.position.y = -0.015; rope.castShadow = true; h.add(rope);
      }
      if (look === 'doll') {
        const hairMat = new THREE.MeshStandardMaterial({ color: 0x050404, roughness: 0.55 });
        for (let i = 0; i < 26; i++) {
          const a = rand(Math.PI * 0.35, Math.PI * 1.65);
          const s = new THREE.Mesh(new THREE.BoxGeometry(0.01, rand(0.18, 0.3), 0.003), hairMat);
          s.position.set(Math.sin(a) * 0.097, rand(-0.04, 0.0), Math.cos(a) * 0.097 - 0.008);
          s.rotation.y = a; s.castShadow = true; h.add(s);
        }
      }
      if (look === 'gas') {
        const lensMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 1, roughness: 0.05, envMapIntensity: 1.2, emissive: new THREE.Color(0.35, 0.02, 0.02) });
        const rimMat = new THREE.MeshStandardMaterial({ color: 0x2a2a28, metalness: 0.8, roughness: 0.35 });
        for (const s of [-1, 1]) {
          const p = eyeAt(0.25 + s * 0.04, 0.47, -0.012);
          const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.01, 32), lensMat);
          lens.position.copy(p); lens.lookAt(p.clone().multiplyScalar(2)); lens.rotateX(Math.PI / 2); h.add(lens);
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.023, 0.004, 8, 32), rimMat);
          rim.position.copy(p); rim.lookAt(p.clone().multiplyScalar(2)); h.add(rim);
        }
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.03, 0.06, 24), rimMat);
        can.position.set(0, -0.025, 0.115); can.rotation.x = Math.PI / 2 + 0.5; can.castShadow = true; h.add(can);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.003, 6, 24), new THREE.MeshStandardMaterial({ color: 0x111111 }));
        ring.position.set(0, -0.01, 0.128); ring.rotation.x = 0.5 - Math.PI / 2 + Math.PI / 2; h.add(ring);
      }
      if (look === 'wrap') {
        // the one eye that still looks out
        const eyeTex = (() => { const [c, g] = cnv(128, 128); g.fillStyle = '#d8cfc4'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(160,10,10,.75)'; for (let i = 0; i < 26; i++) { g.lineWidth = rand(0.6, 1.6); const a = rand(0, 6.3); g.beginPath(); g.moveTo(64 + Math.cos(a) * 60, 64 + Math.sin(a) * 60); g.quadraticCurveTo(64 + rand(-30, 30), 64 + rand(-30, 30), 64 + Math.cos(a) * 18, 64 + Math.sin(a) * 18); g.stroke(); } g.fillStyle = '#1a120c'; g.beginPath(); g.arc(64, 64, 14, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(64, 64, 6, 0, 7); g.fill(); return tex(c); })();
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.014, 24, 16), new THREE.MeshStandardMaterial({ map: eyeTex, roughness: 0.15 }));
        eye.position.copy(eyeAt(0.25 - 0.042, 0.47, 0.012));
        eye.rotation.y = -Math.PI / 2;
        h.add(eye);
        this.eyeball = eye;
      }
      if (look === 'sack' || look === 'doll') {
        const pm = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.0, 1.7) });
        for (const s of [-1, 1]) {
          const base = eyeAt(0.25 + s * (look === 'sack' ? 0.043 : 0.04), look === 'sack' ? (s > 0 ? 0.476 : 0.462) : 0.47, 0.022);
          const p = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 10, 8), pm);
          p.position.copy(base); h.add(p);
          this.pupils.push({ m: p, base });
        }
      }
      if (look === 'gas') {
        const pm = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.15, 0.1) });
        for (const s of [-1, 1]) {
          const base = eyeAt(0.25 + s * 0.04, 0.47, 0.004);
          const p = new THREE.Mesh(new THREE.SphereGeometry(0.003, 10, 8), pm); p.position.copy(base); h.add(p);
          this.pupils.push({ m: p, base });
        }
      }
      this.temple = v3(-0.098, 0.07, 0.01);     // the right side of the head
      this.headC = v3(0, 0.055, 0);
    }

    // paint blood onto the mask where the shot came out
    bloodyMask(exitLocal) {
      const g = this.maskCanvas.getContext('2d'), W = this.maskCanvas.width, H = this.maskCanvas.height;
      const n = exitLocal.clone().normalize();
      const u = ((Math.atan2(n.z, -n.x) / (Math.PI * 2)) + 1) % 1, v = Math.acos(Math.max(-1, Math.min(1, n.y))) / Math.PI;
      for (let i = 0; i < 4; i++) splat(g, u * W + rand(-60, 60), v * H + rand(-40, 40), rand(14, 34), `rgba(${rand(80, 130) | 0},4,8,.95)`);
      for (let i = 0; i < 6; i++) drip(g, u * W + rand(-60, 60), v * H + rand(-20, 30), rand(60, 180), rand(3, 7));
      splat(g, W * 0.25 + rand(-30, 30), H * 0.55, 18, 'rgba(110,6,10,.9)');
      this.maskDrips = Array.from({ length: 9 }, () => ({ x: (Math.random() < 0.6 ? u : 0.25) * W + rand(-70, 70), y: v * H + rand(-10, 40), len: 0, max: rand(80, 230), w: rand(2.5, 6), speed: rand(18, 45) }));
      this.maskDripT = 0;
      this.maskTex.needsUpdate = true;
    }

    worldOf(local, obj = this.torso) { return obj.localToWorld(local.clone()); }
    headWorld() { return this.head.localToWorld(this.headC.clone()); }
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
    return Array.from({ length: n }, (_, i) => base + step * i + (n === 2 ? Math.PI / 2 : 0));
  }

  let empties = [];
  function sync(state, me, extras) {
    S = state; ME = me; X = extras || {};
    if (!S) return;
    const lobby = S.phase === 'lobby';
    const mine = S.players.find(p => p.id === ME);
    const list = S.players.slice().sort((a, b) => mine ? ((a.seat - mine.seat + 4) % 4) - ((b.seat - mine.seat + 4) % 4) : a.seat - b.seat);
    const nEmpty = lobby ? Math.max(0, Math.min(4, Math.max(2, list.length + (list.length < 4 ? 1 : 0))) - list.length) : 0;
    const angles = seatAngles(list.length + nEmpty, mine ? 0 : -1);
    const seen = new Set();
    list.forEach((p, i) => {
      let f = figs.get(p.id);
      if (!f) { f = new Figure(p.id, ((p.seat % 4) + 4) % 4, p.id === ME); f.angle = f.tangle = angles[i]; figs.set(p.id, f); }
      f.tangle = angles[i];
      f.p = p;
      f.gone = !!p.gone;
      if (p.fate === 'shot' && !f.dead) kill(f, true);
      if (p.fate !== 'shot' && f.dead && lobby) revive(f);
      syncPaper(f);
      seen.add(p.id);
    });
    for (const [id, f] of figs) if (!seen.has(id)) { removeFig(f); figs.delete(id); }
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

  function removeFig(f) {
    scene.remove(f.root, f.pool);
    for (const a of f.arms) scene.remove(a.up, a.fo, a.flat, a.elbowBall);
    if (f.paper) scene.remove(f.paper);
    if (f.ash) scene.remove(f.ash);
    f.label.remove();
    if (gun.holder === f) release();
  }

  /* ======================= events ======================= */
  const holderId = () => {
    if (!S) return null;
    if (S.phase === 'turn' || S.phase === 'suspense') return S.turnId;
    if (S.phase === 'aftermath' && !X.bangId) return S.turnId;
    return null;
  };
  function holdAnim(id, on) { const f = figs.get(id); if (f) { f.holdTarget = on ? 1 : 0; f.holdRamp = on ? HOLD_MS : 180; } }
  function holdProgress(id, p) { const f = figs.get(id); if (f) { f.hold = p; f.holdTarget = p; f.holdRamp = 0; } }
  function pull(id) { const f = figs.get(id); if (f) { f.holdTarget = 1; f.holdRamp = 120; } }
  function click(shooterId, targetId) {
    for (const id of [shooterId, targetId]) { const f = figs.get(id); if (f) { f.shut = 0.45; f.hold = 0; f.holdTarget = 0; f.snap.add(v3(0, 0, -0.05)); } }
    if (shooterId === ME || targetId === ME) shake = Math.max(shake, 0.35);
    flicker = 0.35;
    smokeAt(muzzleWorld(), 4);
  }
  function muzzleWorld() { return gun.muzzle.getWorldPosition(v3()); }
  function muzzleDir() { const a = gun.muzzle.getWorldPosition(v3()), b = gun.g.localToWorld(v3(0.1, 0.034, 0)); return a.sub(b).normalize(); }

  function bang(shooterId, victimId) {
    const v = figs.get(victimId), sh = figs.get(shooterId) || v;
    if (sh) { sh.hold = 0; sh.holdTarget = 0; }
    gun.flashT = 1;
    const at = muzzleWorld(), dir = muzzleDir();
    smokeAt(at, 14);
    for (let i = 0; i < 24; i++) fire.add(spark(at, dir));
    shake = 1; aberr = 1; flicker = 0.8;
    swing.vx += dir.z * 1.4 + rand(-0.5, 0.5); swing.vz += -dir.x * 1.4 + rand(-0.5, 0.5);
    if (!v) return;
    const head = v.headWorld();
    if (v.isMe) { paintLens(); burstBlood(head.clone().addScaledVector(dir, 0.3), dir, true); }
    else burstBlood(head.clone().addScaledVector(dir, 0.06), dir);
    const local = v.head.worldToLocal(head.clone().addScaledVector(dir, 0.2)).sub(v.headC);
    v.bloodyMask(local);
    v.snapV = (v.snapV || v3()).copy(dir).multiplyScalar(7);
    kill(v, false);
    if (victimId === ME) camState.deadT = 0;
    if (window.SFX && SFX.splat) setTimeout(() => SFX.splat(), 90);
  }

  function kill(f, quiet) {
    f.dead = true; f.deadT = quiet ? 5 : 0; f.thud = !!quiet;
    if (quiet) { f.lean = 1.12; f.headP = 0.5; }
    if (gun.holder === f) setTimeout(() => { if (gun.holder === f) { release(); dropGun(f); } }, quiet ? 0 : 140);
  }
  function revive(f) {
    f.dead = false; f.poolR = 0; f.pool.visible = false; f.beats = undefined; f.lean = 0.24; f.snap.set(0, 0, 0); if (f.snapV) f.snapV.set(0, 0, 0); f.deadT = 0; f.maskDrips = null; f.runDir = null; f.runT = 0;
    if (f.run) f.run.visible = false;
    if (f.floorPool) f.floorPool.scale.setScalar(0.001);
    f.maskCanvas = maskCanvas(f.look); f.maskTex.image = f.maskCanvas; f.maskTex.needsUpdate = true;
    if (f.paperU) f.paperU.uBurn.value = 0;
    if (f.ash) f.ash.visible = false;
    f.burned = false;
    if (f.isMe) camState.deadT = -1;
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
    for (const f of figs.values()) revive(f);
    drops.length = 0; fire.list.length = 0; smoke.list.length = 0;
    decalCount = 0; decals.count = 0;
    for (const m of splatMeshes) { m.count = 0; m.instanceMatrix.needsUpdate = true; }
    for (const l of fireLights) { l.intensity = 0; l.userData.busy = false; }
    burns.length = 0;
    release(); gun.dropped = false;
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
  const splatMeshes = [];
  // your own blood on your eyes: painted once per death, shown through the last pass
  let lensCanvas = null, lensTex = null, lensDrips = [];
  function paintLens() {
    if (!lensCanvas) { lensCanvas = cnv(512, 512)[0]; lensTex = new THREE.CanvasTexture(lensCanvas); if (fxPass) fxPass.uniforms.tLens.value = lensTex; }
    const g = lensCanvas.getContext('2d');
    g.clearRect(0, 0, 512, 512);
    g.filter = 'blur(1.2px)';
    lensDrips = [];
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
  // the drips run down while you fall
  function stepLens(dt) {
    if (!lensDrips.length) return;
    const g = lensCanvas.getContext('2d');
    g.strokeStyle = 'rgba(130,0,0,.95)'; g.fillStyle = 'rgba(130,0,0,.95)'; g.lineCap = 'round';
    let grew = false;
    for (const d of lensDrips) {
      if (d.len >= d.max) continue;
      const step = Math.min(d.max - d.len, dt * d.sp * (1 - d.len / d.max * 0.7));
      const w = d.w * (1 - d.len / d.max * 0.55), nx = d.x + rand(-0.7, 0.7);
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
      const sp = rand(1.2, 6.5) * (Math.random() < 0.15 ? 0.4 : 1);
      drops.push({ x: at.x, y: at.y, z: at.z, vx: d.x * sp, vy: d.y * sp + rand(0, 1.0), vz: d.z * sp, t: 0, r: Math.random() < 0.8 ? rand(0.002, 0.006) : rand(0.007, 0.013) });
    }
    // a fine red mist hangs where the head was
    for (let i = 0; i < 90; i++) {
      const d = dir.clone().add(v3(rand(-0.6, 0.6), rand(-0.4, 0.5), rand(-0.6, 0.6))).normalize();
      smoke.add({ x: at.x, y: at.y, z: at.z, vx: d.x * rand(0.5, 3.2), vy: d.y * rand(0.3, 1.6), vz: d.z * rand(0.5, 3.2), t: 0, life: rand(0.4, 1.1), drag: 6, rise: -0.25,
        color: () => [0.42, 0.008, 0.016], alpha: k => 0.34 * (1 - k), size: k => 0.014 + k * 0.09 });
    }
    // back-spatter from the entry side
    for (let i = 0; i < (mine ? 0 : 40); i++) {
      const d = dir.clone().multiplyScalar(-1).add(v3(rand(-0.5, 0.5), rand(-0.3, 0.5), rand(-0.5, 0.5))).normalize();
      const sp = rand(0.6, 2.2);
      drops.push({ x: at.x - dir.x * 0.08, y: at.y - dir.y * 0.08, z: at.z - dir.z * 0.08, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp, t: 0, r: rand(0.001, 0.003) });
    }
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
  const _m4 = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _s3 = v3(), _p3 = v3(), _d3 = v3(), _zAxis = v3(0, 0, 1);
  // a drop lands: a splatter whose tails point the way it was flying
  function splatAt(x, y, z, vx, vz, r) {
    const m = splatMeshes[(Math.random() * splatMeshes.length) | 0];
    if (!m || m.count >= m.instanceMatrix.count) return;
    const hs = Math.hypot(vx, vz), size = r * rand(4.5, 9) * (y > 0.1 ? 1 : 1.4);
    _q4.setFromAxisAngle(UP, Math.atan2(-vz, vx)).multiply(new THREE.Quaternion().setFromAxisAngle(v3(1, 0, 0), -Math.PI / 2));
    _m4.compose(_p3.set(x, y + 0.0012 + m.count * 0.0000015, z), _q4, _s3.set(size * (1 + Math.min(1.5, hs * 0.25)), size, 1));
    m.setMatrixAt(m.count++, _m4);
    m.instanceMatrix.needsUpdate = true;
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
  // the pool reaches the edge of the table, then it drips to the floor
  function stepRun(f, dt) {
    if (!f.poolAt || !f.runDir) return;
    f.runT += dt;
    if (!f.run) {
      f.run = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x5a0310, roughness: 0.06, envMapIntensity: 1.2, transparent: true, alphaMap: blobTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
      f.floorPool = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: 0x4c020c, roughness: 0.08, envMapIntensity: 1.2, transparent: true, alphaMap: blobTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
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
    if (reduced || f.beats === undefined || f.beats >= 7 || !f.poolAt) return;
    f.pulseT -= dt;
    if (f.pulseT > 0) return;
    f.beats++; f.pulseT = 0.62 + f.beats * 0.12;
    const w = f.head.localToWorld(f.temple.clone()), out = w.clone().sub(f.headWorld()).setY(0).normalize();
    const k = 1 - f.beats / 8;
    for (let i = 0; i < 26 * k + 6; i++) {
      const d = out.clone().add(v3(rand(-0.35, 0.35), rand(0.3, 0.9), rand(-0.35, 0.35))).normalize(), sp = rand(0.5, 1.7) * k;
      drops.push({ x: w.x, y: w.y, z: w.z, vx: d.x * sp, vy: d.y * sp, vz: d.z * sp, t: 0, r: rand(0.002, 0.005) });
    }
    if (window.SFX && SFX.drip && f.beats < 4) SFX.drip();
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
      g.beginPath(); g.moveTo(d.x, d.y + d.len); d.len += step; d.x += rand(-0.6, 0.6); g.lineTo(d.x, d.y + d.len); g.stroke();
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
    stepDrops(dt);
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

  function frame(dt) {
    if (!S) return;
    const hid = holderId();
    const hf = hid ? figs.get(hid) : null;
    const aimF = S.aimId ? figs.get(S.aimId) : null;
    const phase = S.phase;
    const live = phase === 'turn' || phase === 'suspense';

    // the gun changes hands: it is let go, then slides across the table to the next one
    if (gun.holder && gun.holder !== hf && !gun.holder.dead) release();
    if (!hf && !gun.holder && !gun.dropped) { gun.target.set(0, TABLE_Y + 0.016, 0); gun.tyaw = 0.4; }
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
      if (f.holdRamp) f.hold = ease(f.hold, f.holdTarget, f.holdTarget > f.hold ? 1000 / f.holdRamp * 1.6 : 12, dt);
      f.breath += dt * Math.PI * 2 * (0.22 + danger * 0.5 + (isHolder ? 0.25 : 0));
      const br = Math.sin(f.breath);
      // the body: hunched and bowed; it straightens when aiming, curls when the gun is at its own head
      let tLean = 0.24 + br * 0.014, tHeadP = 0.4, tYaw = 0, tHeadY = 0;
      const meCam = ME && figs.get(ME) && !f.isMe ? camera.position.clone() : null;
      let lookAt;
      if (isHolder) lookAt = aimF && aimF !== f ? aimF.headWorld() : meCam;
      else if (hf && aimF && aimF !== hf && live) lookAt = aimF.isMe ? meCam : aimF.headWorld();
      else if (hf && !hf.isMe) lookAt = meCam ? meCam.lerp(hf.headWorld(), 0.55) : hf.headWorld();
      else lookAt = meCam || (hf ? hf.headWorld() : gun.g.position);
      if (lookAt) {
        const loc = f.root.worldToLocal(lookAt.clone());
        tHeadY = Math.max(-1.1, Math.min(1.1, Math.atan2(loc.x, loc.z)));
        tYaw = tHeadY * 0.25;
      }
      if (f.dead) { tLean = 1.12; tHeadP = 0.5; tYaw = f.yaw; tHeadY = 0; }
      else if (isHolder && (!aimF || aimF === f) && phase !== 'aftermath') { tHeadP = 0.42 + f.hold * 0.12; tLean = 0.24; }
      else if (isHolder) { tHeadP = 0.05; tLean = 0.1; }
      else if (targeted) { tHeadP = 0.0; tLean = 0.05; }
      f.lean = ease(f.lean, tLean, f.dead ? 3.2 : 4, dt);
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
      if (f.dead && !f.thud && f.lean > 1.0) {
        f.thud = true; if (window.SFX && SFX.thud) SFX.thud();
        f.poolAt = f.headWorld(); f.pool.visible = true; f.runT = 0; f.pulseT = 0; f.beats = 0;
        f.runDir = v3(f.poolAt.x, 0, f.poolAt.z).normalize();
        if (!reduced) for (let i = 0; i < 110; i++) {
          const a = rand(0, Math.PI * 2), sp = rand(0.25, 1.3);
          drops.push({ x: f.poolAt.x, y: TABLE_Y + 0.03, z: f.poolAt.z, vx: Math.cos(a) * sp, vy: rand(0.4, 1.4), vz: Math.sin(a) * sp, t: 0, r: rand(0.002, 0.006) });
        }
      }
      if (f.dead && f.thud) { f.poolR = Math.min(1, f.poolR + dt / 3.5); stepRun(f, dt); stepPulse(f, dt); }
      if (f.dead && f.maskDrips) stepMaskDrips(f, dt);
      const shakeAmt = reduced ? 0 : (isHolder ? f.hold * 0.006 + (phase === 'suspense' ? 0.004 : 0) : 0) + (targeted ? 0.006 : 0) + (f.haunted > 0 ? 0.01 : 0);
      f.haunted = Math.max(0, (f.haunted || 0) - dt);
      f.torso.rotation.set(f.lean + f.snap.y * 0.3, f.yaw, f.dead ? 0.22 : Math.sin(f.breath * 0.5) * 0.01);
      f.torso.position.set(rand(-shakeAmt, shakeAmt), 0.5 + br * 0.003, -0.05 + rand(-shakeAmt, shakeAmt));
      const localSnap = f.root.worldToLocal(f.root.position.clone().add(f.snap)).sub(f.root.worldToLocal(f.root.position.clone()));
      f.head.rotation.set(f.headP + localSnap.z * 1.2, f.headY - localSnap.x * 1.2, f.dead ? 0.3 : 0.08);
      f.root.updateMatrixWorld(true);

      // eyes follow the gun; wide in the sights; shut tight when the hammer falls on them
      f.shut = Math.max(0, f.shut - dt);
      const clench = (isHolder && phase === 'suspense' && (!aimF || aimF === f)) || f.shut > 0;
      f.wide = ease(f.wide, targeted ? 1 : 0, 6, dt);
      const lt = lookAt ? f.head.worldToLocal(lookAt.clone()) : v3(0, -0.4, 1);
      for (const pp of f.pupils) {
        const d = lt.clone().sub(pp.base).normalize();
        pp.m.position.copy(pp.base).add(v3(d.x * 0.006, d.y * 0.004, 0));
        pp.m.visible = !f.dead && !clench;
        pp.m.scale.setScalar(1 - f.wide * 0.4);
      }
      if (f.eyeball) { if (lookAt) f.eyeball.lookAt(lookAt); f.eyeball.rotateY(-Math.PI / 2); f.eyeball.visible = !clench || f.dead; }

      // the arms
      const shoulderR = f.worldOf(v3(-0.17, 0.43, 0.0)), shoulderL = f.worldOf(v3(0.17, 0.43, 0.0));
      const fwd = v3(0, 0, 1).applyQuaternion(f.root.quaternion), right = v3(-1, 0, 0).applyQuaternion(f.root.quaternion);
      const onTable = (side) => f.root.localToWorld(v3(side * (f.isMe ? 0.2 : 0.16), TABLE_Y + 0.02, f.isMe ? 0.56 : 0.4));
      const armR = f.arms[0], armL = f.arms[1];
      let handR = onTable(-1), gunAxis = fwd.clone(), gunUp = UP.clone();
      const holding = gun.holder === f;
      if (f.dead) handR = f.root.localToWorld(v3(-0.3 + (f.twitch > 0 ? 0.04 : 0), TABLE_Y + 0.02 + (f.twitch > 0 ? 0.03 : 0), 0.55));
      else if (isHolder && !holding) handR = gun.g.position.clone().add(v3(0, 0.03, 0));
      else if (isHolder && phase === 'aftermath') { handR = onTable(-1).add(v3(0, 0.04, 0)); gunAxis = fwd.clone(); }
      else if (isHolder && (!aimF || aimF === f)) {
        if (f.isMe) {
          const cam = camera;
          const R = v3(1, 0, 0).applyQuaternion(cam.quaternion), U = v3(0, 1, 0).applyQuaternion(cam.quaternion), F = v3(0, 0, -1).applyQuaternion(cam.quaternion);
          const muzzle = cam.position.clone().addScaledVector(R, 0.05).addScaledVector(F, 0.16).addScaledVector(U, 0.02);
          gunAxis = R.clone().multiplyScalar(-0.7).addScaledVector(F, -0.66).addScaledVector(U, -0.04).normalize();
          gunUp = U.clone();
          handR = muzzle.clone().addScaledVector(gunAxis, -0.2).addScaledVector(U, -0.03);
        } else {
          const temple = f.head.localToWorld(f.temple.clone());
          const into = f.head.localToWorld(f.headC.clone()).sub(temple).normalize();
          gunAxis = into;
          gunUp = v3(0, 1, 0).applyQuaternion(f.head.getWorldQuaternion(new THREE.Quaternion()));
          handR = temple.clone().addScaledVector(into, -0.2).addScaledVector(gunUp, -0.03);
        }
      } else if (isHolder) {
        const th = aimF.headWorld();
        const sh = f.isMe ? camera.position.clone().add(v3(0, -0.2, 0)).addScaledVector(right, 0.18) : shoulderR;
        const d = th.clone().sub(sh).normalize();
        gunAxis = d; gunUp = UP.clone();
        handR = sh.clone().addScaledVector(d, L1 + L2 - 0.03);
      }
      if (holding && f.hold > 0 && !reduced) handR.add(v3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(f.hold * 0.004));
      if (!armR.init) { armR.hand.copy(handR); armR.init = true; }
      const kHand = isHolder && !holding ? 7 : 6.5;
      easeV(armR.hand, handR, kHand, dt);
      f.gunAxis.lerp(gunAxis, 1 - Math.exp(-9 * dt)).normalize();
      f.gunUp = (f.gunUp || UP.clone()).lerp(gunUp, 1 - Math.exp(-9 * dt)).normalize();
      const poleR = UP.clone().multiplyScalar(-1).addScaledVector(right, 0.7).addScaledVector(fwd, -0.4);
      const sR = f.isMe ? camera.position.clone().add(v3(0, -0.21, 0)).addScaledVector(right, 0.19).addScaledVector(fwd, -0.06) : shoulderR;
      const ikR = ik(sR, armR.hand, L1, L2, poleR);
      placeLimb(armR.up, sR, ikR.E); placeLimb(armR.fo, ikR.E, ikR.E.clone().lerp(ikR.H, 0.88)); armR.elbowBall.position.copy(ikR.E);
      armR.flat.visible = !holding;
      armR.flat.position.copy(ikR.H);
      armR.flat.quaternion.copy(basisQuat(ikR.H.clone().sub(ikR.E).setY(0).lengthSq() > 1e-6 ? ikR.H.clone().sub(ikR.E).setY(0) : fwd, UP));
      armR.flat.rotateY(Math.PI / 2);
      armR.H = ikR.H;
      // grabbing the gun when the hand reaches it
      if (isHolder && !holding && !f.dead && ikR.H.distanceTo(gun.g.position) < 0.07 && gun.g.position.distanceTo(gun.target) < 0.03) {
        gun.holder = f;
        if (window.SFX && SFX.clack) SFX.clack();
      }
      // the other hand rests, or covers the face in the sights
      const handL = f.dead ? f.root.localToWorld(v3(0.3, TABLE_Y + 0.02, 0.52)) : targeted && !f.isMe ? f.head.localToWorld(v3(0.06, 0.02, 0.2)) : onTable(1);
      if (!armL.init) { armL.hand.copy(handL); armL.init = true; }
      easeV(armL.hand, handL, 5, dt);
      const sL = f.isMe ? camera.position.clone().add(v3(0, -0.21, 0)).addScaledVector(right, -0.19).addScaledVector(fwd, -0.06) : shoulderL;
      const ikL = ik(sL, armL.hand, L1, L2, UP.clone().multiplyScalar(-1).addScaledVector(right, -0.7).addScaledVector(fwd, -0.4));
      placeLimb(armL.up, sL, ikL.E); placeLimb(armL.fo, ikL.E, ikL.E.clone().lerp(ikL.H, 0.88)); armL.elbowBall.position.copy(ikL.E);
      armL.flat.position.copy(ikL.H);
      armL.flat.quaternion.copy(basisQuat(ikL.H.clone().sub(ikL.E).setY(0).lengthSq() > 1e-6 ? ikL.H.clone().sub(ikL.E).setY(0) : fwd, UP));
      armL.flat.rotateY(Math.PI / 2);
      for (const a of f.arms) { a.up.visible = a.elbowBall.visible = f.op > 0.3 && !f.isMe; a.fo.visible = f.op > 0.3; }

      // the sheet in front, the pool under the head
      if (f.paper) {
        const out = v3(Math.cos(f.angle), 0, Math.sin(f.angle));
        const pr = f.isMe ? 0.3 : 0.47;
        f.paper.position.set(out.x * pr, TABLE_Y + 0.0025, out.z * pr);
        f.paper.rotation.set(-Math.PI / 2, 0, Math.PI / 2 - f.angle + 0.06);
      }
      if (f.pool.visible && f.poolAt) {
        const r = f.poolR * f.poolR * (3 - 2 * f.poolR);
        f.pool.position.set(f.poolAt.x, TABLE_Y + 0.002, f.poolAt.z);
        f.pool.scale.set(0.02 + r * 0.3, 0.02 + r * 0.21, 1);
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
    if (h) {
      const hand = h.arms[0].H || h.arms[0].hand;
      const q = basisQuat(h.gunAxis, h.gunUp || UP);
      const grip = v3(-0.02, -0.032, 0).applyQuaternion(q);
      gun.g.position.copy(hand).sub(grip);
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

    stepFX(dt);
  }

  function updateCamera(dt) {
    const meF = ME && figs.get(ME);
    const hf = holderId() ? figs.get(holderId()) : null;
    let pos, look;
    if (meF) {
      const head = meF.headWorld();
      pos = head.clone();
      const out = v3(Math.cos(meF.angle), 0, Math.sin(meF.angle));
      look = v3(0, 0.9, 0).addScaledVector(out, -0.3);
      // you watch whoever has the gun, or whoever you aim at
      const aimF = S && S.aimId ? figs.get(S.aimId) : null;
      const watch = hf === meF ? (aimF && aimF !== meF ? aimF.headWorld() : null) : hf ? hf.headWorld() : null;
      if (watch) look.lerp(watch, 0.45);
    } else {
      pos = v3(0, 1.85, 2.45);
      look = v3(0, TABLE_Y, 0);
    }
    camState.look = camState.look ? easeV(camState.look, look, 3, dt) : look.clone();
    camState.pos = camState.pos ? easeV(camState.pos, pos, 6, dt) : pos.clone();
    camera.position.copy(camState.pos);
    camera.lookAt(camState.look);
    // a little of where the mouse is, so the room has depth
    camState.yaw = ease(camState.yaw, camState.mx * 0.08, 4, dt);
    camState.pitch = ease(camState.pitch, camState.my * 0.05, 4, dt);
    camera.rotateY(-camState.yaw); camera.rotateX(-camState.pitch);
    // breathing, fear, the shot
    const t = performance.now() / 1000;
    const targeted = S && meF && S.aimId === ME && S.turnId !== ME && (S.phase === 'turn' || S.phase === 'suspense');
    const fear = (targeted ? 0.6 : 0) + (meF && meF.hold) * 0.5 + (S && S.phase === 'suspense' && (S.turnId === ME || targeted) ? 0.5 : 0);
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
    const fovT = 55 - (meF ? meF.hold * 6 : 0) - (targeted ? 4 : 0);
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
  function placeLabels() {
    const w = host.clientWidth, h = host.clientHeight;
    for (const f of figs.values()) {
      if (f.isMe) { f.label.style.display = 'none'; continue; }
      const p = f.headWorld().add(v3(0, 0.27, 0)).project(camera);
      const vis = p.z < 1 && p.z > -1;
      f.label.style.display = vis ? '' : 'none';
      f.label.style.transform = `translate(${((p.x + 1) / 2 * w).toFixed(1)}px, ${((1 - p.y) / 2 * h).toFixed(1)}px) translate(-50%, -100%)`;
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
        col = mix(vec3(lum), col, mix(0.6, 1.25, red));
        col.r *= 1.0 + red * 0.2;
        col += vec3(-0.012, 0.0, 0.016) * (1.0 - smoothstep(0.0, 0.25, lum));
        col *= mix(vec3(1.0), vec3(1.07, 1.0, 0.88), smoothstep(0.3, 0.9, lum));
        col *= mix(0.08, 1.0, v);
        col = mix(col, col * vec3(1.5, 0.45, 0.4), uRed);
        if (uLens > 0.0) { float m = texture2D(tLens, vUv).a; vec3 bl = mix(vec3(0.3, 0.0, 0.016), vec3(0.11, 0.0, 0.006), smoothstep(0.55, 1.0, m)); col = mix(col, bl + col * vec3(0.45, 0.03, 0.03), m * 0.92 * uLens); }
        col += (rnd(vUv * 900.0) - 0.5) * uGrain;
        gl_FragColor = vec4(col, 1.0);
      }`
  };

  let last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!host || !host.offsetParent) return;
    frame(dt);
    updateCamera(dt);
    // the lamp swings and settles; it can not hold steady when the odds are bad
    swing.vx += (-9.8 / 1.95 * swing.x - 0.35 * swing.vx) * dt; swing.vz += (-9.8 / 1.95 * swing.z - 0.35 * swing.vz) * dt;
    swing.x += swing.vx * dt; swing.z += swing.vz * dt;
    lampPivot.rotation.set(swing.x, 0, swing.z);
    flicker = Math.max(0, flicker - dt * 2.5);
    if (!reduced && danger > 0.45 && Math.random() < dt * 0.6) flicker = 0.4;
    const dim = flicker > 0 ? (Math.random() < 0.5 ? 0.25 : 1) : 1;
    lampLight.intensity = 9 * dim;
    if (beam) beam.material.uniforms.uOp.value = 0.06 * dim;
    if (dust) dust.step(dt, p => {
      p.ph += dt * 0.4;
      p.x += Math.sin(p.ph * 1.3) * dt * 0.01; p.z += Math.cos(p.ph * 0.9) * dt * 0.01; p.y += Math.sin(p.ph * 0.7) * dt * 0.006 + swing.vx * dt * 0.02;
      const coneR = 0.08 + (2.05 - p.y) * 0.78, d = Math.hypot(p.x, p.z);
      p.lit = Math.max(0, 1 - d / Math.max(0.05, coneR)) * dim;
      return true;
    });
    bulbMat.color.setRGB(4 * dim, 3.1 * dim, 2 * dim);
    aberr = Math.max(0, aberr - dt * 1.5);
    const meF = ME && figs.get(ME);
    const targeted = S && meF && S.aimId === ME && S.turnId !== ME && (S.phase === 'turn' || S.phase === 'suspense');
    fxPass.uniforms.uTime.value = now / 1000;
    fxPass.uniforms.uAb.value = aberr * 1.2 + (meF ? meF.hold * 0.3 : 0);
    fxPass.uniforms.uLens.value = camState.deadT >= 0 && lensTex ? Math.min(1, camState.deadT * 10) : 0;
    if (fxPass.uniforms.uLens.value > 0) stepLens(dt);
    fxPass.uniforms.uRed.value = ease(fxPass.uniforms.uRed.value, targeted ? 0.35 : meF && meF.dead ? 0.6 : 0, 3, dt);
    fxPass.uniforms.uVig.value = 0.25 + danger * 0.35 + (meF ? meF.hold * 0.4 : 0);
    bloom.strength = 0.28 + gun.flashT * 1.4;
    composer.render();
    placeLabels();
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
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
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
    decals = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), new THREE.MeshStandardMaterial({ color: 0x5a030e, roughness: 0.2, transparent: true, alphaMap: blobTex(), metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2 }), 900);
    decals.count = 0; decals.frustumCulled = false; scene.add(decals);
    for (let i = 0; i < 2; i++) { const l = new THREE.PointLight(0xff8a30, 0, 3.5, 2); l.userData.busy = false; scene.add(l); fireLights.push(l); }
    dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: 0x8a0512, roughness: 0.1, metalness: 0, envMapIntensity: 1.2 }), 1400);
    dropMesh.count = 0; dropMesh.frustumCulled = false; scene.add(dropMesh);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x64040f, roughness: 0.1, metalness: 0, envMapIntensity: 1.2, transparent: true, alphaMap: splatTex(), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 400);
      m.count = 0; m.frustumCulled = false; scene.add(m); splatMeshes.push(m);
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
    composer.addPass(bloom);
    fxPass = new ShaderPass(FX);
    composer.addPass(fxPass);
    composer.addPass(new OutputPass());
    new ResizeObserver(resize).observe(host);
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
    burnAlone: (...a) => Flat.burnAlone(...a),
    mood: d => { danger = d; },
    timer: f => { timerF = f; },
    is3D: true, deathDelay: 1500,
    debug: () => ({ holder: gun.holder && gun.holder.id, gun: gun.g.position.toArray().map(v => +v.toFixed(3)), target: gun.target.toArray().map(v => +v.toFixed(3)),
      hands: [...figs.values()].map(f => ({ id: f.id, H: f.arms[0].H ? f.arms[0].H.toArray().map(v => +v.toFixed(3)) : null, hand: f.arms[0].hand.toArray().map(v => +v.toFixed(3)) })) })
  };
}
