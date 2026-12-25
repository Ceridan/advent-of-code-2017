import { readFileSync } from 'node:fs';

/**
 * Reads a UTF-8 text file and returns its contents.
 * @param {string} path
 * @returns {string}
 */
export function readText(path) {
  return readFileSync(path, 'utf8');
}

/**
 * Splits input into trimmed, non-empty lines.
 * @param {string} input
 * @returns {string[]}
 */
export function parseLines(input) {
  return input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/**
 * Parses each non-empty line into an integer.
 * @param {string} input
 * @returns {number[]}
 */
export function parseInts(input) {
  return parseLines(input).map((line) => {
    const value = Number.parseInt(line, 10);
    if (Number.isNaN(value)) {
      throw new Error(`Failed to parse integer: ${line}`);
    }
    return value;
  });
}
