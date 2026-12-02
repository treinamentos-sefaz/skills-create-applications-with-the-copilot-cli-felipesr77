#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition       (+)  adição
 *   subtraction  (-)  subtração
 *   multiplication  (*)  multiplicação
 *   division    (/)  divisão (divisão por zero gera erro)
 *   modulo      (%)  resto da divisão (divisor zero gera erro)
 *   power       (^)  exponenciação (resultado não finito gera erro)
 *   squareRoot  (√)  raiz quadrada (número negativo gera erro)
 *
 * Uso: node src/calculator.js <operação> <a> [b]
 */

const operations = {
  // Adição: a + b
  addition: (a, b) => a + b,
  // Subtração: a - b
  subtraction: (a, b) => a - b,
  // Multiplicação: a * b
  multiplication: (a, b) => a * b,
  // Divisão: a / b (lança erro se b for zero)
  division: (a, b) => {
    if (b === 0) throw new Error('Erro: divisão por zero não é permitida.');
    return a / b;
  },
  // Módulo: resto de a / b (lança erro se b for zero)
  modulo: (a, b) => {
    if (b === 0) throw new Error('Erro: módulo por zero não é permitido.');
    return a % b;
  },
  // Exponenciação: base ^ exponent (lança erro se o resultado não for um número finito)
  power: (base, exponent) => {
    const result = base ** exponent;
    if (!Number.isFinite(result)) {
      throw new Error('Erro: resultado da exponenciação não é um número finito.');
    }
    return result;
  },
  // Raiz quadrada: √n (lança erro se n for negativo)
  squareRoot: (n) => {
    if (n < 0) throw new Error('Erro: raiz quadrada de número negativo não é permitida.');
    return Math.sqrt(n);
  },
};

function usage() {
  return [
    'Uso: node src/calculator.js <operação> <a> [b]',
    'Operações: addition, subtraction, multiplication, division, modulo, power, squareRoot',
    'Exemplos: node src/calculator.js addition 2 3',
    '          node src/calculator.js squareRoot 16',
  ].join('\n');
}

function main(args) {
  const [op, ...rawOperands] = args;
  const valid = Object.prototype.hasOwnProperty.call(operations, op);
  const operands = rawOperands.map(Number);

  if (
    !valid ||
    rawOperands.length !== operations[op].length ||
    rawOperands.some((raw) => raw.trim() === '') ||
    operands.some(Number.isNaN)
  ) {
    console.error(usage());
    process.exit(1);
  }

  try {
    console.log(operations[op](...operands));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

if (require.main === module) main(process.argv.slice(2));

module.exports = operations;
