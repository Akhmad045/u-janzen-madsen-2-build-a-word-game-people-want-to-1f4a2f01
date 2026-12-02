// Input: keyboard, wired to the game's actions.
// Typing a letter spells it; Backspace undoes; Enter forges the word;
// Space starts, Esc pauses, 0 mutes. Melt and reforge are mouse actions
// (their buttons), on purpose: M, R and P are ordinary letters, and binding
// them as hotkeys would eat them out of every word a player spells.
export function createInput(hooks) {
  function onKey(event) {
    const game = hooks.getGame();
    if (event.repeat) return;
    const key = event.key;
    if (key === 'Enter') {
      if (game.screen !== 'play') hooks.onStart();
      else hooks.onSubmit();
      return;
    }
    if (key === ' ') {
      event.preventDefault();
      if (game.screen !== 'play') hooks.onStart();
      return;
    }
    if (game.screen !== 'play') return;
    if (key === 'Backspace') { hooks.onBackspace(); return; }
    if (key === 'Escape') { hooks.onPause(); return; }
    if (key === '0') { hooks.onMute(); return; }
    if (/^[a-zA-Z]$/.test(key)) hooks.onType(key.toUpperCase());
  }

  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}
