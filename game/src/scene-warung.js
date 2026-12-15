// Level 1 — Warung Kopi Malam. drawWarung(c, alt): alt=false is the original,
// alt=true applies the eight differences listed in content.js.
'use strict';
function drawWarung(c, alt) {
  // night sky + moon + rooftops
  grad(c, 0, 0, SW, SH, [[0, '#191233'], [0.55, '#2b1d4e'], [1, '#3d2450']]);
  stars(c, 7, 46, 110);
  circ(c, 512, 40, 17, '#ffeeb8'); circ(c, 504, 34, 15, '#241843');
  c.fillStyle = '#120c26';
  c.beginPath(); c.moveTo(0, 96);
  for (const [x, y] of [[60, 78], [110, 96], [180, 70], [250, 94], [330, 74], [410, 96], [480, 72], [560, 92]]) c.lineTo(x, y);
  c.lineTo(SW, 130); c.lineTo(0, 130); c.closePath(); c.fill();

  // warung wall + warm interior glow
  rect(c, 26, 104, 508, 238, '#6b4226');
  grad(c, 40, 118, 480, 214, [[0, '#ffd98a'], [0.6, '#f7b95c'], [1, '#e08a3c']]);
  rect(c, 26, 104, 508, 10, '#4c2c16');

  // hanging lamps (middle one is a difference)
  for (let i = 0; i < 3; i++) {
    const x = 140 + i * 140;
    line(c, x, 126, x, 148, '#33241a', 2.5);
    tri(c, x - 26, 170, x + 26, 170, x, 144, '#8a3324');
    const bulb = (i === 1 && alt) ? 'rgb(90,205,255)' : 'rgb(255,214,110)';
    circ(c, x, 178, 20, bulb.replace(')', ',.34)').replace('rgb', 'rgba'));
    circ(c, x, 176, 9, bulb);
  }

  // string lights across the top of the stall
  stringLights(c, 96, 16, 11, ['rgb(255,180,84)', 'rgb(255,120,110)', 'rgb(140,230,180)', 'rgb(130,190,255)'], -1);

  // awning
  awning(c, 18, 108, 524, 26, '#b23a2e', '#f3e3c2', 14);

  // poster menu (difference: KOPI vs TEH)
  rr(c, 44, 122, 60, 56, 4); c.fillStyle = '#fff3d6'; c.fill();
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 3; c.stroke();
  txt(c, alt ? 'TEH' : 'KOPI', 74, 140, 17, alt ? '#2e7d4f' : '#8a3324');
  txt(c, alt ? 'MANIS' : 'TUBRUK', 74, 158, 10, '#6b4a2a');
  circ(c, 74, 170, 5, alt ? '#7fc97f' : '#4a2c17');

  // clock (difference: hands)
  clockFace(c, 478, 66 + 84, 24, alt ? 8.6 : 7.55, alt ? 0.4 : 5.6);

  // shelf with jars (one lid is a difference)
  rect(c, 118, 196, 210, 8, '#7a4a21');
  jar(c, 140, 196, 26, 40, 'rgba(255,240,210,.85)', '#c0392b', '#e8b04b', 0.62);
  jar(c, 168, 196, 26, 46, 'rgba(255,240,210,.85)', alt ? '#2e7d9f' : '#e67e22', '#f5d78a', 0.8);
  jar(c, 196, 196, 26, 38, 'rgba(255,240,210,.85)', '#7d3c98', '#c97b4a', 0.5);
  jar(c, 224, 196, 26, 44, 'rgba(255,240,210,.85)', '#2e7d4f', '#a8d08a', 0.7);
  jar(c, 254, 196, 24, 36, 'rgba(255,240,210,.85)', '#b23a2e', '#f0a35e', 0.55);
  jar(c, 284, 196, 26, 42, 'rgba(255,240,210,.85)', '#d4a017', '#e8e0b0', 0.66);
  jar(c, 312, 196, 24, 34, 'rgba(255,240,210,.85)', '#4a6fa5', '#d98a68', 0.48);

  // gorengan display case
  rr(c, 352, 168, 150, 62, 6); c.fillStyle = 'rgba(255,248,225,.55)'; c.fill();
  c.strokeStyle = '#7a4a21'; c.lineWidth = 4; c.stroke();
  rect(c, 352, 224, 150, 8, '#7a4a21');
  const r1 = rng(31);
  for (let i = 0; i < 16; i++) {
    const x = 366 + r1() * 122, y = 196 + r1() * 24;
    ell(c, x, y, 10 + r1() * 5, 6 + r1() * 3, ['#e8a33d', '#d98a2b', '#f0bc5e', '#c9742a'][i % 4], r1());
  }
  txt(c, 'GORENGAN', 427, 180, 11, '#7a3a16');

  // thermos + kettle on the back counter
  rr(c, 122, 238, 26, 52, 7); c.fillStyle = '#c94f4f'; c.fill();
  rect(c, 122, 252, 26, 7, '#f3e3c2'); circ(c, 135, 234, 8, '#8a3324');
  ell(c, 492, 272, 24, 18, '#9aa5b1'); tri(c, 512, 266, 530, 254, 514, 278, '#9aa5b1');
  c.beginPath(); c.arc(492, 252, 15, Math.PI, 0); c.strokeStyle = '#6e7a86'; c.lineWidth = 4; c.stroke();

  // long counter / table
  rect(c, 40, 288, 480, 14, '#8a5a2b');
  rect(c, 40, 302, 480, 40, '#6b4226');
  for (let i = 0; i < 9; i++) rect(c, 58 + i * 54, 306, 5, 32, 'rgba(0,0,0,.22)');
  // cups on the counter (one disappears)
  cup(c, 170, 278, '#f3e3c2');
  if (!alt) cup(c, 214, 278, '#b23a2e');
  cup(c, 262, 278, '#2e7d9f');
  cup(c, 430, 278, '#f3e3c2');
  // plate of snacks + ashtray-ish bowl
  ell(c, 322, 284, 26, 7, '#e8e0cc');
  ell(c, 314, 279, 9, 6, '#e8a33d'); ell(c, 330, 279, 9, 6, '#d98a2b'); ell(c, 322, 274, 9, 6, '#f0bc5e');

  // ground
  grad(c, 0, 342, SW, 78, [[0, '#2e2145'], [1, '#1c1433']]);
  ell(c, 280, 392, 270, 20, 'rgba(255,190,90,.13)');

  // stools
  for (const x of [120, 210, 300, 390]) {
    rect(c, x - 24, 348, 48, 9, '#a9713a');
    rect(c, x - 19, 357, 7, 30, '#7a4a21'); rect(c, x + 12, 357, 7, 30, '#7a4a21');
  }

  // potted plant (extra flower in alt)
  tri(c, 338, 338, 374, 338, 366, 372, '#b25a35'); rect(c, 336, 330, 40, 10, '#96482a');
  const r2 = rng(9);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (r2() - 0.5) * 1.7, len = 26 + r2() * 22;
    ell(c, 356 + Math.cos(a) * len * 0.7, 330 + Math.sin(a) * len * 0.7, 11, 5, i % 2 ? '#3e8e4f' : '#57ab67', a);
  }
  circ(c, 340, 300, 6, '#ff7d9c'); circ(c, 340, 300, 2.4, '#ffe27a');
  circ(c, 372, 296, 6, '#ff7d9c'); circ(c, 372, 296, 2.4, '#ffe27a');
  if (alt) { circ(c, 356, 284, 7, '#ffb84d'); circ(c, 356, 284, 2.6, '#fff3d6'); }

  // motorbike, front-left (headlamp difference)
  circ(c, 62, 372, 21, '#221a33'); circ(c, 62, 372, 9, '#8b93a3');
  circ(c, 138, 372, 21, '#221a33'); circ(c, 138, 372, 9, '#8b93a3');
  c.beginPath(); c.moveTo(62, 372); c.lineTo(96, 336); c.lineTo(126, 340); c.lineTo(138, 372);
  c.strokeStyle = '#3a6ea5'; c.lineWidth = 9; c.lineJoin = 'round'; c.stroke();
  rr(c, 82, 326, 44, 13, 6); c.fillStyle = '#2c2c38'; c.fill();      // seat
  line(c, 130, 340, 142, 318, '#8b93a3', 5);                          // fork
  line(c, 142, 318, 128, 310, '#8b93a3', 5);                          // handlebar
  if (alt) { // headlamp beam
    tri(c, 88, 344, 6, 318, 10, 372, 'rgba(255,236,160,.35)');
    circ(c, 88, 344, 10, 'rgba(255,236,160,.5)');
  }
  circ(c, 88, 344, 7, alt ? '#fff2b0' : '#7d8794');
  c.strokeStyle = '#c9cfd8'; c.lineWidth = 2.5; c.beginPath(); c.arc(88, 344, 7, 0, Math.PI * 2); c.stroke();

  // sleeping cat, bottom-right (collar difference)
  ell(c, 452, 392, 52, 10, 'rgba(0,0,0,.30)');
  cat(c, 452, 378, '#e8933d', alt ? null : '#c0392b');
  // stripes
  for (const dx of [-8, 4, 16]) line(c, 452 + dx, 366, 452 + dx - 3, 376, 'rgba(140,70,20,.65)', 3.4);

  // sign board on the wall, right
  rr(c, 440, 196, 76, 34, 5); c.fillStyle = '#33241a'; c.fill();
  txt(c, 'BUKA', 478, 208, 14, '#ffd97a');
  txt(c, '24 JAM', 478, 222, 10, '#ffb84d');

  // fan on the wall
  circ(c, 396, 138, 17, 'rgba(240,240,245,.85)');
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + 0.5;
    ell(c, 396 + Math.cos(a) * 8, 138 + Math.sin(a) * 8, 8, 4.4, '#9aa5b1', a);
  }
  circ(c, 396, 138, 3.6, '#5a6470');
}
