const TASA_IVA = 0.16;
const PRECIO_MAXIMO = 1e9;

// Redondea a 2 decimales; limpia el ruido de la coma flotante antes de redondear.
function redondear(valor) {
  const limpio = Number(valor.toPrecision(12));
  return Math.round(Number(limpio + 'e2')) / 100;
}

function calcularIva(precio) {
  if (typeof precio !== 'number' || !Number.isFinite(precio)) {
    throw new Error('El precio debe ser un número válido.');
  }
  if (precio < 0) {
    throw new Error('El precio no puede ser negativo.');
  }
  if (precio > PRECIO_MAXIMO) {
    throw new Error('El precio es demasiado grande.');
  }
  const iva = redondear(precio * TASA_IVA);
  const total = redondear(precio + iva);
  return { iva, total };
}

module.exports = { calcularIva };
