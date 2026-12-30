import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

const FACTOR_A = 16807;
const FACTOR_B = 48271;
const CRITERIA_A = 4;
const CRITERIA_B = 8;
const MODULO = 2147483647;

export function part1(input, n) {
  let [a, b] = parseStartingValues(input);
  let count = 0;
  for (let i = 0; i < n; i++) {
    a = (a * FACTOR_A) % MODULO;
    b = (b * FACTOR_B) % MODULO;
    if ((a & 0xffff) === (b & 0xffff)) {
      count++;
    }
  }
  return count;
}

export function part2(input, n) {
  let [a, b] = parseStartingValues(input);
  let count = 0;
  for (let i = 0; i < n; i++) {
    do {
      a = (a * FACTOR_A) % MODULO;
    } while (a % CRITERIA_A !== 0);

    do {
      b = (b * FACTOR_B) % MODULO;
    } while (b % CRITERIA_B !== 0);

    if ((a & 0xffff) === (b & 0xffff)) {
      count++;
    }
  }
  return count;
}

function parseStartingValues(input) {
  return parseLines(input)
    .map((line) => line.split(' ').at(-1))
    .map(Number);
}

function main() {
  const input = readText('inputs/day15.txt');
  console.log(`Day 15, part 1: ${part1(input, 40_000_000)}`);
  console.log(`Day 15, part 2: ${part2(input, 5_000_000)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
