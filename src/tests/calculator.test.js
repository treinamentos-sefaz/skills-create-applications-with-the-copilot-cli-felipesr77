const { spawnSync } = require('child_process');
const path = require('path');
const operations = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('addition', () => {
  test('2 + 3 = 5', () => expect(operations.addition(2, 3)).toBe(5));
  test('negativos', () => expect(operations.addition(-2, -3)).toBe(-5));
  test('zero é elemento neutro', () => expect(operations.addition(7, 0)).toBe(7));
  test('decimais', () => expect(operations.addition(0.5, 0.25)).toBeCloseTo(0.75));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(operations.subtraction(10, 4)).toBe(6));
  test('resultado negativo', () => expect(operations.subtraction(4, 10)).toBe(-6));
  test('subtrair zero', () => expect(operations.subtraction(5, 0)).toBe(5));
  test('decimais', () => expect(operations.subtraction(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(operations.multiplication(45, 2)).toBe(90));
  test('por zero', () => expect(operations.multiplication(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(operations.multiplication(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(operations.multiplication(-3, -4)).toBe(12));
  test('decimais', () => expect(operations.multiplication(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(operations.division(20, 5)).toBe(4));
  test('resultado decimal', () => expect(operations.division(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(operations.division(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(operations.division(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => operations.division(10, 0)).toThrow('divisão por zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(operations.modulo(5, 2)).toBe(1));
  test('divisão exata resulta em 0', () => expect(operations.modulo(10, 5)).toBe(0));
  test('dividendo menor que divisor', () => expect(operations.modulo(2, 5)).toBe(2));
  test('dividendo negativo', () => expect(operations.modulo(-5, 3)).toBe(-2));
  test('decimais', () => expect(operations.modulo(5.5, 2)).toBeCloseTo(1.5));
  test('módulo por zero lança erro', () => {
    expect(() => operations.modulo(5, 0)).toThrow('módulo por zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(operations.power(2, 3)).toBe(8));
  test('expoente zero resulta em 1', () => expect(operations.power(5, 0)).toBe(1));
  test('expoente negativo', () => expect(operations.power(2, -2)).toBe(0.25));
  test('base negativa', () => expect(operations.power(-2, 3)).toBe(-8));
  test('expoente fracionário', () => expect(operations.power(9, 0.5)).toBe(3));
  test('0 ^ 0 = 1', () => expect(operations.power(0, 0)).toBe(1));
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(operations.squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(operations.squareRoot(0)).toBe(0));
  test('resultado decimal', () => expect(operations.squareRoot(2)).toBeCloseTo(1.41421356));
  test('número negativo lança erro', () => {
    expect(() => operations.squareRoot(-1)).toThrow('raiz quadrada de número negativo');
  });
});

describe('CLI', () => {
  test.each([
    [['addition', '2', '3'], '5'],
    [['subtraction', '10', '4'], '6'],
    [['multiplication', '45', '2'], '90'],
    [['division', '20', '5'], '4'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero exibe erro e sai com código 1', () => {
    const r = run('division', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('divisão por zero');
  });

  test.each([
    [[]],
    [['addition', '1']],
    [['pow', '2', '3']],
    [['addition', 'a', '3']],
    [['addition', '1', '2', '3']],
    [['addition', '', '3']],
  ])('entrada inválida %j exibe uso', (args) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
});
