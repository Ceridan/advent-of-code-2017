import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

export function part1(step, spins) {
  const buf = [0];
  let pos = 0;
  for (let i = 1; i <= spins; i++) {
    pos = ((pos + step) % i) + 1;
    buf.splice(pos, 0, i);
  }
  return buf[(pos + 1) % buf.length];
}

export function part2(step, spins) {
  let pos = 0;
  let valueAfterZero = 0;
  for (let i = 1; i <= spins; i++) {
    pos = ((pos + step) % i) + 1;
    if (pos === 1) {
      valueAfterZero = i;
    }
  }
  return valueAfterZero;
}

function main() {
  const input = Number(readText('inputs/day17.txt'));
  console.log(`Day 17, part 1: ${part1(input, 2017)}`);
  console.log(`Day 17, part 2: ${part2(input, 50_000_000)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
