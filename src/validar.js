// Funciona en Node (pruebas) y en el navegador (objeto global Calc).
(function (exportar) {
  // Valida el texto del campo de precio y devuelve un mensaje claro en español.
  function validarPrecio(texto) {
    const limpio = String(texto == null ? '' : texto).trim();
    if (limpio === '') {
      return { valido: false, valor: null, mensaje: 'Escribe un precio' };
    }
    if (!/^\d+(\.\d+)?$/.test(limpio)) {
      return { valido: false, valor: null, mensaje: 'Escribe solo números' };
    }
    const valor = Number(limpio);
    if (!Number.isFinite(valor)) {
      return { valido: false, valor: null, mensaje: 'El número es demasiado grande' };
    }
    return { valido: true, valor, mensaje: '' };
  }

  Object.assign(exportar, { validarPrecio });
})(typeof module !== 'undefined' ? module.exports : (globalThis.Calc = globalThis.Calc || {}));
