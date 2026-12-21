const test = require('node:test');
const assert = require('node:assert');
const { calcularIva } = require('../src/iva.js');

test('calcula el IVA y el total de 100', () => {
  assert.deepStrictEqual(calcularIva(100), { iva: 16, total: 116 });
});

test('el precio 0 da IVA 0 y total 0', () => {
  assert.deepStrictEqual(calcularIva(0), { iva: 0, total: 0 });
});

test('redondea a 2 decimales', () => {
  assert.deepStrictEqual(calcularIva(10.55), { iva: 1.69, total: 12.24 });
});

test('un precio negativo lanza un error en español', () => {
  assert.throws(() => calcularIva(-5), /negativo/);
});

test('un valor no numérico lanza un error en español', () => {
  assert.throws(() => calcularIva('abc'), /número válido/);
});
