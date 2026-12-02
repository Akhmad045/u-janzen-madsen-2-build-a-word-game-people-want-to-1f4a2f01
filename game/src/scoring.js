// Scoring: what a forged word is worth, in points and in coins.
// Points are the score; coins are spendable in the shop. A fulfilled order
// pays its word value in coins, plus a tip for the patience still left;
// points multiply the word value by the combo.
import { LETTER_VALUES, comboMultiplier } from './config.js';

/** The bare value of a word: its letters' values, plus 2 per letter past 3. */
export function wordValue(word) {
  let total = 0;
  for (const letter of word) total += LETTER_VALUES[letter] ?? 1;
  total += Math.max(0, word.length - 3) * 2;
  return total;
}

/** The tip in coins for fulfilling with `patienceLeft` seconds to spare. */
export function patienceTip(patienceLeft) {
  return Math.max(0, Math.min(25, Math.floor(patienceLeft)));
}

/**
 * Settle a fulfilled order: { points, coins, value, tip, multiplier }.
 * `streak` is the fulfil streak AFTER this order (1 for the first in a row).
 */
export function settleOrder(word, streak, patienceLeft) {
  const value = wordValue(word);
  const multiplier = comboMultiplier(streak);
  const tip = patienceTip(patienceLeft);
  return {
    value,
    tip,
    multiplier,
    points: value * multiplier + tip * 2,
    coins: value + tip,
  };
}
