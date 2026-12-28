import { fileURLToPath } from 'node:url';
import { parseLines, readText } from '../lib/io.js';

const Condition = Object.freeze({
  EQ: '==',
  NE: '!=',
  LT: '<',
  LE: '<=',
  GT: '>',
  GE: '>=',
});

const Operation = Object.freeze({
  INC: 'inc',
  DEC: 'dec',
});

class Instruction {
  constructor({
    register,
    operation,
    value,
    condition,
    condRegister,
    condValue,
  }) {
    this.register = register;
    this.operation = operation;
    this.value = value;
    this.condition = condition;
    this.condRegister = condRegister;
    this.condValue = condValue;
  }

  apply(registers) {
    const condRegValue = registers.get(this.condRegister) ?? 0;
    switch (this.condition) {
      case Condition.EQ:
        if (condRegValue === this.condValue) {
          break;
        }
        return;
      case Condition.NE:
        if (condRegValue !== this.condValue) {
          break;
        }
        return;
      case Condition.LT:
        if (condRegValue < this.condValue) {
          break;
        }
        return;
      case Condition.LE:
        if (condRegValue <= this.condValue) {
          break;
        }
        return;
      case Condition.GT:
        if (condRegValue > this.condValue) {
          break;
        }
        return;
      case Condition.GE:
        if (condRegValue >= this.condValue) {
          break;
        }
        return;
    }

    let regValue = registers.get(this.register) ?? 0;
    switch (this.operation) {
      case Operation.INC:
        registers.set(this.register, regValue + this.value);
        break;
      case Operation.DEC:
        registers.set(this.register, regValue - this.value);
        break;
    }
  }

  static parseInstruction(line) {
    const parts = line.split(' ');
    return new Instruction({
      register: parts[0],
      operation: parts[1],
      value: Number.parseInt(parts[2], 10),
      condRegister: parts[4],
      condition: parts[5],
      condValue: Number.parseInt(parts[6], 10),
    });
  }
}

export function part1(input) {
  const instructions = parseLines(input).map((line) =>
    Instruction.parseInstruction(line),
  );
  const registers = new Map();
  for (const instr of instructions) {
    instr.apply(registers);
  }
  return registers.values().reduce((a, b) => Math.max(a, b));
}

export function part2(input) {
  const instructions = parseLines(input).map((line) =>
    Instruction.parseInstruction(line),
  );
  const registers = new Map();
  let highest = 0;
  for (const instr of instructions) {
    instr.apply(registers);
    highest = Math.max(highest, registers.get(instr.register) ?? 0);
  }
  return highest;
}

function main() {
  const input = readText('inputs/day08.txt');
  console.log(`Day 08, part 1: ${part1(input)}`);
  console.log(`Day 08, part 2: ${part2(input)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
