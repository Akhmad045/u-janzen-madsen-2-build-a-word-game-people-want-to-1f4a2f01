// The game state: one object holds the whole run — the day, the customers,
// the rack, the forge, the coins, the hearts and the ledger of forged words.
// Pure rules live here; rendering lives in render.js.
import {
  CUSTOMERS_PER_DAY, HEARTS, MAX_HEARTS, RACK_SIZE, WRONG_COST,
  patienceForDay,
} from './config.js';
import { createRandom } from './random.js';
import { makeOrder, checkWord } from './orders.js';
import { makeBag, makeRack, tilesForWord, meltTile, reforgeTile, consumeTiles } from './rack.js';
import { settleOrder } from './scoring.js';
import { freshUpgrades, freshLevels, buyUpgrade } from './shop.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_SHOP = 'shop';
export const SCREEN_OVER = 'over';
export const SCREEN_WIN = 'win';

/** A fresh run. `seed` fixes every deal, so shots and tests repeat exactly. */
export function createGame(seed) {
  const rand = createRandom(seed);
  const game = {
    seed,
    rand,
    screen: SCREEN_TITLE,
    day: 1,
    customer: 0,
    hearts: HEARTS,
    score: 0,
    coins: 0,
    ink: 6,
    streak: 0,
    bestStreak: 0,
    wordsForged: 0,
    bestWord: null,
    bestValue: 0,
    ledger: [],
    upgrades: freshUpgrades(),
    levels: freshLevels(),
    bag: [],
    rack: [],
    order: null,
    usedAnswers: new Set(),
    lastWord: '',
    current: [],
    wildLetter: {},
    patience: 0,
    patienceMax: 1,
    feedback: '',
    feedbackGood: false,
    daySummary: null,
    paused: false,
    muted: false,
    over: false,
  };
  return game;
}

/** Begin day `game.day`: fresh bag and rack, first customer. */
export function startDay(game) {
  game.bag = makeBag(game.rand);
  const size = RACK_SIZE + game.upgrades.rackBonus;
  game.rack = makeRack(game.rand, game.bag, size, game.upgrades.wildsPerDay);
  game.customer = 0;
  game.screen = SCREEN_PLAY;
  nextCustomer(game);
}

/** Bring in the next customer (or the shop, when the day's customers are done). */
export function nextCustomer(game) {
  game.customer += 1;
  if (game.customer > CUSTOMERS_PER_DAY) {
    endDay(game);
    return;
  }
  const chainFrom = game.lastWord;
  game.order = makeOrder(game.rand, game.day, game.usedAnswers, chainFrom);
  game.patienceMax = patienceForDay(game.day) + game.upgrades.patienceBonus;
  game.patience = game.patienceMax;
  game.current = [];
  game.wildLetter = {};
  game.feedback = `Customer ${game.customer} of ${CUSTOMERS_PER_DAY} — forge what they ask!`;
  game.feedbackGood = true;
}

/** The word spelled so far, with wild tiles resolved to their chosen letters. */
export function currentWord(game) {
  return game.current
    .map((tile) => (tile.wild ? (game.wildLetter[tile.id] ?? '?') : tile.letter))
    .join('');
}

/** Add a rack tile to the word being spelled. Returns false when it cannot. */
export function addTile(game, tileId) {
  if (game.screen !== SCREEN_PLAY || game.paused) return false;
  const tile = game.rack.find((t) => t.id === tileId);
  if (!tile || game.current.some((t) => t.id === tileId)) return false;
  game.current.push(tile);
  return true;
}

/** Type a letter: use the first free matching tile (a wild when no plain tile fits). */
export function typeLetter(game, letter) {
  if (game.screen !== SCREEN_PLAY || game.paused) return false;
  const used = new Set(game.current.map((t) => t.id));
  let tile = game.rack.find((t) => !used.has(t.id) && !t.wild && t.letter === letter);
  if (!tile) tile = game.rack.find((t) => !used.has(t.id) && t.wild);
  if (!tile) return false;
  game.current.push(tile);
  if (tile.wild) game.wildLetter[tile.id] = letter;
  return true;
}

/** Drop the last letter of the word being spelled. */
export function backspace(game) {
  const tile = game.current.pop();
  if (tile && tile.wild) delete game.wildLetter[tile.id];
  return !!tile;
}

/** Clear the whole word being spelled. */
export function clearWord(game) {
  game.current = [];
  game.wildLetter = {};
}

/** Submit the spelled word against the current order. */
export function submitWord(game) {
  const word = currentWord(game);
  if (word.length === 0) {
    game.feedback = 'Spell a word first — click tiles or type letters.';
    game.feedbackGood = false;
    return { ok: false };
  }
  if (word.includes('?')) {
    game.feedback = 'A ★ wild tile still needs a letter — type one for it.';
    game.feedbackGood = false;
    return { ok: false };
  }
  const used = tilesForWord(game.rack, word);
  if (!used) {
    game.feedback = `You do not hold the letters for “${word}” — melt and reforge!`;
    game.feedbackGood = false;
    game.patience = Math.max(0, game.patience - WRONG_COST);
    return { ok: false };
  }
  const check = checkWord(game.order, word);
  if (!check.ok) {
    game.feedback = check.reason;
    game.feedbackGood = false;
    game.patience = Math.max(0, game.patience - WRONG_COST);
    clearWord(game);
    return { ok: false, reason: check.reason };
  }
  // Fulfilled!
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const settle = settleOrder(word, game.streak, game.patience);
  game.score += settle.points;
  game.coins += settle.coins;
  game.wordsForged += 1;
  game.usedAnswers.add(word);
  game.lastWord = word;
  if (settle.value > game.bestValue) {
    game.bestValue = settle.value;
    game.bestWord = word;
  }
  game.ledger.push({ word, value: settle.value, day: game.day });
  game.rack = consumeTiles(game.rand, game.bag, game.rack, used.map((t) => t.id));
  clearWord(game);
  nextCustomer(game);
  // Set after nextCustomer: the next customer's greeting must not bury the news.
  game.feedback = `FORGED! “${word}” — +${settle.points} pts, +${settle.coins} coins (×${settle.multiplier} combo, +${settle.tip} tip)`;
  game.feedbackGood = true;
  return { ok: true, settle };
}

/** Melt a rack tile into ink. */
export function melt(game, tileId) {
  if (game.screen !== SCREEN_PLAY || game.paused) return null;
  if (game.current.some((t) => t.id === tileId)) return null;
  const res = meltTile(game.rand, game.bag, game.rack, tileId);
  if (!res) return null;
  game.rack = res.tiles;
  game.ink += res.ink;
  game.feedback = `Melted a tile — +${res.ink} ink (now ${game.ink}).`;
  game.feedbackGood = true;
  return res;
}

/** Reforge a rack tile into a chosen letter, spending ink. */
export function reforge(game, tileId, letter) {
  if (game.screen !== SCREEN_PLAY || game.paused) return null;
  if (game.current.some((t) => t.id === tileId)) return null;
  const res = reforgeTile(game.rack, tileId, letter, game.ink, game.upgrades.reforgeDiscount);
  if (!res) {
    game.feedback = 'Not enough ink to reforge that letter — melt a tile first.';
    game.feedbackGood = false;
    return null;
  }
  game.rack = res.tiles;
  game.ink -= res.cost;
  game.feedback = `Reforged into ${letter} — −${res.cost} ink (now ${game.ink}).`;
  game.feedbackGood = true;
  return res;
}

/** One tick of the clock (dt seconds): the customer's patience runs down. */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY || game.paused) return;
  game.patience = Math.max(0, game.patience - dt);
  if (game.patience <= 0) {
    game.hearts -= 1;
    game.streak = 0;
    if (game.hearts <= 0) {
      game.over = true;
      game.screen = SCREEN_OVER;
      game.feedback = 'The last heart is gone — the forge goes dark.';
    } else {
      game.feedback = `The customer stormed out! −1 heart (${game.hearts} left).`;
      game.feedbackGood = false;
      nextCustomer(game);
    }
  }
}

/** The day's customers are done: summary, then the shop. */
export function endDay(game) {
  const dayWords = game.ledger.filter((e) => e.day === game.day);
  const dayBest = dayWords.reduce((best, e) => (e.value > (best?.value ?? 0) ? e : best), null);
  game.daySummary = {
    day: game.day,
    words: dayWords.length,
    best: dayBest,
    coins: game.coins,
  };
  if (game.day >= 5 && !game.over) {
    game.screen = SCREEN_WIN;
    return;
  }
  game.screen = SCREEN_SHOP;
}

/** Leave the shop and begin the next day. */
export function beginNextDay(game) {
  game.day += 1;
  startDay(game);
}

/** Buy a shop upgrade; returns the shop's verdict. */
export function buy(game, id) {
  const res = buyUpgrade(game, id);
  if (res.ok && id === 'heart') game.hearts = Math.min(MAX_HEARTS, game.hearts + 1);
  return res;
}

/** Start a fresh run from the title screen. */
export function startRun(game) {
  const seed = game.seed;
  const fresh = createGame(seed);
  Object.assign(game, fresh);
  game.screen = SCREEN_PLAY;
  startDay(game);
}
