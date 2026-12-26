import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day02.js';

describe('day 02', () => {
  test('part 1', () => {
    const sample = `\
5 1 9 5
7 5 3
2 4 6 8
`;
    assert.equal(part1(sample), 18);
  });

  test('part 2', () => {
    const sample = `\
5 9 2 8
9 4 7 3
3 8 6 5
`;
    assert.equal(part2(sample), 9);
  });
});
