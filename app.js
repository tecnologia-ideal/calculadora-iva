// Pantalla de la calculadora: cálculo, acceso con Supabase Auth e historial por usuario.
(function () {
  const $ = (id) => document.getElementById(id);
  const { calcularIva, quitarIva, aplicarDescuento, validarPrecio, guardarCalculo, listarHistorial, haySesion, describir } = globalThis.Calc;
  const config = globalThis.CONFIG_SUPABASE;
  const cliente = config && config.url && config.anonKey && globalThis.supabase
    ? globalThis.supabase.createClient(config.url, config.anonKey)
    : null;

  function dinero(n) { return n.toFixed(2); }
  function mostrar(id, texto) { $(id).textContent = texto; }

  async function guardarSiHaySesion(operacion, precio, resultado) {
    // Sin sesión se puede calcular, pero no se guarda nada.
    if (!cliente || !(await haySesion(cliente))) return;
    try {
      await guardarCalculo(cliente, operacion, precio, resultado);
      await refrescarHistorial();
    } catch (e) {
      mostrar('aviso-historial', 'Tu cálculo se hizo, pero no se pudo guardar en tu historial.');
    }
  }

  async function calcular(operacion) {
    mostrar('resultado', '');
    const p = validarPrecio($('precio').value);
    if (!p.valido) { mostrar('mensaje', p.mensaje); return; }
    mostrar('mensaje', '');
    try {
      let resultado;
      if (operacion === 'iva') {
        const r = calcularIva(p.valor);
        resultado = { iva: r.iva, total: r.total };
        mostrar('resultado', 'IVA: ' + dinero(r.iva) + ' · Total: ' + dinero(r.total));
      } else if (operacion === 'quitar_iva') {
        resultado = { sin_iva: quitarIva(p.valor) };
        mostrar('resultado', 'Precio sin IVA: ' + dinero(resultado.sin_iva));
      } else {
        const d = validarPrecio($('descuento').value);
        if (!d.valido) { mostrar('mensaje', d.mensaje === 'Escribe un precio' ? 'Escribe el descuento' : d.mensaje); return; }
        resultado = { final: aplicarDescuento(p.valor, d.valor), porcentaje: d.valor };
        mostrar('resultado', 'Precio final: ' + dinero(resultado.final));
      }
      await guardarSiHaySesion(operacion, p.valor, resultado);
    } catch (e) {
      mostrar('mensaje', e.message);
    }
  }

  let generacion = 0;

  async function refrescarHistorial() {
    const lista = $('historial');
    const miGeneracion = ++generacion;
    lista.textContent = '';
    mostrar('aviso-historial', '');
    if (!cliente) return;
    try {
      const filas = await listarHistorial(cliente);
      // Si mientras tanto cambió la sesión o se pidió otra lectura, esta respuesta ya no vale.
      if (miGeneracion !== generacion) return;
      mostrar('aviso-historial', filas.length ? '' : 'Todavía no hay cálculos guardados.');
      for (const f of filas) {
        const li = document.createElement('li');
        li.textContent = describir(f);
        lista.appendChild(li);
      }
    } catch (e) {
      if (miGeneracion === generacion) mostrar('aviso-historial', 'No se pudo leer tu historial.');
    }
  }

  async function entrar() {
    if (!cliente) { mostrar('aviso-acceso', 'Falta configurar Supabase (config.js).'); return; }
    const credenciales = { email: $('correo').value.trim(), password: $('clave').value };
    const { error } = await cliente.auth.signInWithPassword(credenciales);
    $('clave').value = '';
    mostrar('aviso-acceso', error ? 'Correo o contraseña incorrectos' : '');
    await refrescarSesion();
  }

  async function refrescarSesion() {
    let sesion = null;
    if (cliente) { sesion = (await cliente.auth.getSession()).data.session; }
    $('acceso').hidden = Boolean(sesion);
    $('cuenta').hidden = !sesion;
    $('seccion-historial').hidden = !sesion;
    mostrar('quien', sesion ? sesion.user.email : '');
    if (sesion) { await refrescarHistorial(); } else { generacion++; $('historial').textContent = ''; mostrar('aviso-historial', ''); }
  }

  $('btn-iva').addEventListener('click', () => calcular('iva'));
  $('btn-quitar').addEventListener('click', () => calcular('quitar_iva'));
  $('btn-descuento').addEventListener('click', () => calcular('descuento'));
  $('btn-entrar').addEventListener('click', entrar);
  $('btn-salir').addEventListener('click', async () => { if (cliente) { await cliente.auth.signOut({ scope: 'local' }); } await refrescarSesion(); });
  // Si la sesión cambia en otra pestaña (o se vence), esta pantalla se actualiza sola.
  // Se difiere con setTimeout para no llamar a Supabase dentro del propio aviso (puede bloquearse).
  if (cliente) {
    cliente.auth.onAuthStateChange(() => { setTimeout(refrescarSesion, 0); });
  }
  refrescarSesion();
})();
