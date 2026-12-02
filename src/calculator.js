#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition       (+)  adição
 *   subtraction  (-)  subtração
 *   multiplication  (*)  multiplicação
 *   division    (/)  divisão (divisão por zero gera erro)
 *
 * Uso: node src/calculator.js <operação> <a> <b>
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
  // Módulo: resto da divisão de a por b (lança erro se b for zero)
  modulo: (a, b) => {
    if (b === 0) throw new Error('Erro: módulo por zero não é permitido.');
    return a % b;
  },
  // Potência: base elevada a exponent
  power: (base, exponent) => base ** exponent,
  // Raiz quadrada de n (lança erro se n for negativo)
  squareRoot: (n) => {
    if (n < 0) throw new Error('Erro: raiz quadrada de número negativo não é permitida.');
    return Math.sqrt(n);
  },
};

function usage() {
  return [
    'Uso: node src/calculator.js <operação> <a> <b>',
    'Operações: addition, subtraction, multiplication, division',
    'Exemplo: node src/calculator.js addition 2 3',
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
