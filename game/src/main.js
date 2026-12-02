// main.js — boot and the one loop.
//
// Reads the URL (?seed=N, ?shot=start|play|spell|end), builds the game,
// wires input to the rules, and paints every frame. The clock advances in
// fixed 1/60 s steps so the letter rain falls at the same speed on any
// machine. A staged screenshot (?shot=) paints once and stops.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import {
  SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, clearSelection, createGame,
  pickTile, selectedWord, startRound, submitWord, tick,
} from './game.js';
import { createInput } from './input.js';
import { createRenderer, render } from './render.js';
import { stageShot } from './shots.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const rand = createRandom(seed);

const game = createGame(rand);
const renderer = createRenderer();
let best = readBest();
let paused = false;
let last = performance.now();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest() {
  if (game.score <= best) return;
  best = game.score;
  try {
    window.localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Private mode or no storage: the best score just does not persist.
  }
}

/** Every button and key, in one place: what the player asked the game to do. */
function handle(action, col, row) {
  if (action === 'start' || action === 'again') {
    startRound(game);
    paused = false;
  } else if (action === 'howto') {
    document.getElementById('howto').hidden = false;
  } else if (action === 'back') {
    document.getElementById('howto').hidden = true;
  } else if (action === 'pause') {
    if (game.screen === SCREEN_PLAY) paused = !paused;
  } else if (action === 'tile' && !paused) {
    const result = pickTile(game, col, row);
    if (result === 'far') {
      game.message = 'Tiles must touch — pick one next to the last letter.';
      game.messageKind = 'bad';
    } else if (result === 'full') {
      game.message = 'That is already 8 letters — press ENTER to spell it!';
      game.messageKind = 'bad';
    }
  } else if (action === 'spell' && !paused) {
    if (game.screen === SCREEN_PLAY) {
      const result = submitWord(game);
      if (result.ok) saveBest();
    }
  } else if (action === 'clear' && !paused) {
    clearSelection(game);
    game.message = 'Selection cleared.';
    game.messageKind = '';
  } else if (action === 'undo' && !paused) {
    game.selection = game.selection.slice(0, -1);
    game.word = selectedWord(game);
  }
}

createInput(handle);

if (shot && stageShot(game, shot)) {
  render(game, renderer, best);
  window.__shotReady = true;
} else {
  const status = document.getElementById('status');
  const loop = (now) => {
    const elapsed = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    if (!paused) {
      let left = elapsed;
      while (left > 0) {
        const step = Math.min(STEP, left);
        tick(game, step * 1000);
        left -= step;
      }
      if (game.screen === SCREEN_OVER) saveBest();
    }
    render(game, renderer, best);
    status.textContent = game.screen === SCREEN_TITLE
      ? 'Word Avalanche. Press Start to play.'
      : game.screen === SCREEN_PLAY
        ? `Score ${game.score}. Word: ${game.word || 'none'}. ${game.message}`
        : `Game over. Score ${game.score}.`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
