import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day06.js';

const SAMPLE = '0 2 7 0';

describe('day 06', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 5);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 4);
  });
});
