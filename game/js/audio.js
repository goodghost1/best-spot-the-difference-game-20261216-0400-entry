// Tiny synthesized chimes: brass bells for finds, a dull clunk for misses.
// No audio files, no network; the context only opens after a user gesture.
let ctx = null;
let muted = false;
export function setMuted(v) { muted = v; }
export function isMuted() { return muted; }
function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type, gain, when = 0, slide = 0) {
  const ac = ensure(); if (!ac) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}
export function chimeFind(combo) {
  const base = 660 + Math.min(combo, 10) * 45;
  tone(base, 0.32, 'sine', 0.16);
  tone(base * 1.5, 0.4, 'sine', 0.1, 0.05);
  tone(base * 2, 0.22, 'triangle', 0.05, 0.02);
}
export function clunkMiss() { tone(150, 0.18, 'square', 0.05, 0, -70); }
export function hintBell() { tone(1180, 0.5, 'sine', 0.1); tone(1770, 0.4, 'sine', 0.05, 0.09); }
export function fanfareClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.45, 'triangle', 0.12, i * 0.11));
}
export function tickClock() { tone(980, 0.05, 'square', 0.025); }
