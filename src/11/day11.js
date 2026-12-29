import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

// https://www.redblobgames.com/grids/hexagons/
const DIRECTIONS = new Map([
  ['n', [1, 0, -1]],
  ['s', [-1, 0, 1]],
  ['ne', [0, 1, -1]],
  ['sw', [0, -1, 1]],
  ['nw', [1, -1, 0]],
  ['se', [-1, 1, 0]],
]);

export function part1(input) {
  const path = input.trim().split(',');
  const { distance } = followPath(path);
  return distance;
}

export function part2(input) {
  const path = input.trim().split(',');
  const { longest } = followPath(path);
  return longest;
}

function followPath(path) {
  let s = 0,
    q = 0,
    r = 0,
    longest = 0;
  for (const p of path) {
    const [ds, dq, dr] = DIRECTIONS.get(p);
    s += ds;
    q += dq;
    r += dr;
    longest = Math.max(longest, Math.abs(s), Math.abs(q), Math.abs(r));
  }
  const distance = Math.max(Math.abs(s), Math.abs(q), Math.abs(r));
  return { distance, longest };
}

function main() {
  const input = readText('inputs/day11.txt');
  console.log(`Day 11, part 1: ${part1(input)}`);
  console.log(`Day 11, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
