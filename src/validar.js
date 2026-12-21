// Valida el texto del campo de precio y devuelve un mensaje claro en español.
function validarPrecio(texto) {
  const limpio = String(texto == null ? '' : texto).trim();
  if (limpio === '') {
    return { valido: false, valor: null, mensaje: 'Escribe un precio' };
  }
  if (!/^\d+(\.\d+)?$/.test(limpio)) {
    return { valido: false, valor: null, mensaje: 'Escribe solo números' };
  }
  return { valido: true, valor: Number(limpio), mensaje: '' };
}

module.exports = { validarPrecio };
