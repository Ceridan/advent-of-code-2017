import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day14.js';

describe('day 14', () => {
  test('part 1', () => {
    assert.equal(part1('flqrgnkx'), 8108);
  });

  test('part 2', () => {
    assert.equal(part2('flqrgnkx'), 1242);
  });
});
