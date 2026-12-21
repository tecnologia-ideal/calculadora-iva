const test = require('node:test');
const assert = require('node:assert');
const { validarPrecio } = require('../src/validar');

test('campo vacío o solo espacios pide escribir un precio', () => {
  for (const texto of ['', '   ']) {
    const r = validarPrecio(texto);
    assert.strictEqual(r.valido, false);
    assert.strictEqual(r.mensaje, 'Escribe un precio');
  }
});

test('texto que no es número pide escribir solo números', () => {
  const r = validarPrecio('abc');
  assert.strictEqual(r.valido, false);
  assert.strictEqual(r.mensaje, 'Escribe solo números');
});

test('acepta números válidos con o sin decimales', () => {
  assert.deepStrictEqual(validarPrecio('100'), { valido: true, valor: 100, mensaje: '' });
  assert.strictEqual(validarPrecio('100.50').valor, 100.5);
  assert.strictEqual(validarPrecio('100.50').valido, true);
});

test('validarPrecio: rechaza un número tan grande que se vuelve infinito', () => {
  const r = validarPrecio('9'.repeat(309));
  assert.strictEqual(r.valido, false);
  assert.strictEqual(r.valor, null);
});

test('validarPrecio: rechaza entradas de abuso (tipos raros, notación científica, HTML, negativos)', () => {
  for (const malo of [{}, [], true, '1e5', '-5', '<script>alert(1)</script>', 'NaN', 'Infinity', '1,5']) {
    const r = validarPrecio(malo);
    assert.strictEqual(r.valido, false, `debe rechazar ${String(malo)}`);
  }
  assert.strictEqual(validarPrecio(null).mensaje, 'Escribe un precio');
  assert.strictEqual(validarPrecio(undefined).mensaje, 'Escribe un precio');
});
