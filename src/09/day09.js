import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

export function part1(input) {
  const { score } = processStream(input);
  return score;
}

export function part2(input) {
  const { garbage } = processStream(input);
  return garbage;
}

function processStream(stream) {
  let score = 0;
  let garbage = 0;
  let depth = 0;
  let i = 0;
  let isGarbage = false;
  while (i < stream.length) {
    const ch = stream[i];

    if (isGarbage) {
      switch (ch) {
        case '!':
          i += 2;
          continue;
        case '>':
          isGarbage = false;
          break;
        default:
          garbage++;
      }
    } else {
      switch (ch) {
        case '{':
          depth++;
          break;
        case '<':
          isGarbage = true;
          break;
        case '}':
          score += depth--;
          break;
      }
    }

    i++;
  }
  return { score, garbage };
}

function main() {
  const input = readText('inputs/day09.txt');
  console.log(`Day 09, part 1: ${part1(input)}`);
  console.log(`Day 09, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
