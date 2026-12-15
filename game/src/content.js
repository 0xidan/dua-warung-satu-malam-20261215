// Level definitions: three Indonesian night scenes, eight programmed
// differences each. Coordinates are in 560x420 scene space; the same list
// drives the right-hand panel's alterations and the click hit-testing.
'use strict';
const LEVELS = [
  {
    id: 'warung', name: 'LEVEL 1 · WARUNG KOPI MALAM', short: 'Warung Kopi',
    sub: 'Dua warung, satu malam. Kopinya sama — gambarnya tidak.',
    time: 150, draw: 'drawWarung',
    diffs: [
      { id: 'clock',  x: 478, y: 150,  r: 30, label: 'Jam dinding menunjukkan waktu lain' },
      { id: 'lamp',   x: 280, y: 176,  r: 28, label: 'Lampu gantung tengah berubah warna' },
      { id: 'poster', x: 74,  y: 150, r: 34, label: 'Poster menu berganti tulisan' },
      { id: 'jarlid', x: 168, y: 152, r: 26, label: 'Tutup toples kerupuk beda warna' },
      { id: 'cup',    x: 214, y: 276, r: 26, label: 'Satu gelas kopi hilang dari meja' },
      { id: 'flower', x: 356, y: 292, r: 28, label: 'Bunga di pot bertambah satu' },
      { id: 'headlamp', x: 88, y: 344, r: 30, label: 'Lampu motor menyala di satu gambar' },
      { id: 'collar', x: 440, y: 368, r: 34, label: 'Kucing tidur kehilangan kalungnya' },
    ],
  },
  {
    id: 'pasar', name: 'LEVEL 2 · PASAR MALAM', short: 'Pasar Malam',
    sub: 'Lampion, balon, dan roda raksasa di kejauhan.',
    time: 150, draw: 'drawPasar',
    diffs: [
      { id: 'lantern', x: 96,  y: 92,  r: 30, label: 'Lampion kiri berubah warna' },
      { id: 'flag',    x: 280, y: 58,  r: 28, label: 'Bendera segitiga di tengah hilang' },
      { id: 'wheel',   x: 442, y: 48,  r: 30, label: 'Satu kabin bianglala beda warna' },
      { id: 'umbrella', x: 150, y: 196, r: 36, label: 'Payung tenda kehilangan garisnya' },
      { id: 'sign',    x: 330, y: 176, r: 34, label: 'Papan "SATE" berubah jadi "SOTO"' },
      { id: 'fruit',   x: 452, y: 288, r: 32, label: 'Tumpukan jeruk jadi apel hijau' },
      { id: 'balloon', x: 66,  y: 268, r: 32, label: 'Balon ungu hilang dari ikatan' },
      { id: 'bulb',    x: 382, y: 103,  r: 26, label: 'Satu bohlam untaian padam' },
    ],
  },
  {
    id: 'stasiun', name: 'LEVEL 3 · STASIUN KECIL', short: 'Stasiun Kecil',
    sub: 'Kereta terakhir belum datang. Perhatikan peronnya.',
    time: 150, draw: 'drawStasiun',
    diffs: [
      { id: 'signal',  x: 512, y: 150, r: 28, label: 'Lampu sinyal berubah hijau' },
      { id: 'stclock', x: 280, y: 78,  r: 30, label: 'Jam stasiun bergeser satu jam' },
      { id: 'window',  x: 171, y: 201, r: 32, label: 'Penumpang di jendela kereta hilang' },
      { id: 'board',   x: 423, y: 121, r: 36, label: 'Papan tujuan berganti kota' },
      { id: 'suitcase', x: 330, y: 326, r: 30, label: 'Koper di peron beda warna' },
      { id: 'benchcat', x: 105, y: 308, r: 42, label: 'Kucing di bangku pindah sisi' },
      { id: 'lamp2',   x: 218, y: 112, r: 26, label: 'Lampu peron kiri padam' },
      { id: 'number',  x: 452, y: 161, r: 30, label: 'Nomor lokomotif berubah' },
    ],
  },
];
