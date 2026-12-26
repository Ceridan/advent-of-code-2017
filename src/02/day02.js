import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

/** @param {string} input */
export function part1(input) {
  const rows = parseLines(input);
  const rowFn = (line) => {
    const nums = line.split(/\s+/).map(Number);
    const min = nums.reduce((a, b) => Math.min(a, b));
    const max = nums.reduce((a, b) => Math.max(a, b));
    return max - min;
  };
  return processRows(rows, rowFn);
}

/** @param {string} input */
export function part2(input) {
  const rows = parseLines(input);
  const rowFn = (line) => {
    const nums = line
      .split(/\s+/)
      .map(Number)
      .toSorted((a, b) => a - b);
    for (let i = 0; i < nums.length - 1; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        const div = nums[j] / nums[i];
        if (div == Math.floor(div)) {
          return div;
        }
      }
    }
    return 0;
  };
  return processRows(rows, rowFn);
}

/**
 * @param {string[]} rows
 * @param {(row: string) => number} rowFn
 */
function processRows(rows, rowFn) {
  return rows.map(rowFn).reduce((acc, x) => acc + x);
}

function main() {
  const input = readText('inputs/day02.txt');
  console.log(`Day 02, part 1: ${part1(input)}`);
  console.log(`Day 02, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
