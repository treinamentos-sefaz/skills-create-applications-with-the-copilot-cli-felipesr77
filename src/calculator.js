#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add       (+)  adição
 *   subtract  (-)  subtração
 *   multiply  (*)  multiplicação
 *   divide    (/)  divisão (divisão por zero gera erro)
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 */

const operations = {
  // Adição: a + b
  add: (a, b) => a + b,
  // Subtração: a - b
  subtract: (a, b) => a - b,
  // Multiplicação: a * b
  multiply: (a, b) => a * b,
  // Divisão: a / b (lança erro se b for zero)
  divide: (a, b) => {
    if (b === 0) throw new Error('Erro: divisão por zero não é permitida.');
    return a / b;
  },
};

function usage() {
  return [
    'Uso: node src/calculator.js <operação> <a> <b>',
    'Operações: add, subtract, multiply, divide',
    'Exemplo: node src/calculator.js add 2 3',
  ].join('\n');
}

function main(args) {
  const [op, rawA, rawB] = args;
  const a = Number(rawA);
  const b = Number(rawB);

  if (
    args.length !== 3 ||
    !Object.prototype.hasOwnProperty.call(operations, op) ||
    rawA.trim() === '' || rawB.trim() === '' ||
    Number.isNaN(a) || Number.isNaN(b)
  ) {
    console.error(usage());
    process.exit(1);
  }

  try {
    console.log(operations[op](a, b));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

if (require.main === module) main(process.argv.slice(2));

module.exports = operations;
