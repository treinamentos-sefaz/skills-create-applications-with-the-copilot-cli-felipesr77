#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition       (+)  adição
 *   subtraction  (-)  subtração
 *   multiplication  (*)  multiplicação
 *   division    (/)  divisão (divisão por zero gera erro)
 *   modulo      (%)  resto da divisão
 *   power       (^)  exponenciação
 *   squareRoot       raiz quadrada
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 *      node src/calculator.js squareRoot <a>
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
  // Módulo: resto da divisão de a por b
  modulo: (a, b) => {
    if (b === 0) throw new Error('Erro: módulo por zero não é permitido.');
    return a % b;
  },
  // Potência: base elevada ao expoente
  power: (base, exponent) => {
    if (base === 0 && exponent < 0) {
      throw new Error('Erro: zero não pode ser elevado a um expoente negativo.');
    }
    const result = Math.pow(base, exponent);
    if (Number.isNaN(result)) throw new Error('Erro: potência não definida nos números reais.');
    return result;
  },
  // Raiz quadrada: definida para números não negativos
  squareRoot: (n) => {
    if (n < 0) throw new Error('Erro: raiz quadrada de número negativo não é permitida.');
    return Math.sqrt(n);
  },
};

function usage() {
  return [
    'Uso: node src/calculator.js <operação> <a> <b>',
    '     node src/calculator.js squareRoot <a>',
    'Operações: addition, subtraction, multiplication, division, modulo, power, squareRoot',
    'Exemplo: node src/calculator.js addition 2 3',
  ].join('\n');
}

function main(args) {
  const [op, rawA, rawB] = args;
  const a = Number(rawA);
  const b = Number(rawB);

  if (
    args.length !== (op === 'squareRoot' ? 2 : 3) ||
    !Object.prototype.hasOwnProperty.call(operations, op) ||
    rawA.trim() === '' || (op !== 'squareRoot' && rawB.trim() === '') ||
    Number.isNaN(a) || (op !== 'squareRoot' && Number.isNaN(b))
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
