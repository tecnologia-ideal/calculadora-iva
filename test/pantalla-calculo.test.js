const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('la pantalla tiene los campos y botones de cálculo', () => {
  for (const id of ['precio', 'descuento', 'btn-iva', 'btn-quitar', 'btn-descuento', 'mensaje', 'resultado']) {
    assert.match(html, new RegExp(`id="${id}"`), `falta ${id}`);
  }
});

test('la pantalla carga los módulos de cálculo y su script', () => {
  for (const s of ['src/iva.js', 'src/precios.js', 'src/validar.js', 'app.js']) {
    assert.ok(html.includes(`<script src="${s}">`), `falta ${s}`);
  }
});

test('los módulos funcionan también en el navegador (objeto global Calc)', () => {
  const vm = require('node:vm');
  const contexto = { globalThis: {} };
  contexto.globalThis = contexto;
  vm.createContext(contexto);
  for (const f of ['iva', 'precios', 'validar']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', `${f}.js`), 'utf8'), contexto);
  }
  assert.strictEqual(typeof contexto.Calc.calcularIva, 'function');
  assert.strictEqual(typeof contexto.Calc.quitarIva, 'function');
  assert.strictEqual(typeof contexto.Calc.aplicarDescuento, 'function');
  assert.strictEqual(typeof contexto.Calc.validarPrecio, 'function');
});
