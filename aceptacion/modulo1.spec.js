// Módulo 1: Calcular IVA y descuentos. Cada prueba es una línea de la lista del issue #11.
const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const pantalla = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

test.beforeEach(async ({ page }) => {
  await page.goto(pantalla);
});

async function calcular(page, { precio = '', descuento = '', boton }) {
  await page.fill('#precio', precio);
  await page.fill('#descuento', descuento);
  await page.click(`#${boton}`);
}

test('Escribo 100, toco Calcular IVA y veo IVA 16.00 y total 116.00', async ({ page }) => {
  await calcular(page, { precio: '100', boton: 'btn-iva' });
  await expect(page.locator('#resultado')).toHaveText('IVA: 16.00 · Total: 116.00');
});

test('Escribo 116, toco Quitar IVA y veo precio sin IVA 100.00', async ({ page }) => {
  await calcular(page, { precio: '116', boton: 'btn-quitar' });
  await expect(page.locator('#resultado')).toHaveText('Precio sin IVA: 100.00');
});

test('Escribo 200 y descuento 10, toco Aplicar descuento y veo precio final 180.00', async ({ page }) => {
  await calcular(page, { precio: '200', descuento: '10', boton: 'btn-descuento' });
  await expect(page.locator('#resultado')).toHaveText('Precio final: 180.00');
});

test('Descuento 150 muestra un mensaje claro y no calcula', async ({ page }) => {
  await calcular(page, { precio: '200', descuento: '150', boton: 'btn-descuento' });
  await expect(page.locator('#mensaje')).toContainText('entre 0 y 100');
  await expect(page.locator('#resultado')).toHaveText('');
});

test('Dejo el precio vacío y veo "Escribe un precio"', async ({ page }) => {
  await calcular(page, { boton: 'btn-iva' });
  await expect(page.locator('#mensaje')).toHaveText('Escribe un precio');
});

test('Escribo "abc" y veo "Escribe solo números"', async ({ page }) => {
  await calcular(page, { precio: 'abc', boton: 'btn-iva' });
  await expect(page.locator('#mensaje')).toHaveText('Escribe solo números');
});

test('Se ve bien en el celular: nada se sale de la pantalla', async ({ page }) => {
  await calcular(page, { precio: '200', descuento: '10', boton: 'btn-descuento' });
  const sinDesborde = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(sinDesborde).toBe(true);
});
