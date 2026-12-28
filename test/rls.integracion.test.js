// Prueba con 2 usuarios contra un proyecto de PRUEBA de Supabase (nunca el real).
// Solo corre si están estas variables; sin ellas se omite (el CI normal no las tiene):
// SUPABASE_URL, SUPABASE_ANON_KEY, PRUEBA_USUARIO_A_CORREO, PRUEBA_USUARIO_A_CLAVE, PRUEBA_USUARIO_B_CORREO, PRUEBA_USUARIO_B_CLAVE
const test = require('node:test');
const assert = require('node:assert');

const e = process.env;
const faltan = !(e.SUPABASE_URL && e.SUPABASE_ANON_KEY && e.PRUEBA_USUARIO_A_CORREO && e.PRUEBA_USUARIO_A_CLAVE && e.PRUEBA_USUARIO_B_CORREO && e.PRUEBA_USUARIO_B_CLAVE);

async function entrar(correo, clave) {
  const r = await fetch(`${e.SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: e.SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: correo, password: clave }),
  });
  assert.strictEqual(r.status, 200, 'no se pudo entrar con el usuario de prueba');
  const j = await r.json();
  return { token: j.access_token, id: j.user.id };
}

function api(token) {
  const cab = { apikey: e.SUPABASE_ANON_KEY, 'Content-Type': 'application/json', Prefer: 'return=representation' };
  if (token) cab.Authorization = `Bearer ${token}`;
  const url = `${e.SUPABASE_URL}/rest/v1/historial_calculos`;
  return {
    insertar: (cuerpo) => fetch(url, { method: 'POST', headers: cab, body: JSON.stringify(cuerpo) }),
    leer: () => fetch(`${url}?select=*`, { headers: cab }),
    borrar: () => fetch(`${url}?operacion=eq.iva`, { method: 'DELETE', headers: cab }),
    editar: () => fetch(`${url}?operacion=eq.iva`, { method: 'PATCH', headers: cab, body: JSON.stringify({ precio: 1 }) }),
  };
}

test('RLS con 2 usuarios', { skip: faltan && 'faltan las variables de la base de prueba' }, async () => {
  const A = await entrar(e.PRUEBA_USUARIO_A_CORREO, e.PRUEBA_USUARIO_A_CLAVE);
  const B = await entrar(e.PRUEBA_USUARIO_B_CORREO, e.PRUEBA_USUARIO_B_CLAVE);
  const marca = Number((Date.now() % 100000) / 100);

  // A guarda un cálculo a su nombre.
  const alta = await api(A.token).insertar({ operacion: 'iva', precio: marca, resultado: { iva: 1, total: 2 } });
  assert.strictEqual(alta.status, 201);
  assert.strictEqual((await alta.json())[0].user_id, A.id);

  // B no ve lo de A.
  const deB = await (await api(B.token).leer()).json();
  assert.ok(!deB.some((f) => Number(f.precio) === marca), 'B no debe ver los cálculos de A');

  // B no puede escribir a nombre de A.
  const falso = await api(B.token).insertar({ user_id: A.id, operacion: 'iva', precio: 1, resultado: { total: 1 } });
  assert.ok(falso.status >= 400, 'B no debe poder guardar a nombre de A');

  // Nadie edita ni borra.
  const borrar = await api(A.token).borrar();
  assert.ok(borrar.status >= 400 || (await borrar.json()).length === 0, 'no debe poder borrar');
  const editar = await api(A.token).editar();
  assert.ok(editar.status >= 400 || (await editar.json()).length === 0, 'no debe poder editar');

  // Sin sesión no se lee ni se escribe.
  const sinLeer = await api(null).leer();
  assert.ok(sinLeer.status >= 400 || (await sinLeer.json()).length === 0, 'sin sesión no debe leer');
  const sinEscribir = await api(null).insertar({ operacion: 'iva', precio: 1, resultado: { total: 1 } });
  assert.ok(sinEscribir.status >= 400, 'sin sesión no debe escribir');
});
