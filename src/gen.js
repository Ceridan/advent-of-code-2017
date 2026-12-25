import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const YEAR = 2017;

async function main() {
  const dayArg = process.argv[2];
  if (!dayArg) {
    console.error('Day should be provided as an argument.');
    process.exit(1);
  }

  const dayNum = Number.parseInt(dayArg, 10);
  if (Number.isNaN(dayNum) || dayNum < 1 || dayNum > 25) {
    console.error(`Invalid day: ${dayArg}`);
    process.exit(1);
  }

  const dayPadded = String(dayNum).padStart(2, '0');
  const dayDir = `src/${dayPadded}`;
  const codeFile = `${dayDir}/day${dayPadded}.js`;
  const testFile = `${dayDir}/day${dayPadded}.test.js`;
  const inputFile = `inputs/day${dayPadded}.txt`;

  if (existsSync(codeFile)) {
    console.error(`File already exists: ${codeFile}`);
    process.exit(1);
  }

  const session = process.env.AOC_SESSION;
  if (!session) {
    console.error('AOC_SESSION environment variable is not set.');
    process.exit(1);
  }

  const url = `https://adventofcode.com/${YEAR}/day/${dayNum}/input`;
  const response = await fetch(url, {
    headers: { Cookie: `session=${session}` },
  });

  if (!response.ok) {
    const body = await response.text();
    console.error(`Cannot download input (${response.status}): ${body}`);
    process.exit(1);
  }

  const input = await response.text();

  mkdirSync(dayDir, { recursive: true });
  mkdirSync('inputs', { recursive: true });

  const codeTemplate = `import { fileURLToPath } from 'node:url';
import { readText } from '../lib/io.js';

/** @param {string} _input */
export function part1(_input) {
  return 0;
}

/** @param {string} _input */
export function part2(_input) {
  return 0;
}

function main() {
  const input = readText('${inputFile}');
  console.log(\`Day ${dayPadded}, part 1: \${part1(input)}\`);
  console.log(\`Day ${dayPadded}, part 2: \${part2(input)}\`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
`;

  const testTemplate = `import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { part1, part2 } from './day${dayPadded}.js';

const SAMPLE = \`\\
line1
line2
\`;

describe('day ${dayPadded}', () => {
  test('part 1', () => {
    assert.equal(part1(SAMPLE), 0);
  });

  test('part 2', () => {
    assert.equal(part2(SAMPLE), 0);
  });
});
`;

  writeFileSync(codeFile, codeTemplate, 'utf8');
  writeFileSync(testFile, testTemplate, 'utf8');
  writeFileSync(inputFile, input, 'utf8');

  try {
    execFileSync('git', ['add', codeFile, testFile, inputFile], {
      stdio: 'inherit',
    });
  } catch {
    console.error('Error while executing "git add"');
    process.exit(1);
  }

  console.log('Done.');
}

main();
