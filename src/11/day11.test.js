import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1 } from './day11.js';

describe('day 11', () => {
  test('part 1', () => {
    assert.equal(part1('ne,ne,ne'), 3);
    assert.equal(part1('ne,ne,sw,sw'), 0);
    assert.equal(part1('ne,ne,s,s'), 2);
    assert.equal(part1('se,sw,se,sw,sw'), 3);
  });
});
