const TASA_IVA = 0.16;

function redondear(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function calcularIva(precio) {
  if (typeof precio !== 'number' || !Number.isFinite(precio)) {
    throw new Error('El precio debe ser un número válido.');
  }
  if (precio < 0) {
    throw new Error('El precio no puede ser negativo.');
  }
  const iva = redondear(precio * TASA_IVA);
  const total = redondear(precio + iva);
  return { iva, total };
}

module.exports = { calcularIva };
