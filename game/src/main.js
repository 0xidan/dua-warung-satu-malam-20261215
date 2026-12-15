// DUA WARUNG, SATU MALAM — a spot-the-difference game in three night scenes.
// Click a difference in either picture; markers land on both. Keyboard:
// arrows move the crosshair, Enter marks, H hints, 1/2/3 jump levels.
'use strict';
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
const W = 1252, H = 760;
const PANEL_Y = 122, PANEL_X = [24, 668]; // two 560x420 panels
const DRAW = { drawWarung, drawPasar, drawStasiun };

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const G = {
  screen: 'menu',           // menu | play | levelwin | gamewin | timeup
  level: 0,
  found: new Set(),
  score: 0, levelScore: 0, mistakes: 0, hintsLeft: 3,
  timeLeft: 150, lastTick: 0,
  message: '', messageUntil: 0,
  wrongFlash: null,         // {x,y,panel,until}
  hintRing: null,           // {diff,until}
  shakeUntil: 0,
  cross: { x: 280, y: 210, panel: 0, active: false },
  buttons: [],
  levelResults: [],
  winAt: 0,
  startedAt: 0,
};

function level() { return LEVELS[G.level]; }
function remaining() { return level().diffs.length - G.found.size; }

function startLevel(i, keepScore) {
  G.level = i;
  G.found = new Set();
  G.mistakes = 0; G.hintsLeft = 3;
  G.levelScore = 0;
  if (!keepScore) { G.score = 0; G.levelResults = []; }
  G.timeLeft = level().time;
  G.screen = 'play';
  G.message = level().sub;
  G.messageUntil = performance.now() + 4200;
  G.cross = { x: 280, y: 210, panel: 0, active: false };
  G.startedAt = performance.now();
}

function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

function markAt(panel, sx, sy) {
  if (G.screen !== 'play') return;
  Sound.ensure();
  const now = performance.now();
  const hit = level().diffs.find(d => !G.found.has(d.id) &&
    Math.hypot(d.x - sx, d.y - sy) <= d.r + 6);
  if (hit) {
    G.found.add(hit.id);
    const pts = 100 + Math.round(G.timeLeft / 3);
    G.levelScore += pts; G.score += pts;
    G.message = 'Ketemu! ' + hit.label + '  +' + pts;
    G.messageUntil = now + 3400;
    Sound.found();
    if (remaining() === 0) { G.winAt = now + 950; }
  } else {
    G.mistakes++;
    G.timeLeft = Math.max(0, G.timeLeft - 5);
    G.levelScore = Math.max(0, G.levelScore - 25);
    G.score = Math.max(0, G.score - 25);
    G.wrongFlash = { x: sx, y: sy, panel, until: now + 650 };
    G.shakeUntil = now + 320;
    G.message = 'Bukan di situ… −5 detik';
    G.messageUntil = now + 1800;
    Sound.wrong();
  }
}

function useHint() {
  if (G.screen !== 'play' || G.hintsLeft <= 0) return;
  const left = level().diffs.filter(d => !G.found.has(d.id));
  if (!left.length) return;
  G.hintsLeft--;
  G.score = Math.max(0, G.score - 50);
  G.hintRing = { diff: left[0], until: performance.now() + 2600 };
  G.message = 'Petunjuk: perhatikan lingkaran emas…';
  G.messageUntil = performance.now() + 2600;
  Sound.ensure(); Sound.hint();
}

function finishLevel() {
  const bonus = Math.round(G.timeLeft) * 2;
  G.score += bonus;
  G.levelResults[G.level] = { score: G.levelScore + bonus, mistakes: G.mistakes, timeLeft: Math.round(G.timeLeft) };
  Sound.win();
  G.screen = (G.level === LEVELS.length - 1) ? 'gamewin' : 'levelwin';
}

// ---------- drawing ----------
function panelFrame(x, label) {
  rr(ctx, x - 6, PANEL_Y - 6, SW + 12, SH + 12, 16);
  ctx.fillStyle = '#0f0b1e'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,122,.55)'; ctx.lineWidth = 2.4; ctx.stroke();
  void label;
}
function drawPanels(now) {
  const shake = now < G.shakeUntil ? Math.sin(now / 28) * 5 : 0;
  for (let p = 0; p < 2; p++) {
    const x = PANEL_X[p] + shake;
    panelFrame(PANEL_X[p], p === 0 ? 'GAMBAR A' : 'GAMBAR B');
    ctx.save();
    rr(ctx, x, PANEL_Y, SW, SH, 10); ctx.clip();
    ctx.translate(x, PANEL_Y);
    DRAW[level().draw](ctx, p === 1);
    // found markers on BOTH pictures
    for (const d of level().diffs) {
      if (!G.found.has(d.id)) continue;
      const pulse = 1 + Math.sin(now / 260) * 0.08;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#3ddc84'; ctx.lineWidth = 4.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * pulse + 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(61,220,132,.45)'; ctx.lineWidth = 2.4; ctx.stroke();
      circ(ctx, d.x + d.r * 0.72, d.y - d.r * 0.72, 11, '#3ddc84');
      txt(ctx, '✓', d.x + d.r * 0.72, d.y - d.r * 0.71, 14, '#0c2b1a');
    }
    if (G.hintRing && now < G.hintRing.until) {
      const d = G.hintRing.diff, pr = d.r + 26 + Math.sin(now / 160) * 9;
      ctx.beginPath(); ctx.arc(d.x, d.y, pr, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,217,122,.95)'; ctx.lineWidth = 3.6;
      ctx.setLineDash([9, 7]); ctx.stroke(); ctx.setLineDash([]);
    }
    if (G.wrongFlash && G.wrongFlash.panel === p && now < G.wrongFlash.until) {
      const { x: fx, y: fy } = G.wrongFlash;
      line(ctx, fx - 13, fy - 13, fx + 13, fy + 13, '#ff4d4d', 5.4);
      line(ctx, fx + 13, fy - 13, fx - 13, fy + 13, '#ff4d4d', 5.4);
    }
    if (G.cross.active && G.cross.panel === p && G.screen === 'play') {
      const { x: cx, y: cy } = G.cross;
      ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 2.8; ctx.stroke();
      line(ctx, cx - 25, cy, cx - 8, cy, '#ffd97a', 2.8);
      line(ctx, cx + 8, cy, cx + 25, cy, '#ffd97a', 2.8);
      line(ctx, cx, cy - 25, cx, cy - 8, '#ffd97a', 2.8);
      line(ctx, cx, cy + 8, cx, cy + 25, '#ffd97a', 2.8);
    }
    ctx.restore();
    rr(ctx, PANEL_X[p] + 14, PANEL_Y + 12, 104, 30, 9); ctx.fillStyle = 'rgba(15,11,30,.78)'; ctx.fill();
    txt(ctx, p === 0 ? 'GAMBAR A' : 'GAMBAR B', PANEL_X[p] + 66, PANEL_Y + 28, 14.5, '#ffd97a');
  }
}

function button(x, y, w, h, label, action, primary) {
  rr(ctx, x, y, w, h, 12);
  ctx.fillStyle = primary ? '#e8a33d' : '#2e2450'; ctx.fill();
  ctx.strokeStyle = primary ? '#ffd97a' : 'rgba(203,184,255,.6)'; ctx.lineWidth = 2; ctx.stroke();
  txt(ctx, label, x + w / 2, y + h / 2 + 1, 17, primary ? '#33200a' : '#fff3d6');
  G.buttons.push({ x, y, w, h, action });
}

function drawHeader(now) {
  txt(ctx, 'DUA WARUNG, SATU MALAM', 26, 34, 31, '#ffd97a', 'left', 'bold', 'Georgia, serif');
  txt(ctx, level().name, 27, 66, 16, '#cbb8ff', 'left');
  // remaining counter — the number the whole game is about
  rr(ctx, 872, 14, 196, 66, 14); ctx.fillStyle = '#b23a2e'; ctx.fill();
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 2.6; ctx.stroke();
  txt(ctx, 'SISA: ' + remaining(), 970, 40, 34, '#ffffff');
  txt(ctx, 'perbedaan belum ketemu', 970, 66, 12.5, '#ffd9d2');
  // timer + score
  const urgent = G.timeLeft <= 20 && G.screen === 'play';
  rr(ctx, 1084, 14, 144, 66, 14); ctx.fillStyle = urgent ? '#7a1f1f' : '#2e2450'; ctx.fill();
  txt(ctx, '⏱ ' + fmtTime(G.timeLeft), 1156, 40, 27, urgent ? '#ffb3b3' : '#fff3d6');
  txt(ctx, 'SKOR ' + G.score, 1156, 66, 13.5, '#cbb8ff');
  // progress dots
  level().diffs.forEach((d, i) => {
    const x = 30 + i * 34;
    circ(ctx, x, 92, 11, G.found.has(d.id) ? '#3ddc84' : 'rgba(255,255,255,.16)');
    txt(ctx, G.found.has(d.id) ? '✓' : String(i + 1), x, 93, 12, G.found.has(d.id) ? '#0c2b1a' : '#cbb8ff');
  });
  txt(ctx, 'Ketemu ' + G.found.size + ' dari ' + level().diffs.length, 320, 92, 15, '#fff3d6', 'left');
}

function drawFooter(now) {
  const y = 566;
  rr(ctx, 24, y, 820, 62, 14); ctx.fillStyle = 'rgba(46,36,80,.85)'; ctx.fill();
  const msg = now < G.messageUntil ? G.message : level().sub;
  txt(ctx, msg, 44, y + 32, 18.5, '#fff3d6', 'left', 'normal', 'Georgia, serif');
  button(862, y, 170, 62, '💡 Petunjuk ×' + G.hintsLeft, useHint, false);
  button(1048, y, 180, 62, '↺ Ulang Level', () => startLevel(G.level, true), false);
  // level tabs
  LEVELS.forEach((lv, i) => {
    const x = 24 + i * 282;
    const active = i === G.level;
    rr(ctx, x, 646, 266, 56, 12);
    ctx.fillStyle = active ? '#e8a33d' : '#241b42'; ctx.fill();
    ctx.strokeStyle = 'rgba(203,184,255,.5)'; ctx.lineWidth = 1.8; ctx.stroke();
    txt(ctx, (i + 1) + ' · ' + lv.short, x + 133, 666, 17, active ? '#33200a' : '#fff3d6');
    const res = G.levelResults[i];
    txt(ctx, res ? '✓ skor ' + res.score : '8 perbedaan · 2:30', x + 133, 688, 12.5, active ? '#6b4a1a' : '#a793d9');
    G.buttons.push({ x, y: 646, w: 266, h: 56, action: () => startLevel(i, true) });
  });
  button(884, 646, 344, 56, '☰ Menu Utama', () => { G.screen = 'menu'; }, false);
  txt(ctx, 'Klik perbedaan di gambar A atau B — penanda muncul di keduanya.', W / 2, 732, 14, '#8f7cc4', 'center', 'normal');
}

function overlayCard(w, h) {
  rect(ctx, 0, 0, W, H, 'rgba(12,8,26,.62)');
  const x = (W - w) / 2, y = (H - h) / 2;
  rr(ctx, x, y, w, h, 22); ctx.fillStyle = '#241b42'; ctx.fill();
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 3; ctx.stroke();
  return { x, y };
}
function confetti(now) {
  const r = rng(99), cols = ['#ffd97a', '#ff7d9c', '#7fd8c9', '#a58bff', '#ffb84d'];
  for (let i = 0; i < 90; i++) {
    const x = r() * W, speed = 26 + r() * 46;
    const y = ((r() * H + now / 1000 * speed) % (H + 30)) - 15;
    ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 6 + now / 700);
    rect(ctx, -5, -3, 10, 6, cols[i % 5]); ctx.restore();
  }
}

function drawMenu(now) {
  // live warung scene behind the title, both panels
  G.level = 0;
  drawPanels(now);
  rect(ctx, 0, 0, W, H, 'rgba(14,9,30,.55)');
  txt(ctx, 'DUA WARUNG,', W / 2, 196, 76, '#ffd97a', 'center', 'bold', 'Georgia, serif');
  txt(ctx, 'SATU MALAM', W / 2, 272, 76, '#fff3d6', 'center', 'bold', 'Georgia, serif');
  txt(ctx, 'Dua gambar nyaris sama. Delapan perbedaan bersembunyi di tiap level.', W / 2, 330, 21, '#e8dcff', 'center', 'normal', 'Georgia, serif');
  txt(ctx, 'Warung kopi · Pasar malam · Stasiun kecil — sebelum jamnya habis.', W / 2, 362, 18, '#cbb8ff', 'center', 'normal', 'Georgia, serif');
  button(W / 2 - 170, 404, 340, 72, '▶  MULAI BERMAIN', () => startLevel(0, false), true);
  LEVELS.forEach((lv, i) => {
    button(W / 2 - 420 + i * 290, 506, 260, 58, (i + 1) + ' · ' + lv.short, () => startLevel(i, false), false);
  });
  txt(ctx, 'Klik di gambar mana pun · penanda muncul di keduanya · klik salah −5 detik · petunjuk terbatas', W / 2, 616, 15, '#a793d9');
}

function drawWin(now, final) {
  drawHeader(now); drawPanels(now); drawFooter(now);
  confetti(now);
  const { x, y } = overlayCard(620, final ? 452 : 392);
  txt(ctx, final ? '🏆 SEMUA LEVEL SELESAI!' : '🎉 LEVEL SELESAI!', W / 2, y + 62, 38, '#ffd97a', 'center', 'bold', 'Georgia, serif');
  txt(ctx, level().short + ' — semua 8 perbedaan ketemu', W / 2, y + 104, 18, '#e8dcff');
  const res = G.levelResults[G.level] || { score: G.levelScore, mistakes: G.mistakes, timeLeft: Math.round(G.timeLeft) };
  const stars = res.mistakes === 0 ? 3 : res.mistakes <= 3 ? 2 : 1;
  txt(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), W / 2, y + 150, 44, '#ffd97a');
  txt(ctx, 'Skor level: ' + res.score + '   ·   Sisa waktu: ' + fmtTime(res.timeLeft) + '   ·   Salah klik: ' + res.mistakes, W / 2, y + 198, 18, '#fff3d6');
  if (final) {
    LEVELS.forEach((lv, i) => {
      const r = G.levelResults[i];
      txt(ctx, lv.short + ' — ' + (r ? r.score : '—'), W / 2, y + 238 + i * 32, 17, '#cbb8ff');
    });
    txt(ctx, 'SKOR AKHIR: ' + G.score, W / 2, y + 348, 30, '#3ddc84');
    button(W / 2 - 160, y + 376, 320, 58, '↺ Main Lagi dari Awal', () => startLevel(0, false), true);
  } else {
    txt(ctx, 'Skor sementara: ' + G.score, W / 2, y + 240, 20, '#3ddc84');
    button(W / 2 - 160, y + 282, 320, 62, '▶ Level Berikutnya: ' + LEVELS[G.level + 1].short,
      () => startLevel(G.level + 1, true), true);
  }
}

function drawTimeUp(now) {
  drawHeader(now); drawPanels(now); drawFooter(now);
  const { y } = overlayCard(580, 340);
  txt(ctx, '⏰ WAKTU HABIS', W / 2, y + 66, 40, '#ff9d9d', 'center', 'bold', 'Georgia, serif');
  txt(ctx, 'Masih ada ' + remaining() + ' perbedaan yang bersembunyi di ' + level().short + '.', W / 2, y + 116, 18, '#e8dcff');
  txt(ctx, 'Ketemu ' + G.found.size + ' dari 8 · Skor: ' + G.score, W / 2, y + 152, 18, '#fff3d6');
  button(W / 2 - 150, y + 196, 300, 62, '↺ Coba Lagi', () => startLevel(G.level, true), true);
  button(W / 2 - 150, y + 270, 300, 50, '☰ Menu Utama', () => { G.screen = 'menu'; }, false);
}

function frame(now) {
  G.buttons = [];
  grad(ctx, 0, 0, W, H, [[0, '#1d1730'], [1, '#14101f']]);
  if (G.screen === 'menu') drawMenu(now);
  else if (G.screen === 'levelwin') drawWin(now, false);
  else if (G.screen === 'gamewin') drawWin(now, true);
  else if (G.screen === 'timeup') drawTimeUp(now);
  else {
    if (!SHOT) {
      const dt = Math.min(0.1, (now - (G.lastTick || now)) / 1000);
      if (remaining() > 0) G.timeLeft -= dt;
      if (G.timeLeft <= 0 && remaining() > 0) { G.timeLeft = 0; G.screen = 'timeup'; Sound.wrong(); }
      if (G.winAt && now >= G.winAt && remaining() === 0) { G.winAt = 0; finishLevel(); }
    }
    drawHeader(now); drawPanels(now); drawFooter(now);
  }
  G.lastTick = now;
  requestAnimationFrame(frame);
}

// ---------- input ----------
function canvasPos(ev) {
  const r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
}
cv.addEventListener('click', ev => {
  const { x, y } = canvasPos(ev);
  Sound.ensure();
  for (const b of G.buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { Sound.click(); b.action(); return; }
  }
  if (G.screen !== 'play') return;
  for (let p = 0; p < 2; p++) {
    const sx = x - PANEL_X[p], sy = y - PANEL_Y;
    if (sx >= 0 && sx <= SW && sy >= 0 && sy <= SH) { G.cross = { x: sx, y: sy, panel: p, active: true }; markAt(p, sx, sy); return; }
  }
});
window.addEventListener('keydown', ev => {
  const k = ev.key;
  if (k === 'h' || k === 'H') { useHint(); return; }
  if (['1', '2', '3'].includes(k)) { startLevel(Number(k) - 1, G.screen !== 'menu'); return; }
  if (G.screen === 'menu' && (k === 'Enter' || k === ' ')) { startLevel(0, false); return; }
  if (G.screen !== 'play') return;
  const step = ev.shiftKey ? 26 : 12;
  G.cross.active = true;
  if (k === 'ArrowLeft') G.cross.x = Math.max(8, G.cross.x - step);
  else if (k === 'ArrowRight') G.cross.x = Math.min(SW - 8, G.cross.x + step);
  else if (k === 'ArrowUp') G.cross.y = Math.max(8, G.cross.y - step);
  else if (k === 'ArrowDown') G.cross.y = Math.min(SH - 8, G.cross.y + step);
  else if (k === 'Tab') { ev.preventDefault(); G.cross.panel = 1 - G.cross.panel; }
  else if (k === 'Enter' || k === ' ') { ev.preventDefault(); markAt(G.cross.panel, G.cross.x, G.cross.y); }
  else return;
  ev.preventDefault();
});

// ---------- screenshot scenes (?shot=cover|level2|win|menu) ----------
// Real game states, arranged deterministically for the entry screenshots.
function applyShot() {
  if (!SHOT) return;
  if (SHOT === 'menu') { G.screen = 'menu'; return; }
  if (SHOT === 'level2') {
    startLevel(1, false);
    G.found = new Set(['lantern', 'flag', 'sign']);
    G.score = 412; G.timeLeft = 96; G.hintsLeft = 2;
    G.message = 'Ketemu! Papan "SATE" berubah jadi "SOTO"  +132';
    G.messageUntil = performance.now() + 60000;
    return;
  }
  if (SHOT === 'level3') {
    startLevel(2, false);
    G.found = new Set(['signal', 'board', 'suitcase']);
    G.score = 905; G.timeLeft = 88; G.hintsLeft = 1;
    G.message = 'Ketemu! Papan tujuan berganti kota  +129';
    G.messageUntil = performance.now() + 60000;
    return;
  }
  if (SHOT === 'win') {
    startLevel(2, false);
    G.found = new Set(LEVELS[2].diffs.map(d => d.id));
    G.levelResults = [
      { score: 1184, mistakes: 1, timeLeft: 74 },
      { score: 1046, mistakes: 2, timeLeft: 58 },
      { score: 1212, mistakes: 0, timeLeft: 83 },
    ];
    G.score = 3442; G.timeLeft = 83;
    G.screen = 'gamewin';
    return;
  }
  // cover: mid-gameplay, 3 markers placed, 5 still hiding, counter visible
  startLevel(0, false);
  G.found = new Set(['poster', 'jarlid', 'cup']);
  G.score = 428; G.timeLeft = 104; G.hintsLeft = 3;
  G.message = 'Ketemu! Satu gelas kopi hilang dari meja  +135';
  G.messageUntil = performance.now() + 60000;
}
applyShot();
requestAnimationFrame(frame);
