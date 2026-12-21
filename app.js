// Pantalla de la calculadora: cálculo, acceso con Supabase Auth e historial por usuario.
(function () {
  const $ = (id) => document.getElementById(id);
  const { calcularIva, quitarIva, aplicarDescuento, validarPrecio, guardarCalculo, listarHistorial } = globalThis.Calc;
  const config = globalThis.CONFIG_SUPABASE;
  const cliente = config && config.url && config.anonKey && globalThis.supabase
    ? globalThis.supabase.createClient(config.url, config.anonKey)
    : null;

  function dinero(n) { return n.toFixed(2); }
  function mostrar(id, texto) { $(id).textContent = texto; }

  function leerPrecio() {
    const v = validarPrecio($('precio').value);
    if (!v.valido) { mostrar('mensaje', v.mensaje); return null; }
    mostrar('mensaje', '');
    return v.valor;
  }

  async function guardarSiHaySesion(operacion, precio, resultado) {
    if (!cliente) return;
    try {
      await guardarCalculo(cliente, operacion, precio, resultado);
      await refrescarHistorial();
    } catch (e) {
      mostrar('aviso-historial', e.message);
    }
  }

  async function calcular(operacion) {
    const precio = leerPrecio();
    if (precio === null) return;
    try {
      let resultado;
      if (operacion === 'iva') {
        resultado = calcularIva(precio);
        mostrar('resultado', 'IVA: ' + dinero(resultado.iva) + ' · Total: ' + dinero(resultado.total));
      } else if (operacion === 'quitar_iva') {
        resultado = { sin_iva: quitarIva(precio) };
        mostrar('resultado', 'Precio sin IVA: ' + dinero(resultado.sin_iva));
      } else {
        const d = validarPrecio($('descuento').value);
        if (!d.valido) { mostrar('mensaje', d.mensaje); return; }
        resultado = { final: aplicarDescuento(precio, d.valor) };
        mostrar('resultado', 'Precio final: ' + dinero(resultado.final));
      }
      await guardarSiHaySesion(operacion, precio, resultado);
    } catch (e) {
      mostrar('mensaje', e.message);
    }
  }

  let generacion = 0;

  async function refrescarHistorial() {
    const lista = $('historial');
    const miGeneracion = ++generacion;
    lista.textContent = '';
    if (!cliente) return;
    try {
      const filas = await listarHistorial(cliente);
      // Si mientras tanto cambió la sesión o se pidió otra lectura, esta respuesta ya no vale.
      if (miGeneracion !== generacion) return;
      mostrar('aviso-historial', filas.length ? '' : 'Todavía no hay cálculos guardados.');
      for (const f of filas) {
        const li = document.createElement('li');
        li.textContent = new Date(f.creado_en).toLocaleString('es-MX') + ' · ' + f.operacion + ' · precio ' + String(Number(f.precio)) + ' · ' + JSON.stringify(f.resultado);
        lista.appendChild(li);
      }
    } catch (e) {
      if (miGeneracion === generacion) mostrar('aviso-historial', e.message);
    }
  }

  async function acceder(crear) {
    if (!cliente) { mostrar('aviso-acceso', 'Falta configurar Supabase (config.js).'); return; }
    const credenciales = { email: $('correo').value.trim(), password: $('clave').value };
    const { error } = crear ? await cliente.auth.signUp(credenciales) : await cliente.auth.signInWithPassword(credenciales);
    $('clave').value = '';
    mostrar('aviso-acceso', error ? 'No se pudo entrar. Revisa tu correo y contraseña.' : (crear ? 'Cuenta creada. Revisa tu correo si te pide confirmar.' : ''));
    await refrescarSesion();
  }

  async function refrescarSesion() {
    let sesion = null;
    if (cliente) { sesion = (await cliente.auth.getSession()).data.session; }
    $('acceso').hidden = Boolean(sesion);
    $('cuenta').hidden = !sesion;
    mostrar('quien', sesion ? sesion.user.email : '');
    await refrescarHistorial();
  }

  $('btn-iva').addEventListener('click', () => calcular('iva'));
  $('btn-quitar').addEventListener('click', () => calcular('quitar_iva'));
  $('btn-descuento').addEventListener('click', () => calcular('descuento'));
  $('btn-entrar').addEventListener('click', () => acceder(false));
  $('btn-crear').addEventListener('click', () => acceder(true));
  $('btn-salir').addEventListener('click', async () => { if (cliente) { await cliente.auth.signOut({ scope: 'local' }); } await refrescarSesion(); });
  // Si la sesión cambia en otra pestaña (o se vence), esta pantalla se actualiza sola.
  // Se difiere con setTimeout para no llamar a Supabase dentro del propio aviso (puede bloquearse).
  if (cliente) {
    cliente.auth.onAuthStateChange(() => { setTimeout(refrescarSesion, 0); });
  }
  refrescarSesion();
})();
