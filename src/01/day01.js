import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

/** @param {string} input */
export function part1(input) {
  let digits = input.trim().split('').map(Number);
  digits.push(digits[0]);
  let total = 0;
  for (let i = 0; i < digits.length; i++) {
    if (digits[i] == digits[i + 1]) {
      total += digits[i];
    }
  }
  return total;
}

/** @param {string} input */
export function part2(input) {
  const digits = input.trim().split('').map(Number);
  const mid = Math.floor(digits.length / 2);
  let total = 0;
  for (let i = 0; i < mid; i++) {
    if (digits[i] == digits[i + mid]) {
      total += digits[i] * 2;
    }
  }
  return total;
}

function main() {
  const input = readText('inputs/day01.txt');
  console.log(`Day 01, part 1: ${part1(input)}`);
  console.log(`Day 01, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
