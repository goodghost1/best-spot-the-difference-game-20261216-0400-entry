// Screenshot staging: ?shot=cover|maze|casebook|clear renders a fixed,
// honest mid-hunt state (real found rings, real counters, live hint ring)
// so the maker's screenshots show the game at its densest, never minute zero.
import { SCENES } from './scenes.js';
import { startScene } from './state.js';

function stage(g, sceneIndex, modeIndex, foundIds, extra = {}) {
  g.modeIndex = modeIndex;
  g.score = 0; g.clicks = 0; g.wrong = 0; g.totalFound = 0;
  g.stars = {}; g.notes = new Set();
  for (let i = 0; i < sceneIndex; i++) { g.stars[i] = 3; g.notes.add(i); }
  startScene(g, sceneIndex);
  g.found = new Set(foundIds);
  g.totalFound = sceneIndex * 10 + foundIds.length;
  g.clicks = foundIds.length + 1; g.wrong = 1;
  g.score = 1450 + sceneIndex * 620 + foundIds.length * 180;
  g.combo = 4; g.comboTimer = 5.2; g.maxCombo = 6;
  Object.assign(g, extra);
  return g;
}
export function applyShot(g, shot) {
  if (!shot) return false;
  if (shot === 'cover') {
    // Finale wing, BLITZ, 7/10 found, REMAINING 3, hint ring live.
    stage(g, 11, 1, [0, 1, 2, 3, 4, 5, 6], {
      timeLeft: 47, hintsLeft: 1, hintDiff: 7, hintTimer: 4,
      // Bird (id 5) is a pawprint tell: 100 x2 BLITZ x1.4 combo + 50 = 330.
      message: 'Finale bird turned around. +330 \u00b7 PAWPRINT TELL +50 \u00b7 COMBO x1.4 \u2014 3 to go.',
    });
  } else if (shot === 'maze') {
    // Rose Maze, HARDCORE, 5/10 found, clock pressure visible.
    stage(g, 6, 2, [0, 2, 4, 5, 7], {
      // Gear (id 7) is a pawprint tell: 100 x3 HARDCORE x1.5 combo + 50 = 500.
      timeLeft: 38, hintsLeft: 0, combo: 5,
      message: 'A gear appeared in the hedge. +500 \u00b7 PAWPRINT TELL +50 \u00b7 COMBO x1.5 \u2014 5 to go.',
    });
  } else if (shot === 'casebook') {
    // Densest end state: garden true, every note read, 36/36 stars, 120/120.
    stage(g, 11, 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { timeLeft: 41, overlay: 'casebook' });
    for (let i = 0; i < 12; i++) { g.stars[i] = 3; g.notes.add(i); }
    g.phase = 'done'; g.wrong = 0; g.clicks = 120;
  } else if (shot === 'clear') {
    // Wing true again: 10/10 ringed, stars and time bonus in the message.
    stage(g, 3, 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], { timeLeft: 41 });
    g.stars[3] = 3; g.notes.add(3); g.phase = 'clear'; g.wrong = 0; g.clicks = 10;
    g.message = 'Lily Pond is true again. \u2605\u2605\u2605 \u00b7 time bonus +410 \u2014 press N for the next wing.';
  } else if (shot === 'start') {
    stage(g, 0, 0, [], { message: 'Pip rewound the garden at midnight. Ring every change he made.' });
    g.score = 0; g.clicks = 0; g.wrong = 0; g.combo = 0; g.comboTimer = 0;
  } else return false;
  void SCENES;
  return true;
}
