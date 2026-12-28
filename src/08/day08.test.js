import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day08.js';

const SAMPLE = `\
b inc 5 if a > 1
a inc 1 if b < 5
c dec -10 if a >= 1
c inc -20 if c == 10
`;

describe('day 08', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 1);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 10);
  });
});
