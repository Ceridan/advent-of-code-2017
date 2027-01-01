import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

const DANCE_COUNT = 1_000_000_000;

export function part1(input, programCount) {
  let programs = Array.from({ length: programCount }, (_, i) =>
    String.fromCharCode(97 + i),
  );
  const moves = input.trim().split(',');
  for (const move of moves) {
    programs = dance(programs, move);
  }
  return programs.join('');
}

export function part2(input, programCount) {
  let programs = Array.from({ length: programCount }, (_, i) =>
    String.fromCharCode(97 + i),
  );
  const moves = input.trim().split(',');
  const memo = new Map();
  for (let i = 0; i < DANCE_COUNT; i++) {
    for (const move of moves) {
      programs = dance(programs, move);
    }
    const key = programs.join('');
    if (memo.has(key)) {
      return predict(key, memo, i, DANCE_COUNT);
    }
    memo.set(key, i);
  }
  return programs.join('');
}

function predict(key, memo, idx, targetIdx) {
  const start = memo.get(key);
  const cycle = idx - start;
  const target = targetIdx - 1;
  const offset = (target - start) % cycle;
  const targetPos = start + offset;
  for (const [key, i] of memo) {
    if (i === targetPos) {
      return key;
    }
  }
}

function dance(programs, move) {
  const type = move.slice(0, 1);
  const data = move.slice(1);
  switch (type) {
    case 's': {
      const spin = Number(data);
      programs = [
        ...programs.slice(-spin),
        ...programs.slice(0, programs.length - spin),
      ];
      break;
    }
    case 'x': {
      const [xi, xj] = data.split('/').map(Number);
      swap(programs, xi, xj);
      break;
    }
    case 'p': {
      const [a, b] = data.split('/');
      const [pi, pj] = [programs.indexOf(a), programs.indexOf(b)];
      swap(programs, pi, pj);
      break;
    }
  }
  return programs;
}

function swap(programs, i, j) {
  const tmp = programs[i];
  programs[i] = programs[j];
  programs[j] = tmp;
}

function main() {
  const input = readText('inputs/day16.txt');
  console.log(`Day 16, part 1: ${part1(input, 16)}`);
  console.log(`Day 16, part 2: ${part2(input, 16)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
