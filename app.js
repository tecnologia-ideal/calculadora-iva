// Pantalla de la calculadora: IVA, quitar IVA y descuentos, con mensajes claros.
(function () {
  const $ = (id) => document.getElementById(id);
  const { calcularIva, quitarIva, aplicarDescuento, validarPrecio } = globalThis.Calc;

  function dinero(n) { return n.toFixed(2); }
  function mostrar(id, texto) { $(id).textContent = texto; }

  function calcular(operacion) {
    mostrar('resultado', '');
    const p = validarPrecio($('precio').value);
    if (!p.valido) { mostrar('mensaje', p.mensaje); return; }
    mostrar('mensaje', '');
    try {
      if (operacion === 'iva') {
        const r = calcularIva(p.valor);
        mostrar('resultado', 'IVA: ' + dinero(r.iva) + ' · Total: ' + dinero(r.total));
      } else if (operacion === 'quitar_iva') {
        mostrar('resultado', 'Precio sin IVA: ' + dinero(quitarIva(p.valor)));
      } else {
        const d = validarPrecio($('descuento').value);
        if (!d.valido) { mostrar('mensaje', d.mensaje === 'Escribe un precio' ? 'Escribe el descuento' : d.mensaje); return; }
        mostrar('resultado', 'Precio final: ' + dinero(aplicarDescuento(p.valor, d.valor)));
      }
    } catch (e) {
      mostrar('mensaje', e.message);
    }
  }

  $('btn-iva').addEventListener('click', () => calcular('iva'));
  $('btn-quitar').addEventListener('click', () => calcular('quitar_iva'));
  $('btn-descuento').addEventListener('click', () => calcular('descuento'));
})();
