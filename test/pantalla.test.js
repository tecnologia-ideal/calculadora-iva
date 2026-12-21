const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('la página muestra el título y la descripción', () => {
  assert.match(html, /<h1>Calculadora de IVA y precios<\/h1>/);
  assert.match(html, /Escribe un precio para calcular su IVA\./);
});

test('la página se adapta a celular y tiene el campo de precio', () => {
  assert.match(html, /name="viewport"/);
  assert.match(html, /id="precio"/);
});
