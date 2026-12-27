import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day07.js';

const SAMPLE = `\
pbga (66)
xhth (57)
ebii (61)
havc (66)
ktlj (57)
fwft (72) -> ktlj, cntj, xhth
qoyq (66)
padx (45) -> pbga, havc, qoyq
tknk (41) -> ugml, padx, fwft
jptl (61)
ugml (68) -> gyxo, ebii, jptl
gyxo (61)
cntj (57)
`;

describe('day 07', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 'tknk');
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 60);
  });
});
