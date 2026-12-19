'use strict';
/*
  DEAD FILE: the games of the house. Every one of them ends the same way: whoever loses, loses their file.

  revolver  the original. game.js plays it itself.
  dice      Cursed Dice. Roll the bone die. A skull kills. A six lets you curse someone with an extra roll.
  cards     Dead Man's Hand. One Death card in the deck. Draw, or burn one of your passes.
  cups      Poison Cups. One cup is poisoned. Drink one, or serve one to someone else.
  coin      Coin of Fate. Call it. Every wrong call blows out one of your candles. The last one is you.
  rope      Hangman's Rope. Guess the word a letter at a time. Every wrong letter ties a knot. The last knot hangs you.
  wheel     Wheel of Doom. Spin. Skip, reverse, curse, or death, and the wheel gets hungrier every round.

  Each table is sealed like the gun: everything hidden (the dice to come, the deck, the poisoned cup, the word,
  the wheel's stops) is decided when the table is laid, its SHA-256 seal is published, and the seal is opened
  when someone dies or the game ends, so every player's game can check that nothing moved.

  A game here is pure rules. game.js owns the clock, the events and the deaths.
*/
const { randInt, randHex, sha256hex: sha } = require('./util');

const GAMES = ['revolver', 'dice', 'cards', 'cups', 'coin', 'rope', 'wheel'];

// how each one dies, and how long the dying takes before the file goes
const HOW = { revolver: 'gun', dice: 'gun', cards: 'gun', cups: 'poison', coin: 'gun', rope: 'rope', wheel: 'gun' };

// the cards in Dead Man's Hand: one Death, one Mirror, the rest only faces
const CARD_FACES = ['the fool', 'the hermit', 'the moon', 'the tower', 'the lovers', 'the star', 'the hanged man', 'the empress',
  'the devil', 'the chariot', 'justice', 'temperance', 'the sun', 'the magician', 'strength', 'the priestess', 'judgement',
  'the world', 'the emperor', 'the wheel', 'the hierophant', 'the page of cups', 'the knight of swords'];

// the words on the gallows: all of them about the end
const WORDS = ['coffin', 'grave', 'funeral', 'widow', 'corpse', 'mourning', 'casket', 'hearse', 'epitaph', 'tombstone',
  'shroud', 'requiem', 'gallows', 'noose', 'cemetery', 'burial', 'skeleton', 'skull', 'crypt', 'ashes', 'undertaker',
  'obituary', 'vigil', 'wreath', 'lullaby', 'farewell', 'goodbye', 'darkness', 'silence', 'cellar', 'deleted', 'forgotten',
  'nobody', 'regret', 'confession', 'sorrow', 'hollow', 'lantern', 'midnight', 'buried', 'drowned', 'rotting', 'whisper',
  'executioner', 'mortuary', 'embalmer', 'sepulchre', 'ossuary', 'remains', 'last breath', 'dead file', 'no backup'];

const WHEEL_SLICES = 12;
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
// English letters by how often they turn up: the strangers guess like people do
const FREQ = 'etaoinsrhldcumfpgwybvkxjqz';

const pick = a => a[randInt(a.length)];
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function seal(secret) {
  const nonce = randHex(8);
  return { secret, nonce, seal: sha(`${secret}:${nonce}`) };
}
// a die: 1 is the skull
const die = () => 1 + randInt(6);

/* --------------------------------------------------------------------------------------------- */
/* setting up a table                                                                             */
/* --------------------------------------------------------------------------------------------- */

/**
 * @param {string} game
 * @param {object} st   the room's settings
 * @param {string[]} ids the players still alive, in seat order
 */
function setup(game, st, ids) {
  if (game === 'dice') {
    const seq = Array.from({ length: 160 }, die);
    return { game, seq, i: 0, curses: {}, rollsLeft: 0, pending: null, last: null, history: [], ...seal(seq.join('')) };
  }
  if (game === 'cards') {
    const n = [8, 12, 16].includes(st.deck) ? st.deck : 12;
    const faces = shuffle(CARD_FACES.slice()).slice(0, n - 2);
    const deck = shuffle(['death', 'mirror', ...faces]);
    return { game, deck, drawn: [], pending: null, last: null, ...seal(deck.join('|')) };
  }
  if (game === 'cups') {
    const n = [5, 7, 9].includes(st.cups) ? st.cups : 7;
    const poison = randInt(n);
    return { game, n, poison, gone: [], last: null, served: null, ...seal(`cup ${poison + 1} of ${n}`) };
  }
  if (game === 'coin') {
    const seq = Array.from({ length: 200 }, () => (randInt(2) ? 'h' : 't'));
    const lives = [1, 2, 3].includes(st.lives) ? st.lives : 2;
    const candles = {};
    for (const id of ids) candles[id] = lives;
    return { game, seq, i: 0, candles, lives, last: null, streak: 0, ...seal(seq.join('')) };
  }
  if (game === 'rope') {
    const word = pick(WORDS);
    const max = [5, 7, 9].includes(st.knots) ? st.knots : 7;
    return { game, word, guessed: [], knots: 0, max, last: null, words: 0, ...seal(word) };
  }
  if (game === 'wheel') {
    const slices = ['death', 'skip', 'safe', 'reverse', 'safe', 'curse', 'safe', 'safe', 'skip', 'safe', 'safe', 'safe'];
    // where the wheel will stop, spin after spin: a slice and a spot inside it
    const seq = Array.from({ length: 160 }, () => randInt(WHEEL_SLICES * 8));
    return { game, slices, seq, i: 0, spins: 0, dir: 1, curses: {}, spinsLeft: 0, pending: null, last: null, hunger: 0, ...seal(`${slices.join(',')}#${seq.join(',')}`) };
  }
  throw new Error('unknown game ' + game);
}

/* --------------------------------------------------------------------------------------------- */
/* what everybody may see                                                                         */
/* --------------------------------------------------------------------------------------------- */

function view(T) {
  if (!T) return null;
  const v = { game: T.game, seal: T.seal, last: T.last, pending: T.pending || null };
  if (T.game === 'dice') Object.assign(v, { curses: T.curses, rollsLeft: T.rollsLeft, history: T.history.slice(-8), rolls: T.i });
  if (T.game === 'cards') Object.assign(v, { left: T.deck.length, total: T.deck.length + T.drawn.length, drawn: T.drawn.slice(-12) });
  if (T.game === 'cups') Object.assign(v, { n: T.n, gone: T.gone, served: T.served });
  if (T.game === 'coin') Object.assign(v, { candles: T.candles, lives: T.lives, flips: T.i, streak: T.streak });
  if (T.game === 'rope') {
    const w = T.word;
    Object.assign(v, {
      mask: [...w].map(c => (c === ' ' ? ' ' : T.guessed.includes(c) ? c : '_')).join(''),
      guessed: T.guessed, knots: T.knots, max: T.max, length: w.replace(/ /g, '').length, words: T.words
    });
  }
  if (T.game === 'wheel') Object.assign(v, { slices: T.slices, dir: T.dir, curses: T.curses, spinsLeft: T.spinsLeft, spins: T.spins, hunger: T.hunger });
  return v;
}

// the chance that this play kills whoever makes it: [n, d], or null when it can not be said
function risk(T, id) {
  if (!T) return null;
  if (T.game === 'dice') return [1, 6];
  if (T.game === 'cards') return T.deck.includes('death') ? [1, T.deck.length] : [0, 1];
  if (T.game === 'cups') { const left = T.n - T.gone.length; return [1, Math.max(1, left)]; }
  if (T.game === 'coin') return (T.candles[id] || 0) <= 1 ? [1, 2] : [0, 1];
  if (T.game === 'rope') return T.knots >= T.max - 1 ? [-1, 1] : [0, 1]; // -1: the next wrong letter hangs
  if (T.game === 'wheel') return [T.slices.filter(s => s === 'death').length, WHEEL_SLICES];
  return null;
}

/* --------------------------------------------------------------------------------------------- */
/* turns                                                                                          */
/* --------------------------------------------------------------------------------------------- */

// called when a player's turn begins: how many times they must act this turn
function beginTurn(T, id) {
  if (T.game === 'dice') { T.rollsLeft = 1 + (T.curses[id] || 0); T.curses[id] = 0; T.pending = null; }
  if (T.game === 'wheel') { T.spinsLeft = 1 + (T.curses[id] || 0); T.curses[id] = 0; T.pending = null; }
  if (T.game === 'cards') T.pending = null;
  if (T.game === 'cups') T.served = null;
}

/**
 * A move by the player whose turn it is.
 * ctx: { live: ids alive in seat order, next(id, dir), passes: { id: n }, betrayals: { id: n }, mustSelf }
 * Returns null for a move that is not allowed, or
 *   { ev, ms, death: { id, how } | null, next: { id, mustSelf, keep } }
 *   ev   what everybody sees of it (goes into the 'play' event)
 *   ms   how long its animation takes before the outcome counts
 *   keep the same player goes on (more rolls to make, a curse to place)
 */
function play(T, ctx, id, move) {
  const a = move && move.a;
  const others = ctx.live.filter(x => x !== id);
  const nextOf = (from = id) => ctx.next(from, T.dir || 1);

  if (T.game === 'dice') {
    if (T.pending && T.pending.id === id) {
      if (a !== 'curse') return null;
      const t = others.includes(move.target) ? move.target : null;
      if (!t) return null;
      T.curses[t] = Math.min(2, (T.curses[t] || 0) + 1);
      T.pending = null;
      T.last = { id, a: 'curse', target: t };
      const ev = { a: 'curse', target: t, n: T.curses[t] };
      return T.rollsLeft > 0 ? { ev, ms: 900, death: null, next: { id, keep: true } } : { ev, ms: 900, death: null, next: { id: nextOf() } };
    }
    if (a !== 'roll' || T.rollsLeft <= 0) return null;
    if (T.i >= T.seq.length) return null; // never: 160 rolls
    const face = T.seq[T.i++];
    T.rollsLeft--;
    T.last = { id, a: 'roll', face };
    T.history.push({ id, face });
    const ev = { a: 'roll', face, left: T.rollsLeft, i: T.i };
    if (face === 1) return { ev, ms: 2600, death: { id, how: HOW.dice }, next: null };
    if (face === 6 && others.length) {
      T.pending = { id, kind: 'curse' };
      return { ev, ms: 2600, death: null, next: { id, keep: true } };
    }
    if (T.rollsLeft > 0) return { ev, ms: 2600, death: null, next: { id, keep: true } };
    return { ev, ms: 2600, death: null, next: { id: nextOf() } };
  }

  if (T.game === 'cards') {
    if (T.pending && T.pending.id === id) {
      if (a !== 'mirror') return null;
      const t = others.includes(move.target) ? move.target : null;
      if (!t) return null;
      T.pending = null;
      T.last = { id, a: 'mirror', target: t };
      return { ev: { a: 'mirror', target: t }, ms: 900, death: null, next: { id: t, mustSelf: true } };
    }
    if (a === 'pass') {
      if (!(ctx.passes[id] > 0) || ctx.mustSelf) return null;
      ctx.passes[id]--;
      T.last = { id, a: 'pass' };
      return { ev: { a: 'pass', left: ctx.passes[id] }, ms: 1400, death: null, next: { id: nextOf() }, spent: 'pass' };
    }
    if (a !== 'draw' || !T.deck.length) return null;
    const card = T.deck.shift();
    T.drawn.push({ id, card });
    T.last = { id, a: 'draw', card };
    const ev = { a: 'draw', card, left: T.deck.length };
    if (card === 'death') return { ev, ms: 2400, death: { id, how: HOW.cards }, next: null };
    if (card === 'mirror' && others.length) {
      T.pending = { id, kind: 'mirror' };
      return { ev, ms: 2400, death: null, next: { id, keep: true } };
    }
    return { ev, ms: 2400, death: null, next: { id: nextOf() } };
  }

  if (T.game === 'cups') {
    const cup = Number(move && move.cup);
    if (!Number.isInteger(cup) || cup < 0 || cup >= T.n || T.gone.includes(cup)) return null;
    let drinker = id, served = false;
    if (a === 'serve') {
      if (ctx.mustSelf || !(ctx.betrayals[id] > 0) || !others.includes(move.target)) return null;
      ctx.betrayals[id]--;
      drinker = move.target; served = true;
    } else if (a !== 'drink') return null;
    T.gone.push(cup);
    const poisoned = cup === T.poison;
    T.last = { id, a, cup, drinker, poisoned };
    T.served = served ? { by: id, to: drinker, cup } : null;
    const ev = { a, cup, drinker, poisoned, left: T.n - T.gone.length };
    if (poisoned) return { ev, ms: 3200, death: { id: drinker, how: HOW.cups, by: id }, next: null, spent: served ? 'betrayal' : null };
    // a clean cup served to someone else: the next one is yours
    if (served) return { ev, ms: 3200, death: null, next: { id, mustSelf: true }, spent: 'betrayal' };
    return { ev, ms: 3200, death: null, next: { id: nextOf() } };
  }

  if (T.game === 'coin') {
    if (a !== 'call' || !['h', 't'].includes(move.side)) return null;
    const side = T.seq[T.i++];
    const right = side === move.side;
    if (!right) T.candles[id] = Math.max(0, (T.candles[id] || 0) - 1);
    T.streak = right ? T.streak + 1 : 0;
    T.last = { id, a: 'call', call: move.side, side, right };
    const ev = { a: 'call', call: move.side, side, right, candles: T.candles[id], i: T.i };
    if (!right && T.candles[id] <= 0) return { ev, ms: 3000, death: { id, how: HOW.coin }, next: null };
    return { ev, ms: 3000, death: null, next: { id: nextOf() } };
  }

  if (T.game === 'rope') {
    if (a === 'guess') {
      const c = String(move.letter || '').toLowerCase();
      if (c.length !== 1 || !LETTERS.includes(c) || T.guessed.includes(c)) return null;
      T.guessed.push(c);
      const hit = T.word.includes(c);
      let solved = false, word = null;
      if (!hit) T.knots++;
      if (hit && [...T.word].every(x => x === ' ' || T.guessed.includes(x))) solved = true;
      T.last = { id, a, letter: c, hit };
      const ev = { a, letter: c, hit, knots: T.knots, count: hit ? [...T.word].filter(x => x === c).length : 0 };
      if (!hit && T.knots >= T.max) { ev.word = T.word; return { ev, ms: 1800, death: { id, how: HOW.rope }, next: null }; }
      if (solved) { word = T.word; ev.solved = word; ev.loosen = T.knots > 0 ? 1 : 0; T.knots = Math.max(0, T.knots - 1); newWord(T); ev.opened = T.opened; }
      return { ev, ms: solved ? 2600 : 1800, death: null, next: { id: nextOf() }, word };
    }
    if (a === 'solve') {
      const guess = String(move.word || '').toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
      if (!guess) return null;
      const right = guess === T.word;
      const ev = { a, guess, right };
      if (right) {
        ev.solved = T.word; ev.loosen = Math.min(2, T.knots); T.knots = Math.max(0, T.knots - 2);
        T.last = { id, a, right }; newWord(T); ev.opened = T.opened;
        return { ev, ms: 2600, death: null, next: { id: nextOf() } };
      }
      T.knots = Math.min(T.max, T.knots + 2);
      ev.knots = T.knots;
      T.last = { id, a, right };
      if (T.knots >= T.max) { ev.word = T.word; return { ev, ms: 1800, death: { id, how: HOW.rope }, next: null }; }
      return { ev, ms: 1800, death: null, next: { id: nextOf() } };
    }
    return null;
  }

  if (T.game === 'wheel') {
    if (T.pending && T.pending.id === id) {
      if (a !== 'curse') return null;
      const t = others.includes(move.target) ? move.target : null;
      if (!t) return null;
      T.curses[t] = Math.min(2, (T.curses[t] || 0) + 1);
      T.pending = null;
      T.last = { id, a: 'curse', target: t };
      const ev = { a: 'curse', target: t, n: T.curses[t] };
      return T.spinsLeft > 0 ? { ev, ms: 900, death: null, next: { id, keep: true } } : { ev, ms: 900, death: null, next: { id: nextOf() } };
    }
    if (a !== 'spin' || T.spinsLeft <= 0) return null;
    const stop = T.seq[T.i++ % T.seq.length];
    const slice = Math.floor(stop / 8), spot = (stop % 8 + 0.5) / 8;
    const what = T.slices[slice];
    T.spinsLeft--;
    T.spins++;
    T.last = { id, a: 'spin', slice, what };
    const ev = { a: 'spin', slice, spot, what, turns: 3 + randInt(3) };
    // every full round of the table the wheel gets hungrier: one more safe slice turns black
    let fed = null;
    if (what !== 'death' && T.spins % Math.max(2, ctx.live.length) === 0) {
      const safe = T.slices.map((s, k) => (s === 'safe' ? k : -1)).filter(k => k >= 0);
      if (safe.length > 1) { fed = pick(safe); T.slices[fed] = 'death'; T.hunger++; ev.fed = fed; }
    }
    if (what === 'death') return { ev, ms: 5200, death: { id, how: HOW.wheel }, next: null };
    if (what === 'curse' && others.length) { T.pending = { id, kind: 'curse' }; return { ev, ms: 5200, death: null, next: { id, keep: true } }; }
    if (T.spinsLeft > 0) return { ev, ms: 5200, death: null, next: { id, keep: true } };
    if (what === 'reverse') { T.dir = -(T.dir || 1); return { ev, ms: 5200, death: null, next: { id: ctx.next(id, T.dir) } }; }
    if (what === 'skip') { const n1 = nextOf(); return { ev, ms: 5200, death: null, next: { id: ctx.live.length > 2 ? nextOf(n1) : n1, skipped: n1 } }; }
    return { ev, ms: 5200, death: null, next: { id: nextOf() } };
  }
  return null;
}

function newWord(T) {
  T.opened = { seal: T.seal, secret: T.secret, nonce: T.nonce };
  const used = new Set([T.word]);
  T.word = pick(WORDS.filter(w => !used.has(w)));
  T.guessed = [];
  T.words++;
  // the old seal opens with the solved word; the new word gets a seal of its own
  Object.assign(T, seal(T.word));
}

// what the clock does when a player freezes: the least they could have done
function auto(T, ctx, id) {
  const others = ctx.live.filter(x => x !== id);
  if (T.pending && T.pending.id === id) return { a: T.pending.kind, target: pick(others) };
  if (T.game === 'dice') return { a: 'roll' };
  if (T.game === 'cards') return { a: 'draw' };
  if (T.game === 'cups') return { a: 'drink', cup: pick(freeCups(T)) };
  if (T.game === 'coin') return { a: 'call', side: randInt(2) ? 'h' : 't' };
  if (T.game === 'rope') return { a: 'guess', letter: pick([...LETTERS].filter(c => !T.guessed.includes(c))) };
  if (T.game === 'wheel') return { a: 'spin' };
  return null;
}
const freeCups = T => Array.from({ length: T.n }, (_, k) => k).filter(k => !T.gone.includes(k));

// the strangers: they play like scared people, and they turn on the one real person at the table more often than not
function bot(T, ctx, id, people) {
  const others = ctx.live.filter(x => x !== id);
  const victim = () => { const ps = others.filter(x => people.includes(x)); return ps.length && randInt(100) < 65 ? pick(ps) : pick(others); };
  if (T.pending && T.pending.id === id) return { a: T.pending.kind, target: victim() };
  if (T.game === 'cards') {
    const r = T.deck.length ? 1 / T.deck.length : 0;
    if (ctx.passes[id] > 0 && !ctx.mustSelf && (r >= 0.25 || randInt(100) < 15)) return { a: 'pass' };
    return { a: 'draw' };
  }
  if (T.game === 'cups') {
    const free = freeCups(T);
    if (ctx.betrayals[id] > 0 && !ctx.mustSelf && others.length && (free.length <= 3 ? randInt(100) < 55 : randInt(100) < 22)) {
      return { a: 'serve', cup: pick(free), target: victim() };
    }
    return { a: 'drink', cup: pick(free) };
  }
  if (T.game === 'rope') {
    const left = [...FREQ].filter(c => !T.guessed.includes(c));
    // they almost never try to solve it outright, unless only a letter or two is missing
    const missing = [...new Set([...T.word].filter(c => c !== ' ' && !T.guessed.includes(c)))].length;
    if (missing === 1 && randInt(100) < 50) return { a: 'solve', word: T.word };
    const k = Math.min(left.length - 1, randInt(Math.min(6, left.length)));
    return { a: 'guess', letter: left[k] };
  }
  return auto(T, ctx, id);
}

module.exports = { GAMES, HOW, setup, view, risk, beginTurn, play, auto, bot, freeCups, WHEEL_SLICES };
