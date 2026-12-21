const test = require('node:test');
const assert = require('node:assert');
const { quitarIva, aplicarDescuento } = require('../src/precios');

test('quitarIva: 116 con IVA queda en 100.00', () => {
  assert.strictEqual(quitarIva(116), 100);
});

test('quitarIva: rechaza valores negativos y no numéricos', () => {
  assert.throws(() => quitarIva(-5), /negativo/);
  assert.throws(() => quitarIva('abc'), /número válido/);
});

test('aplicarDescuento: 200 con 10 % queda en 180.00', () => {
  assert.strictEqual(aplicarDescuento(200, 10), 180);
});

test('aplicarDescuento: rechaza descuento fuera de 0 a 100 y valores inválidos', () => {
  assert.throws(() => aplicarDescuento(200, -1), /negativo/);
  assert.throws(() => aplicarDescuento(200, 101), /entre 0 y 100/);
  assert.throws(() => aplicarDescuento(-200, 10), /negativo/);
  assert.throws(() => aplicarDescuento('200', 10), /número válido/);
});

test('aplicarDescuento: redondea medio centavo hacia arriba (2.65 con 10 % queda en 2.39)', () => {
  assert.strictEqual(aplicarDescuento(2.65, 10), 2.39);
});

test('quitarIva y aplicarDescuento: rechazan entradas de abuso (NaN, infinitos, tipos raros, montos enormes)', () => {
  for (const malo of [NaN, Infinity, -Infinity, null, undefined, '100', {}, [], true, 1e10, 1e307]) {
    assert.throws(() => quitarIva(malo), Error, `quitarIva debe rechazar ${String(malo)}`);
    assert.throws(() => aplicarDescuento(malo, 10), Error, `aplicarDescuento debe rechazar ${String(malo)} como precio`);
  }
  assert.throws(() => aplicarDescuento(100, NaN), Error);
  assert.throws(() => aplicarDescuento(100, Infinity), Error);
});
