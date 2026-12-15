// Tiny synthesized sound — no audio files. Starts on first user gesture.
'use strict';
const Sound = {
  ctx: null,
  ensure() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* silent */ } }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(freq, dur, type, gain, when) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + (when || 0);
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  },
  found() { this.tone(880, 0.14, 'sine', 0.14); this.tone(1318, 0.2, 'sine', 0.12, 0.07); },
  wrong() { this.tone(160, 0.2, 'square', 0.06); this.tone(120, 0.24, 'square', 0.05, 0.05); },
  hint() { this.tone(1568, 0.16, 'triangle', 0.1); },
  win() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.26, 'triangle', 0.13, i * 0.11)); },
  click() { this.tone(660, 0.06, 'triangle', 0.07); },
};
