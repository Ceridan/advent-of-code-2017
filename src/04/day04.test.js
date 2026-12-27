import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day04.js';

describe('day 04', () => {
  test('part 1', () => {
    const passphrases = `\
aa bb cc dd ee
aa bb cc dd aa
aa bb cc dd aaa
`;
    assert.equal(part1(passphrases), 2);
  });

  test('part 2', () => {
    const passphrases = `\
abcde fghij
abcde xyz ecdab
a ab abc abd abf abj
iiii oiii ooii oooi oooo
oiii ioii iioi iiio
`;
    assert.equal(part2(passphrases), 3);
  });
});
