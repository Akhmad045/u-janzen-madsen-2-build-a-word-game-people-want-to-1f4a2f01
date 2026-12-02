// The staged screenshot scenes behind ?shot=start|play|shop|end.
// Each one builds a real game state (the same objects the live game uses)
// and hands it to the same renderer, so the frame is what the game really
// looks like — the same seed always gives the same frame.
import { CLUES } from './words.js';
import { makeBag } from './rack.js';

function fixedRack(letters) {
  return letters.split('').map((letter, i) => ({
    id: i + 1,
    letter: letter === '*' ? '*' : letter,
    wild: letter === '*',
  }));
}

/** Set `game` (and `ui`) to the named scene; returns the screen to show. */
export function stageShot(name, game, ui) {
  if (name === 'play') return stagePlay(game, ui);
  if (name === 'shop') return stageShop(game, ui);
  if (name === 'end') return stageEnd(game, ui);
  return stageStart(game, ui);
}

function stageStart(game, ui) {
  game.screen = 'title';
  ui.best = 1250;
  return { screen: 'title' };
}

function stagePlay(game, ui) {
  // Day 2, second customer: an exact order for BRAVE, word half-spelled.
  const brave = CLUES.find((e) => e.w === 'BRAVE');
  game.day = 2;
  game.customer = 2;
  game.screen = 'play';
  game.score = 860;
  game.coins = 128;
  game.ink = 14;
  game.hearts = 3;
  game.streak = 4;
  game.bestStreak = 4;
  game.wordsForged = 5;
  game.bestWord = 'MELODY';
  game.bestValue = 52;
  game.ledger = [
    { word: 'MELODY', value: 52, day: 1 },
    { word: 'TIGER', value: 48, day: 2 },
    { word: 'GARDEN', value: 44, day: 1 },
    { word: 'CALM', value: 30, day: 1 },
  ];
  game.order = {
    type: 'exact',
    title: 'EXACT WORD',
    detail: `“${brave.clue}” — ${brave.w.length} letters`,
    length: brave.w.length,
    answers: ['BRAVE'],
    given: null,
    firstLetter: null,
    reward: brave.w.length,
  };
  game.patienceMax = 65;
  game.patience = 42;
  game.bag = makeBag(game.rand);
  game.rack = fixedRack('BRAVENT');
  game.current = game.rack.slice(0, 4);
  game.wildLetter = {};
  game.feedback = 'One letter to go — the customer asked for “fearless when danger comes”.';
  game.feedbackGood = true;
  game.lastWord = 'TIGER';
  return { screen: 'play' };
}

function stageShop(game, ui) {
  game.day = 2;
  game.screen = 'shop';
  game.score = 1240;
  game.coins = 210;
  game.ink = 18;
  game.hearts = 3;
  game.streak = 0;
  game.wordsForged = 4;
  game.bestWord = 'MELODY';
  game.bestValue = 52;
  game.ledger = [
    { word: 'MELODY', value: 52, day: 2 },
    { word: 'TIGER', value: 48, day: 2 },
    { word: 'GARDEN', value: 44, day: 1 },
    { word: 'CALM', value: 30, day: 1 },
  ];
  game.daySummary = { day: 2, words: 4, best: { word: 'MELODY', value: 52 }, coins: 210 };
  game.levels.rack = 1;
  game.upgrades.rackBonus = 1;
  ui.shopFeedback = 'Bought Wider Rack — your rack now holds 8 tiles.';
  return { screen: 'shop' };
}

function stageEnd(game, ui) {
  game.day = 5;
  game.screen = 'win';
  game.score = 4860;
  game.coins = 340;
  game.ink = 22;
  game.hearts = 2;
  game.streak = 0;
  game.bestStreak = 7;
  game.wordsForged = 20;
  game.bestWord = 'THUNDER';
  game.bestValue = 96;
  game.ledger = [
    { word: 'THUNDER', value: 96, day: 5 },
    { word: 'MELODY', value: 52, day: 4 },
    { word: 'GALAXY', value: 64, day: 5 },
    { word: 'BRAVE', value: 46, day: 3 },
  ];
  ui.best = 4860;
  return { screen: 'win' };
}
