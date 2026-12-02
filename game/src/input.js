// input.js — keyboard and mouse, translated into game actions.
//
// One job: listen, and call back. Enter spells the word, Escape clears the
// selection, Backspace undoes the last picked tile, P pauses, and any letter
// key starts... nothing — words are built by tapping tiles, never by typing.
// Clicks on tiles and buttons go through the same callbacks.
export const ACTION_CONFIRM = 'confirm';
export const ACTION_CLEAR = 'clear';
export const ACTION_UNDO = 'undo';
export const ACTION_PAUSE = 'pause';

/**
 * Wire up the page's keys and clicks.
 * `on` receives ('tile', col, row), ('spell'), ('start'), ('again'),
 * ('howto') or ('back') — the main loop decides what each means.
 */
export function createInput(on) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { on('spell'); event.preventDefault(); }
    else if (event.key === 'Escape') { on('clear'); }
    else if (event.key === 'Backspace') { on('undo'); event.preventDefault(); }
    else if (event.key === 'p' || event.key === 'P') { on('pause'); }
  });

  document.getElementById('board').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile || tile.classList.contains('empty')) return;
    on('tile', Number(tile.dataset.col), Number(tile.dataset.row));
  });
  document.getElementById('spell-btn').addEventListener('click', () => on('spell'));
  document.getElementById('clear-btn').addEventListener('click', () => on('clear'));
  document.getElementById('start-btn').addEventListener('click', () => on('start'));
  document.getElementById('again-btn').addEventListener('click', () => on('again'));
  document.getElementById('howto-btn').addEventListener('click', () => on('howto'));
  document.getElementById('back-btn').addEventListener('click', () => on('back'));
}
