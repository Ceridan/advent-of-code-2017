import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1 } from './day17.js';

describe('day 17', () => {
  test('part 1', () => {
    assert.equal(part1(3, 2017), 638);
  });
});
