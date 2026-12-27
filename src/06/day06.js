import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

export function part1(input) {
  const banks = input.trim().split(/\s+/).map(Number);
  const { curr } = searchCycles(banks);
  return curr;
}

export function part2(input) {
  const banks = input.trim().split(/\s+/).map(Number);
  const { curr, prev } = searchCycles(banks);
  return curr - prev;
}

function searchCycles(banks) {
  const memo = new Map();
  let steps = 0;
  while (true) {
    const key = banks.join(',');
    if (memo.has(key)) {
      return { curr: steps, prev: memo.get(key) ?? 0 };
    }
    memo.set(key, steps);

    const maxIdx = banks.indexOf(Math.max(...banks));
    const blocks = banks[maxIdx];
    banks[maxIdx] = 0;
    for (let i = 1; i <= blocks; i++) {
      banks[(maxIdx + i) % banks.length]++;
    }

    steps++;
  }
}

function main() {
  const input = readText('inputs/day06.txt');
  console.log(`Day 06, part 1: ${part1(input)}`);
  console.log(`Day 06, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
