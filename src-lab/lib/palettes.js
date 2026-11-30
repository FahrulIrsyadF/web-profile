/**
 * Palet warna lab. Satu sumber data: tiap palet diubah jadi aturan CSS
 * `:root[data-palette="id"] { --token: ... }` + varian `--token-rgb` ("r g b")
 * agar bisa dipakai transparan: `rgb(var(--metal-pale-rgb) / .4)`.
 *
 * Peran token (dipakai semua demo — jangan menulis hex langsung di CSS/JSX):
 *  base-950..700   latar gelap (velvet, section gelap)
 *  accent(-soft)   warna kedua (eyebrow, garis, selotip)
 *  metal-*         "emas" foil: dark → deep → mid → bright → soft → pale → light
 *  paper-*         kertas terang: deep → lo → paper → hi ; ivory = teks di latar gelap
 *  ink/ink-soft/muted  teks di atas kertas
 *  shade           warna bayangan hangat (dipakai transparan)
 *  wax-*           segel lilin
 * `roles` = ringkasan peran warna untuk panel pemilih: [label, token, nama warna].
 * Benang merah TIDAK ikut palet (keputusan: merah eksklusif untuk benang); default di global.css.
 * Pengecualian: palet berlatar merah (marun) boleh menimpa `thread*` agar benang tetap terlihat.
 */
export const PALETTES = [
  {
    id: 'zamrud',
    name: 'Zamrud & Emas',
    note: 'Palet sekarang — botanikal, mewah, kontras tinggi.',
    roles: [['Utama', 'base-900', 'Zamrud'], ['Kedua', 'accent', 'Aquamarine'], ['Aksen', 'metal-bright', 'Emas'], ['Kertas', 'paper', 'Krem']],
    c: {
      'base-950': '#021f18', 'base-900': '#032e24', 'base-800': '#064e3b', 'base-700': '#0b5a45',
      accent: '#239d8e', 'accent-soft': '#72d7ca',
      'metal-dark': '#7c5b1e', 'metal-deep': '#8a6623', 'metal-mid': '#c9a447', metal: '#c5a059',
      'metal-bright': '#d4af37', 'metal-soft': '#e9cf7f', 'metal-pale': '#ffe088', 'metal-light': '#fff3c4',
      'paper-deep': '#cfc0a0', 'paper-lo': '#e6dcc6', paper: '#f6f0e2', 'paper-hi': '#fffdf7', ivory: '#faf9f4',
      ink: '#09261e', 'ink-soft': '#2b3b34', muted: '#5c6e66', shade: '#5a4114',
      'wax-hi': '#2f9474', wax: '#0c5a45', 'wax-lo': '#04382b', 'wax-rim': '#0e6650', 'wax-core': '#06402f', 'wax-light': '#e8fff6',
    },
  },
  {
    id: 'sage',
    name: 'Sage & Champagne',
    note: 'Hijau zaitun redup + emas sampanye. Tenang, organik, cocok foto outdoor.',
    roles: [['Utama', 'base-800', 'Sage tua'], ['Kedua', 'accent', 'Sage'], ['Aksen', 'metal-bright', 'Champagne'], ['Kertas', 'paper', 'Krem']],
    c: {
      'base-950': '#161c17', 'base-900': '#1f2820', 'base-800': '#2e3b2f', 'base-700': '#41533f',
      accent: '#93a98a', 'accent-soft': '#c9d6bd',
      'metal-dark': '#6b5634', 'metal-deep': '#8c7449', 'metal-mid': '#c4a873', metal: '#c8b089',
      'metal-bright': '#d6bf8e', 'metal-soft': '#e3cf9f', 'metal-pale': '#f0dfb8', 'metal-light': '#faf1dc',
      'paper-deep': '#c7bea6', 'paper-lo': '#e2dccb', paper: '#f3efe4', 'paper-hi': '#fdfbf5', ivory: '#f7f5ee',
      ink: '#1f2820', 'ink-soft': '#3a443a', muted: '#6b7468', shade: '#463e28',
      'wax-hi': '#8aa384', wax: '#566f50', 'wax-lo': '#33452f', 'wax-rim': '#647c5e', 'wax-core': '#3f5439', 'wax-light': '#f4fbef',
    },
  },
  {
    id: 'mocha',
    name: 'Mocha & Blush',
    note: 'Cokelat espresso + merah muda pudar + rose gold. Hangat, romantis, kekinian.',
    roles: [['Utama', 'base-800', 'Mocha'], ['Kedua', 'accent', 'Blush'], ['Aksen', 'metal-bright', 'Rose gold'], ['Kertas', 'paper', 'Krem pink']],
    c: {
      'base-950': '#1c1210', 'base-900': '#2a1b17', 'base-800': '#3f2a23', 'base-700': '#573b31',
      accent: '#c48e86', 'accent-soft': '#ecc5bd',
      'metal-dark': '#6e4532', 'metal-deep': '#8e5f45', 'metal-mid': '#c69270', metal: '#c99a7a',
      'metal-bright': '#d8a984', 'metal-soft': '#e8bf9f', 'metal-pale': '#f4d3b8', 'metal-light': '#fcebdc',
      'paper-deep': '#ccb4a2', 'paper-lo': '#e8d8cb', paper: '#f6ece4', 'paper-hi': '#fffaf6', ivory: '#fbf6f2',
      ink: '#2a1b17', 'ink-soft': '#4a3530', muted: '#7c6760', shade: '#5a3728',
      'wax-hi': '#b5776c', wax: '#8a4f47', 'wax-lo': '#5a302b', 'wax-rim': '#9a5d54', 'wax-core': '#6c3a34', 'wax-light': '#fff1ec',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight & Champagne',
    note: 'Biru malam + biru berdebu + emas lembut. Klasik, formal, benang merah paling menonjol.',
    roles: [['Utama', 'base-900', 'Biru malam'], ['Kedua', 'accent', 'Biru berdebu'], ['Aksen', 'metal-bright', 'Champagne'], ['Kertas', 'paper', 'Putih tulang']],
    c: {
      'base-950': '#0a1220', 'base-900': '#0f1a2e', 'base-800': '#182844', 'base-700': '#24395e',
      accent: '#7f9cc0', 'accent-soft': '#b8cbe3',
      'metal-dark': '#6a5430', 'metal-deep': '#8a7140', 'metal-mid': '#c9a965', metal: '#cdb27a',
      'metal-bright': '#d9bc7c', 'metal-soft': '#e6cf98', 'metal-pale': '#f2deb0', 'metal-light': '#fbf1d9',
      'paper-deep': '#c2bcae', 'paper-lo': '#dfdbd0', paper: '#f2f0ea', 'paper-hi': '#fcfbf8', ivory: '#f8f7f3',
      ink: '#0f1a2e', 'ink-soft': '#2c3648', muted: '#616a7a', shade: '#322d28',
      'wax-hi': '#5b7cab', wax: '#2f4c7a', 'wax-lo': '#1a2d4f', 'wax-rim': '#3a5a8a', 'wax-core': '#22385f', 'wax-light': '#eef4ff',
    },
  },
  {
    id: 'arang',
    name: 'Arang & Mutiara',
    note: 'Hitam arang + abu hangat + perak mutiara. Minimalis, editorial, modern.',
    roles: [['Utama', 'base-900', 'Arang'], ['Kedua', 'accent', 'Abu hangat'], ['Aksen', 'metal-bright', 'Mutiara'], ['Kertas', 'paper', 'Putih']],
    c: {
      'base-950': '#121212', 'base-900': '#1b1a19', 'base-800': '#2a2826', 'base-700': '#3b3835',
      accent: '#a89f94', 'accent-soft': '#d9d2c8',
      'metal-dark': '#5c5852', 'metal-deep': '#7c776f', 'metal-mid': '#b3ada4', metal: '#b9b5ae',
      'metal-bright': '#cfcac2', 'metal-soft': '#ddd8cf', 'metal-pale': '#ece8e1', 'metal-light': '#faf8f4',
      'paper-deep': '#c4c0b8', 'paper-lo': '#e2dfd9', paper: '#f3f1ed', 'paper-hi': '#fdfcfa', ivory: '#f9f8f6',
      ink: '#1b1a19', 'ink-soft': '#3a3734', muted: '#6e6a65', shade: '#282623',
      'wax-hi': '#5a5651', wax: '#33302d', 'wax-lo': '#1a1817', 'wax-rim': '#45413d', 'wax-core': '#2a2724', 'wax-light': '#ffffff',
    },
  },
];

PALETTES.push({
  id: 'marun',
  name: 'Marun & Mawar',
  note: 'Marun tua + merah mawar + putih + emas lembut. Hangat, sakral, klasik.',
  roles: [['Utama', 'base-800', 'Marun'], ['Kedua', 'accent', 'Merah mawar'], ['Aksen', 'metal-bright', 'Emas lembut'], ['Kertas', 'paper', 'Putih']],
  c: {
    'base-950': '#1e070c', 'base-900': '#2d0b13', 'base-800': '#4a1221', 'base-700': '#65192d',
    accent: '#d0566e', 'accent-soft': '#f0aebb',
    'metal-dark': '#6e5130', 'metal-deep': '#8f6e43', 'metal-mid': '#c9a76e', metal: '#cfb07f',
    'metal-bright': '#dcbd85', 'metal-soft': '#e9d2a2', 'metal-pale': '#f5e3bf', 'metal-light': '#fdf4e3',
    'paper-deep': '#cdbbb7', 'paper-lo': '#ebe1de', paper: '#f8f4f2', 'paper-hi': '#fffdfc', ivory: '#fdf9f8',
    ink: '#2d0b13', 'ink-soft': '#4d2a31', muted: '#7d6065', shade: '#4a1a20',
    'wax-hi': '#a8384e', wax: '#721b2e', 'wax-lo': '#45101b', 'wax-rim': '#87253c', 'wax-core': '#581526', 'wax-light': '#fff0f2',
    // benang lebih terang + cahaya lebih kuat supaya tidak tenggelam di latar marun
    thread: '#d72844', 'thread-twist': '#ffc2cb', 'thread-glow': '#ff6a80', 'thread-tip': '#fff0f2',
  },
  extra: { 'thread-glow-op': '.3' },
});

PALETTES.push({
  id: 'powder',
  name: 'Zamrud & Powder Blue',
  note: 'Hijau zamrud pekat + biru bedak lembut + emas sampanye. Segar, teduh, elegan.',
  roles: [['Utama', 'base-900', 'Deep Emerald'], ['Kedua', 'accent-soft', 'Powder Blue'], ['Aksen', 'metal-bright', 'Champagne'], ['Kertas', 'paper', 'Biru pucat']],
  c: {
    // Deep Emerald #014224 = base-900 (latar gelap utama)
    'base-950': '#002916', 'base-900': '#014224', 'base-800': '#0a5533', 'base-700': '#176a44',
    // Powder Blue #C1DFE9 = accent-soft (teks/garis di latar gelap) + kertas bernuansa biru
    accent: '#4a8199', 'accent-soft': '#c1dfe9',
    'metal-dark': '#6b5530', 'metal-deep': '#8c7244', 'metal-mid': '#c5a86c', metal: '#ccb27e',
    'metal-bright': '#d9bf86', 'metal-soft': '#e7d3a3', 'metal-pale': '#f3e4c0', 'metal-light': '#fcf5e4',
    'paper-deep': '#9cc3d2', 'paper-lo': '#c1dfe9', paper: '#d8ebf2', 'paper-hi': '#edf6f9', ivory: '#eaf5f9',
    ink: '#012e19', 'ink-soft': '#24433a', muted: '#557069', shade: '#1c3a3f',
    'wax-hi': '#2c8059', wax: '#0b5533', 'wax-lo': '#013019', 'wax-rim': '#13643f', 'wax-core': '#023a20', 'wax-light': '#e9f6fa',
  },
});

const KEY = 'lab-palette';
const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const css = PALETTES.map(({ id, c, extra = {} }) => {
  const lines = Object.entries(c).flatMap(([k, v]) => [`--${k}:${v}`, `--${k}-rgb:${hexRgb(v).join(' ')}`])
    .concat(Object.entries(extra).map(([k, v]) => `--${k}:${v}`));
  return `:root[data-palette="${id}"]{${lines.join(';')}}`;
}).join('\n');

let current = PALETTES[0];

/** Warna palet aktif untuk canvas: `paletteColor('metal-pale')` atau `paletteRgb(...)` → "r,g,b". */
export const paletteColor = (k) => current.c[k];
export const paletteRgb = (k) => hexRgb(current.c[k]).join(',');
export const currentPaletteId = () => current.id;

export function applyPalette(id, save = true) {
  current = PALETTES.find((p) => p.id === id) || PALETTES[0];
  document.documentElement.dataset.palette = current.id;
  if (save) try { localStorage.setItem(KEY, current.id); } catch {}
  window.dispatchEvent(new CustomEvent('palettechange', { detail: current.id }));
}

/** Dipanggil sekali sebelum render: ?palette=id > localStorage > default. */
export function initPalette() {
  const style = document.createElement('style');
  style.id = 'palettes';
  style.textContent = css;
  document.head.appendChild(style);
  let id = new URLSearchParams(location.search).get('palette');
  if (!id) try { id = localStorage.getItem(KEY); } catch {}
  applyPalette(id, false);
}
