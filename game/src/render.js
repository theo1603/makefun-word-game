// render.js — paints the game state into the page.
//
// The whole game is DOM: a grid of letter tiles, a HUD, a word bar, and
// three screens (title, play, over). The renderer never changes state — it
// reads the game object and rebuilds the visible bits each frame, so what
// the player sees is always exactly what the rules say.
import { COLS, ROWS } from './config.js';
import { letterAt } from './grid.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, dropIntervalMs, selectedWord } from './game.js';

const $ = (id) => document.getElementById(id);

/** Build the static shell once: HUD, grid, word bar, buttons, screens. */
export function createRenderer() {
  const board = $('board');
  board.innerHTML = '';
  for (let row = ROWS - 1; row >= 0; row--) {
    for (let col = 0; col < COLS; col++) {
      const tile = document.createElement('button');
      tile.className = 'tile';
      tile.dataset.col = String(col);
      tile.dataset.row = String(row);
      tile.type = 'button';
      board.appendChild(tile);
    }
  }
  return { board };
}

function tileEl(board, col, row) {
  return board.querySelector(`[data-col="${col}"][data-row="${row}"]`);
}

/** Paint every visible bit from the current game state. */
export function render(game, renderer, best) {
  const { board } = renderer;
  const playing = game.screen === SCREEN_PLAY;

  $('screen-title').hidden = game.screen !== SCREEN_TITLE;
  $('screen-play').hidden = !playing;
  $('screen-over').hidden = game.screen !== SCREEN_OVER;
  $('best-title').textContent = String(best);

  if (game.screen === SCREEN_TITLE) return;

  // HUD: score, level, storm letter, words spelled, drop countdown.
  $('hud-score').textContent = String(game.score);
  $('hud-level').textContent = String(game.level);
  $('hud-storm').textContent = game.stormLetter;
  $('hud-words').textContent = String(game.wordsSpelled);
  const interval = dropIntervalMs(game);
  $('drop-fill').style.width = `${Math.max(0, Math.min(100, (game.dropTimerMs / interval) * 100))}%`;

  // The well: each tile shows its letter, or sits empty.
  const selected = new Set(game.selection.map((c) => `${c.col},${c.row}`));
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const el = tileEl(board, col, row);
      const letter = letterAt(game.grid, col, row);
      const key = `${col},${row}`;
      el.textContent = letter ?? '';
      el.classList.toggle('empty', letter === null);
      el.classList.toggle('picked', selected.has(key));
      el.classList.toggle('storm', letter === game.stormLetter && letter !== null);
      el.setAttribute('aria-label', letter ? `Letter ${letter}` : 'Empty');
    }
  }

  // Word bar and feedback line.
  const word = selectedWord(game);
  $('word-bar').textContent = word || '— pick touching letters —';
  $('word-bar').classList.toggle('has-word', word.length > 0);
  $('spell-btn').disabled = word.length < 3;
  const msg = $('message');
  msg.textContent = game.message;
  msg.className = `message ${game.messageKind}`;

  // Floating score banner after a spelled word.
  const banner = $('scored');
  if (game.justScored) {
    banner.hidden = false;
    banner.textContent = `+${game.justScored.points}  "${game.justScored.word}"${game.justScored.storm ? '  ★ STORM!' : ''}`;
    banner.classList.toggle('storm', game.justScored.storm);
  } else {
    banner.hidden = true;
  }

  // Words already spelled, newest first.
  const list = $('found-list');
  list.innerHTML = '';
  for (const { word: w, points } of game.foundWords) {
    const li = document.createElement('li');
    li.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = w;
    const s = document.createElement('span');
    s.textContent = `+${points}`;
    li.append(b, s);
    list.appendChild(li);
  }
  $('found-empty').hidden = game.foundWords.length > 0;

  if (game.screen === SCREEN_OVER) {
    $('final-score').textContent = String(game.score);
    $('final-words').textContent = String(game.wordsSpelled);
    $('final-best').textContent = game.bestWord ? `${game.bestWord} (+${game.bestWordScore})` : '—';
    $('final-storm').textContent = String(game.stormUsed);
    $('final-level').textContent = String(game.level);
    $('best-over').textContent = String(best);
  }
}
