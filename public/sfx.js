'use strict';
/* DEAD FILE: every sound is synthesized here, no audio files. */
window.SFX = (() => {
  let ctx = null, comp, muffle, out, verb, verbGain, noiseBuf, drone = null, tens = null;
  let muted = localStorage.getItem('df_mute') === '1';
  // what the player sets: everything, the gun and the table's noises, the people, the room itself, the narrator
  const VOL_KEY = 'df_vol';
  const vol = Object.assign({ master: 0.9, fx: 1, voice: 1, room: 1, narrator: 1 }, (() => { try { return JSON.parse(localStorage.getItem(VOL_KEY)) || {}; } catch { return {}; } })());
  let fxBus, voiceBus, roomBus;
  const busNode = b => (b === 'voice' ? voiceBus : b === 'room' ? roomBus : fxBus);
  const busVol = b => (b === 'voice' ? vol.voice : b === 'room' ? vol.room : vol.fx);
  function applyVolumes() {
    if (!ctx) return;
    const t = ctx.currentTime;
    out.gain.setTargetAtTime(muted ? 0 : vol.master, t, 0.05);
    fxBus.gain.setTargetAtTime(vol.fx, t, 0.05);
    voiceBus.gain.setTargetAtTime(vol.voice, t, 0.05);
    roomBus.gain.setTargetAtTime(vol.room, t, 0.05);
  }
  function setVolume(k, v) {
    if (!(k in vol)) return;
    vol[k] = Math.max(0, Math.min(1, Number(v) || 0));
    localStorage.setItem(VOL_KEY, JSON.stringify(vol));
    applyVolumes();
  }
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
    out.gain.value = muted ? 0 : vol.master;
    muffle.connect(comp); comp.connect(out); out.connect(ctx.destination);
    fxBus = ctx.createGain(); voiceBus = ctx.createGain(); roomBus = ctx.createGain();
    for (const b of [fxBus, voiceBus, roomBus]) b.connect(muffle);
    applyVolumes();

    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    verb = ctx.createConvolver();
    verb.buffer = impulse(2.6, 3.4);
    verbGain = ctx.createGain(); verbGain.gain.value = 0.32;
    verb.connect(verbGain); verbGain.connect(muffle);
    if (roomKind) setTimeout(() => room(roomKind), 0); // the room was chosen before there was any sound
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

  function noise({ t = now(), dur = 0.1, type = 'bandpass', f = 3000, f2 = null, q = 1, peak = 0.5, a = 0.002, wet = 0, dest = null, bus = 'fx' }) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf; src.loop = true;
    const fl = ctx.createBiquadFilter();
    fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + dur);
    const g = ctx.createGain();
    shape(g, t, a, peak, dur);
    src.connect(fl); fl.connect(g); g.connect(dest || busNode(bus));
    if (wet) { const w = ctx.createGain(); w.gain.value = wet * busVol(bus); g.connect(w); w.connect(verb); }
    src.start(t, Math.random() * 1.5);
    src.stop(t + a + dur + 0.05);
  }

  function tone({ t = now(), f = 440, f2 = null, dur = 0.2, type = 'sine', peak = 0.3, a = 0.004, wet = 0, dest = null, bus = 'fx' }) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + dur);
    const g = ctx.createGain();
    shape(g, t, a, peak, dur);
    o.connect(g); g.connect(dest || busNode(bus));
    if (wet) { const w = ctx.createGain(); w.gain.value = wet * busVol(bus); g.connect(w); w.connect(verb); }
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
    lp.connect(g); g.connect(roomBus);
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
    noise({ t, dur: 0.012, type: 'highpass', f: 1800, q: 0.7, peak: 0.55, wet: 0.5 }); // the hammer on an empty chamber
    noise({ t, dur: 0.025, type: 'bandpass', f: 3100, q: 6, peak: 1.0, wet: 0.5 });
    noise({ t, dur: 0.07, type: 'bandpass', f: 1300, q: 3, peak: 0.5, wet: 0.4 });
    tone({ t, f: 2200, f2: 1900, dur: 0.08, type: 'triangle', peak: 0.12, wet: 0.3 });
    thump(t, 160, 90, 0.18, 0.05);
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
    const fxg = ctx.createGain(); fxg.gain.value = vol.fx; // the ringing skips the muffle, but not the effects slider
    o.connect(g); g.connect(fxg); fxg.connect(comp);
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
      o.connect(g); o2.connect(g2); g.connect(fxBus); g2.connect(fxBus);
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
    const dest = pan || voiceBus;
    if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; pan.connect(voiceBus); }
    noise({ t, dur: 0.55, type: 'bandpass', f: 2600, f2: 5200, q: 2.5, peak: 0.12, a: 0.18, wet: 0.6, dest, bus: 'voice' });
    noise({ t: t + 0.32, dur: 0.4, type: 'bandpass', f: 4800, f2: 2400, q: 3, peak: 0.08, a: 0.1, wet: 0.6, dest, bus: 'voice' });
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
  // a small piece of steel striking another: a crack of noise, then a few metal modes ringing out briefly
  function strike(t, modes, level, wet, dest) {
    noise({ t, dur: 0.004, type: 'highpass', f: 2500, q: 0.7, peak: level * 0.8, a: 0.0005, wet, dest });
    for (const [f, d, g] of modes) tone({ t, f: f * (0.98 + Math.random() * 0.04), dur: d, type: 'sine', peak: level * g, a: 0.0008, wet, dest });
  }
  // a thumb draws the hammer back: it starts, the cylinder ratchets round a chamber, the hammer locks
  function revolverCock(level = 0.6, pan = 0) {
    if (!ok()) return;
    const t = now() + 0.01;
    const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pn) { pn.pan.value = Math.max(-1, Math.min(1, pan)); pn.connect(fxBus); }
    const dest = pn || fxBus;
    strike(t, [[2150, 0.035, 0.35], [3420, 0.025, 0.25], [5210, 0.018, 0.15]], level * 0.45, 0.2, dest);
    noise({ t: t + 0.03, dur: 0.12, type: 'bandpass', f: 3800, q: 2.5, peak: level * 0.05, a: 0.02, dest }); // steel sliding on steel
    strike(t + 0.11, [[3100, 0.02, 0.25], [4700, 0.015, 0.2], [6900, 0.01, 0.12]], level * 0.4, 0.2, dest);
    strike(t + 0.21, [[1780, 0.06, 0.45], [2890, 0.045, 0.35], [4460, 0.03, 0.25], [7120, 0.02, 0.15]], level, 0.3, dest);
    tone({ t: t + 0.21, f: 190, f2: 120, dur: 0.05, type: 'sine', peak: level * 0.25, a: 0.001, dest }); // felt through the frame
  }
  // the room drops away: a low hit that sinks, strings that should never sound together, a bow dragged over metal
  function dread(level = 0.5) {
    if (!ok()) return;
    const t = now() + 0.02;
    tone({ t, f: 62, f2: 31, dur: 2.4, type: 'sine', peak: level * 0.9, a: 0.01, wet: 0.5 });
    noise({ t, dur: 0.5, type: 'lowpass', f: 220, f2: 80, q: 0.8, peak: level * 0.35, a: 0.005, wet: 0.6 });
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2;
    lp.frequency.setValueAtTime(240, t); lp.frequency.exponentialRampToValueAtTime(1700, t + 1.6);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(level * 0.07, t + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    lp.connect(g); g.connect(fxBus);
    const w = ctx.createGain(); w.gain.value = 0.7 * vol.fx; g.connect(w); w.connect(verb);
    for (const f of [98, 103.8, 138.6, 207.7]) { // a minor second and a tritone, a little out of tune
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 0.985, t + 3.4);
      const v = ctx.createOscillator(); v.frequency.value = 4.5 + Math.random() * 2;
      const vg = ctx.createGain(); vg.gain.value = f * 0.006;
      v.connect(vg); vg.connect(o.frequency);
      o.connect(lp); o.start(t); o.stop(t + 3.5); v.start(t); v.stop(t + 3.5);
    }
    noise({ t: t + 0.05, dur: 1.6, type: 'bandpass', f: 2400, f2: 3400, q: 18, peak: level * 0.22, a: 0.5, wet: 0.8 });
  }
  // when the barrel finds someone. At you: a ringing in your own ears as well
  function aim({ atMe = false, back = false, pan = 0 } = {}) {
    if (!ok()) return;
    revolverCock(atMe ? 0.7 : 0.5, pan);
    if (back) return; // pointed back at their own head: only the hammer
    dread(atMe ? 0.42 : 0.26);
    if (atMe) tone({ t: now() + 0.25, f: 7200, f2: 6900, dur: 3.2, type: 'sine', peak: 0.018, a: 0.4 });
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

  /* ---- people: a throat, a vowel, a breath. Nothing recorded. ---- */
  const VOWEL = { o: [460, 820, 2600], u: [340, 720, 2400], a: [720, 1100, 2500], e: [520, 1750, 2500], m: [260, 1000, 2300], h: [600, 1250, 2550] };
  function utter({ t = now(), dur = 0.5, f0 = 160, f1 = null, v = 'o', v2 = null, breath = 0.3, voiced = 1, vib = 0, vibRate = 5.5, peak = 0.3, a = 0.04, pan = 0, wet = 0.35, muffled = false, bus = 'voice' }) {
    const end = t + a + dur;
    const pn = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const toBus = busNode(bus);
    if (pn) { pn.pan.value = Math.max(-1, Math.min(1, pan)); pn.connect(toBus); }
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(peak, t + a);
    env.gain.setValueAtTime(peak, Math.max(t + a, end - Math.min(0.2, dur * 0.45)));
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    let tail = env;
    // behind a mask the voice comes out dull
    if (muffled) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.7; env.connect(lp); tail = lp; }
    tail.connect(pn || toBus);
    if (wet) { const w = ctx.createGain(); w.gain.value = wet * busVol(bus); tail.connect(w); w.connect(verb); }
    const mix = ctx.createGain();
    const soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 1500; soft.Q.value = 0.4;
    soft.connect(mix);
    if (voiced > 0) {
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(f0, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, end);
      if (vib) { const l = ctx.createOscillator(); l.frequency.value = vibRate; const lg = ctx.createGain(); lg.gain.value = vib; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(end + 0.05); }
      // a real throat never holds a note: the pitch flutters and catches, a little at random (jitter)
      const jit = ctx.createBufferSource(); jit.buffer = noiseBuf; jit.loop = true;
      const jf = ctx.createBiquadFilter(); jf.type = 'lowpass'; jf.frequency.value = 18;
      const jg = ctx.createGain(); jg.gain.value = f0 * 0.12;
      jit.connect(jf); jf.connect(jg); jg.connect(o.frequency); jit.start(t, Math.random()); jit.stop(end + 0.05);
      const vg = ctx.createGain(); vg.gain.value = voiced;
      const sh = ctx.createBufferSource(); sh.buffer = noiseBuf; sh.loop = true;
      const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 25;
      const sg = ctx.createGain(); sg.gain.value = voiced * 0.9;
      sh.connect(sf); sf.connect(sg); sg.connect(vg.gain); sh.start(t, Math.random()); sh.stop(end + 0.05);
      o.connect(vg); vg.connect(soft); o.start(t); o.stop(end + 0.05);
    }
    if (breath > 0) {
      const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true;
      const ng = ctx.createGain(); ng.gain.value = breath * 0.5;
      n.connect(ng); ng.connect(mix); n.start(t, Math.random()); n.stop(end + 0.05);
    }
    // three resonances make the vowel
    const F = VOWEL[v] || VOWEL.o, F2 = v2 ? VOWEL[v2] : null;
    [[6, 1.0], [9, 0.55], [14, 0.22]].forEach(([q, gn], i) => {
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
      bp.frequency.setValueAtTime(F[i], t);
      if (F2) bp.frequency.linearRampToValueAtTime(F2[i], end);
      const g = ctx.createGain(); g.gain.value = gn * 3;
      mix.connect(bp); bp.connect(g); g.connect(env);
    });
  }
  // what the ones in the sights make: a gasp, sobbing, a whimper, "no, no", the crying after
  function voice(kind, { f0 = 130, muffled = false, pan = 0 } = {}) {
    if (!ok()) return;
    const t = now() + 0.02, J = (a, b) => a + Math.random() * (b - a), base = { pan, muffled };
    if (kind === 'gasp') {
      utter({ ...base, t, dur: 0.2, v: 'h', v2: 'o', breath: 1, voiced: 0, peak: 0.16, a: 0.05, wet: 0.2 });
      utter({ ...base, t: t + 0.24, dur: J(0.35, 0.55), f0: f0 * 1.45, f1: f0 * 1.05, v: 'o', v2: 'u', breath: 0.35, vib: f0 * 0.03, peak: 0.26, a: 0.03 });
    } else if (kind === 'sob') {
      const n = 2 + ((Math.random() * 3) | 0);
      for (let i = 0; i < n; i++) utter({ ...base, t: t + i * 0.15, dur: 0.07, f0: f0 * 2.1, f1: f0 * 2.3, v: 'h', v2: 'u', breath: 0.9, voiced: 0.35, peak: 0.12, a: 0.015, wet: 0.2 });
      utter({ ...base, t: t + n * 0.15 + 0.05, dur: J(0.6, 1.0), f0: f0 * 1.7, f1: f0 * 1.2, v: 'o', v2: 'u', breath: 0.55, vib: f0 * 0.09, vibRate: 6.5, peak: 0.2, a: 0.06 });
    } else if (kind === 'whimper') {
      utter({ ...base, t, dur: J(0.45, 0.8), f0: f0 * 2.4, f1: f0 * 1.9, v: 'm', v2: 'u', breath: 0.25, vib: f0 * 0.12, vibRate: 7, peak: 0.16, a: 0.05 });
    } else if (kind === 'plead') {
      for (let i = 0; i < 2; i++) utter({ ...base, t: t + i * 0.34, dur: 0.24, f0: f0 * (1.6 - i * 0.15), f1: f0 * (1.25 - i * 0.1), v: 'm', v2: 'o', breath: 0.3, vib: f0 * 0.05, peak: 0.22, a: 0.02 });
    } else if (kind === 'laugh') {
      // short, low, too pleased
      const n = 4 + ((Math.random() * 3) | 0);
      for (let i = 0; i < n; i++) utter({ ...base, t: t + i * 0.19, dur: 0.1, f0: f0 * (1.35 - i * 0.07), f1: f0 * (1.15 - i * 0.07), v: 'a', breath: 0.55, peak: 0.2 * (1 - i * 0.08), a: 0.012, wet: 0.5 });
    } else if (kind === 'relief') {
      utter({ ...base, t, dur: 0.5, v: 'h', v2: 'a', breath: 1, voiced: 0, peak: 0.12, a: 0.2, wet: 0.3 });
      utter({ ...base, t: t + 0.45, dur: J(0.9, 1.3), f0: f0 * 1.5, f1: f0 * 0.95, v: 'a', v2: 'u', breath: 0.6, vib: f0 * 0.1, vibRate: 6, peak: 0.19, a: 0.08 });
    }
  }
  // your own breath when a barrel looks at you
  let panicTimer = null;
  function panic(on) {
    if (on && panicTimer) return; // already breathing: keep the rhythm
    clearInterval(panicTimer); panicTimer = null;
    if (!on || !ok()) return;
    let k = 0;
    panicTimer = setInterval(() => {
      if (!ok()) return;
      const inhale = k++ % 2 === 0;
      noise({ dur: inhale ? 0.22 : 0.3, type: 'bandpass', f: inhale ? 1300 : 950, f2: inhale ? 2100 : 600, q: 1.1, peak: inhale ? 0.07 : 0.085, a: 0.05, bus: 'voice' });
    }, 380);
  }

  /* ---- each room sounds like itself ---- */
  let roomKind = null, roomLayer = null, roomTimer = null;
  // how each room answers back: length of the tail, how fast it dies, how bright it is
  const ECHO = { cellar: [2.6, 3.4, 0.32], cold: [1.7, 2.2, 0.42], motel: [0.9, 4.5, 0.22], chapel: [5.2, 2.4, 0.5], ward: [2.3, 2.8, 0.36], woods: [1.4, 5, 0.18] };
  function echoFor(kind) {
    const [sec, decay, gain] = ECHO[kind] || ECHO.cellar;
    const len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      // tiles throw back a flutter; trees throw back a late, separate echo
      if (kind === 'cold') for (let k = 1; k < 9; k++) { const at = Math.floor(ctx.sampleRate * 0.045 * k); if (at < len) d[at] += 0.6 / k; }
      if (kind === 'woods') { const at = Math.floor(ctx.sampleRate * 0.38); for (let i = 0; i < 2000 && at + i < len; i++) d[at + i] += (Math.random() * 2 - 1) * 0.35 * (1 - i / 2000); }
    }
    verb.buffer = b;
    verbGain.gain.setTargetAtTime(gain, now(), 0.3);
  }
  function room(kind) {
    roomKind = kind;
    if (!ok()) return;
    echoFor(kind);
    if (roomLayer) { const old = roomLayer; old.g.gain.setTargetAtTime(0.0001, now(), 0.6); setTimeout(() => old.nodes.forEach(n => { try { n.stop(); } catch { /* done */ } }), 3000); }
    clearInterval(roomTimer); roomTimer = null; roomLayer = null;
    const g = ctx.createGain(); g.gain.value = 0.0001; g.connect(roomBus);
    const nodes = [];
    const rnoise = o => noise({ ...o, bus: 'room' }), rtone = o => tone({ ...o, bus: 'room' });
    const hum = (f, type, gain, q = 8) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = q;
      const og = ctx.createGain(); og.gain.value = gain;
      o.connect(bp); bp.connect(og); og.connect(g); o.start(); nodes.push(o);
    };
    const hiss = (f, q, gain, lfoF = 0, lfoD = 0) => {
      const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      const ng = ctx.createGain(); ng.gain.value = gain;
      if (lfoF) { const l = ctx.createOscillator(); l.frequency.value = lfoF; const lg = ctx.createGain(); lg.gain.value = lfoD; l.connect(lg); lg.connect(bp.frequency); l.start(); nodes.push(l); }
      n.connect(bp); bp.connect(ng); ng.connect(g); n.start(); nodes.push(n);
    };
    const every = (a, b, fn) => { const tick = () => { if (roomKind !== kind) return; fn(); roomTimer = setTimeout(tick, (a + Math.random() * (b - a)) * 1000); }; roomTimer = setTimeout(tick, (a + Math.random() * (b - a)) * 1000); };
    if (kind === 'woods') {
      hiss(2600, 0.5, 0.05); hiss(700, 0.6, 0.03, 0.08, 200); // rain on leaves, rain on the table
      every(4, 11, () => { for (let i = 0; i < 6; i++) rnoise({ t: now() + Math.random() * 0.8, dur: 0.02, type: 'highpass', f: 2000, q: 1, peak: 0.04 }); }); // a branch drips
      every(20, 45, () => rnoise({ dur: 2.5, type: 'lowpass', f: 120, f2: 60, q: 0.7, peak: 0.12, a: 0.3, wet: 1 })); // thunder far away
    } else if (kind === 'cold') { hum(120, 'sawtooth', 0.05, 12); hum(60, 'sine', 0.06, 2); hiss(5000, 0.7, 0.012); }
    else if (kind === 'motel') { hiss(3200, 0.6, 0.03); hiss(900, 0.4, 0.02, 0.05, 300); every(9, 22, () => rnoise({ dur: 3.5, type: 'lowpass', f: 300, f2: 900, q: 0.6, peak: 0.06, a: 1.6, wet: 0.4 })); }
    else if (kind === 'chapel') { hiss(500, 1.2, 0.06, 0.07, 260); hiss(1400, 2, 0.015, 0.11, 500); every(6, 14, () => { for (let i = 0; i < 5; i++) rnoise({ t: now() + Math.random() * 0.6, dur: 0.01, type: 'highpass', f: 3500, q: 1, peak: 0.05 }); }); }
    else if (kind === 'ward') {
      hum(50, 'sawtooth', 0.035, 6);
      every(10, 25, () => { const f = 90 + Math.random() * 40; utter({ dur: 2.2, f0: f, f1: f * 0.8, v: 'o', v2: 'u', breath: 0.6, vib: 4, peak: 0.035, a: 0.8, wet: 1.2, muffled: true, pan: Math.random() * 2 - 1, bus: 'room' }); });
      every(14, 30, () => { rtone({ f: 70, f2: 40, dur: 0.3, type: 'sine', peak: 0.12, a: 0.01 }); rnoise({ dur: 0.15, type: 'lowpass', f: 150, q: 0.7, peak: 0.036, a: 0.006 }); rnoise({ dur: 0.4, type: 'bandpass', f: 1800, q: 6, peak: 0.03, wet: 1 }); });
    } else {
      every(3, 8, () => { const f = 1300 + Math.random() * 900; rtone({ f, f2: f * 0.55, dur: 0.07, type: 'sine', peak: 0.035, a: 0.002, wet: 0.9 }); });
      every(18, 40, () => { rnoise({ dur: 0.5, type: 'bandpass', f: 600, q: 5, peak: 0.05, wet: 1 }); rtone({ f: 180, f2: 160, dur: 0.6, type: 'triangle', peak: 0.03, wet: 1 }); });
    }
    g.gain.setTargetAtTime(1, now(), 1.5);
    roomLayer = { g, nodes };
  }

  /* ---- the free hand: glass, bottle, cigarette ---- */
  function clink(level = 0.3) {
    if (!ok()) return;
    const t = now();
    tone({ t, f: 2900, dur: 0.28, peak: level * 0.22, a: 0.001, wet: 0.3 });
    tone({ t, f: 4350, dur: 0.18, peak: level * 0.13, a: 0.001 });
    tone({ t, f: 6100, dur: 0.1, peak: level * 0.07, a: 0.001 });
  }
  function glassDown(level = 0.5) {
    if (!ok()) return;
    const t = now();
    thump(t, 170, 90, level * 0.17, 0.06);
    noise({ t, dur: 0.03, type: 'bandpass', f: 2400, q: 2, peak: level * 0.12 });
    tone({ t, f: 2600, dur: 0.12, peak: level * 0.07, a: 0.001 });
  }
  function pour(sec = 0.9) {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < sec * 9; i++) noise({ t: t + i / 9 + Math.random() * 0.03, dur: 0.07, type: 'bandpass', f: 500 + Math.random() * 500, f2: 900 + Math.random() * 600, q: 4, peak: 0.3 });
    noise({ t, dur: sec, type: 'bandpass', f: 1800, q: 1.2, peak: 0.07, a: 0.05 });
  }
  function gulp(level = 0.4) {
    if (!ok()) return;
    const t = now();
    for (const d of [0, 0.42]) { tone({ t: t + d, f: 210, f2: 110, dur: 0.09, peak: level * 0.2, a: 0.005 }); noise({ t: t + d, dur: 0.06, type: 'lowpass', f: 400, q: 2, peak: level * 0.15 }); }
    noise({ t: t + 0.9, dur: 0.45, type: 'bandpass', f: 900, f2: 600, q: 0.8, peak: level * 0.12, a: 0.04 });
  }
  function drag(level = 0.3) {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 26; i++) noise({ t: t + Math.random() * 1.1, dur: 0.006 + Math.random() * 0.01, type: 'highpass', f: 3000 + Math.random() * 3000, q: 1, peak: level * (0.05 + Math.random() * 0.12) });
    noise({ t, dur: 1.1, type: 'bandpass', f: 1400, f2: 2200, q: 1.2, peak: level * 0.12, a: 0.3 });
  }
  function exhale(level = 0.25) {
    if (!ok()) return;
    noise({ dur: 1.4, type: 'bandpass', f: 900, f2: 500, q: 0.9, peak: level * 0.15, a: 0.15 });
  }

  /* ---- the other games of the house ---- */
  // bone on wood: a few hard knocks that get closer together as the die settles
  function dice(sec = 1.2, n = 1) {
    if (!ok()) return;
    const t = now();
    for (let d = 0; d < n; d++) {
      let tk = t + d * 0.05, gap = 0.2 + Math.random() * 0.06, lvl = 0.55;
      while (tk < t + sec && gap > 0.018) {
        noise({ t: tk, dur: 0.018, type: 'bandpass', f: 1500 + Math.random() * 900, q: 3, peak: lvl, wet: 0.25 });
        tone({ t: tk, f: 700 + Math.random() * 300, f2: 400, dur: 0.03, type: 'triangle', peak: lvl * 0.12 });
        tk += gap; gap *= 0.72; lvl *= 0.82;
      }
    }
  }
  // a rattle in a cupped hand, before the throw
  function shake(sec = 0.6) {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < sec * 24; i++) noise({ t: t + i / 24 + Math.random() * 0.02, dur: 0.012, type: 'bandpass', f: 1900 + Math.random() * 1200, q: 4, peak: 0.12 + Math.random() * 0.1 });
  }
  // a card slid off the deck and turned over
  function card(flip = true) {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.16, type: 'bandpass', f: 2600, f2: 4200, q: 1.4, peak: 0.16, a: 0.03 });
    if (flip) noise({ t: t + 0.3, dur: 0.05, type: 'highpass', f: 2200, q: 0.8, peak: 0.32, wet: 0.2 });
  }
  function shuffle(sec = 1.4) {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < sec * 30; i++) noise({ t: t + i / 30, dur: 0.02, type: 'highpass', f: 2600 + Math.random() * 2000, q: 1, peak: 0.08 + Math.random() * 0.08 });
  }
  // the coin leaves the thumb ringing, spins, lands and wobbles flat
  function coin(sec = 1.6) {
    if (!ok()) return;
    const t = now();
    strike(t, [[5200, 0.5, 0.18], [7900, 0.35, 0.1], [11300, 0.2, 0.05]], 0.5, 0.3);
    const land = t + sec;
    strike(land, [[4600, 0.9, 0.2], [6900, 0.6, 0.1], [9800, 0.3, 0.05]], 0.5, 0.3);
    for (let k = 0; k < 14; k++) {
      const tk = land + 0.12 + 0.6 * (1 - Math.pow(1 - k / 14, 2));
      noise({ t: tk, dur: 0.01, type: 'bandpass', f: 5200, q: 8, peak: 0.16 * (1 - k / 16), wet: 0.2 });
    }
  }
  // hemp under weight
  function creak(level = 0.4) {
    if (!ok()) return;
    const t = now();
    for (let i = 0; i < 9; i++) noise({ t: t + i * 0.05 + Math.random() * 0.02, dur: 0.05, type: 'bandpass', f: 380 + Math.random() * 140, q: 9, peak: level * 0.4, wet: 0.4 });
    tone({ t, f: 190, f2: 160, dur: 0.5, type: 'sawtooth', peak: level * 0.05, a: 0.1, wet: 0.4 });
  }
  function knot() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.25, type: 'bandpass', f: 600, f2: 300, q: 2, peak: 0.25, a: 0.02, wet: 0.3 });
    thump(t + 0.22, 140, 80, 0.2, 0.06);
  }
  function drop() {
    if (!ok()) return;
    const t = now();
    noise({ t, dur: 0.35, type: 'bandpass', f: 1200, f2: 300, q: 1, peak: 0.35, a: 0.05, wet: 0.5 });
    tone({ t: t + 0.32, f: 80, f2: 35, dur: 0.5, type: 'sine', peak: 0.8, a: 0.002, wet: 0.6 });
    noise({ t: t + 0.32, dur: 0.12, type: 'lowpass', f: 500, q: 1, peak: 0.6, wet: 0.5 });
  }
  // the wheel: a peg clicking past the pointer, fast, then slower, then one last tick
  function wheel(sec = 4.6, ticks = 46) {
    if (!ok()) return;
    const t = now();
    for (let k = 0; k < ticks; k++) {
      const tk = t + sec * (1 - Math.pow(1 - k / ticks, 0.45));
      noise({ t: tk, dur: 0.01, type: 'bandpass', f: 3200 + Math.random() * 400, q: 12, peak: 0.34, wet: 0.2 });
      tone({ t: tk, f: 1400, dur: 0.02, type: 'triangle', peak: 0.03 });
    }
  }
  // a throat closing
  function choke(f0 = 130, muffled = false) {
    if (!ok()) return;
    const t = now() + 0.02;
    for (let i = 0; i < 5; i++) utter({ t: t + i * 0.32 + Math.random() * 0.1, dur: 0.18, f0: f0 * 1.3, f1: f0 * 0.9, v: 'h', v2: 'u', breath: 0.85, voiced: 0.5, peak: 0.2, a: 0.01, muffled });
    utter({ t: t + 1.8, dur: 1.1, f0: f0 * 0.9, f1: f0 * 0.6, v: 'h', v2: 'u', breath: 1, voiced: 0.3, vib: f0 * 0.2, vibRate: 12, peak: 0.16, a: 0.08, muffled });
  }
  // a cup set down on wood
  function cup(level = 0.5) {
    if (!ok()) return;
    const t = now();
    thump(t, 150, 80, level * 0.2, 0.06);
    tone({ t, f: 1900, dur: 0.2, peak: level * 0.08, a: 0.001 });
    tone({ t, f: 3100, dur: 0.12, peak: level * 0.05, a: 0.001 });
  }

  function setMuted(v) {
    muted = !!v;
    localStorage.setItem('df_mute', muted ? '1' : '0');
    if (out) out.gain.setTargetAtTime(muted ? 0 : vol.master, now(), 0.05);
    if (muted) Voice.hush();
  }

  return {
    unlock, heart, droneOn, onBeat: fn => beatListeners.push(fn),
    cockHalf, cockFull, release, dryFire, bang, spin, advance, clack, tension, tensionLevel,
    tick, key, type, glitch, impact, knock, whisper, haunt, aim, splat, thud, burn, drip,
    voice, panic, clink, glassDown, pour, gulp, drag, exhale, room, revolverCock, dread,
    dice, shake, card, shuffle, coin, creak, knot, drop, wheel, choke, cup,
    setVolume, volume: k => vol[k], get volumes() { return { ...vol }; },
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
    u.pitch = pitch; u.rate = rate; u.volume = Math.max(0, Math.min(1, volume * (window.SFX ? SFX.volume('narrator') * Math.min(1, SFX.volume('master') / 0.9) : 1)));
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
