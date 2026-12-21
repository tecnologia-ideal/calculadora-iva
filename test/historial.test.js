const test = require('node:test');
const assert = require('node:assert');
const { armarRegistro, guardarCalculo, listarHistorial } = require('../src/historial');

function clienteFalso({ sesion = true, errorBase = false, filas = [] } = {}) {
  const llamadas = { inserts: [], tablas: [] };
  const cliente = {
    auth: { getSession: async () => ({ data: { session: sesion ? { user: { id: 'u1' } } : null }, error: null }) },
    from(tabla) {
      llamadas.tablas.push(tabla);
      return {
        insert: async (registro) => { llamadas.inserts.push(registro); return { error: errorBase ? { message: 'x' } : null }; },
        select() {
          const q = { order: () => q, limit: async () => ({ data: errorBase ? null : filas, error: errorBase ? { message: 'x' } : null }) };
          return q;
        },
      };
    },
  };
  return { cliente, llamadas };
}

test('armarRegistro: arma un registro válido y no incluye user_id', () => {
  const r = armarRegistro('iva', 100, { iva: 16, total: 116 });
  assert.deepStrictEqual(r, { operacion: 'iva', precio: 100, resultado: { iva: 16, total: 116 } });
  assert.ok(!('user_id' in r));
});

test('armarRegistro: rechaza entradas de abuso', () => {
  const malos = [
    ['borrar', 100, { total: 1 }], ['iva', NaN, { total: 1 }], ['iva', Infinity, { total: 1 }], ['iva', -1, { total: 1 }],
    ['iva', 1e10, { total: 1 }], ['iva', '100', { total: 1 }], ['iva', 100, null], ['iva', 100, []],
    ['iva', 100, { total: '1' }], ['iva', 100, { total: Infinity }], [undefined, 100, { total: 1 }],
  ];
  for (const args of malos) {
    assert.throws(() => armarRegistro(...args), Error, `debe rechazar ${JSON.stringify(args)}`);
  }
});

test('guardarCalculo: con sesión guarda en historial_calculos sin user_id', async () => {
  const { cliente, llamadas } = clienteFalso();
  await guardarCalculo(cliente, 'descuento', 200, { total: 180 });
  assert.deepStrictEqual(llamadas.tablas, ['historial_calculos']);
  assert.strictEqual(llamadas.inserts.length, 1);
  assert.ok(!('user_id' in llamadas.inserts[0]));
});

test('guardarCalculo: sin sesión no escribe nada', async () => {
  const { cliente, llamadas } = clienteFalso({ sesion: false });
  await assert.rejects(() => guardarCalculo(cliente, 'iva', 100, { iva: 16, total: 116 }), /Inicia sesión/);
  assert.strictEqual(llamadas.inserts.length, 0);
});

test('guardarCalculo: si la base falla muestra un mensaje claro sin datos internos', async () => {
  const { cliente } = clienteFalso({ errorBase: true });
  await assert.rejects(() => guardarCalculo(cliente, 'iva', 100, { iva: 16, total: 116 }), /No se pudo guardar el cálculo\./);
});

test('listarHistorial: sin sesión no lee; con sesión regresa las filas', async () => {
  await assert.rejects(() => listarHistorial(clienteFalso({ sesion: false }).cliente), /Inicia sesión/);
  const filas = [{ id: '1', operacion: 'iva', precio: 100, resultado: { iva: 16, total: 116 }, creado_en: 'x' }];
  assert.deepStrictEqual(await listarHistorial(clienteFalso({ filas }).cliente), filas);
  await assert.rejects(() => listarHistorial(clienteFalso({ errorBase: true }).cliente), /No se pudo leer el historial\./);
});
