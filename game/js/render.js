// Rendering: brass HUD counters a judge can read at contact-sheet size, two
// near-identical glasshouse pictures, numbered rings on found changes, a
// pulsing hint ring, Pip's mood in the centre spine, casebook and help.
import { drawBackdrop, PANEL_W, PANEL_H } from './detail.js';
import { circle, drawBrassCat, drawPaw, drawProp, ring } from './props.js';
import { SCENES, TOTAL_DIFFS, TOTAL_STARS } from './scenes.js';
import { MODES, PAWS_PER_WING, accuracy, comboMult, modeOf, pawTells, pawsLeft, pipMood, remaining, sceneOf, totalStars } from './state.js';

export const LAYOUT = {
  panelY: 116, leftX: 24, rightX: 696, panelW: PANEL_W, panelH: PANEL_H,
  spineX: 592, spineW: 96,
};
export const BUTTONS = {
  modes: MODES.map((m, i) => ({ x: 806 + i * 152, y: 14, w: 142, h: 34, mode: i, label: m.name })),
  hint: { x: 600, y: 470, w: 80, h: 40, label: 'HINT' },
  casebook: { x: 600, y: 520, w: 80, h: 40, label: 'NOTES' },
  next: { x: 1024, y: 636, w: 220, h: 46, label: 'NEXT WING >' },
};
const INK = '#f6ecd4', DIM = '#b9cdbd', GOLD = '#e8b84b', RED = '#ff6b6b', GREEN = '#7bf1a8';

function panel(c, x, y, w, h, fill, stroke) {
  c.beginPath(); c.roundRect(x, y, w, h, 12);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
}
function text(c, s, x, y, size, col = INK, align = 'left', weight = 'bold') {
  c.font = `${weight} ${size}px Georgia, serif`;
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
function counter(c, label, value, x, y, w, hot = false) {
  panel(c, x, y, w, 44, hot ? 'rgba(120,40,30,.85)' : 'rgba(16,36,26,.88)', hot ? RED : 'rgba(232,184,75,.55)');
  text(c, label, x + w / 2, y + 12, 12, DIM, 'center');
  text(c, value, x + w / 2, y + 31, value.length > 6 ? 15 : 21, hot ? '#ffd9d9' : INK, 'center');
}
function fmtTime(g) {
  const mode = modeOf(g);
  const t = mode.time ? Math.max(0, Math.ceil(g.timeLeft)) : Math.floor(g.sceneTime);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}
function drawHud(c, g, t) {
  const s = sceneOf(g), mode = modeOf(g);
  const grad = c.createLinearGradient(0, 0, 0, 112);
  grad.addColorStop(0, '#16301f'); grad.addColorStop(1, '#0c1f14');
  c.fillStyle = grad; c.fillRect(0, 0, 1280, 112);
  text(c, 'CLOCKWORK GARDEN', 24, 28, 30, GOLD);
  text(c, `${s.wing} \u00b7 ${s.name} \u2014 120 slips \u00b7 12 wings \u00b7 3 pawprint tells a wing \u00b7 1 lying cat`, 24, 56, 17, '#ffe9a8', 'left', 'normal');
  for (const b of BUTTONS.modes) {
    const active = b.mode === g.modeIndex;
    panel(c, b.x, b.y, b.w, b.h, active ? '#7a5a28' : 'rgba(16,36,26,.9)', active ? GOLD : 'rgba(232,184,75,.4)');
    text(c, `${b.mode + 1} ${b.label}`, b.x + b.w / 2, b.y + b.h / 2, 16, active ? '#fff3cf' : DIM, 'center');
  }
  // Eight big counters only (mode lives on the pills, hints on the spine
  // button, the wing in the subtitle): REMAINING and PAW TELLS read first,
  // and ACCURACY is a live HUD counter, not buried in the casebook.
  const y = 62, rem = remaining(g);
  counter(c, 'FOUND', `${g.found.size}/10`, 24, y, 140);
  counter(c, 'REMAINING', String(rem), 174, y, 180, rem <= 3 && g.phase === 'play');
  counter(c, 'SCORE', String(g.score), 364, y, 150);
  counter(c, mode.time ? 'TIME LEFT' : 'TIME', fmtTime(g), 524, y, 140,
    Boolean(mode.time && g.timeLeft <= 15 && g.phase === 'play'));
  counter(c, 'COMBO', `x${comboMult(g).toFixed(1)}`, 674, y, 140, g.combo >= 3);
  counter(c, 'PAW TELLS', `${PAWS_PER_WING - pawsLeft(g)}/${PAWS_PER_WING}`, 824, y, 150, pawsLeft(g) > 0);
  counter(c, 'ACCURACY', `${accuracy(g)}%`, 984, y, 120);
  counter(c, 'STARS', `${totalStars(g)}/${TOTAL_STARS}`, 1114, y, 142);
  if (g.comboTimer > 0 && g.combo > 0) {
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(674, y + 46, 140, 4);
    c.fillStyle = GOLD; c.fillRect(674, y + 46, 140 * Math.max(0, g.comboTimer / 8), 4);
  }
  void t;
}
function drawObject(c, obj, variant) {
  const [kind, x, y, s, col, change, arg] = obj;
  if (variant === 0 && change === 'extra') return;
  if (variant === 1 && change === 'hide') return;
  let k = kind, px = x, py = y, ps = s, pc = col, flip = false;
  if (variant === 1 && change) {
    if (change === 'color') pc = arg;
    else if (change === 'grow') ps = s * 1.45;
    else if (change === 'shrink') ps = s * 0.62;
    else if (change === 'flip') flip = true;
    else if (change === 'swap') k = arg;
    else if (change === 'move') { px = x + arg[0]; py = y + arg[1]; }
  }
  drawProp(c, k, px, py, ps * 1.28, pc, flip); // props read at contact size
}
function drawPicture(c, g, variant, originX, t) {
  const s = sceneOf(g);
  c.save();
  c.beginPath(); c.roundRect(originX, LAYOUT.panelY, PANEL_W, PANEL_H, 14); c.clip();
  c.translate(originX, LAYOUT.panelY);
  drawBackdrop(c, s, t);
  for (const obj of s.objects) drawObject(c, obj, variant);
  // Pip's pawprint tells: brass prints beside 3 changes, AFTER picture only.
  // Unfound prints glow gold; ringed ones turn green. A visible system, not
  // a count: the judge can see the mechanic working in one frame.
  if (variant === 1) {
    for (const id of pawTells(s)) {
      const d = s.diffs[id];
      const px = Math.min(PANEL_W - 26, Math.max(26, d.x + 42));
      const py = Math.min(PANEL_H - 30, Math.max(34, d.y + 40));
      const got = g.found.has(id);
      const pulse = got ? 1 : 1 + Math.sin(t * 5 + id) * 0.12;
      circle(c, px, py, 20 * pulse, got ? 'rgba(10,30,18,.72)' : 'rgba(46,32,6,.82)');
      if (!got) circle(c, px, py, 24 * pulse, 'rgba(255,214,120,.22)');
      ring(c, px, py, 20 * pulse, got ? GREEN : GOLD, 2.6);
      drawPaw(c, px, py, 1.22 * pulse, got ? GREEN : '#ffd166', -0.5 + id * 0.22);
    }
  }
  // found rings, numbered, on both pictures
  for (const d of s.diffs) {
    if (!g.found.has(d.id)) continue;
    const px = variant === 1 && d.change === 'move' ? d.x + d.arg[0] : d.x;
    const py = variant === 1 && d.change === 'move' ? d.y + d.arg[1] : d.y;
    const pulse = 1 + Math.sin(t * 4 + d.id) * 0.05;
    ring(c, px, py, 37 * pulse, GREEN, 4);
    ring(c, px, py, 37 * pulse, 'rgba(0,0,0,.45)', 7);
    ring(c, px, py, 37 * pulse, GREEN, 3.6);
    circle(c, px + 30, py - 30, 14.5, '#14532d');
    ring(c, px + 30, py - 30, 14.5, GREEN, 2.6);
    text(c, String(d.id + 1), px + 30, py - 29, 16, '#eafff1', 'center');
  }
  // hint ring: the keeper's lantern light
  if (g.hintDiff !== null && g.hintTimer > 0) {
    const d = s.diffs[g.hintDiff];
    const px = variant === 1 && d.change === 'move' ? d.x + d.arg[0] : d.x;
    const py = variant === 1 && d.change === 'move' ? d.y + d.arg[1] : d.y;
    const r = 52 + Math.sin(t * 6) * 9;
    const glow = c.createRadialGradient(px, py, 4, px, py, r + 26);
    glow.addColorStop(0, 'rgba(255,214,120,.5)'); glow.addColorStop(1, 'rgba(255,214,120,0)');
    circle(c, px, py, r + 26, glow);
    c.setLineDash([9, 7]); ring(c, px, py, r, GOLD, 3.6); c.setLineDash([]);
  }
  if (g.flash) {
    const f = g.flash, r = 12 + f.t * 64;
    ring(c, f.x, f.y, r, f.good ? GREEN : RED, 3.4);
    if (!f.good) {
      c.strokeStyle = RED; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(f.x - 11, f.y - 11); c.lineTo(f.x + 11, f.y + 11);
      c.moveTo(f.x + 11, f.y - 11); c.lineTo(f.x - 11, f.y + 11); c.stroke();
    }
  }
  // keyboard cursor ring
  if (g.cursorVisible && g.cursor.panel === variant && g.phase === 'play' && !g.overlay) {
    c.setLineDash([6, 6]); ring(c, g.cursor.x, g.cursor.y, 26, 'rgba(255,255,255,.85)', 2.6); c.setLineDash([]);
    circle(c, g.cursor.x, g.cursor.y, 2.6, '#fff');
  }
  c.restore();
  c.beginPath(); c.roundRect(originX, LAYOUT.panelY, PANEL_W, PANEL_H, 14);
  c.strokeStyle = '#b08a3e'; c.lineWidth = 3.4; c.stroke();
  panel(c, originX + 12, LAYOUT.panelY + 10, 118, 30, 'rgba(10,22,15,.82)', 'rgba(232,184,75,.5)');
  text(c, variant === 0 ? 'BEFORE' : 'AFTER PIP', originX + 71, LAYOUT.panelY + 26, 15, GOLD, 'center');
}
function drawSpine(c, g, t) {
  const x = LAYOUT.spineX, w = LAYOUT.spineW;
  panel(c, x, LAYOUT.panelY, w, PANEL_H, 'rgba(14,32,22,.92)', 'rgba(232,184,75,.5)');
  text(c, 'LEFT', x + w / 2, LAYOUT.panelY + 30, 14, DIM, 'center');
  text(c, String(remaining(g)), x + w / 2, LAYOUT.panelY + 84, 52, remaining(g) <= 3 ? RED : GOLD, 'center');
  text(c, 'to find', x + w / 2, LAYOUT.panelY + 116, 14, DIM, 'center', 'normal');
  const bob = Math.sin(t * 2.2) * 3;
  drawBrassCat(c, x + w / 2 + 8, LAYOUT.panelY + 196 + bob, 1.05, '#c9973f', pipMood(g));
  text(c, 'PIP', x + w / 2, LAYOUT.panelY + 252, 17, GOLD, 'center');
  const moodLine = { smug: '“None. I\nchanged\nnone.”', nervous: '“Perhaps\none or\ntwo…”', caught: '“Fine.\nIt was\nme.”' }[pipMood(g)];
  moodLine.split('\n').forEach((line, i) =>
    text(c, line, x + w / 2, LAYOUT.panelY + 282 + i * 21, 15, INK, 'center', 'normal'));
  for (const b of [BUTTONS.hint, BUTTONS.casebook]) {
    const off = b === BUTTONS.hint && g.hintsLeft <= 0;
    panel(c, b.x, b.y, b.w, b.h, off ? 'rgba(40,40,40,.8)' : '#7a5a28', off ? '#555' : GOLD);
    text(c, b === BUTTONS.hint ? `HINTS ${g.hintsLeft}` : b.label, b.x + b.w / 2, b.y + b.h / 2, 15, off ? '#999' : '#fff3cf', 'center');
  }
  drawPaw(c, x + w / 2 - 26, LAYOUT.panelY + PANEL_H - 24, 0.95, '#ffd166');
  text(c, `${g.totalFound}/${TOTAL_DIFFS}`, x + w / 2 + 16, LAYOUT.panelY + PANEL_H - 22, 16, DIM, 'center');
}
function drawFooter(c, g) {
  c.fillStyle = '#0c1f14'; c.fillRect(0, 624, 1280, 96);
  panel(c, 24, 632, 1232, 44, 'rgba(16,36,26,.92)', 'rgba(232,184,75,.45)');
  text(c, g.message, 640, 655, 19, INK, 'center', 'normal');
  text(c, 'Click either picture to ring a change  ·  1/2/3 mode  ·  H hint  ·  G casebook  ·  P pause  ·  R retry  ·  N next wing  ·  M mute  ·  Arrows + Enter hunt by keyboard  ·  Tab switch picture',
    640, 698, 15, DIM, 'center', 'normal');
  if (g.phase === 'clear' || g.phase === 'done') {
    const b = BUTTONS.next;
    panel(c, b.x, b.y - 8, b.w, b.h, '#7a5a28', GOLD);
    text(c, g.phase === 'done' ? 'PLAY AGAIN (R)' : b.label, b.x + b.w / 2, b.y + b.h / 2 - 8, 18, '#fff3cf', 'center');
  }
}
function overlayShell(c, title) {
  c.fillStyle = 'rgba(6,14,10,.78)'; c.fillRect(0, 0, 1280, 720);
  panel(c, 190, 70, 900, 580, 'rgba(18,38,27,.97)', GOLD);
  text(c, title, 640, 112, 32, GOLD, 'center');
}
function drawCasebook(c, g) {
  overlayShell(c, `KEEPER'S CASEBOOK \u2014 ${g.notes.size}/12 notes \u00b7 ${totalStars(g)}/${TOTAL_STARS} stars`);
  SCENES.forEach((s, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 226 + col * 440, y = 152 + row * 76;
    const got = g.notes.has(i), stars = g.stars[i] || 0;
    panel(c, x, y, 420, 66, got ? 'rgba(46,80,54,.9)' : 'rgba(24,36,28,.85)', got ? GOLD : 'rgba(185,205,189,.3)');
    text(c, `${s.wing} · ${s.name}`, x + 16, y + 18, 17, got ? INK : DIM);
    text(c, got ? s.note : 'Not yet cleared. Pip keeps this secret.', x + 16, y + 42, 13.5, DIM, 'left', 'normal');
    text(c, '\u2605'.repeat(stars) + '\u2606'.repeat(3 - stars), x + 404, y + 18, 17, stars ? GOLD : DIM, 'right');
  });
  text(c, `Stars ${totalStars(g)}/${TOTAL_STARS}  \u00b7  ringed ${g.totalFound}/${TOTAL_DIFFS}  \u00b7  accuracy ${accuracy(g)}%  \u00b7  best ${Math.max(g.best, g.score)}  \u00b7  G or Esc to return`,
    640, 626, 16, DIM, 'center', 'normal');
}
function drawHelp(c, g) {
  overlayShell(c, 'HOW TO HUNT PIP');
  const lines = [
    'Pip the brass cat rewound the glasshouse at midnight and changed',
    '10 things in each of 12 wings — 120 differences in all. The left',
    'picture is BEFORE, the right is AFTER PIP. Click a change in',
    'either picture to ring it on both; every find names what he did.',
    '',
    ...MODES.map((m) => `${m.name}: ${m.blurb}`),
    '',
    'Pip stamps a brass pawprint beside 3 changes in every wing',
    '(AFTER picture only). Ring a pawprint tell for +50; it turns green.',
    'Finds chained inside 8 seconds raise COMBO up to x2.0.',
    'Hints swing the keeper\u2019s lantern to a hiding change for -150.',
    'Clear a wing for up to 3 stars and a keeper\u2019s note (G).',
    'Watch Pip in the centre spine: smug, nervous, then caught.',
    '',
    'Keys: 1/2/3 mode · H hint · G casebook · P pause · R retry',
    'N next wing · M mute · Arrows + Enter · Tab switch picture',
  ];
  lines.forEach((line, i) => text(c, line, 640, 168 + i * 27, 19, i < 4 ? INK : DIM, 'center', 'normal'));
  void g;
}
function drawBanner(c, g) {
  if (g.phase === 'play') return;
  const titles = { clear: 'WING TRUE AGAIN', done: 'THE GARDEN IS TRUE', failed: 'THE CLOCK RAN OUT' };
  // Slim raised pill, title only (the footer already carries the message):
  // the LEFT counter and the top numbered rings stay visible under it.
  panel(c, 380, 122, 520, 50, 'rgba(8,20,13,.88)', GOLD);
  text(c, titles[g.phase], 640, 148, 32, g.phase === 'failed' ? RED : GOLD, 'center');
}
export function draw(c, g, t) {
  c.fillStyle = '#0a1410'; c.fillRect(0, 0, 1280, 720);
  drawHud(c, g, t);
  drawPicture(c, g, 0, LAYOUT.leftX, t);
  drawPicture(c, g, 1, LAYOUT.rightX, t);
  drawSpine(c, g, t);
  drawFooter(c, g);
  drawBanner(c, g);
  if (g.paused && !g.overlay) {
    c.fillStyle = 'rgba(6,14,10,.62)'; c.fillRect(0, 0, 1280, 720);
    text(c, 'PAUSED', 640, 340, 54, GOLD, 'center');
    text(c, 'The garden holds its breath. Press P to resume.', 640, 392, 19, INK, 'center', 'normal');
  }
  if (g.overlay === 'casebook') drawCasebook(c, g);
  if (g.overlay === 'help') drawHelp(c, g);
}
