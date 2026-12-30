import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

export function part1(input) {
  const firewall = parseFirewall(input);
  let severity = 0;
  for (const { depth, range } of firewall) {
    severity += depth % (range * 2 - 2) == 0 ? depth * range : 0;
  }
  return severity;
}

export function part2(input) {
  const firewall = parseFirewall(input);
  let t = 0;
  loop: while (true) {
    for (const { depth, range } of firewall) {
      if ((depth + t) % (range * 2 - 2) == 0) {
        t++;
        continue loop;
      }
    }
    return t;
  }
}

function parseFirewall(input) {
  return parseLines(input).map((line) => {
    const [depth, range] = line.split(': ').map(Number);
    return { depth, range };
  });
}

function main() {
  const input = readText('inputs/day13.txt');
  console.log(`Day 13, part 1: ${part1(input)}`);
  console.log(`Day 13, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
