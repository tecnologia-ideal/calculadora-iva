// Funciones de cálculo de precios: quitar el IVA y aplicar descuentos.
const TASA_IVA = 0.16;

function validarNumero(valor, nombre) {
  if (typeof valor !== 'number' || !Number.isFinite(valor)) {
    throw new Error(`${nombre} debe ser un número válido.`);
  }
  if (valor < 0) {
    throw new Error(`${nombre} no puede ser negativo.`);
  }
}

function redondear(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

// Dado un precio con IVA (16 %), regresa el precio sin IVA con 2 decimales.
function quitarIva(precioConIva) {
  validarNumero(precioConIva, 'El precio');
  return redondear(precioConIva / (1 + TASA_IVA));
}

// Aplica un porcentaje de descuento (0 a 100) a un precio; regresa el precio final con 2 decimales.
function aplicarDescuento(precio, porcentaje) {
  validarNumero(precio, 'El precio');
  validarNumero(porcentaje, 'El descuento');
  if (porcentaje > 100) {
    throw new Error('El descuento debe estar entre 0 y 100.');
  }
  return redondear(precio * (1 - porcentaje / 100));
}

module.exports = { quitarIva, aplicarDescuento };
