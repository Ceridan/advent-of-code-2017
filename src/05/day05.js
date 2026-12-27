import { fileURLToPath } from 'node:url';
import { parseInts, readText } from '../lib/io.js';

export function part1(input) {
  const jumps = parseInts(input);
  let idx = 0;
  let steps = 0;
  while (idx >= 0 && idx < jumps.length) {
    idx += jumps[idx]++;
    steps++;
  }
  return steps;
}

export function part2(input) {
  const jumps = parseInts(input);
  let idx = 0;
  let steps = 0;
  while (idx >= 0 && idx < jumps.length) {
    const offset = jumps[idx];
    jumps[idx] += (offset >= 3) ? -1 : 1;
    idx += offset;
    steps++;
  }
  return steps;
}

function main() {
  const input = readText('inputs/day05.txt');
  console.log(`Day 05, part 1: ${part1(input)}`);
  console.log(`Day 05, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
