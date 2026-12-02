// shots.js — stages a scene for a screenshot.
//
// ?shot=start|play|spell|end (with &seed=N) paints one fixed moment instead
// of running the live loop, then sets window.__shotReady so the screenshot
// tool knows the frame is done. Real players never see these paths: they
// only run when the URL carries ?shot=.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, startRound, submitWord } from './game.js';
import { fillFromColumns } from './grid.js';

// A board that reads at a glance: real words sit on it, waiting to be found.
const PLAY_COLUMNS = [
  'WORDPLA', // col 0: W O R D P L A
  'AVALANC', // col 1
  'LETTERS', // col 2
  'GAMETOP', // col 3
  'STORMYX', // col 4
  'QUIZJAB', // col 5
  'FUNZEBK', // col 6
];

/** Stage the requested scene on `game` and return true when staged. */
export function stageShot(game, shot) {
  if (shot === 'start') {
    game.screen = SCREEN_TITLE;
    return true;
  }
  if (shot === 'play' || shot === 'spell') {
    startRound(game);
    fillFromColumns(game.grid, PLAY_COLUMNS);
    game.score = 340;
    game.wordsSpelled = 6;
    game.level = 2;
    game.stormLetter = 'A';
    game.stormUsed = 2;
    game.bestWord = 'LETTER';
    game.bestWordScore = 360;
    game.foundWords = [
      { word: 'LETTER', points: 360 },
      { word: 'GAME', points: 160 },
      { word: 'TOP', points: 90 },
    ];
    game.message = 'Storm letter is A — words using A score double!';
    game.messageKind = 'storm';
    game.screen = SCREEN_PLAY;
    if (shot === 'spell') {
      // Select W-O-R-D up column 0 (bottom-first: W row 0, O row 1, R row 2,
      // D row 3), then spell it for real so the banner and score show.
      game.selection = [
        { col: 0, row: 0 }, { col: 0, row: 1 }, { col: 0, row: 2 }, { col: 0, row: 3 },
      ];
      game.word = 'WORD';
      submitWord(game);
    } else {
      // Mid-word: W-O-R picked, waiting for the D.
      game.selection = [
        { col: 0, row: 0 }, { col: 0, row: 1 }, { col: 0, row: 2 },
      ];
      game.word = 'WOR';
      game.message = 'WOR… one more letter — D completes WORD!';
      game.messageKind = '';
    }
    return true;
  }
  if (shot === 'end') {
    startRound(game);
    fillFromColumns(game.grid, PLAY_COLUMNS);
    game.score = 1240;
    game.wordsSpelled = 11;
    game.level = 3;
    game.stormLetter = 'E';
    game.stormUsed = 4;
    game.bestWord = 'LETTER';
    game.bestWordScore = 360;
    game.foundWords = [
      { word: 'LETTER', points: 360 },
      { word: 'AVALANCHE', points: 810 },
      { word: 'STORM', points: 250 },
      { word: 'GAME', points: 160 },
    ];
    game.screen = SCREEN_OVER;
    game.over = true;
    return true;
  }
  return false;
}
