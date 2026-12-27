import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

export function part1(input) {
  return validatePassphrases(input, (word) => word);
}

export function part2(input) {
  const wordFn = (word) => word.split('').sort().join('');
  return validatePassphrases(input, wordFn);
}

function validatePassphrases(input, wordFn) {
  return parseLines(input)
    .map((line) => line.split(' ').map(wordFn))
    .filter((pp) => pp.length === (new Set(pp)).size)
    .length;
}

function main() {
  const input = readText('inputs/day04.txt');
  console.log(`Day 04, part 1: ${part1(input)}`);
  console.log(`Day 04, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
