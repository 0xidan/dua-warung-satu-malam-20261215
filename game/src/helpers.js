// Drawing helpers shared by every scene. All art is procedural canvas —
// no image assets, no fonts, no network. Scene space is 560 x 420 per panel.
'use strict';
const SW = 560, SH = 420;

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } }
function ell(c, x, y, rx, ry, fill, rot) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function rect(c, x, y, w, h, fill) { if (fill) c.fillStyle = fill; c.fillRect(x, y, w, h); }
function line(c, x1, y1, x2, y2, stroke, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w || 2; c.lineCap = 'round'; c.stroke();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function txt(c, s, x, y, size, fill, align, weight, font) {
  c.fillStyle = fill; c.textAlign = align || 'center'; c.textBaseline = 'middle';
  c.font = (weight || 'bold') + ' ' + size + 'px ' + (font || 'Verdana, sans-serif');
  c.fillText(s, x, y);
}
function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [o, col] of stops) g.addColorStop(o, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
// Deterministic pseudo-random from a seed, so both panels share decoration.
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function stars(c, seed, n, ymax) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * SW, y = r() * (ymax || 120), rad = 0.8 + r() * 1.6;
    circ(c, x, y, rad, 'rgba(255,244,200,' + (0.35 + r() * 0.6).toFixed(2) + ')');
  }
}
function stringLights(c, y0, sag, n, colors, offIndex) {
  // A catenary-ish swag of bulbs across the panel.
  c.beginPath();
  for (let x = -10; x <= SW + 10; x += 10) {
    const t = x / SW, y = y0 + Math.sin(t * Math.PI) * sag;
    x === -10 ? c.moveTo(x, y) : c.lineTo(x, y);
  }
  c.strokeStyle = 'rgba(20,14,30,.75)'; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = t * SW, y = y0 + Math.sin(t * Math.PI) * sag;
    line(c, x, y, x, y + 7, 'rgba(20,14,30,.8)', 2);
    const col = colors[i % colors.length];
    if (i !== offIndex) { circ(c, x, y + 13, 9, col.replace(')', ',.22)').replace('rgb', 'rgba')); }
    circ(c, x, y + 13, 4.6, i === offIndex ? '#5a5470' : col);
  }
}
function awning(c, x, y, w, h, colA, colB, stripes) {
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    c.fillStyle = i % 2 ? colB : colA;
    c.beginPath();
    c.moveTo(sx, y); c.lineTo(sx + w / stripes, y);
    c.lineTo(sx + w / stripes - 6, y + h); c.lineTo(sx - 6, y + h);
    c.closePath(); c.fill();
    circ(c, sx + w / stripes / 2 - 6, y + h, w / stripes / 2, i % 2 ? colB : colA);
  }
}
function cat(c, x, y, body, collar) {
  ell(c, x, y, 30, 15, body);                       // sleeping body
  circ(c, x - 26, y - 6, 13, body);                  // head
  tri(c, x - 36, y - 16, x - 30, y - 26, x - 24, y - 15, body); // ears
  tri(c, x - 22, y - 17, x - 15, y - 25, x - 12, y - 14, body);
  c.beginPath(); c.arc(x + 28, y - 2, 16, -0.4, 1.9); // tail curl
  c.strokeStyle = body; c.lineWidth = 7; c.lineCap = 'round'; c.stroke();
  if (collar) { c.beginPath(); c.arc(x - 18, y - 2, 10, 0.3, 2.4); c.strokeStyle = collar; c.lineWidth = 5.4; c.stroke(); circ(c, x - 14, y + 7, 4.2, '#ffd97a'); }
  line(c, x - 32, y - 7, x - 25, y - 7, 'rgba(30,20,20,.8)', 2); // closed eye
  txt(c, 'z', x - 44, y - 26, 13, 'rgba(255,255,255,.75)');
  txt(c, 'z', x - 54, y - 38, 10, 'rgba(255,255,255,.5)');
}
function cup(c, x, y, col) {
  rr(c, x - 11, y - 8, 22, 17, 3); c.fillStyle = col; c.fill();
  c.beginPath(); c.arc(x + 14, y, 6, -1.2, 1.2); c.strokeStyle = col; c.lineWidth = 3; c.stroke();
  ell(c, x, y - 8, 11, 3.4, '#4a2c17');
  c.beginPath(); c.moveTo(x - 4, y - 16); c.quadraticCurveTo(x - 8, y - 24, x - 3, y - 30);
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.4; c.stroke();
}
function jar(c, x, y, w, h, body, lid, fillCol, fillPct) {
  rr(c, x - w / 2, y - h, w, h, 5); c.fillStyle = body; c.fill();
  if (fillCol) { rr(c, x - w / 2 + 3, y - h * fillPct, w - 6, h * fillPct - 3, 4); c.fillStyle = fillCol; c.fill(); }
  rr(c, x - w / 2 - 2, y - h - 7, w + 4, 9, 3); c.fillStyle = lid; c.fill();
  rect(c, x - w / 2 + 4, y - h + 6, 4, h - 14, 'rgba(255,255,255,.35)');
}
function clockFace(c, x, y, r, hourAngle, minAngle) {
  circ(c, x, y, r + 4, '#7a4a21'); circ(c, x, y, r, '#fff6e0');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, x + Math.sin(a) * (r - 5), y - Math.cos(a) * (r - 5), x + Math.sin(a) * (r - 1), y - Math.cos(a) * (r - 1), '#5a4020', 2);
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, '#33241a', 4);
  line(c, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78, '#33241a', 2.6);
  circ(c, x, y, 3, '#c0392b');
}
