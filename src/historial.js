// Funciona en Node (pruebas) y en el navegador (objeto global Calc).
(function (exportar) {
  // Lógica del historial de cálculos por usuario. Recibe el cliente de Supabase para poder probarla sin red.
  const OPERACIONES = ['iva', 'quitar_iva', 'descuento'];
  const PRECIO_MAXIMO = 1e9;

  function armarRegistro(operacion, precio, resultado) {
    if (!OPERACIONES.includes(operacion)) {
      throw new Error('La operación no es válida.');
    }
    if (typeof precio !== 'number' || !Number.isFinite(precio) || precio < 0 || precio > PRECIO_MAXIMO) {
      throw new Error('El precio no es válido.');
    }
    if (resultado === null || typeof resultado !== 'object' || Array.isArray(resultado)) {
      throw new Error('El resultado no es válido.');
    }
    for (const valor of Object.values(resultado)) {
      if (typeof valor !== 'number' || !Number.isFinite(valor)) {
        throw new Error('El resultado no es válido.');
      }
    }
    // No se envía user_id: la base lo pone con la sesión (auth.uid()).
    return { operacion, precio, resultado };
  }

  async function haySesion(cliente) {
    const { data, error } = await cliente.auth.getSession();
    return !error && Boolean(data && data.session);
  }

  // Precio tal como se escribió: 2 decimales, o los que haya si son más (10.075 se muestra como 10.075).
  function formatoPrecio(valor) {
    const n = Number(valor);
    if (!Number.isFinite(n)) return String(valor);
    let texto = String(n);
    if (/e/i.test(texto)) texto = n.toFixed(12).replace(/0+$/, '').replace(/\.$/, '');
    const decimales = (texto.split('.')[1] || '').length;
    return decimales > 2 ? texto : n.toFixed(2);
  }

  // Texto para una fila del historial, en lenguaje normal.
  function describir(fila) {
    const precio = formatoPrecio(fila.precio);
    const r = fila.resultado || {};
    if (fila.operacion === 'iva') {
      return 'IVA de ' + precio + ': IVA ' + formatoPrecio(r.iva) + ', total ' + formatoPrecio(r.total);
    }
    if (fila.operacion === 'quitar_iva') {
      return 'Quitar IVA de ' + precio + ': precio sin IVA ' + formatoPrecio(r.sin_iva);
    }
    if (fila.operacion === 'descuento') {
      const porcentaje = r.porcentaje === undefined ? '' : formatoPrecio(r.porcentaje).replace(/\.00$/, '') + ' % sobre ';
      return 'Descuento de ' + porcentaje + precio + ': precio final ' + formatoPrecio(r.final);
    }
    return 'Cálculo de ' + precio;
  }

  async function guardarCalculo(cliente, operacion, precio, resultado) {
    const registro = armarRegistro(operacion, precio, resultado);
    if (!(await haySesion(cliente))) {
      throw new Error('Inicia sesión para guardar tu historial.');
    }
    const { error } = await cliente.from('historial_calculos').insert(registro);
    if (error) {
      throw new Error('No se pudo guardar el cálculo.');
    }
  }

  async function listarHistorial(cliente) {
    if (!(await haySesion(cliente))) {
      throw new Error('Inicia sesión para ver tu historial.');
    }
    const { data, error } = await cliente
      .from('historial_calculos')
      .select('id, operacion, precio, resultado, creado_en')
      .order('creado_en', { ascending: false })
      .limit(50);
    if (error) {
      throw new Error('No se pudo leer el historial.');
    }
    return data;
  }

  Object.assign(exportar, { armarRegistro, guardarCalculo, listarHistorial, haySesion, formatoPrecio, describir, OPERACIONES });
})(typeof module !== 'undefined' ? module.exports : (globalThis.Calc = globalThis.Calc || {}));
