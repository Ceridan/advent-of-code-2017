import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

export function part1(input, size) {
  const lenghts = input.trim().split(',').map(Number);
  let list = Array.from({ length: size }, (_, i) => i);
  let idx = 0;
  let skip = 0;
  for (const len of lenghts) {
    if (idx + len <= list.length) {
      const left = list.slice(0, idx);
      const rot = list.slice(idx, idx + len).reverse();
      const right = list.slice(idx + len);
      list = [...left, ...rot, ...right];
    } else {
      const rem = idx + len - list.length;
      const rot = [...list.slice(idx), ...list.slice(0, rem)].reverse();
      const mid = list.slice(rem, idx);
      list = [...rot.slice(list.length - idx), ...mid, ...rot.slice(0, list.length - idx)];
    }
    idx = (idx + len + skip++) % list.length;
  }

  return list[0] * list[1];
}

export function part2(_input, _size) {
  return 0;
}

function main() {
  const input = readText('inputs/day10.txt');
  console.log(`Day 10, part 1: ${part1(input, 256)}`);
  console.log(`Day 10, part 2: ${part2(input, 256)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
