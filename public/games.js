'use strict';
/* DEAD FILE: the games of the house, as the page shows them.
   The server (modes.js) decides everything; this only draws the rules, the state and the controls,
   and puts words to what happened. window.House is used by app.js. */
(() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // [key, name, one line, the verb on the button, how it kills]
  const LIST = [
    ['revolver', 'the revolver', 'seven chambers. hold the trigger.', 'pull', 'gun'],
    ['dice', 'cursed dice', 'roll the bone die. the skull kills. a six curses someone.', 'roll', 'gun'],
    ['cards', "dead man's hand", 'one death card in the deck. draw, or burn a pass.', 'draw', 'gun'],
    ['cups', 'poison cups', 'one cup is poisoned. drink, or serve it to someone.', 'drink', 'poison'],
    ['coin', 'coin of fate', 'call it. every wrong call blows out a candle.', 'flip', 'gun'],
    ['rope', "hangman's rope", 'guess the word. every wrong letter ties a knot.', 'guess', 'rope'],
    ['wheel', 'wheel of doom', 'spin. skip, reverse, curse, or death. it gets hungrier.', 'spin', 'gun']
  ];
  const info = k => LIST.find(g => g[0] === k) || LIST[0];
  // one small engraving per game, for the picker
  const ICON = {
    revolver: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="6.6" r="1.9"/><circle cx="16.7" cy="9.3" r="1.9"/><circle cx="16.7" cy="14.7" r="1.9"/><circle cx="12" cy="17.4" r="1.9"/><circle cx="7.3" cy="14.7" r="1.9"/><circle cx="7.3" cy="9.3" r="1.9"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.6"/><circle cx="15" cy="10" r="1.6"/><path d="M10 15.5h4"/>',
    cards: '<rect x="7" y="3.5" width="11" height="15.5" rx="1.6" transform="rotate(12 12 12)"/><rect x="5" y="5" width="11" height="15.5" rx="1.6" transform="rotate(-8 12 12)"/><path d="M10.5 10.5l2 2.5 2-2.5-2-2.5z"/>',
    cups: '<path d="M6 4h12c0 6-2.5 9-6 9.5C8.5 13 6 10 6 4z"/><path d="M12 13.5V19M8 20h8"/><path d="M8.5 7h7"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="6"/><path d="M12 8.5v7M10 10h3.5a1.5 1.5 0 0 1 0 3H10"/>',
    rope: '<path d="M5 21h9M8 21V3h9v3"/><circle cx="17" cy="9" r="2.8"/><path d="M17 11.8V15"/>',
    wheel: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/><path d="M12 1.5l1.6 2.5h-3.2z"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ''}</svg>`;
  const FACE = ['', 'skull', 'two', 'three', 'four', 'five', 'six'];
  const SLICE = { death: 'death', skip: 'skip', reverse: 'reverse', curse: 'curse', safe: 'mercy' };
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII'];
  const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

  /* ---------------- little pictures ---------------- */
  // a die face: pips, or the skull on the one
  function dieSVG(face, cls = '') {
    const P = { 1: [], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]],
      5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] }[face] || [];
    const skull = face === 1 ? `<g class="skull"><path d="M50 22c-15 0-25 10-25 24 0 8 4 13 8 16v8h34v-8c4-3 8-8 8-16 0-14-10-24-25-24z"/>
      <circle class="eye" cx="40" cy="47" r="6.5"/><circle class="eye" cx="60" cy="47" r="6.5"/><path class="eye" d="M50 54l-4 7h8z"/>
      <path class="teeth" d="M38 70v8M44 70v9M50 70v9M56 70v9M62 70v8"/></g>` : '';
    return `<svg class="die ${cls}" viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="5" width="90" height="90" rx="16"/>${P.map(([x, y]) => `<circle class="pip" cx="${x}" cy="${y}" r="8.5"/>`).join('')}${skull}</svg>`;
  }
  function cupSVG(state, n) {
    return `<svg class="cup ${state}" viewBox="0 0 40 60" aria-hidden="true"><path class="bowl" d="M5 6h30c0 14-5 24-15 26C10 30 5 20 5 6z"/>
      <path class="wine" d="M8 10h24c-1 10-5 17-12 18-7-1-11-8-12-18z"/><path class="stem" d="M18 32h4v14h-4z"/><path class="foot" d="M9 50c0-3 5-5 11-5s11 2 11 5z"/>
      <text x="20" y="59">${n}</text></svg>`;
  }
  function candleSVG(lit) {
    return `<svg class="candle ${lit ? 'lit' : 'out'}" viewBox="0 0 20 44" aria-hidden="true"><path class="flame" d="M10 2c3 5 4 8 4 10a4 4 0 0 1-8 0c0-2 1-5 4-10z"/>
      <path class="smoke" d="M10 14c-3-3 3-5 0-8"/><rect class="wax" x="6" y="16" width="8" height="26" rx="1.5"/><path class="wick" d="M10 13v4"/></svg>`;
  }
  // the gallows, drawn knot by knot
  function gallowsSVG(knots, max) {
    const parts = [
      '<path d="M8 92h56"/>', '<path d="M20 92V8"/>', '<path d="M20 8h44"/>', '<path d="M20 22L34 8"/>', '<path class="rope" d="M58 8v14"/>',
      '<circle class="noose" cx="58" cy="28" r="6"/>', '<path class="body" d="M58 34v26"/>', '<path class="body" d="M58 40l-10 10M58 40l10 10"/>',
      '<path class="body" d="M58 60l-8 16M58 60l8 16"/>'
    ];
    const shown = Math.round((knots / max) * parts.length);
    return `<svg class="gallows" viewBox="0 0 72 100" aria-hidden="true">${parts.map((p, i) => p.replace('<path', `<path data-on="${i < shown ? 1 : 0}"`).replace('<circle', `<circle data-on="${i < shown ? 1 : 0}"`)).join('')}</svg>`;
  }
  function wheelSVG(slices, at = null) {
    const n = slices.length, R = 46;
    let s = '';
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
      const p = (a, r) => `${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`;
      s += `<path class="sl ${slices[i]}${at === i ? ' at' : ''}" d="M50 50L${p(a0, R)}A${R} ${R} 0 0 1 ${p(a1, R)}Z"/>`;
      const am = (a0 + a1) / 2;
      const mark = { death: '✝', skip: '»', reverse: '↺', curse: '☽', safe: '' }[slices[i]];
      if (mark) s += `<text x="${(50 + Math.cos(am) * 33).toFixed(1)}" y="${(50 + Math.sin(am) * 33 + 3.5).toFixed(1)}">${mark}</text>`;
    }
    return `<svg class="wheel" viewBox="0 0 100 100" aria-hidden="true">${s}<circle class="hub" cx="50" cy="50" r="7"/><path class="ptr" d="M50 0l5 9h-10z"/></svg>`;
  }

  /* ---------------- the factory: app.js hands over what it knows ---------------- */
  function create(h) {
    const { player, nameOf, me } = h; // me(): my id
    const you = id => id === me();
    const who = (id, cap) => (you(id) ? (cap ? 'You' : 'you') : esc(nameOf(id)));
    const whoSpoken = id => (you(id) ? 'you' : nameOf(id));

    // the rules a host picks, under the game picker
    function rules(st, seg) {
      const g = st.game || 'revolver';
      const rows = [];
      if (g === 'revolver') {
        rows.push(['live rounds', seg('rounds', [[1, '1'], [2, '2'], [3, '3']])], ['spins each', seg('spins', [[0, 'none'], [1, '1'], [2, '2']])],
          ['betrayals', seg('betrayals', [[0, 'none'], [1, '1'], [2, '2']])]);
      }
      if (g === 'cards') rows.push(['deck', seg('deck', [[8, '8 cards'], [12, '12'], [16, '16']])], ['passes each', seg('passes', [[0, 'none'], [1, '1'], [2, '2']])]);
      if (g === 'cups') rows.push(['cups', seg('cups', [[5, '5'], [7, '7'], [9, '9']])], ['serve a cup', seg('betrayals', [[0, 'never'], [1, 'once'], [2, 'twice']])]);
      if (g === 'coin') rows.push(['candles each', seg('lives', [[1, '1'], [2, '2'], [3, '3']])]);
      if (g === 'rope') rows.push(['knots to hang', seg('knots', [[5, '5'], [7, '7'], [9, '9']])]);
      return rows;
    }

    function gamePicker(st, host) {
      const g = st.game || 'revolver';
      return `<div><div class="gpick" role="radiogroup" aria-label="the game">${LIST.map(([k, name, line]) => `<button type="button" role="radio" aria-checked="${k === g}" class="gp gp-${k}${k === g ? ' on' : ''}"${host ? ` data-act="set" data-k="game" data-v="${k}"` : ' disabled'} title="${esc(line)}">${icon(k)}<span>${esc(name)}</span></button>`).join('')}</div>
        <p class="gp-line">${esc(info(g)[2])}</p></div>`;
    }

    // the odds line at the top of the table
    function odds(S) {
      const t = S.table, r = S.risk;
      if (!t) return null;
      const p = player(S.turnId);
      if (t.game === 'dice') return { lbl: 'each roll', big: '1 in 6', certain: false };
      if (t.game === 'cards') return { lbl: `${t.left} cards left`, big: `1 in ${t.left}`, certain: t.left <= 1 };
      if (t.game === 'cups') { const left = t.n - t.gone.length; return { lbl: `${left} cups left`, big: `1 in ${left}`, certain: left <= 1 }; }
      if (t.game === 'coin') { const c = p ? t.candles[p.id] || 0 : 0; return { lbl: p ? `${p.name}: ${c} candle${c === 1 ? '' : 's'}` : 'the coin', big: c <= 1 ? '1 in 2' : 'heads or tails', certain: false }; }
      if (t.game === 'rope') return { lbl: `${t.knots} of ${t.max} knots`, big: t.knots >= t.max - 1 ? 'one knot left' : `${t.max - t.knots} knots left`, certain: t.knots >= t.max - 1 };
      if (t.game === 'wheel') { const d = t.slices.filter(s => s === 'death').length; return { lbl: d > 1 ? `${d} black slices` : 'one black slice', big: `${d} in ${t.slices.length}`, certain: false }; }
      return r ? { lbl: '', big: `${r[0]} in ${r[1]}` } : null;
    }
    // 0..1: how bad it is, for the heartbeat and the light
    function danger(S) {
      const t = S.table;
      if (!t) return 0;
      if (t.game === 'dice') return 0.25;
      if (t.game === 'cards') return Math.min(1, (1 / Math.max(1, t.left) - 1 / t.total) / (1 - 1 / t.total) * 1.2 + 0.1);
      if (t.game === 'cups') { const left = t.n - t.gone.length; return Math.min(1, (1 / left - 1 / t.n) / (1 - 1 / t.n) * 1.2 + 0.1); }
      if (t.game === 'coin') { const c = t.candles[S.turnId] || 0; return c <= 1 ? 0.75 : 0.25; }
      if (t.game === 'rope') return Math.min(1, t.knots / t.max);
      if (t.game === 'wheel') return Math.min(1, t.slices.filter(s => s === 'death').length / 6);
      return 0;
    }

    // the picture where the cylinder is for the revolver
    function hud(S) {
      const t = S.table;
      if (!t) return '';
      // while it is still rolling, flipping, turning: no answer yet
      const hidden = S.phase === 'suspense' && !S.exec;
      const last = hidden && t.last && ['roll', 'draw', 'call', 'spin', 'drink', 'serve'].includes(t.last.a) ? null : t.last;
      if (t.game === 'dice') {
        const face = last && last.a === 'roll' ? last.face : 6;
        const curses = Object.entries(t.curses || {}).filter(([, n]) => n > 0);
        return `<div class="hud-g hud-dice">${dieSVG(face, last ? 'shown' : 'idle')}
          ${curses.length ? `<div class="hud-sub">${curses.map(([id, n]) => `<span class="curse">☽ ${esc(nameOf(id))} rolls ${n + 1}x</span>`).join('')}</div>` : ''}</div>`;
      }
      if (t.game === 'cards') {
        const k = Math.min(10, t.left);
        return `<div class="hud-g hud-cards"><div class="deck" style="--n:${k}">${Array.from({ length: k }, (_, i) => `<i style="--i:${i}"></i>`).join('')}<b>${t.left}</b></div>
          <div class="fan">${(hidden && t.last && t.last.a === 'draw' ? t.drawn.slice(0, -1) : t.drawn).slice(-5).map(d => `<span class="card${d.card === 'death' ? ' death' : d.card === 'mirror' ? ' mirror' : ''}" title="${esc(nameOf(d.id))}">${esc(d.card === 'death' ? 'death' : d.card === 'mirror' ? 'the mirror' : d.card)}</span>`).join('')}</div></div>`;
      }
      if (t.game === 'cups') {
        return `<div class="hud-g hud-cups">${Array.from({ length: t.n }, (_, i) => cupSVG(t.gone.includes(i) ? (last && last.cup === i && last.poisoned ? 'poison' : 'empty') : 'full', i + 1)).join('')}</div>`;
      }
      if (t.game === 'coin') {
        const alive = S.players.filter(p => p.alive || t.candles[p.id] === 0);
        return `<div class="hud-g hud-coin"><div class="coin-face ${last ? (last.side === 'h' ? 'h' : 't') : 'h'}"><span>${last ? (last.side === 'h' ? 'heads' : 'tails') : 'fate'}</span></div>
          <div class="candles">${alive.map(p => `<div class="cand-row${p.id === S.turnId ? ' now' : ''}"><span>${esc(you(p.id) ? 'you' : p.name)}</span>${Array.from({ length: t.lives }, (_, i) => candleSVG(i < (t.candles[p.id] || 0))).join('')}</div>`).join('')}</div></div>`;
      }
      if (t.game === 'rope') {
        return `<div class="hud-g hud-rope">${gallowsSVG(t.knots, t.max)}<div><div class="word">${[...t.mask].map(c => (c === ' ' ? '<i class="sp"></i>' : `<i>${c === '_' ? '' : esc(c)}</i>`)).join('')}</div>
          <div class="tried">${t.guessed.map(c => `<s class="${t.mask.includes(c) ? 'hit' : 'miss'}">${esc(c)}</s>`).join('')}</div></div></div>`;
      }
      if (t.game === 'wheel') {
        const curses = Object.entries(t.curses || {}).filter(([, n]) => n > 0);
        return `<div class="hud-g hud-wheel">${wheelSVG(t.slices, last && last.a === 'spin' ? last.slice : null)}
          <div class="hud-sub"><span>${t.dir === -1 ? '↺ the table turns back' : '↻'}</span>${curses.map(([id, n]) => `<span class="curse">☽ ${esc(nameOf(id))} spins ${n + 1}x</span>`).join('')}</div></div>`;
      }
      return '';
    }

    // the caption under the odds
    function caption(S) {
      const t = S.table;
      if (!t) return '';
      const p = player(S.turnId);
      if (S.phase === 'loading') return { dice: 'the dice are warmed in a dead hand.', cards: 'the deck is shuffled. one card in it is death.', cups: `${t.n} cups are poured. one of them is poisoned.`, coin: 'the candles are lit. the coin is old.', rope: 'the rope is measured. a word is chosen.', wheel: 'the wheel is oiled. one slice is black.' }[t.game] || '';
      if (!p) return '';
      if (t.pending && t.pending.id === p.id) return t.pending.kind === 'mirror' ? `<b>${who(p.id, true)}</b> turned the mirror. who draws next?` : `<b>${who(p.id, true)}</b> rolled a curse. who gets it?`;
      if (t.game === 'dice') return t.rollsLeft > 1 ? `<b>${who(p.id, true)}</b> is cursed: ${t.rollsLeft} rolls.` : 'a skull kills. a six curses.';
      if (t.game === 'cards') return t.left <= 1 ? 'the last card is death.' : `one of these ${t.left} is death.`;
      if (t.game === 'cups') return S.mustSelf ? `it came back to <b>${who(p.id)}</b>. drink.` : t.n - t.gone.length <= 1 ? 'the last cup is the poisoned one.' : 'one of these is poisoned.';
      if (t.game === 'coin') return (t.candles[p.id] || 0) <= 1 ? `<b>${who(p.id, true)}</b> has one candle left.` : 'a wrong call blows out a candle.';
      if (t.game === 'rope') return t.knots >= t.max - 1 ? '<b class="blood">the next wrong letter hangs.</b>' : `${t.length} letters. every wrong one ties a knot.`;
      if (t.game === 'wheel') return t.spinsLeft > 1 ? `<b>${who(p.id, true)}</b> is cursed: ${t.spinsLeft} spins.` : 'every round, one more slice turns black.';
      return '';
    }

    // the controls when it is your turn: [the button, the line, the extra row]
    function controls(S, sel) {
      const t = S.table, meP = player(me());
      const others = S.players.filter(p => p.alive && !you(p.id));
      const targets = (kind, label) => `<div class="aim-row"><span class="rule-k">${label}</span><div class="seg">${others.map(p => `<button type="button" data-act="play" data-move='${esc(JSON.stringify({ a: kind, target: p.id }))}'>${esc(p.name)}</button>`).join('')}</div></div>`;
      if (t.pending && t.pending.id === me()) {
        if (t.pending.kind === 'mirror') return { verb: null, big: 'you drew <b>the mirror</b>. choose who draws the next card.', row: targets('mirror', 'next to draw') };
        return { verb: null, big: 'you rolled the curse. choose who must ' + (t.game === 'wheel' ? 'spin' : 'roll') + ' twice.', row: targets('curse', 'curse') };
      }
      if (t.game === 'dice') return { verb: 'roll', move: { a: 'roll' }, big: t.rollsLeft > 1 ? `you are cursed. <b>${t.rollsLeft} rolls</b>. every one can be the skull.` : 'roll the bone die. a <b>skull</b> and the gun is yours. a <b>six</b> curses someone.' };
      if (t.game === 'cards') {
        const pass = S.settings.passes > 0 ? (meP.passes > 0 && !S.mustSelf ? `<button type="button" class="btn btn-ghost" data-act="play" data-move='{"a":"pass"}'>burn a pass &middot; ${meP.passes} left</button>` : `<span class="fine">${S.mustSelf ? 'the mirror chose you. draw.' : 'no passes left.'}</span>`) : '';
        return { verb: 'draw', move: { a: 'draw' }, big: t.left <= 1 ? 'one card left. it is <b>death</b>.' : `one of these <b>${t.left}</b> cards is death. draw.`, extra: pass };
      }
      if (t.game === 'cups') {
        const free = Array.from({ length: t.n }, (_, i) => i).filter(i => !t.gone.includes(i));
        const cup = free.includes(sel.cup) ? sel.cup : null;
        const target = sel.target && others.some(p => p.id === sel.target) && meP.betrayals > 0 && !S.mustSelf ? sel.target : null;
        const cups = `<div class="aim-row"><span class="rule-k">the cup</span><div class="seg cups-pick">${free.map(i => `<button type="button" class="${cup === i ? 'on' : ''}" data-act="sel" data-k="cup" data-v="${i}">${i + 1}</button>`).join('')}</div></div>`;
        const serve = S.settings.betrayals > 0 ? `<div class="aim-row"><span class="rule-k">for</span><div class="seg">
          <button type="button" class="${!target ? 'on' : ''}" data-act="sel" data-k="target" data-v="">yourself</button>
          ${others.map(p => `<button type="button" class="${target === p.id ? 'on betray' : ''}" data-act="sel" data-k="target" data-v="${p.id}"${meP.betrayals > 0 && !S.mustSelf ? '' : ' disabled'}>${esc(p.name)}</button>`).join('')}
          </div><span class="fine">${S.mustSelf ? 'this one is yours.' : meP.betrayals > 0 ? `serve ${meP.betrayals} more` : 'no serving left'}</span></div>` : '';
        const tn = target ? player(target) : null;
        return {
          verb: cup === null ? null : target ? 'serve' : 'drink', move: cup === null ? null : target ? { a: 'serve', cup, target } : { a: 'drink', cup }, betray: !!target,
          big: cup === null ? `choose a cup. one of these <b>${free.length}</b> is poisoned.` : target ? `you serve cup ${cup + 1} to <b>${esc(tn.name)}</b>. if it is clean, the next one is yours.` : `cup ${cup + 1}. ${free.length <= 1 ? 'it is the poisoned one.' : 'drink it.'}`,
          row: cups + serve
        };
      }
      if (t.game === 'coin') {
        const c = t.candles[me()] || 0;
        const side = sel.side === 'h' || sel.side === 't' ? sel.side : null;
        return {
          verb: side ? 'flip' : null, move: side ? { a: 'call', side } : null,
          big: side ? `you call <b>${side === 'h' ? 'heads' : 'tails'}</b>. ${c <= 1 ? 'your last candle.' : `${c} candles left.`}` : `call it. ${c <= 1 ? '<b class="blood">your last candle.</b>' : `wrong, and one of your ${c} candles goes out.`}`,
          row: `<div class="aim-row"><span class="rule-k">you call</span><div class="seg coin-pick"><button type="button" class="${side === 'h' ? 'on' : ''}" data-act="sel" data-k="side" data-v="h">heads</button><button type="button" class="${side === 't' ? 'on' : ''}" data-act="sel" data-k="side" data-v="t">tails</button></div></div>`
        };
      }
      if (t.game === 'rope') {
        const keys = [...LETTERS].map(c => {
          const used = t.guessed.includes(c);
          return `<button type="button" class="key${used ? (t.mask.includes(c) ? ' hit' : ' miss') : ''}" data-act="play" data-move='{"a":"guess","letter":"${c}"}'${used ? ' disabled' : ''}>${c}</button>`;
        }).join('');
        return {
          verb: null, wide: true,
          big: t.knots >= t.max - 1 ? 'one knot left. <b class="blood">a wrong letter and you hang.</b>' : `guess a letter. type it, or click. a wrong one ties knot ${t.knots + 1} of ${t.max}.`,
          row: `<div class="keyboard">${keys}</div><form class="solve" data-solve="1"><input id="solveIn" maxlength="24" spellcheck="false" autocomplete="off" placeholder="or say the whole word"><button type="submit" class="btn btn-ghost">say it</button><span class="fine">right: two knots loosen. wrong: two more.</span></form>`
        };
      }
      if (t.game === 'wheel') return { verb: 'spin', move: { a: 'spin' }, big: t.spinsLeft > 1 ? `you are cursed: <b>${t.spinsLeft} spins</b>.` : `spin the wheel. <b>${t.slices.filter(s => s === 'death').length}</b> of ${t.slices.length} slices are black.` };
      return { verb: null, big: '' };
    }

    // what the log and the narrator say about a play: [log line, red?, spoken]
    function said(e) {
      const n = who(e.id, true), ns = whoSpoken(e.id);
      if (e.a === 'roll') {
        if (e.face === 1) return [`${n} rolled the skull.`, true, 'The skull.'];
        if (e.face === 6) return [`${n} rolled a six. a curse.`, true, 'Six. A curse.'];
        return [`${n} rolled a ${FACE[e.face]}. ${you(e.id) ? 'you live' : 'lives'}.`, false, pick(['Not this time.', FACE[e.face] + '.', 'Lucky.'])];
      }
      if (e.a === 'curse') return [`${n} cursed ${who(e.target)}: ${e.n + 1} ${e.game === 'wheel' ? 'spins' : 'rolls'} next turn.`, true, `${whoSpoken(e.target)} is cursed.`];
      if (e.a === 'draw') {
        if (e.card === 'death') return [`${n} drew death.`, true, 'Death.'];
        if (e.card === 'mirror') return [`${n} drew the mirror.`, true, 'The mirror.'];
        return [`${n} drew ${esc(e.card)}. ${e.left} cards left.`, false, e.card];
      }
      if (e.a === 'pass') return [`${n} burned a pass.`, false, `${ns} passes.`];
      if (e.a === 'mirror') return [`the mirror points at ${who(e.target)}.`, true, `${whoSpoken(e.target)}. Draw.`];
      if (e.a === 'drink' || e.a === 'serve') {
        const d = who(e.drinker);
        const head = e.a === 'serve' ? `${n} served cup ${e.cup + 1} to ${d}.` : `${n} drank cup ${e.cup + 1}.`;
        return [e.poisoned ? `${head} it was poisoned.` : `${head} clean.`, e.poisoned || e.a === 'serve', e.poisoned ? 'Poison.' : e.a === 'serve' ? `${whoSpoken(e.drinker)} drinks.` : pick(['Clean.', 'Water.', 'Not this one.'])];
      }
      if (e.a === 'call') {
        const side = e.side === 'h' ? 'heads' : 'tails';
        return e.right ? [`${n} called ${e.call === 'h' ? 'heads' : 'tails'}. ${side}.`, false, `${side[0].toUpperCase() + side.slice(1)}. Right.`]
          : [`${n} called ${e.call === 'h' ? 'heads' : 'tails'}. ${side}. a candle goes out${e.candles ? `, ${e.candles} left` : ''}.`, true, e.candles ? 'Wrong. A candle goes out.' : 'Wrong. The last candle.'];
      }
      if (e.a === 'guess') {
        if (e.solved) return [`${n} guessed ${e.letter.toUpperCase()}. the word was "${esc(e.solved)}".${e.loosen ? ' a knot loosens.' : ''}`, false, `${e.solved}.`];
        return e.hit ? [`${n} guessed ${e.letter.toUpperCase()}. ${e.count > 1 ? e.count + ' of them' : 'it is there'}.`, false, `${e.letter.toUpperCase()}. Yes.`]
          : [`${n} guessed ${e.letter.toUpperCase()}. no. knot ${e.knots}.`, true, `No. Knot ${e.knots}.`];
      }
      if (e.a === 'solve') return e.right ? [`${n} said "${esc(e.guess)}". right. the rope loosens.`, false, 'Right.'] : [`${n} said "${esc(e.guess)}". wrong. two knots.`, true, 'Wrong. Two knots.'];
      if (e.a === 'spin') {
        const w = SLICE[e.what];
        const fed = e.fed != null ? ' the wheel grows hungrier.' : '';
        return [`${n} spun: ${w}.${fed}`, e.what !== 'safe', { death: 'Death.', skip: 'Skip.', reverse: 'Reverse.', curse: 'A curse.', safe: 'Mercy.' }[e.what]];
      }
      return [`${n} played.`, false, ''];
    }

    function loadLine(e) {
      return { dice: ['the bone die is on the table.', 'The dice.'], cards: ['the deck is shuffled. one card is death.', 'One card is death.'],
        cups: ['the cups are poured. one is poisoned.', 'One cup is poisoned.'], coin: ['the candles are lit.', 'Call it.'],
        rope: ['a word is chosen. the rope is ready.', 'Guess the word.'], wheel: ['the wheel is set. one slice is black.', 'Spin.'] }[e.game] || ['', ''];
    }
    function turnLine(S, id) {
      const t = S.table, g = t && t.game, n = who(id, true);
      const v = { dice: 'rolls', cards: 'draws', cups: 'chooses a cup', coin: 'calls the coin', rope: 'guesses', wheel: 'spins' }[g] || 'plays';
      return you(id) ? `your turn. ${{ dice: 'roll.', cards: 'draw.', cups: 'choose a cup.', coin: 'call it.', rope: 'a letter.', wheel: 'spin.' }[g] || ''}` : `${n} ${v}.`;
    }
    function execLine(e) {
      const n = who(e.id, true);
      if (e.how === 'poison') return [`${n} ${you(e.id) ? 'are' : 'is'} choking.`, 'Poison.'];
      if (e.how === 'rope') return [`the rope drops around ${you(e.id) ? 'your' : esc(nameOf(e.id)) + "'s"} neck.`, 'The rope.'];
      return [`${n} ${you(e.id) ? 'pick' : 'picks'} up the gun. it is loaded. it will fire.`, you(e.id) ? 'Pick up the gun.' : `${nameOf(e.id)} takes the gun.`];
    }
    // the kicker over a death
    function deathKicker(how, game) {
      if (how === 'poison') return 'the cup was poisoned';
      if (how === 'rope') return 'the last knot';
      return { dice: 'the skull came up', cards: 'death was in the deck', coin: 'the last candle went out', wheel: 'the wheel stopped on black' }[game] || '';
    }
    async function verify(e) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${e.secret}:${e.nonce}`));
        const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
        return hex === e.seal;
      } catch { return null; }
    }
    function sealWhat(e) {
      if (e.game === 'cups') return `the poison was in ${e.secret}`;
      if (e.game === 'rope') return `the word was "${e.secret}"`;
      if (e.game === 'cards') return 'the deck was in that order from the start';
      if (e.game === 'dice') return 'every roll was decided before the first';
      if (e.game === 'coin') return 'every flip was decided before the first';
      if (e.game === 'wheel') return 'every stop was decided before the first spin';
      return '';
    }
    return { rules, gamePicker, odds, danger, hud, caption, controls, said, loadLine, turnLine, execLine, deathKicker, verify, sealWhat, info };
  }

  window.House = { LIST, info, create, dieSVG };
})();
