// Glasshouse backdrop + ambient detail. Everything here is seeded per wing
// and drawn identically into both pictures, so density never fakes a change:
// arched panes, moon, hanging vines, fireflies, floor tiles, motif dressing.
import { scatter } from './rng.js';
import { circle, drawGear, drawLantern, ring } from './props.js';

export const PANEL_W = 560;
export const PANEL_H = 500;

function skyGradient(c, scene) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(0.62, scene.sky[1]);
  g.addColorStop(1, scene.ground);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
}
function glassArches(c, scene) {
  c.strokeStyle = 'rgba(220,240,220,.20)'; c.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const x = 36 + i * 164;
    c.beginPath(); c.moveTo(x, PANEL_H);
    c.lineTo(x, 190); c.quadraticCurveTo(x, 40, x + 82, 40);
    c.quadraticCurveTo(x + 164, 40, x + 164, 190); c.lineTo(x + 164, PANEL_H);
    c.stroke();
  }
  c.strokeStyle = 'rgba(220,240,220,.12)'; c.lineWidth = 2;
  for (const y of [120, 210, 300, 390]) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(PANEL_W, y); c.stroke();
  }
  // brass ribs and rivets
  c.fillStyle = 'rgba(232,184,75,.5)';
  for (let i = 0; i < 4; i++) for (const y of [120, 210, 300, 390])
    circle(c, 36 + i * 164, y, 3, 'rgba(232,184,75,.55)');
  ring(c, PANEL_W / 2, 74, 30, 'rgba(232,184,75,.35)', 3);
  drawGear(c, PANEL_W / 2, 74, 0.8, 'rgba(176,138,62,.4)', 9, 0.2);
  void scene;
}
function moonAndStars(c, scene) {
  circle(c, 492, 58, 26, 'rgba(255,233,168,.16)');
  scatter(scene.seed + 5, 46, (rnd) => {
    const x = rnd() * PANEL_W, y = rnd() * 230, r = 0.8 + rnd() * 1.7;
    circle(c, x, y, r, `rgba(255,246,214,${0.35 + rnd() * 0.55})`);
  });
}
function vinesAndLeaves(c, scene) {
  scatter(scene.seed + 11, 15, (rnd) => {
    const x = 18 + rnd() * (PANEL_W - 36), len = 46 + rnd() * 110;
    c.strokeStyle = 'rgba(46,125,79,.75)'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 0);
    c.quadraticCurveTo(x + (rnd() * 26 - 13), len / 2, x + (rnd() * 20 - 10), len);
    c.stroke();
    for (let j = 1; j <= 4; j++) {
      const t = j / 4, lx = x + Math.sin(t * 5 + x) * 7, ly = len * t;
      c.beginPath(); c.ellipse(lx + (j % 2 ? 8 : -8), ly, 8, 3.6, j % 2 ? 0.6 : -0.6, 0, Math.PI * 2);
      c.fillStyle = j % 2 ? 'rgba(63,158,99,.8)' : 'rgba(46,125,79,.8)'; c.fill();
    }
  });
  // leafy silhouettes along the floor line
  scatter(scene.seed + 23, 34, (rnd) => {
    const x = rnd() * PANEL_W, h = 22 + rnd() * 52;
    c.beginPath(); c.ellipse(x, PANEL_H - h / 2, 7 + rnd() * 9, h / 2, (rnd() - 0.5) * 0.7, 0, Math.PI * 2);
    c.fillStyle = 'rgba(18,52,34,.55)'; c.fill();
  });
}
function floorTiles(c, scene) {
  c.fillStyle = 'rgba(0,0,0,.20)'; c.fillRect(0, PANEL_H - 58, PANEL_W, 58);
  c.strokeStyle = 'rgba(246,236,212,.14)'; c.lineWidth = 2;
  for (let i = 0; i <= 8; i++) {
    c.beginPath(); c.moveTo(i * 70 - 30, PANEL_H); c.lineTo(i * 70 + 26, PANEL_H - 58); c.stroke();
  }
  c.beginPath(); c.moveTo(0, PANEL_H - 58); c.lineTo(PANEL_W, PANEL_H - 58); c.stroke();
  c.beginPath(); c.moveTo(0, PANEL_H - 28); c.lineTo(PANEL_W, PANEL_H - 28); c.stroke();
  void scene;
}
function fireflies(c, scene, t) {
  scatter(scene.seed + 37, 26, (rnd, i) => {
    const bx = rnd() * PANEL_W, by = 60 + rnd() * 380;
    const x = bx + Math.sin(t * 0.7 + i * 1.7) * 7;
    const y = by + Math.cos(t * 0.55 + i * 2.3) * 6;
    const glow = 0.35 + 0.3 * Math.sin(t * 2 + i * 2.9);
    circle(c, x, y, 5.5, `rgba(183,242,109,${glow * 0.35})`);
    circle(c, x, y, 1.9, `rgba(224,255,170,${0.55 + glow})`);
  });
}
function motifDressing(c, scene) {
  c.save();
  const m = scene.motif;
  if (m === 'pond' || m === 'grotto') {
    c.fillStyle = 'rgba(80,180,220,.20)';
    c.beginPath(); c.ellipse(PANEL_W / 2, 428, 300, 66, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(180,230,255,.35)'; c.lineWidth = 2;
    for (const [rx, ry] of [[210, 40], [150, 28], [92, 17]]) {
      c.beginPath(); c.ellipse(PANEL_W / 2, 428, rx, ry, 0, 0.15, Math.PI - 0.15); c.stroke();
    }
  } else if (m === 'maze') {
    c.fillStyle = 'rgba(16,58,34,.88)';
    for (const [x, y, w, h] of [[0, 238, 190, 44], [370, 238, 190, 44], [150, 368, 260, 40], [0, 96, 120, 36], [440, 96, 120, 36]]) {
      c.beginPath(); c.roundRect(x, y, w, h, 18); c.fill();
    }
    scatter(scene.seed + 41, 40, (rnd) => {
      circle(c, rnd() * PANEL_W, 100 + rnd() * 300, 2.6, 'rgba(255,143,171,.5)');
    });
  } else if (m === 'library' || m === 'cellar') {
    for (const y of [196, 296, 396]) {
      c.fillStyle = 'rgba(90,60,32,.85)'; c.fillRect(18, y, PANEL_W - 36, 10);
      scatter(scene.seed + y, 26, (rnd) => {
        const x = 28 + rnd() * (PANEL_W - 70), h = 34 + rnd() * 26;
        const cols = ['#9d0208', '#4361ee', '#2a9d8f', '#e9c46a', '#5a189a', '#ef8354'];
        c.fillStyle = cols[Math.floor(rnd() * cols.length)] + 'cc';
        c.fillRect(x, y - h, 12 + rnd() * 8, h);
      });
    }
  } else if (m === 'tower' || m === 'finale') {
    drawGear(c, 70, 76, 1.7, 'rgba(176,138,62,.30)', 10, 0.15);
    drawGear(c, 500, 420, 1.5, 'rgba(176,138,62,.26)', 9, 0.5);
    drawGear(c, 496, 70, 1.15, 'rgba(232,184,75,.30)', 8, 0.9);
    c.strokeStyle = 'rgba(232,184,75,.30)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(70, 76); c.lineTo(280, 74); c.lineTo(496, 70); c.stroke();
  } else if (m === 'aviary') {
    c.strokeStyle = 'rgba(120,84,44,.9)'; c.lineWidth = 7; c.lineCap = 'round';
    for (const [x1, y, x2] of [[20, 196, 300], [260, 252, 540], [40, 372, 330], [300, 408, 540]]) {
      c.beginPath(); c.moveTo(x1, y); c.quadraticCurveTo((x1 + x2) / 2, y + 16, x2, y - 6); c.stroke();
    }
  } else if (m === 'pavilion') {
    c.fillStyle = 'rgba(70,44,24,.9)';
    c.fillRect(60, 388, 440, 14); c.fillRect(92, 402, 16, 66); c.fillRect(452, 402, 16, 66);
    c.fillStyle = 'rgba(246,236,212,.16)'; c.fillRect(60, 376, 440, 12);
    for (const x of [70, 490]) { c.fillStyle = 'rgba(90,60,32,.8)'; c.fillRect(x, 60, 14, 330); }
  } else if (m === 'terrace') {
    c.strokeStyle = 'rgba(232,184,75,.55)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(0, 404); c.lineTo(PANEL_W, 404); c.stroke();
    c.lineWidth = 3;
    for (let x = 24; x < PANEL_W; x += 42) {
      c.beginPath(); c.moveTo(x, 404); c.lineTo(x, 468); c.stroke();
      circle(c, x, 398, 4, 'rgba(232,184,75,.7)');
    }
  } else if (m === 'dome') {
    const g = c.createRadialGradient(280, 92, 8, 280, 92, 190);
    g.addColorStop(0, 'rgba(255,214,120,.55)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    circle(c, 280, 92, 190, g);
    circle(c, 280, 92, 34, 'rgba(255,233,168,.9)');
  } else if (m === 'vault') {
    scatter(scene.seed + 53, 22, (rnd) => {
      const x = rnd() * PANEL_W, y = 40 + rnd() * 180;
      circle(c, x, y, 3 + rnd() * 4, 'rgba(255,143,171,.35)');
    });
  }
  c.restore();
}
function stringLights(c, scene) {
  // Two swags of festoon bulbs, seeded colours, identical in both pictures.
  const cols = ['#ffd166', '#ff8fab', '#7fe0c3', '#8ecae6', '#ffb703'];
  for (const [y0, sag] of [[52, 44], [96, 36]]) {
    c.strokeStyle = 'rgba(20,16,8,.65)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-6, y0);
    c.quadraticCurveTo(PANEL_W / 2, y0 + sag * 2, PANEL_W + 6, y0); c.stroke();
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, x = -6 + t * (PANEL_W + 12);
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
      const col = cols[(i + scene.index) % cols.length];
      circle(c, x, y + 9, 13, col + '33');
      circle(c, x, y + 9, 5.6, col);
      circle(c, x - 1.4, y + 7.4, 1.4, 'rgba(255,255,255,.85)');
    }
  }
}
function planterRow(c, scene) {
  // A seeded flower bed along the floor so no wing floats in empty space.
  c.fillStyle = 'rgba(70,44,24,.92)';
  c.beginPath(); c.roundRect(10, PANEL_H - 34, PANEL_W - 20, 26, 8); c.fill();
  c.fillStyle = 'rgba(40,26,14,.95)'; c.fillRect(10, PANEL_H - 34, PANEL_W - 20, 7);
  const cols = ['#ff8fab', '#ffd166', '#c77dff', '#ffffff', '#ef8354', '#7fe0c3'];
  scatter(scene.seed + 67, 30, (rnd, i) => {
    const x = 24 + rnd() * (PANEL_W - 48), y = PANEL_H - 38 - rnd() * 14;
    c.strokeStyle = 'rgba(63,158,99,.9)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(x, PANEL_H - 30); c.lineTo(x, y + 4); c.stroke();
    const col = cols[Math.floor(rnd() * cols.length)];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(c, x + Math.cos(a) * 4.6, y + Math.sin(a) * 4.6, 3.6, col);
    }
    circle(c, x, y, 2.6, '#ffe9a8');
    void i;
  });
  scatter(scene.seed + 71, 36, (rnd) => {
    const x = 16 + rnd() * (PANEL_W - 32);
    c.beginPath(); c.ellipse(x, PANEL_H - 40 - rnd() * 10, 8, 3.6, (rnd() - 0.5), 0, Math.PI * 2);
    c.fillStyle = 'rgba(46,125,79,.85)'; c.fill();
  });
}
function midground(c, scene, t) {
  // Dense middle storey, identical in both pictures: trellis lattice, a
  // hedge row with roses, hanging lanterns, a brass gear train, topiary
  // cones, mushroom clusters, butterflies and a stone path. This is the
  // zone the first screenshots left empty; now every band carries a system.
  c.save();
  // Grand rose window filling the centre void: brass ring, twelve glass
  // petals in the wing accent, a gear hub. Behind every object, identical
  // in both pictures, so the middle band reads as architecture, not air.
  {
    const cx = PANEL_W / 2, cy = 232;
    const glow = c.createRadialGradient(cx, cy, 10, cx, cy, 128);
    glow.addColorStop(0, 'rgba(255,233,168,.20)'); glow.addColorStop(1, 'rgba(255,233,168,0)');
    circle(c, cx, cy, 128, glow);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + scene.index * 0.13;
      c.save(); c.translate(cx, cy); c.rotate(a);
      c.beginPath(); c.ellipse(58, 0, 40, 17, 0, 0, Math.PI * 2);
      c.fillStyle = i % 2 ? 'rgba(255,209,102,.16)' : 'rgba(127,224,195,.15)'; c.fill();
      c.strokeStyle = 'rgba(232,184,75,.38)'; c.lineWidth = 2; c.stroke();
      c.restore();
    }
    ring(c, cx, cy, 96, 'rgba(232,184,75,.42)', 4);
    ring(c, cx, cy, 82, 'rgba(232,184,75,.25)', 2);
    drawGear(c, cx, cy, 1.15, 'rgba(176,138,62,.38)', 10, scene.index * 0.4);
    circle(c, cx, cy, 9, 'rgba(255,233,168,.75)');
  }
  // Brass standpipes with valve wheels running up both thirds, and a
  // hanging planter rail: pots, trailing leaves and blooms across the top.
  for (const x of [140, 420]) {
    c.strokeStyle = 'rgba(176,138,62,.34)'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 118); c.lineTo(x, 446); c.stroke();
    c.strokeStyle = 'rgba(255,233,168,.28)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x - 2, 118); c.lineTo(x - 2, 446); c.stroke();
    for (const y of [176, 300, 410]) drawGear(c, x, y, 0.62, 'rgba(201,151,63,.5)', 8, y * 0.01);
  }
  c.strokeStyle = 'rgba(122,90,40,.75)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(8, 128); c.lineTo(PANEL_W - 8, 128); c.stroke();
  scatter(scene.seed + 107, 7, (rnd, i) => {
    const x = 44 + i * 79 + rnd() * 14, y = 150 + rnd() * 12;
    c.strokeStyle = 'rgba(90,67,34,.85)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, 128); c.lineTo(x, y - 14); c.stroke();
    c.fillStyle = 'rgba(146,90,44,.95)';
    c.beginPath(); c.moveTo(x - 17, y - 14); c.lineTo(x + 17, y - 14);
    c.lineTo(x + 11, y + 12); c.lineTo(x - 11, y + 12); c.closePath(); c.fill();
    c.fillStyle = 'rgba(232,184,75,.8)'; c.fillRect(x - 17, y - 17, 34, 5);
    for (let j = 0; j < 7; j++) {
      const a = (j / 7) * Math.PI * 2;
      c.beginPath();
      c.ellipse(x + Math.cos(a) * 15, y - 22 + Math.sin(a) * 7, 10, 4.6, a, 0, Math.PI * 2);
      c.fillStyle = j % 2 ? 'rgba(63,158,99,.9)' : 'rgba(38,110,66,.9)'; c.fill();
    }
    circle(c, x, y - 26, 5.5, ['#ff8fab', '#ffd166', '#c77dff'][i % 3]);
    circle(c, x - 13, y - 18, 4, ['#ffd166', '#7fe0c3', '#ff8fab'][i % 3]);
    circle(c, x + 13, y - 18, 4, ['#7fe0c3', '#ff8fab', '#ffd166'][i % 3]);
  });
  c.strokeStyle = 'rgba(176,138,62,.22)'; c.lineWidth = 2;
  for (let x = -PANEL_H; x < PANEL_W; x += 46) {
    c.beginPath(); c.moveTo(x, 150); c.lineTo(x + 190, 340); c.stroke();
    c.beginPath(); c.moveTo(x + 190, 150); c.lineTo(x, 340); c.stroke();
  }
  // hedge row across the middle with seeded roses and leaf speckle
  for (let x = -10; x < PANEL_W + 20; x += 34) {
    const r = 30 + ((x * 37 + scene.seed) % 17);
    circle(c, x, 322 + ((x * 13) % 9), r, 'rgba(20,64,38,.62)');
    circle(c, x - 8, 308 + ((x * 7) % 8), r * 0.62, 'rgba(31,92,52,.55)');
  }
  scatter(scene.seed + 83, 84, (rnd) => {
    const x = rnd() * PANEL_W, y = 288 + rnd() * 64;
    const r = 3.4 + rnd() * 3.6;
    circle(c, x, y, r, ['rgba(255,143,171,.85)','rgba(255,209,102,.85)','rgba(199,125,255,.8)'][Math.floor(rnd()*3)]);
    circle(c, x, y, r * 0.42, 'rgba(255,246,214,.9)');
  });
  // flower drifts in the lower middle, between hedge and planter row
  scatter(scene.seed + 113, 46, (rnd) => {
    const x = 18 + rnd() * (PANEL_W - 36), y = 382 + rnd() * 52;
    const r = 4.5 + rnd() * 4.5;
    const col = ['rgba(255,143,171,.8)','rgba(255,209,102,.8)','rgba(255,255,255,.75)','rgba(127,224,195,.7)'][Math.floor(rnd()*4)];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(c, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, r * 0.72, col);
    }
    circle(c, x, y, r * 0.45, 'rgba(255,233,168,.95)');
  });
  scatter(scene.seed + 89, 90, (rnd) => {
    c.beginPath(); c.ellipse(rnd() * PANEL_W, 288 + rnd() * 66, 6 + rnd() * 6, 3, rnd() * 3, 0, Math.PI * 2);
    c.fillStyle = 'rgba(63,158,99,.5)'; c.fill();
  });
  // hanging lanterns on chains, three across the upper middle
  for (const [x, y, col] of [[92, 196, '#ffd166'], [280, 176, '#ff8fab'], [468, 196, '#7fe0c3']]) {
    c.strokeStyle = 'rgba(90,67,34,.8)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(x, 96); c.lineTo(x, y - 34); c.stroke();
    drawLantern(c, x, y, 1.1, col, true);
  }
  // brass gear train running behind the hedge, teeth meshing
  let gx = 44;
  for (let i = 0; i < 7; i++) {
    const s = i % 2 ? 1.25 : 1.7;
    drawGear(c, gx, 262 + (i % 2) * 16, s, 'rgba(176,138,62,.55)', 9, i * 0.35 + scene.index);
    gx += i % 2 ? 66 : 84;
  }
  c.strokeStyle = 'rgba(176,138,62,.35)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(20, 262); c.lineTo(PANEL_W - 20, 270); c.stroke();
  // topiary cones in brass pots flanking the scene
  for (const x of [34, PANEL_W - 34]) {
    c.fillStyle = 'rgba(122,90,40,.95)';
    c.beginPath(); c.moveTo(x - 17, 448); c.lineTo(x + 17, 448); c.lineTo(x + 12, 474); c.lineTo(x - 12, 474); c.closePath(); c.fill();
    for (let i = 0; i < 4; i++)
      circle(c, x, 428 - i * 30, 26 - i * 5, i % 2 ? 'rgba(31,92,52,.9)' : 'rgba(24,74,42,.92)');
    circle(c, x, 322, 7, 'rgba(255,209,102,.9)');
  }
  // mushroom clusters and stones along the path
  scatter(scene.seed + 97, 16, (rnd) => {
    const x = 30 + rnd() * (PANEL_W - 60), y = 430 + rnd() * 26, s = 0.5 + rnd() * 0.7;
    c.fillStyle = 'rgba(246,236,212,.85)'; c.fillRect(x - 3 * s, y, 6 * s, 12 * s);
    c.beginPath(); c.ellipse(x, y, 13 * s, 8 * s, 0, Math.PI, 0); c.fillStyle = 'rgba(157,78,221,.75)'; c.fill();
    circle(c, x - 4 * s, y - 4 * s, 2 * s, 'rgba(255,255,255,.8)');
  });
  for (let i = 0; i < 6; i++) {
    const y = 392 + i * 17, w = 44 + i * 15;
    c.beginPath(); c.ellipse(PANEL_W / 2 + (i % 2 ? 9 : -9), y, w, 9, 0, 0, Math.PI * 2);
    c.fillStyle = 'rgba(214,205,178,.20)'; c.fill();
    c.strokeStyle = 'rgba(246,236,212,.22)'; c.lineWidth = 1.6; c.stroke();
  }
  // butterflies drifting through the middle band (same phase both pictures)
  scatter(scene.seed + 101, 13, (rnd, i) => {
    const bx = 40 + rnd() * (PANEL_W - 80), by = 200 + rnd() * 150;
    const x = bx + Math.sin(t * 0.9 + i * 2.1) * 10, y = by + Math.cos(t * 1.2 + i * 1.6) * 7;
    const flap = 0.55 + Math.abs(Math.sin(t * 7 + i)) * 0.6;
    const col = ['rgba(255,143,171,.9)','rgba(142,202,230,.9)','rgba(255,209,102,.9)'][i % 3];
    for (const dir of [-1, 1]) {
      c.beginPath(); c.ellipse(x + dir * 9 * flap, y - 3, 11 * flap, 6.5, dir * -0.5, 0, Math.PI * 2);
      c.fillStyle = col; c.fill();
      c.beginPath(); c.ellipse(x + dir * 8 * flap, y + 5, 8 * flap, 5, dir * 0.5, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = 'rgba(20,16,8,.9)'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x, y + 7); c.stroke();
  });
  c.restore();
}
export function drawBackdrop(c, scene, t) {
  skyGradient(c, scene);
  moonAndStars(c, scene);
  motifDressing(c, scene);
  glassArches(c, scene);
  stringLights(c, scene);
  midground(c, scene, t);
  vinesAndLeaves(c, scene);
  floorTiles(c, scene);
  planterRow(c, scene);
  fireflies(c, scene, t);
  // vignette
  const v = c.createRadialGradient(280, 250, 190, 280, 250, 430);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.34)');
  c.fillStyle = v; c.fillRect(0, 0, PANEL_W, PANEL_H);
}
