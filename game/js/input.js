// Mouse and keyboard: click either picture, mode pills, hint and notes
// buttons; arrows move a ring cursor, Tab switches picture, Enter rings.
import { BUTTONS, LAYOUT } from './render.js';
import { PANEL_W, PANEL_H } from './detail.js';
import { clamp } from './rng.js';

const inRect = (x, y, r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
export function attachInput(canvas, hooks) {
  function toGame(ev) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - r.left) / r.width) * 1280,
      y: ((ev.clientY - r.top) / r.height) * 720,
    };
  }
  canvas.addEventListener('pointerdown', (ev) => {
    const { x, y } = toGame(ev);
    for (const b of BUTTONS.modes) if (inRect(x, y, b)) return hooks.setMode(b.mode);
    if (inRect(x, y, BUTTONS.hint)) return hooks.hint();
    if (inRect(x, y, BUTTONS.casebook)) return hooks.toggleCasebook();
    if (hooks.canNext() && inRect(x, y, { ...BUTTONS.next, y: BUTTONS.next.y - 8 })) return hooks.next();
    for (const [panel, ox] of [[0, LAYOUT.leftX], [1, LAYOUT.rightX]]) {
      if (x >= ox && x <= ox + PANEL_W && y >= LAYOUT.panelY && y <= LAYOUT.panelY + PANEL_H) {
        hooks.setCursor(panel, x - ox, y - LAYOUT.panelY);
        return hooks.click(x - ox, y - LAYOUT.panelY);
      }
    }
    return undefined;
  });
  window.addEventListener('keydown', (ev) => {
    const k = ev.key;
    if (k === 'Tab') { ev.preventDefault(); hooks.switchPanel(); }
    else if (k === '1' || k === '2' || k === '3') hooks.setMode(Number(k) - 1);
    else if (k === 'h' || k === 'H') hooks.hint();
    else if (k === 'g' || k === 'G') hooks.toggleCasebook();
    else if (k === '?' || k === '/') hooks.toggleHelp();
    else if (k === 'p' || k === 'P') hooks.togglePause();
    else if (k === 'r' || k === 'R') hooks.retry();
    else if (k === 'n' || k === 'N') hooks.next();
    else if (k === 'm' || k === 'M') hooks.toggleMute();
    else if (k === 'Escape') hooks.closeOverlay();
    else if (k === 'Enter' || k === ' ') { ev.preventDefault(); hooks.ringCursor(); }
    else if (k.startsWith('Arrow')) {
      ev.preventDefault();
      const step = ev.shiftKey ? 34 : 14;
      hooks.moveCursor(
        k === 'ArrowLeft' ? -step : k === 'ArrowRight' ? step : 0,
        k === 'ArrowUp' ? -step : k === 'ArrowDown' ? step : 0,
      );
    }
  });
}
export function clampCursor(cursor) {
  cursor.x = clamp(cursor.x, 16, PANEL_W - 16);
  cursor.y = clamp(cursor.y, 16, PANEL_H - 16);
}
