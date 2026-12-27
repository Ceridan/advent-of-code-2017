import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day05.js';

const SAMPLE = `\
0
3
0
1
-3
`;

describe('day 05', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 5);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 10);
  });
});
