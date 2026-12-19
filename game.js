'use strict';
/*
  DEAD FILE: the rules of the table.
  No sockets, no files, no network here: the cloud server (cloud/worker.js) and the local test server
  (server.js) both feed connections into one hub created by createHub().
  Only this code knows where the rounds sit, so no player's game can peek or cheat.
  A player's file never reaches it: only its name, size and age do.
*/
const { randInt, randHex, randToken, sha256hex: sha } = require('./util');
const modes = require('./modes');

const CHAMBERS = 7;
const MAX_SEATS = 4;
const MAX_MEMBERS = 16;
const MAX_TABLES = 500;
const WHISPERS = 10; // the lines themselves live in the game
// solo: the strangers at your table. Their files are made up; yours is not.
const BOT_NAMES = ['hollow', 'the clerk', 'mother', 'patient 23', 'no face', 'the widow', 'number nine', 'the quiet one', 'grandfather', 'the boy'];
const BOT_FILES = [
  ['wedding_video_2011.mp4', 1.9e9], ['dad_voicemail_last.m4a', 2.4e6], ['last_photo_of_us.jpg', 4.1e6], ['diary_2016-2019.pdf', 8.8e6],
  ['thesis_v9_FINAL_final.docx', 1.2e6], ['evidence.zip', 3.3e8], ['baby_ultrasound.png', 9e5], ['seed_phrase.txt', 212],
  ['mom_recipes_scanned.pdf', 5.4e7], ['letters_never_sent.txt', 4.2e4], ['novel_draft_ch1-31.docx', 2.6e6], ['minecraft_world_2014', 7.7e8],
  ['grandma_80th_bday.mov', 1.1e9], ['passwords_old.xlsx', 1.9e4], ['apology.txt', 1.7e3]
];
const BOT_WORDS = ['i can still hear it clicking', 'tell them i tried', 'it was the only copy', 'do not look at my screen', 'you are next',
  'it is cold under the table', 'i never backed it up', 'wake me up', 'keep pulling', 'it does not hurt. it just stops'];
const pick = a => a[randInt(a.length)];
// what a player looks like and where the table stands: only these names exist, anything else is dropped
const FACES = ['grin', 'smiler', 'officer', 'plague', 'gp5', 'sack', 'bandage', 'porcelain', 'mourner', 'inmate', 'boy', 'father'];
const COATS = ['ash', 'oxblood', 'olive', 'rust', 'bone', 'night'];
const HABITS = ['none', 'smoke', 'drink', 'both'];
const MAPS = ['cellar', 'cold', 'motel', 'chapel', 'ward', 'woods'];
function cleanLook(l) {
  if (!l || typeof l !== 'object') return null;
  const one = (v, list) => (list.includes(v) ? v : null);
  const out = { mask: one(l.mask, FACES), coat: one(l.coat, COATS), habit: one(l.habit, HABITS) };
  return out.mask || out.coat || out.habit ? out : null;
}

const T = {
  load: 3400,       // the rounds go in and the cylinder spins before a round's first turn
  click: 2000,      // after an empty chamber, before the gun moves on
  bang: 8500,       // after a shot, before a reload or the end (time for last words)
  spin: 2400,       // a player spun the cylinder
  grace: 20000,     // a dropped connection keeps its seat this long
  deleteWait: 30000, // the table waits this long for a dead player's file to go
  exec: { gun: 4200, poison: 4600, rope: 4800 } // the loser of a game of chance takes this long to die
};

/**
 * @param {object} o
 * @param {number} [o.scale]       clock multiplier (tests run fast)
 * @param {object} [o.stats]       { files, bytes } eaten so far
 * @param {function} [o.saveStats] called with the stats after each kill
 * @param {function} [o.log]
 * @param {string} [o.downloadUrl] where the desktop game can be downloaded
 */
function createHub(o = {}) {
  const SCALE = Number(o.scale) || 1;
  const ms = n => Math.max(0, Math.round(n * SCALE));
  const log = o.log || (() => {});
  const saveStats = o.saveStats || (() => {});
  const stats = { files: 0, bytes: 0, ...(o.stats || {}) };
  let publicUrl = o.publicUrl || null;
  let downloadUrl = o.downloadUrl || null;

  const rooms = new Map();    // code -> room
  const sessions = new Map(); // token -> member

  function makeCode() {
    const A = 'ACDEFHJKLMNPRTUVWXY34679';
    for (;;) {
      let c = '';
      for (let i = 0; i < 4; i++) c += A[randInt(A.length)];
      if (!rooms.has(c)) return c;
    }
  }

  const strip = s => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, '');
  const cleanName = s => strip(s).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18) || 'stranger';
  const cleanFile = s => strip(s).trim().slice(0, 140) || 'unnamed file';

  const seated = room => room.members.filter(m => m.role === 'player').sort((a, b) => a.seat - b.seat);
  const livePlayers = room => seated(room).filter(m => m.alive);
  const member = (room, id) => room.members.find(m => m.id === id);
  const inGame = room => ['loading', 'turn', 'suspense', 'aftermath'].includes(room.phase);

  function freeSeat(room) {
    const used = new Set(seated(room).map(m => m.seat));
    for (let i = 0; i < MAX_SEATS; i++) if (!used.has(i)) return i;
    return -1;
  }

  function nextAlive(room, fromId) {
    const ps = seated(room);
    const i = ps.findIndex(m => m.id === fromId);
    for (let k = 1; k <= ps.length; k++) {
      const c = ps[(i + k + ps.length) % ps.length];
      if (c && c.alive) return c;
    }
    return null;
  }

  // the next one alive going round the table one way or the other (the wheel can reverse it)
  function nextAliveDir(room, fromId, dir = 1) {
    const ps = seated(room), n = ps.length;
    const i = ps.findIndex(m => m.id === fromId);
    for (let k = 1; k <= n; k++) {
      const c = ps[(((i + dir * k) % n) + n) % n];
      if (c && c.alive) return c;
    }
    return null;
  }

  function newRoom() {
    const room = {
      code: makeCode(), members: [], hostId: null, phase: 'lobby',
      settings: { mode: 'one', turnSec: 20, spins: 1, rounds: 1, betrayals: 1, map: 'cellar', game: 'revolver', deck: 12, cups: 7, lives: 2, knots: 7, passes: 1 },
      round: 0, turnId: null, aimId: null, mustSelf: false, deadline: null, gun: null, table: null, winners: null, spunThisTurn: false,
      timers: new Set(), turnTimer: null, epoch: 0, dead: false, solo: false
    };
    rooms.set(room.code, room);
    return room;
  }

  function newMember(room, name, role, capable) {
    const m = {
      id: randHex(5),
      token: room.code + '.' + randToken(18),
      room, name, role, capable, seat: -1,
      conn: null, connected: false, dropTimer: null, gone: false,
      armed: false, file: null, alive: false, fate: null, deleteState: null, deleteDetail: null, deleteSeq: 0,
      spins: 0, betrayals: 0, passes: 0, haunts: 0, lastWords: null, holding: false, whisperAt: 0, actAt: 0, bot: false, look: null, how: null
    };
    if (role === 'player') m.seat = freeSeat(room);
    room.members.push(m);
    sessions.set(m.token, m);
    return m;
  }

  // a file the gun chose blind stays sealed, even from its owner, until it dies or the game ends
  function shownFile(room, m) {
    const f = m.file;
    if (!f || !f.blind || m.fate === 'shot' || room.phase === 'over') return f;
    return { name: null, size: null, modified: null, blind: true, folder: f.folder };
  }

  function send(conn, obj) {
    if (!conn) return;
    try { if (conn.sock.isOpen()) conn.sock.send(JSON.stringify(obj)); } catch { /* closing */ }
  }

  function snapshot(room) {
    const g = room.gun;
    return {
      code: room.code, phase: room.phase, hostId: room.hostId, settings: room.settings, round: room.round,
      turnId: room.turnId, aimId: room.aimId, mustSelf: room.mustSelf,
      deadline: room.deadline, now: Date.now(), spun: room.spunThisTurn,
      gun: g ? { pulls: g.pulls, seal: g.seal, rounds: g.rounds } : null,
      table: modes.view(room.table), risk: modes.risk(room.table, room.turnId), exec: room.exec || null,
      winners: room.winners, publicUrl, downloadUrl, stats, solo: room.solo,
      players: seated(room).map(m => ({
        id: m.id, name: m.name, seat: m.seat, armed: m.armed, file: shownFile(room, m), alive: m.alive, fate: m.fate, bot: m.bot, look: m.look,
        deleteState: m.deleteState, deleteDetail: m.deleteDetail, spins: m.spins, betrayals: m.betrayals, passes: m.passes, haunts: m.haunts, how: m.how,
        lastWords: m.lastWords, connected: m.connected, holding: m.holding, gone: m.gone
      })),
      witnesses: room.members.filter(m => m.role === 'witness' && !m.gone).map(m => ({ id: m.id, name: m.name, connected: m.connected, capable: m.capable }))
    };
  }

  function broadcastState(room) {
    if (room.dead) return;
    const s = snapshot(room);
    for (const m of room.members) if (m.conn) send(m.conn, { t: 'state', s, me: m.id });
  }

  function event(room, e, exceptId) {
    if (room.dead) return;
    e.at = Date.now();
    for (const m of room.members) if (m.conn && m.id !== exceptId) send(m.conn, { t: 'ev', e });
  }

  // A timer that dies with the game it was set in.
  function later(room, delay, fn) {
    const epoch = room.epoch;
    const h = setTimeout(() => {
      room.timers.delete(h);
      if (room.dead || room.epoch !== epoch) return;
      fn();
    }, ms(delay));
    room.timers.add(h);
    return h;
  }

  function destroyRoom(room) {
    room.dead = true;
    clearTimeout(room.turnTimer);
    for (const h of room.timers) clearTimeout(h);
    for (const m of room.members) { clearTimeout(m.dropTimer); sessions.delete(m.token); }
    rooms.delete(room.code);
  }

  function maybeDestroy(room) {
    if (room.members.every(m => m.bot || m.gone || (!m.connected && !m.dropTimer))) destroyRoom(room);
  }

  function reassignHost(room) {
    const ok = m => !m.bot && !m.gone && m.connected;
    if (member(room, room.hostId) && ok(member(room, room.hostId))) return;
    const h = room.members.find(m => ok(m) && m.role === 'player') || room.members.find(ok);
    room.hostId = h ? h.id : null;
  }

  /* ---------------- the strangers (solo) ---------------- */

  function fakeFile(room) {
    const used = new Set(seated(room).map(m => m.file && m.file.name));
    const [name, size] = pick(BOT_FILES.filter(f => !used.has(f[0])));
    return { name, size: Math.round(size * (0.8 + randInt(40) / 100)), modified: Date.now() - (1 + randInt(3000)) * 86400000 };
  }
  function setBots(room, n) {
    const bots = () => seated(room).filter(m => m.bot);
    while (bots().length > n) { const b = bots().pop(); room.members = room.members.filter(x => x !== b); }
    while (bots().length < n && freeSeat(room) >= 0) {
      const taken = new Set(room.members.map(m => m.name));
      const b = newMember(room, pick(BOT_NAMES.filter(x => !taken.has(x))), 'player', true);
      sessions.delete(b.token); // nobody can ever speak as a stranger
      b.bot = true; b.connected = true; b.armed = true; b.file = fakeFile(room);
      b.look = botLook(room, b);
    }
    room.settings.bots = n;
  }
  // a stranger never wears a face someone else at the table already wears
  function botLook(room, b) {
    const worn = new Set(room.members.filter(m => m !== b && m.look && m.look.mask).map(m => m.look.mask));
    const free = FACES.filter(f => !worn.has(f));
    return { mask: pick(free.length ? free : FACES), coat: pick(COATS), habit: pick(['smoke', 'drink', 'both', 'both', 'none']) };
  }
  const botsTurn = (room, b) => room.phase === 'turn' && room.turnId === b.id && b.alive;

  // a stranger has the gun: it hesitates, sometimes spins, sometimes turns it on someone (you, more often than not)
  function botTurn(room, b) {
    const f = Math.min(1, room.settings.turnSec / 20);
    later(room, (1500 + randInt(3500)) * f, () => {
      if (!botsTurn(room, b)) return;
      if (b.spins > 0 && !room.spunThisTurn && randInt(100) < 28) {
        doSpin(room, b);
        later(room, T.spin + (800 + randInt(1600)) * f, () => botAim(room, b, f));
      } else botAim(room, b, f);
    });
  }
  function botAim(room, b, f) {
    if (!botsTurn(room, b)) return;
    const others = livePlayers(room).filter(p => p !== b);
    let wait = 600 + randInt(1200);
    if (!room.mustSelf && b.betrayals > 0 && others.length && randInt(100) < 35) {
      const people = others.filter(p => !p.bot);
      const t = people.length && randInt(100) < 60 ? pick(people) : pick(others);
      room.aimId = t.id;
      event(room, { k: 'aim', id: b.id, target: t.id });
      broadcastState(room);
      wait = 1600 + randInt(2200); // long enough to look down the barrel
    }
    later(room, wait * f, () => {
      if (!botsTurn(room, b)) return;
      b.holding = true;
      event(room, { k: 'hold', id: b.id, on: true });
      later(room, (900 + randInt(1800)) * f, () => { if (botsTurn(room, b)) doPull(room, b, false); });
    });
  }
  // while you hold the gun the strangers are not quiet, and their ghosts come back for you
  function botChatter(room, p) {
    const live = seated(room).filter(m => m.bot && m.alive);
    if (live.length && randInt(100) < 45) {
      const w = pick(live);
      later(room, 1500 + randInt(4000), () => {
        if (room.phase === 'turn' && room.turnId === p.id && w.alive) event(room, { k: 'whisper', id: w.id, name: w.name, i: randInt(WHISPERS) });
      });
    }
    const ghosts = seated(room).filter(m => m.bot && m.fate === 'shot' && m.haunts > 0);
    if (ghosts.length && randInt(100) < 55) {
      const g = pick(ghosts);
      later(room, 2500 + randInt(4000), () => {
        if (!['turn', 'suspense'].includes(room.phase) || room.turnId !== p.id || g.haunts <= 0) return;
        g.haunts--;
        event(room, { k: 'haunt', id: g.id, target: p.id });
        broadcastState(room);
      });
    }
  }
  function botDies(room, b) {
    const seq = b.deleteSeq;
    later(room, 1100 + randInt(900), () => {
      if (b.deleteSeq !== seq || b.deleteState !== 'pending') return;
      b.deleteState = 'deleted';
      b.armed = false;
      event(room, { k: 'gone', id: b.id, result: 'deleted' });
      broadcastState(room);
    });
    later(room, 3200 + randInt(2500), () => {
      if (b.lastWords || b.fate !== 'shot') return;
      b.lastWords = pick(BOT_WORDS);
      event(room, { k: 'words', id: b.id, text: b.lastWords });
      broadcastState(room);
    });
  }

  /* ---------------- the game ---------------- */

  // k live rounds in 7 chambers. `positions` are the pull numbers (from 0) that fire.
  function freshCylinder(k) {
    const all = [0, 1, 2, 3, 4, 5, 6];
    for (let i = all.length - 1; i > 0; i--) { const j = randInt(i + 1); [all[i], all[j]] = [all[j], all[i]]; }
    const positions = all.slice(0, k).sort((a, b) => a - b);
    const nonce = randHex(8);
    return { positions, left: positions[0], nonce, pulls: 0, rounds: k, seal: sha(`${positions.join(',')}:${nonce}`) };
  }

  function startGame(room) {
    room.epoch++;
    const ps = seated(room);
    for (const p of ps) {
      p.alive = true; p.fate = null; p.deleteState = null; p.deleteDetail = null; p.lastWords = null;
      p.spins = room.settings.spins; p.betrayals = room.settings.betrayals; p.haunts = 0; p.holding = false;
      p.passes = room.settings.passes; p.how = null;
    }
    room.winners = null;
    room.round = 0;
    room.turnId = ps[randInt(ps.length)].id;
    log(`${room.code} ${room.settings.game} started with ${ps.length} players`);
    loadGun(room, 'start');
  }

  function loadGun(room, why) {
    if (room.settings.game !== 'revolver') return layTable(room, why);
    room.table = null;
    room.round++;
    room.gun = freshCylinder(room.settings.rounds);
    room.phase = 'loading';
    room.deadline = null;
    room.aimId = null;
    for (const p of seated(room)) if (p.fate === 'shot' && !p.gone) p.haunts = 1; // the dead get one haunt a round
    event(room, { k: 'load', why, seal: room.gun.seal, rounds: room.gun.rounds, ms: ms(T.load), first: room.turnId, round: room.round });
    broadcastState(room);
    later(room, T.load, () => beginTurn(room, room.turnId));
  }

  /* ---------------- the other games of the house (modes.js) ---------------- */

  const playing = room => room.settings.game !== 'revolver' && !!room.table;

  // a fresh table: new dice, a new deck, new cups, a new word, a new wheel. The gun lies aside until someone loses.
  function layTable(room, why) {
    room.round++;
    room.gun = null;
    room.table = modes.setup(room.settings.game, room.settings, livePlayers(room).map(m => m.id));
    room.phase = 'loading';
    room.deadline = null;
    room.aimId = null;
    for (const p of seated(room)) if (p.fate === 'shot' && !p.gone) p.haunts = 1;
    event(room, { k: 'load', why, game: room.settings.game, seal: room.table.seal, ms: ms(T.load), first: room.turnId, round: room.round });
    broadcastState(room);
    later(room, T.load, () => beginTurn(room, room.turnId));
  }

  function playCtx(room) {
    const live = livePlayers(room);
    const passes = {}, betrayals = {};
    for (const p of live) { passes[p.id] = p.passes; betrayals[p.id] = p.betrayals; }
    return {
      live: live.map(p => p.id), passes, betrayals, mustSelf: room.mustSelf,
      next: (from, dir) => { const n = nextAliveDir(room, from, dir); return n ? n.id : from; }
    };
  }

  function doPlay(room, p, move, forced) {
    if (!playing(room) || room.phase !== 'turn' || room.turnId !== p.id) return;
    const ctx = playCtx(room);
    const res = modes.play(room.table, ctx, p.id, move);
    if (!res) return false;
    for (const q of livePlayers(room)) { q.passes = ctx.passes[q.id]; q.betrayals = ctx.betrayals[q.id]; }
    clearTimeout(room.turnTimer);
    room.phase = 'suspense';
    room.deadline = null;
    p.holding = false;
    if (res.ev.drinker && res.ev.drinker !== p.id) room.aimId = res.ev.drinker;
    event(room, { k: 'play', id: p.id, game: room.table.game, forced: !!forced, ms: ms(res.ms), ...res.ev });
    broadcastState(room);
    later(room, res.ms, () => {
      if (res.death) return execute(room, res.death, p.id);
      const n = res.next;
      room.phase = 'aftermath';
      if (n.keep && p.alive) return beginTurn(room, p.id, room.mustSelf, true);
      beginTurn(room, n.id, !!n.mustSelf, false, n.skipped);
    });
    return true;
  }

  // the loser of a game of chance: the gun to their own head, the poison working, or the rope
  function execute(room, death, byId) {
    const v = member(room, death.id);
    if (!v || !v.alive) { // ran before it could happen
      room.phase = 'aftermath';
      return beginTurn(room, nextAliveDir(room, death.id, (room.table && room.table.dir) || 1)?.id);
    }
    room.phase = 'suspense';
    room.turnId = v.id;
    room.aimId = v.id;
    room.mustSelf = true;
    room.deadline = null;
    const wait = T.exec[death.how] || T.exec.gun;
    room.exec = { id: v.id, how: death.how, by: death.by || v.id };
    event(room, { k: 'exec', id: v.id, how: death.how, by: death.by || v.id, game: room.table.game, ms: ms(wait) });
    broadcastState(room);
    later(room, wait, () => {
      if (!v.alive) { room.phase = 'aftermath'; return beginTurn(room, nextAlive(room, v.id)?.id); } // fled with it at their head
      killPlayer(room, v, death.by || v.id, death.how);
    });
  }

  function botPlay(room, b) {
    const f = Math.min(1, room.settings.turnSec / 20);
    const think = room.table && room.table.game === 'rope' ? 2200 + randInt(3500) : 1400 + randInt(3200);
    later(room, think * f, () => {
      if (!botsTurn(room, b) || !playing(room)) return;
      const people = livePlayers(room).filter(m => !m.bot).map(m => m.id);
      const move = modes.bot(room.table, playCtx(room), b.id, people);
      // the hand hovers before it commits
      b.holding = true;
      event(room, { k: 'hold', id: b.id, on: true });
      later(room, (700 + randInt(1300)) * f, () => {
        if (!botsTurn(room, b)) return;
        if (doPlay(room, b, move) === false) doPlay(room, b, modes.auto(room.table, playCtx(room), b.id), true);
      });
    });
  }

  function beginTurn(room, id, mustSelf = false, again = false, skipped = null) {
    if (livePlayers(room).length < 2) return gameOver(room);
    let p = member(room, id);
    if (!p || !p.alive) { p = nextAlive(room, id); mustSelf = false; again = false; }
    room.phase = 'turn';
    room.turnId = p.id;
    room.aimId = p.id;
    room.mustSelf = !!mustSelf;
    room.spunThisTurn = false;
    room.deadline = Date.now() + ms(room.settings.turnSec * 1000);
    room.exec = null;
    if (playing(room) && !again) modes.beginTurn(room.table, p.id);
    armTurnTimer(room);
    event(room, { k: 'turn', id: p.id, mustSelf: room.mustSelf, again: !!again, skipped: skipped || undefined, risk: modes.risk(room.table, p.id) || undefined });
    broadcastState(room);
    if (p.bot) (playing(room) ? botPlay : botTurn)(room, p);
    else if (room.solo && !again) botChatter(room, p);
  }

  function armTurnTimer(room) {
    clearTimeout(room.turnTimer);
    const epoch = room.epoch;
    room.turnTimer = setTimeout(() => {
      if (room.dead || room.epoch !== epoch || room.phase !== 'turn') return;
      const p = member(room, room.turnId);
      if (!p) return;
      if (playing(room)) doPlay(room, p, modes.auto(room.table, playCtx(room), p.id), true);
      else doPull(room, p, true);
    }, Math.max(0, room.deadline - Date.now()));
  }

  const canBetray = (room, p, t) => t && t !== p && t.role === 'player' && t.alive && !room.mustSelf && p.betrayals > 0;

  function doPull(room, p, forced) {
    clearTimeout(room.turnTimer);
    // a gun that pulls itself always points at whoever was too slow
    let target = p;
    if (!forced) { const t = member(room, room.aimId); if (canBetray(room, p, t)) target = t; }
    if (target !== p) p.betrayals--;
    room.aimId = target.id;
    room.phase = 'suspense';
    room.deadline = null;
    p.holding = false;
    const wait = 1700 + randInt(1900); // nobody knows how long the hammer takes
    event(room, { k: 'pull', id: p.id, target: target.id, forced: !!forced, ms: ms(wait) });
    broadcastState(room);
    later(room, wait, () => resolvePull(room, p.id, target.id));
  }

  function resolvePull(room, shooterId, targetId) {
    const shooter = member(room, shooterId), target = member(room, targetId), g = room.gun;
    if (!target || !target.alive) { // the target ran while the hammer was falling
      room.phase = 'aftermath';
      return beginTurn(room, nextAlive(room, shooterId)?.id);
    }
    g.pulls++;
    const betrayal = targetId !== shooterId;
    if (g.left > 0) {
      g.left--;
      room.phase = 'aftermath';
      const backfire = betrayal && !!shooter && shooter.alive;
      event(room, { k: 'click', id: shooterId, target: targetId, pulls: g.pulls, backfire });
      broadcastState(room);
      // an empty chamber on a friend: the gun comes back to the one who aimed it
      later(room, T.click, () => (backfire ? beginTurn(room, shooterId, true) : beginTurn(room, nextAlive(room, shooterId)?.id)));
      return;
    }
    log(`${room.code} ${target.name} was shot${betrayal ? ' by ' + (shooter ? shooter.name : '?') : ''} (pull ${g.pulls})`);
    killPlayer(room, target, shooterId, 'gun');
  }

  // whoever lost, however it happened: dead, and their file goes
  function killPlayer(room, target, byId, how) {
    const g = room.gun, t = room.table;
    target.alive = false;
    target.fate = 'shot';
    target.how = how;
    target.deleteState = 'pending';
    target.deleteSeq++;
    room.phase = 'aftermath';
    room.exec = null;
    const proof = t ? { game: t.game, seal: t.seal, secret: t.secret, nonce: t.nonce }
      : { seal: g.seal, positions: g.positions, nonce: g.nonce, pulls: g.pulls };
    if (t) log(`${room.code} ${target.name} lost at ${t.game} (${how})`);
    event(room, { k: 'bang', id: target.id, by: byId, how, file: target.file, ...proof });
    broadcastState(room);

    const seq = target.deleteSeq;
    setTimeout(() => {
      if (room.dead || target.deleteSeq !== seq || target.deleteState !== 'pending') return;
      target.deleteState = 'refused';
      target.deleteDetail = 'the file was never deleted';
      event(room, { k: 'gone', id: target.id, result: 'refused' });
      broadcastState(room);
    }, ms(T.deleteWait));

    if (target.bot) botDies(room, target);
    later(room, T.bang, () => afterDeath(room, byId === target.id ? target.id : byId));
  }

  function afterDeath(room, shooterId) {
    const live = livePlayers(room);
    if (room.settings.mode === 'one' || live.length < 2) return gameOver(room);
    const s = member(room, shooterId);
    room.turnId = (s && s.alive ? s : nextAlive(room, shooterId)).id;
    room.mustSelf = false;
    loadGun(room, 'reload');
  }

  function doSpin(room, p) {
    p.spins--;
    room.spunThisTurn = true;
    room.gun = freshCylinder(room.settings.rounds);
    room.deadline = Math.max(room.deadline, Date.now() + ms(9000));
    armTurnTimer(room);
    event(room, { k: 'spin', id: p.id, seal: room.gun.seal, rounds: room.gun.rounds, ms: ms(T.spin) });
    broadcastState(room);
  }

  function gameOver(room) {
    clearTimeout(room.turnTimer);
    room.epoch++; // cancel anything still scheduled for this game
    room.phase = 'over';
    room.deadline = null;
    room.turnId = null;
    room.aimId = null;
    room.mustSelf = false;
    room.winners = livePlayers(room).map(m => m.id);
    log(`${room.code} game over, survivors: ${room.winners.length}`);
    const t = room.table;
    event(room, { k: 'over', winners: room.winners, ...(t ? { game: t.game, seal: t.seal, secret: t.secret, nonce: t.nonce } : {}) });
    broadcastState(room);
  }

  function resetToLobby(room) {
    room.epoch++;
    clearTimeout(room.turnTimer);
    room.members = room.members.filter(m => {
      if (m.gone) { sessions.delete(m.token); return false; }
      return true;
    });
    for (const p of seated(room)) {
      if (p.fate === 'shot') { p.armed = false; p.file = null; } // that file is gone; bet another
      p.alive = false; p.fate = null; p.deleteState = null; p.deleteDetail = null; p.lastWords = null;
      p.spins = 0; p.betrayals = 0; p.passes = 0; p.haunts = 0; p.holding = false; p.how = null;
    }
    for (const p of seated(room)) if (p.bot && !p.armed) { p.armed = true; p.file = fakeFile(room); }
    room.phase = 'lobby';
    room.gun = null; room.table = null; room.exec = null; room.turnId = null; room.aimId = null; room.mustSelf = false;
    room.deadline = null; room.winners = null; room.round = 0;
    reassignHost(room);
    event(room, { k: 'lobby' });
    broadcastState(room);
  }

  // Someone left for good (pressed leave, or their connection never came back).
  function removeMember(room, m, why) {
    if (room.dead) return;
    clearTimeout(m.dropTimer);
    m.dropTimer = null;
    if (m.conn) { m.conn.member = null; m.conn = null; }
    m.connected = false;
    m.holding = false;

    if (m.role === 'player' && room.phase !== 'lobby') {
      // keep the chair so the table can see what happened to them
      m.gone = true;
      sessions.delete(m.token);
      if (inGame(room) && m.alive) {
        m.alive = false;
        m.fate = 'fled';
        event(room, { k: 'fled', id: m.id, name: m.name });
        if (room.phase === 'turn' && room.turnId === m.id) {
          clearTimeout(room.turnTimer);
          if (livePlayers(room).length < 2) gameOver(room);
          else beginTurn(room, nextAlive(room, m.id).id);
        } else if (room.phase === 'turn' && livePlayers(room).length < 2) {
          gameOver(room);
        } else if (room.phase === 'turn' && room.aimId === m.id) {
          room.aimId = room.turnId;
          event(room, { k: 'aim', id: room.turnId, target: room.turnId });
        }
      }
    } else {
      room.members = room.members.filter(x => x !== m);
      sessions.delete(m.token);
      event(room, { k: 'leave', name: m.name, why });
    }
    reassignHost(room);
    maybeDestroy(room);
    broadcastState(room);
  }

  /* ---------------- messages ---------------- */

  function attach(conn, m) {
    if (m.conn && m.conn !== conn) {
      m.conn.member = null;
      try { m.conn.sock.close(4000, 'opened elsewhere'); } catch { /* already closed */ }
    }
    m.conn = conn;
    conn.member = m;
    m.connected = true;
    clearTimeout(m.dropTimer);
    m.dropTimer = null;
  }

  function leaveCurrent(conn) {
    const m = conn.member;
    if (m) removeMember(m.room, m, 'left');
    conn.member = null;
  }

  function onMessage(conn, msg) {
    switch (msg.t) {
      case 'ping':
        return; // keeps the line open through proxies
      case 'hello': {
        conn.capable = !!msg.capable;
        const m = sessions.get(String(msg.token || ''));
        if (m && !m.room.dead && !m.gone) {
          attach(conn, m);
          m.capable = conn.capable;
          send(conn, { t: 'joined', token: m.token, code: m.room.code });
          reassignHost(m.room);
          broadcastState(m.room);
        } else {
          send(conn, { t: 'welcome', publicUrl, downloadUrl, stats, stale: !!msg.token });
        }
        return;
      }
      case 'create': {
        leaveCurrent(conn);
        if (rooms.size >= MAX_TABLES) return send(conn, { t: 'err', msg: 'The server is full. Try again later.' });
        const room = newRoom();
        const capable = !!msg.capable;
        const m = newMember(room, cleanName(msg.name), capable ? 'player' : 'witness', capable);
        m.look = cleanLook(msg.look);
        if (MAPS.includes(msg.map)) room.settings.map = msg.map;
        if (modes.GAMES.includes(msg.game)) room.settings.game = msg.game;
        room.hostId = m.id;
        attach(conn, m);
        log(`${room.code} opened`);
        send(conn, { t: 'joined', token: m.token, code: room.code });
        broadcastState(room);
        return;
      }
      case 'solo': {
        leaveCurrent(conn);
        if (!msg.capable) return send(conn, { t: 'err', msg: 'Solo needs a file to bet. Use the desktop game, or Chrome or Edge on a computer.' });
        if (rooms.size >= MAX_TABLES) return send(conn, { t: 'err', msg: 'The server is full. Try again later.' });
        const room = newRoom();
        room.solo = true;
        room.settings.mode = 'last';
        const m = newMember(room, cleanName(msg.name), 'player', true);
        m.look = cleanLook(msg.look);
        if (MAPS.includes(msg.map)) room.settings.map = msg.map;
        if (modes.GAMES.includes(msg.game)) room.settings.game = msg.game;
        room.hostId = m.id;
        setBots(room, [1, 2, 3].includes(Number(msg.bots)) ? Number(msg.bots) : 2);
        attach(conn, m);
        log(`${room.code} opened solo`);
        send(conn, { t: 'joined', token: m.token, code: room.code });
        broadcastState(room);
        return;
      }
      case 'join': {
        const code = String(msg.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
        const room = rooms.get(code);
        if (!room) return send(conn, { t: 'err', msg: `No table called ${code || '…'}. Check the code.` });
        if (conn.member && conn.member.room === room) return broadcastState(room);
        if (room.solo) return send(conn, { t: 'err', msg: 'That table is a solo game. Nobody else can sit down.' });
        if (room.members.filter(m => !m.gone).length >= MAX_MEMBERS) return send(conn, { t: 'err', msg: 'That table is full.' });
        leaveCurrent(conn);
        const capable = !!msg.capable;
        const sit = capable && !msg.watch && room.phase === 'lobby' && seated(room).length < MAX_SEATS;
        const m = newMember(room, cleanName(msg.name), sit ? 'player' : 'witness', capable);
        m.look = cleanLook(msg.look);
        attach(conn, m);
        reassignHost(room);
        send(conn, { t: 'joined', token: m.token, code: room.code });
        event(room, { k: 'join', id: m.id, name: m.name, role: m.role });
        broadcastState(room);
        return;
      }
    }

    const me = conn.member;
    if (!me) return;
    const room = me.room;
    if (room.dead) return;
    const isHost = room.hostId === me.id;
    const myTurn = room.phase === 'turn' && room.turnId === me.id;

    switch (msg.t) {
      case 'leave':
        removeMember(room, me, 'left');
        send(conn, { t: 'left', stats });
        return;

      case 'arm': {
        if (room.phase !== 'lobby' && room.phase !== 'over') return send(conn, { t: 'err', msg: 'You can only load a file between games.' });
        if (me.role !== 'player') return;
        const modified = Number(msg.modified), blind = !!msg.blind;
        me.file = { name: cleanFile(msg.name), size: Math.max(0, Number(msg.size) || 0), modified: modified > 0 ? modified : null,
          blind, folder: blind ? strip(msg.folder).trim().slice(0, 60) || null : null };
        me.armed = true;
        event(room, { k: 'armed', id: me.id });
        broadcastState(room);
        return;
      }
      case 'disarm':
        if (room.phase !== 'lobby' || me.role !== 'player') return;
        me.armed = false;
        me.file = null;
        broadcastState(room);
        return;

      case 'sit':
        if (room.phase !== 'lobby' || me.role !== 'witness' || !me.capable) return;
        if (seated(room).length >= MAX_SEATS) return send(conn, { t: 'err', msg: 'No free chair.' });
        me.role = 'player';
        me.seat = freeSeat(room);
        broadcastState(room);
        return;

      case 'stand':
        if (room.phase !== 'lobby' || me.role !== 'player' || room.solo) return;
        me.role = 'witness'; me.seat = -1; me.armed = false; me.file = null;
        broadcastState(room);
        return;

      case 'settings': {
        if (!isHost || room.phase !== 'lobby') return;
        const s = room.settings;
        if (['one', 'last'].includes(msg.mode)) s.mode = msg.mode;
        if ([10, 20, 30].includes(Number(msg.turnSec))) s.turnSec = Number(msg.turnSec);
        if ([0, 1, 2].includes(Number(msg.spins))) s.spins = Number(msg.spins);
        if ([1, 2, 3].includes(Number(msg.rounds))) s.rounds = Number(msg.rounds);
        if ([0, 1, 2].includes(Number(msg.betrayals))) s.betrayals = Number(msg.betrayals);
        if (room.solo && [1, 2, 3].includes(Number(msg.bots))) setBots(room, Number(msg.bots));
        if (MAPS.includes(msg.map)) s.map = msg.map;
        if (modes.GAMES.includes(msg.game)) s.game = msg.game;
        if ([8, 12, 16].includes(Number(msg.deck))) s.deck = Number(msg.deck);
        if ([5, 7, 9].includes(Number(msg.cups))) s.cups = Number(msg.cups);
        if ([1, 2, 3].includes(Number(msg.lives))) s.lives = Number(msg.lives);
        if ([5, 7, 9].includes(Number(msg.knots))) s.knots = Number(msg.knots);
        if ([0, 1, 2].includes(Number(msg.passes))) s.passes = Number(msg.passes);
        broadcastState(room);
        return;
      }

      case 'look': {
        // only between games: nobody changes faces with the gun on the table
        if (room.phase !== 'lobby' && room.phase !== 'over') return;
        const l = cleanLook(msg.look);
        if (!l) return;
        me.look = l;
        broadcastState(room);
        return;
      }

      case 'start': {
        if (!isHost || room.phase !== 'lobby') return;
        const ps = seated(room);
        if (ps.length < 2) return send(conn, { t: 'err', msg: 'You need at least two players.' });
        const empty = ps.filter(p => !p.armed);
        if (empty.length) return send(conn, { t: 'err', msg: `${empty.map(p => p.name).join(', ')} has not loaded a file yet.` });
        const off = ps.filter(p => !p.connected);
        if (off.length) return send(conn, { t: 'err', msg: `${off.map(p => p.name).join(', ')} lost connection.` });
        startGame(room);
        return;
      }

      case 'aim': {
        if (!myTurn || playing(room)) return;
        const t = member(room, msg.target);
        const target = canBetray(room, me, t) ? t : me;
        if (room.aimId === target.id) return;
        room.aimId = target.id;
        event(room, { k: 'aim', id: me.id, target: target.id });
        broadcastState(room);
        return;
      }

      case 'hold':
        if (!myTurn) return;
        me.holding = !!msg.on;
        event(room, { k: 'hold', id: me.id, on: me.holding }, me.id);
        return;

      case 'pull':
        if (!myTurn || playing(room)) return;
        doPull(room, me, false);
        return;

      case 'play':
        if (!myTurn || !playing(room) || !msg.move || typeof msg.move !== 'object') return;
        doPlay(room, me, msg.move, false);
        return;

      case 'spin':
        if (!myTurn || playing(room) || me.spins <= 0 || room.spunThisTurn) return;
        doSpin(room, me);
        return;

      case 'whisper': {
        const i = Number(msg.i);
        if (!Number.isInteger(i) || i < 0 || i >= WHISPERS) return;
        const now = Date.now();
        if (now - me.whisperAt < 2200) return;
        me.whisperAt = now;
        event(room, { k: 'whisper', id: me.id, name: me.name, i });
        return;
      }

      // a drink or a drag on a cigarette: only the living, at their own seat, and not too often
      case 'act': {
        if (!['drink', 'smoke'].includes(msg.what) || me.role !== 'player' || me.fate === 'shot' || me.gone) return;
        const now = Date.now();
        if (now - me.actAt < 2500) return;
        me.actAt = now;
        event(room, { k: 'act', id: me.id, what: msg.what }, me.id);
        return;
      }

      case 'haunt': {
        if (me.fate !== 'shot' || me.gone || me.haunts <= 0) return;
        if (!['turn', 'suspense'].includes(room.phase) || room.turnId === me.id) return;
        me.haunts--;
        event(room, { k: 'haunt', id: me.id, target: room.turnId });
        broadcastState(room);
        return;
      }

      case 'words': {
        if (me.fate !== 'shot' || me.lastWords) return;
        const text = strip(String(msg.text ?? '').replace(/\s+/g, ' ')).trim().slice(0, 80);
        if (!text) return;
        me.lastWords = text;
        event(room, { k: 'words', id: me.id, text });
        broadcastState(room);
        return;
      }

      case 'deleted': {
        if (me.fate !== 'shot' || me.deleteState !== 'pending') return;
        const result = ['deleted', 'wiped', 'failed'].includes(msg.result) ? msg.result : 'failed';
        me.deleteState = result;
        me.deleteDetail = String(msg.detail || '').slice(0, 100) || null;
        if (result !== 'failed') {
          me.armed = false;
          stats.files++;
          stats.bytes += (me.file && me.file.size) || 0;
          try { saveStats({ ...stats }); } catch { /* not important */ }
        }
        log(`${room.code} file ${result}`);
        event(room, { k: 'gone', id: me.id, result });
        broadcastState(room);
        return;
      }

      case 'again':
        if (!isHost || room.phase !== 'over') return;
        resetToLobby(room);
        return;
    }
  }

  function onClose(conn) {
    const m = conn.member;
    if (!m) return;
    conn.member = null;
    if (m.conn !== conn) return;
    const room = m.room;
    m.conn = null;
    m.connected = false;
    m.holding = false;
    if (room.dead) return;
    m.dropTimer = setTimeout(() => { m.dropTimer = null; removeMember(room, m, 'dropped'); }, ms(T.grace));
    reassignHost(room);
    broadcastState(room);
  }

  return {
    /** sock: { send(string), close(code, reason), isOpen() } */
    connect(sock) {
      const conn = { sock, member: null, capable: false, budget: { n: 0, t: Date.now() }, closed: false };
      return {
        message(raw) {
          const b = conn.budget, now = Date.now();
          if (now - b.t > 1000) { b.n = 0; b.t = now; }
          if (++b.n > 40) return; // flooding: drop
          if (typeof raw !== 'string' || raw.length > 4096) return;
          let msg;
          try { msg = JSON.parse(raw); } catch { return; }
          if (!msg || typeof msg.t !== 'string') return;
          try { onMessage(conn, msg); } catch (e) { log('message failed', msg.t, e && e.stack); }
        },
        close() {
          if (conn.closed) return;
          conn.closed = true;
          onClose(conn);
        }
      };
    },
    setPublicUrl(url) {
      if (!url || url === publicUrl) return;
      publicUrl = url;
      for (const room of rooms.values()) broadcastState(room);
    },
    setDownloadUrl(url) { downloadUrl = url || null; },
    status() {
      const all = [...rooms.values()];
      return {
        tables: all.length,
        playing: all.filter(inGame).length,
        people: all.reduce((n, r) => n + r.members.filter(m => m.connected).length, 0),
        publicUrl, downloadUrl, stats
      };
    }
  };
}

module.exports = { createHub };
