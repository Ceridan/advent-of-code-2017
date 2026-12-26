import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day03.js';

describe('day 03', () => {
  test('part 1', () => {
    assert.equal(part1(1), 0);
    assert.equal(part1(12), 3);
    assert.equal(part1(23), 2);
    assert.equal(part1(1024), 31);
  });

  test('part 2', () => {
    assert.equal(part2(747), 806);
  });
});
