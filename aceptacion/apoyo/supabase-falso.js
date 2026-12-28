// Supabase simulado para las pruebas de pantalla: acceso con correo y contraseña e historial por usuario.
// Imita lo que hace la base real (cada persona solo ve lo suyo). La separación real se prueba aparte, con
// test/rls.integracion.test.js contra el proyecto de PRUEBA de Supabase. Los datos de aquí son inventados.
const URL_FALSA = 'https://prueba.supabase.test';
const USUARIOS = {
  'ana@prueba.test': { id: 'u-ana', clave: 'clave-de-prueba-a' },
  'luis@prueba.test': { id: 'u-luis', clave: 'clave-de-prueba-b' },
};

function base64url(objeto) {
  return Buffer.from(JSON.stringify(objeto)).toString('base64url');
}
function tokenDe(usuarioId, correo) {
  const ahora = Math.floor(Date.now() / 1000);
  return [base64url({ alg: 'HS256', typ: 'JWT' }), base64url({ sub: usuarioId, email: correo, role: 'authenticated', aud: 'authenticated', exp: ahora + 3600 }), 'firma-de-prueba'].join('.');
}
function usuarioDelToken(cabecera) {
  const token = (cabecera || '').replace(/^Bearer /i, '');
  const partes = token.split('.');
  if (partes.length !== 3) return null;
  try { return JSON.parse(Buffer.from(partes[1], 'base64url').toString()).sub || null; } catch (e) { return null; }
}

async function instalarSupabaseFalso(page) {
  const filas = [];
  const peticiones = { inserts: 0 };
  let contador = 0;
  await page.addInitScript((url) => {
    Object.defineProperty(window, 'CONFIG_SUPABASE', { value: { url, anonKey: 'llave-anon-de-prueba' }, writable: false, configurable: false });
  }, URL_FALSA);
  const cors = {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': '*',
    'access-control-allow-methods': 'GET,POST,OPTIONS',
    'access-control-expose-headers': '*',
  };
  await page.route(URL_FALSA + '/**', async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (url.pathname === '/auth/v1/token') {
      const datos = JSON.parse(req.postData() || '{}');
      const u = USUARIOS[datos.email];
      if (!u || u.clave !== datos.password) {
        return route.fulfill({ status: 400, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify({ code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' }) });
      }
      const ahora = Math.floor(Date.now() / 1000);
      return route.fulfill({ status: 200, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify({
        access_token: tokenDe(u.id, datos.email), token_type: 'bearer', expires_in: 3600, expires_at: ahora + 3600, refresh_token: 'refresco-' + u.id,
        user: { id: u.id, aud: 'authenticated', role: 'authenticated', email: datos.email, app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' },
      }) });
    }
    if (url.pathname === '/rest/v1/historial_calculos') {
      const quien = usuarioDelToken(req.headers()['authorization']);
      if (!quien) return route.fulfill({ status: 401, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify({ message: 'JWT inválido' }) });
      if (req.method() === 'POST') {
        const registro = JSON.parse(req.postData() || '{}');
        peticiones.inserts++;
        filas.push({ id: ++contador, user_id: quien, creado_en: new Date(Date.now() + contador).toISOString(), ...registro });
        return route.fulfill({ status: 201, headers: cors, body: '' });
      }
      const mias = filas.filter((f) => f.user_id === quien).sort((a, b) => (a.creado_en < b.creado_en ? 1 : -1)).slice(0, 50);
      return route.fulfill({ status: 200, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify(mias) });
    }
    return route.fulfill({ status: 404, headers: cors, body: '{}' });
  });
  return { peticiones };
}

module.exports = { instalarSupabaseFalso, USUARIOS };
