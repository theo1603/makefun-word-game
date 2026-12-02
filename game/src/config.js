// config.js — the one place Word Avalanche's tuning lives.
//
// Change a number here and the whole game retunes: grid size, how fast new
// letters rain in, how scoring and the storm letter work, and the best-score
// key the browser remembers between visits.
export const COLS = 7;
export const ROWS = 8;
export const MIN_WORD = 3;
export const MAX_WORD = 8;

// A new letter drops every DROP_MS milliseconds; each level shaves
// DROP_STEP off, down to DROP_MIN_MS. A level is earned every WORDS_PER_LEVEL
// spelled words.
export const DROP_MS = 2600;
export const DROP_STEP = 220;
export const DROP_MIN_MS = 1300;
export const WORDS_PER_LEVEL = 5;

// Score: a word of length L earns L * L * 10 points. Using the storm letter
// adds STORM_BONUS and doubles the word's points; a 6+ letter word earns a
// LONG_WORD_BONUS on top.
export const STORM_BONUS = 50;
export const LONG_WORD_BONUS = 100;
export const LONG_WORD_LEN = 6;

// The storm letter changes every STORM_EVERY spelled words.
export const STORM_EVERY = 4;

export const BEST_KEY = 'word-avalanche-best';
