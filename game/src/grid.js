// grid.js — the falling-letter well.
//
// The board is COLS columns, each a stack of letters that grows from the
// bottom. New letters rain into a random column; spelling a word clears its
// tiles and everything above falls down. The board knows nothing about
// score or screens — only letters, positions, and whether a column is full.
import { COLS, ROWS } from './config.js';
import { randomLetter } from './words.js';

/** An empty well: every column an empty array of letters, bottom first. */
export function createGrid() {
  return Array.from({ length: COLS }, () => []);
}

/** The letter at (col, row), row 0 at the bottom, or null when empty. */
export function letterAt(grid, col, row) {
  const column = grid[col];
  return row < column.length ? column[row] : null;
}

/** True when any column has reached the top of the well. */
export function isBuried(grid) {
  return grid.some((column) => column.length >= ROWS);
}

/** True when the board holds no letters at all. */
export function isEmpty(grid) {
  return grid.every((column) => column.length === 0);
}

/**
 * Drop one letter into a random column that still has room.
 * Returns the column it landed in, or -1 when every column is full.
 */
export function dropLetter(grid, rand) {
  const open = [];
  for (let c = 0; c < COLS; c++) if (grid[c].length < ROWS) open.push(c);
  if (open.length === 0) return -1;
  const col = open[Math.floor(rand() * open.length)];
  grid[col].push(randomLetter(rand));
  return col;
}

/**
 * Remove the tiles in `cells` (each {col, row}) and let the letters above
 * fall. Returns how many tiles were cleared.
 */
export function clearCells(grid, cells) {
  const byCol = new Map();
  for (const { col, row } of cells) {
    if (!byCol.has(col)) byCol.set(col, new Set());
    byCol.get(col).add(row);
  }
  let cleared = 0;
  for (const [col, rows] of byCol) {
    const before = grid[col].length;
    grid[col] = grid[col].filter((_, row) => !rows.has(row));
    cleared += before - grid[col].length;
  }
  return cleared;
}

/** Fill the well from a fixed set of column strings (bottom letter first). */
export function fillFromColumns(grid, columns) {
  for (let c = 0; c < COLS; c++) {
    grid[c] = (columns[c] ?? '').split('').slice(0, ROWS);
  }
}

/** Every (col, row) pair that currently holds a letter. */
export function allCells(grid) {
  const cells = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < grid[c].length; r++) cells.push({ col: c, row: r });
  }
  return cells;
}
