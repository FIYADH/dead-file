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
    if (e.k === 'turn' && e.id === this.me && this.autoPull) {
      setTimeout(() => {
        if (this.spinFirst && !this.spun) { this.spun = true; this.send({ t: 'spin' }); setTimeout(() => this.send({ t: 'pull' }), 150); }
        else { this.send({ t: 'hold', on: true }); this.send({ t: 'pull' }); }
      }, 30);
    }
    if (e.k === 'bang' && e.id === this.me) setTimeout(() => this.send({ t: 'deleted', result: 'deleted' }), 40);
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
