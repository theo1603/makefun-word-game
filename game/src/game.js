// game.js — the rules of Word Avalanche, as pure state.
//
// A game is: a well of falling letters, a current selection of adjacent
// tiles, a score, a level, and a storm letter. This module owns the rules —
// what counts as a word, what a word scores, when the level rises, when the
// game ends — and nothing about the screen. The renderer paints whatever
// this state holds, so a screenshot can stage any moment by staging state.
import {
  COLS, DROP_MS, DROP_STEP, DROP_MIN_MS, LONG_WORD_BONUS, LONG_WORD_LEN,
  MIN_WORD, MAX_WORD, STORM_BONUS, STORM_EVERY, WORDS_PER_LEVEL,
} from './config.js';
import { clearCells, createGrid, dropLetter, isBuried, letterAt } from './grid.js';
import { isWord, randomLetter } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** A fresh game: an empty well, no selection, a storm letter to chase. */
export function createGame(rand) {
  return {
    rand,
    screen: SCREEN_TITLE,
    grid: createGrid(),
    selection: [], // [{col, row}] in the order the player picked them
    word: '',
    score: 0,
    wordsSpelled: 0,
    level: 1,
    stormLetter: randomLetter(rand),
    stormUsed: 0,
    bestWord: '',
    bestWordScore: 0,
    foundWords: [], // newest first: {word, points}
    message: '',
    messageKind: '', // '' | 'good' | 'bad' | 'storm'
    dropInMs: DROP_MS,
    dropTimerMs: DROP_MS,
    justScored: null, // {word, points, storm} shown as a floating banner
    over: false,
  };
}

/** How long until the next letter rains in at this game's level. */
export function dropIntervalMs(game) {
  return Math.max(DROP_MIN_MS, DROP_MS - (game.level - 1) * DROP_STEP);
}

/** The word spelled by the current selection, as the player sees it. */
export function selectedWord(game) {
  return game.selection
    .map(({ col, row }) => letterAt(game.grid, col, row) ?? '')
    .join('');
}

/** Two cells are neighbours when they touch, even diagonally. */
export function isAdjacent(a, b) {
  return Math.abs(a.col - b.col) <= 1 && Math.abs(a.row - b.row) <= 1 &&
    !(a.col === b.col && a.row === b.row);
}

/**
 * Try to add a tile to the selection. Returns 'ok', 'taken' (already picked),
 * 'far' (not next to the last picked tile), or 'full' (word at max length).
 */
export function pickTile(game, col, row) {
  if (game.screen !== SCREEN_PLAY || game.over) return 'done';
  if (letterAt(game.grid, col, row) === null) return 'empty';
  const picked = game.selection.findIndex((c) => c.col === col && c.row === row);
  if (picked >= 0) {
    // Tapping the last picked tile undoes it; tapping an earlier one rewinds.
    game.selection = game.selection.slice(0, picked);
    game.word = selectedWord(game);
    return 'ok';
  }
  if (game.selection.length >= MAX_WORD) return 'full';
  const last = game.selection[game.selection.length - 1];
  if (last && !isAdjacent(last, { col, row })) return 'far';
  game.selection.push({ col, row });
  game.word = selectedWord(game);
  return 'ok';
}

/** Clear the current selection without spelling anything. */
export function clearSelection(game) {
  game.selection = [];
  game.word = '';
}

/** Points for a word: length squared times ten, storm and long-word bonuses. */
export function scoreWord(word, stormLetter) {
  const base = word.length * word.length * 10;
  const usesStorm = word.includes(stormLetter);
  let points = usesStorm ? base * 2 + STORM_BONUS : base;
  if (word.length >= LONG_WORD_LEN) points += LONG_WORD_BONUS;
  return { points, usesStorm };
}

/**
 * Submit the current selection as a word.
 * Returns {ok, word, points, reason}: ok when the word was spelled, with a
 * reason ('short' | 'not-a-word') when it was not.
 */
export function submitWord(game) {
  const word = game.word;
  if (word.length < MIN_WORD) {
    game.message = word.length === 0
      ? 'Pick letters first — tap tiles that touch each other.'
      : `"${word}" is too short. Words need at least ${MIN_WORD} letters.`;
    game.messageKind = 'bad';
    return { ok: false, word, points: 0, reason: 'short' };
  }
  if (!isWord(word)) {
    game.message = `"${word}" is not in the word list. Try another path!`;
    game.messageKind = 'bad';
    return { ok: false, word, points: 0, reason: 'not-a-word' };
  }
  const { points, usesStorm } = scoreWord(word, game.stormLetter);
  clearCells(game.grid, game.selection);
  game.score += points;
  game.wordsSpelled += 1;
  if (usesStorm) game.stormUsed += 1;
  if (points > game.bestWordScore) {
    game.bestWord = word;
    game.bestWordScore = points;
  }
  game.foundWords.unshift({ word, points });
  game.foundWords = game.foundWords.slice(0, 8);
  game.justScored = { word, points, storm: usesStorm };
  game.message = usesStorm
    ? `STORM WORD! "${word}" used the storm letter ${game.stormLetter} — +${points}!`
    : `"${word}" — +${points} points!`;
  game.messageKind = usesStorm ? 'storm' : 'good';
  clearSelection(game);
  if (game.wordsSpelled % STORM_EVERY === 0) {
    game.stormLetter = randomLetter(game.rand);
  }
  const level = 1 + Math.floor(game.wordsSpelled / WORDS_PER_LEVEL);
  if (level !== game.level) {
    game.level = level;
    game.message += ` Level ${level} — letters fall faster!`;
  }
  return { ok: true, word, points, reason: '' };
}

/** Advance the clock: rain letters in, and end the game when the well fills. */
export function tick(game, elapsedMs) {
  if (game.screen !== SCREEN_PLAY || game.over) return;
  game.dropTimerMs -= elapsedMs;
  if (game.dropTimerMs <= 0) {
    dropLetter(game.grid, game.rand);
    game.dropTimerMs = dropIntervalMs(game);
  }
  if (isBuried(game.grid)) {
    game.over = true;
    game.screen = SCREEN_OVER;
    clearSelection(game);
  }
}

/** Start a fresh round from the title screen, seeding the well a little. */
export function startRound(game) {
  game.grid = createGrid();
  for (let i = 0; i < 14; i++) dropLetter(game.grid, game.rand);
  game.selection = [];
  game.word = '';
  game.score = 0;
  game.wordsSpelled = 0;
  game.level = 1;
  game.stormLetter = randomLetter(game.rand);
  game.stormUsed = 0;
  game.bestWord = '';
  game.bestWordScore = 0;
  game.foundWords = [];
  game.message = 'Spell a word from touching letters — then press ENTER!';
  game.messageKind = '';
  game.justScored = null;
  game.dropTimerMs = dropIntervalMs(game);
  game.over = false;
  game.screen = SCREEN_PLAY;
}
