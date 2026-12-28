import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

const HASH_PRIMES = [17, 31, 73, 47, 23];
const ROUNDS = 64;
const BLOCK_SIZE = 16;

export function part1(input, size) {
  const lenghts = input.trim().split(',').map(Number);
  const base = Array.from({ length: size }, (_, i) => i);
  const { list } = hashRound(base, lenghts, 0, 0);
  return list[0] * list[1];
}

export function part2(input, size) {
  const lenghts = [
    ...Array.from(input.trim(), (ch) => ch.charCodeAt(0)),
    ...HASH_PRIMES,
  ];
  const base = Array.from({ length: size }, (_, i) => i);
  let iterObj = { list: base, idx: 0, skip: 0 };
  for (let i = 0; i < ROUNDS; i++) {
    iterObj = hashRound(iterObj.list, lenghts, iterObj.idx, iterObj.skip);
  }

  const blocks = Array.from({ length: Math.ceil(size / BLOCK_SIZE) }, (_, i) =>
    iterObj.list.slice(i * BLOCK_SIZE, i * BLOCK_SIZE + BLOCK_SIZE),
  );

  return blocks
    .map((block) => block.reduce((acc, x) => acc ^ x, 0))
    .map((num) => num.toString(16).padStart(2, '0'))
    .join('');
}

function hashRound(list, lenghts, idx, skip) {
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
      list = [
        ...rot.slice(list.length - idx),
        ...mid,
        ...rot.slice(0, list.length - idx),
      ];
    }
    idx = (idx + len + skip++) % list.length;
  }

  return { list, idx, skip };
}

function main() {
  const input = readText('inputs/day10.txt');
  console.log(`Day 10, part 1: ${part1(input, 256)}`);
  console.log(`Day 10, part 2: ${part2(input, 256)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
