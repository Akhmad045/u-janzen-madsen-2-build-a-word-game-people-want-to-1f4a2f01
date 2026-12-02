// Every tuning number, colour and letter value in one place.
// The stage is a fixed 1280x720 area; CSS scales it to the window.
export const STAGE = { width: 1280, height: 720 };

/** Seconds of patience a customer starts with, by day (day 1 .. day 5+). */
export const PATIENCE_BY_DAY = [75, 65, 60, 55, 50];

/** Customers per day. */
export const CUSTOMERS_PER_DAY = 4;

/** Hearts (lives) at the start; a timeout costs one. */
export const HEARTS = 3;
export const MAX_HEARTS = 5;

/** Rack size at the start; upgrades add slots. */
export const RACK_SIZE = 7;
export const MAX_RACK = 9;

/** Patience lost on a wrong word, in seconds. */
export const WRONG_COST = 8;

/** Ink a wild tile melts for. */
export const WILD_MELT_INK = 5;

/** Letter values (Scrabble-like): what a letter scores and melts for. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

/** How often each letter appears in the bag (English frequency, x10). */
export const LETTER_FREQ = {
  A: 82, B: 15, C: 28, D: 43, E: 127, F: 22, G: 20, H: 61, I: 70, J: 2,
  K: 8, L: 40, M: 24, N: 67, O: 75, P: 19, Q: 1, R: 60, S: 63, T: 91,
  U: 28, V: 10, W: 24, X: 2, Y: 20, Z: 1,
};

/** Ink to reforge a letter of a given value: value x 2, at least 2. */
export function reforgeCost(letter) {
  return Math.max(2, (LETTER_VALUES[letter] ?? 1) * 2);
}

/** Combo multiplier from the current fulfil streak: x1, then +1 every 2 streak. */
export function comboMultiplier(streak) {
  return Math.min(5, 1 + Math.floor(streak / 2));
}

/** Word lengths allowed per day: [min, max]. */
export function lengthRangeForDay(day) {
  if (day <= 1) return [3, 4];
  if (day === 2) return [4, 5];
  if (day === 3) return [4, 6];
  if (day === 4) return [5, 6];
  return [5, 7];
}

/** Which order types are unlocked by day. */
export function typesForDay(day) {
  if (day <= 1) return ['exact', 'kind'];
  if (day === 2) return ['exact', 'kind', 'starts'];
  if (day === 3) return ['exact', 'kind', 'starts', 'rhyme'];
  if (day === 4) return ['exact', 'kind', 'starts', 'rhyme', 'anagram'];
  return ['exact', 'kind', 'starts', 'rhyme', 'anagram', 'chain'];
}

/** Patience for a customer on a given day (seconds). */
export function patienceForDay(day) {
  return PATIENCE_BY_DAY[Math.min(day, 5) - 1];
}

export const PALETTE = {
  backdrop: '#1a120b',
  panel: '#2b1d12',
  panelEdge: '#6b4a26',
  parchment: '#f7e8c8',
  parchmentDim: '#e8d5a8',
  ink: '#2a1a0e',
  muted: '#b99f78',
  gold: '#f2c94c',
  ember: '#ff7a3c',
  green: '#7bc96f',
  red: '#e5534b',
  blue: '#6fc3e8',
  violet: '#b48ce8',
  tile: '#f3e2b8',
  tileUsed: '#6b5636',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'letterforge.best';
