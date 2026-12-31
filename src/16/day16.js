import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

export function part1(input, programCount) {
  let programs = Array.from({ length: programCount }, (_, i) => i);
  const moves = input.trim().split(',');
  for (const move of moves) {
    programs = dance(programs, move);
  }
  return programs.map((p) => String.fromCharCode(p + 97)).join('');
}

export function part2(_input) {
  return 0;
}

function dance(programs, move) {
  const type = move.slice(0, 1);
  const data = move.slice(1);
  switch (type) {
    case 's':
      const spin = Number(data);
      programs = [
        ...programs.slice(-spin),
        ...programs.slice(0, programs.length - spin),
      ];
      break;
    case 'x':
      const [xi, xj] = data.split('/').map(Number);
      swap(programs, xi, xj);
      break;
    case 'p':
      const [a, b] = data.split('/').map((ch) => ch.charCodeAt(0) - 97);
      const [pi, pj] = positions(programs, a, b);
      swap(programs, pi, pj);
      break;
  }
  return programs;
}

function swap(programs, i, j) {
  const tmp = programs[i];
  programs[i] = programs[j];
  programs[j] = tmp;
}

function positions(programs, a, b) {
  let aidx = -1;
  let bidx = -1;
  for (let i = 0; i < programs.length; i++) {
    if (programs[i] === a) {
      aidx = i;
      continue;
    }
    if (programs[i] === b) {
      bidx = i;
      continue;
    }
  }
  return [aidx, bidx];
}

function main() {
  const input = readText('inputs/day16.txt');
  console.log(`Day 16, part 1: ${part1(input, 16)}`);
  console.log(`Day 16, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
