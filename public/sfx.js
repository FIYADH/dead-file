'use strict';
/* DEAD FILE: every sound is synthesized here, no audio files. */
window.SFX = (() => {
  let ctx = null, comp, muffle, out, verb, noiseBuf, drone = null, tens = null;
  let muted = localStorage.getItem('df_mute') === '1';
  let bpm = 0, heartGain = 0.5, heartTimer = null;
  const beatListeners = [];

  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12; comp.knee.value = 6; comp.ratio.value = 10;
    comp.attack.value = 0.002; comp.release.value = 0.3;
    muffle = ctx.createBiquadFilter();
    muffle.type = 'lowpass'; muffle.frequency.value = 18000; muffle.Q.value = 0.4;
    out = ctx.createGain();
    out.gain.value = muted ? 0 : 0.9;
    muffle.connect(comp); comp.connect(out); out.connect(ctx.destination);

    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    verb = ctx.createConvolver();
    verb.buffer = impulse(2.6, 3.4);
    const vg = ctx.createGain(); vg.gain.value = 0.32;
    verb.connect(vg); vg.connect(muffle);
  }

  function impulse(sec, decay) {
    const len = Math.floor(ctx.sampleRate * sec);
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return b;
  }

  const ok = () => !!ctx && ctx.state !== 'closed';
  const now = () => ctx.currentTime;

  function shape(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  function noise({ t = now(), dur = 0.1, type = 'bandpass', f = 3000, f2 = null, q = 1, peak = 0.5, a = 0.002, wet = 0, dest = null }) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf; src.loop = true;
    const fl = ctx.createBiquadFilter();
    fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + dur);
    const g = ctx.createGain();
    shape(g, t, a, peak, dur);
    src.connect(fl); fl.connect(g); g.connect(dest || muffle);
    if (wet) { const w = ctx.createGain(); w.gain.value = wet; g.connect(w); w.connect(verb); }
    src.start(t, Math.random() * 1.5);
    src.stop(t + a + dur + 0.05);
  }

  function tone({ t = now(), f = 440, f2 = null, dur = 0.2, type = 'sine', peak = 0.3, a = 0.004, wet = 0, dest = null }) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + dur);
    const g = ctx.createGain();
    shape(g, t, a, peak, dur);
    o.connect(g); g.connect(dest || muffle);
    if (wet) { const w = ctx.createGain(); w.gain.value = wet; g.connect(w); w.connect(verb); }
    o.start(t);
    o.stop(t + a + dur + 0.05);
  }

  /* ---- heart ---- */
  function thump(t, f0, f1, peak, dur) {
    tone({ t, f: f0, f2: f1, dur, type: 'sine', peak, a: 0.01 });
    noise({ t, dur: dur * 0.5, type: 'lowpass', f: 150, q: 0.7, peak: peak * 0.3, a: 0.006 });
  }
  function beat() {
    if (!bpm) { heartTimer = null; return; }
    if (ok() && heartGain > 0) {
      const t = now() + 0.02;
      thump(t, 64, 40, heartGain, 0.16);
      thump(t + 0.17, 56, 36, heartGain * 0.7, 0.14);
    }
    for (const fn of beatListeners) fn(bpm);
    heartTimer = setTimeout(beat, 60000 / bpm);
  }
  function heart(rate, gain = 0.5) {
    heartGain = gain;
    const was = bpm;
    bpm = rate || 0;
    if (!bpm) { clearTimeout(heartTimer); heartTimer = null; return; }
    if (!was || !heartTimer) { clearTimeout(heartTimer); beat(); }
  }

  /* ---- room tone ---- */
  function droneOn(level = 0.05) {
    if (!ok()) return;
    if (drone) { drone.g.gain.setTargetAtTime(Math.max(0.0001, level), now(), 1.5); return; }
    const g = ctx.createGain(); g.gain.value = 0.0001;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 150; lp.Q.value = 3;
    const base = 41.2;
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = base;
    const o2 = ctx.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = base * 1.007;
    const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = base * Math.SQRT2; // the tritone
    const g3 = ctx.createGain(); g3.gain.value = 0.35;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
    const lg = ctx.createGain(); lg.gain.value = 55;
    lfo.connect(lg); lg.connect(lp.frequency);
    o1.connect(lp); o2.connect(lp); o3.connect(g3); g3.connect(lp);
    const air = ctx.createBufferSource(); air.buffer = noiseBuf; air.loop = true;
    const af = ctx.createBiquadFilter(); af.type = 'bandpass'; af.frequency.value = 420; af.Q.value = 0.6;
    const ag = ctx.createGain(); ag.gain.value = 0.12;
    air.connect(af); af.connect(ag); ag.connect(g);
    lp.connect(g); g.connect(muffle);
    [o1, o2, o3, lfo, air].forEach(n => n.start());
    g.gain.setTargetAtTime(level, now(), 2);
    drone = { g };
  }

  /* ---- the gun ---- */
  function cockHalf(level = 0.45) {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.02, type: 'bandpass', f: 1900, q: 8, peak: level, wet: 0.25 });
    noise({ t: t + 0.01, dur: 0.05, type: 'bandpass', f: 700, q: 3, peak: level * 0.3 });
  }
  function cockFull() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.022, type: 'bandpass', f: 2400, q: 9, peak: 0.6, wet: 0.3 });
    noise({ t: t + 0.05, dur: 0.03, type: 'bandpass', f: 3600, q: 10, peak: 0.7, wet: 0.35 });
    tone({ t: t + 0.05, f: 2100, f2: 1800, dur: 0.05, type: 'triangle', peak: 0.04 });
  }
  function release() {
    if (!ok()) return;
    noise({ dur: 0.03, type: 'bandpass', f: 1300, q: 5, peak: 0.22, wet: 0.2 });
  }
  function dryFire() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.025, type: 'bandpass', f: 3100, q: 10, peak: 1.0, wet: 0.5 });
    noise({ t, dur: 0.07, type: 'bandpass', f: 1300, q: 4, peak: 0.35, wet: 0.4 });
    tone({ t, f: 2200, f2: 1900, dur: 0.08, type: 'triangle', peak: 0.06, wet: 0.3 });
  }
  function bang() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.2, type: 'highpass', f: 1100, q: 0.7, peak: 1.0, a: 0.0015, wet: 0.7 });
    noise({ t, dur: 1.0, type: 'lowpass', f: 3400, f2: 160, q: 0.8, peak: 1.3, a: 0.002, wet: 1.0 });
    tone({ t, f: 120, f2: 30, dur: 0.7, type: 'sine', peak: 1.0, a: 0.002 });
    // the ears go: world muffled, then a ringing that fades
    const fr = muffle.frequency;
    fr.cancelScheduledValues(t);
    fr.setValueAtTime(18000, t);
    fr.setValueAtTime(18000, t + 0.14);
    fr.exponentialRampToValueAtTime(380, t + 0.4);
    fr.setValueAtTime(380, t + 2.2);
    fr.exponentialRampToValueAtTime(18000, t + 8);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = 3950;
    g.gain.setValueAtTime(0.0001, t + 0.15);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 7);
    o.connect(g); g.connect(comp);
    o.start(t + 0.15); o.stop(t + 7.1);
  }
  // cylinder turning: one click per chamber, slowing down like the drum does
  function spin(sec = 2.2, clicks = 18) {
    if (!ok()) return;
    const t = now();
    for (let k = 0; k < clicks; k++) {
      const tk = t + sec * (1 - Math.cbrt(1 - k / clicks));
      noise({ t: tk, dur: 0.012, type: 'bandpass', f: 2600 + Math.random() * 500, q: 10, peak: 0.36 - 0.22 * (k / clicks), wet: 0.15 });
    }
  }
  function advance() {
    if (!ok()) return;
    const t = now() + 0.05;
    noise({ t, dur: 0.015, type: 'bandpass', f: 2900, q: 10, peak: 0.3, wet: 0.2 });
    noise({ t: t + 0.09, dur: 0.02, type: 'bandpass', f: 1800, q: 6, peak: 0.25, wet: 0.2 });
  }
  function clack() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.05, type: 'bandpass', f: 900, q: 2.5, peak: 0.6, wet: 0.3 });
    noise({ t: t + 0.07, dur: 0.03, type: 'bandpass', f: 2700, q: 9, peak: 0.5, wet: 0.3 });
    tone({ t: t + 0.07, f: 1700, dur: 0.06, type: 'triangle', peak: 0.04 });
  }

  /* ---- finger on the trigger ---- */
  function tension(on) {
    if (!ok()) return;
    if (on && !tens) {
      const g = ctx.createGain(); g.gain.value = 0.0001;
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 38;
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 1250;
      const g2 = ctx.createGain(); g2.gain.value = 0.0001;
      o.connect(g); o2.connect(g2); g.connect(muffle); g2.connect(muffle);
      o.start(); o2.start();
      tens = { g, g2, o, o2 };
    } else if (!on && tens) {
      const { g, g2, o, o2 } = tens;
      g.gain.setTargetAtTime(0.0001, now(), 0.06);
      g2.gain.setTargetAtTime(0.0001, now(), 0.06);
      o.stop(now() + 0.4); o2.stop(now() + 0.4);
      tens = null;
    }
  }
  function tensionLevel(p) {
    if (!tens) return;
    const t = now();
    tens.g.gain.setTargetAtTime(0.0001 + p * 0.34, t, 0.03);
    tens.o.frequency.setTargetAtTime(38 + p * 24, t, 0.03);
    tens.g2.gain.setTargetAtTime(0.0001 + p * p * 0.018, t, 0.03);
    tens.o2.frequency.setTargetAtTime(1250 + p * 520, t, 0.03);
  }

  /* ---- interface ---- */
  function tick(level = 0.2) { if (ok()) tone({ f: 1050, dur: 0.03, type: 'sine', peak: level }); }
  function key() { if (ok()) noise({ dur: 0.012, type: 'bandpass', f: 4200, q: 5, peak: 0.1 }); }
  function type() { if (ok()) noise({ dur: 0.008, type: 'bandpass', f: 5200, q: 3, peak: 0.09 }); }
  function glitch() {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 12; i++) tone({ t: t + i * 0.028, f: 120 + Math.random() * 1700, dur: 0.022, type: 'square', peak: 0.045, a: 0.001 });
  }
  function impact() {
    if (!ok()) return;
    const t = now();
    tone({ t, f: 72, f2: 32, dur: 1.3, type: 'sine', peak: 0.6, a: 0.01, wet: 0.5 });
    noise({ t, dur: 0.9, type: 'lowpass', f: 220, q: 0.8, peak: 0.3, wet: 0.5 });
  }
  function knock() {
    if (!ok()) return;
    const t = now();
    thump(t, 110, 70, 0.25, 0.08);
    thump(t + 0.16, 110, 70, 0.2, 0.08);
  }

  // a breath that drifts in from one side
  function whisper() {
    if (!ok()) return;
    const t = now();
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const dest = pan || muffle;
    if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; pan.connect(muffle); }
    noise({ t, dur: 0.55, type: 'bandpass', f: 2600, f2: 5200, q: 2.5, peak: 0.12, a: 0.18, wet: 0.6, dest });
    noise({ t: t + 0.32, dur: 0.4, type: 'bandpass', f: 4800, f2: 2400, q: 3, peak: 0.08, a: 0.1, wet: 0.6, dest });
  }
  // something rises behind you
  function haunt() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 1.6, type: 'bandpass', f: 180, f2: 2400, q: 4, peak: 0.35, a: 1.2, wet: 1.0 });
    tone({ t, f: 55, f2: 52, dur: 2.2, type: 'sawtooth', peak: 0.12, a: 0.6, wet: 0.8 });
    tone({ t, f: 77.8, f2: 74, dur: 2.2, type: 'sawtooth', peak: 0.09, a: 0.6, wet: 0.8 });
    tone({ t: t + 1.4, f: 1900, f2: 1700, dur: 0.9, type: 'sine', peak: 0.03, a: 0.05, wet: 1.0 });
  }
  // the laser finds someone
  function aim() {
    if (!ok()) return;
    const t = now();
    tone({ t, f: 2350, dur: 0.06, type: 'sine', peak: 0.07 });
    tone({ t: t + 0.09, f: 2350, dur: 0.12, type: 'sine', peak: 0.06 });
  }

  // the wet part of the shot
  function splat() {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 7; i++) noise({ t: t + i * 0.018 + Math.random() * 0.02, dur: 0.06, type: 'lowpass', f: 900 + Math.random() * 700, q: 2, peak: 0.25, wet: 0.3 });
  }
  // a body meeting the table
  function thud() {
    if (!ok()) return;
    const t = now();
    tone({ t, f: 90, f2: 42, dur: 0.35, type: 'sine', peak: 0.7, a: 0.004, wet: 0.4 });
    noise({ t, dur: 0.18, type: 'lowpass', f: 380, q: 1, peak: 0.45, wet: 0.4 });
  }
  // one drop of blood reaching the floor
  function drip() {
    if (!ok()) return;
    const t = now(), f = 1500 + Math.random() * 900;
    tone({ t, f, f2: f * 0.55, dur: 0.06, type: 'sine', peak: 0.05, a: 0.002, wet: 0.6 });
    noise({ t, dur: 0.02, type: 'bandpass', f: 3000, q: 4, peak: 0.03 });
  }
  // the file catching and burning
  function burn(sec = 3.6) {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.5, type: 'bandpass', f: 300, f2: 2400, q: 1.2, peak: 0.35, a: 0.12, wet: 0.5 }); // whoosh
    noise({ t: t + 0.2, dur: sec, type: 'lowpass', f: 700, q: 0.6, peak: 0.16, a: 0.4, wet: 0.3 });   // the roar
    for (let i = 0; i < sec * 22; i++) {
      noise({ t: t + 0.15 + Math.random() * sec, dur: 0.012 + Math.random() * 0.02, type: 'highpass', f: 2500 + Math.random() * 3000, q: 1, peak: 0.08 + Math.random() * 0.18 });
    }
  }

  function setMuted(v) {
    muted = !!v;
    localStorage.setItem('df_mute', muted ? '1' : '0');
    if (out) out.gain.setTargetAtTime(muted ? 0 : 0.9, now(), 0.05);
    if (muted) Voice.hush();
  }

  return {
    unlock, heart, droneOn, onBeat: fn => beatListeners.push(fn),
    cockHalf, cockFull, release, dryFire, bang, spin, advance, clack, tension, tensionLevel,
    tick, key, type, glitch, impact, knock, whisper, haunt, aim, splat, thud, burn, drip,
    setMuted, get muted() { return muted; }
  };
})();

/* The narrator: the browser's own speech voice, slowed and pitched down. */
window.Voice = (() => {
  const synth = window.speechSynthesis;
  let on = localStorage.getItem('df_voice') !== '0';
  let voice = null;
  function pick() {
    if (!synth) return;
    const vs = synth.getVoices().filter(v => /^en/i.test(v.lang));
    voice = vs.find(v => /david|mark|guy|george|daniel|ryan|male/i.test(v.name) && !/female/i.test(v.name))
      || vs.find(v => /google uk english male/i.test(v.name)) || vs[0] || null;
  }
  if (synth) { pick(); synth.onvoiceschanged = pick; }
  // urgent lines cut in; the rest wait their turn
  function say(text, { urgent = false, pitch = 0.05, rate = 0.78, volume = 1 } = {}) {
    if (!synth || !on || (window.SFX && SFX.muted) || !text) return;
    if (urgent) synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.pitch = pitch; u.rate = rate; u.volume = volume;
    synth.speak(u);
  }
  // a taunt from the table: only when the narrator is quiet
  function murmur(text) {
    if (!synth || synth.speaking) return;
    say(text, { pitch: 0.6, rate: 0.85, volume: 0.55 });
  }
  function hush() { if (synth) synth.cancel(); }
  return {
    say, murmur, hush, available: !!synth,
    get on() { return on; },
    set on(v) { on = !!v; localStorage.setItem('df_voice', on ? '1' : '0'); if (!on) hush(); }
  };
})();
