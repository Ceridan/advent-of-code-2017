import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1 } from './day16.js';

describe('day 16', () => {
  test('part 1', () => {
    assert.equal(part1('s1,x3/4,pe/b', 5), 'baedc');
  });
});
