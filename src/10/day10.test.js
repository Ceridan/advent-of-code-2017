import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day10.js';

test('part 1', () => {
  describe('day 10', () => {
    assert.equal(part1('3,4,1,5', 5), 12);
  });

  test('part 2', () => {
    assert.equal(part2('', 5), 0);
  });
});
