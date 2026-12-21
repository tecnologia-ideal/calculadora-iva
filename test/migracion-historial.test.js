const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const carpeta = path.join(__dirname, '..', 'supabase', 'migrations');
const archivo = fs.readdirSync(carpeta).find((f) => f.endsWith('_historial_calculos.sql'));
const sql = archivo ? fs.readFileSync(path.join(carpeta, archivo), 'utf8').toLowerCase() : '';

test('la migración del historial existe', () => {
  assert.ok(archivo, 'falta la migración');
});

test('activa RLS y limita lectura y escritura al dueño', () => {
  assert.match(sql, /enable row level security/);
  assert.match(sql, /for select to authenticated\s+using \(user_id = \(select auth\.uid\(\)\)\)/);
  assert.match(sql, /for insert to authenticated\s+with check \(user_id = \(select auth\.uid\(\)\)\)/);
});

test('no hay políticas de update ni delete y el rol anónimo no tiene acceso', () => {
  assert.doesNotMatch(sql, /for (update|delete|all)/);
  assert.match(sql, /revoke all on public\.historial_calculos from anon/);
  assert.match(sql, /grant select, insert on public\.historial_calculos to authenticated/);
});

test('no borra ni cambia datos existentes', () => {
  assert.doesNotMatch(sql, /\b(drop|truncate)\b/);
  assert.doesNotMatch(sql, /^\s*(delete from|update\s)/m);
  assert.doesNotMatch(sql, /alter table (?!public\.historial_calculos)/);
});

test('user_id viene de la sesión y no de lo que mande el navegador', () => {
  assert.match(sql, /user_id uuid not null default auth\.uid\(\)/);
});

test('el precio se guarda sin redondear a centavos', () => {
  assert.match(sql, /precio numeric\(22, 12\)/);
  assert.doesNotMatch(sql, /numeric\(14, 2\)/);
});
