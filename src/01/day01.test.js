import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day01.js';

describe('day 01', () => {
  test('part 1', () => {
    assert.equal(part1('1122'), 3);
    assert.equal(part1('1111'), 4);
    assert.equal(part1('1234'), 0);
    assert.equal(part1('91212129'), 9);
  });

  test('part 2', () => {
    assert.equal(part2('1212'), 6);
    assert.equal(part2('1221'), 0);
    assert.equal(part2('123425'), 4);
    assert.equal(part2('123123'), 12);
    assert.equal(part2('12131415'), 4);
  });
});
