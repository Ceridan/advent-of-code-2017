import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day12.js';

const SAMPLE = `\
0 <-> 2
1 <-> 1
2 <-> 0, 3, 4
3 <-> 2, 4
4 <-> 2, 3, 6
5 <-> 6
6 <-> 4, 5
`;

describe('day 12', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 6);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 2);
  });
});
