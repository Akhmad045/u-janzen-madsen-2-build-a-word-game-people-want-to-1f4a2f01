[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Akhmad045/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Akhmad045/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Letterforge — Forge Words, Keep the Shop Alight

A word game for the [make.fun "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

You run a letter-forge shop in a storybook town. Customers arrive with word orders — an exact word from a clue, any word of a kind, a rhyme, an anagram, a word starting with a letter, or a chain word — and you spell the word from your rack of letter tiles to fill the order. But letters here are **forged, not found**: melt a tile you do not need into ink, then reforge ink into exactly the letter you do need. A ★ wild tile counts as any letter. Wrong words cost 8 seconds of a customer's patience; a customer who waits too long storms out and costs a heart.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static server, e.g. `node serve.ts`). No network, no build step, no libraries — vanilla JavaScript and DOM, a hand-written word engine, and procedural WebAudio sounds.

| Action | How | What it does |
| --- | --- | --- |
| Spell | Type letters or click tiles | Build the word in the slots |
| Forge | Enter or the FORGE WORD button | Submit the word against the order |
| Undo | Backspace | Drop the last letter |
| Melt | MELT button, then click a tile | Melt a tile into ink, draw a fresh one |
| Reforge | REFORGE button, click a tile, pick a letter | Turn a tile into the letter you need (costs ink) |
| Pause | Esc | Pause the game |
| Mute | 0 or the speaker button | Silence the forge |

## The rules

- **Orders (6 types):** EXACT (a clue defines one word), ANY WORD OF A KIND (any word of a category + length), STARTS WITH, RHYMES WITH, ANAGRAM (use every letter), CHAIN (start with the last letter of the previous forged word). Each type explains itself on its order card, and every wrong word is answered with the exact reason.
- **The forge:** melt a tile for ink equal to its letter value; reforge ink into any letter at twice its value; wild tiles count as any letter and melt for 5 ink.
- **Customers:** each has a patience timer (75s on day 1, down to 50s by day 5). A wrong word costs 8s; a timeout costs a heart. Three hearts, then the forge goes dark.
- **Combo:** fulfil orders in a row to raise the multiplier to ×5. Fast fulfilment pays a patience tip in coins.
- **Campaign:** 5 days, 4 customers a day, difficulty rising (longer words, more order types, less patience). Between days, the shop sells 5 upgrades — Wider Rack, Cheap Reforge, Wild Tile, Calm Customers, Spare Heart. After day 5 comes the Master Wordwright victory screen, with endless days after it.
- **The ledger:** 483 words across 20 categories, 120 clue words, 12 rhyme groups, 12 anagram sets — every word the forge accepts, with a plain reason when one is refused.

## The code

One job per file, named for what it does, under `game/src/`: `config` (tuning + palette + letter values), `random` (seeded RNG), `words` (the 483-word dictionary), `orders` (order generation + word checking), `rack` (bag, tiles, melt, reforge), `scoring` (word value, combo, tips), `shop` (upgrades), `state` (the run: days, customers, hearts, coins), `render` (DOM screens), `audio` (procedural WebAudio), `input` (keyboard), `shots` (staged screenshot scenes), `main` (boot + loop). The four screenshots are real renders of the game's own code (`?shot=start|play|shop|end&seed=1`), taken with Playwright's bundled Chromium.

Referral: `4g7knchf`
