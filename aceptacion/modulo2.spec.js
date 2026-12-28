// Módulo 2: Mi historial de cálculos. Cada prueba es una línea de la lista del issue #16.
const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { instalarSupabaseFalso } = require('./apoyo/supabase-falso');

const pantalla = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const ANA = { correo: 'ana@prueba.test', clave: 'clave-de-prueba-a' };
const LUIS = { correo: 'luis@prueba.test', clave: 'clave-de-prueba-b' };

let supa;
test.beforeEach(async ({ page }) => {
  supa = await instalarSupabaseFalso(page);
  await page.goto(pantalla);
});

async function entrar(page, persona) {
  await page.fill('#correo', persona.correo);
  await page.fill('#clave', persona.clave);
  await page.click('#btn-entrar');
}
async function calcular(page, { precio = '', descuento = '', boton }) {
  await page.fill('#precio', precio);
  await page.fill('#descuento', descuento);
  await page.click(`#${boton}`);
}

test('Entro como Ana, calculo IVA de 100 y lo veo en mi historial', async ({ page }) => {
  await entrar(page, ANA);
  await expect(page.locator('#quien')).toHaveText(ANA.correo);
  await calcular(page, { precio: '100', boton: 'btn-iva' });
  await expect(page.locator('#resultado')).toHaveText('IVA: 16.00 · Total: 116.00');
  await expect(page.locator('#historial li')).toHaveText(['IVA de 100.00: IVA 16.00, total 116.00']);
});

test('Los tres cálculos aparecen en el historial, el más reciente arriba', async ({ page }) => {
  await entrar(page, ANA);
  await calcular(page, { precio: '100', boton: 'btn-iva' });
  await expect(page.locator('#historial li')).toHaveCount(1);
  await calcular(page, { precio: '116', boton: 'btn-quitar' });
  await expect(page.locator('#historial li')).toHaveCount(2);
  await calcular(page, { precio: '200', descuento: '10', boton: 'btn-descuento' });
  await expect(page.locator('#historial li')).toHaveText([
    'Descuento de 10 % sobre 200.00: precio final 180.00',
    'Quitar IVA de 116.00: precio sin IVA 100.00',
    'IVA de 100.00: IVA 16.00, total 116.00',
  ]);
});

test('Luis no ve nada de lo que calculó Ana', async ({ page }) => {
  await entrar(page, ANA);
  await calcular(page, { precio: '100', boton: 'btn-iva' });
  await expect(page.locator('#historial li')).toHaveCount(1);
  await page.click('#btn-salir');
  await expect(page.locator('#seccion-historial')).toBeHidden();
  await entrar(page, LUIS);
  await expect(page.locator('#quien')).toHaveText(LUIS.correo);
  await expect(page.locator('#historial li')).toHaveCount(0);
  await expect(page.locator('#aviso-historial')).toHaveText('Todavía no hay cálculos guardados.');
  await calcular(page, { precio: '200', boton: 'btn-iva' });
  await expect(page.locator('#historial li')).toHaveText(['IVA de 200.00: IVA 32.00, total 232.00']);
});

test('Sin entrar, calculo 100: veo el resultado y no hay historial ni se guarda nada', async ({ page }) => {
  await calcular(page, { precio: '100', boton: 'btn-iva' });
  await expect(page.locator('#resultado')).toHaveText('IVA: 16.00 · Total: 116.00');
  await expect(page.locator('#seccion-historial')).toBeHidden();
  expect(supa.peticiones.inserts).toBe(0);
});

test('Con sesión, "abc" muestra el error y no se guarda', async ({ page }) => {
  await entrar(page, ANA);
  await expect(page.locator('#quien')).toHaveText(ANA.correo);
  await calcular(page, { precio: 'abc', boton: 'btn-iva' });
  await expect(page.locator('#mensaje')).toHaveText('Escribe solo números');
  await expect(page.locator('#historial li')).toHaveCount(0);
  expect(supa.peticiones.inserts).toBe(0);
});

test('Con una contraseña mala veo "Correo o contraseña incorrectos"', async ({ page }) => {
  await entrar(page, { correo: ANA.correo, clave: 'otra-clave' });
  await expect(page.locator('#aviso-acceso')).toHaveText('Correo o contraseña incorrectos');
  await expect(page.locator('#seccion-historial')).toBeHidden();
});

test('El precio se guarda exacto: 10.075 se muestra como 10.075', async ({ page }) => {
  await entrar(page, ANA);
  await calcular(page, { precio: '10.075', boton: 'btn-iva' });
  await expect(page.locator('#historial li')).toHaveText(['IVA de 10.075: IVA 1.61, total 11.69']);
});

test('Se ve bien en el celular con el historial abierto', async ({ page }) => {
  await entrar(page, ANA);
  await calcular(page, { precio: '200', descuento: '10', boton: 'btn-descuento' });
  await expect(page.locator('#historial li')).toHaveCount(1);
  const sinDesborde = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(sinDesborde).toBe(true);
});
