// Hand-drawn brass-and-botany props. Every object a difference can touch is
// one of these painters, drawn at (x, y) with scale s and a main colour, so a
// change (recolour, hide, grow, flip, swap) reads clearly in both pictures.
const TAU = Math.PI * 2;
export function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill();
}
export function ring(c, x, y, r, stroke, w = 3) {
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = stroke; c.lineWidth = w; c.stroke();
}
function ellipse(c, x, y, rx, ry, rot, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fillStyle = fill; c.fill();
}
function petalFlower(c, x, y, s, col, petals, centre) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    ellipse(c, x + Math.cos(a) * 11 * s, y + Math.sin(a) * 11 * s, 10 * s, 6 * s, a, col);
  }
  circle(c, x, y, 6.5 * s, centre);
  circle(c, x - 2 * s, y - 2 * s, 2 * s, 'rgba(255,255,255,.55)');
}
function stem(c, x, y, s, bend = 0) {
  c.strokeStyle = '#2e7d4f'; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y + 34 * s);
  c.quadraticCurveTo(x + bend * s, y + 16 * s, x, y + 4 * s); c.stroke();
  ellipse(c, x - 9 * s, y + 24 * s, 9 * s, 4 * s, -0.6, '#3f9e63');
  ellipse(c, x + 9 * s, y + 18 * s, 9 * s, 4 * s, 0.6, '#358a55');
}
export function drawGear(c, x, y, s, col, teeth = 8, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col;
  for (let i = 0; i < teeth; i++) {
    c.save(); c.rotate((i / teeth) * TAU);
    c.fillRect(-3.4 * s, -19 * s, 6.8 * s, 8 * s); c.restore();
  }
  circle(c, 0, 0, 14 * s, col);
  circle(c, 0, 0, 6 * s, '#14231a');
  ring(c, 0, 0, 10 * s, 'rgba(0,0,0,.28)', 2 * s);
  c.restore();
}
export function drawLantern(c, x, y, s, col, lit = true) {
  c.strokeStyle = '#5a4322'; c.lineWidth = 2.4 * s;
  c.beginPath(); c.moveTo(x, y - 30 * s); c.lineTo(x, y - 16 * s); c.stroke();
  if (lit) {
    const g = c.createRadialGradient(x, y, 2, x, y, 34 * s);
    g.addColorStop(0, 'rgba(255,205,110,.5)'); g.addColorStop(1, 'rgba(255,205,110,0)');
    circle(c, x, y, 34 * s, g);
  }
  c.fillStyle = '#7a5a28';
  c.beginPath(); c.moveTo(x - 13 * s, y - 14 * s); c.lineTo(x + 13 * s, y - 14 * s);
  c.lineTo(x + 9 * s, y - 20 * s); c.lineTo(x - 9 * s, y - 20 * s); c.closePath(); c.fill();
  c.fillStyle = lit ? col : '#4a4238';
  c.beginPath(); c.roundRect(x - 11 * s, y - 14 * s, 22 * s, 28 * s, 6 * s); c.fill();
  c.strokeStyle = '#5a4322'; c.lineWidth = 2 * s;
  c.beginPath(); c.roundRect(x - 11 * s, y - 14 * s, 22 * s, 28 * s, 6 * s); c.stroke();
  c.beginPath(); c.moveTo(x, y - 14 * s); c.lineTo(x, y + 14 * s); c.stroke();
  if (lit) ellipse(c, x, y + 2 * s, 4 * s, 7 * s, 0, '#fff3cf');
  c.fillStyle = '#7a5a28'; c.fillRect(x - 8 * s, y + 14 * s, 16 * s, 4 * s);
}
export function drawPaw(c, x, y, s, col, rot = -0.5) {
  // Pip's brass pawprint tell: a pad and four toes, stamped beside a change.
  c.save(); c.translate(x, y); c.rotate(rot);
  ellipse(c, 0, 3 * s, 7.5 * s, 6 * s, 0, col);
  for (const [dx, dy, r] of [[-9, -4, 3.2], [-3.2, -7.5, 3.6], [3.2, -7.5, 3.6], [9, -4, 3.2]])
    circle(c, dx * s, dy * s, r * s, col);
  c.restore();
}
export function drawBrassCat(c, x, y, s, col, mood = 'smug') {
  // Pip, the brass cat automaton who rewinds the garden and lies about it.
  ellipse(c, x, y + 16 * s, 20 * s, 13 * s, 0, col);               // body
  circle(c, x - 16 * s, y - 2 * s, 13 * s, col);                    // head
  for (const dx of [-25, -8]) {                                     // ears
    c.beginPath(); c.moveTo(x + dx * s, y - 10 * s);
    c.lineTo(x + (dx + 4) * s, y - 24 * s); c.lineTo(x + (dx + 9) * s, y - 9 * s);
    c.closePath(); c.fillStyle = col; c.fill();
  }
  c.strokeStyle = col; c.lineWidth = 6 * s; c.lineCap = 'round';    // tail
  c.beginPath(); c.moveTo(x + 18 * s, y + 14 * s);
  c.quadraticCurveTo(x + 34 * s, y + 8 * s, x + 30 * s, y - 12 * s); c.stroke();
  circle(c, x + 30 * s, y - 13 * s, 4.5 * s, '#e8b84b');
  drawGear(c, x + 6 * s, y + 14 * s, 0.62 * s, '#8a6428', 8, 0.4); // flank gear
  const eyeY = y - 4 * s;
  if (mood === 'caught') { circle(c, x - 20 * s, eyeY, 3.4 * s, '#1c1408'); circle(c, x - 11 * s, eyeY, 3.4 * s, '#1c1408'); }
  else { // smug / nervous half-lidded slits
    c.strokeStyle = '#1c1408'; c.lineWidth = 2.4 * s;
    for (const dx of [-21, -12]) {
      c.beginPath(); c.moveTo(x + (dx - 3) * s, eyeY);
      c.lineTo(x + (dx + 3) * s, eyeY + (mood === 'nervous' ? -2.4 : 1.6) * s); c.stroke();
    }
  }
  circle(c, x - 16 * s, y + 2 * s, 2.2 * s, '#a03d2d');             // nose
  c.strokeStyle = 'rgba(28,20,8,.6)'; c.lineWidth = 1.4 * s;        // whiskers
  for (const dy of [-1, 3]) for (const dir of [-1, 1]) {
    c.beginPath(); c.moveTo(x - 16 * s, y + dy * s);
    c.lineTo(x + (-16 + dir * 15) * s, y + (dy - 1) * s); c.stroke();
  }
  for (const dx of [-12, 12]) ellipse(c, x + dx * s, y + 28 * s, 7 * s, 4 * s, 0, '#8a6428');
}
const PAINTERS = {
  orchid(c, x, y, s, col) { stem(c, x, y, s, 6); petalFlower(c, x, y, s, col, 5, '#ffe9a8'); petalFlower(c, x + 14 * s, y + 12 * s, 0.62 * s, col, 5, '#ffe9a8'); },
  rose(c, x, y, s, col) {
    stem(c, x, y, s, -5);
    for (let r = 13; r > 3; r -= 3.4) circle(c, x + (13 - r) * 0.24 * s, y, r * s, r % 7 < 3.5 ? col : shade(col));
    circle(c, x + 2 * s, y - 1 * s, 3 * s, '#fff0f3');
  },
  tulip(c, x, y, s, col) {
    stem(c, x, y, s, 3); c.fillStyle = col;
    c.beginPath(); c.moveTo(x - 11 * s, y - 14 * s);
    c.quadraticCurveTo(x - 12 * s, y + 8 * s, x, y + 10 * s);
    c.quadraticCurveTo(x + 12 * s, y + 8 * s, x + 11 * s, y - 14 * s);
    c.lineTo(x + 5 * s, y - 7 * s); c.lineTo(x, y - 15 * s); c.lineTo(x - 5 * s, y - 7 * s);
    c.closePath(); c.fill();
  },
  sunflower(c, x, y, s, col) { stem(c, x, y, s, -4); petalFlower(c, x, y, 1.25 * s, col, 12, '#6b4423'); },
  fern(c, x, y, s, col) {
    c.strokeStyle = col; c.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x, y + 26 * s);
      c.quadraticCurveTo(x + i * 7 * s, y, x + i * 13 * s, y - (26 - Math.abs(i) * 5) * s); c.stroke();
      c.lineWidth = 1.6 * s;
      for (let j = 1; j <= 4; j++) {
        const t = j / 5, px = x + i * 11 * s * t, py = y + 26 * s - t * 48 * s;
        c.beginPath(); c.moveTo(px, py); c.lineTo(px - 7 * s, py - 4 * s);
        c.moveTo(px, py); c.lineTo(px + 7 * s, py - 4 * s); c.stroke();
      }
    }
  },
  cactus(c, x, y, s, col) {
    c.fillStyle = col;
    c.beginPath(); c.roundRect(x - 10 * s, y - 30 * s, 20 * s, 56 * s, 10 * s); c.fill();
    c.beginPath(); c.roundRect(x - 24 * s, y - 16 * s, 11 * s, 24 * s, 6 * s); c.fill();
    c.beginPath(); c.roundRect(x + 14 * s, y - 24 * s, 11 * s, 30 * s, 6 * s); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.6 * s;
    for (const dx of [-5, 0, 5]) { c.beginPath(); c.moveTo(x + dx * s, y - 26 * s); c.lineTo(x + dx * s, y + 22 * s); c.stroke(); }
    petalFlower(c, x, y - 34 * s, 0.55 * s, '#ff8fab', 6, '#ffe9a8');
    c.fillStyle = '#a85f38'; c.beginPath();
    c.moveTo(x - 16 * s, y + 26 * s); c.lineTo(x + 16 * s, y + 26 * s);
    c.lineTo(x + 12 * s, y + 42 * s); c.lineTo(x - 12 * s, y + 42 * s); c.closePath(); c.fill();
  },
  lily(c, x, y, s, col) {
    ellipse(c, x, y + 12 * s, 30 * s, 9 * s, 0, '#2e7d4f');
    c.fillStyle = '#0e2018'; c.beginPath();
    c.moveTo(x, y + 12 * s); c.lineTo(x + 30 * s, y + 6 * s); c.lineTo(x + 28 * s, y + 16 * s); c.closePath(); c.fill();
    petalFlower(c, x - 4 * s, y, 0.95 * s, col, 6, '#ffd166');
  },
  mushroom(c, x, y, s, col) {
    c.fillStyle = '#f2e4c8'; c.beginPath(); c.roundRect(x - 7 * s, y, 14 * s, 24 * s, 5 * s); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x, y + 2 * s, 24 * s, Math.PI, 0); c.closePath(); c.fill();
    for (const [dx, dy, r] of [[-12, -10, 4], [2, -17, 5], [13, -8, 3.4], [-3, -6, 3]])
      circle(c, x + dx * s, y + dy * s, r * s, 'rgba(255,246,224,.9)');
  },
  bird(c, x, y, s, col) {
    ellipse(c, x, y, 17 * s, 12 * s, -0.25, col);
    circle(c, x + 14 * s, y - 10 * s, 9 * s, col);
    c.fillStyle = '#f4a259'; c.beginPath();
    c.moveTo(x + 21 * s, y - 11 * s); c.lineTo(x + 31 * s, y - 8 * s); c.lineTo(x + 21 * s, y - 5 * s); c.closePath(); c.fill();
    ellipse(c, x - 2 * s, y - 1 * s, 11 * s, 6.5 * s, -0.5, shade(col));
    c.fillStyle = shade(col); c.beginPath();
    c.moveTo(x - 15 * s, y + 2 * s); c.lineTo(x - 30 * s, y + 10 * s); c.lineTo(x - 14 * s, y + 10 * s); c.closePath(); c.fill();
    circle(c, x + 16 * s, y - 12 * s, 2.2 * s, '#10160f');
    c.strokeStyle = '#5a4322'; c.lineWidth = 2 * s;
    c.beginPath(); c.moveTo(x, y + 11 * s); c.lineTo(x, y + 19 * s); c.moveTo(x + 7 * s, y + 10 * s); c.lineTo(x + 7 * s, y + 19 * s); c.stroke();
  },
  butterfly(c, x, y, s, col) {
    for (const dir of [-1, 1]) {
      ellipse(c, x + dir * 12 * s, y - 7 * s, 12 * s, 8 * s, dir * -0.6, col);
      ellipse(c, x + dir * 10 * s, y + 8 * s, 9 * s, 6.5 * s, dir * 0.6, shade(col));
      circle(c, x + dir * 13 * s, y - 8 * s, 3 * s, 'rgba(255,255,255,.75)');
    }
    ellipse(c, x, y, 3.4 * s, 13 * s, 0, '#2b2118');
    c.strokeStyle = '#2b2118'; c.lineWidth = 1.8 * s;
    for (const dir of [-1, 1]) { c.beginPath(); c.moveTo(x, y - 11 * s); c.quadraticCurveTo(x + dir * 8 * s, y - 20 * s, x + dir * 13 * s, y - 19 * s); c.stroke(); }
  },
  bee(c, x, y, s, col) {
    ellipse(c, x - 4 * s, y - 13 * s, 11 * s, 6 * s, -0.5, 'rgba(220,240,255,.75)');
    ellipse(c, x + 7 * s, y - 13 * s, 10 * s, 5.5 * s, 0.5, 'rgba(220,240,255,.6)');
    ellipse(c, x, y, 16 * s, 12 * s, 0, col);
    c.fillStyle = '#2b2118';
    for (const dx of [-7, 1, 9]) c.fillRect(x + dx * s, y - 11 * s, 4.6 * s, 22 * s);
    circle(c, x + 13 * s, y - 3 * s, 2.4 * s, '#10160f');
  },
  frog(c, x, y, s, col) {
    ellipse(c, x, y + 8 * s, 19 * s, 13 * s, 0, col);
    ellipse(c, x, y + 13 * s, 12 * s, 8 * s, 0, '#eaf6d8');
    for (const dir of [-1, 1]) {
      circle(c, x + dir * 10 * s, y - 6 * s, 6.5 * s, col);
      circle(c, x + dir * 10 * s, y - 7 * s, 3 * s, '#fff');
      circle(c, x + dir * 10 * s, y - 7 * s, 1.8 * s, '#10160f');
      ellipse(c, x + dir * 19 * s, y + 18 * s, 8 * s, 4.5 * s, dir * 0.4, shade(col));
    }
    c.strokeStyle = '#1e4d2e'; c.lineWidth = 2 * s;
    c.beginPath(); c.arc(x, y + 4 * s, 9 * s, 0.25, Math.PI - 0.25); c.stroke();
  },
  snail(c, x, y, s, col) {
    ellipse(c, x + 4 * s, y + 14 * s, 24 * s, 8 * s, 0, '#c9a86a');
    circle(c, x - 8 * s, y, 17 * s, col);
    ring(c, x - 8 * s, y, 11 * s, shade(col), 3 * s);
    ring(c, x - 8 * s, y, 5.5 * s, shade(col), 2.6 * s);
    c.strokeStyle = '#c9a86a'; c.lineWidth = 3 * s; c.lineCap = 'round';
    for (const dx of [20, 27]) { c.beginPath(); c.moveTo(x + dx * s, y + 10 * s); c.lineTo(x + (dx + 3) * s, y - 8 * s); c.stroke(); circle(c, x + (dx + 3) * s, y - 10 * s, 3.4 * s, '#8a6428'); }
  },
  clock(c, x, y, s, col) {
    circle(c, x, y, 26 * s, '#f6ecd4'); ring(c, x, y, 26 * s, col, 6 * s);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU, r1 = i % 3 ? 20 : 17;
      c.strokeStyle = '#4a3820'; c.lineWidth = (i % 3 ? 1.6 : 3) * s;
      c.beginPath(); c.moveTo(x + Math.cos(a) * r1 * s, y + Math.sin(a) * r1 * s);
      c.lineTo(x + Math.cos(a) * 23 * s, y + Math.sin(a) * 23 * s); c.stroke();
    }
    c.strokeStyle = '#2b2118'; c.lineCap = 'round';
    c.lineWidth = 4.4 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 9 * s, y - 11 * s); c.stroke();
    c.lineWidth = 3.2 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4 * s, y - 18 * s); c.stroke();
    circle(c, x, y, 3.6 * s, col);
  },
  teapot(c, x, y, s, col) {
    ellipse(c, x, y + 8 * s, 24 * s, 17 * s, 0, col);
    c.fillStyle = shade(col); c.beginPath();
    c.moveTo(x - 20 * s, y + 2 * s); c.quadraticCurveTo(x - 38 * s, y - 8 * s, x - 34 * s, y - 16 * s);
    c.quadraticCurveTo(x - 24 * s, y - 10 * s, x - 16 * s, y - 4 * s); c.closePath(); c.fill();
    c.strokeStyle = shade(col); c.lineWidth = 5.5 * s;
    c.beginPath(); c.arc(x + 26 * s, y + 4 * s, 11 * s, -1.2, 1.2); c.stroke();
    ellipse(c, x, y - 9 * s, 12 * s, 5 * s, 0, shade(col));
    circle(c, x, y - 15 * s, 4.4 * s, '#e8b84b');
    petalFlower(c, x, y + 9 * s, 0.55 * s, 'rgba(255,255,255,.85)', 5, '#ffd166');
  },
  cup(c, x, y, s, col) {
    ellipse(c, x, y + 17 * s, 19 * s, 5 * s, 0, 'rgba(246,236,212,.9)');
    c.fillStyle = col; c.beginPath();
    c.moveTo(x - 15 * s, y - 8 * s); c.lineTo(x + 15 * s, y - 8 * s);
    c.quadraticCurveTo(x + 13 * s, y + 13 * s, x, y + 14 * s);
    c.quadraticCurveTo(x - 13 * s, y + 13 * s, x - 15 * s, y - 8 * s); c.closePath(); c.fill();
    ellipse(c, x, y - 8 * s, 15 * s, 4.4 * s, 0, '#6b4423');
    c.strokeStyle = col; c.lineWidth = 4.4 * s;
    c.beginPath(); c.arc(x + 18 * s, y + 2 * s, 8 * s, -1.2, 1.2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2.2 * s; c.lineCap = 'round';
    for (const dx of [-6, 4]) { c.beginPath(); c.moveTo(x + dx * s, y - 16 * s); c.quadraticCurveTo(x + (dx - 4) * s, y - 24 * s, x + dx * s, y - 31 * s); c.stroke(); }
  },
  book(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 15 * s, y - 22 * s, 30 * s, 44 * s, 3 * s); c.fill();
    c.fillStyle = '#f6ecd4'; c.fillRect(x + 9 * s, y - 19 * s, 5 * s, 38 * s);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x - 15 * s, y - 22 * s, 6 * s, 44 * s);
    ring(c, x - 1 * s, y - 6 * s, 8 * s, '#e8b84b', 2.4 * s);
    c.fillStyle = '#e8b84b'; c.fillRect(x - 8 * s, y + 8 * s, 14 * s, 3 * s); c.fillRect(x - 8 * s, y + 14 * s, 10 * s, 3 * s);
  },
  jar(c, x, y, s, col) {
    const g = c.createRadialGradient(x, y, 2, x, y, 30 * s);
    g.addColorStop(0, 'rgba(190,255,150,.45)'); g.addColorStop(1, 'rgba(190,255,150,0)');
    circle(c, x, y, 30 * s, g);
    c.fillStyle = 'rgba(200,235,220,.28)'; c.beginPath();
    c.roundRect(x - 15 * s, y - 20 * s, 30 * s, 42 * s, 7 * s); c.fill();
    c.strokeStyle = 'rgba(230,250,240,.8)'; c.lineWidth = 2.2 * s; c.stroke();
    c.fillStyle = '#7a5a28'; c.fillRect(x - 11 * s, y - 27 * s, 22 * s, 8 * s);
    for (const [dx, dy] of [[-7, -8], [6, -2], [-2, 9], [8, 13], [-9, 15]])
      circle(c, x + dx * s, y + dy * s, 3.2 * s, col);
  },
  key(c, x, y, s, col) {
    ring(c, x - 14 * s, y, 10 * s, col, 5 * s);
    c.strokeStyle = col; c.lineWidth = 5.5 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 5 * s, y); c.lineTo(x + 26 * s, y); c.stroke();
    c.beginPath(); c.moveTo(x + 17 * s, y); c.lineTo(x + 17 * s, y + 11 * s);
    c.moveTo(x + 26 * s, y); c.lineTo(x + 26 * s, y + 14 * s); c.stroke();
  },
  can(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 16 * s, y - 12 * s, 32 * s, 34 * s, 5 * s); c.fill();
    c.strokeStyle = shade(col); c.lineWidth = 5 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 14 * s, y + 8 * s); c.lineTo(x - 34 * s, y - 10 * s); c.stroke();
    ellipse(c, x - 36 * s, y - 12 * s, 7 * s, 4.6 * s, -0.7, shade(col));
    c.beginPath(); c.arc(x + 20 * s, y + 2 * s, 11 * s, -1.3, 1.3); c.stroke();
    ellipse(c, x, y - 12 * s, 13 * s, 4.6 * s, 0, shade(col));
    petalFlower(c, x, y + 6 * s, 0.6 * s, 'rgba(255,255,255,.85)', 5, '#ffd166');
  },
  gear(c, x, y, s, col) { drawGear(c, x, y, 1.25 * s, col, 9, 0.3); },
  lantern(c, x, y, s, col) { drawLantern(c, x, y, s, col, true); },
  cat(c, x, y, s, col) { drawBrassCat(c, x, y, s, col, 'smug'); },
  star(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * TAU, r = (i % 2 ? 8 : 19) * s;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
    circle(c, x, y, 3.4 * s, 'rgba(255,255,255,.7)');
  },
  moon(c, x, y, s, col) {
    circle(c, x, y, 19 * s, col);
    circle(c, x + 9 * s, y - 6 * s, 16 * s, 'rgba(14,32,24,.92)');
    circle(c, x - 8 * s, y + 7 * s, 3 * s, 'rgba(0,0,0,.16)');
  },
  ribbon(c, x, y, s, col) {
    for (const dir of [-1, 1]) {
      c.fillStyle = col; c.beginPath();
      c.moveTo(x, y); c.quadraticCurveTo(x + dir * 24 * s, y - 16 * s, x + dir * 26 * s, y);
      c.quadraticCurveTo(x + dir * 24 * s, y + 14 * s, x, y); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(x, y + 4 * s); c.lineTo(x + dir * 12 * s, y + 26 * s);
      c.lineTo(x + dir * 4 * s, y + 27 * s); c.lineTo(x, y + 14 * s); c.closePath(); c.fillStyle = shade(col); c.fill();
    }
    circle(c, x, y, 6 * s, shade(col));
  },
  packet(c, x, y, s, col) {
    c.fillStyle = '#f2e4c8'; c.beginPath(); c.roundRect(x - 16 * s, y - 23 * s, 32 * s, 46 * s, 3 * s); c.fill();
    c.strokeStyle = '#b09a6a'; c.lineWidth = 2 * s; c.stroke();
    c.fillStyle = col; c.fillRect(x - 16 * s, y - 23 * s, 32 * s, 11 * s);
    petalFlower(c, x, y + 4 * s, 0.8 * s, col, 6, '#ffd166');
    c.fillStyle = '#7a6a4a'; c.fillRect(x - 10 * s, y + 16 * s, 20 * s, 3 * s);
  },
  pot(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(x - 20 * s, y - 8 * s); c.lineTo(x + 20 * s, y - 8 * s);
    c.lineTo(x + 14 * s, y + 24 * s); c.lineTo(x - 14 * s, y + 24 * s); c.closePath(); c.fill();
    c.fillStyle = shade(col); c.fillRect(x - 23 * s, y - 16 * s, 46 * s, 10 * s);
    petalFlower(c, x, y + 8 * s, 0.6 * s, 'rgba(255,240,210,.9)', 5, '#ffd166');
  },
  sign(c, x, y, s, col) {
    c.fillStyle = '#6b4a2a'; c.fillRect(x - 3 * s, y, 6 * s, 34 * s);
    c.fillStyle = col; c.beginPath(); c.roundRect(x - 27 * s, y - 24 * s, 54 * s, 30 * s, 5 * s); c.fill();
    c.strokeStyle = '#4a3319'; c.lineWidth = 2.4 * s; c.stroke();
    c.fillStyle = '#f6ecd4';
    c.fillRect(x - 19 * s, y - 16 * s, 38 * s, 4.4 * s);
    c.fillRect(x - 14 * s, y - 7 * s, 28 * s, 4.4 * s);
  },
  egg(c, x, y, s, col) {
    ellipse(c, x, y, 15 * s, 20 * s, 0, col);
    for (const [dx, dy, r] of [[-6, -8, 3], [5, -2, 2.4], [-3, 7, 2.8], [7, 11, 2]])
      circle(c, x + dx * s, y + dy * s, r * s, 'rgba(90,60,30,.35)');
    ellipse(c, x - 5 * s, y - 10 * s, 4 * s, 7 * s, -0.4, 'rgba(255,255,255,.5)');
  },
  hat(c, x, y, s, col) {
    ellipse(c, x, y + 10 * s, 30 * s, 8 * s, 0, col);
    c.fillStyle = shade(col); c.beginPath();
    c.moveTo(x - 17 * s, y + 10 * s); c.quadraticCurveTo(x - 15 * s, y - 18 * s, x, y - 19 * s);
    c.quadraticCurveTo(x + 15 * s, y - 18 * s, x + 17 * s, y + 10 * s); c.closePath(); c.fill();
    petalFlower(c, x + 13 * s, y + 2 * s, 0.55 * s, '#ff8fab', 5, '#ffe9a8');
  },
};
export function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - 46), g = Math.max(0, ((n >> 8) & 255) - 46), b = Math.max(0, (n & 255) - 46);
  return `rgb(${r},${g},${b})`;
}
export const PROP_KINDS = Object.keys(PAINTERS);
export function drawProp(c, kind, x, y, s, col, flip = false) {
  const fn = PAINTERS[kind]; if (!fn) return;
  c.save();
  if (flip) { c.translate(x, y); c.scale(-1, 1); c.translate(-x, -y); }
  // soft contact shadow grounds every prop in the scene
  ellipse(c, x, y + 30 * s, 22 * s, 5.5 * s, 0, 'rgba(0,0,0,.22)');
  fn(c, x, y, s, col);
  c.restore();
}
