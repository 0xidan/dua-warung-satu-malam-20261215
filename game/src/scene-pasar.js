// Level 2 — Pasar Malam (night market). alt=true applies the differences.
'use strict';
function lantern(c, x, y, col) {
  line(c, x, y - 34, x, y - 18, 'rgba(20,14,30,.8)', 2);
  ell(c, x, y, 20, 24, col);
  c.strokeStyle = 'rgba(90,30,20,.45)'; c.lineWidth = 1.6;
  for (const dx of [-12, -6, 0, 6, 12]) { c.beginPath(); c.ellipse(x, y, Math.abs(dx) + 3, 24, 0, 0, Math.PI * 2); c.stroke(); }
  rect(c, x - 8, y - 27, 16, 6, '#d4a017'); rect(c, x - 8, y + 21, 16, 6, '#d4a017');
  line(c, x, y + 27, x, y + 40, '#d4a017', 3);
  circ(c, x, y, 26, col.replace(')', ',.16)').replace('rgb', 'rgba'));
}
function drawPasar(c, alt) {
  grad(c, 0, 0, SW, SH, [[0, '#160f30'], [0.6, '#33204f'], [1, '#4a2a52']]);
  stars(c, 21, 52, 130);
  circ(c, 40, 36, 14, '#ffeeb8'); circ(c, 33, 31, 12, '#1d1440');

  // ferris wheel, back right (one cabin changes colour)
  const wx = 466, wy = 104, wr = 66;
  c.beginPath(); c.arc(wx, wy, wr, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,205,230,.75)'; c.lineWidth = 3.4; c.stroke();
  c.beginPath(); c.arc(wx, wy, wr - 16, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(160,200,255,.5)'; c.lineWidth = 2; c.stroke();
  const cabinCols = ['#ff7d9c', '#ffd97a', '#7fd8c9', '#a58bff', '#ffb84d', '#8ec9ff', '#ff9d7a', '#b8e986'];
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.4;
    const x = wx + Math.cos(a) * wr, y = wy + Math.sin(a) * wr;
    line(c, wx, wy, x, y, 'rgba(255,220,240,.45)', 2);
    const col = (alt && i === 5) ? '#3ddc84' : cabinCols[i];
    rr(c, x - 11, y - 2, 22, 17, 5); c.fillStyle = col; c.fill();
    rect(c, x - 7, y + 2, 14, 7, 'rgba(30,20,50,.55)');
  }
  line(c, wx, wy, wx - 34, 196, '#5a4a7a', 6); line(c, wx, wy, wx + 34, 196, '#5a4a7a', 6);
  circ(c, wx, wy, 7, '#ffd97a');

  // distant tents silhouette
  c.fillStyle = '#20163c';
  for (const [x, w, h] of [[0, 150, 60], [150, 130, 46], [300, 140, 56]]) {
    tri(c, x, 196, x + w / 2, 196 - h, x + w, 196, '#20163c');
  }

  // bunting flags across the top (middle flag disappears)
  c.beginPath();
  for (let x = 0; x <= SW; x += 10) { const y = 30 + Math.sin(x / SW * Math.PI) * 26; x === 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
  c.strokeStyle = 'rgba(255,240,210,.6)'; c.lineWidth = 2; c.stroke();
  const flagCols = ['#ff7d9c', '#ffd97a', '#7fd8c9', '#a58bff', '#ffb84d'];
  for (let i = 0; i < 13; i++) {
    if (alt && i === 6) continue; // the missing middle flag at ~(280,58)
    const x = 22 + i * 43, y = 30 + Math.sin(x / SW * Math.PI) * 26;
    tri(c, x - 13, y, x + 13, y, x, y + 24, flagCols[i % 5]);
  }
  // string bulbs, one goes dark in alt (near x=392)
  stringLights(c, 78, 14, 11, ['rgb(255,200,110)', 'rgb(255,150,180)', 'rgb(150,230,255)'], alt ? 7 : -1);

  // big lanterns (left one changes colour)
  lantern(c, 96, 92, alt ? 'rgb(90,200,255)' : 'rgb(255,110,90)');
  lantern(c, 196, 82, 'rgb(255,190,80)');

  // left stall with umbrella (stripes vanish in alt)
  rect(c, 62, 252, 176, 92, '#5d3a63');
  rect(c, 62, 252, 176, 12, '#7a4a7f');
  for (let i = 0; i < 6; i++) {
    const x = 58 + i * 32;
    tri(c, x, 216, x + 32, 216, 150, 158, alt ? '#c94f7c' : (i % 2 ? '#f3e3c2' : '#c94f7c'));
  }
  line(c, 150, 158, 150, 252, '#4c2c16', 5);
  circ(c, 150, 152, 6, '#ffd97a');
  // toys / plush row on the counter
  const toyCols = ['#ff9db0', '#9fd8ff', '#ffe28a', '#b8e986', '#d3a6ff'];
  for (let i = 0; i < 5; i++) {
    const x = 86 + i * 34;
    circ(c, x, 236, 12, toyCols[i]);
    circ(c, x - 9, 226, 5, toyCols[i]); circ(c, x + 9, 226, 5, toyCols[i]);
    circ(c, x - 4, 234, 1.8, '#33241a'); circ(c, x + 4, 234, 1.8, '#33241a');
    ell(c, x, 242, 4, 3, 'rgba(255,255,255,.7)');
  }
  txt(c, 'BONEKA', 150, 282, 15, '#ffd97a');
  txt(c, '3x COBA 10RB', 150, 304, 11, '#f3d9ff');
  for (let i = 0; i < 4; i++) circ(c, 92 + i * 38, 328, 9, toyCols[(i + 2) % 5]);

  // centre food stall + sign (SATE -> SOTO)
  rect(c, 256, 238, 150, 106, '#6b4226');
  awning(c, 248, 196, 166, 22, '#2e7d6f', '#f3e3c2', 8);
  rr(c, 282, 158, 96, 36, 6); c.fillStyle = '#33241a'; c.fill();
  c.strokeStyle = '#ffd97a'; c.lineWidth = 2.4; c.stroke();
  txt(c, alt ? 'SOTO' : 'SATE', 330, 177, 24, '#ffd97a');
  // grill with skewers + smoke
  rect(c, 272, 286, 118, 26, '#3a3a44');
  for (let i = 0; i < 7; i++) {
    const x = 284 + i * 16;
    line(c, x, 306, x + 8, 272, '#c9a86a', 2.4);
    for (let j = 0; j < 3; j++) ell(c, x + 3 + j * 2.4, 282 - j * 5, 5.4, 4, j % 2 ? '#a85a2a' : '#c9742a', 0.6);
  }
  const r = rng(4);
  for (let i = 0; i < 7; i++) {
    const x = 288 + r() * 90, y = 258 - r() * 26;
    circ(c, x, y, 5 + r() * 6, 'rgba(235,230,245,.20)');
  }
  cup(c, 292, 268, '#f3e3c2'); cup(c, 372, 268, '#b23a2e');
  txt(c, 'MADURA', 331, 330, 12, '#ffcf9e');

  // right fruit stall (oranges -> green apples)
  rect(c, 416, 300, 128, 48, '#7a4a21');
  for (let i = 0; i < 4; i++) rect(c, 424 + i * 32, 306, 5, 38, 'rgba(0,0,0,.25)');
  const fruitCol = alt ? '#7fc94f' : '#f59a23';
  const fruitHi = alt ? '#a8e07a' : '#ffb84d';
  for (let row = 0; row < 3; row++) {
    const n = 5 - row;
    for (let i = 0; i < n; i++) {
      const x = 452 + (i - (n - 1) / 2) * 24, y = 292 - row * 19;
      circ(c, x, y, 12, fruitCol); circ(c, x - 4, y - 4, 4, fruitHi);
      if (alt) ell(c, x + 4, y - 12, 5, 2.6, '#3e8e4f', -0.5);
    }
  }
  // neighbouring crate of mangoes (unchanged)
  for (let i = 0; i < 4; i++) ell(c, 428 + i * 17, 344, 9, 7, '#e8c84b', 0.4);
  txt(c, 'BUAH', 480, 366, 12, '#ffe28a');

  // balloon seller's bunch, far left (purple balloon disappears)
  const balloons = [
    [46, 238, '#ff7d9c'], [82, 230, '#7fd8c9'], [64, 206, '#ffd97a'],
    [40, 272, '#8ec9ff'], [88, 268, '#ffb84d'],
  ];
  if (!alt) balloons.push([66, 268, '#a58bff']);
  for (const [x, y, col] of balloons) {
    line(c, x, y + 20, 66, 356, 'rgba(255,255,255,.45)', 1.4);
    ell(c, x, y, 17, 21, col);
    ell(c, x - 6, y - 8, 5, 8, 'rgba(255,255,255,.45)', -0.4);
    tri(c, x - 4, y + 21, x + 4, y + 21, x, y + 27, col);
  }
  circ(c, 66, 362, 5, '#ffd97a');

  // ground + crowd silhouettes
  grad(c, 0, 344, SW, 76, [[0, '#2a1c44'], [1, '#1a1230']]);
  ell(c, 280, 396, 280, 18, 'rgba(255,170,200,.10)');
  const r2 = rng(17);
  for (let i = 0; i < 9; i++) {
    const x = 130 + i * 44 + r2() * 14, h = 34 + r2() * 16;
    if (x > 400 && x < 520) continue;
    circ(c, x, 420 - h, 9, '#1d1436');
    rr(c, x - 15, 420 - h + 8, 30, h, 11); c.fillStyle = '#1d1436'; c.fill();
  }
}
