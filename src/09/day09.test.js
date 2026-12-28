import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day09.js';

describe('day 09', () => {
  test('part 1', () => {
    assert.equal(part1('{}'), 1);
    assert.equal(part1('{{{}}}'), 6);
    assert.equal(part1('{{},{}}'), 5);
    assert.equal(part1('{{{},{},{{}}}}'), 16);
    assert.equal(part1('{<a>,<a>,<a>,<a>}'), 1);
    assert.equal(part1('{{<ab>},{<ab>},{<ab>},{<ab>}}'), 9);
    assert.equal(part1('{{<!!>},{<!!>},{<!!>},{<!!>}}'), 9);
    assert.equal(part1('{{<a!>},{<a!>},{<a!>},{<ab>}}'), 3);
  });

  test('part 2', () => {
    assert.equal(part2('<>'), 0);
    assert.equal(part2('<random characters>'), 17);
    assert.equal(part2('<<<<>'), 3);
    assert.equal(part2('<{!>}>'), 2);
    assert.equal(part2('<!!>'), 0);
    assert.equal(part2('<!!!>>'), 0);
    assert.equal(part2('<{o"i!a,<{i<a>'), 10);
  });
});
