'use strict';
/*
  DEAD FILE: the table scene.
  The players sit around a table under the lamp. The one with the gun picks it up, holds it to their own head or aims
  it at the friend they chose. When it fires, blood bursts, the body slumps onto the table, and when the file is really
  deleted, its sheet of paper burns on the table.
  Nothing here moves on its own: every motion follows a real game event (a turn, a hold, a pull, a shot, a deletion),
  or the heartbeat the odds set.
*/
window.Scene = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const VW = 1600, VH = 820;
  const TABLE = { x: 800, y: 770, rx: 690, ry: 160 };
  const GUN_HOME = { x: 800, y: 768 };
  // a seated figure, drawn facing right. (0,0) is where the body meets the table edge.
  const PIVOT = { x: -6, y: -60 };     // the waist: the upper body bends here
  const NECK = { x: 14, y: -198 };
  const HEAD_C = { x: 24, y: -254 };
  const TEMPLE = { x: 8, y: -262 };
  const SHOULDER = { x: -30, y: -140 };
  const REST = { x: 62, y: 22 };       // the hand on the table
  const GRAB = { x: 70, y: 30 };       // where the gun waits to be picked up
  const L1 = 96, L2 = 92;
  const GUN_S = 1.25;
  const MUZZLE = { x: 88, y: -12.5 };
  const SELF_A = 0.4;                  // the gun's angle against the temple
  const HOLD_MS = 1300;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LOOKS = [
    { skin: '#aca99b', coat: '#24211e', hair: 'greasy' },
    { skin: '#a2a396', coat: '#1d2024', hair: 'bald' },
    { skin: '#9c9c91', coat: '#27221d', hair: 'hood' },
    { skin: '#aba597', coat: '#1c201c', hair: 'bandage' }
  ];

  /* ---------------- small math ---------------- */
  const Mx = {
    mul: (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]],
    tr: (x, y) => [1, 0, 0, 1, x, y],
    sc: (x, y) => [x, 0, 0, y, 0, 0],
    rot: a => [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0],
    rotAt: (a, px, py) => Mx.mul(Mx.tr(px, py), Mx.mul(Mx.rot(a), Mx.tr(-px, -py))),
    ap: (m, p) => ({ x: m[0] * p.x + m[2] * p.y + m[4], y: m[1] * p.x + m[3] * p.y + m[5] }),
    dir: (m, v) => ({ x: m[0] * v.x + m[2] * v.y, y: m[1] * v.x + m[3] * v.y }),
    inv: m => { const d = m[0] * m[3] - m[1] * m[2]; return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d, (m[2] * m[5] - m[3] * m[4]) / d, (m[1] * m[4] - m[0] * m[5]) / d]; },
    str: m => `matrix(${m.map(v => +v.toFixed(4)).join(' ')})`
  };
  const ease = (v, t, k, dt) => v + (t - v) * (1 - Math.exp(-k * dt));
  const angDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const rand = (a, b) => a + Math.random() * (b - a);
  const edgeY = x => TABLE.y - TABLE.ry * Math.sqrt(Math.max(0, 1 - ((x - TABLE.x) / TABLE.rx) ** 2));

  function ik(S, T, l1, l2) {
    const dx = T.x - S.x, dy = T.y - S.y, d = Math.hypot(dx, dy) || 1;
    const dd = Math.max(Math.abs(l1 - l2) + 1, Math.min(l1 + l2 - 0.5, d));
    const a = Math.atan2(dy, dx);
    const B = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))));
    const H = { x: S.x + dx / d * dd, y: S.y + dy / d * dd };
    const e1 = { x: S.x + l1 * Math.cos(a + B), y: S.y + l1 * Math.sin(a + B) };
    const e2 = { x: S.x + l1 * Math.cos(a - B), y: S.y + l1 * Math.sin(a - B) };
    // the elbow goes down and back, away from the face
    const score = e => e.y - e.x * 0.6;
    return { E: score(e1) >= score(e2) ? e1 : e2, H };
  }

  /* ---------------- dom ---------------- */
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const show = (e, v) => e.setAttribute('visibility', v ? 'visible' : 'hidden');

  let host, svg, defs, backCv, frontCv, bctx, fctx;
  const L = {};
  const chars = new Map();
  const empties = [];
  const parts = [];
  const splats = [];
  const burners = [];
  let S = null, ME = null, X = {};
  let danger = 0, timerF = null, view = { s: 1, ox: 0, oy: 0, w: 1, h: 1, dpr: 1 };
  let laserFresh = false, lastAim = null;

  const gun = {
    x: GUN_HOME.x, y: GUN_HOME.y, a: -0.1, mx: 1, gs: 1,
    tx: GUN_HOME.x, ty: GUN_HOME.y, ta: -0.1, tmx: 1,
    holder: null, blend: 0, hammer: 0, hammerT: 0, recoil: 0, flash: 0, M: null, holdAnim: null
  };

  function buildDefs() {
    defs = el('defs', {}, svg);
    defs.innerHTML = `
      <radialGradient id="sc-table" cx="50%" cy="22%" r="75%"><stop offset="0" stop-color="#2b2118"/><stop offset=".55" stop-color="#150f0b"/><stop offset="1" stop-color="#060403"/></radialGradient>
      <radialGradient id="sc-pool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".16"/><stop offset=".6" stop-color="#ffcf90" stop-opacity=".05"/><stop offset="1" stop-color="#ffcf90" stop-opacity="0"/></radialGradient>
      <radialGradient id="sc-socket" cx="50%" cy="45%" r="50%"><stop offset="0" stop-color="#000"/><stop offset=".6" stop-color="#050303" stop-opacity=".92"/><stop offset="1" stop-color="#1a1210" stop-opacity="0"/></radialGradient>
      <linearGradient id="sc-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77736c"/><stop offset=".35" stop-color="#3a3835"/><stop offset="1" stop-color="#101010"/></linearGradient>
      <linearGradient id="sc-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcd3c1"/><stop offset="1" stop-color="#b5aa94"/></linearGradient>
      <radialGradient id="sc-blood" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#2c0204"/><stop offset=".55" stop-color="#5e060c"/><stop offset=".9" stop-color="#7c0a12"/><stop offset="1" stop-color="#7c0a12" stop-opacity="0"/></radialGradient>
      <radialGradient id="sc-firelight" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
      <radialGradient id="sc-flash" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff8dc"/><stop offset=".35" stop-color="#ffc864" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
      <filter id="sc-blur3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="sc-blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="sc-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    LOOKS.forEach((lk, i) => {
      defs.insertAdjacentHTML('beforeend', `
        <linearGradient id="sc-skin${i}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${shade(lk.skin, 1.08)}"/><stop offset=".45" stop-color="${lk.skin}"/><stop offset="1" stop-color="${shade(lk.skin, 0.38)}"/></linearGradient>
        <linearGradient id="sc-coat${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(lk.coat, 1.9)}"/><stop offset=".3" stop-color="${lk.coat}"/><stop offset="1" stop-color="#070605"/></linearGradient>`);
    });
  }
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function buildTable() {
    el('ellipse', { cx: TABLE.x, cy: TABLE.y + 18, rx: TABLE.rx + 10, ry: TABLE.ry + 8, fill: '#020101' }, L.table);
    el('ellipse', { cx: TABLE.x, cy: TABLE.y, rx: TABLE.rx, ry: TABLE.ry, fill: 'url(#sc-table)', stroke: 'rgba(255,220,170,.08)', 'stroke-width': 2 }, L.table);
    for (let i = 1; i <= 5; i++) {
      el('ellipse', { cx: TABLE.x + i * 9, cy: TABLE.y + 8, rx: TABLE.rx * (0.18 + i * 0.15), ry: TABLE.ry * (0.16 + i * 0.15), fill: 'none', stroke: 'rgba(0,0,0,.22)', 'stroke-width': 1.2 }, L.table);
    }
    el('ellipse', { cx: TABLE.x, cy: TABLE.y - 30, rx: 520, ry: 120, fill: 'url(#sc-pool)' }, L.table);
  }

  function buildGun() {
    const g = el('g', { class: 'sc-gun' }, L.gun);
    gun.shadow = el('ellipse', { cx: 40, cy: 12, rx: 56, ry: 9, fill: 'rgba(0,0,0,.6)', filter: 'url(#sc-blur3)' }, g);
    el('path', { d: 'M-4,-4 L8,-4 C10,6 12,16 12,26 C12,31 8,33 2,33 L-6,33 C-11,33 -13,29 -12,24 C-10,14 -8,4 -4,-4 Z', fill: '#2b2017', stroke: '#000', 'stroke-width': 1 }, g);
    el('path', { d: 'M-10,-16 L32,-16 L33,-2 L12,-2 C10,4 6,6 0,5 L-6,-4 L-10,-6 Z', fill: 'url(#sc-metal)', stroke: '#000', 'stroke-width': 1 }, g);
    el('rect', { x: 8, y: -19, width: 24, height: 16, rx: 3, fill: 'url(#sc-metal)', stroke: '#000', 'stroke-width': 1 }, g);
    el('path', { d: 'M13,-17 v12 M19,-17 v12 M25,-17 v12', stroke: 'rgba(0,0,0,.55)', 'stroke-width': 1.2 }, g);
    el('rect', { x: 32, y: -17, width: 56, height: 9, rx: 1.5, fill: 'url(#sc-metal)', stroke: '#000', 'stroke-width': 1 }, g);
    el('path', { d: 'M33,-15.5 H86', stroke: 'rgba(255,255,255,.22)', 'stroke-width': 1 }, g);
    el('rect', { x: 32, y: -9, width: 40, height: 5, fill: '#161514' }, g);
    el('rect', { x: 84, y: -20, width: 3, height: 3, fill: '#222' }, g);
    el('path', { d: 'M2,-2 C2,9 10,12 18,8 L20,-2', fill: 'none', stroke: '#141414', 'stroke-width': 2.5 }, g);
    el('path', { d: 'M9,-2 C10,3 8,7 5,8', fill: 'none', stroke: '#2a2a2a', 'stroke-width': 2.5 }, g);
    gun.hammerEl = el('path', { d: 'M-8,-12 L-16,-22 L-12,-25 L-4,-15 Z', fill: '#3a3936', stroke: '#000', 'stroke-width': 1 }, g);
    gun.hand = el('g', {}, g);
    gun.handPath = el('path', { d: 'M-14,-6 C-18,6 -16,20 -8,30 L6,31 C12,22 14,10 12,-2 C6,-8 -8,-8 -14,-6 Z', stroke: 'rgba(0,0,0,.45)', 'stroke-width': 1 }, gun.hand);
    el('path', { d: 'M-12,6 L8,6 M-12,14 L9,14 M-11,22 L9,22', stroke: 'rgba(0,0,0,.28)', 'stroke-width': 1 }, gun.hand);
    gun.thumb = el('path', { d: 'M-6,-8 C2,-12 12,-12 18,-8', fill: 'none', 'stroke-width': 6, 'stroke-linecap': 'round' }, gun.hand);
    gun.flashEl = el('g', { transform: `translate(${MUZZLE.x},${MUZZLE.y})`, opacity: 0 }, g);
    el('circle', { r: 34, fill: 'url(#sc-flash)' }, gun.flashEl);
    let pts = '';
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = i % 2 ? 9 : (i % 4 === 0 ? 40 : 24); pts += `${(Math.cos(a) * r + (Math.cos(a) > 0 ? 10 : 0)).toFixed(1)},${(Math.sin(a) * r * 0.6).toFixed(1)} `; }
    el('polygon', { points: pts, fill: '#fff4c8' }, gun.flashEl);
    gun.g = g;
    gun.laser = el('line', { class: 'sc-laser', 'stroke-width': 1.6 }, L.fx);
    gun.laserDot = el('circle', { r: 4.5, class: 'sc-laser-dot' }, L.fx);
    show(gun.laser, false); show(gun.laserDot, false);
  }

  /* ---------------- a figure ---------------- */
  const HAIR = {
    greasy: 'M -32,-256 C -38,-298 -8,-326 26,-322 C 56,-320 74,-298 70,-272 C 64,-284 54,-290 46,-288 C 52,-276 52,-262 48,-250 C 44,-266 38,-278 28,-282 C 28,-268 24,-256 18,-246 C 16,-262 10,-276 0,-280 C -4,-262 -8,-246 -16,-236 C -22,-246 -28,-250 -32,-256 Z',
    bald: 'M -30,-248 C -34,-276 -24,-294 -6,-300 C -16,-288 -20,-272 -20,-252 C -24,-244 -28,-244 -30,-248 Z',
    hood: 'M -48,-170 C -64,-228 -56,-302 -12,-330 C 26,-350 74,-332 88,-292 C 96,-266 92,-228 84,-196 C 76,-214 72,-242 70,-264 C 66,-292 46,-306 22,-304 C -4,-302 -20,-284 -24,-258 C -28,-232 -22,-206 -12,-178 Z',
    bandage: 'M -30,-262 C -32,-298 0,-318 28,-316 C 54,-314 70,-296 68,-276 C 54,-292 28,-298 4,-292 C -12,-288 -24,-276 -30,-262 Z'
  };

  function makeChar(id, lookIndex) {
    const lk = LOOKS[lookIndex], li = lookIndex;
    const c = {
      id, li, empty: false, back: el('g', { class: 'sc-char' }, L.behind), front: el('g', { class: 'sc-char-front' }, L.front),
      cx: VW / 2, cy: 640, s: 1, m: 1, tcx: VW / 2, tcy: 640, ts: 1, tm: 1, op: 0,
      upperA: 0.06, headA: 0.16, deadOff: 0, snap: 0, hand: { ...REST }, gunA: 0, breath: Math.random() * 6,
      look: { x: 0, y: 0.6 }, shut: 0, wide: 0, mouth: 0, dead: false, settled: false, thudDone: false,
      hold: 0, holdTarget: 0, jx: 0, jy: 0, alive: true, haunted: 0
    };
    c.shadowEl = el('ellipse', { cx: 0, cy: 10, rx: 120, ry: 20, fill: 'rgba(0,0,0,.6)', filter: 'url(#sc-blur8)' }, c.back);
    c.chair = el('path', { d: 'M-104,-20 L-112,-250 Q-112,-274 -88,-274 L-40,-274 Q-22,-274 -22,-256 L-18,-20 Z', fill: '#0d0c0b', stroke: 'rgba(255,230,190,.05)', 'stroke-width': 2 }, c.back);
    c.lower = el('path', { d: 'M-118,24 C-119,-20 -116,-50 -110,-80 L98,-80 C99,-50 100,-20 100,24 Z', fill: `url(#sc-coat${li})` }, c.back);
    c.upper = el('g', {}, c.back);
    el('path', { d: 'M-112,-36 C-112,-100 -104,-130 -88,-148 C-72,-170 -40,-182 -6,-182 C22,-182 50,-172 68,-150 C86,-128 96,-90 98,-36 Z', fill: `url(#sc-coat${li})` }, c.upper);
    el('path', { d: 'M-88,-148 C-72,-170 -40,-182 -6,-182 C22,-182 50,-172 68,-150', fill: 'none', stroke: 'rgba(255,226,180,.22)', 'stroke-width': 3, filter: 'url(#sc-blur3)' }, c.upper);
    el('path', { d: 'M-6,-182 L10,-146 L28,-180', fill: 'none', stroke: '#090807', 'stroke-width': 4 }, c.upper);
    el('path', { d: 'M2,-176 C4,-186 6,-196 10,-204 L36,-200 C32,-190 32,-180 34,-170 Z', fill: shade(lk.skin, 0.45) }, c.upper);
    const h = el('g', {}, c.upper);
    c.head = h;
    if (lk.hair === 'hood') el('path', { d: HAIR.hood, fill: shade(lk.coat, 1.25) }, h);
    el('path', { d: 'M -28,-258 C -30,-292 -6,-314 22,-314 C 50,-314 66,-294 66,-268 C 66,-262 68,-256 72,-250 L 76,-238 C 74,-234 70,-232 66,-232 C 66,-226 64,-222 62,-220 C 62,-214 60,-208 56,-204 C 50,-194 38,-190 28,-192 C 12,-196 -6,-206 -16,-220 C -24,-230 -28,-244 -28,-258 Z', fill: `url(#sc-skin${li})` }, h);
    el('path', { d: 'M-28,-258 C-30,-292 -6,-314 22,-314 C8,-300 2,-270 6,-240 C8,-222 20,-200 28,-192 C12,-196 -6,-206 -16,-220 C-24,-230 -28,-244 -28,-258 Z', fill: 'rgba(8,6,5,.55)' }, h);
    el('path', { d: 'M-2,-258 C-14,-260 -16,-238 -4,-234 C0,-240 0,-252 -2,-258 Z', fill: shade(lk.skin, 0.5) }, h);
    el('ellipse', { cx: 42, cy: -224, rx: 15, ry: 11, fill: 'rgba(20,10,10,.45)', filter: 'url(#sc-blur3)' }, h);
    el('ellipse', { cx: 50, cy: -257, rx: 28, ry: 14, fill: 'rgba(0,0,0,.4)', filter: 'url(#sc-blur3)' }, h);
    el('ellipse', { cx: 47, cy: -251, rx: 18, ry: 14, fill: 'rgba(34,12,26,.55)', filter: 'url(#sc-blur3)' }, h);
    el('path', { d: 'M34,-245 Q46,-236 59,-245', fill: 'none', stroke: 'rgba(30,12,20,.75)', 'stroke-width': 2.4 }, h);
    el('path', { d: 'M36,-240 Q46,-233 57,-240', fill: 'none', stroke: 'rgba(30,12,20,.4)', 'stroke-width': 1.6 }, h);
    c.socket = el('ellipse', { cx: 47, cy: -256, rx: 13, ry: 10, fill: 'url(#sc-socket)', stroke: 'rgba(130,18,24,.38)', 'stroke-width': 1.2 }, h);
    c.socket2 = el('ellipse', { cx: 66, cy: -255, rx: 4.5, ry: 6.5, fill: 'url(#sc-socket)' }, h);
    const pupilFill = lk.hair === 'hood' ? '#ffd9c2' : '#e9e3d6';
    c.pupil = el('circle', { cx: 47, cy: -256, r: 2.2, fill: pupilFill, filter: lk.hair === 'hood' ? 'url(#sc-glow)' : '' }, h);
    c.pupil2 = el('circle', { cx: 66, cy: -255, r: 1.5, fill: pupilFill }, h);
    el('path', { d: 'M34,-265 Q46,-269 61,-274', fill: 'none', stroke: '#15120f', 'stroke-width': 4, 'stroke-linecap': 'round' }, h);
    el('path', { d: 'M70,-252 L75,-240 L68,-234', fill: 'none', stroke: 'rgba(0,0,0,.42)', 'stroke-width': 1.6 }, h);
    c.mouthLine = el('path', { d: 'M50,-210 Q56,-214 63,-209', fill: 'none', stroke: '#1d1513', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, h);
    c.mouthOpen = el('ellipse', { cx: 57, cy: -210, rx: 4, ry: 0.1, fill: '#0b0606' }, h);
    if (lk.hair === 'greasy') {
      el('path', { d: HAIR.greasy, fill: '#0d0b0a' }, h);
      el('path', { d: 'M8,-318 C20,-300 30,-280 34,-262 M-6,-312 C2,-294 6,-276 6,-256', fill: 'none', stroke: 'rgba(255,240,220,.08)', 'stroke-width': 1.4 }, h);
    } else if (lk.hair === 'bald') {
      el('path', { d: HAIR.bald, fill: '#1a1714' }, h);
      el('path', { d: 'M6,-312 Q20,-318 36,-312 M14,-314 Q24,-319 32,-314', fill: 'none', stroke: 'rgba(30,26,22,.7)', 'stroke-width': 1 }, h);
      c.sweat = el('path', { d: 'M58,-286 C55,-280 55,-276 58,-274 C61,-276 61,-280 58,-286 Z', fill: 'rgba(220,230,235,.55)' }, h);
    } else if (lk.hair === 'hood') {
      el('path', { d: 'M -28,-258 C -30,-292 -6,-314 22,-314 C 50,-314 66,-294 66,-268 C 66,-262 68,-256 72,-250 L 76,-238 C 74,-234 70,-232 66,-232 C 66,-226 64,-222 62,-220 C 62,-214 60,-208 56,-204 C 50,-194 38,-190 28,-192 C 12,-196 -6,-206 -16,-220 C -24,-230 -28,-244 -28,-258 Z', fill: 'rgba(0,0,0,.62)' }, h);
      el('path', { d: 'M -20,-262 C -16,-300 20,-318 52,-304 C 70,-296 78,-270 72,-252 C 66,-270 52,-290 26,-292 C 2,-292 -12,-280 -20,-262 Z', fill: shade(lk.coat, 1.05) }, h);
    } else {
      el('path', { d: HAIR.bandage, fill: '#151210' }, h);
      el('path', { d: 'M-30,-276 C4,-296 44,-298 70,-278 L70,-264 C44,-284 4,-282 -30,-262 Z', fill: '#9a9180', stroke: 'rgba(0,0,0,.3)' }, h);
      el('ellipse', { cx: 54, cy: -280, rx: 6, ry: 4, fill: '#6a0a10', opacity: 0.85 }, h);
      el('path', { d: 'M49,-247 Q51,-234 50,-220', fill: 'none', stroke: 'rgba(200,214,226,.35)', 'stroke-width': 1.4 }, h);
    }
    // the gun arm sits in front of the table
    c.arm = el('g', {}, c.front);
    c.upOut = el('line', { stroke: '#040303', 'stroke-width': 34, 'stroke-linecap': 'round' }, c.arm);
    c.up = el('line', { stroke: shade(lk.coat, 1.15), 'stroke-width': 28, 'stroke-linecap': 'round' }, c.arm);
    c.foOut = el('line', { stroke: '#040303', 'stroke-width': 29, 'stroke-linecap': 'round' }, c.arm);
    c.fo = el('line', { stroke: shade(lk.coat, 1.3), 'stroke-width': 23, 'stroke-linecap': 'round' }, c.arm);
    c.handEl = el('ellipse', { rx: 14, ry: 10, fill: shade(lk.skin, 0.8), stroke: 'rgba(0,0,0,.4)' }, c.arm);
    c.skinMid = shade(lk.skin, 0.85);
    // name plate and the file on the table
    c.plate = el('g', { class: 'sc-plate' }, L.plates);
    c.nameEl = el('text', { class: 'sc-name', 'text-anchor': 'middle' }, c.plate);
    c.stateEl = el('text', { class: 'sc-state', 'text-anchor': 'middle', y: 22 }, c.plate);
    c.timerBg = el('rect', { x: -80, y: 32, width: 160, height: 2.5, class: 'sc-timer-bg' }, c.plate);
    c.timerEl = el('rect', { x: -80, y: 32, width: 160, height: 2.5, class: 'sc-timer' }, c.plate);
    c.paper = makePaper();
    c.pool = el('ellipse', { rx: 0.1, ry: 0.1, fill: 'url(#sc-blood)', opacity: 0.95 }, L.stains);
    c.poolR = 0;
    c.hit = el('rect', { class: 'sc-hit', 'data-id': id }, L.hits);
    return c;
  }

  function makePaper() {
    const p = { g: el('g', { class: 'sc-paper' }, L.papers), burned: false, state: null };
    el('rect', { x: -92, y: -40, width: 196, height: 96, rx: 3, fill: 'rgba(0,0,0,.55)', filter: 'url(#sc-blur3)' }, p.g);
    p.sheet = el('g', {}, p.g);
    el('rect', { x: -95, y: -46, width: 190, height: 92, rx: 2, fill: 'url(#sc-paper)', stroke: 'rgba(0,0,0,.45)' }, p.sheet);
    el('path', { d: 'M71,-46 L95,-22 L71,-22 Z', fill: '#9c907a' }, p.sheet);
    el('path', { d: 'M-80,-26 h16 l8,8 v28 h-24 z M-64,-26 v8 h8', fill: 'none', stroke: '#3a332a', 'stroke-width': 2 }, p.sheet);
    p.name = el('text', { x: -46, y: -6, class: 'sc-pname' }, p.sheet);
    p.meta = el('text', { x: -46, y: 18, class: 'sc-pmeta' }, p.sheet);
    p.empty = el('rect', { x: -95, y: -46, width: 190, height: 92, rx: 2, class: 'sc-pempty' }, p.g);
    p.stamp = el('g', { transform: 'rotate(-9)' }, p.g);
    p.stampRect = el('rect', { x: -70, y: -20, width: 140, height: 38, class: 'sc-stamp' }, p.stamp);
    p.stampText = el('text', { y: 8, 'text-anchor': 'middle', class: 'sc-stamp-t' }, p.stamp);
    p.ash = el('g', { visibility: 'hidden' }, L.stains);
    el('ellipse', { rx: 80, ry: 34, fill: 'rgba(16,14,12,.85)', filter: 'url(#sc-blur3)' }, p.ash);
    for (let i = 0; i < 14; i++) el('ellipse', { cx: rand(-70, 70), cy: rand(-24, 24), rx: rand(3, 10), ry: rand(2, 5), fill: `rgba(${rand(40, 70) | 0},${rand(38, 60) | 0},${rand(34, 52) | 0},.8)` }, p.ash);
    return p;
  }

  function makeEmpty() {
    const g = el('g', { class: 'sc-empty' }, L.behind);
    el('path', { d: 'M-104,-20 L-112,-250 Q-112,-274 -88,-274 L-40,-274 Q-22,-274 -22,-256 L-18,-20 Z', fill: '#0d0c0b', stroke: 'rgba(255,230,190,.06)', 'stroke-width': 2 }, g);
    el('path', { d: 'M-118,-30 L104,-30 L96,-12 L-110,-12 Z', fill: '#0a0908' }, g);
    const plate = el('g', { class: 'sc-plate' }, L.plates);
    el('text', { class: 'sc-name dim', 'text-anchor': 'middle' }, plate).textContent = 'EMPTY CHAIR';
    el('text', { class: 'sc-state', 'text-anchor': 'middle', y: 22 }, plate).textContent = 'send the invite';
    return { g, plate, cx: VW / 2, cy: 640, s: 1, m: 1, tcx: VW / 2, tcy: 640, ts: 1, tm: 1 };
  }

  /* ---------------- where everyone sits ---------------- */
  function layout(k) {
    const xs = { 1: [520], 2: [470, 1130], 3: [330, 800, 1270], 4: [250, 625, 975, 1350] }[k] || [];
    return xs.map((x, i) => {
      const back = (k === 3 && i === 1) || (k === 4 && (i === 1 || i === 2));
      return { x, y: edgeY(x) + 16, s: back ? 0.86 : 1, m: x > VW / 2 ? -1 : 1 };
    });
  }

  function sync(state, me, extras) {
    S = state; ME = me; X = extras || {};
    if (!S) return;
    const lobby = S.phase === 'lobby';
    const mineP = S.players.find(p => p.id === ME);
    const list = S.players.slice().sort((a, b) => {
      if (!mineP) return a.seat - b.seat;
      return ((a.seat - mineP.seat + 4) % 4) - ((b.seat - mineP.seat + 4) % 4);
    });
    const nEmpty = lobby ? Math.max(0, Math.min(4, Math.max(2, list.length + (list.length < 4 ? 1 : 0))) - list.length) : 0;
    const spots = layout(list.length + nEmpty);
    const seen = new Set();
    list.forEach((p, i) => {
      let c = chars.get(p.id);
      if (!c) {
        c = makeChar(p.id, ((p.seat % 4) + 4) % 4);
        const sp = spots[i];
        c.cx = c.tcx = sp.x; c.cy = c.tcy = sp.y; c.s = c.ts = sp.s; c.m = c.tm = sp.m;
        chars.set(p.id, c);
      }
      const sp = spots[i];
      c.tcx = sp.x; c.tcy = sp.y; c.ts = sp.s; c.tm = sp.m;
      c.p = p;
      c.gone = !!p.gone;
      if (p.fate === 'shot' && !c.dead) killNow(c, null, true);
      if (p.fate !== 'shot' && c.dead && lobby) revive(c);
      seen.add(p.id);
    });
    for (const [id, c] of chars) if (!seen.has(id)) { removeChar(c); chars.delete(id); }
    while (empties.length > nEmpty) { const e = empties.pop(); e.g.remove(); e.plate.remove(); }
    while (empties.length < nEmpty) empties.push(makeEmpty());
    empties.forEach((e, j) => {
      const sp = spots[list.length + j];
      if (e.fresh === undefined) { e.cx = sp.x; e.cy = sp.y; e.fresh = false; }
      e.tcx = sp.x; e.tcy = sp.y; e.ts = sp.s; e.tm = sp.m;
    });
    if (S.aimId !== lastAim) { laserFresh = true; lastAim = S.aimId; }
  }

  function removeChar(c) {
    for (const n of [c.back, c.front, c.plate, c.paper.g, c.paper.ash, c.pool, c.hit]) n.remove();
    if (gun.holder === c.id) release(GUN_HOME.x, GUN_HOME.y, -0.1);
  }

  /* ---------------- events ---------------- */
  const holderId = () => {
    if (!S) return null;
    // the other games: the gun only comes out for whoever lost
    if (S.table && S.table.game && S.table.game !== 'revolver') return S.exec && S.exec.how === 'gun' ? S.exec.id : null;
    if (S.phase === 'turn' || S.phase === 'suspense') return S.turnId;
    if (S.phase === 'aftermath' && !X.bangId) return S.turnId; // after a click the gun stays in hand
    return null;
  };

  function holdAnim(id, on) {
    const c = chars.get(id);
    if (!c) return;
    c.holdTarget = on ? 1 : 0;
    c.holdRamp = on ? HOLD_MS : 180;
  }
  function holdProgress(id, p) {
    const c = chars.get(id);
    if (!c) return;
    c.hold = p; c.holdTarget = p; c.holdRamp = 0;
  }
  function pull(id) {
    const c = chars.get(id);
    if (c) { c.holdTarget = 1; c.holdRamp = 120; }
  }

  function click(shooterId, targetId) {
    const sh = chars.get(shooterId), tg = chars.get(targetId);
    if (sh) { sh.holdTarget = 0; sh.hold = 0; sh.holdRamp = 0; }
    for (const c of [sh, tg]) if (c) { c.shut = 0.45; c.snap -= 0.06; }
    smokePuff(0.4);
  }

  function muzzleScene() {
    const M = gun.M;
    if (!M) return { at: { x: gun.x, y: gun.y }, dir: { x: 1, y: 0 } };
    const at = Mx.ap(M, MUZZLE), back = Mx.ap(M, { x: MUZZLE.x - 20, y: MUZZLE.y });
    const d = Math.hypot(at.x - back.x, at.y - back.y) || 1;
    return { at, dir: { x: (at.x - back.x) / d, y: (at.y - back.y) / d } };
  }

  function bang(shooterId, victimId) {
    const v = chars.get(victimId), sh = chars.get(shooterId) || v;
    if (sh) { sh.holdTarget = 0; sh.hold = 0; sh.holdRamp = 0; }
    gun.flash = 1; gun.recoil = 1;
    const { at, dir } = muzzleScene();
    smokePuff(1, at);
    if (!v) return;
    const head = headScene(v);
    bloodBurst({ x: head.x + dir.x * 8, y: head.y + dir.y * 8 }, dir);
    const localX = dir.x * (v.m || 1);
    v.snap += (localX >= 0 ? 1 : -1) * 0.55;
    killNow(v, shooterId === victimId);
    if (window.SFX && SFX.splat) setTimeout(() => SFX.splat(), 90);
  }

  function killNow(c, selfShot, quiet) {
    c.dead = true;
    c.settled = false;
    c.thudDone = !!quiet;
    if (c.upper.parentNode === c.back) { c.back.removeChild(c.upper); c.front.insertBefore(c.upper, c.arm); }
    if (quiet) { c.upperA = 1.34; c.headA = 0.95; c.deadOff = 40; }
    if (gun.holder === c.id) {
      const spot = Mx.ap(charM(c), { x: 128, y: 60 });
      setTimeout(() => { if (gun.holder === c.id) release(spot.x, spot.y, rand(-0.8, 0.8), true); }, quiet ? 0 : 160);
    }
  }

  function revive(c) {
    c.dead = false; c.settled = false; c.poolR = 0;
    c.upperA = 0.06; c.headA = 0.16; c.deadOff = 0; c.snap = 0;
    if (c.upper.parentNode !== c.back) { c.front.removeChild(c.upper); c.back.appendChild(c.upper); }
    c.pool.setAttribute('rx', 0.1); c.pool.setAttribute('ry', 0.1);
    c.paper.burned = false;
    show(c.paper.ash, false);
  }

  function burn(id) {
    const c = chars.get(id);
    if (!c || c.paper.burned) return;
    c.paper.burned = true;
    show(c.paper.sheet, false);
    const f = c.p && c.p.file;
    burners.push(new Burner({ name: f ? f.name : 'file', meta: f ? fileMeta(f) : '' }, () => paperM(c), parts, () => {
      show(c.paper.ash, true);
    }));
    if (window.SFX && SFX.burn) SFX.burn(3.6);
  }

  function reset() {
    for (const c of chars.values()) revive(c);
    splats.length = 0;
    parts.length = 0;
    burners.length = 0;
    while (L.stains.querySelector('.sc-drop')) L.stains.querySelector('.sc-drop').remove();
    drawWall();
    release(GUN_HOME.x, GUN_HOME.y, -0.1);
    gun.tmx = 1;
  }

  function haunt(ghostId, targetId) {
    const t = chars.get(targetId), gh = chars.get(ghostId);
    if (!t || !gh) return;
    const head = headScene(t);
    const g = el('g', { class: 'sc-ghost', opacity: 0 }, L.fx);
    const m = t.m || 1;
    g.setAttribute('transform', `translate(${head.x - m * 70},${head.y - 40}) scale(${-m * t.s * 1.25},${t.s * 1.25})`);
    el('path', { d: 'M -28,-6 C -30,-40 -6,-62 22,-62 C 50,-62 66,-42 66,-16 C 66,8 60,34 40,54 C 24,70 0,74 -14,60 C -26,44 -28,20 -28,-6 Z', fill: '#d9e2e6', filter: 'url(#sc-blur3)' }, g);
    el('ellipse', { cx: 22, cy: -10, rx: 9, ry: 13, fill: '#000' }, g);
    el('ellipse', { cx: 50, cy: -8, rx: 6, ry: 11, fill: '#000' }, g);
    el('ellipse', { cx: 36, cy: 34, rx: 7, ry: 14, fill: '#000' }, g);
    const t0 = performance.now();
    t.haunted = 2.6;
    const step = () => {
      const k = (performance.now() - t0) / 2600;
      if (k >= 1) { g.remove(); return; }
      const o = k < 0.15 ? k / 0.15 : k > 0.75 ? (1 - k) / 0.25 : 1;
      g.setAttribute('opacity', (o * (0.3 + 0.12 * Math.sin(k * 60))).toFixed(3));
      requestAnimationFrame(step);
    };
    step();
  }

  /* ---------------- particles ---------------- */
  function bloodBurst(at, dir) {
    if (reduced) { for (let i = 0; i < 12; i++) splats.push({ x: at.x + dir.x * rand(20, 120), y: at.y + rand(-40, 40), r: rand(3, 9), a: 0, drip: rand(4, 30) }); drawWall(); return; }
    parts.push({ k: 'mist', x: at.x + dir.x * 14, y: at.y + dir.y * 14, r: 10, t: 0, life: 0.5 });
    const base = Math.atan2(dir.y, dir.x);
    for (let i = 0; i < 170; i++) {
      const a = base + (Math.random() - 0.5) * (Math.random() < 0.85 ? 1.1 : 2.6);
      const sp = rand(220, 980);
      parts.push({ k: 'blood', x: at.x, y: at.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(0, 220), r: rand(1, 3.6), t: 0, life: Math.random() < 0.45 ? rand(0.05, 0.22) : 3, wall: false });
      parts[parts.length - 1].wall = parts[parts.length - 1].life < 1;
    }
    // a little back-spatter where it went in
    for (let i = 0; i < 24; i++) {
      const a = base + Math.PI + (Math.random() - 0.5) * 1.4;
      const sp = rand(80, 320);
      parts.push({ k: 'blood', x: at.x - dir.x * 30, y: at.y - dir.y * 30, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: rand(0.8, 2), t: 0, life: 3, wall: false });
    }
  }

  function smokePuff(amount, at) {
    if (reduced) return;
    const p = at || muzzleScene().at;
    for (let i = 0; i < 10 * amount; i++) parts.push({ k: 'smoke', x: p.x + rand(-4, 4), y: p.y + rand(-4, 4), vx: rand(-30, 30), vy: rand(-60, -20), r: rand(6, 14), t: 0, life: rand(1.2, 2.2), g: rand(30, 60) });
  }

  function stepParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.t += dt;
      if (p.k === 'blood') {
        p.vy += 1500 * dt;
        p.vx *= Math.exp(-1.2 * dt);
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.wall && p.t >= p.life) {
          splats.push({ x: p.x, y: p.y, r: p.r * rand(1.4, 3.2), a: Math.atan2(p.vy, p.vx), stretch: Math.min(3, Math.hypot(p.vx, p.vy) / 260), drip: Math.random() < 0.35 ? rand(8, 60) : 0 });
          parts.splice(i, 1);
          continue;
        }
        const floor = p.x > TABLE.x - TABLE.rx && p.x < TABLE.x + TABLE.rx ? edgeY(p.x) + rand(0, 120) : VH + 40;
        if (!p.wall && p.vy > 0 && p.y > floor) {
          if (p.y < VH && L.stains.childElementCount < 600) el('ellipse', { class: 'sc-drop', cx: p.x.toFixed(1), cy: p.y.toFixed(1), rx: (p.r * rand(1, 2.4)).toFixed(1), ry: (p.r * rand(0.5, 1)).toFixed(1), fill: `rgba(${rand(80, 120) | 0},4,10,.9)` }, L.stains);
          parts.splice(i, 1);
          continue;
        }
        if (p.y > VH + 60) { parts.splice(i, 1); continue; }
      } else if (p.k === 'mist') {
        p.r += 260 * dt;
        if (p.t > p.life) { parts.splice(i, 1); continue; }
      } else {
        p.vx += rand(-40, 40) * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.k === 'smoke') { p.r += 16 * dt; p.vy *= Math.exp(-0.4 * dt); }
        if (p.k === 'fire') { p.r *= Math.exp(-0.9 * dt); p.vy -= 40 * dt; }
        if (p.k === 'ember') { p.vy -= 10 * dt; }
        if (p.t > p.life) { parts.splice(i, 1); continue; }
      }
    }
    if (splats.length && splats.drawn !== splats.length) drawWall();
  }

  function drawParts(ctx) {
    for (const p of parts) {
      const k = p.t / p.life;
      if (p.k === 'blood') {
        const sp = Math.hypot(p.vx, p.vy), a = Math.atan2(p.vy, p.vx), len = Math.min(10, sp * 0.012);
        ctx.fillStyle = 'rgba(150,8,18,.95)';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r + len, p.r, a, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.k === 'mist') {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(170,10,20,${0.55 * (1 - k)})`);
        g.addColorStop(1, 'rgba(120,0,10,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'smoke') {
        ctx.fillStyle = `rgba(${p.g},${p.g - 4},${p.g - 8},${0.3 * (1 - k)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const k = p.t / p.life;
      if (p.k === 'fire') {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        const c = k < 0.3 ? [255, 220, 130] : k < 0.65 ? [255, 130, 40] : [190, 40, 12];
        g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.75 * (1 - k)})`);
        g.addColorStop(1, `rgba(${c[0]},${c[1] * 0.5 | 0},0,0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'ember') {
        ctx.fillStyle = `rgba(255,${150 + (Math.random() * 80 | 0)},60,${(1 - k) * (0.6 + Math.random() * 0.4)})`;
        ctx.fillRect(p.x - 1, p.y - 1, 2.2, 2.2);
      }
    }
    ctx.restore();
  }

  function drawWall() {
    const { s, ox, oy, dpr } = view;
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.clearRect(0, 0, backCv.width, backCv.height);
    bctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    for (const sp of splats) {
      bctx.fillStyle = 'rgba(96,4,10,.9)';
      bctx.beginPath();
      bctx.ellipse(sp.x, sp.y, sp.r * (1 + (sp.stretch || 0)), sp.r, sp.a || 0, 0, Math.PI * 2);
      bctx.fill();
      if (sp.drip) {
        bctx.strokeStyle = 'rgba(80,3,8,.85)';
        bctx.lineWidth = Math.max(1, sp.r * 0.5);
        bctx.lineCap = 'round';
        bctx.beginPath(); bctx.moveTo(sp.x, sp.y); bctx.lineTo(sp.x + rand(-1, 1), sp.y + sp.drip); bctx.stroke();
      }
    }
    splats.drawn = splats.length;
  }

  /* ---------------- the burning sheet ---------------- */
  function fileMeta(f) {
    const n = f.size;
    if (f.sealed) return 'sealed by the gun';
    if (n == null || !(n >= 0)) return '';
    const u = ['bytes', 'KB', 'MB', 'GB', 'TB'];
    let v = n, i = 0;
    while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
    return (i ? v.toFixed(v < 10 ? 1 : 0) : v) + ' ' + u[i];
  }
  const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  // paints a sheet like the one on the table, in sheet units (190 x 92)
  function paintSheet(ctx, info) {
    const g = ctx.createLinearGradient(-95, -46, 95, 46);
    g.addColorStop(0, '#dcd3c1'); g.addColorStop(1, '#b5aa94');
    ctx.fillStyle = g;
    ctx.fillRect(-95, -46, 190, 92);
    ctx.fillStyle = '#9c907a';
    ctx.beginPath(); ctx.moveTo(71, -46); ctx.lineTo(95, -22); ctx.lineTo(71, -22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3a332a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-80, -26); ctx.lineTo(-64, -26); ctx.lineTo(-56, -18); ctx.lineTo(-56, 10); ctx.lineTo(-80, 10); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = '#1d1814';
    ctx.font = "600 17px 'IBM Plex Mono', monospace";
    ctx.fillText(clip(info.name, 13), -46, -6);
    ctx.fillStyle = '#4b4236';
    ctx.font = "400 13px 'IBM Plex Mono', monospace";
    ctx.fillText(info.meta || '', -46, 18);
  }

  class Burner {
    constructor(info, matrixFn, sink, onDone, dur = 3.6) {
      this.mfn = matrixFn; this.sink = sink; this.onDone = onDone; this.dur = dur; this.t = -0.08; this.done = false;
      const R = 2;
      this.W = 190 * R; this.H = 92 * R; this.R = R;
      this.src = document.createElement('canvas'); this.src.width = this.W; this.src.height = this.H;
      const sc = this.src.getContext('2d');
      sc.setTransform(R, 0, 0, R, 95 * R, 46 * R);
      paintSheet(sc, info);
      this.srcData = sc.getImageData(0, 0, this.W, this.H).data;
      this.work = document.createElement('canvas'); this.work.width = this.W; this.work.height = this.H;
      this.wctx = this.work.getContext('2d');
      this.img = this.wctx.createImageData(this.W, this.H);
      this.noise = Burner.noise(this.W, this.H);
      this.heat = 0;
    }
    static noise(w, h) {
      const grid = (gw, gh) => { const g = new Float32Array((gw + 1) * (gh + 1)); for (let i = 0; i < g.length; i++) g[i] = Math.random(); return { g, gw, gh }; };
      const A = grid(10, 5), B = grid(26, 12);
      const sample = ({ g, gw, gh }, u, v) => {
        const x = u * gw, y = v * gh, x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
        const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), i = y0 * (gw + 1) + x0;
        const a = g[i], b = g[i + 1], c = g[i + gw + 1], d = g[i + gw + 2];
        return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
      };
      const ig = { x: Math.random() < 0.5 ? 0.1 : 0.9, y: 0.85 }; // it catches at a bottom corner
      const out = new Float32Array(w * h);
      let lo = 9, hi = -9;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const u = x / w, v = y / h;
        const n = sample(A, Math.min(u, 0.999), Math.min(v, 0.999)) * 0.32 + sample(B, Math.min(u, 0.999), Math.min(v, 0.999)) * 0.14 + Math.hypot((u - ig.x) * 1.3, v - ig.y) * 0.95;
        out[y * w + x] = n; if (n < lo) lo = n; if (n > hi) hi = n;
      }
      for (let i = 0; i < out.length; i++) out[i] = (out[i] - lo) / (hi - lo);
      return out;
    }
    step(dt) {
      if (this.done) return;
      this.t += dt / this.dur;
      const t = this.t, N = this.noise, src = this.srcData, d = this.img.data;
      const band = 0.035, charB = 0.11;
      for (let i = 0, j = 0; i < N.length; i++, j += 4) {
        const n = N[i];
        if (n < t) { d[j + 3] = 0; continue; }
        const e = n - t;
        if (e < band) {
          const k = e / band;
          d[j] = 255; d[j + 1] = 120 + 110 * k | 0; d[j + 2] = 40 + 50 * k | 0; d[j + 3] = 255;
        } else if (e < band + charB) {
          const k = (e - band) / charB, f = 0.15 + 0.85 * k;
          d[j] = src[j] * f | 0; d[j + 1] = src[j + 1] * f * 0.92 | 0; d[j + 2] = src[j + 2] * f * 0.85 | 0; d[j + 3] = src[j + 3];
        } else { d[j] = src[j]; d[j + 1] = src[j + 1]; d[j + 2] = src[j + 2]; d[j + 3] = src[j + 3]; }
      }
      this.wctx.putImageData(this.img, 0, 0);
      // flames rise from wherever the edge is burning
      const M = this.mfn();
      let hot = 0;
      if (!reduced) for (let s = 0; s < 70; s++) {
        const i = (Math.random() * N.length) | 0;
        const e = N[i] - t;
        if (e < 0 || e > 0.05) continue;
        hot++;
        const px = (i % this.W) / this.R - 95, py = Math.floor(i / this.W) / this.R - 46;
        const p = Mx.ap(M, { x: px, y: py });
        if (Math.random() < 0.7) this.sink.push({ k: 'fire', x: p.x, y: p.y, vx: rand(-14, 14), vy: rand(-90, -40), r: rand(8, 20), t: 0, life: rand(0.35, 0.8) });
        if (Math.random() < 0.12) this.sink.push({ k: 'ember', x: p.x, y: p.y, vx: rand(-30, 30), vy: rand(-120, -50), t: 0, life: rand(0.8, 2) });
        if (Math.random() < 0.08) this.sink.push({ k: 'smoke', x: p.x, y: p.y - 10, vx: rand(-10, 10), vy: rand(-50, -25), r: rand(8, 16), t: 0, life: rand(1.6, 2.8), g: rand(26, 44) });
      }
      this.heat = ease(this.heat, hot / 10, 6, dt);
      if (t > 1.12) { this.done = true; if (this.onDone) this.onDone(); }
    }
    draw(ctx) {
      if (this.done) return;
      const M = this.mfn();
      ctx.save();
      ctx.transform(M[0], M[1], M[2], M[3], M[4], M[5]);
      ctx.drawImage(this.work, -95, -46, 190, 92);
      ctx.restore();
    }
  }

  // the loser's own screen: their sheet, big, burning alone in the dark
  function burnAlone(canvas, file) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const local = [];
    const scale = Math.min(w / 300, h / 200);
    const M = Mx.mul(Mx.tr(w / 2, h * 0.62), Mx.mul(Mx.sc(scale, scale * 0.82), Mx.rot(-0.05)));
    const b = new Burner({ name: file ? file.name : 'file', meta: file ? fileMeta(file) : '' }, () => M, local, null, 4.2);
    let last = performance.now();
    const loop = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      b.step(dt);
      for (let i = local.length - 1; i >= 0; i--) {
        const p = local[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.k === 'fire') p.r *= Math.exp(-0.9 * dt);
        if (p.k === 'smoke') p.r += 16 * dt;
        if (p.t > p.life) local.splice(i, 1);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const parts0 = parts.slice(); parts.length = 0; parts.push(...local);
      b.draw(ctx); drawParts(ctx);
      parts.length = 0; parts.push(...parts0);
      if (!b.done || local.length) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------------- per frame ---------------- */
  const charM = c => Mx.mul(Mx.tr(c.cx + c.jx, c.cy + c.jy), Mx.sc((Math.sign(c.m) || 1) * Math.max(0.08, Math.abs(c.m)) * c.s, c.s));
  const upperM = c => Mx.mul(charM(c), Mx.mul(Mx.tr(0, c.deadOff), Mx.rotAt(c.upperA + c.snap * 0.4, PIVOT.x, PIVOT.y)));
  const headM = c => Mx.mul(upperM(c), Mx.rotAt(c.headA + c.snap, NECK.x, NECK.y));
  const headScene = c => Mx.ap(headM(c), HEAD_C);
  const paperM = c => Mx.mul(Mx.tr(c.cx + c.m * 18 * c.s, c.cy + 96 * c.s), Mx.mul(Mx.sc(c.s * 0.95, c.s * 0.95 * 0.6), Mx.rot(-0.05 * c.m)));

  function release(x, y, a, dropped = false) {
    if (gun.holder !== null && gun.M) {
      const M = gun.M;
      gun.x = M[4]; gun.y = M[5];
      gun.a = Math.atan2(-M[2], M[3]);
      gun.mx = Math.sign(M[0] * M[3] - M[1] * M[2]) || 1;
      gun.tmx = gun.mx;
      gun.gs = Math.hypot(M[2], M[3]) / (GUN_S * 0.92);
    }
    gun.holder = null; gun.blend = 0; gun.dropped = dropped;
    gun.tx = x === undefined ? gun.x : x;
    gun.ty = y === undefined ? gun.y : y;
    gun.ta = a === undefined ? gun.a : a;
  }

  function frame(dt) {
    if (!S) return;
    const holder = holderId();
    const hc = holder ? chars.get(holder) : null;
    const aimC = S.aimId ? chars.get(S.aimId) : null;
    const phase = S.phase;

    // a new holder: the gun slides across the table to them
    if (gun.holder && gun.holder !== holder) {
      const old = chars.get(gun.holder);
      if (!old || !old.dead) release();
    }
    if (!holder && gun.holder === null && !gun.dropped) { gun.tx = GUN_HOME.x; gun.ty = GUN_HOME.y; gun.ta = -0.1; gun.tmx = 1; }
    if (hc && gun.holder !== holder && !hc.dead) {
      const spot = Mx.ap(charM(hc), GRAB);
      gun.tx = spot.x; gun.ty = spot.y; gun.ta = 0.06 * hc.m; gun.tmx = hc.m;
    }

    for (const c of chars.values()) {
      c.cx = ease(c.cx, c.tcx, 4, dt); c.cy = ease(c.cy, c.tcy, 4, dt); c.s = ease(c.s, c.ts, 4, dt);
      // everyone turns toward the gun: the holder toward the one they aim at, the rest toward the holder
      let face = c.tm;
      if (c.dead) face = Math.sign(c.m) || c.tm;
      else if (c === hc && aimC && aimC !== c && Math.abs(aimC.cx - c.cx) > 1) face = Math.sign(aimC.cx - c.cx);
      else if (hc && hc !== c && Math.abs(hc.cx - c.cx) > 1) face = Math.sign(hc.cx - c.cx);
      c.m = ease(c.m, face, 7, dt);
      c.op = ease(c.op, c.gone && !c.dead ? 0.25 : 1, 3, dt);
      const isHolder = c === hc, targeted = !!aimC && aimC === c && hc && hc !== c && (phase === 'turn' || phase === 'suspense');
      // the hammer follows the finger
      if (c.holdRamp) c.hold = ease(c.hold, c.holdTarget, c.holdTarget > c.hold ? 1000 / c.holdRamp * 1.6 : 12, dt);
      // breathing: faster when the odds are worse
      c.breath += dt * Math.PI * 2 * (0.2 + danger * 0.55 + (isHolder ? 0.25 : 0));
      const br = Math.sin(c.breath);
      let tUpper, tHead, tDead = 0;
      if (c.dead) { tUpper = 1.34; tHead = 0.95; tDead = 40; }
      else if (isHolder) {
        const self = !aimC || aimC === c || phase === 'aftermath';
        tUpper = 0.04 + br * 0.012; tHead = self ? 0.24 + c.hold * 0.08 : 0.02;
      } else { tUpper = 0.07 + br * 0.015; tHead = targeted ? 0.0 : 0.17 + br * 0.01; }
      const kBody = c.dead ? 5.5 : 4;
      c.upperA = ease(c.upperA, tUpper, kBody, dt);
      c.headA = ease(c.headA, tHead, c.dead ? 4 : 5, dt);
      c.deadOff = ease(c.deadOff, tDead, 5, dt);
      c.snap = ease(c.snap, 0, 6, dt);
      if (c.dead && !c.thudDone && c.upperA > 1.15) { c.thudDone = true; if (window.SFX && SFX.thud) SFX.thud(); }
      if (c.dead && !c.settled && c.upperA > 1.28) {
        c.settled = true;
        const hp = headScene(c);
        c.poolAt = { x: hp.x + c.m * 20 * c.s, y: Math.max(hp.y + 30 * c.s, edgeY(hp.x) + 24) };
      }
      if (c.dead && c.settled) c.poolR = Math.min(1, c.poolR + dt / 4.5);
      // shaking: the finger on the trigger, the one in the sights
      const shake = reduced ? 0 : (isHolder ? c.hold * 1.6 + (phase === 'suspense' ? 1.4 : 0) : 0) + (targeted ? 1.8 : 0) + (c.haunted > 0 ? 2.4 : 0);
      c.haunted = Math.max(0, c.haunted - dt);
      c.jx = shake ? rand(-shake, shake) : 0; c.jy = shake ? rand(-shake, shake) * 0.6 : 0;

      // the arm
      const Mu = upperM(c), iMu = Mx.inv(Mu);
      let handT = { ...REST }, gunT = 0;
      if (c.dead) handT = { x: 150, y: 10 };
      else if (isHolder && gun.holder !== c.id) handT = Mx.ap(iMu, { x: gun.x, y: gun.y });
      else if (isHolder) {
        if (phase === 'aftermath') { handT = { ...REST }; gunT = 0.08; }
        else if (!aimC || aimC === c) {
          const Rh = Mx.rotAt(c.headA + c.snap, NECK.x, NECK.y);
          const tp = Mx.ap(Rh, TEMPLE);
          const off = Mx.dir(Mx.rot(SELF_A), { x: MUZZLE.x * GUN_S, y: MUZZLE.y * GUN_S });
          handT = { x: tp.x - off.x, y: tp.y - off.y };
          gunT = SELF_A;
        } else {
          const tp = Mx.ap(iMu, headScene(aimC));
          const d = { x: tp.x - SHOULDER.x, y: tp.y - SHOULDER.y }, dl = Math.hypot(d.x, d.y) || 1;
          handT = { x: SHOULDER.x + d.x / dl * (L1 + L2 - 12), y: SHOULDER.y + d.y / dl * (L1 + L2 - 12) };
          gunT = Math.atan2(d.y, d.x);
        }
      }
      const kh = isHolder && gun.holder !== c.id ? 7 : 6.5;
      c.hand.x = ease(c.hand.x, handT.x, kh, dt); c.hand.y = ease(c.hand.y, handT.y, kh, dt);
      c.gunA += angDiff(c.gunA, gunT) * (1 - Math.exp(-8 * dt));
      const hj = isHolder && !reduced ? c.hold * 1.4 : 0;
      const { E, H } = ik(SHOULDER, { x: c.hand.x + rand(-hj, hj), y: c.hand.y + rand(-hj, hj) }, L1, L2);
      c.handNow = H;
      // grabbing the gun
      if (isHolder && gun.holder !== c.id && !c.dead && dist(Mx.ap(Mu, H), { x: gun.x, y: gun.y }) < 16 && Math.hypot(gun.x - gun.tx, gun.y - gun.ty) < 10) {
        gun.holder = c.id; gun.blend = 0; gun.dropped = false;
        if (window.SFX && SFX.clack) SFX.clack();
      }
      // faces
      const lookAt = isHolder ? (aimC && aimC !== c ? headScene(aimC) : { x: c.cx + c.m * 120, y: c.cy + 80 }) : hc ? headScene(hc) : { x: gun.x, y: gun.y };
      const lh = Mx.ap(Mx.inv(headM(c)), lookAt);
      const lx = lh.x - 50, ly = lh.y + 256, ll = Math.hypot(lx, ly) || 1;
      c.look.x = ease(c.look.x, lx / ll, 8, dt); c.look.y = ease(c.look.y, ly / ll, 8, dt);
      const fear = targeted || (isHolder && phase === 'suspense') ? 1 : isHolder ? 0.5 : 0;
      c.wide = ease(c.wide, targeted ? 1 : 0, 6, dt);
      c.mouth = ease(c.mouth, c.dead ? 0.7 : fear * 0.8, 6, dt);
      c.shut = Math.max(0, c.shut - dt);
      const clench = (isHolder && phase === 'suspense' && (!aimC || aimC === c)) || c.shut > 0;

      // draw the figure
      const Mc = charM(c);
      c.back.setAttribute('transform', Mx.str(Mc));
      c.front.setAttribute('transform', Mx.str(Mc));
      c.back.setAttribute('opacity', c.op.toFixed(2));
      c.front.setAttribute('opacity', c.op.toFixed(2));
      const upT = `translate(0 ${c.deadOff.toFixed(2)}) rotate(${((c.upperA + c.snap * 0.4) * 57.2958).toFixed(2)} ${PIVOT.x} ${PIVOT.y})`;
      c.upper.setAttribute('transform', upT);
      c.arm.setAttribute('transform', upT);
      c.head.setAttribute('transform', `rotate(${((c.headA + c.snap) * 57.2958).toFixed(2)} ${NECK.x} ${NECK.y})`);
      for (const [a, b] of [[c.upOut, c.up], [c.foOut, c.fo]]) {
        const p0 = a === c.upOut ? SHOULDER : E, p1 = a === c.upOut ? E : H;
        for (const n of [a, b]) { n.setAttribute('x1', p0.x.toFixed(1)); n.setAttribute('y1', p0.y.toFixed(1)); n.setAttribute('x2', p1.x.toFixed(1)); n.setAttribute('y2', p1.y.toFixed(1)); }
      }
      const holding = gun.holder === c.id && !c.dead;
      show(c.handEl, !holding);
      c.handEl.setAttribute('transform', `translate(${H.x.toFixed(1)} ${H.y.toFixed(1)}) rotate(${(Math.atan2(H.y - E.y, H.x - E.x) * 57.3).toFixed(1)})`);
      const eyeR = clench ? 0.25 : 1 + c.wide * 0.35;
      c.socket.setAttribute('ry', (10 * eyeR).toFixed(2));
      c.socket.setAttribute('rx', (13 * (1 + c.wide * 0.15)).toFixed(2));
      const pv = !c.dead && !clench;
      show(c.pupil, pv); show(c.pupil2, pv);
      c.pupil.setAttribute('cx', (47 + c.look.x * 3.4).toFixed(2)); c.pupil.setAttribute('cy', (-256 + c.look.y * 2.2).toFixed(2));
      c.pupil.setAttribute('r', (2.2 - c.wide * 0.9).toFixed(2));
      c.pupil2.setAttribute('cx', (66 + c.look.x * 1.5).toFixed(2)); c.pupil2.setAttribute('cy', (-255 + c.look.y * 1.6).toFixed(2));
      c.mouthOpen.setAttribute('ry', (1.1 + c.mouth * 5).toFixed(2));
      if (c.sweat) c.sweat.setAttribute('transform', `translate(0 ${((performance.now() / 60) % 30 * (danger > 0.3 ? 1 : 0)).toFixed(1)})`);
      c.shadowEl.setAttribute('opacity', c.op.toFixed(2));

      // plate, paper, blood pool, hit area
      const top = Mx.ap(Mc, { x: 20, y: -350 });
      c.plate.setAttribute('transform', `translate(${(c.cx).toFixed(1)} ${(top.y - 18).toFixed(1)})`);
      const pp = paperM(c);
      c.paper.g.setAttribute('transform', Mx.str(pp));
      c.paper.ash.setAttribute('transform', Mx.str(pp));
      if (c.poolAt) {
        const r = c.poolR * c.poolR * (3 - 2 * c.poolR);
        c.pool.setAttribute('cx', c.poolAt.x.toFixed(1)); c.pool.setAttribute('cy', c.poolAt.y.toFixed(1));
        c.pool.setAttribute('rx', (r * 90 * c.s + 0.1).toFixed(1)); c.pool.setAttribute('ry', (r * 22 * c.s + 0.1).toFixed(1));
      }
      c.hit.setAttribute('x', (c.cx - 140 * c.s).toFixed(0)); c.hit.setAttribute('y', (c.cy - 360 * c.s).toFixed(0));
      c.hit.setAttribute('width', (280 * c.s).toFixed(0)); c.hit.setAttribute('height', (380 * c.s).toFixed(0));
    }
    for (const e of empties) {
      e.cx = ease(e.cx, e.tcx, 4, dt); e.cy = ease(e.cy, e.tcy, 4, dt); e.s = ease(e.s, e.ts, 4, dt);
      e.g.setAttribute('transform', Mx.str(Mx.mul(Mx.tr(e.cx, e.cy), Mx.sc(e.tm * e.s, e.s))));
      e.plate.setAttribute('transform', `translate(${e.cx.toFixed(1)} ${(e.cy - 330 * e.s).toFixed(1)})`);
    }

    // the gun
    gun.recoil = ease(gun.recoil, 0, 9, dt);
    gun.flash = Math.max(0, gun.flash - dt * 12);
    const hcHold = gun.holder ? chars.get(gun.holder) : null;
    let M;
    if (hcHold && hcHold.handNow) {
      const Mu = upperM(hcHold);
      const kick = gun.recoil * 0.5;
      const Mh = Mx.mul(Mu, Mx.mul(Mx.tr(hcHold.handNow.x - Math.cos(hcHold.gunA) * 10 * gun.recoil, hcHold.handNow.y), Mx.mul(Mx.rot(hcHold.gunA - kick), Mx.sc(GUN_S, GUN_S))));
      gun.blend = Math.min(1, gun.blend + dt * 6);
      const Mt = tableGunM();
      M = gun.blend < 1 ? Mh.map((v, i) => Mt[i] + (v - Mt[i]) * gun.blend) : Mh;
      gun.hammerVal = hcHold.hold;
    } else {
      gun.x = ease(gun.x, gun.tx, 5, dt); gun.y = ease(gun.y, gun.ty, 5, dt);
      gun.a += angDiff(gun.a, gun.ta) * (1 - Math.exp(-5 * dt));
      gun.mx = ease(gun.mx, gun.tmx, 4, dt);
      gun.gs = ease(gun.gs, 1, 4, dt);
      M = tableGunM();
      gun.hammerVal = ease(gun.hammerVal || 0, 0, 10, dt);
    }
    gun.M = M;
    gun.g.setAttribute('transform', Mx.str(M));
    show(gun.hand, !!hcHold);
    show(gun.shadow, !hcHold);
    if (hcHold) { gun.handPath.setAttribute('fill', hcHold.skinMid); gun.thumb.setAttribute('stroke', hcHold.skinMid); }
    gun.hammerEl.setAttribute('transform', `rotate(${(-55 * (gun.hammerVal || 0)).toFixed(1)} -8 -12)`);
    gun.flashEl.setAttribute('opacity', gun.flash.toFixed(2));

    // the laser sight, when the gun points at somebody else
    const aiming = hcHold && aimC && aimC !== hcHold && (phase === 'turn' || phase === 'suspense') && gun.holder === hcHold.id;
    show(gun.laser, aiming); show(gun.laserDot, aiming);
    if (aiming) {
      const { at } = muzzleScene(), hp = headScene(aimC);
      gun.laser.setAttribute('x1', at.x.toFixed(1)); gun.laser.setAttribute('y1', at.y.toFixed(1));
      gun.laser.setAttribute('x2', hp.x.toFixed(1)); gun.laser.setAttribute('y2', hp.y.toFixed(1));
      gun.laserDot.setAttribute('cx', (hp.x + rand(-1, 1) * hcHold.hold * 2).toFixed(1)); gun.laserDot.setAttribute('cy', (hp.y + rand(-1, 1) * hcHold.hold * 2).toFixed(1));
      if (laserFresh && window.SFX && SFX.aim) { laserFresh = false; }
    }

    stepParts(dt);
    for (let i = burners.length - 1; i >= 0; i--) {
      burners[i].step(dt);
      if (burners[i].done) burners.splice(i, 1);
    }
  }

  function tableGunM() {
    return Mx.mul(Mx.tr(gun.x, gun.y), Mx.mul(Mx.rot(gun.a), Mx.sc(gun.gs * GUN_S * 0.92 * gun.mx, gun.gs * GUN_S * 0.92)));
  }

  function renderPlates() {
    if (!S) return;
    for (const c of chars.values()) {
      const p = c.p;
      if (!p) continue;
      const lab = (X.labels && X.labels[p.id]) || {};
      const tag = [p.id === S.hostId ? 'host' : '', p.id === ME ? 'you' : ''].filter(Boolean).join(' · ');
      c.nameEl.textContent = p.name.toUpperCase() + (tag ? `  ${tag}` : '');
      c.stateEl.textContent = lab.state || '';
      c.plate.classList.toggle('turn', !!lab.turn);
      c.plate.classList.toggle('dead', p.fate === 'shot');
      c.plate.classList.toggle('me', p.id === ME);
      const showTimer = !!lab.turn && S.phase === 'turn';
      show(c.timerBg, showTimer); show(c.timerEl, showTimer);
      const f = p.file, armed = p.armed && f;
      show(c.paper.empty, !f);
      show(c.paper.sheet, !!f && !c.paper.burned);
      if (f) { c.paper.name.textContent = clip(f.name, 13); c.paper.meta.textContent = fileMeta(f); }
      const st = lab.stamp;
      show(c.paper.stamp, !!st);
      if (st) { c.paper.stampText.textContent = st[0].toUpperCase(); c.paper.stamp.classList.toggle('calm', st[1] === 'calm'); }
      c.paper.g.classList.toggle('armed', !!armed);
      const aimable = X.canAim && p.alive && (p.id !== ME || S.aimId !== ME);
      if (aimable) c.hit.setAttribute('data-aimable', '1'); else c.hit.removeAttribute('data-aimable');
    }
  }

  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - (loop.last || now)) / 1000);
    loop.last = now;
    if (!host || !host.offsetParent) return;
    frame(dt);
    if (timerF !== null) {
      for (const c of chars.values()) if (c.p && c.p.id === (S && S.turnId)) c.timerEl.setAttribute('width', (160 * timerF).toFixed(1));
    }
    const { s, ox, oy, dpr } = view;
    fctx.setTransform(1, 0, 0, 1, 0, 0);
    fctx.clearRect(0, 0, frontCv.width, frontCv.height);
    fctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    for (const b of burners) b.draw(fctx);
    drawParts(fctx);
    // fire light on the table
    const heat = burners.reduce((n, b) => n + b.heat, 0);
    if (heat > 0.02 && !reduced) {
      for (const b of burners) {
        const M = b.mfn(), p = Mx.ap(M, { x: 0, y: 0 });
        const g = fctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 260);
        const a = Math.min(0.35, b.heat * 0.12) * (0.8 + Math.random() * 0.4);
        g.addColorStop(0, `rgba(255,140,50,${a})`); g.addColorStop(1, 'rgba(255,100,30,0)');
        fctx.save(); fctx.globalCompositeOperation = 'lighter'; fctx.fillStyle = g;
        fctx.fillRect(p.x - 260, p.y - 260, 520, 520); fctx.restore();
      }
    }
  }

  function sizeCanvases() {
    const w = host.clientWidth, h = host.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const cv of [backCv, frontCv]) { cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr); }
    const s = Math.min(w / VW, h / VH);
    view = { s, ox: (w - VW * s) / 2, oy: (h - VH * s) / 2, w, h, dpr };
    drawWall();
  }

  function mount(container) {
    host = container;
    backCv = document.createElement('canvas'); backCv.className = 'sc-back';
    svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, preserveAspectRatio: 'xMidYMid meet', class: 'sc-svg' });
    frontCv = document.createElement('canvas'); frontCv.className = 'sc-front';
    host.append(backCv, svg, frontCv);
    bctx = backCv.getContext('2d'); fctx = frontCv.getContext('2d');
    buildDefs();
    for (const n of ['behind', 'table', 'stains', 'papers', 'front', 'gun', 'fx', 'plates', 'hits']) L[n] = el('g', { class: 'sc-' + n }, svg);
    buildTable();
    buildGun();
    new ResizeObserver(sizeCanvases).observe(host);
    sizeCanvases();
    requestAnimationFrame(loop);
  }

  // where on screen a player's name plate is (for whispers floating up)
  function anchor(id) {
    const c = chars.get(id);
    if (!c || !host) return null;
    const r = host.getBoundingClientRect();
    const p = Mx.ap(charM(c), { x: 20, y: -360 });
    return { x: r.left + view.ox + p.x * view.s, y: r.top + view.oy + p.y * view.s };
  }
  function paperRect(id) {
    const c = chars.get(id);
    if (!c || !host) return null;
    const r = host.getBoundingClientRect(), p = Mx.ap(paperM(c), { x: 0, y: 0 });
    return { x: r.left + view.ox + p.x * view.s, y: r.top + view.oy + p.y * view.s };
  }

  return {
    mount, sync, renderPlates, holdAnim, holdProgress, pull, click, bang, burn, reset, haunt, anchor, paperRect, burnAlone,
    mood: d => { danger = d; },
    timer: f => { timerF = f; }
  };
})();
