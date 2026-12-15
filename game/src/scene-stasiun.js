// Level 3 — Stasiun Kecil (small station at night). alt=true applies diffs.
'use strict';
function drawStasiun(c, alt) {
  grad(c, 0, 0, SW, SH, [[0, '#101a33'], [0.6, '#1d2c4e'], [1, '#2c3a5e']]);
  stars(c, 43, 40, 100);
  circ(c, 66, 42, 15, '#ffeeb8'); circ(c, 58, 37, 13, '#16233f');

  // distant hills + water tower
  c.fillStyle = '#16233f';
  c.beginPath(); c.moveTo(0, 150);
  c.quadraticCurveTo(120, 96, 260, 138); c.quadraticCurveTo(420, 92, 560, 140);
  c.lineTo(SW, 180); c.lineTo(0, 180); c.closePath(); c.fill();
  rect(c, 36, 108, 8, 58, '#0f1830'); rect(c, 72, 108, 8, 58, '#0f1830');
  rr(c, 26, 76, 64, 36, 8); c.fillStyle = '#24365e'; c.fill();
  tri(c, 22, 78, 94, 78, 58, 58, '#16233f');

  // station building + roof
  rect(c, 150, 128, 300, 118, '#e8d9b8');
  rect(c, 150, 128, 300, 118, 'rgba(255,190,90,.14)');
  tri(c, 132, 132, 468, 132, 300, 84, '#8a3b2e');
  rect(c, 132, 128, 336, 9, '#6e2d22');
  for (let i = 0; i < 5; i++) rect(c, 168 + i * 60, 140, 34, 44, '#7a5a34'); // window frames
  for (let i = 0; i < 5; i++) {
    grad(c, 171 + i * 60, 143, 28, 38, [[0, '#ffd98a'], [1, '#e8a33d']]);
    line(c, 185 + i * 60, 143, 185 + i * 60, 181, '#7a5a34', 3);
  }
  rr(c, 272, 192, 56, 54, 4); c.fillStyle = '#5d4020'; c.fill();   // door
  circ(c, 318, 220, 3.4, '#ffd97a');
  txt(c, 'STASIUN', 300, 116, 17, '#fff3d6');

  // station clock (difference: one hour later)
  line(c, 280, 84, 280, 56, '#33241a', 4);
  clockFace(c, 280, 78, 23, alt ? 9.4 : 8.35, alt ? 0.2 : 0.2);

  // platform lamps (left one dark in alt)
  for (const [x, isLeft] of [[196, true], [404, false]]) {
    line(c, x, 246, x, 112, '#2c3444', 5);
    line(c, x, 112, x + (isLeft ? 18 : -18), 104, '#2c3444', 4);
    const lx = x + (isLeft ? 22 : -22);
    const on = !(isLeft && alt);
    if (on) circ(c, lx, 112, 24, 'rgba(255,220,140,.34)');
    tri(c, lx - 15, 108, lx + 15, 108, lx, 90, '#2c3444');
    circ(c, lx, 114, 8.4, on ? '#ffe6a3' : '#5a6470');
  }

  // destination board (difference: city name)
  rect(c, 392, 150, 6, 96, '#2c3444'); rect(c, 448, 150, 6, 96, '#2c3444');
  rr(c, 376, 100, 94, 42, 5); c.fillStyle = '#1d2c4e'; c.fill();
  c.strokeStyle = '#ffd97a'; c.lineWidth = 2.4; c.stroke();
  txt(c, alt ? 'BANDUNG' : 'JAKARTA', 423, 116, 15, '#ffd97a');
  txt(c, '23.45', 423, 132, 12, '#bfe3ff');

  // signal gantry, far right (red -> green)
  rect(c, 508, 128, 7, 150, '#2c3444');
  rr(c, 496, 118, 32, 64, 7); c.fillStyle = '#1c2230'; c.fill();
  circ(c, 512, 136, 10, alt ? '#4a2a2a' : '#ff4d4d');
  if (!alt) circ(c, 512, 136, 16, 'rgba(255,77,77,.28)');
  circ(c, 512, 164, 10, alt ? '#3ddc84' : '#24402e');
  if (alt) circ(c, 512, 164, 16, 'rgba(61,220,132,.28)');

  // platform
  grad(c, 0, 246, SW, 84, [[0, '#8b93a3'], [1, '#5f6878']]);
  rect(c, 0, 246, SW, 7, '#ffd97a');                       // safety line
  for (let i = 0; i < 12; i++) rect(c, 8 + i * 48, 262, 30, 4, 'rgba(0,0,0,.18)');

  // train on the near track, left + centre
  rr(c, 18, 158, 300, 84, 14); c.fillStyle = '#2e6f8e'; c.fill();
  rect(c, 18, 158, 300, 20, '#f3e3c2');
  rect(c, 18, 222, 300, 20, '#1d4a61');
  txt(c, 'KAI · ARGO MALAM', 110, 168, 13, '#2e6f8e');
  for (let i = 0; i < 5; i++) {
    const x = 38 + i * 56;
    rr(c, x, 186, 42, 30, 6); c.fillStyle = '#ffe6a3'; c.fill();
    c.strokeStyle = '#1d4a61'; c.lineWidth = 3; c.stroke();
    if (i === 2 && !alt) { // passenger silhouette (disappears in alt)
      circ(c, x + 21, 200, 8, '#5d4020');
      rr(c, x + 10, 207, 22, 10, 4); c.fillStyle = '#8a3324'; c.fill();
    }
    if (i === 4) { circ(c, x + 21, 200, 8, '#3a2c4e'); rr(c, x + 10, 207, 22, 10, 4); c.fillStyle = '#2e7d6f'; c.fill(); }
  }
  // locomotive nose, right of the carriages (number difference)
  rr(c, 404, 150, 96, 92, 16); c.fillStyle = '#c94f4f'; c.fill();
  rect(c, 404, 150, 96, 22, '#f3e3c2');
  rr(c, 424, 180, 56, 30, 6); c.fillStyle = '#bfe3ff'; c.fill();
  line(c, 452, 180, 452, 210, '#7a2d2d', 4);
  circ(c, 420, 228, 8, '#ffe6a3'); circ(c, 484, 228, 8, '#ffe6a3');
  txt(c, alt ? 'CC 206' : 'CC 201', 452, 161, 14, '#7a2d2d');
  // wheels + track
  for (const x of [60, 130, 210, 280, 432, 478]) { circ(c, x, 252, 15, '#1c2230'); circ(c, x, 252, 6, '#8b93a3'); }
  rect(c, 0, 266, SW, 6, '#3a4152');
  for (let i = 0; i < 14; i++) rect(c, 6 + i * 40, 272, 24, 7, '#4c3a26');
  rect(c, 0, 280, SW, 5, '#59637a');

  // bench + cat (cat changes side of the bench)
  rect(c, 52, 322, 110, 10, '#7a4a21');
  rect(c, 52, 300, 110, 8, '#8a5a2b'); rect(c, 52, 312, 110, 6, '#8a5a2b');
  rect(c, 60, 332, 8, 26, '#2c3444'); rect(c, 146, 332, 8, 26, '#2c3444');
  cat(c, alt ? 128 : 82, 310, '#8b93a3', '#2e7d9f');

  // suitcases on the platform (one changes colour)
  rr(c, 306, 306, 48, 40, 7); c.fillStyle = alt ? '#2e7d6f' : '#b25a35'; c.fill();
  rect(c, 306, 322, 48, 7, 'rgba(0,0,0,.25)');
  c.beginPath(); c.arc(330, 306, 13, Math.PI, 0); c.strokeStyle = '#5d4020'; c.lineWidth = 4.4; c.stroke();
  circ(c, 318, 318, 5, '#ffd97a'); circ(c, 342, 336, 5, '#7fd8c9');
  rr(c, 362, 318, 38, 30, 6); c.fillStyle = '#4a6fa5'; c.fill();
  rect(c, 362, 330, 38, 6, 'rgba(0,0,0,.25)');
  // waiting passenger with a bag
  circ(c, 248, 292, 11, '#c98a5e');
  tri(c, 234, 286, 262, 286, 248, 272, '#c94f4f');           // cap
  rr(c, 234, 303, 28, 42, 9); c.fillStyle = '#3e6b4f'; c.fill();
  rect(c, 238, 345, 9, 30, '#2c3444'); rect(c, 252, 345, 9, 30, '#2c3444');
  rr(c, 264, 322, 20, 26, 4); c.fillStyle = '#e8a33d'; c.fill();

  // foreground ground
  grad(c, 0, 358, SW, 62, [[0, '#232f4a'], [1, '#141d33']]);
  ell(c, 280, 398, 270, 16, 'rgba(160,200,255,.10)');
  // potted shrubs along the platform edge
  for (const x of [188, 470]) {
    tri(c, x - 16, 366, x + 16, 366, x + 10, 392, '#96482a');
    circ(c, x, 352, 17, '#2e6b45'); circ(c, x - 14, 360, 12, '#3e8e5a'); circ(c, x + 14, 360, 12, '#357a4e');
    circ(c, x - 6, 346, 3.4, '#ff7d9c'); circ(c, x + 8, 354, 3.4, '#ffd97a');
  }
}
