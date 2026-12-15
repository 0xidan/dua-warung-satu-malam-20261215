# DUA WARUNG, SATU MALAM — two pictures, eight secrets, one night

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/0xidan/dua-warung-satu-malam-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/0xidan/dua-warung-satu-malam-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete offline spot-the-difference game for the
[make.fun best spot the difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

**The idea:** three Indonesian night scenes drawn entirely in procedural
canvas — a coffee stall (*warung kopi*), a night market (*pasar malam*),
and a small station (*stasiun kecil*). Each level shows two near-identical
pictures side by side with **8 programmed differences** hiding in the
details: a poster that swaps KOPI for TEH, a sleeping cat that loses its
collar, a SATE sign that becomes SOTO, a signal light turning green.

- Click a difference in **either** picture — a pulsing marker with a ✓ lands
  on **both**, and the big red **SISA** counter ticks down
- 2:30 per level, wrong clicks cost −5 seconds and shake the frame,
  3 limited hints ring the hiding spot in gold
- Score rewards speed; stars grade your mistakes; confetti and a score
  breakdown close each level, with a final total across all three
- Keyboard play: arrows move a crosshair, Enter marks, H hints, 1/2/3 levels
- Synthesized sound, zero assets, zero network — static files under `game/`

## Play

```sh
node serve.ts   # then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser. Mouse and keyboard
both work. Screenshots are real renders of the game's own `?shot=` states
(`cover`, `level2`, `win`, `menu`) at 1280×820.

## Layout

- `game/src/content.js` — the three levels and their 24 differences
- `game/src/scene-warung.js` / `scene-pasar.js` / `scene-stasiun.js` — one
  procedural scene each; `alt=true` applies that level's differences
- `game/src/helpers.js` — shared canvas drawing primitives
- `game/src/main.js` — game state, markers, timer, hints, screens
- `game/src/sound.js` — WebAudio synth, no audio files
- `main.ts` (Node 22) + `vendor/makefun-game.ts` — the make.fun kit entry
