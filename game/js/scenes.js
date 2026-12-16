// The 12-wing roster: 12 glasshouse scenes x 10 changes = 120 differences,
// 12 keeper's notes for the casebook, 36 stars to earn (3 a wing).
import { WINGS_A } from './scenes-a.js';
import { WINGS_B } from './scenes-b.js';

export const SCENES = [...WINGS_A, ...WINGS_B].map((s, i) => ({
  ...s,
  index: i,
  seed: 1207 + i * 977,
  diffs: s.objects
    .map((o, oi) => ({ o, oi }))
    .filter(({ o }) => o[5])
    .map(({ o, oi }, di) => ({
      id: di, objectIndex: oi, kind: o[0], x: o[1], y: o[2], scale: o[3],
      colour: o[4], change: o[5], arg: o[6], label: o[7], radius: 40,
    })),
}));
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
export const TOTAL_STARS = SCENES.length * 3;
export function diffAt(scene, x, y) {
  let best = null, bestD = Infinity;
  for (const d of scene.diffs) {
    const px = d.change === 'move' ? d.x + d.arg[0] / 2 : d.x;
    const py = d.change === 'move' ? d.y + d.arg[1] / 2 : d.y;
    const dist = Math.hypot(x - px, y - py);
    if (dist < d.radius && dist < bestD) { best = d; bestD = dist; }
  }
  return best;
}
