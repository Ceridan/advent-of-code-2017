import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day15.js';

const SAMPLE = `\
Generator A starts with 65
Generator B starts with 8921
`;

describe('day 15', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE, 5), 1);
    assert.equal(part1(SAMPLE, 40_000_000), 588);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE, 5_000_000), 309);
  });
});
