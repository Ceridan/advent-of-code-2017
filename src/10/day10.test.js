import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day10.js';

test('part 1', () => {
  describe('day 10', () => {
    assert.equal(part1('3,4,1,5', 5), 12);
  });

  test('part 2', () => {
    assert.equal(part2('', 256), 'a2582a3a0e66e6e86e3812dcb672a272');
    assert.equal(part2('AoC 2017', 256), '33efeb34ea91902bb2f59c9920caa6cd');
    assert.equal(part2('1,2,3', 256), '3efbe78a8d82f29979031a4aa0b16a9d');
    assert.equal(part2('1,2,4', 256), '63960835bcdc130f0b66d7ff4f6a5a8e');
  });
});
