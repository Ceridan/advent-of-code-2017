import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';
import { part2 as calculateKnotHash } from '../10/day10.js';

const DIRECTIONS = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

export function part1(input) {
  const grid = buildHashGrid(input.trim());
  const used = grid
    .map((row) => row.split('').filter((b) => b === '1').length)
    .reduce((acc, len) => acc + len);
  return used;
}

export function part2(input) {
  const grid = buildHashGrid(input.trim());
  const visited = new Set();
  let regions = 0;
  for (let r = 0; r < 128; r++) {
    for (let c = 0; c < 128; c++) {
      if (grid[r][c] === '1' && !visited.has(`${r},${c}`)) {
        bfs(grid, visited, r, c);
        regions++;
      }
    }
  }
  return regions;
}

function bfs(grid, visited, row, column) {
  const queue = [[row, column]];
  while (queue.length > 0) {
    const [r, c] = queue.shift();
    const key = `${r},${c}`;
    if (visited.has(key)) {
      continue;
    }
    visited.add(key);

    for (const [dr, dc] of DIRECTIONS) {
      const [nr, nc] = [r + dr, c + dc];
      if (nr >= 0 && nr < 128 && nc >= 0 && nc < 128 && grid[nr][nc] === '1') {
        queue.push([nr, nc]);
      }
    }
  }
}

function buildHashGrid(key) {
  return Array.from({ length: 128 }, (_, i) => i)
    .map((idx) => `${key}-${idx}`)
    .map((kid) => calculateKnotHash(kid, 256))
    .map((hex) =>
      hex
        .split('')
        .map((h) => parseInt(h, 16).toString(2).padStart(4, '0'))
        .join(''),
    );
}

function main() {
  const input = readText('inputs/day14.txt');
  console.log(`Day 14, part 1: ${part1(input)}`);
  console.log(`Day 14, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
