// Diseño: los colores y la fuente reales deben ser los de las variables de estilos.css (docs/diseno.md).
const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const pantalla = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

test.beforeEach(async ({ page }) => {
  await page.goto(pantalla);
});

test('Los botones usan el color principal del diseño', async ({ page }) => {
  const r = await page.evaluate(() => {
    const raiz = getComputedStyle(document.documentElement);
    const muestra = document.createElement('div');
    muestra.style.color = raiz.getPropertyValue('--color-primario').trim();
    document.body.appendChild(muestra);
    const esperado = getComputedStyle(muestra).color;
    muestra.remove();
    return {
      esperado,
      reales: ['btn-iva', 'btn-quitar', 'btn-descuento'].map((id) => getComputedStyle(document.getElementById(id)).backgroundColor),
    };
  });
  for (const real of r.reales) expect(real).toBe(r.esperado);
});

test('El texto usa la fuente y el color del diseño', async ({ page }) => {
  const r = await page.evaluate(() => {
    const raiz = getComputedStyle(document.documentElement);
    const muestra = document.createElement('div');
    muestra.style.color = raiz.getPropertyValue('--color-texto').trim();
    document.body.appendChild(muestra);
    const colorEsperado = getComputedStyle(muestra).color;
    muestra.remove();
    return {
      fuenteEsperada: raiz.getPropertyValue('--fuente').trim(),
      fuente: getComputedStyle(document.body).fontFamily,
      colorEsperado,
      color: getComputedStyle(document.body).color,
    };
  });
  expect(r.fuente).toBe(r.fuenteEsperada);
  expect(r.color).toBe(r.colorEsperado);
});

test('Ninguna pantalla define colores propios fuera de estilos.css', async ({ page }) => {
  const html = await page.content();
  expect(html).not.toMatch(/<style[\s>]/i);
  expect(html).not.toMatch(/style="[^"]*(color|background)/i);
});
