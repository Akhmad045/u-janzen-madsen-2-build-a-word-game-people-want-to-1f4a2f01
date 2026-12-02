// Boot and the one loop: input is read on every event, the clock ticks in
// requestAnimationFrame, and the renderer repaints whenever the state changes.
// ?seed=N fixes every deal. ?shot=start|play|shop|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createGame, startRun, submitWord, addTile, typeLetter, backspace,
  clearWord, melt, reforge, tick, buy, beginNextDay, currentWord } from './state.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';
import { render, tickUI } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const screen = document.getElementById('screen');
const status = document.getElementById('status');
const stage = document.getElementById('stage');

function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

const game = createGame(seed);
const audio = createAudio();
const ui = {
  selectedTileId: null,
  meltMode: false,
  reforgeMode: false,
  wildMode: false,
  pendingWildId: null,
  shopFeedback: '',
  best: readBest(),
  dirty: true,
};

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off: the best score then lasts this visit only.
  }
}

function announce(message) {
  status.textContent = message;
}

function refresh() {
  render(game, ui, screen);
  ui.dirty = false;
}

function maybeSaveBest() {
  if ((game.screen === 'over' || game.screen === 'win') && game.score > ui.best) {
    ui.best = game.score;
    saveBest(game.score);
  }
}

function doStart() {
  audio.click();
  startRun(game);
  ui.selectedTileId = null;
  ui.meltMode = false;
  ui.reforgeMode = false;
  ui.wildMode = false;
  ui.shopFeedback = '';
  announce(`Day 1. ${game.order ? game.order.detail : ''}`);
  refresh();
}

/** The one primary action for Enter/Space on a non-play screen: start a run
 * from the title or game-over screens, but open the next day from the shop
 * or the victory screen — never restart a run by accident. */
function primaryAction() {
  if (game.screen === 'shop' || game.screen === 'win') {
    audio.click();
    beginNextDay(game);
    ui.shopFeedback = '';
    announce(`Day ${game.day}.`);
    refresh();
    return;
  }
  doStart();
}

function doSubmit() {
  const res = submitWord(game);
  if (res.ok) {
    audio.fanfare();
    setTimeout(() => audio.coin(), 250);
    announce(game.feedback);
  } else {
    audio.wrong();
  }
  ui.selectedTileId = null;
  ui.meltMode = false;
  ui.reforgeMode = false;
  maybeSaveBest();
  refresh();
}

function onTileClick(tileId) {
  const tile = game.rack.find((t) => t.id === tileId);
  if (!tile) return;
  if (ui.meltMode) {
    const res = melt(game, tileId);
    if (res) audio.melt();
    ui.meltMode = false;
    refresh();
    return;
  }
  if (ui.reforgeMode) {
    ui.selectedTileId = tileId;
    announce(`Reforge: pick a letter for this tile — cost in ink under each letter.`);
    refresh();
    return;
  }
  if (tile.wild) {
    ui.wildMode = true;
    ui.pendingWildId = tileId;
    announce('A wild tile! Pick the letter it stands for.');
    refresh();
    return;
  }
  if (addTile(game, tileId)) {
    audio.click();
    refresh();
  }
}

function onLetterPick(letter) {
  if (ui.wildMode && ui.pendingWildId !== null) {
    const tileId = ui.pendingWildId;
    ui.wildMode = false;
    ui.pendingWildId = null;
    if (addTile(game, tileId)) {
      game.wildLetter[tileId] = letter;
      audio.click();
    }
    refresh();
    return;
  }
  if (ui.reforgeMode && ui.selectedTileId !== null) {
    const res = reforge(game, ui.selectedTileId, letter);
    if (res) audio.clang();
    ui.reforgeMode = false;
    ui.selectedTileId = null;
    refresh();
  }
}

screen.addEventListener('click', (event) => {
  const tileEl = event.target.closest('[data-tile]');
  if (tileEl) {
    onTileClick(Number(tileEl.dataset.tile));
    return;
  }
  const letterEl = event.target.closest('[data-letter]');
  if (letterEl) {
    onLetterPick(letterEl.dataset.letter);
    return;
  }
  const buyEl = event.target.closest('[data-upgrade]');
  if (buyEl) {
    const res = buy(game, buyEl.dataset.upgrade);
    if (res.ok) {
      audio.coin();
      ui.shopFeedback = `Bought ${res.def.name} — ${res.def.desc}.`;
    } else {
      ui.shopFeedback = res.reason;
      audio.wrong();
    }
    refresh();
    return;
  }
  const actionEl = event.target.closest('[data-action]');
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  if (action === 'start') doStart();
  else if (action === 'continue' || action === 'next-day') {
    audio.click();
    beginNextDay(game);
    ui.shopFeedback = '';
    announce(`Day ${game.day}.`);
    refresh();
  } else if (action === 'submit') doSubmit();
  else if (action === 'clear') { clearWord(game); refresh(); }
  else if (action === 'melt-mode') {
    ui.meltMode = !ui.meltMode;
    ui.reforgeMode = false;
    ui.selectedTileId = null;
    audio.click();
    refresh();
  } else if (action === 'reforge-mode') {
    ui.reforgeMode = !ui.reforgeMode;
    ui.meltMode = false;
    audio.click();
    refresh();
  } else if (action === 'mute') {
    game.muted = !game.muted;
    audio.setMuted(game.muted);
    refresh();
  }
});

createInput({
  getGame: () => game,
  onStart: primaryAction,
  onSubmit: doSubmit,
  onBackspace: () => { backspace(game); refresh(); },
  onType: (letter) => { if (typeLetter(game, letter)) { audio.click(); refresh(); } },
  onPause: () => {
    if (game.screen === 'play') {
      game.paused = !game.paused;
      refresh();
    }
  },
  onMute: () => {
    game.muted = !game.muted;
    audio.setMuted(game.muted);
    refresh();
  },
});

window.__game = game;
window.__ui = ui;
window.__refresh = refresh;

if (shot) {
  stageShot(shot, game, ui);
  maybeSaveBest();
  let painted = 0;
  (function paint() {
    render(game, ui, screen);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }());
} else {
  refresh();
  let last = performance.now();
  let lastWord = '';
  let lastScreen = game.screen;
  let lastFeedback = game.feedback;
  function loop(now) {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    const before = game.patience;
    tick(game, dt);
    if (game.screen !== lastScreen || game.feedback !== lastFeedback || currentWord(game) !== lastWord) {
      lastScreen = game.screen;
      lastFeedback = game.feedback;
      lastWord = currentWord(game);
      maybeSaveBest();
      refresh();
    } else if (game.screen === 'play') {
      tickUI(game);
      if (game.patience <= 10 && Math.ceil(before) !== Math.ceil(game.patience)) audio.tick();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
