// The letter rack: the bag, the tiles in hand, melting and reforging.
// A tile is { id, letter, wild } — a wild tile (letter '*') stands for any
// letter when it is spelled, and melts for more ink than a plain tile.
import { LETTER_FREQ, LETTER_VALUES, WILD_MELT_INK, reforgeCost } from './config.js';

let nextId = 1;

export function makeBag(rand) {
  const bag = [];
  for (const [letter, freq] of Object.entries(LETTER_FREQ)) {
    for (let i = 0; i < freq; i += 1) bag.push(letter);
  }
  for (let i = bag.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

export function drawTile(rand, bag) {
  if (bag.length === 0) return null;
  return { id: nextId++, letter: bag.pop(), wild: false };
}

export function makeRack(rand, bag, size, wilds) {
  const tiles = [];
  for (let i = 0; i < size; i += 1) {
    const tile = drawTile(rand, bag);
    if (tile) tiles.push(tile);
  }
  for (let i = 0; i < wilds && i < tiles.length; i += 1) {
    tiles[i] = { id: tiles[i].id, letter: '*', wild: true };
  }
  return tiles;
}

/** Can the rack (with wilds) spell `word`? Returns the tiles used, or null. */
export function tilesForWord(tiles, word) {
  const free = tiles.map((t) => ({ ...t, used: false }));
  const used = [];
  for (const letter of word) {
    let found = free.find((t) => !t.used && !t.wild && t.letter === letter);
    if (!found) found = free.find((t) => !t.used && t.wild);
    if (!found) return null;
    found.used = true;
    used.push(found);
  }
  return used;
}

/** Ink a tile melts for: its letter value, or the wild rate. */
export function meltValue(tile) {
  return tile.wild ? WILD_MELT_INK : (LETTER_VALUES[tile.letter] ?? 1);
}

/**
 * Melt `tileId` out of the rack: gain ink, draw a fresh tile in its place.
 * Returns { tiles, ink } or null when the tile is not there.
 */
export function meltTile(rand, bag, tiles, tileId) {
  const index = tiles.findIndex((t) => t.id === tileId);
  if (index === -1) return null;
  const ink = meltValue(tiles[index]);
  const next = [...tiles];
  next.splice(index, 1);
  const fresh = drawTile(rand, bag);
  if (fresh) next.splice(index, 0, fresh);
  return { tiles: next, ink };
}

/**
 * Reforge `tileId` into `letter`: pay ink, the tile becomes that letter.
 * Returns { tiles, cost } or null when the ink is short or the letter is bad.
 */
export function reforgeTile(tiles, tileId, letter, ink, discount) {
  if (!/^[A-Z]$/.test(letter)) return null;
  const cost = Math.max(1, Math.round(reforgeCost(letter) * (discount ? 0.6 : 1)));
  if (ink < cost) return null;
  const index = tiles.findIndex((t) => t.id === tileId);
  if (index === -1) return null;
  const next = [...tiles];
  next[index] = { id: next[index].id, letter, wild: false };
  return { tiles: next, cost };
}

/** Remove the used tiles from the rack and draw replacements. */
export function consumeTiles(rand, bag, tiles, usedIds) {
  const kept = tiles.filter((t) => !usedIds.includes(t.id));
  const next = [...kept];
  while (next.length < tiles.length) {
    const fresh = drawTile(rand, bag);
    if (!fresh) break;
    next.push(fresh);
  }
  return next;
}
