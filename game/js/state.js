// Rules of the hunt: 3 modes, an 8-second combo window that doubles your
// score, hints that cost, stars per wing, and Pip's mood as REMAINING falls.
import { SCENES, diffAt } from './scenes.js';

export const MODES = [
  { key: 'stroll', name: 'STROLL', time: 0, hints: 3, mult: 1, wrongPenalty: 0,
    blurb: 'No clock, 3 hints. Learn Pip\u2019s habits.' },
  { key: 'blitz', name: 'BLITZ', time: 120, hints: 1, mult: 2, wrongPenalty: 5,
    blurb: '120 seconds, double score, 1 hint, wrong click -5s.' },
  { key: 'hardcore', name: 'HARDCORE', time: 90, hints: 0, mult: 3, wrongPenalty: 10,
    blurb: '90 seconds, triple score, no hints, wrong click -10s.' },
];
export const COMBO_WINDOW = 8;
// Pip's pawprint tells: in every wing he carelessly stamps a brass pawprint
// beside 3 of his 10 changes (AFTER picture only). Ringing a tell pays a
// +50 bonus and the print turns green; the PAW TELLS counter tracks them.
export const PAWS_PER_WING = 3;
export const pawTells = (scene) =>
  [2, 5, 8].map((o) => (scene.index * 7 + o) % scene.diffs.length);
export const pawsLeft = (g) =>
  pawTells(sceneOf(g)).filter((id) => !g.found.has(id)).length;

export function newGame(modeIndex = 1) {
  return {
    modeIndex, sceneIndex: 0, found: new Set(), score: 0, best: loadBest(),
    hintsLeft: MODES[modeIndex].hints, timeLeft: MODES[modeIndex].time,
    elapsed: 0, clicks: 0, wrong: 0, combo: 0, comboTimer: 0, maxCombo: 0,
    message: 'Pip rewound the garden at midnight. Ring every change he made.',
    hintDiff: null, hintTimer: 0, phase: 'play', // play | clear | done | failed
    stars: {}, notes: new Set(), paused: false, overlay: null, // casebook | help
    lastFindAt: -99, flash: null, cursor: { panel: 0, x: 280, y: 250 },
    sceneTime: 0, totalFound: 0, cursorVisible: false,
  };
}
function loadBest() {
  try { return Number(localStorage.getItem('clockwork-garden-best') || 0); }
  catch { return 0; }
}
export function saveBest(score) {
  try { localStorage.setItem('clockwork-garden-best', String(score)); } catch { /* private mode */ }
}
export const sceneOf = (g) => SCENES[g.sceneIndex];
export const modeOf = (g) => MODES[g.modeIndex];
export const remaining = (g) => sceneOf(g).diffs.length - g.found.size;
export const accuracy = (g) => (g.clicks ? Math.round(((g.clicks - g.wrong) / g.clicks) * 100) : 100);
export const comboMult = (g) => 1 + Math.min(g.combo, 10) / 10; // caps at x2.0
export function pipMood(g) {
  const r = remaining(g);
  return r <= 3 ? 'caught' : r <= 6 ? 'nervous' : 'smug';
}
export function startScene(g, index) {
  g.sceneIndex = index;
  g.found = new Set();
  g.hintsLeft = modeOf(g).hints;
  g.timeLeft = modeOf(g).time;
  g.sceneTime = 0; g.combo = 0; g.comboTimer = 0;
  g.hintDiff = null; g.hintTimer = 0; g.phase = 'play'; g.flash = null;
  const s = sceneOf(g);
  g.message = `${s.wing} \u2014 ${s.name}. Ten changes hide here. Pip says none.`;
}
export function clickAt(g, x, y) {
  if (g.phase !== 'play' || g.paused || g.overlay) return null;
  g.clicks++;
  const d = diffAt(sceneOf(g), x, y);
  if (d && !g.found.has(d.id)) {
    g.found.add(d.id); g.totalFound++;
    g.combo = g.comboTimer > 0 ? g.combo + 1 : 1;
    g.maxCombo = Math.max(g.maxCombo, g.combo);
    g.comboTimer = COMBO_WINDOW;
    const tell = pawTells(sceneOf(g)).includes(d.id);
    const gained = Math.round(100 * modeOf(g).mult * comboMult(g)) + (tell ? 50 : 0);
    g.score += gained;
    if (g.hintDiff === d.id) { g.hintDiff = null; g.hintTimer = 0; }
    g.message = `${d.label}. +${gained}${tell ? ' \u00b7 PAWPRINT TELL +50' : ''}${g.combo > 1 ? ` \u00b7 COMBO x${comboMult(g).toFixed(1)}` : ''} \u2014 ${remaining(g)} to go.`;
    g.flash = { x: d.x, y: d.y, t: 0, good: true };
    if (remaining(g) === 0) clearScene(g);
    return { type: 'find', diff: d, gained };
  }
  if (d && g.found.has(d.id)) {
    g.message = 'Already ringed. Pip is still smug about the rest.';
    return { type: 'again', diff: d };
  }
  g.wrong++; g.combo = 0; g.comboTimer = 0;
  const pen = modeOf(g).wrongPenalty;
  if (pen) g.timeLeft = Math.max(0, g.timeLeft - pen);
  g.score = Math.max(0, g.score - 25);
  g.message = pen
    ? `Nothing changed there. -25 and -${pen}s. Pip\u2019s tail flicks.`
    : 'Nothing changed there. -25. Pip\u2019s tail flicks.';
  g.flash = { x, y, t: 0, good: false };
  if (modeOf(g).time && g.timeLeft <= 0) failScene(g);
  return { type: 'miss' };
}
export function useHint(g) {
  if (g.phase !== 'play' || g.paused || g.overlay) return null;
  if (g.hintsLeft <= 0) { g.message = 'No hints left in this mode. Pip shrugs, brassily.'; return null; }
  const left = sceneOf(g).diffs.filter((d) => !g.found.has(d.id));
  if (!left.length) return null;
  const d = left[Math.floor(Math.random() * left.length)];
  g.hintsLeft--; g.score = Math.max(0, g.score - 150);
  g.hintDiff = d.id; g.hintTimer = 4;
  g.message = `The keeper\u2019s lantern swings toward a change. -150 \u00b7 ${g.hintsLeft} hints left.`;
  return d;
}
function clearScene(g) {
  const mode = modeOf(g);
  const timeBonus = mode.time ? Math.round(g.timeLeft) * 5 * mode.mult : 0;
  g.score += timeBonus;
  const stars = g.wrong === 0 && (mode.key !== 'stroll' || g.sceneTime < 150) ? 3
    : g.wrong <= 3 ? 2 : 1;
  g.stars[g.sceneIndex] = Math.max(g.stars[g.sceneIndex] || 0, stars);
  g.notes.add(g.sceneIndex);
  g.phase = g.sceneIndex >= SCENES.length - 1 ? 'done' : 'clear';
  if (g.score > g.best) { g.best = g.score; saveBest(g.best); }
  g.message = g.phase === 'done'
    ? `The whole garden is true again. Final score ${g.score}. Pip is caught, and proud.`
    : `${sceneOf(g).name} is true again. ${'\u2605'.repeat(stars)}${timeBonus ? ` \u00b7 time bonus +${timeBonus}` : ''} \u2014 press N for the next wing.`;
}
function failScene(g) {
  g.phase = 'failed';
  g.message = `The clock ran out with ${remaining(g)} changes still hiding. Press R to rewind this wing.`;
}
export function tick(g, dt) {
  if (g.paused || g.overlay || g.phase !== 'play') return;
  g.elapsed += dt; g.sceneTime += dt;
  if (g.comboTimer > 0) { g.comboTimer -= dt; if (g.comboTimer <= 0) g.combo = 0; }
  if (g.hintTimer > 0) { g.hintTimer -= dt; if (g.hintTimer <= 0) g.hintDiff = null; }
  if (g.flash) { g.flash.t += dt; if (g.flash.t > 0.7) g.flash = null; }
  if (modeOf(g).time) {
    g.timeLeft -= dt;
    if (g.timeLeft <= 0) { g.timeLeft = 0; failScene(g); }
  }
}
export const totalStars = (g) => Object.values(g.stars).reduce((a, b) => a + b, 0);
