import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day13.js';

const SAMPLE = `\
0: 3
1: 2
4: 4
6: 4
`;

describe('day 13', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 24);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 10);
  });
});
