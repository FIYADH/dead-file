'use strict';
// Plays whole games against a real server with fast clocks. Run: node test/sim.js
const { spawn } = require('child_process');
const crypto = require('crypto');
const path = require('path');
const os = require('os');

const PORT = 18730;
// TARGET_WS=ws://host/ws runs the same games against another server (for example `wrangler dev`)
const TARGET = process.env.TARGET_WS || null;
const WS_URL = TARGET || `ws://127.0.0.1:${PORT}/ws`;
const STATUS_URL = WS_URL.replace(/^ws/, 'http').replace(/\/ws$/, '/status');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let failures = 0;
const check = (cond, label) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}`); if (!cond) failures++; };

class Bot {
  constructor(name, { autoPull = true, spinFirst = false } = {}) {
    this.name = name; this.autoPull = autoPull; this.spinFirst = spinFirst;
    this.events = []; this.state = null; this.me = null; this.errors = [];
  }
  open() {
    return new Promise((res, rej) => {
      this.ws = new WebSocket(WS_URL);
      this.ws.onopen = () => { this.send({ t: 'hello', token: '', capable: true }); res(); };
      this.ws.onerror = rej;
      this.ws.onmessage = ev => this.onMsg(JSON.parse(ev.data));
    });
  }
  send(o) { this.ws.send(JSON.stringify(o)); }
  onMsg(m) {
    if (m.t === 'state') { this.state = m.s; this.me = m.me; }
    if (m.t === 'err') this.errors.push(m.msg);
    if (m.t !== 'ev') return;
    const e = m.e;
    this.events.push(e);
    // the other games: make whatever move the table allows
    if (e.k === 'turn' && e.id === this.me && this.autoPull && this.state && this.state.table) {
      setTimeout(() => this.send({ t: 'play', move: this.move() }), 30);
      return;
    }
    if (e.k === 'turn' && e.id === this.me && this.autoPull) {
      setTimeout(() => {
        if (this.spinFirst && !this.spun) { this.spun = true; this.send({ t: 'spin' }); setTimeout(() => this.send({ t: 'pull' }), 150); }
        else { this.send({ t: 'hold', on: true }); this.send({ t: 'pull' }); }
      }, 30);
    }
    if (e.k === 'bang' && e.id === this.me) setTimeout(() => this.send({ t: 'deleted', result: 'deleted' }), 40);
  }
  move() {
    const t = this.state.table, others = this.state.players.filter(p => p.alive && p.id !== this.me);
    if (t.pending && t.pending.id === this.me) return { a: t.pending.kind, target: others[0].id };
    if (t.game === 'dice') return { a: 'roll' };
    if (t.game === 'cards') return this.passFirst && !this.passed ? (this.passed = true, { a: 'pass' }) : { a: 'draw' };
    if (t.game === 'cups') {
      const free = [...Array(t.n).keys()].filter(k => !t.gone.includes(k));
      if (this.serveFirst && !this.served && !this.state.mustSelf) { this.served = true; return { a: 'serve', cup: free[0], target: others[0].id }; }
      return { a: 'drink', cup: free[free.length - 1] };
    }
    if (t.game === 'coin') return { a: 'call', side: 'h' };
    if (t.game === 'rope') return { a: 'guess', letter: [...'zqxjkvbpygfwmucldrhsnioate'].find(c => !t.guessed.includes(c)) };
    if (t.game === 'wheel') return { a: 'spin' };
    return null;
  }
  until(pred, ms = 15000) {
    return new Promise((res, rej) => {
      const t0 = Date.now();
      const iv = setInterval(() => {
        if (pred(this)) { clearInterval(iv); res(); }
        else if (Date.now() - t0 > ms) { clearInterval(iv); rej(new Error(`${this.name}: timed out`)); }
      }, 20);
    });
  }
  close() { try { this.ws.close(); } catch { /* */ } }
}

async function table(names, opts = {}, settings = {}) {
  const bots = names.map(n => new Bot(n, opts[n] || {}));
  for (const b of bots) await b.open();
  bots[0].send({ t: 'create', name: bots[0].name, capable: true });
  await bots[0].until(b => b.state);
  const code = bots[0].state.code;
  for (const b of bots.slice(1)) { b.send({ t: 'join', code, name: b.name, capable: true }); await b.until(x => x.state); }
  if (Object.keys(settings).length) {
    bots[0].send({ t: 'settings', ...settings });
    await bots[0].until(b => Object.entries(settings).every(([k, v]) => b.state.settings[k] === v));
  }
  return { bots, code };
}
const armAll = bots => bots.forEach((b, i) => b.send({ t: 'arm', name: `F${i + 1}.txt`, size: 1000 + i, modified: Date.now() - 86400000 }));
const armed = bots => bots[0].until(b => b.state.players.length === bots.length && b.state.players.every(p => p.armed));

function sealOk(e) {
  return crypto.createHash('sha256').update(`${e.positions.join(',')}:${e.nonce}`).digest('hex') === e.seal && e.pulls === e.positions[0] + 1;
}

async function main() {
  const srv = TARGET ? { kill() {}, stderr: { on() {} } } : spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { ...process.env, PORT: String(PORT), NO_TUNNEL: '1', TIME_SCALE: '0.04', STATS_FILE: path.join(os.tmpdir(), `deadfile-test-stats-${process.pid}.json`) },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  srv.stderr.on('data', d => process.stderr.write('[server] ' + d));
  if (!TARGET) await sleep(600);

  try {
    // 1. three players, one death ends it, one bot spends its spin
    {
      const { bots } = await table(['ana', 'bo', 'cy'], { bo: { spinFirst: true } });
      const [a] = bots;
      a.send({ t: 'start' });
      await sleep(150);
      check(a.errors.some(m => /loaded a file/.test(m)), 'cannot start before every file is loaded');
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(b => b.state.phase === 'over');
      await sleep(100);
      const s = a.state;
      const dead = s.players.filter(p => p.fate === 'shot');
      check(dead.length === 1, 'one-death mode: exactly one player shot');
      check(dead[0] && dead[0].deleteState === 'deleted', 'shot player reported the file deleted');
      check(s.winners.length === 2 && !s.winners.includes(dead[0].id), 'the other two survive');
      const bang = a.events.find(e => e.k === 'bang');
      check(bang && sealOk(bang), 'seal opens and matches the pull that fired');
      const boHadTurn = a.events.some(e => e.k === 'turn' && e.id === bots[1].me);
      check(!boHadTurn || a.events.some(e => e.k === 'spin'), 'a spin happened and the game continued');
      check(!JSON.stringify(a.events.filter(e => e.k !== 'bang')).includes('"positions"'), 'the chambers are never sent before the shot');
      check(s.stats.files >= 1, 'the gun counts what it ate');
      bots.forEach(b => b.close());
    }

    // 2. last one standing with three players, then back to the lobby
    {
      const { bots } = await table(['dee', 'eli', 'fay'], {}, { mode: 'last' });
      const [a] = bots;
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(b => b.state.phase === 'over', 30000);
      const s = a.state;
      check(s.players.filter(p => p.fate === 'shot').length === 2, 'last-standing mode: two shot');
      check(s.winners.length === 1, 'last-standing mode: one survivor');
      check(a.events.filter(e => e.k === 'load').length === 2, 'the gun was reloaded after the first death');
      check(a.events.filter(e => e.k === 'bang').every(sealOk), 'every seal checks out');
      a.send({ t: 'again' });
      await a.until(b => b.state.phase === 'lobby');
      const l = a.state;
      check(l.players.filter(p => p.armed).length === 1 && l.players.find(p => p.armed).id === s.winners[0], 'after the game only the survivor still has a file loaded');
      bots.forEach(b => b.close());
    }

    // 3. a player who runs is marked as fled and the other wins
    {
      const { bots } = await table(['gil', 'hal'], { gil: { autoPull: false }, hal: { autoPull: false } });
      const [a] = bots;
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(x => x.state.phase === 'turn');
      const runner = bots.find(x => x.me === a.state.turnId);
      const stayer = bots.find(x => x !== runner);
      runner.close();
      await stayer.until(x => x.state.phase === 'over', 8000);
      const s = stayer.state;
      check(s.players.find(p => p.id === runner.me).fate === 'fled', 'the runner is marked fled');
      check(s.winners.length === 1 && s.winners[0] === stayer.me, 'the one who stayed wins');
      stayer.close();
    }

    // 4. nobody pulls: the clock pulls for them, at themselves
    {
      const { bots } = await table(['ivy', 'jon'], { ivy: { autoPull: false }, jon: { autoPull: false } }, { turnSec: 10 });
      const [a] = bots;
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(x => x.state.phase === 'turn');
      const holder = bots.find(x => x.me === a.state.turnId);
      holder.send({ t: 'aim', target: bots.find(x => x !== holder).me });
      const pull = await a.until(x => x.events.some(e => e.k === 'pull' && e.forced), 8000).then(() => a.events.find(e => e.k === 'pull'));
      check(pull.target === holder.me, 'an idle turn is pulled automatically, at the one who hesitated');
      bots.forEach(b => b.close());
    }

    // 5. only the player holding the gun can pull or aim
    {
      const { bots } = await table(['kai', 'lou'], { kai: { autoPull: false }, lou: { autoPull: false } });
      const [a] = bots;
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(x => x.state.phase === 'turn');
      const other = bots.find(x => x.me !== a.state.turnId);
      other.send({ t: 'pull' });
      other.send({ t: 'aim', target: other.me });
      await sleep(120);
      check(a.state.phase === 'turn' && !a.events.some(e => e.k === 'pull' || e.k === 'aim'), 'a pull or aim out of turn is ignored');
      bots.forEach(b => b.close());
    }

    // 6. betrayal: aim at a friend. A click sends the gun back to the shooter, who must then aim at themselves.
    {
      let sawBackfire = false, sawKill = false;
      for (let g = 0; g < 45 && !(sawBackfire && sawKill); g++) {
        const { bots } = await table(['mo', 'ned'], { mo: { autoPull: false }, ned: { autoPull: false } }, { betrayals: 1, spins: 0 });
        const [a] = bots;
        armAll(bots);
        await armed(bots);
        a.send({ t: 'start' });
        await a.until(x => x.state.phase === 'turn');
        const shooter = bots.find(x => x.me === a.state.turnId), victim = bots.find(x => x !== shooter);
        shooter.send({ t: 'aim', target: victim.me });
        await a.until(x => x.state.aimId === victim.me);
        shooter.send({ t: 'pull' });
        await a.until(x => x.events.some(e => e.k === 'click' || e.k === 'bang'));
        const res = a.events.find(e => e.k === 'click' || e.k === 'bang');
        if (res.k === 'bang') {
          sawKill = true;
          check(res.id === victim.me && res.by === shooter.me && sealOk(res), 'a betrayal that fires kills the friend, not the shooter');
          await a.until(x => x.state.phase === 'over');
          check(a.state.winners[0] === shooter.me, 'the betrayer survives');
        } else if (!sawBackfire) {
          sawBackfire = true;
          check(res.backfire === true, 'an empty betrayal is a backfire');
          await a.until(x => x.events.filter(e => e.k === 'turn').length >= 2);
          const t2 = a.events.filter(e => e.k === 'turn')[1];
          check(t2.id === shooter.me && t2.mustSelf, 'the gun comes back to the betrayer');
          check(a.state.players.find(p => p.id === shooter.me).betrayals === 0, 'the betrayal was used up');
          shooter.send({ t: 'aim', target: victim.me });
          await sleep(120);
          check(a.state.aimId === shooter.me, 'after a backfire the betrayer can only aim at themselves');
        }
        bots.forEach(b => b.close());
      }
      check(sawBackfire && sawKill, 'saw both a backfire and a betrayal kill');
    }

    // 7. crazy mode: three live rounds, four players, last one standing
    {
      const { bots } = await table(['oz', 'pip', 'quin', 'rue'], {}, { mode: 'last', rounds: 3 });
      const [a] = bots;
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(b => b.state.phase === 'over', 40000);
      const bangs = a.events.filter(e => e.k === 'bang');
      check(bangs.length === 3 && bangs.every(e => e.positions.length === 3 && sealOk(e)), 'three rounds: three deaths, every seal fits');
      check(a.events.filter(e => e.k === 'load').every(e => e.rounds === 3), 'every load carries three rounds');
      bots.forEach(b => b.close());
    }

    // 8. whispers, haunts and last words
    {
      const { bots } = await table(['sid', 'tam', 'uma'], { sid: { autoPull: false }, tam: { autoPull: false }, uma: { autoPull: false } }, { mode: 'last' });
      const [a, b] = bots;
      b.send({ t: 'whisper', i: 3 });
      b.send({ t: 'whisper', i: 4 });
      b.send({ t: 'whisper', i: 99 });
      await sleep(150);
      const w = a.events.filter(e => e.k === 'whisper');
      check(w.length === 1 && w[0].i === 3 && w[0].id === b.me, 'a whisper reaches the table, spam and bad lines do not');
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      // everyone pulls at themselves until someone is dead and the reloaded gun has a turn
      let turns = 0;
      for (;;) {
        await a.until(x => x.state.phase === 'over' || (x.state.phase === 'turn' && x.events.filter(e => e.k === 'turn').length > turns), 20000);
        if (a.state.phase === 'over') break;
        turns = a.events.filter(e => e.k === 'turn').length;
        if (a.state.players.some(p => p.fate === 'shot')) break;
        bots.find(x => x.me === a.state.turnId).send({ t: 'pull' });
      }
      const ghost = bots.find(x => a.state.players.find(p => p.id === x.me).fate === 'shot');
      if (ghost && a.state.phase === 'turn') {
        ghost.send({ t: 'words', text: 'tell my\nmom   i was brave' });
        ghost.send({ t: 'haunt' });
        ghost.send({ t: 'haunt' });
        await sleep(150);
        check(a.state.players.find(p => p.id === ghost.me).lastWords === 'tell my mom i was brave', 'last words are kept, cleaned');
        check(a.events.filter(e => e.k === 'haunt').length === 1, 'a ghost haunts once a round');
        const alive = bots.find(x => a.state.players.find(p => p.id === x.me).alive);
        alive.send({ t: 'haunt' });
        await sleep(100);
        check(a.events.filter(e => e.k === 'haunt').length === 1, 'the living can not haunt');
      } else check(false, 'could not reach a second round with a ghost');
      bots.forEach(x => x.close());
    }

    // 11. a sealed file: nobody sees it, not even its owner, until it dies or the game ends
    {
      const { bots } = await table(['Sealer', 'Peek'], { Sealer: { autoPull: false }, Peek: { autoPull: false } });
      const [a, b] = bots;
      a.send({ t: 'arm', blind: true, folder: 'Pictures', name: 'secret_IMG_0042.jpg', size: 4242, modified: Date.now() - 1e9 });
      b.send({ t: 'arm', name: 'plain.txt', size: 10 });
      await armed(bots);
      const seen = x => x.state.players.find(p => p.id === a.me).file;
      check(seen(a).name === null && seen(b).name === null && seen(b).size === null && seen(b).folder === 'Pictures', 'a sealed file is hidden from everyone, its owner too');
      check(seen(a).blind === true && seen(b).blind === true, 'the table knows it is sealed');
      a.send({ t: 'start' });
      await a.until(x => x.state.phase === 'turn');
      for (let i = 0; i < 20 && a.state.phase !== 'over'; i++) {
        await a.until(x => x.state.phase === 'turn' || x.state.phase === 'over');
        if (a.state.phase === 'over') break;
        const holder = bots.find(x => x.me === a.state.turnId);
        const n = holder.events.length;
        holder.send({ t: 'pull' });
        await holder.until(x => x.events.slice(n).some(e => e.k === 'click' || e.k === 'bang'));
        const bang = holder.events.slice(n).find(e => e.k === 'bang');
        if (bang) {
          if (bang.id === a.me) {
            check(bang.file && bang.file.name === 'secret_IMG_0042.jpg', 'the shot unseals it');
            a.send({ t: 'deleted', result: 'deleted' });
          } else b.send({ t: 'deleted', result: 'deleted' });
        }
      }
      await a.until(x => x.state.phase === 'over', 20000);
      check(seen(b).name === 'secret_IMG_0042.jpg' && seen(b).size === 4242, 'the end of the game unseals it');
      bots.forEach(x => x.close());
    }

    // 12. solo: you and the strangers. They play on their own, their files are made up, nobody can join
    {
      const me = new Bot('Alone', { autoPull: true });
      await me.open();
      me.send({ t: 'solo', name: 'Alone', capable: true, bots: 3 });
      await me.until(x => x.state);
      const st = me.state;
      check(st.solo === true && st.players.length === 4 && st.players.filter(p => p.bot).length === 3, 'solo seats three strangers');
      check(st.players.filter(p => p.bot).every(p => p.armed && p.file && p.file.name), 'the strangers come with their own files');
      check(st.hostId === me.me && st.settings.mode === 'last', 'you run the solo table, last one standing by default');
      me.send({ t: 'settings', bots: 1 });
      await me.until(x => x.state.players.length === 2);
      check(me.state.settings.bots === 1, 'you choose how many strangers');
      me.send({ t: 'settings', bots: 2 });
      await me.until(x => x.state.players.length === 3);
      const crasher = new Bot('Crasher');
      await crasher.open();
      crasher.send({ t: 'join', code: st.code, name: 'Crasher', capable: true });
      await crasher.until(x => x.errors.length);
      check(/solo/.test(crasher.errors[0]) && !crasher.state, 'nobody can join a solo table');
      crasher.close();
      const before = (await (await fetch(STATUS_URL)).json()).stats.files;
      me.send({ t: 'arm', name: 'mine.txt', size: 7 });
      await me.until(x => x.state.players.find(p => p.id === me.me).armed);
      me.send({ t: 'start' });
      await me.until(x => x.state.phase === 'over', 60000);
      const evs = me.events;
      const botTurns = evs.filter(e => e.k === 'turn' && e.id !== me.me).length;
      const botPulls = evs.filter(e => e.k === 'pull' && e.id !== me.me).length;
      check(botTurns > 0 && botPulls > 0, 'the strangers take the gun and pull');
      const deadBots = me.state.players.filter(p => p.bot && p.fate === 'shot');
      check(deadBots.every(p => p.deleteState === 'deleted'), 'a dead stranger\'s file goes');
      const after = (await (await fetch(STATUS_URL)).json()).stats.files;
      const iDied = me.state.players.find(p => p.id === me.me).fate === 'shot';
      check(after - before === (iDied ? 1 : 0), 'only your real file counts as eaten');
      check(me.state.winners.length === 1, 'solo plays to the last one standing');
      me.send({ t: 'again' });
      await me.until(x => x.state.phase === 'lobby');
      check(me.state.players.filter(p => p.bot).every(p => p.armed), 'dead strangers come back with new files');
      me.close();
    }

    // 13. faces, coats, habits and the map: only known names, only between games, only the host picks the room
    {
      const a = new Bot('vee'), b = new Bot('wes');
      await a.open(); await b.open();
      a.send({ t: 'create', name: 'vee', capable: true, look: { mask: 'sack', coat: 'oxblood', habit: 'both', evil: '<script>' }, map: 'chapel' });
      await a.until(x => x.state);
      b.send({ t: 'join', code: a.state.code, name: 'wes', capable: true, look: { mask: 'nope', coat: 'night' } });
      await a.until(x => x.state.players.length === 2);
      const pa = a.state.players.find(p => p.id === a.me), pb = a.state.players.find(p => p.id === b.me);
      check(pa.look && pa.look.mask === 'sack' && pa.look.coat === 'oxblood' && pa.look.habit === 'both' && !('evil' in pa.look), 'a chosen look reaches the table, cleaned');
      check(pb.look && pb.look.mask === null && pb.look.coat === 'night', 'an unknown face is dropped, the rest kept');
      check(a.state.settings.map === 'chapel', 'the table opens in the chosen room');
      b.send({ t: 'settings', map: 'ward' });
      a.send({ t: 'settings', map: 'basement-of-doom' });
      await sleep(150);
      check(a.state.settings.map === 'chapel', 'guests and unknown rooms can not move the table');
      a.send({ t: 'settings', map: 'motel' });
      await a.until(x => x.state.settings.map === 'motel');
      check(true, 'the host moves the table to another room');
      b.send({ t: 'look', look: { mask: 'porcelain', coat: 'bone', habit: 'drink' } });
      await a.until(x => x.state.players.find(p => p.id === b.me).look.mask === 'porcelain');
      check(true, 'a player changes face in the lobby');
      armAll([a, b]);
      await armed([a, b]);
      a.send({ t: 'start' });
      await a.until(x => x.state.phase !== 'lobby');
      b.send({ t: 'look', look: { mask: 'grin' } });
      await sleep(150);
      check(a.state.players.find(p => p.id === b.me).look.mask === 'porcelain', 'nobody changes face during a game');
      a.close(); b.close();
      const s = new Bot('xan');
      await s.open();
      s.send({ t: 'solo', name: 'xan', capable: true, bots: 3, look: { mask: 'grin' } });
      await s.until(x => x.state && x.state.players.length === 4);
      const masks = s.state.players.map(p => p.look && p.look.mask);
      check(masks.every(Boolean) && new Set(masks).size === 4, 'strangers each wear a face nobody else at the table wears');
      s.close();
    }

    // 14. every game of the house plays to a death, the file goes, and the seal opens
    for (const game of ['dice', 'cards', 'cups', 'coin', 'rope', 'wheel']) {
      for (const mode of ['one', 'last']) {
        const { bots } = await table(['p1', 'p2', 'p3'], {}, { game, mode, turnSec: 10 });
        const [a] = bots;
        armAll(bots);
        await armed(bots);
        a.send({ t: 'start' });
        await a.until(x => x.state.phase === 'over', 60000);
        await sleep(100);
        const s = a.state, dead = s.players.filter(p => p.fate === 'shot');
        check(dead.length === (mode === 'one' ? 1 : 2) && s.winners.length === (mode === 'one' ? 2 : 1), `${game}/${mode}: plays to the right number of deaths`);
        check(dead.every(p => p.deleteState === 'deleted'), `${game}/${mode}: the loser's file is deleted`);
        const bangs = a.events.filter(e => e.k === 'bang');
        check(bangs.length === dead.length && bangs.every(e => e.game === game && crypto.createHash('sha256').update(`${e.secret}:${e.nonce}`).digest('hex') === e.seal), `${game}/${mode}: every seal opens and matches`);
        check(a.events.filter(e => e.k === 'exec').length === dead.length, `${game}/${mode}: every loser is executed on screen first`);
        const plays = a.events.filter(e => e.k === 'play');
        check(plays.length > 0 && !JSON.stringify(a.events.filter(e => e.k !== 'bang' && e.k !== 'over' && !(e.k === 'play' && e.opened))).includes('"secret"'), `${game}/${mode}: the secret never leaks before it is opened`);
        if (game === 'rope') check(!JSON.stringify(s.table || {}).includes('"word"'), 'rope: the word is never in the state');
        bots.forEach(b => b.close());
      }
    }

    // 15. passes, serving a cup, and moves out of turn
    {
      const { bots } = await table(['q1', 'q2'], { q1: { autoPull: false }, q2: { autoPull: false } }, { game: 'cards', passes: 1 });
      const [a] = bots;
      armAll(bots);
      await armed(bots);
      a.send({ t: 'start' });
      await a.until(x => x.state.phase === 'turn');
      const holder = bots.find(x => x.me === a.state.turnId), other = bots.find(x => x !== holder);
      other.send({ t: 'play', move: { a: 'draw' } });
      await sleep(120);
      check(!a.events.some(e => e.k === 'play'), 'cards: a draw out of turn is ignored');
      holder.send({ t: 'play', move: { a: 'pass' } });
      await a.until(x => x.events.some(e => e.k === 'play' && e.a === 'pass'));
      await a.until(x => x.state.phase === 'turn' && x.state.turnId === other.me);
      check(a.state.players.find(p => p.id === holder.me).passes === 0, 'cards: a pass is spent');
      other.send({ t: 'play', move: { a: 'draw' } });
      await a.until(x => x.state.phase === 'turn' && x.state.turnId === holder.me || x.state.phase !== 'turn' && x.events.some(e => e.k === 'exec'), 8000);
      if (a.state.turnId === holder.me && a.state.phase === 'turn') {
        holder.send({ t: 'play', move: { a: 'pass' } });
        await sleep(150);
        check(!a.events.some(e => e.k === 'play' && e.a === 'pass' && e.id === holder.me && e.left < 0), 'cards: no pass without passes left');
        check(a.state.phase === 'turn' && a.state.turnId === holder.me, 'cards: a pass with none left is refused');
      }
      bots.forEach(b => b.close());
    }
    {
      let sawBack = false, sawKill = false;
      for (let g = 0; g < 40 && !(sawBack && sawKill); g++) {
        const { bots } = await table(['r1', 'r2'], { r1: { autoPull: false }, r2: { autoPull: false } }, { game: 'cups', cups: 5, betrayals: 1 });
        const [a] = bots;
        armAll(bots);
        await armed(bots);
        a.send({ t: 'start' });
        await a.until(x => x.state.phase === 'turn');
        const server = bots.find(x => x.me === a.state.turnId), victim = bots.find(x => x !== server);
        server.send({ t: 'play', move: { a: 'serve', cup: 2, target: victim.me } });
        await a.until(x => x.events.some(e => e.k === 'play'));
        const ev = a.events.find(e => e.k === 'play');
        if (ev.poisoned) {
          sawKill = true;
          await a.until(x => x.events.some(e => e.k === 'bang'));
          const b = a.events.find(e => e.k === 'bang');
          check(b.id === victim.me && b.by === server.me && b.how === 'poison', 'cups: a poisoned cup served to a friend kills the friend');
        } else {
          sawBack = true;
          await a.until(x => x.state.phase === 'turn');
          check(a.state.turnId === server.me && a.state.mustSelf, 'cups: a clean cup served comes back to the one who served it');
          server.send({ t: 'play', move: { a: 'serve', cup: 3, target: victim.me } });
          await sleep(150);
          check(a.events.filter(e => e.k === 'play').length === 1, 'cups: after it came back you can not serve again');
        }
        bots.forEach(b => b.close());
      }
      check(sawBack && sawKill, 'cups: saw both a clean serve and a poisoned one');
    }

    // 16. the strangers play every game
    for (const game of ['dice', 'cards', 'cups', 'coin', 'rope', 'wheel']) {
      const me = new Bot('solo-' + game);
      await me.open();
      me.send({ t: 'solo', name: 'me', capable: true, bots: 2 });
      await me.until(x => x.state);
      me.send({ t: 'settings', game, turnSec: 10 });
      await me.until(x => x.state.settings.game === game);
      me.send({ t: 'arm', name: 'mine.txt', size: 5, modified: Date.now() });
      await me.until(x => x.state.players.every(p => p.armed));
      me.send({ t: 'start' });
      await me.until(x => x.state.phase === 'over', 90000);
      const botPlays = me.events.filter(e => e.k === 'play' && e.id !== me.me).length;
      check(botPlays > 0 && me.state.winners.length === 1, `${game}: the strangers play it to the end`);
      me.close();
    }
  } catch (e) {
    failures++;
    console.log('FAIL ', e.message);
  } finally {
    srv.kill();
  }
  console.log(failures ? `\n${failures} failed` : '\nall passed');
  process.exit(failures ? 1 : 0);
}
main();
