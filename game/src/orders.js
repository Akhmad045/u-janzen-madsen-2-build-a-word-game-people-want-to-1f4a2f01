// Orders: what each customer asks for, and whether a spelled word fills it.
// Six order types, each with its own rule and its own feedback, so the player
// always knows exactly why a word was accepted or turned away.
import { lengthRangeForDay, typesForDay } from './config.js';
import { CLUES, KINDS, RHYMES, ANAGRAMS, isWord, wordsOfCategory, wordsStartingWith } from './words.js';
import { pick, shuffle } from './random.js';

/**
 * Make one order for `day`, using `rand`. `usedAnswers` is a Set of words
 * already ordered this run, so customers rarely repeat a word.
 * An order: { type, title, detail, length, answers, given, firstLetter }
 * - type: 'exact' | 'kind' | 'starts' | 'rhyme' | 'anagram' | 'chain'
 * - answers: the words that fill it (null when any word of a rule fills it)
 * - given: letters shown to the player (anagram only)
 * - firstLetter: required first letter (starts / chain only)
 */
export function makeOrder(rand, day, usedAnswers, chainFrom) {
  const types = typesForDay(day);
  const [minLen, maxLen] = lengthRangeForDay(day);
  const type = pick(rand, types);
  if (type === 'exact') return makeExact(rand, minLen, maxLen, usedAnswers);
  if (type === 'kind') return makeKind(rand, minLen, maxLen);
  if (type === 'starts') return makeStarts(rand, minLen, maxLen);
  if (type === 'rhyme') return makeRhyme(rand);
  if (type === 'anagram') return makeAnagram(rand, usedAnswers);
  return makeChain(rand, minLen, maxLen, chainFrom);
}

function inRange(entry, minLen, maxLen, usedAnswers) {
  return entry.w.length >= minLen && entry.w.length <= maxLen && !usedAnswers.has(entry.w);
}

function makeExact(rand, minLen, maxLen, usedAnswers) {
  const pool = CLUES.filter((e) => inRange(e, minLen, maxLen, usedAnswers));
  const entry = pool.length > 0 ? pick(rand, pool) : pick(rand, CLUES);
  return {
    type: 'exact',
    title: 'EXACT WORD',
    detail: `“${entry.clue}” — ${entry.w.length} letters`,
    length: entry.w.length,
    answers: [entry.w],
    given: null,
    firstLetter: null,
    reward: entry.w.length,
  };
}

function makeKind(rand, minLen, maxLen) {
  const cats = Object.keys(KINDS);
  const cat = pick(rand, cats);
  const pool = wordsOfCategory(cat).filter((w) => w.length >= minLen && w.length <= maxLen);
  const length = pool.length > 0 ? pick(rand, pool).length : minLen;
  return {
    type: 'kind',
    title: 'ANY WORD OF A KIND',
    detail: `any ${length}-letter ${cat} — e.g. ${sampleWord(cat, length)}`,
    length,
    answers: null,
    category: cat,
    given: null,
    firstLetter: null,
    reward: length,
  };
}

function sampleWord(cat, length) {
  const pool = wordsOfCategory(cat).filter((w) => w.length === length);
  return pool.length > 0 ? pool[0] : wordsOfCategory(cat)[0];
}

function makeStarts(rand, minLen, maxLen) {
  const letters = 'BCDFGHLMPRSTW';
  const firstLetter = pick(rand, [...letters]);
  const length = minLen + Math.floor(rand() * (maxLen - minLen + 1));
  const examples = wordsStartingWith(firstLetter, length).filter((w) => w.length === length);
  const hint = examples.length > 0 ? ` — e.g. ${examples[0][0]}${'·'.repeat(length - 1)}` : '';
  return {
    type: 'starts',
    title: 'STARTS WITH',
    detail: `any ${length}-letter word starting with ${firstLetter}${hint}`,
    length,
    answers: null,
    given: null,
    firstLetter,
    reward: length,
  };
}

function makeRhyme(rand) {
  const group = pick(rand, RHYMES);
  return {
    type: 'rhyme',
    title: 'RHYMES WITH',
    detail: `a word that rhymes with ${group.word} — ${group.mates.length} in the ledger`,
    length: 0,
    answers: group.mates,
    given: null,
    firstLetter: null,
    rhymeWord: group.word,
    reward: 5,
  };
}

function makeAnagram(rand, usedAnswers) {
  const pool = ANAGRAMS.filter((s) => !s.answers.every((a) => usedAnswers.has(a)));
  const set = pool.length > 0 ? pick(rand, pool) : pick(rand, ANAGRAMS);
  const letters = shuffle(rand, [...set.letters]);
  return {
    type: 'anagram',
    title: 'ANAGRAM — USE EVERY LETTER',
    detail: `unscramble ${letters.join(' · ')} — ${set.letters.length} letters, no leftovers`,
    length: set.letters.length,
    answers: set.answers,
    given: letters.join(''),
    firstLetter: null,
    reward: set.letters.length + 2,
  };
}

function makeChain(rand, minLen, maxLen, chainFrom) {
  const firstLetter = chainFrom && chainFrom.length > 0 ? chainFrom[chainFrom.length - 1] : pick(rand, [...'BCDFGHLMPRSTW']);
  const length = minLen + Math.floor(rand() * (maxLen - minLen + 1));
  return {
    type: 'chain',
    title: 'CHAIN WORD',
    detail: `any ${length}-letter word starting with ${firstLetter} — it must follow the last forged word`,
    length,
    answers: null,
    given: null,
    firstLetter,
    reward: length + 1,
  };
}

/**
 * Check a spelled `word` against `order`.
 * Returns { ok: true } or { ok: false, reason } with a plain-English reason
 * the game shows the player at once.
 */
export function checkWord(order, word) {
  if (!isWord(word)) {
    return { ok: false, reason: `“${word}” is not in the ledger — no such word.` };
  }
  if (order.type === 'exact') {
    if (order.answers.includes(word)) return { ok: true };
    return { ok: false, reason: `Right word-shape, wrong meaning — the customer asked for “${order.detail}”.` };
  }
  if (order.type === 'kind') {
    if (word.length !== order.length) return { ok: false, reason: `That is a ${word.length}-letter word — the order asks for ${order.length} letters.` };
    if (!wordsOfCategory(order.category).includes(word)) return { ok: false, reason: `“${word}” is no ${order.category} — try a ${order.category} word.` };
    return { ok: true };
  }
  if (order.type === 'starts') {
    if (word.length !== order.length) return { ok: false, reason: `That is a ${word.length}-letter word — the order asks for ${order.length} letters.` };
    if (!word.startsWith(order.firstLetter)) return { ok: false, reason: `It must start with ${order.firstLetter}.` };
    return { ok: true };
  }
  if (order.type === 'rhyme') {
    if (order.answers.includes(word)) return { ok: true };
    return { ok: false, reason: `“${word}” does not rhyme with ${order.rhymeWord}.` };
  }
  if (order.type === 'anagram') {
    if (word.length !== order.length) return { ok: false, reason: `Use EVERY letter — ${order.length} letters, none left over.` };
    if (order.answers.includes(word)) return { ok: true };
    return { ok: false, reason: `Those letters make another word — try a different arrangement.` };
  }
  if (order.type === 'chain') {
    if (word.length !== order.length) return { ok: false, reason: `That is a ${word.length}-letter word — the order asks for ${order.length} letters.` };
    if (!word.startsWith(order.firstLetter)) return { ok: false, reason: `A chain word must start with ${order.firstLetter}.` };
    return { ok: true };
  }
  return { ok: false, reason: 'Unknown order.' };
}
