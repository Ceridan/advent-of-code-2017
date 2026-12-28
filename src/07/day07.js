import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

export function part1(input) {
  const programs = parseInput(input);
  return findRoot(programs);
}

export function part2(input) {
  const programs = parseInput(input);
  const root = findRoot(programs);
  calculateTotalWeight(programs, root);
  return balance(programs, root, 0);
}

function balance(programs, node, diff) {
  const program = programs.get(node);
  const weights = new Map();
  for (const child of program.children) {
    const childNode = programs.get(child);
    const wtChildrent = weights.get(childNode.totalWeight) ?? [];
    wtChildrent.push(child);
    weights.set(childNode.totalWeight, wtChildrent);
  }

  if (weights.size <= 1) {
    return program.weight - diff;
  }

  let expectedWeight = undefined;
  let overloadedName = undefined;
  for (const [wt, names] of weights) {
    if (names.length === 1) {
      overloadedName = names[0];
    } else {
      expectedWeight = wt;
    }
  }
  const overloaded = programs.get(overloadedName);
  return balance(
    programs,
    overloaded.name,
    overloaded.totalWeight - expectedWeight,
  );
}

function calculateTotalWeight(programs, node) {
  const program = programs.get(node);
  if (program.children.length === 0) {
    program.totalWeight = program.weight;
  } else {
    const childrenWeight = program.children
      .map((child) => calculateTotalWeight(programs, child))
      .reduce((acc, wt) => acc + wt);
    program.totalWeight = program.weight + childrenWeight;
  }
  return program.totalWeight;
}

function findRoot(programs) {
  for (const [key, value] of programs) {
    if (value.parent === undefined) {
      return key;
    }
  }
}

function parseInput(input) {
  const map = new Map();
  const lines = parseLines(input);
  for (const line of lines) {
    const parts = line.split(' -> ');
    const [name, weight] = parts[0].split(' ');
    const wt = Number.parseInt(weight.slice(1, -1), 10);
    const children = parts.length > 1 ? parts[1].split(', ') : [];
    map.set(name, { name, weight: wt, children });
  }

  for (const key of map.keys()) {
    for (const child of map.get(key).children) {
      const node = map.get(child);
      node.parent = key;
    }
  }

  return map;
}

function main() {
  const input = readText('inputs/day07.txt');
  console.log(`Day 07, part 1: ${part1(input)}`);
  console.log(`Day 07, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
