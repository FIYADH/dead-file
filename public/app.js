'use strict';
/* DEAD FILE: the table in the browser.
   The server decides everything. This page draws it, plays it, and, if the gun fires on you,
   deletes the one file you picked, using the permission you gave when you loaded it. */
(() => {
  /* ---------------- helpers ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const mod7 = n => ((n % 7) + 7) % 7;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const STEP = 360 / 7;
  const HOLD_MS = 1300;
  const mobile = !!(navigator.userAgentData && navigator.userAgentData.mobile) || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  // inside the desktop game, the app itself picks and deletes the file (only the one you chose)
  const NATIVE = window.deadfileNative || null;
  const CAN_STAKE = NATIVE ? true : (typeof window.showOpenFilePicker === 'function' && window.isSecureContext && !mobile);
  const WEB = /^https?:$/.test(location.protocol);
  const LOCAL = WEB && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IN_GAME = ['loading', 'turn', 'suspense', 'aftermath'];
  const FILE_ICON = '<svg class="ficon" viewBox="0 0 18 22" aria-hidden="true"><path d="M1.5 1.5h9.5l5.5 5.5v13.5h-15z"/><path d="M11 1.5V7h5.5"/></svg>';
  const ICON_ON = '<svg viewBox="0 0 16 16"><path d="M2 6h2.5L8 3v10L4.5 10H2z"/><path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.5 6.5 0 0 1 0 9"/></svg>';
  const ICON_OFF = '<svg viewBox="0 0 16 16"><path d="M2 6h2.5L8 3v10L4.5 10H2z"/><path d="M11 6l4 4M15 6l-4 4"/></svg>';

  // keys 1 to 9, then 0
  const WHISPERS = ['pull it.', 'do it. do it. do it.', 'i can hear your heart.', 'say goodbye to your file.', 'coward.',
    "it's the next one.", 'pray.', 'lucky. for now.', 'hahahaha.', 'rest in peace.'];

  const EPITAPHS = [
    [/\.(docx?|pdf|txt|md|rtf|odt|pages)$/i, ['it had so much left to say.', 'it was almost finished.', 'it never got submitted.', 'nobody will read it now.']],
    [/\.(jpe?g|png|gif|webp|heic|bmp|tiff?|raw|cr2|nef|dng)$/i, ['a memory nobody will see again.', 'worth a thousand words. now none.', 'the picture fades to black.']],
    [/\.(mp4|mov|mkv|avi|webm|wmv)$/i, ['the credits rolled early.', 'it will never be watched again.']],
    [/\.(mp3|wav|flac|m4a|ogg|aac)$/i, ['the music stopped.', 'its last note was silence.']],
    [/\.(zip|rar|7z|tar|gz|iso)$/i, ['it took everything inside with it.', 'it was carrying so much.']],
    [/\.(exe|msi|bat|cmd|apk|dmg|jar)$/i, ['it will never run again.', 'it ran its last.']],
    [/\.(psd|ai|fig|sketch|blend|kra|xd|aep|prproj|afphoto|clip)$/i, ['hours of work. gone in a click.', 'it was a masterpiece. probably.']],
    [/\.(xlsx?|csv|numbers|ods)$/i, ['the numbers never added up.', 'every cell, empty forever.']],
    [/\.(pptx?|key|odp)$/i, ['the presentation is cancelled.', 'next slide: nothing.']],
    [/\.(py|js|ts|jsx|tsx|java|cpp|c|h|cs|go|rs|rb|php|html|css|ipynb|sql|kt|swift|lua)$/i, ['no backup. no git. no mercy.', 'it compiled once. that was enough.', 'it had a bug. now it has nothing.']],
    [/(\.(sav|save|world|mca|sl2|ess)$|world|save)/i, ['a whole world, gone.', 'all that progress. reset forever.']]
  ];
  const ANY_EPITAPH = ['it did nothing wrong.', 'it never saw it coming.', 'gone, and nobody can bring it back.'];
  function epitaph(name) {
    const n = String(name || '');
    const hit = EPITAPHS.find(([re]) => re.test(n));
    const list = hit ? hit[1] : ANY_EPITAPH;
    let h = 0;
    for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return list[h % list.length]; // the same line on every screen
  }
  function ago(t) {
    if (!t) return '';
    const d = (Date.now() - t) / 1000;
    for (const [s, w] of [[31536000, 'year'], [2592000, 'month'], [604800, 'week'], [86400, 'day'], [3600, 'hour'], [60, 'minute']]) {
      if (d >= s) { const n = Math.floor(d / s); return `${n} ${w}${n > 1 ? 's' : ''} ago`; }
    }
    return 'moments ago';
  }
  const spoken = name => String(name || 'the file').replace(/\.[a-z0-9]{1,5}$/i, '').replace(/[_\-.]+/g, ' ').slice(0, 40);
  function obituary(f) {
    if (!f) return '';
    const parts = [`here lies ${esc(f.name)}.`, `${fmtSize(f.size)}.`];
    if (f.modified) parts.push(`last touched ${ago(f.modified)}.`);
    parts.push(epitaph(f.name));
    return parts.join(' ');
  }

  const cleanErr = err => String((err && err.message) || err || '').replace(/^Error invoking remote method '[^']+': (Error: )?/, '');

  function fmtSize(n) {
    if (n == null || !(n >= 0)) return '';
    const u = ['bytes', 'KB', 'MB', 'GB', 'TB'];
    let i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i ? n.toFixed(n < 10 ? 1 : 0) : n) + ' ' + u[i];
  }
  const fmtDate = t => { try { return new Date(t).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }); } catch { return ''; } };
  const clockNow = () => new Date().toTimeString().slice(0, 8);
  function setHTML(el, html) { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } }
  function retrigger(el, cls, ms) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el['_t' + cls]);
    el['_t' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }
  let toastTimer = null;
  function toast(text) {
    const t = $('#toast');
    t.textContent = text;
    t.hidden = false;
    t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 3800);
  }

  /* ---------------- the file handle survives a reload in IndexedDB ---------------- */
  const idb = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('deadfile', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('h');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    }));
    const run = async (mode, fn) => {
      const db = await open();
      return new Promise((res, rej) => {
        const tx = db.transaction('h', mode);
        const req = fn(tx.objectStore('h'));
        tx.oncomplete = () => res(req ? req.result : undefined);
        tx.onerror = () => rej(tx.error);
      });
    };
    return {
      get: k => run('readonly', s => s.get(k)).catch(() => null),
      set: (k, v) => run('readwrite', s => s.put(v, k)).catch(() => {}),
      del: k => run('readwrite', s => s.delete(k)).catch(() => {})
    };
  })();

  /* ---------------- the drum ---------------- */
  function star(n, r1, r2) {
    let d = '';
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n - Math.PI / 2, rr = i % 2 ? r2 : r1;
      d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1);
    }
    return d + 'Z';
  }

  function makeCylinder(host, uid) {
    const R = 100, r = 31, id = k => uid + k;
    let chambers = '', flutes = '', nums = '';
    for (let i = 0; i < 7; i++) {
      const a = i * STEP;
      chambers += `<g class="ch empty" transform="rotate(${a.toFixed(3)}) translate(0 ${-R})">
        <circle class="ch-rim" r="${r + 8}"/><circle class="ch-hole" r="${r}" fill="url(#${id('hole')})"/>
        <circle class="ch-glow" r="${r - 3}" fill="url(#${id('glow')})"/>
        <g class="ch-round"><circle class="ch-case" r="${r - 2}" fill="url(#${id('brass')})"/><circle class="ch-primer" r="${(r * 0.36).toFixed(1)}"/></g>
        <path class="ch-x" d="M-8 -8L8 8M8 -8L-8 8"/></g>`;
      flutes += `<rect class="flute" transform="rotate(${(a + STEP / 2).toFixed(3)})" x="-12" y="-200" width="24" height="54" rx="12"/>`;
      nums += `<text class="num" transform="rotate(${a.toFixed(3)}) translate(0 -168)">${i + 1}</text>`;
    }
    host.innerHTML = `<svg class="cyl idle" viewBox="-250 -262 500 500">
      <defs>
        <radialGradient id="${id('steel')}" cx="42%" cy="34%" r="78%"><stop offset="0" stop-color="#2c2a28"/><stop offset=".5" stop-color="#161514"/><stop offset="1" stop-color="#0a0909"/></radialGradient>
        <radialGradient id="${id('hole')}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000"/><stop offset=".78" stop-color="#030303"/><stop offset="1" stop-color="#1e1c1a"/></radialGradient>
        <radialGradient id="${id('glow')}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff2b2b" stop-opacity=".6"/><stop offset=".6" stop-color="#b3121d" stop-opacity=".2"/><stop offset="1" stop-color="#b3121d" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id('brass')}" cx="38%" cy="34%" r="72%"><stop offset="0" stop-color="#ecd29c"/><stop offset=".55" stop-color="#a8843f"/><stop offset="1" stop-color="#4f3a17"/></radialGradient>
        <linearGradient id="${id('pin')}" x1="0" x2="1"><stop offset="0" stop-color="#3a3835"/><stop offset=".5" stop-color="#8d8880"/><stop offset="1" stop-color="#2a2826"/></linearGradient>
        <linearGradient id="${id('light')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c8" stop-opacity=".10"/><stop offset=".45" stop-color="#ffe9c8" stop-opacity="0"/></linearGradient>
        <clipPath id="${id('clip')}"><circle r="190"/></clipPath>
      </defs>
      <g class="drum">
        <circle r="202" fill="none"/>
        <circle class="body" r="190" fill="url(#${id('steel')})"/>
        <g clip-path="url(#${id('clip')})">${flutes}</g>
        <circle class="ring" r="146"/>
        ${nums}${chambers}
        <path class="star" d="${star(7, 30, 15)}"/>
        <circle class="axle" r="8"/>
      </g>
      <circle r="190" fill="url(#${id('light')})" pointer-events="none"/>
      <g class="frame">
        <rect class="pin" x="-6" y="-232" width="12" height="40" rx="3" fill="url(#${id('pin')})"/>
        <path class="strap" d="M-38 -254H38a6 6 0 0 1 6 6V-226a6 6 0 0 1-6 6H-38a6 6 0 0 1-6-6V-248a6 6 0 0 1 6-6Z"/>
        <path class="notch" d="M-8 -152H8L0 -142Z"/>
      </g>
    </svg>`;
    const svg = host.querySelector('svg'), drum = svg.querySelector('.drum'), pin = svg.querySelector('.pin');
    const chs = $$('.ch', svg);
    return {
      svg,
      rotate(pos, dur = 0, ease = 'cubic-bezier(.3,1.45,.55,1)') {
        drum.style.transition = dur ? `transform ${dur}ms ${ease}` : 'none';
        drum.style.transform = `rotate(${(-pos * STEP).toFixed(3)}deg)`;
      },
      states(arr, top) {
        chs.forEach((c, i) => c.setAttribute('class', 'ch ' + arr[i] + (i === top ? ' top' : '')));
      },
      hammer(p, dur = 0) {
        pin.style.transition = dur ? `transform ${dur}ms ${p ? 'linear' : 'cubic-bezier(.6,0,.9,.4)'}` : 'none';
        pin.style.transform = `translateY(${(-p * 26).toFixed(2)}px)`;
      },
      idle(v) { svg.classList.toggle('idle', v); },
      pulse() { svg.classList.remove('pulse'); void svg.getBoundingClientRect(); svg.classList.add('pulse'); }
    };
  }

  // what this page shows in the drum. Purely cosmetic: the page never knows where the rounds are.
  const cyl = { pos: 0, seal: null, pulls: 0, st: Array(7).fill('empty'), api: null };
  const cylDraw = (noTop) => cyl.api.states(cyl.st, noTop ? -1 : mod7(cyl.pos));

  /* ---------------- state ---------------- */
  let ws = null, retry = 0, connected = false;
  let token = sessionStorage.getItem('df_token') || '';
  let S = null, ME = null, skew = 0, publicUrl = null, downloadUrl = null, stats = null, pendingJoin = null, pingTimer = null;
  let fileHandle = null, pendingArm = null, gripHandle = null, needGrip = null, restoreTried = false, gripWaiter = null;
  let pickedHandle = null, pickedFile = null, consent = false;
  let destroying = null, lastReport = null, bangId = null, deathOpen = false, spinLock = 0, hold = null;
  let holdingId = null, laserFresh = false, bangAt = 0;
  const killedBy = {};

  const player = id => (S ? S.players.find(p => p.id === id) : null);
  const nameOf = id => { const p = player(id); return p ? p.name : (S && (S.witnesses.find(w => w.id === id) || {}).name) || 'someone'; };
  const mine = () => player(ME);
  // the other games of the house (games.js): dice, cards, cups, coin, rope, wheel
  const House_ = House.create({ player, nameOf, me: () => ME });
  const GAME = () => (S && S.settings && S.settings.game) || 'revolver';
  const isGame = () => !!S && GAME() !== 'revolver' && S.phase !== 'lobby' && !!S.table;
  let sel = {}; // what you have picked on your turn: a cup, a side of the coin, someone to serve

  // odds, with 1 to 3 live rounds
  const liveRounds = () => (S && S.gun && S.gun.rounds) || (S && S.settings.rounds) || 1;
  const chambersLeft = () => Math.max(1, 7 - cyl.pulls);
  const oddsText = () => `${Math.min(liveRounds(), chambersLeft())} in ${chambersLeft()}`;
  const certain = () => liveRounds() >= chambersLeft();
  const risk = () => Math.min(1, liveRounds() / chambersLeft());
  const dangerOf = () => Math.max(0, Math.min(1, (risk() - 1 / 7) / (6 / 7)));

  function nextAliveAfter(id) {
    const ps = S.players.slice().sort((a, b) => a.seat - b.seat);
    const i = ps.findIndex(p => p.id === id);
    for (let k = 1; k <= ps.length; k++) {
      const c = ps[(i + k + ps.length) % ps.length];
      if (c && c.alive && c.id !== id) return c;
    }
    return null;
  }

  /* ---------------- socket ---------------- */
  function connect() {
    const url = NATIVE ? NATIVE.server.replace(/^http/, 'ws').replace(/\/+$/, '') + '/ws'
      : (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws';
    ws = new WebSocket(url);
    ws.onopen = () => {
      retry = 0; setConn(true);
      send({ t: 'hello', token, capable: CAN_STAKE });
      clearInterval(pingTimer);
      pingTimer = setInterval(() => send({ t: 'ping' }), 25000);
    };
    ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch { return; } onMsg(m); };
    ws.onclose = () => { clearInterval(pingTimer); setConn(false); setTimeout(connect, Math.min(4000, 400 * 2 ** retry++)); };
  }
  function send(o) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); }

  function setConn(ok) {
    connected = ok;
    $('#netNote').textContent = ok ? '' : 'reconnecting…';
    titleNote();
  }
  function titleNote() {
    const el = $('#conn');
    const links = [];
    if (!NATIVE && downloadUrl) links.push('<a class="link" href="/download">download the desktop game</a>');
    if (!NATIVE && WEB && !LOCAL && urlCode) links.push(`<a class="link" href="deadfile://join/${esc(urlCode)}">open table ${esc(urlCode)} in the desktop game</a>`);
    $('#getApp').hidden = !links.length;
    $('#getApp').innerHTML = links.join('<span class="sep">/</span>');
    if (!connected) { el.textContent = NATIVE ? 'reaching the table server…' : 'connecting to the table server…'; return; }
    if (LOCAL) el.textContent = 'local test server. friends can not reach this one.';
    else el.textContent = CAN_STAKE ? '' : 'this browser can only watch. to play, get the desktop game, or use chrome or edge on a computer.';
  }
  function appetite() {
    const el = $('#appetite');
    if (!stats) { el.textContent = ''; return; }
    el.innerHTML = stats.files
      ? `the gun has eaten <b>${stats.files}</b> file${stats.files > 1 ? 's' : ''} so far. ${esc(fmtSize(stats.bytes))} gone for good.`
      : 'the gun is hungry. it has not eaten yet.';
  }

  function onMsg(m) {
    switch (m.t) {
      case 'welcome':
        if (m.publicUrl) publicUrl = m.publicUrl;
        if (m.downloadUrl) downloadUrl = m.downloadUrl;
        if (m.stats) stats = m.stats;
        if (S) toast('That table is gone. The server restarted or everyone left.');
        if (token) { token = ''; sessionStorage.removeItem('df_token'); }
        if (S) { S = null; resetRound(); }
        showTitle();
        tryJoin();
        break;
      case 'joined':
        token = m.token;
        sessionStorage.setItem('df_token', token);
        break;
      case 'left':
        if (m.stats) stats = m.stats;
        token = ''; sessionStorage.removeItem('df_token');
        S = null; fileHandle = null; pendingArm = null; pickedHandle = null; pickedFile = null; needGrip = null;
        resetRound();
        if (WEB) history.replaceState(null, '', '/');
        showTitle();
        break;
      case 'state': enqueue(() => applyState(m.s, m.me)); break;
      case 'ev':
        // these play the moment they arrive; everything else waits its turn behind the animations
        if (m.e.k === 'hold') onHold(m.e);
        else if (m.e.k === 'whisper') onWhisper(m.e);
        else if (m.e.k === 'haunt') onHaunt(m.e);
        else if (m.e.k === 'act') { if (S && m.e.id !== ME && Scene.act) Scene.act(m.e.id, m.e.what); }
        else enqueue(() => playEvent(m.e));
        break;
      case 'err': toast(m.msg); break;
    }
  }

  // events and states are played in order, so an animation is never overtaken by the next state
  const queue = [];
  let draining = false;
  function enqueue(fn) { queue.push(fn); if (!draining) drain(); }
  async function drain() {
    draining = true;
    while (queue.length) { try { await queue.shift()(); } catch (e) { console.error(e); } }
    draining = false;
  }

  function applyState(s, me) {
    for (const p of s.players) if (p.file && p.file.blind && p.file.name == null) p.file = { ...p.file, name: 'a sealed file', sealed: true };
    const fresh = !S || S.code !== s.code;
    S = s; ME = me;
    skew = s.now - Date.now();
    if (s.publicUrl) publicUrl = s.publicUrl;
    if (s.stats) stats = s.stats;
    if (s.downloadUrl) downloadUrl = s.downloadUrl;
    if (fresh) enterTable();
    document.body.classList.toggle('suspense', s.phase === 'suspense');
    if (s.phase !== 'turn') holdingId = null;
    syncCylinder(fresh);
    render();
    afterState();
  }

  function syncCylinder(fresh) {
    const g = S.gun;
    $('#cylWrap').hidden = GAME() !== 'revolver';
    if (!g || S.phase === 'lobby') {
      if (cyl.seal !== null || fresh) { cyl.seal = null; cyl.pulls = 0; cyl.st.fill('empty'); cylDraw(); }
      cyl.api.idle(true);
      return;
    }
    cyl.api.idle(false);
    if (g.seal !== cyl.seal) { // a load or spin this page did not watch (joined late or reconnected)
      cyl.seal = g.seal;
      cyl.pulls = g.pulls;
      cyl.st.fill('unk');
      for (let j = 1; j <= g.pulls; j++) cyl.st[mod7(cyl.pos - j)] = 'spent';
      cyl.api.rotate(cyl.pos, 0);
      cylDraw();
    } else if (g.pulls > cyl.pulls && S.phase !== 'aftermath') {
      cyl.pulls = g.pulls;
    }
  }

  function afterState() {
    const me = mine();
    if (!me) return;
    if (me.armed && pendingArm) { fileHandle = pendingArm; pendingArm = null; }
    if (!me.armed && !pendingArm && fileHandle && me.fate !== 'shot') fileHandle = null;
    if (me.armed && !fileHandle && !pendingArm && !restoreTried && CAN_STAKE) { restoreTried = true; restoreHandle(); }
    if (me.fate === 'shot' && me.deleteState === 'pending') {
      if (!destroying) destroyFile();
      else if (lastReport) send(lastReport); // the report may have been lost in a reconnect
    }
  }

  /* ---------------- drawing the table ---------------- */
  const myTurnNow = () => !!S && S.phase === 'turn' && S.turnId === ME;
  const canAimNow = () => {
    const me = mine();
    return myTurnNow() && !hold && me && me.betrayals > 0 && !S.mustSelf && S.settings.betrayals > 0;
  };

  function render() {
    if (!S) return;
    $('#tCode').textContent = S.code;
    const note = $('#inviteNote');
    note.textContent = S.solo ? 'solo. nobody is coming.' : LOCAL ? 'local test server' : '';
    note.classList.toggle('warn', LOCAL && !S.solo);
    $('#btnCopy').hidden = !!S.solo;
    document.body.dataset.phase = S.phase;
    const aiming = ['turn', 'suspense'].includes(S.phase);
    document.body.classList.toggle('targeted', aiming && S.aimId === ME && S.turnId !== ME);
    document.body.classList.toggle('can-aim', canAimNow());
    document.body.dataset.game = GAME();
    document.body.classList.toggle('house', GAME() !== 'revolver');
    setHTML($('#gameHud'), isGame() ? House_.hud(S) : '');
    renderScene();
    renderCenter();
    renderDock();
    habitBar();
    mood();
    breathe();
  }

  function stateWord(p) {
    if (S.phase === 'lobby') return !p.connected ? 'lost signal' : p.armed ? 'loaded' : 'choosing a file';
    if (p.fate === 'shot') return S.settings.mode === 'last' && S.phase !== 'over' ? 'ghost' : 'dead';
    if (p.fate === 'fled') return 'fled';
    if (S.phase === 'over') return S.winners && S.winners.includes(p.id) ? 'survived' : '';
    if (!p.connected) return 'lost signal';
    if (isGame() && p.id === S.turnId) {
      const t = S.table;
      if (S.exec && S.exec.id === p.id) return S.exec.how === 'poison' ? 'choking' : S.exec.how === 'rope' ? 'on the rope' : 'gun to the head';
      if (S.phase === 'suspense') return ({ dice: 'rolling', cards: 'drawing', cups: 'drinking', coin: 'the coin is up', rope: 'guessing', wheel: 'the wheel turns' })[t.game] || 'playing';
      if (S.phase === 'turn') return t.pending && t.pending.id === p.id ? 'choosing a victim' : p.holding ? 'hand shaking' : ({ dice: 'has the dice', cards: 'at the deck', cups: 'at the cups', coin: 'has the coin', rope: 'at the rope', wheel: 'at the wheel' })[t.game] || 'their turn';
    }
    if (p.id === S.turnId && S.phase === 'suspense') return 'pulled the trigger';
    if (p.id === S.turnId && S.phase === 'turn') {
      if (S.aimId && S.aimId !== p.id) return 'aiming at ' + nameOf(S.aimId);
      return p.holding ? 'finger on the trigger' : 'has the gun';
    }
    return 'alive';
  }
  function stampFor(p) {
    if (p.fate === 'fled') return ['fled', 'calm'];
    if (p.fate !== 'shot') return null;
    return ({ pending: ['deleting', ''], deleted: ['deleted', ''], wiped: ['wiped', ''], failed: ['escaped', 'calm'], refused: ['refused', 'calm'] })[p.deleteState] || ['dead', ''];
  }

  function seatHTML(p, isMe) {
    const cls = ['seat'];
    const live = S.phase === 'turn' || S.phase === 'suspense';
    const turn = p.id === S.turnId && live;
    if (turn) cls.push('is-turn');
    if (live && S.aimId === p.id && S.aimId !== S.turnId) cls.push('is-target');
    if (p.armed && p.file && p.fate !== 'shot') cls.push('armed');
    if (p.fate === 'shot') cls.push('is-dead');
    if (p.fate === 'fled') cls.push('is-fled');
    if (!p.connected) cls.push('is-off');
    if (turn && p.holding && !isMe) cls.push('is-holding');
    if (S.phase === 'over' && S.winners && S.winners.includes(p.id)) cls.push('is-winner');
    const aimable = canAimNow() && p.alive && (p.id !== ME || S.aimId !== ME);
    const tags = [];
    if (p.id === S.hostId) tags.push('host');
    if (isMe) tags.push('you');
    if (p.bot) tags.push('stranger');
    const file = p.file && p.file.sealed
      ? `<div class="fname sealed">${esc(p.file.name)}</div><div class="fmeta">chosen by the gun${p.file.folder ? ' in ' + esc(p.file.folder) : ''}</div>`
      : p.file
      ? `<div class="fname" title="${esc(p.file.name)}">${esc(p.file.name)}</div><div class="fmeta">${fmtSize(p.file.size)}${p.file.modified ? ' &middot; ' + esc(ago(p.file.modified)) : ''}</div>`
      : '<div class="fname none">no file yet</div><div class="fmeta">empty hands</div>';
    const st = stampFor(p);
    const n = S.settings.spins;
    const spins = S.phase !== 'lobby' && p.alive && n > 0
      ? `<span class="spins" title="spins left">${Array.from({ length: n }, (_, i) => `<i class="${i < p.spins ? 'on' : ''}"></i>`).join('')}</span>` : '';
    return `<div class="${cls.join(' ')}" data-id="${p.id}"${aimable ? ' data-aimable="1"' : ''}>
      <div class="seat-head"><span class="seat-name">${esc(p.name)}</span><span class="seat-tags">${tags.map(t => `<i>${t}</i>`).join('')}</span></div>
      <div class="slip">${FILE_ICON}<div>${file}</div>${st ? `<div class="stamp ${st[1]}">${st[0]}</div>` : ''}</div>
      <div class="seat-foot"><span class="state">${esc(stateWord(p))}</span>${spins}</div>
      <div class="timer"><i></i></div>
    </div>`;
  }
  const emptySeat = () => `<div class="seat empty"><div class="seat-head"><span class="seat-name">empty chair</span></div>
    <div class="slip"><span></span><div><div class="fname none">nobody yet</div><div class="fmeta">send the invite link</div></div></div>
    <div class="seat-foot"><span>&nbsp;</span></div></div>`;

  function renderScene() {
    const labels = {};
    for (const p of S.players) {
      labels[p.id] = { state: stateWord(p), stamp: stampFor(p), turn: p.id === S.turnId && (S.phase === 'turn' || S.phase === 'suspense') };
    }
    Scene.sync(S, ME, { labels, canAim: canAimNow(), bangId });
    Scene.renderPlates();
  }

  function renderCenter() {
    const ph = S.phase;
    let o = '', c = '';
    if (ph === 'lobby') {
      const n = S.players.length, ready = S.players.filter(p => p.armed).length;
      const host = S.players.find(p => p.id === S.hostId) || S.witnesses.find(w => w.id === S.hostId);
      const k = S.settings.rounds;
      o = GAME() !== 'revolver' ? `<span class="o-lbl">${esc(House.info(GAME())[1])}</span>${ready} of ${n} loaded`
        : `<span class="o-lbl">${k === 1 ? 'one round' : k + ' rounds'} &middot; seven chambers</span>${ready} of ${n} loaded`;
      c = n < 2 ? 'nobody to play with yet. send the invite link.'
        : ready < n ? 'every player has to load a file before the gun does.'
        : `everyone is loaded. ${host && host.id === ME ? 'you start it.' : esc(host ? host.name : 'the host') + ' starts it.'}`;
    } else if (isGame() && ph !== 'over') {
      const od = House_.odds(S);
      o = od ? `<span class="o-lbl">${esc(od.lbl)}</span>${esc(od.big)}` : '';
      c = House_.caption(S);
    } else if (ph === 'loading') {
      const k = liveRounds();
      o = `<span class="o-lbl">loading</span>${k === 1 ? 'one round' : k + ' rounds'}`;
      c = 'the cylinder spins. nobody knows where it stops. not even the host.';
    } else if (ph !== 'over') {
      o = `<span class="o-lbl">${ph === 'suspense' ? 'the hammer is falling' : 'odds on this pull'}</span>${oddsText()}`;
      const t = player(S.turnId), a = player(S.aimId);
      if (a && t && a.id !== t.id) {
        c = a.id === ME ? `<b class="blood">${esc(t.name)} is aiming at you.</b>` : `<b>${esc(t.name)}</b> is aiming at <b>${esc(a.name)}</b>.`;
      } else if (certain()) c = 'the next chamber is live. it will fire.';
      else if (S.mustSelf && t) c = `it came back to <b>${esc(t.name)}</b>.`;
      else if (t && t.file) c = `one of these chambers holds <b>${esc(t.file.name)}</b>.`;
    }
    const odds = $('#odds');
    odds.classList.toggle('certain', ['turn', 'suspense'].includes(ph) && (isGame() ? !!(House_.odds(S) || {}).certain : certain()));
    setHTML(odds, o);
    setHTML($('#caption'), c);

    let b = '';
    if (ph === 'over') b = overHTML();
    else if (bangId && ph === 'aftermath' && performance.now() - bangAt > 3200) {
      const p = player(bangId);
      if (p) {
        const st = ({ pending: ['deleting…', ''], deleted: ['deleted', ''], wiped: ['wiped', ''], failed: ['escaped', 'calm'], refused: ['never deleted', 'calm'] })[p.deleteState] || ['', 'calm'];
        const by = killedBy[p.id];
        const kick = by && by !== p.id ? (p.how === 'poison' ? `served by ${esc(nameOf(by))}` : `betrayed by ${esc(nameOf(by))}`)
          : isGame() ? House_.deathKicker(p.how, S.table.game) : `chamber ${mod7(cyl.pos) + 1} was live`;
        b = `<div class="b-kicker">${kick}</div>
          <div class="b-title">${p.id === ME ? 'you are' : esc(p.name) + ' is'} dead</div>
          <div class="b-file"><s>${esc(p.file ? p.file.name : '')}</s>${st[0] ? `<span class="b-state ${st[1]}">${st[0]}</span>` : ''}</div>
          <div class="b-epitaph">${obituary(p.file)}</div>
          ${p.lastWords ? `<div class="b-words">${esc(p.lastWords)}</div>` : ''}`;
      }
    }
    const banner = $('#banner');
    banner.hidden = !b;
    banner.classList.toggle('over', ph === 'over');
    setHTML(banner, b);
    $('#stage').classList.toggle('has-banner', !!b);
  }

  // the face they wore, after their name
  const faceOf = p => { const f = p.look && FACES.find(x => x[0] === p.look.mask); return f ? ` <span class="face-of">${f[1]}</span>` : ''; };
  function overHTML() {
    const ps = S.players, win = S.winners || [];
    const surv = ps.filter(p => win.includes(p.id));
    const dead = ps.filter(p => p.fate === 'shot');
    const fled = ps.filter(p => p.fate === 'fled');
    const me = mine();
    const title = !me ? 'it is over' : win.includes(ME) ? 'you survived' : me.fate === 'fled' ? 'you ran' : 'you lost';
    const word = { deleted: 'deleted', wiped: 'wiped', failed: 'escaped deletion', refused: 'never deleted', pending: 'deleting…' };
    const deadRow = p => {
      const by = killedBy[p.id] && killedBy[p.id] !== p.id ? ` &middot; betrayed by ${esc(nameOf(killedBy[p.id]))}` : '';
      return `<div><span class="k blood">dead</span><span>${esc(p.name)}${faceOf(p)} &nbsp;<s>${esc(p.file ? p.file.name : '')}</s> &nbsp;<span class="note">${word[p.deleteState] || ''}${by}</span>${p.lastWords ? `<span class="words">&ldquo;${esc(p.lastWords)}&rdquo;</span>` : ''}</span></div>`;
    };
    return `<div class="b-kicker">game over</div><div class="b-title">${title}</div>
      <div class="results">
        ${surv.length ? `<div><span class="k">survived</span><span>${surv.map(p => esc(p.name) + faceOf(p)).join(' &middot; ')}</span></div>` : ''}
        ${dead.map(deadRow).join('')}
        ${fled.length ? `<div><span class="k">fled</span><span>${fled.map(p => esc(p.name)).join(' &middot; ')}</span></div>` : ''}
      </div>`;
  }

  const msg = (k, big, sub) => `<div class="msgbox">${k ? `<div class="kicker">${k}</div>` : ''}<div class="msg-big">${big}</div>${sub ? `<div class="msg-sub">${sub}</div>` : ''}</div>`;

  function renderDock() {
    const me = mine();
    setHTML($('#dockMe'), me ? seatHTML(me, true) : witnessSeat());
    let a = '', b = '';
    const ph = S.phase;
    if (ph === 'lobby') { a = me ? stakeHTML(me) : watchHTML(); b = rulesHTML(); }
    else if (ph === 'over') a = overDock();
    else if (!me) {
      const t = player(S.turnId);
      a = msg('watching', t ? `<b>${esc(t.name)}</b> has the gun.` : 'the gun is being loaded.', 'you are a witness. nothing of yours is at stake. whisper with keys 1 to 0.');
    }
    else if (me.fate === 'shot') a = deadDock(me);
    else if (me.fate === 'fled') a = msg('', 'you left the table.', '');
    else if (needGrip === 'regrip') a = msg('your hand slipped', `the page reloaded. pick <b>${esc(me.file ? me.file.name : 'your file')}</b> back up.`, '<button type="button" class="btn btn-blood" data-act="regrip">take the gun back</button>');
    else if (ph === 'turn' && S.turnId === ME) a = triggerHTML(me);
    else a = waitDock();
    setHTML($('#actA'), a);
    setHTML($('#actB'), b);
  }

  function witnessSeat() {
    const w = S.witnesses.find(x => x.id === ME);
    return `<div class="seat"><div class="seat-head"><span class="seat-name">${esc(w ? w.name : 'you')}</span><span class="seat-tags"><i>witness</i></span></div>
      <div class="slip"><span></span><div><div class="fname none">nothing at stake</div><div class="fmeta">${CAN_STAKE ? 'only watching' : 'this browser can not hold a file'}</div></div></div>
      <div class="seat-foot"><span>watching</span></div></div>`;
  }

  function watchHTML() {
    const free = S.players.length < 4;
    if (CAN_STAKE && free) return msg('watching', 'there is a free chair.', '<button type="button" class="btn" data-act="sit">take the seat</button>');
    return msg('watching', CAN_STAKE ? 'the table is full.' : 'this browser can not hold a file.', CAN_STAKE ? 'you can watch.' : 'to play, open the invite link in chrome or edge on a computer.');
  }

  function stakeHTML(me) {
    if (!CAN_STAKE) return msg('watching', 'this browser can not hold a file.', 'open the invite link in chrome or edge on a computer to play.');
    if (me.armed) {
      if (needGrip === 'regrip') return msg('your hand slipped', `the page reloaded. pick <b>${esc(me.file.name)}</b> back up.`, '<button type="button" class="btn btn-blood" data-act="regrip">take the gun back</button>');
      if (needGrip === 'lost') return msg('lost', 'this browser forgot your file.', '<button type="button" class="btn" data-act="disarm">choose it again</button>');
      return msg('loaded', `<b>${esc(me.file ? me.file.name : '')}</b> is in the gun.`, `waiting for the others. <button type="button" class="link" data-act="disarm">take it out</button>`) + faceLink();
    }
    if (pickedFile && pickedFile.blind) {
      return `<div class="stake">
        <div class="kicker">your bet</div>
        <div class="slip">${FILE_ICON}<div><div class="fname sealed">a sealed file</div><div class="fmeta">the gun chose it${pickedFile.folder ? ' in ' + esc(pickedFile.folder) : ''}</div></div></div>
        <p class="sys-warn">the gun picked one file in ${pickedFile.folder ? '<b>' + esc(pickedFile.folder) + '</b>' : 'that folder'} and sealed it. nobody sees which, not even you. you find out when it dies, or when the game ends.</p>
        <label class="consent"><input type="checkbox" id="consent"${consent ? ' checked' : ''}><span>if the gun fires on me, whatever it chose is deleted for good. no recycle bin, no undo.</span></label>
        <div class="row"><button type="button" class="btn btn-blood" data-act="arm"${consent ? '' : ' disabled'}>load it into the gun</button><button type="button" class="link" data-act="random">let it choose again</button><button type="button" class="link" data-act="pick">choose a file myself</button></div>
      </div>`;
    }
    if (pickedFile) {
      return `<div class="stake">
        <div class="kicker">your bet</div>
        <div class="slip">${FILE_ICON}<div><div class="fname">${esc(pickedFile.name)}</div><div class="fmeta">${fmtSize(pickedFile.size)} &middot; last changed ${fmtDate(pickedFile.lastModified)}</div></div></div>
        ${pickedFile.system ? '<p class="sys-warn">this file belongs to windows or a program. if it dies, your computer or that program may stop working. that is on you.</p>' : ''}
        <label class="consent"><input type="checkbox" id="consent"${consent ? ' checked' : ''}><span>if the gun fires on me, this file is deleted for good. no recycle bin, no undo.</span></label>
        <div class="row"><button type="button" class="btn btn-blood" data-act="arm"${consent ? '' : ' disabled'}>load it into the gun</button><button type="button" class="link" data-act="pick">choose another</button></div>
      </div>`;
    }
    return `<div class="stake">
      <div class="kicker">your bet</div>
      <div class="msg-big">choose the file you will bet.</div>
      <div class="row"><button type="button" class="btn" data-act="pick">choose a file</button><button type="button" class="btn btn-ghost" data-act="random">let the gun choose</button></div>
      <p class="fine">drop a file anywhere on this page, or give the gun a folder: it picks one file in it at random and keeps it sealed. it never leaves your computer.</p>
      ${faceLink()}
    </div>`;
  }

  const ROOMS = [['cellar', 'the cellar'], ['cold', 'the cold room'], ['motel', 'room 13'], ['chapel', 'the chapel'], ['ward', 'ward 6'], ['woods', 'the clearing']];
  // one room at a time: step through them, and the table moves while you watch
  function roomPick(host, cur) {
    const i = Math.max(0, ROOMS.findIndex(r => r[0] === cur)), n = ROOMS.length;
    const prev = ROOMS[(i + n - 1) % n][0], next = ROOMS[(i + 1) % n][0];
    const b = (v, label, aria) => `<button type="button" aria-label="${aria}"${host ? ` data-act="set" data-k="map" data-v="${v}"` : ' disabled'}>${label}</button>`;
    return `<div class="seg room-pick">${b(prev, '&lsaquo;', 'previous room')}<span>${ROOMS[i][1]}</span>${b(next, '&rsaquo;', 'next room')}</div>`;
  }
  function rulesHTML() {
    const host = S.hostId === ME, st = S.settings;
    const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) =>
      `<button type="button" class="${st[k] === v ? 'on' : ''}"${host ? ` data-act="set" data-k="${k}" data-v="${v}"` : ' disabled'}>${l}</button>`).join('')}</div>`;
    const n = S.players.length, ready = S.players.filter(p => p.armed).length;
    const can = n >= 2 && ready === n && S.players.every(p => p.connected);
    const hostP = S.players.find(p => p.id === S.hostId) || S.witnesses.find(w => w.id === S.hostId);
    const label = n < 2 ? 'waiting for players' : can ? 'load the gun' : `${ready} of ${n} loaded`;
    const g = st.game || 'revolver';
    const label2 = n < 2 ? 'waiting for players' : can ? (g === 'revolver' ? 'load the gun' : 'deal the game') : `${ready} of ${n} loaded`;
    return `<div class="rules">
      <div class="rule rule-game"><span class="rule-k">the game</span>${House_.gamePicker(st, host)}</div>
      <div class="rule"><span class="rule-k">the room</span>${roomPick(host, st.map)}</div>
      ${S.solo ? `<div class="rule"><span class="rule-k">strangers</span>${seg('bots', [[1, '1'], [2, '2'], [3, '3']])}</div>` : ''}
      <div class="rule"><span class="rule-k">${g === 'revolver' ? 'when it fires' : 'when one dies'}</span>${seg('mode', [['one', 'game ends'], ['last', 'last one standing']])}</div>
      <div class="rule"><span class="rule-k">${g === 'revolver' ? 'pull timer' : 'turn timer'}</span>${seg('turnSec', [[10, '10s'], [20, '20s'], [30, '30s']])}</div>
      ${House_.rules(st, seg).map(([k, h]) => `<div class="rule"><span class="rule-k">${k}</span>${h}</div>`).join('')}
      ${host ? `<button type="button" class="btn btn-blood btn-start" data-act="start"${can ? '' : ' disabled'}>${g === 'revolver' ? label : label2}</button>`
             : `<p class="fine">${esc(hostP ? hostP.name : 'the host')} sets the rules and starts.</p>`}
    </div>`;
  }

  function gameTriggerHTML() {
    const c = House_.controls(S, sel);
    const kick = `your turn &middot; ${esc((House_.odds(S) || {}).big || '')}`;
    const btn = c.verb ? `<button type="button" class="trigger${c.betray ? ' betray' : ''}" id="trigger" aria-label="Hold to ${c.verb}">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr-bg" cx="60" cy="60" r="56"/><circle class="tr-fg" id="trRing" cx="60" cy="60" r="56" pathLength="100"/></svg>
        <span class="tr-label">hold<br>to ${c.verb}</span></button>`
      : `<div class="trigger idle" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="tr-bg" cx="60" cy="60" r="56"/></svg><span class="tr-label">${S.table.game === 'rope' ? 'a<br>letter' : 'choose'}</span></div>`;
    return `<div class="trig trig-${S.table.game}${c.wide ? ' wide' : ''}">
      ${btn}
      <div>
        <div class="kicker blood">${kick}</div>
        <div class="msg-big">${c.big}</div>
        <div class="clock"><div class="clock-bar"><i id="myClock"></i></div><span id="mySecs"></span></div>
        ${c.row || ''}
        <div class="row trig-hint">${c.extra || ''}<span class="fine">${c.verb ? 'hold the button or space. let go to back out.' : ''}</span></div>
      </div>
    </div>`;
  }

  function triggerHTML(me) {
    if (isGame()) return gameTriggerHTML();
    const target = player(S.aimId);
    const betray = !!target && target.id !== ME;
    const canSpin = S.settings.spins > 0 && me.spins > 0 && !S.spun;
    const spin = S.settings.spins === 0 ? ''
      : canSpin ? `<button type="button" class="btn btn-ghost" data-act="spin">spin &middot; ${me.spins} left</button>`
      : `<span class="fine">${S.spun ? 'cylinder spun. now pull.' : 'no spins left.'}</span>`;
    let big;
    if (betray) big = `you are aiming at <b>${esc(target.name)}</b>. if it fires, <b>${esc(target.file ? target.file.name : 'their file')}</b> dies. if it clicks, it comes back to you.`;
    else if (certain()) big = `the next chamber is live. ${canSpin ? 'spin, or it fires.' : 'it will fire.'}`;
    else if (S.mustSelf) big = `it came back to you. somewhere in there is <b>${esc(me.file ? me.file.name : 'your file')}</b>.`;
    else big = `somewhere in there is <b>${esc(me.file ? me.file.name : 'your file')}</b>.`;

    let aimRow = '';
    if (S.settings.betrayals > 0) {
      const can = me.betrayals > 0 && !S.mustSelf;
      const others = S.players.filter(p => p.alive && p.id !== ME);
      const note = S.mustSelf ? 'this one is yours.' : me.betrayals > 0 ? `${me.betrayals} betrayal${me.betrayals > 1 ? 's' : ''} left` : 'no betrayals left';
      aimRow = `<div class="aim-row"><span class="rule-k">aim at</span><div class="seg">
        <button type="button" class="${!betray ? 'on' : ''}" data-act="aim" data-id="${ME}">yourself</button>
        ${others.map(p => `<button type="button" class="${S.aimId === p.id ? 'on betray' : ''}" data-act="aim" data-id="${p.id}"${can ? '' : ' disabled'}>${esc(p.name)}</button>`).join('')}
      </div><span class="fine">${note}</span></div>`;
    }
    return `<div class="trig">
      <button type="button" class="trigger${betray ? ' betray' : ''}" id="trigger" aria-label="Hold to pull the trigger">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr-bg" cx="60" cy="60" r="56"/><circle class="tr-fg" id="trRing" cx="60" cy="60" r="56" pathLength="100"/></svg>
        <span class="tr-label">${betray ? `hold to<br>shoot<small>${esc(target.name)}</small>` : 'hold<br>to pull'}</span>
      </button>
      <div>
        <div class="kicker blood">you have the gun &middot; ${oddsText()}</div>
        <div class="msg-big">${big}</div>
        <div class="clock"><div class="clock-bar"><i id="myClock"></i></div><span id="mySecs"></span></div>
        ${aimRow}
        <div class="row trig-hint">${spin}<span class="fine">hold the button or space. let go to back out.</span></div>
      </div>
    </div>`;
  }

  function gameWaitDock() {
    const t = player(S.turnId), tb = S.table;
    if (S.phase === 'loading') return msg('dealing', esc(House.info(tb.game)[1]) + '.', House_.caption(S));
    if (!t) return msg('', '…', '');
    const nxt = nextAliveAfter(t.id), youNext = nxt && nxt.id === ME;
    if (S.phase === 'aftermath' && bangId) { const v = player(bangId); return msg('dead', v ? `<b>${esc(v.name)}</b> is dead.` : 'someone is dead.', S.settings.mode === 'last' ? 'the table is laid again.' : ''); }
    if (S.exec) return S.exec.id === ME ? msg('you lost', S.exec.how === 'gun' ? 'your hand picks up the gun.' : S.exec.how === 'poison' ? 'your throat is closing.' : 'the rope is around your neck.', 'there is nothing to do now.')
      : msg('watch', `<b>${esc(t.name)}</b> lost.`, S.exec.how === 'gun' ? 'the gun is loaded. it will fire.' : '');
    if (S.phase === 'suspense' && t.id === ME) return msg('', 'it is out of your hands.', 'wait.');
    const served = tb.game === 'cups' && S.phase === 'suspense' && tb.last && tb.last.drinker === ME && tb.last.id !== ME;
    if (served) return msg('served', `<b class="blood">${esc(t.name)} made you drink cup ${tb.last.cup + 1}.</b>`, '');
    if (tb.pending && tb.pending.id === t.id) return msg('waiting', `<b>${esc(t.name)}</b> is choosing a victim.`, '<span class="blood">it could be you.</span>');
    return msg(S.phase === 'suspense' ? 'watch' : 'waiting', House_.caption(S) && S.phase === 'turn' ? `<b>${esc(t.name)}</b>'s turn.` : `<b>${esc(t.name)}</b>.`,
      youNext ? '<span class="blood">you are next.</span>' : 'whisper with keys 1 to 0.');
  }

  function waitDock() {
    if (isGame()) return gameWaitDock();
    const t = player(S.turnId);
    if (S.phase === 'loading') return msg('loading', liveRounds() === 1 ? 'one round goes in.' : `${liveRounds()} rounds go in.`, 'the cylinder is spinning.');
    if (!t) return msg('', '…', '');
    const nxt = nextAliveAfter(t.id);
    const youNext = nxt && nxt.id === ME;
    if (S.phase === 'aftermath' && bangId) {
      const v = player(bangId);
      return msg('bang', v ? `<b>${esc(v.name)}</b> is dead.` : 'someone is dead.', S.settings.mode === 'last' ? 'the gun will be reloaded.' : '');
    }
    if (S.phase === 'aftermath') return msg('click', t.id === ME ? 'you live.' : `<b>${esc(t.name)}</b> lives.`, youNext ? '<span class="blood">you are next.</span>' : '');
    if (t.id === ME) return msg('trigger pulled', 'the hammer is falling.', 'nothing to do now. wait.');
    if (S.aimId === ME) return msg('in the sights', `<b class="blood">${esc(t.name)} is aiming at you.</b>`, `if it fires, <b>${esc(mine().file ? mine().file.name : 'your file')}</b> dies. whisper something.`);
    return msg(S.phase === 'suspense' ? 'trigger pulled' : 'waiting', `<b>${esc(t.name)}</b> has the gun.`,
      youNext ? '<span class="blood">you are next.</span>' : `${oddsText()} on this pull. whisper with keys 1 to 0.`);
  }

  function deadDock(me) {
    const word = { pending: 'is being deleted', deleted: 'is gone', wiped: 'was wiped', failed: 'could not be deleted', refused: 'was never deleted' }[me.deleteState] || 'is gone';
    const ongoing = S.settings.mode === 'last' && IN_GAME.includes(S.phase);
    const holder = player(S.turnId);
    let sub;
    if (me.deleteState === 'failed') sub = esc(me.deleteDetail || '');
    else if (ongoing && me.haunts > 0 && ['turn', 'suspense'].includes(S.phase) && holder && holder.id !== ME)
      sub = `<button type="button" class="btn btn-ghost" data-act="haunt">haunt ${esc(holder.name)}</button><span class="fine">once a round. their lights go out while their clock runs.</span>`;
    else if (ongoing) sub = me.haunts > 0 ? 'you are a ghost. you can haunt whoever holds the gun.' : 'you haunted this round. wait for the reload.';
    else sub = 'stay and watch the others.';
    return msg(ongoing ? 'ghost' : 'dead', `<b>${esc(me.file ? me.file.name : 'your file')}</b> ${word}.`, sub);
  }

  function overDock() {
    const host = S.hostId === ME;
    return msg('game over', host ? 'another round?' : 'waiting for the host.',
      `${host ? '<button type="button" class="btn btn-blood" data-act="again">back to the table</button>' : ''}<button type="button" class="btn btn-ghost" data-act="leave">leave</button>`);
  }

  // heartbeat speed, light and vignette follow the odds
  function mood() {
    if (!S) return;
    const me = mine();
    const ph = S.phase, myTurn = S.turnId === ME, d = isGame() ? House_.danger(S) : dangerOf();
    const targeted = S.aimId === ME && !myTurn;
    let rate = 0, gain = 0.35, danger = 0;
    if (me && me.fate === 'shot') rate = 0;
    else if (ph === 'loading') { rate = 70; gain = 0.3; }
    else if (ph === 'turn') { rate = 62 + d * 100 + (myTurn || targeted ? 14 : 0); gain = myTurn || targeted ? 0.75 : 0.4; danger = d; }
    else if (ph === 'suspense') { rate = myTurn || targeted ? 176 : 150; gain = myTurn || targeted ? 0.95 : 0.55; danger = Math.max(0.6, d); }
    else if (ph === 'aftermath') { rate = bangId ? 0 : 92; gain = 0.35; danger = bangId ? 0.4 : 0; }
    SFX.heart(rate, gain);
    Scene.mood(danger);
    document.body.style.setProperty('--danger', danger.toFixed(3));
  }

  /* ---------------- events ---------------- */
  function addLog(text, cls = '') {
    const ol = $('#log');
    const li = document.createElement('li');
    if (cls) li.className = cls;
    li.innerHTML = `<time>${clockNow()}</time><span>${esc(text)}</span>`;
    ol.prepend(li);
    while (ol.children.length > 9) ol.lastChild.remove();
  }

  async function playEvent(e) {
    const p = e.id ? player(e.id) : null;
    const nm = p ? p.name : (e.name || 'someone');
    switch (e.k) {
      case 'join':
        addLog(`${e.name} sat down${e.role === 'witness' ? ' to watch' : ''}.`);
        SFX.knock();
        break;
      case 'leave':
        addLog(`${e.name} ${e.why === 'dropped' ? 'lost connection and left' : 'left the table'}.`);
        break;
      case 'armed':
        addLog(`${nm} loaded a file.`);
        SFX.clack();
        lobbyChamber();
        break;
      case 'load': return e.game && e.game !== 'revolver' ? onGameLoad(e) : onLoad(e);
      case 'play': return onPlay(e);
      case 'exec': {
        const [line, spoken] = House_.execLine(e);
        addLog(line, 'red');
        Voice.say(spoken, { urgent: true });
        document.body.classList.add('suspense');
        if (Scene.exec) Scene.exec(e.id, e.how, e.ms);
        if (e.how === 'gun') setTimeout(() => SFX.cockFull(), Math.max(0, e.ms - 1500));
        if (e.how === 'rope') { SFX.creak(0.6); setTimeout(() => SFX.drop(), Math.max(0, e.ms - 1700)); }
        if (e.how === 'poison') SFX.choke(e.id === ME ? 110 : 140, false);
        if (e.id === ME) SFX.panic(true);
        break;
      }
      case 'turn':
        if (isGame()) {
          if (!e.again) sel = {};
          if (e.skipped) addLog(`${e.skipped === ME ? 'you are' : nameOf(e.skipped) + ' is'} skipped.`);
          const line = House_.turnLine(S, e.id);
          if (e.id === ME) { SFX.impact(); addLog(line, 'red'); if (!e.again) Voice.say(e.mustSelf ? 'It came back to you.' : 'Your turn.'); if (document.hidden) blinkTitle(); }
          else { addLog(line); if (!e.again) Voice.say(`${nm}.`); }
          if (Scene.gameTurn) Scene.gameTurn(e.id);
          break;
        }
        if (e.id === ME) {
          SFX.impact();
          addLog(e.mustSelf ? `it came back to you. ${oddsText()}.` : `you have the gun. ${oddsText()}.`, 'red');
          Voice.say(e.mustSelf ? 'It came back to you.' : certain() ? 'Your turn. It will fire.' : 'Your turn.');
          if (document.hidden) blinkTitle();
        } else {
          addLog(`${nm} has the gun. ${oddsText()}.`);
          Voice.say(`${nm}. ${oddsText()}.`);
        }
        laserFresh = true;
        break;
      case 'aim': {
        const shooter = nameOf(e.id), target = nameOf(e.target);
        laserFresh = true;
        // the hammer drawn back where the shooter sits; the room dropping away; at you, a ringing in your ears
        { const at = Scene.anchor(e.id); SFX.aim({ atMe: e.target === ME && e.id !== ME, back: e.target === e.id, pan: at ? (at.x / innerWidth) * 2 - 1 : 0 }); }
        if (e.target === e.id) { addLog(`${e.id === ME ? 'you point it back at yourself' : shooter + ' points it back at their own head'}.`); break; }
        addLog(`${e.id === ME ? 'you aim' : shooter + ' aims'} at ${e.target === ME ? 'you' : target}.`, 'red');
        if (e.target === ME) Voice.say(`${shooter} is aiming at you.`, { urgent: true });
        else if (e.id !== ME) Voice.say(`${shooter} is aiming at ${target}.`, { urgent: true });
        break;
      }
      case 'pull':
        if (e.id === ME && hold) holdEnd(true);
        Scene.pull(e.id);
        document.body.classList.add('suspense');
        cyl.api.hammer(1, 120);
        if (e.id !== ME || e.forced) SFX.cockFull();
        if (e.forced) { addLog(`${nm} froze. the gun pulled itself.`, 'red'); Voice.say('Too slow.', { urgent: true }); }
        else addLog(e.target !== e.id ? `${nm} pulls the trigger on ${nameOf(e.target)}.` : `${nm} pulls the trigger.`, e.target !== e.id ? 'red' : '');
        break;
      case 'click': {
        Scene.click(e.id, e.target);
        document.body.classList.remove('suspense');
        cyl.api.hammer(0, 50);
        SFX.dryFire();
        retrigger(document.body, 'flicker', 520);
        cyl.st[mod7(cyl.pos)] = 'spent';
        cyl.pulls = e.pulls;
        cylDraw();
        if (e.backfire) {
          addLog(`click. ${e.target === ME ? 'you live' : nameOf(e.target) + ' lives'}. the gun swings back to ${e.id === ME ? 'you' : nm}.`, 'red');
          Voice.say(e.id === ME ? 'Click. It comes back to you.' : `Click. Back to ${nm}.`, { urgent: true });
        } else {
          addLog(`click. empty. ${e.id === ME ? 'you live' : nm + ' lives'}. next pull: ${oddsText()}.`);
          Voice.say(pick(['Click.', 'Empty.', 'Not this time.', 'Lucky.']), { urgent: true });
        }
        await wait(420);
        cyl.pos++;
        cyl.api.rotate(cyl.pos, 380);
        cylDraw();
        SFX.advance();
        return;
      }
      case 'bang': {
        if (e.how && e.how !== 'gun') return onQuietDeath(e);
        const me = e.id === ME;
        if (me) destroyFile(); // first, before any drama
        document.body.classList.remove('suspense');
        bangId = e.id;
        bangAt = performance.now();
        killedBy[e.id] = e.by;
        Scene.bang(e.by || e.id, e.id, e.nonce || e.seal);
        setTimeout(() => { if (bangId === e.id) render(); }, 3300);
        cyl.api.hammer(0, 40);
        SFX.bang();
        Voice.hush();
        cyl.st[mod7(cyl.pos)] = 'fired';
        cyl.pulls = e.pulls;
        cylDraw();
        bangFX();
        const betrayed = e.by && e.by !== e.id;
        addLog(betrayed ? `BANG. ${nameOf(e.by)} shot ${me ? 'you' : nm}.` : `BANG. ${me ? 'you are' : nm + ' is'} dead.`, 'red');
        setTimeout(() => Voice.say(me ? 'You are dead.' : betrayed ? `${nameOf(e.by)} killed ${nm}.` : `${nm} is dead.`), 1500);
        if (e.game) verifyTable(e); else verifySeal(e);
        if (me) deathScreen(e);
        await wait(700);
        return;
      }
      case 'gone': {
        const word = { deleted: 'deleted', wiped: 'wiped to 0 bytes', failed: 'could not be deleted', refused: 'was never deleted' }[e.result] || e.result;
        const f = p && p.file ? p.file.name : 'the file';
        const died = e.result === 'deleted' || e.result === 'wiped';
        addLog(`${e.id === ME ? 'your' : nm + "'s"} ${f}: ${word}.`, died ? 'red' : '');
        if (died) { Scene.burn(e.id); SFX.glitch(); Voice.say(`Goodbye, ${spoken(f)}.`); }
        else Voice.say(`${spoken(f)} escaped.`);
        break;
      }
      case 'words':
        addLog(`${nm}'s last words: "${e.text}"`, 'red');
        Voice.say(`${e.id === ME ? 'Your' : nm + "'s"} last words. ${e.text}`, { rate: 0.85 });
        break;
      case 'spin': {
        cyl.seal = e.seal;
        cyl.pulls = 0;
        cyl.st.fill('unk');
        const d = Math.max(300, e.ms - 200);
        cyl.pos += 14 + Math.floor(Math.random() * 7);
        cylDraw(true);
        cyl.api.rotate(cyl.pos, d, 'cubic-bezier(.12,.62,.18,1)');
        SFX.spin(d / 1000, 18);
        if (Scene.spin) Scene.spin(d / 1000);
        setTimeout(() => cylDraw(), d);
        if (e.id === ME) spinLock = Date.now() + d;
        addLog(`${e.id === ME ? 'you spin' : nm + ' spins'} the cylinder. back to ${oddsText()}.`);
        Voice.say('Spinning.');
        break;
      }
      case 'fled':
        addLog(`${e.name} ran from the table.`, 'red');
        Voice.say(`${e.name} ran.`);
        break;
      case 'over': {
        document.body.classList.remove('suspense');
        if (e.game && e.secret) verifyTable(e);
        const names = (e.winners || []).map(id => (player(id) || {}).name).filter(Boolean);
        addLog(names.length ? `game over. ${names.join(', ')} survived.` : 'game over.');
        setTimeout(() => {
          if ((e.winners || []).includes(ME)) Voice.say('You survived.');
          else if (names.length === 1) Voice.say(`${names[0]} survives.`);
          else Voice.say('It is over.');
        }, 2500);
        break;
      }
      case 'lobby':
        resetRound();
        addLog('back to the table. the dead bet a new file.');
        break;
    }
  }

  function onHold(e) {
    if (e.id === ME) return;
    const p = player(e.id);
    if (p) p.holding = e.on;
    holdingId = e.on ? e.id : null;
    Scene.holdAnim(e.id, e.on);
    cyl.api.hammer(e.on ? 1 : 0, e.on ? HOLD_MS : 180);
    if (e.on) SFX.cockHalf(0.25); else SFX.release();
  }

  function onWhisper(e) {
    const text = WHISPERS[e.i];
    if (!text || !S) return;
    const at = Scene.anchor(e.id) || (() => { const r = $('#stage').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.4 }; })();
    const w = document.createElement('div');
    w.className = 'whisper';
    w.innerHTML = `<i>${esc(e.name)}</i>${esc(text)}`;
    w.style.left = `${Math.max(120, Math.min(innerWidth - 120, at.x))}px`;
    w.style.top = `${Math.max(12, at.y - 34)}px`;
    document.body.appendChild(w);
    setTimeout(() => w.remove(), 3700);
    SFX.whisper();
    Voice.murmur(text);
    addLog(`${e.id === ME ? 'you' : e.name}: "${text}"`);
  }

  function onHaunt(e) {
    if (!S) return;
    const ghost = nameOf(e.id), target = nameOf(e.target);
    SFX.haunt();
    Scene.haunt(e.id, e.target);
    retrigger(document.body, 'flicker', 520);
    if (e.target === ME) {
      $('#hauntText').textContent = `${ghost}'s ghost is here`;
      retrigger($('#haunt'), 'on', 3000);
      Voice.say('Something is behind you.', { urgent: true, pitch: 0.01, rate: 0.6 });
    }
    addLog(`${e.id === ME ? 'you haunt' : ghost + "'s ghost haunts"} ${e.target === ME ? 'you' : target}.`, 'red');
  }

  function onLoad(e) {
    bangId = null;
    cyl.seal = e.seal;
    cyl.pulls = 0;
    cyl.st.fill('empty');
    const k = e.rounds || 1;
    for (let i = 0; i < k; i++) cyl.st[mod7(cyl.pos + i * 2)] = 'loaded';
    cyl.api.idle(false);
    cylDraw();
    SFX.clack();
    const what = k === 1 ? 'one round goes in.' : `${k} rounds go in.`;
    addLog(e.why === 'start' ? what : `the gun is reloaded. ${what}`);
    Voice.say(e.why === 'start' ? (k === 1 ? 'One round. Seven chambers.' : `${k} rounds. Seven chambers.`) : 'Reloading.');
    const lead = Math.min(700, e.ms * 0.2), spinMs = Math.max(300, Math.min(2400, e.ms - lead - 300));
    setTimeout(() => {
      cyl.st.fill('unk');
      cyl.pos += 14 + Math.floor(Math.random() * 7);
      cylDraw(true);
      cyl.api.rotate(cyl.pos, spinMs, 'cubic-bezier(.15,.6,.2,1)');
      SFX.spin(spinMs / 1000, 18);
      if (Scene.spin) Scene.spin(spinMs / 1000);
      setTimeout(() => cylDraw(), spinMs);
      addLog(`the cylinder spins. seal ${e.seal.slice(0, 10)}.`);
    }, lead);
    return wait(60);
  }

  /* ---------------- the other games ---------------- */
  function onGameLoad(e) {
    bangId = null;
    sel = {};
    const [line, spoken] = House_.loadLine(e);
    addLog(e.why === 'start' ? line : `the table is laid again. ${line}`);
    Voice.say(e.why === 'start' ? spoken : 'Again.');
    if (e.game === 'cards') SFX.shuffle(1.4); else if (e.game === 'dice') SFX.shake(0.8); else if (e.game === 'wheel') SFX.wheel(1.2, 10); else SFX.clack();
    if (Scene.gameLoad) Scene.gameLoad(e.game, e.ms);
    return wait(60);
  }

  async function onPlay(e) {
    if (e.id === ME && hold) holdEnd(true);
    document.body.classList.add('suspense');
    const [line, red, spoken] = House_.said(e);
    const sec = e.ms / 1000;
    // the sound of the thing itself, now; the words when it lands
    if (e.a === 'roll') SFX.dice(Math.min(1.6, sec * 0.6));
    else if (e.a === 'draw') SFX.card(true);
    else if (e.a === 'pass') SFX.drag(0.4);
    else if (e.a === 'drink' || e.a === 'serve') { setTimeout(() => SFX.gulp(0.5), sec * 450); setTimeout(() => SFX.cup(0.5), sec * 850); }
    else if (e.a === 'call') SFX.coin(Math.min(1.8, sec * 0.55));
    else if (e.a === 'guess' || e.a === 'solve') { SFX.key(); if (!e.hit && !e.right) setTimeout(() => SFX.knot(), 400); }
    else if (e.a === 'spin') SFX.wheel(sec * 0.86, 40 + e.turns * 6);
    else if (e.a === 'curse' || e.a === 'mirror') SFX.haunt();
    if (Scene.play) Scene.play(e);
    if (e.opened) verifyTable({ ...e.opened, game: e.game });
    const landAt = e.a === 'curse' || e.a === 'mirror' || e.a === 'pass' || e.a === 'guess' || e.a === 'solve' ? 0
      : e.a === 'spin' ? e.ms * 0.88 : e.a === 'roll' ? e.ms * 0.8 : e.a === 'drink' || e.a === 'serve' ? e.ms * 0.62 : e.ms * 0.6;
    setTimeout(() => {
      addLog(line, red ? 'red' : '');
      if (spoken) Voice.say(spoken, { urgent: true });
      if (red) retrigger(document.body, 'flicker', 520);
      if (e.a === 'roll' && e.face === 1 || e.a === 'draw' && e.card === 'death' || e.a === 'spin' && e.what === 'death' || e.poisoned || e.a === 'call' && !e.right && !e.candles) SFX.impact();
    }, landAt);
    return wait(40);
  }

  // poison and the rope: no shot, no flash; the body goes and the file with it
  async function onQuietDeath(e) {
    const me = e.id === ME;
    if (me) destroyFile();
    document.body.classList.remove('suspense');
    bangId = e.id;
    bangAt = performance.now();
    killedBy[e.id] = e.by;
    if (Scene.die) Scene.die(e.id, e.how, e.by, e.nonce || e.seal);
    setTimeout(() => { if (bangId === e.id) render(); }, 3300);
    Voice.hush();
    SFX.thud();
    if (!reduced) retrigger($('#world'), 'shake', 500);
    const n = nameOf(e.id);
    addLog(e.how === 'poison' ? `${me ? 'you are' : n + ' is'} dead. poisoned${e.by && e.by !== e.id ? ' by ' + nameOf(e.by) : ''}.` : `${me ? 'you hang' : n + ' hangs'}. dead.`, 'red');
    setTimeout(() => Voice.say(me ? 'You are dead.' : `${n} is dead.`), 1200);
    verifyTable(e);
    if (me) deathScreen(e);
    await wait(700);
  }

  async function verifyTable(e) {
    const ok = await House_.verify(e);
    if (ok === null) return;
    addLog(ok ? `seal opened: ${House_.sealWhat(e)}. nothing moved.` : 'the seal does not match. this table is rigged.', ok ? '' : 'red');
  }

  // in the lobby, the drum turns one chamber each time someone loads
  function lobbyChamber() {
    if (!S || S.phase !== 'lobby') return;
    const i = mod7(cyl.pos);
    cyl.st[i] = 'loaded';
    cylDraw();
    setTimeout(() => {
      if (!S || S.phase !== 'lobby') return;
      cyl.st[i] = 'empty';
      cyl.pos++;
      cyl.api.rotate(cyl.pos, 380);
      cylDraw();
      SFX.advance();
    }, 650);
  }

  function resetRound() {
    bangId = null;
    destroying = null;
    lastReport = null;
    spinLock = 0;
    holdingId = null;
    for (const k of Object.keys(killedBy)) delete killedBy[k];
    if (hold) holdEnd(true);
    closeDeath();
    document.body.classList.remove('suspense', 'targeted', 'can-aim');
    cyl.seal = null;
    cyl.pulls = 0;
    cyl.st.fill('empty');
    if (cyl.api) { cyl.api.idle(true); cylDraw(); }
    Scene.reset();
  }

  async function verifySeal(e) {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${e.positions.join(',')}:${e.nonce}`));
      const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
      const first = e.positions[0];
      const ok = hex === e.seal && e.pulls === first + 1;
      addLog(ok ? `seal opened: the ${e.positions.length > 1 ? 'first live round' : 'round'} was ${first + 1} pull${first ? 's' : ''} deep from the start. nobody moved it.`
                : 'the seal does not match. this table is rigged.', ok ? '' : 'red');
    } catch { /* no crypto.subtle on plain http: skip the check */ }
  }

  function bangFX() {
    $('#flash').animate([
      { opacity: 0.95, background: '#fff' },
      { opacity: 0.55, background: '#fff', offset: 0.05 },
      { opacity: 0.32, background: '#8a0008', offset: 0.14 },
      { opacity: 0, background: '#200' }
    ], { duration: 900, easing: 'ease-out' });
    if (!reduced) {
      retrigger($('#world'), 'shake', 900);
      retrigger(document.body, 'swing', 5300);
    }
  }

  let blinkTimer = null;
  function blinkTitle() {
    clearInterval(blinkTimer);
    let on = false;
    blinkTimer = setInterval(() => {
      if (!document.hidden) { clearInterval(blinkTimer); document.title = 'DEAD FILE'; return; }
      document.title = (on = !on) ? 'YOUR TURN' : 'DEAD FILE';
    }, 700);
  }

  /* ---------------- your file ---------------- */
  function stageNative(f) {
    pickedHandle = 'native';
    pickedFile = { name: f.name, size: f.size, lastModified: f.modified, system: !!f.system, blind: !!f.blind, folder: f.folder || null };
    consent = false;
    SFX.clack();
    render();
  }

  async function pickFile() {
    if (!CAN_STAKE) return;
    if (NATIVE) {
      try { const f = await NATIVE.pick(); if (f) stageNative(f); }
      catch (err) { toast(cleanErr(err) || 'That file could not be chosen.'); }
      return;
    }
    try {
      const [h] = await window.showOpenFilePicker({ id: 'deadfile', multiple: false });
      await takePicked(h);
    } catch (err) {
      if (err && err.name !== 'AbortError') toast(err.message || 'That file could not be opened.');
    }
  }

  // the gun chooses: one file somewhere in a folder, sealed until it dies or the game ends
  let choosing = false;
  async function pickRandom() {
    if (!CAN_STAKE || choosing) return;
    choosing = true;
    try {
      if (NATIVE) {
        try { const f = await NATIVE.pickRandom(); if (f) { stageNative(f); SFX.spin(0.9, 10); } }
        catch (err) { toast(cleanErr(err) || 'The gun could not choose.'); }
        return;
      }
      if (typeof window.showDirectoryPicker !== 'function') { toast('This browser can not hand over a folder. Choose a file yourself.'); return; }
      let dir;
      try { dir = await window.showDirectoryPicker({ id: 'deadfile-dir', mode: 'readwrite' }); }
      catch (err) { if (err && err.name !== 'AbortError') toast(err.message || 'That folder could not be opened.'); return; }
      const found = [], t0 = Date.now();
      const walk = async (d, depth) => {
        try {
          for await (const h of d.values()) {
            if (found.length >= 50000 || Date.now() - t0 > 4000) return;
            if (h.kind === 'file') found.push(h); else if (depth < 40) await walk(h, depth + 1);
          }
        } catch { /* a corner the browser can not read */ }
      };
      await walk(dir, 0);
      if (!found.length) { toast('The gun found nothing in that folder.'); return; }
      const r = new Uint32Array(1); crypto.getRandomValues(r);
      const h = found[r[0] % found.length];
      const f = await h.getFile();
      pickedHandle = h;
      pickedFile = { name: f.name, size: f.size, lastModified: f.lastModified, blind: true, folder: dir.name };
      consent = false;
      SFX.spin(0.9, 10);
      render();
    } finally { choosing = false; }
  }

  async function takePicked(h) {
    if (!h) return;
    if (h.kind !== 'file') { toast('That is a folder. Bet a single file.'); return; }
    const f = await h.getFile();
    pickedHandle = h;
    pickedFile = { name: f.name, size: f.size, lastModified: f.lastModified };
    consent = false;
    SFX.clack();
    render();
  }

  async function armFile() {
    if (!pickedHandle || !consent) return;
    if (NATIVE) {
      let f = null;
      try { f = await NATIVE.arm(); } catch (err) { toast(cleanErr(err)); return; }
      if (!f) { toast('Choose the file again.'); return; }
      flyToGun($('#actA .slip'));
      pendingArm = 'native';
      needGrip = null;
      send({ t: 'arm', name: f.name, size: f.size, modified: f.modified, blind: !!f.blind, folder: f.folder || '' });
      pickedHandle = null; pickedFile = null; consent = false;
      return;
    }
    let perm = 'denied';
    try { perm = await pickedHandle.requestPermission({ mode: 'readwrite' }); }
    catch (err) { toast(err.message || 'The browser refused.'); return; }
    if (perm !== 'granted') { toast('The browser has to be allowed to delete it. No permission, no seat at the table.'); return; }
    flyToGun($('#actA .slip'));
    pendingArm = pickedHandle;
    needGrip = null;
    idb.set(token, pickedHandle);
    send({ t: 'arm', name: pickedFile.name, size: pickedFile.size, modified: pickedFile.lastModified, blind: !!pickedFile.blind, folder: pickedFile.folder || '' });
    pickedHandle = null;
    pickedFile = null;
    consent = false;
  }

  function flyToGun(el) {
    if (!el || reduced) return;
    const a = el.getBoundingClientRect(), pr = Scene.paperRect(ME);
    const t = pr ? { left: pr.x - 40, top: pr.y - 20, width: 80, height: 40 } : $('#cylWrap').getBoundingClientRect();
    const ghost = el.cloneNode(true);
    Object.assign(ghost.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', margin: '0', zIndex: '40', pointerEvents: 'none', background: 'rgba(9,8,7,.92)' });
    document.body.appendChild(ghost);
    const dx = t.left + t.width / 2 - (a.left + a.width / 2), dy = t.top + t.height * 0.5 - (a.top + a.height / 2);
    ghost.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(.35, .2)`, opacity: 0 }
    ], { duration: 650, easing: 'cubic-bezier(.5,0,.75,0)' }).onfinish = () => ghost.remove();
  }

  async function restoreHandle() {
    if (NATIVE) {
      const cur = await NATIVE.current().catch(() => null);
      if (cur) { fileHandle = 'native'; needGrip = null; } else needGrip = 'lost';
      render();
      return;
    }
    const h = await idb.get(token);
    if (!h) { needGrip = 'lost'; render(); return; }
    let perm = 'prompt';
    try { perm = await h.queryPermission({ mode: 'readwrite' }); } catch { /* keep prompt */ }
    if (perm === 'granted') { fileHandle = h; needGrip = null; }
    else { gripHandle = h; needGrip = 'regrip'; }
    render();
  }

  async function regrip() {
    if (!gripHandle) return;
    try {
      if ((await gripHandle.requestPermission({ mode: 'readwrite' })) === 'granted') {
        fileHandle = gripHandle; gripHandle = null; needGrip = null;
      }
    } catch (err) { toast(err.message || 'The browser refused.'); }
    render();
    if (gripWaiter && fileHandle) { gripWaiter(fileHandle); gripWaiter = null; }
  }

  // The gun fired on you. Delete the file you bet; fall back to emptying it; tell the table what happened.
  function destroyFile() {
    if (destroying) return destroying;
    if (NATIVE) {
      destroying = (async () => {
        let r;
        try { r = await NATIVE.destroy(); } catch (err) { r = { result: 'failed', detail: cleanErr(err) }; }
        return report(r.result, r.detail || '');
      })();
      return destroying;
    }
    destroying = (async () => {
      let h = fileHandle;
      if (!h && gripHandle) {
        $('#deadGrip').hidden = false;
        h = await new Promise(res => { gripWaiter = res; setTimeout(() => res(null), 25000); });
        $('#deadGrip').hidden = true;
      }
      if (!h) return report('failed', 'the page was reloaded and the file was never picked back up');
      let last = '';
      for (let i = 0; i < 5; i++) {
        try {
          if (typeof h.remove !== 'function') throw new Error('this browser can not delete files');
          await h.remove();
          return report('deleted');
        } catch (e1) {
          last = (e1 && (e1.message || e1.name)) || 'unknown error';
          if (e1 && e1.name === 'NotFoundError') return report('failed', 'the file was moved or renamed before the shot');
          try {
            const w = await h.createWritable({ keepExistingData: false });
            await w.close();
            return report('wiped', 'emptied to 0 bytes');
          } catch (e2) {
            last = (e2 && (e2.message || e2.name)) || last;
          }
        }
        await wait(2500); // maybe it is open in another program: give it a moment
      }
      return report('failed', /lock|in use|being used|modif|busy/i.test(last) ? 'the file is open in another program' : last);
    })();
    return destroying;
  }

  function report(result, detail = '') {
    lastReport = { t: 'deleted', result, detail };
    if (result === 'deleted' || result === 'wiped') bury(result);
    send(lastReport);
    if (result !== 'failed') { fileHandle = null; gripHandle = null; if (!NATIVE) idb.del(token); }
    return { result, detail };
  }

  /* ---------------- the graveyard: every file this computer has lost, kept here and nowhere else ---------------- */
  let lastDeath = null;
  const EPITAPH = {
    revolver: 'the revolver', dice: 'the bone die showed the skull', cards: 'drew Death from the deck', cups: 'drank the poisoned cup',
    coin: 'the last candle went out', rope: 'hanged on the last knot', wheel: 'the wheel stopped on black',
  };
  const graves = () => { try { return JSON.parse(localStorage.getItem('df_graveyard') || '[]'); } catch { return []; } };
  function bury(result) {
    try {
      const me = S && S.players.find(p => p.id === ME);
      const f = (me && me.file) || (lastDeath && lastDeath.file);
      if (!f || !f.name) return;
      const d = lastDeath || {};
      const game = d.game || (S && S.table && S.table.game) || 'revolver';
      const by = d.by && d.by !== ME ? nameOf(d.by) : '';
      const list = graves();
      list.unshift({ name: f.name, size: f.size || 0, at: Date.now(), game, how: d.how || 'gun', by, result, table: S && S.code });
      localStorage.setItem('df_graveyard', JSON.stringify(list.slice(0, 200)));
    } catch {}
  }
  function openGrave() {
    const list = graves();
    const total = list.reduce((a, g) => a + (g.size || 0), 0);
    $('#graveSum').textContent = list.length ? `${list.length} ${list.length === 1 ? 'file' : 'files'} buried. ${fmtSize(total)} that will not come back.` : 'nothing buried yet. it is only a matter of time.';
    $('#stones').innerHTML = list.map(g => {
      const when = new Date(g.at);
      const how = g.game === 'revolver' || !EPITAPH[g.game] ? (g.by ? `shot by ${esc(g.by)}` : 'shot at the table') : esc(EPITAPH[g.game]) + (g.how === 'gun' && g.game !== 'revolver' ? ', then the gun' : '');
      return `<article class="stone"><span class="rip">R.I.P.</span><h3 title="${esc(g.name)}">${esc(g.name)}</h3>
        <p class="stone-size">${fmtSize(g.size || 0)}</p><p class="stone-how">${how}</p>
        <p class="stone-date">${when.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}${g.result === 'wiped' ? ' &middot; wiped' : ''}</p></article>`;
    }).join('') || '<p class="stone-none">the ground is still soft.</p>';
    $('#grave').hidden = false;
  }
  $('#btnGrave').addEventListener('click', openGrave);
  $('#graveClose').addEventListener('click', () => { $('#grave').hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#grave').hidden) $('#grave').hidden = true; });

  async function deathScreen(e) {
    lastDeath = e;
    deathOpen = true;
    const el = $('#dead'), log = $('#deadLog'), title = $('#deadTitle');
    log.textContent = '';
    { const cv = $('#deadBurn'); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); }
    title.classList.remove('show', 'glitch');
    $('#deadClose').hidden = true;
    $('#lastWords').hidden = true;
    await wait(Scene.deathDelay || 180); // in 3D you first fall onto the table
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('on'));
    // behind a black screen the table need not be drawn
    setTimeout(() => { if (deathOpen && Scene.pause) Scene.pause(true); }, 400);
    const name = e.file ? e.file.name : 'your file';
    // typed at a steady pace in real time, however slowly the frames come
    const line = async (s, after = 420) => {
      const t0 = performance.now();
      let shown = 0;
      while (shown < s.length) {
        await wait(16);
        const n = Math.min(s.length, Math.floor((performance.now() - t0) / 16) + 1);
        if (n > shown) { log.textContent += s.slice(shown, n); shown = n; SFX.type(); }
      }
      log.textContent += '\n';
      await wait(after);
    };
    await wait(1500);
    const how = e.game ? ({
      dice: ['> the bone die rolls', '> skull', '> the gun: one round, one chamber'],
      cards: ['> a card turns over', '> death', '> the gun: one round, one chamber'],
      cups: [e.by && e.by !== ME ? `> ${nameOf(e.by)} served you a cup` : '> you drank', '> it was poisoned', '> your throat closes'],
      coin: ['> the coin is in the air', '> wrong', '> the last candle goes out'],
      rope: ['> a wrong letter', `> the word was "${e.secret}"`, '> the last knot'],
      wheel: ['> the wheel turns', '> black', '> the gun: one round, one chamber']
    })[e.game] : null;
    if (how) { for (const l of how) await line(l); }
    else {
      if (e.by && e.by !== ME) await line(`> ${nameOf(e.by)} aimed at you`);
      await line('> trigger pulled');
      await line(`> chamber ${mod7(cyl.pos) + 1}: live`);
    }
    if (e.file && e.file.blind) await line(`> breaking the seal${e.file.folder ? ' on ' + e.file.folder : ''}: it was ${name}`, 700);
    await line(`> deleting ${name}`, 200);
    const r = await destroyFile();
    if (r.result === 'deleted' || r.result === 'wiped') Scene.burnAlone($('#deadBurn'), e.file);
    const end = {
      deleted: `> done. ${name} is gone. it is not in the recycle bin.`,
      wiped: `> done. ${name} was emptied to 0 bytes.`,
      failed: `> it got away: ${r.detail}.`
    }[r.result] || '> done.';
    await line(end, 700);
    title.classList.add('show', 'glitch');
    SFX.glitch();
    await wait(900);
    askLastWords();
    await wait(700);
    $('#deadClose').hidden = false;
  }

  function askLastWords() {
    const me = mine();
    if (!me || me.lastWords || !deathOpen) return;
    const box = $('#lastWords'), input = $('#lwIn'), secs = $('#lwSecs'), note = $('#lwNote');
    box.hidden = false;
    input.disabled = false;
    input.value = '';
    note.textContent = 'press enter to say them.';
    input.focus();
    let left = 20;
    secs.textContent = left;
    const iv = setInterval(() => {
      left--;
      secs.textContent = Math.max(0, left);
      if (left <= 0 || !deathOpen || input.disabled) { clearInterval(iv); if (!input.disabled) { input.disabled = true; note.textContent = 'silence, then.'; } }
    }, 1000);
    input.onkeydown = ev => {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      send({ t: 'words', text });
      input.disabled = true;
      note.textContent = 'the table heard you.';
      clearInterval(iv);
    };
  }

  function closeDeath() {
    deathOpen = false;
    if (Scene.pause) Scene.pause(false);
    const el = $('#dead');
    el.classList.remove('on');
    setTimeout(() => { if (!deathOpen) el.hidden = true; }, 250);
  }

  /* ---------------- hold to pull ---------------- */
  const canPull = () => !!S && S.phase === 'turn' && S.turnId === ME && Date.now() > spinLock && !hold && needGrip !== 'regrip' && (!isGame() || !!gameMove());
  const gameMove = () => { if (!isGame()) return null; const c = House_.controls(S, sel); return c.verb ? c.move : null; };

  // your own breath: in the sights, or with your finger on the trigger
  function breathe() {
    const me = mine();
    SFX.panic(!!S && !!me && me.alive && (!!hold || (['turn', 'suspense'].includes(S.phase) && S.aimId === ME && S.turnId !== ME)));
  }
  function holdStart() {
    if (!canPull()) return;
    SFX.unlock();
    SFX.cockHalf();
    SFX.tension(true);
    hold = { t0: performance.now(), raf: 0 };
    holdingId = ME;
    send({ t: 'hold', on: true });
    document.body.classList.add('holding');
    document.body.classList.remove('can-aim');
    Scene.holdProgress(ME, 0);
    breathe();
    const step = () => {
      if (!hold) return;
      const p = Math.min(1, (performance.now() - hold.t0) / HOLD_MS);
      setHold(p);
      if (p >= 1) { fire(); return; }
      hold.raf = requestAnimationFrame(step);
    };
    step();
  }
  function setHold(p) {
    const ring = $('#trRing');
    if (ring) { ring.style.transition = 'none'; ring.style.strokeDashoffset = String(100 - p * 100); }
    cyl.api.hammer(p, 0);
    Scene.holdProgress(ME, p);
    document.body.style.setProperty('--squeeze', (p * 0.85).toFixed(3));
    SFX.tensionLevel(p);
  }
  function holdEnd(silent) {
    if (!hold) return;
    cancelAnimationFrame(hold.raf);
    hold = null;
    holdingId = null;
    SFX.tension(false);
    if (!silent) SFX.release();
    send({ t: 'hold', on: false });
    document.body.classList.remove('holding');
    document.body.style.removeProperty('--squeeze');
    document.body.classList.toggle('can-aim', canAimNow());
    const ring = $('#trRing');
    if (ring) { ring.style.transition = 'stroke-dashoffset .25s'; ring.style.strokeDashoffset = '100'; }
    cyl.api.hammer(0, 220);
    Scene.holdAnim(ME, false);
    breathe();
  }
  function fire() {
    cancelAnimationFrame(hold.raf);
    hold = null;
    SFX.tension(false);
    SFX.cockFull();
    document.body.classList.remove('holding');
    document.body.classList.add('suspense');
    document.body.style.removeProperty('--squeeze');
    if (isGame()) { const mv = gameMove(); if (mv) send({ t: 'play', move: mv }); }
    else send({ t: 'pull' });
  }

  const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  document.addEventListener('pointerdown', e => {
    SFX.unlock();
    if (e.button === 0 && e.target.closest('#trigger')) { e.preventDefault(); holdStart(); }
  });
  document.addEventListener('pointerup', () => holdEnd());
  document.addEventListener('pointercancel', () => holdEnd());
  window.addEventListener('blur', () => holdEnd());
  document.addEventListener('keydown', e => {
    if (typing(e)) return;
    if (e.code === 'Space' && canPull()) { e.preventDefault(); if (!e.repeat) holdStart(); return; }
    // the rope: on your turn the letters are guesses, not drinks and drags
    if (isGame() && S.table.game === 'rope' && myTurnNow() && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[a-z]$/i.test(e.key)) {
      const c = e.key.toLowerCase();
      if (!S.table.guessed.includes(c)) { SFX.key(); send({ t: 'play', move: { a: 'guess', letter: c } }); }
      return;
    }
    if (e.key === 'Escape') { closeWhispers(); $('#keys').hidden = true; $('#sound').hidden = true; if (mirrorOpen) openMirror(false); }
    if (S && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[ds]$/i.test(e.key)) { doAct(e.key.toLowerCase() === 'd' ? 'drink' : 'smoke'); return; }
    if (S && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[0-9]$/.test(e.key)) {
      sendWhisper(e.key === '0' ? 9 : Number(e.key) - 1);
    }
  });
  document.addEventListener('keyup', e => { if (e.code === 'Space' && hold) { e.preventDefault(); holdEnd(); } });

  /* ---------------- your face, your habits ---------------- */
  const FACES = [['grin', 'the grin', 'plaster. a cigarette in its teeth.'], ['smiler', 'the smiler', 'it has not stopped smiling.'],
    ['officer', 'the officer', 'stitched leather, a gas mask, a cap.'], ['plague', 'the doctor', 'a beak, a hat, a crow.'],
    ['gp5', 'the gas mask', 'grey rubber and a hose.'], ['sack', 'the sack', 'the mouth sewn shut.'],
    ['bandage', 'the wrapped', 'gauze. one eye left.'], ['porcelain', 'the doll', 'cracked porcelain.'],
    ['mourner', 'the mourner', 'grey hair. eyes cried raw.'], ['inmate', 'the inmate', 'shaved, bruised, no sleep.'],
    ['boy', 'the boy', 'nineteen. he wants to go home.'], ['father', 'the father', 'stubble. a ring. red eyes.']];
  const COAT_LIST = [[null, 'its own'], ['ash', '#2a2724'], ['oxblood', '#4a1517'], ['olive', '#3c3d29'], ['rust', '#4a2a18'], ['bone', '#7d776c'], ['night', '#1a1d29']];
  const HABITS = [['none', 'nothing'], ['smoke', 'cigarettes'], ['drink', 'vodka'], ['both', 'both']];
  let myLook = (() => { try { return JSON.parse(localStorage.getItem('df_look')); } catch { return null; } })();
  if (!myLook || !FACES.some(f => f[0] === myLook.mask)) {
    myLook = { mask: pick(FACES)[0], coat: null, habit: pick(['smoke', 'drink', 'both', 'none']) };
    localStorage.setItem('df_look', JSON.stringify(myLook));
  }
  let mirrorOpen = false;
  const faceLink = () => Scene.mirror ? `<p class="face-line">you are ${esc((FACES.find(f => f[0] === myLook.mask) || FACES[0])[1])}. <button type="button" class="link" data-act="mirror">change your face</button></p>` : '';
  const canDress = () => !!S && !!mine() && (S.phase === 'lobby' || S.phase === 'over');
  function setLook(patch) {
    myLook = { ...myLook, ...patch };
    localStorage.setItem('df_look', JSON.stringify(myLook));
    send({ t: 'look', look: myLook });
    SFX.key();
    renderMirror();
  }
  function renderMirror() {
    setHTML($('#mrFaces'), FACES.map(([k, n, d]) => `<button type="button" class="mr-face${myLook.mask === k ? ' on' : ''}" data-act="face" data-v="${k}"><b>${n}</b><span>${d}</span></button>`).join(''));
    setHTML($('#mrCoats'), COAT_LIST.map(([k, c]) => `<button type="button" class="mr-coat${k ? '' : ' own'}${(myLook.coat || null) === k ? ' on' : ''}" data-act="coat" data-v="${k || ''}" title="${k || 'its own'}" aria-label="coat: ${k || 'its own'}"${k ? ` style="background:${c}"` : ''}></button>`).join(''));
    setHTML($('#mrHabit'), HABITS.map(([k, n]) => `<button type="button" class="${myLook.habit === k ? 'on' : ''}" data-act="habit" data-v="${k}">${n}</button>`).join(''));
  }
  function openMirror(on) {
    mirrorOpen = !!on && canDress();
    $('#mirror').hidden = !mirrorOpen;
    document.body.classList.toggle('dressing', mirrorOpen);
    Scene.mirror && Scene.mirror(mirrorOpen);
    if (mirrorOpen) renderMirror();
  }
  // the top bar shows what your free hand can do, and the mirror between games
  function habitBar() {
    const me = mine(), hab = me && Scene.habit ? Scene.habit(ME) : null;
    const alive = me && me.fate !== 'shot' && me.fate !== 'fled';
    $('#btnMirror').hidden = !canDress();
    $('#btnDrink').hidden = !(alive && (hab === 'drink' || hab === 'both'));
    $('#btnSmoke').hidden = !(alive && (hab === 'smoke' || hab === 'both'));
    if (mirrorOpen && !canDress()) openMirror(false);
  }
  let lastAct = 0;
  function doAct(kind) {
    if (!S || !mine() || Date.now() - lastAct < 2600 || mirrorOpen) return;
    if (Scene.act && Scene.act(ME, kind)) { lastAct = Date.now(); send({ t: 'act', what: kind }); }
  }
  $('#btnMirror').addEventListener('click', () => { SFX.unlock(); openMirror(!mirrorOpen); });
  $('#btnKeys').addEventListener('click', e => { e.stopPropagation(); $('#keys').hidden = !$('#keys').hidden; });
  document.addEventListener('click', e => { if (!e.target.closest('#keys, #btnKeys')) $('#keys').hidden = true; });
  $('#mrClose').addEventListener('click', () => openMirror(false));
  $('#btnDrink').addEventListener('click', () => doAct('drink'));
  $('#btnSmoke').addEventListener('click', () => doAct('smoke'));

  /* ---------------- whispers ---------------- */
  let lastWhisper = 0;
  function sendWhisper(i) {
    if (Date.now() - lastWhisper < 2200) return;
    lastWhisper = Date.now();
    send({ t: 'whisper', i });
    closeWhispers();
  }
  function closeWhispers() { $('#wmenu').hidden = true; }
  $('#wmenu').innerHTML = WHISPERS.map((w, i) => `<button type="button" data-act="whisper" data-i="${i}"><kbd>${(i + 1) % 10}</kbd>${esc(w)}</button>`).join('');
  $('#btnWhisper').addEventListener('click', e => { e.stopPropagation(); $('#wmenu').hidden = !$('#wmenu').hidden; });
  document.addEventListener('click', e => { if (!e.target.closest('#wmenu, #btnWhisper')) closeWhispers(); });

  /* ---------------- buttons ---------------- */
  document.addEventListener('click', e => {
    const seat = e.target.closest('[data-aimable]');
    if (seat && canAimNow()) {
      const id = seat.dataset.id;
      send({ t: 'aim', target: S.aimId === id && id !== ME ? ME : id });
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    SFX.unlock();
    switch (b.dataset.act) {
      case 'pick': pickFile(); break;
      case 'random': pickRandom(); break;
      case 'arm': armFile(); break;
      case 'disarm':
        fileHandle = null; pendingArm = null; gripHandle = null; needGrip = null; restoreTried = false;
        if (NATIVE) NATIVE.disarm(); else idb.del(token);
        send({ t: 'disarm' });
        break;
      case 'regrip': regrip(); break;
      case 'sit': send({ t: 'sit' }); break;
      case 'start': send({ t: 'start' }); break;
      case 'spin': if (canPull()) send({ t: 'spin' }); break;
      case 'play': {
        if (!myTurnNow() || hold) break;
        try { send({ t: 'play', move: JSON.parse(b.dataset.move) }); SFX.key(); } catch { /* */ }
        break;
      }
      case 'sel': {
        if (!myTurnNow() || hold) break;
        const k = b.dataset.k, v = b.dataset.v;
        sel[k] = k === 'cup' ? Number(v) : v || null;
        SFX.key();
        if (k === 'cup' && Scene.pickCup) Scene.pickCup(sel.cup);
        render();
        break;
      }
      case 'aim': if (myTurnNow() && !hold) send({ t: 'aim', target: b.dataset.id }); break;
      case 'haunt': send({ t: 'haunt' }); break;
      case 'whisper': sendWhisper(Number(b.dataset.i)); break;
      case 'again': send({ t: 'again' }); break;
      case 'leave': leaveTable(); break;
      case 'set': {
        const k = b.dataset.k;
        SFX.key();
        send({ t: 'settings', [k]: k === 'mode' || k === 'map' || k === 'game' ? b.dataset.v : Number(b.dataset.v) });
        if (k === 'game') localStorage.setItem('df_game', b.dataset.v);
        if (k === 'map') localStorage.setItem('df_map', b.dataset.v);
        break;
      }
      case 'face': setLook({ mask: b.dataset.v }); break;
      case 'mirror': openMirror(true); break;
      case 'coat': setLook({ coat: b.dataset.v || null }); break;
      case 'habit': setLook({ habit: b.dataset.v }); break;
    }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-solve]');
    if (!f) return;
    e.preventDefault();
    const w = ($('#solveIn') || {}).value || '';
    if (w.trim() && myTurnNow()) send({ t: 'play', move: { a: 'solve', word: w.trim() } });
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'consent') { consent = e.target.checked; SFX.key(); render(); }
  });

  // drop a file anywhere. Always swallow file drops so a stray drop never navigates away (and loses your handle).
  const canDrop = () => CAN_STAKE && S && S.phase === 'lobby' && mine() && !mine().armed;
  window.addEventListener('dragover', e => {
    if (![...(e.dataTransfer && e.dataTransfer.types || [])].includes('Files')) return;
    e.preventDefault();
    $('#actA').classList.toggle('dropping', !!canDrop());
  });
  window.addEventListener('dragleave', e => { if (!e.relatedTarget) $('#actA').classList.remove('dropping'); });
  window.addEventListener('drop', e => {
    if (![...(e.dataTransfer && e.dataTransfer.types || [])].includes('Files')) return;
    e.preventDefault();
    $('#actA').classList.remove('dropping');
    if (!canDrop()) return;
    if (NATIVE) {
      const file = e.dataTransfer.files[0];
      if (file) NATIVE.takeDropped(file).then(f => f && stageNative(f)).catch(err => toast(cleanErr(err)));
      return;
    }
    const item = [...e.dataTransfer.items].find(i => i.kind === 'file');
    if (!item || typeof item.getAsFileSystemHandle !== 'function') return;
    item.getAsFileSystemHandle().then(takePicked).catch(() => toast('That file could not be opened.'));
  });

  function leaveTable() {
    const me = mine();
    if (S && me && me.alive && IN_GAME.includes(S.phase) && !confirm('Leave in the middle of a game? The table will see that you ran.')) return;
    send({ t: 'leave' });
  }

  $('#btnLeave').addEventListener('click', leaveTable);
  $('#btnCopy').addEventListener('click', async () => {
    if (!S) return;
    const web = publicUrl || (WEB ? location.origin : '');
    const text = `DEAD FILE table ${S.code}. open the game and type ${S.code}` + (web ? `, or play in chrome: ${web}/?t=${S.code}` : '.');
    const b = $('#btnCopy');
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = 'copied';
      setTimeout(() => { b.textContent = 'copy invite link'; }, 1600);
    } catch { toast(text); }
  });
  const muteIcon = () => { $('#btnMute').innerHTML = SFX.muted ? ICON_OFF : ICON_ON; };
  $('#btnMute').addEventListener('click', () => { SFX.unlock(); SFX.setMuted(!SFX.muted); muteIcon(); if (!$('#sound').hidden) renderSound(); });
  const voiceLabel = () => { const b = $('#btnVoice'); b.hidden = !Voice.available; b.textContent = `narrator ${Voice.on ? 'on' : 'off'}`; };
  // gore: full shows the head open; off keeps the blood but not what is inside
  const goreOn = () => { try { return localStorage.getItem('df_gore') !== 'off'; } catch { return true; } };
  const goreLabel = () => { $('#btnGore').textContent = `gore ${goreOn() ? 'full' : 'less'}`; };
  $('#btnGore').addEventListener('click', () => { try { localStorage.setItem('df_gore', goreOn() ? 'off' : 'on'); } catch {} goreLabel(); });
  goreLabel();
  $('#btnVoice').addEventListener('click', () => { Voice.on = !Voice.on; voiceLabel(); if (Voice.on) Voice.say('I am watching.'); });
  $('#deadClose').addEventListener('click', closeDeath);
  $('#deadGrip').addEventListener('click', regrip);

  /* ---------------- screens ---------------- */
  function showTitle() {
    if (mirrorOpen) openMirror(false);
    $('#title').hidden = false;
    if (Scene.attract) { document.body.classList.add('attract'); Scene.attract($('#titleBg'), localStorage.getItem('df_map') || 'cellar'); }
    $('#table').hidden = true;
    document.body.dataset.phase = 'title';
    document.body.classList.remove('suspense', 'targeted', 'can-aim');
    document.body.style.setProperty('--danger', '0');
    SFX.heart(0);
    titleNote();
    appetite();
  }
  function enterTable() {
    if (Scene.attract) { Scene.attract(null); document.body.classList.remove('attract'); }
    $('#title').hidden = true;
    $('#table').hidden = false;
    $('#log').innerHTML = '';
    addLog(`you sat down at table ${S.code}.`);
    if (WEB) history.replaceState(null, '', `/?t=${S.code}`);
    SFX.droneOn(0.05);
  }

  /* ---------------- title ---------------- */
  const nameIn = $('#name'), codeIn = $('#code');
  nameIn.value = localStorage.getItem('df_name') || '';
  const urlCode = (new URLSearchParams(location.search).get('t') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  if (urlCode) {
    codeIn.value = urlCode;
    $('#btnJoin').classList.add('btn-primary');
    $('#btnCreate').classList.remove('btn-primary');
    $('#btnCreate').classList.add('btn-ghost');
    $('#btnJoin').textContent = `Join ${urlCode}`;
  }

  const tc = { pos: 3, api: null, st: ['loaded', 'empty', 'empty', 'empty', 'empty', 'empty', 'empty'] };
  function titleTick() {
    tc.pos++;
    tc.api.rotate(tc.pos, 260);
    tc.api.states(tc.st, mod7(tc.pos));
  }
  nameIn.addEventListener('input', () => { SFX.unlock(); SFX.key(); titleTick(); });
  codeIn.addEventListener('input', () => {
    codeIn.value = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    SFX.unlock(); SFX.key(); titleTick();
  });
  [nameIn, codeIn].forEach(i => i.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); go(codeIn.value.trim() ? 'join' : 'create'); }
  }));
  $('#btnCreate').addEventListener('click', () => go('create'));
  $('#btnJoin').addEventListener('click', () => go('join'));
  $('#btnSolo').addEventListener('click', () => go('solo'));

  function tryJoin() {
    if (!pendingJoin || !connected) return;
    if (S && S.code === pendingJoin) { pendingJoin = null; return; }
    if (!nameIn.value.trim()) { nameIn.focus(); toast(`Type your name, then join ${pendingJoin}.`); pendingJoin = null; return; }
    pendingJoin = null;
    go('join');
  }
  if (NATIVE) {
    NATIVE.onJoin(code => {
      code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      if (code.length !== 4) return;
      codeIn.value = code;
      pendingJoin = code;
      tryJoin();
    });
    if (NATIVE.version) $('#build').textContent = `dead file ${NATIVE.version}`;
    const term = $('#termDesktop');
    term.innerHTML = '<b>Only it</b><span>The game can touch one file: the one you choose. Nothing else on your computer.</span>';
  }

  function go(kind) {
    SFX.unlock();
    if (!disclaimerAccepted()) { showDisclaimer(); return; }
    const name = nameIn.value.trim();
    if (!name) { nameIn.focus(); toast('Your name first. The table wants to know who it is shooting.'); return; }
    localStorage.setItem('df_name', name);
    const code = codeIn.value.trim();
    if (kind === 'join' && code.length < 4) { codeIn.focus(); toast('A table code has 4 characters.'); return; }
    if (kind === 'solo' && !CAN_STAKE) { toast('Solo needs a file to bet. Use the desktop game, or Chrome or Edge on a computer.'); return; }
    if (!ws || ws.readyState !== 1) { toast('Still connecting to the table server…'); return; }
    tc.pos += 14 + Math.floor(Math.random() * 7);
    tc.api.rotate(tc.pos, 900, 'cubic-bezier(.15,.6,.2,1)');
    SFX.spin(0.9, 10);
    const map = localStorage.getItem('df_map') || 'cellar';
    const game = localStorage.getItem('df_game') || 'revolver';
    send(kind === 'create' ? { t: 'create', name, capable: CAN_STAKE, look: myLook, map, game }
      : kind === 'solo' ? { t: 'solo', name, capable: CAN_STAKE, bots: 2, look: myLook, map, game }
      : { t: 'join', name, code, capable: CAN_STAKE, look: myLook });
  }

  /* ---------------- sound ---------------- */
  const SOUND = [['master', 'everything'], ['fx', 'gun and effects'], ['voice', 'the people'], ['room', 'the room'], ['narrator', 'the narrator']];
  function renderSound() {
    setHTML($('#sndRows'), SOUND.map(([k, label]) => {
      const v = Math.round((SFX.volume(k) ?? 1) * 100);
      return `<label class="snd-row"><span>${label}</span><input type="range" min="0" max="100" step="1" value="${v}" data-vol="${k}" style="--v:${v}%" aria-label="${label} volume"><b>${v}</b></label>`;
    }).join(''));
    $('#sndMute').textContent = SFX.muted ? 'sound is off. turn it on' : 'turn all sound off';
  }
  function openSound(on, anchor) {
    const p = $('#sound');
    p.hidden = !on;
    if (!on) return;
    renderSound();
    const r = anchor.getBoundingClientRect();
    p.style.left = `${Math.max(12, Math.min(innerWidth - p.offsetWidth - 12, r.right - p.offsetWidth))}px`;
    const top = r.top > innerHeight / 2 ? r.top - p.offsetHeight - 8 : r.bottom + 8;
    p.style.top = `${Math.max(12, Math.min(innerHeight - p.offsetHeight - 12, top))}px`; // always fully on screen
  }
  for (const id of ['#btnSound', '#btnSound2']) $(id).addEventListener('click', e => { e.stopPropagation(); SFX.unlock(); openSound($('#sound').hidden, e.currentTarget); });
  document.addEventListener('click', e => { if (!e.target.closest('#sound, #btnSound, #btnSound2')) $('#sound').hidden = true; });
  document.addEventListener('input', e => {
    const k = e.target.dataset && e.target.dataset.vol;
    if (!k) return;
    SFX.unlock();
    SFX.setVolume(k, e.target.value / 100);
    e.target.nextElementSibling.textContent = e.target.value;
    e.target.style.setProperty('--v', e.target.value + '%');
  });
  // let go of a slider: hear what it sounds like now
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.vol;
    if (!k) return;
    if (k === 'voice') SFX.voice('gasp', { f0: 120 });
    else if (k === 'narrator') Voice.say('Like this.', { urgent: true });
    else if (k === 'room') SFX.knock();
    else SFX.revolverCock(0.6);
  });
  $('#sndMute').addEventListener('click', () => { SFX.unlock(); SFX.setMuted(!SFX.muted); muteIcon(); renderSound(); });

  /* ---------------- graphics ---------------- */
  const gfxLabel = () => { $('#btnGfx').textContent = `graphics: ${localStorage.getItem('df_gfx') === 'low' ? 'low' : 'high'}`; };
  $('#btnGfx').hidden = !Scene.is3D;
  gfxLabel();
  // the renderer is built once, so the page starts again with the new setting
  $('#btnGfx').addEventListener('click', () => { localStorage.setItem('df_gfx', localStorage.getItem('df_gfx') === 'low' ? 'high' : 'low'); location.reload(); });

  /* ---------------- disclaimer ---------------- */
  const disclaimerAccepted = () => localStorage.getItem('df_disclaimer') === '1';
  function showDisclaimer() { $('#disclaimer').hidden = false; $('#dcAccept').focus(); }
  $('#dcAccept').addEventListener('click', () => {
    SFX.unlock();
    localStorage.setItem('df_disclaimer', '1');
    $('#disclaimer').hidden = true;
    nameIn.focus();
  });
  $('#dcLeave').addEventListener('click', () => {
    if (NATIVE) window.close();
    else location.href = 'about:blank';
  });
  $('#dcShow').addEventListener('click', showDisclaimer);
  if (!disclaimerAccepted()) showDisclaimer();

  /* ---------------- clock ---------------- */
  let lastSec = null;
  function frame() {
    requestAnimationFrame(frame);
    if (!S || S.phase !== 'turn' || !S.deadline) { lastSec = null; return; }
    const total = S.settings.turnSec * 1000;
    const left = Math.max(0, S.deadline - (Date.now() + skew));
    const f = Math.min(1, left / total).toFixed(4);
    for (const i of $$('.seat.is-turn .timer i')) i.style.transform = `scaleX(${f})`;
    Scene.timer(+f);
    const mc = $('#myClock');
    if (mc) mc.style.transform = `scaleX(${f})`;
    const sec = Math.ceil(left / 1000);
    const ms = $('#mySecs');
    if (ms) ms.textContent = sec + 's';
    if (sec !== lastSec) {
      if (lastSec !== null && sec <= 5 && sec > 0) SFX.tick(S.turnId === ME ? 0.5 : 0.16);
      lastSec = sec;
    }
  }

  /* ---------------- start ---------------- */
  (function grain() {
    const c = document.createElement('canvas');
    c.width = c.height = 180;
    const g = c.getContext('2d');
    const img = g.createImageData(180, 180);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    $('#grain').style.backgroundImage = `url(${c.toDataURL()})`;
  })();

  cyl.api = makeCylinder($('#cylWrap'), 'tb');
  Scene.mount($('#scene'));
  document.body.classList.toggle('three', !!Scene.is3D);
  cylDraw();
  tc.api = makeCylinder($('#titleCyl'), 'tt');
  tc.api.idle(false);
  tc.api.rotate(tc.pos, 0);
  tc.api.states(tc.st, mod7(tc.pos));
  SFX.onBeat(() => {
    retrigger($('.vignette'), 'beat', 600);
    if (!S) return;
    if (S.phase === 'suspense') cyl.api.pulse();
    // when the odds are bad the light can not hold steady
    if (['turn', 'suspense'].includes(S.phase) && risk() >= 0.4 && Math.random() < 0.22) retrigger(document.body, 'flicker', 520);
  });
  muteIcon();
  voiceLabel();
  showTitle();
  connect();
  requestAnimationFrame(frame);

  // a small door for testing and for the curious: it can only send what the page itself can send
  window.DEADFILE = { send, get state() { return S; }, get me() { return ME; } };
})();
