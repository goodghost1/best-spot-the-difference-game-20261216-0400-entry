// CLOCKWORK GARDEN — 120 differences in 12 glasshouse wings, 3 modes,
// combo doubles your score, one brass cat lies. Entry point: wires state,
// rendering, input and sound into one requestAnimationFrame loop.
import { applyShot } from './autopilot.js';
import { attachInput, clampCursor } from './input.js';
import { draw } from './render.js';
import { SCENES } from './scenes.js';
import { clickAt, modeOf, newGame, startScene, tick, useHint } from './state.js';
import { chimeFind, clunkMiss, fanfareClear, hintBell, isMuted, setMuted, tickClock } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const g = newGame(1); // BLITZ by default: clock, combo, one hint
startScene(g, 0);
const staged = applyShot(g, params.get('shot'));

let last = performance.now();
let lastWholeSecond = -1;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!staged) {
    tick(g, dt);
    if (modeOf(g).time && g.phase === 'play' && !g.paused && g.timeLeft <= 10.5) {
      const whole = Math.ceil(g.timeLeft);
      if (whole !== lastWholeSecond) { lastWholeSecond = whole; tickClock(); }
    }
  }
  draw(ctx, g, staged ? 2.4 : now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function afterClick(result) {
  if (!result) return;
  if (result.type === 'find') {
    chimeFind(g.combo);
    if (g.phase === 'clear' || g.phase === 'done') fanfareClear();
  } else if (result.type === 'miss') clunkMiss();
}
attachInput(canvas, {
  click: (x, y) => afterClick(clickAt(g, x, y)),
  ringCursor: () => afterClick(clickAt(g, g.cursor.x, g.cursor.y)),
  setCursor: (panel, x, y) => { g.cursor = { panel, x, y }; },
  switchPanel: () => { g.cursorVisible = true; g.cursor.panel = g.cursor.panel ? 0 : 1; },
  moveCursor: (dx, dy) => { g.cursorVisible = true; g.cursor.x += dx; g.cursor.y += dy; clampCursor(g.cursor); },
  setMode: (i) => {
    if (i === g.modeIndex && g.phase === 'play') return;
    const keepScore = 0;
    Object.assign(g, newGame(i), { best: g.best, score: keepScore });
    startScene(g, 0);
    g.message = `${modeOf(g).name}: ${modeOf(g).blurb} Wing I — Orchid Vault.`;
  },
  hint: () => { if (useHint(g)) hintBell(); },
  toggleCasebook: () => { g.overlay = g.overlay === 'casebook' ? null : 'casebook'; },
  toggleHelp: () => { g.overlay = g.overlay === 'help' ? null : 'help'; },
  closeOverlay: () => { g.overlay = null; },
  togglePause: () => { g.paused = !g.paused; },
  retry: () => {
    if (g.phase === 'done') { Object.assign(g, newGame(g.modeIndex), { best: g.best }); }
    startScene(g, g.phase === 'done' ? 0 : g.sceneIndex);
  },
  canNext: () => g.phase === 'clear' || g.phase === 'done',
  next: () => {
    if (g.phase === 'done') { Object.assign(g, newGame(g.modeIndex), { best: g.best }); startScene(g, 0); }
    else if (g.phase === 'clear' && g.sceneIndex < SCENES.length - 1) startScene(g, g.sceneIndex + 1);
  },
  toggleMute: () => {
    setMuted(!isMuted());
    g.message = isMuted() ? 'Sound off. The garden ticks silently.' : 'Sound on. Brass bells restored.';
  },
});
