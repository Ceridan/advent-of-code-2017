import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

export function part1(input) {
  const graph = buildGraph(parseLines(input));
  return traverseGroup(graph, 0).size;
}

export function part2(input) {
  const graph = buildGraph(parseLines(input));
  const visited = new Set();
  let groupCount = 0;
  for (const id of graph.keys()) {
    if (visited.has(id)) {
      continue;
    }
    traverseGroup(graph, id).forEach((u) => visited.add(u));
    groupCount++;
  }
  return groupCount;
}

function traverseGroup(graph, id) {
  const queue = [id];
  const group = new Set();
  while (queue.length > 0) {
    const u = queue.shift();
    if (group.has(u)) {
      continue;
    }
    group.add(u);

    for (const v of graph.get(u) ?? []) {
      queue.push(v);
    }
  }

  return group;
}

function buildGraph(lines) {
  const graph = new Map();
  for (const line of lines) {
    const [id, connections] = line.split(' <-> ');
    const conn = connections.split(', ').map((c) => Number.parseInt(c, 10));
    graph.set(Number.parseInt(id, 10), conn);
  }
  return graph;
}

function main() {
  const input = readText('inputs/day12.txt');
  console.log(`Day 12, part 1: ${part1(input)}`);
  console.log(`Day 12, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
