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

test('calcularIva: redondea bien un precio con más de dos decimales (10.075 -> total 11.69)', () => {
  assert.deepStrictEqual(calcularIva(10.075), { iva: 1.61, total: 11.69 });
});

test('calcularIva: rechaza entradas de abuso (NaN, infinitos, tipos raros, montos enormes)', () => {
  for (const malo of [NaN, Infinity, -Infinity, null, undefined, '100', {}, [], true, 1e10, 1e307, Number.MAX_VALUE]) {
    assert.throws(() => calcularIva(malo), Error, `debe rechazar ${String(malo)}`);
  }
});

test('calcularIva: precios muy pequeños y grandes con más de dos decimales', () => {
  assert.deepStrictEqual(calcularIva(0.000001), { iva: 0, total: 0 });
  assert.deepStrictEqual(calcularIva(100000000.0049), { iva: 16000000, total: 116000000 });
  assert.deepStrictEqual(calcularIva(0.03), { iva: 0, total: 0.03 });
  assert.deepStrictEqual(calcularIva(0.05), { iva: 0.01, total: 0.06 });
});

test('calcularIva: medio centavo exacto en precios con 3 decimales (10000.005 -> total 11600.01)', () => {
  assert.deepStrictEqual(calcularIva(10000.005), { iva: 1600, total: 11600.01 });
  assert.deepStrictEqual(calcularIva(10.075), { iva: 1.61, total: 11.69 });
});
