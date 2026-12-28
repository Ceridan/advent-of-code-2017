import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

const NEIGHBORS = [
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
];

export function part1(input) {
  if (input == 1) {
    return 0;
  }

  const layer = Math.ceil((Math.sqrt(input) - 1) / 2);
  const side = layer * 2;
  const offset = (input - (side - 1) ** 2) % side;
  return layer + Math.abs(offset - layer);
}

export function part2(input) {
  const memory = new Map([['0,0', 1]]);
  let x = 0,
    y = 0,
    dx = 0,
    dy = -1;

  while (true) {
    if (!memory.has(`${x - dy},${y + dx}`)) {
      [dx, dy] = [-dy, dx];
    }
    x += dx;
    y += dy;

    let value = 0;
    for (const [nx, ny] of NEIGHBORS) {
      value += memory.get(`${x + nx},${y + ny}`) ?? 0;
    }

    if (value > input) {
      return value;
    }
    memory.set(`${x},${y}`, value);
  }
}

function main() {
  const input = Number(readText('inputs/day03.txt'));
  console.log(`Day 03, part 1: ${part1(input)}`);
  console.log(`Day 03, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
