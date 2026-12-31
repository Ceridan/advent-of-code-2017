import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day16.js';

const SAMPLE = 's1,x3/4,pe/b';

describe('day 16', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE, 5), 'baedc');
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 0);
  });
});
