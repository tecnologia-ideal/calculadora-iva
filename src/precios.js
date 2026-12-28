// Funciona en Node (pruebas) y en el navegador (objeto global Calc).
(function (exportar) {
  // Funciones de cálculo de precios: quitar el IVA y aplicar descuentos.
  const TASA_IVA = 0.16;
  const PRECIO_MAXIMO = 1e9;

  function validarNumero(valor, nombre) {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      throw new Error(`${nombre} debe ser un número válido.`);
    }
    if (valor < 0) {
      throw new Error(`${nombre} no puede ser negativo.`);
    }
    if (valor > PRECIO_MAXIMO) {
      throw new Error(`${nombre} es demasiado grande.`);
    }
  }

  // Pasa el precio a centavos enteros para evitar errores de decimales flotantes.
  function aCentavos(valor) {
    return Math.round(valor * 100);
  }

  // Dado un precio con IVA (16 %), regresa el precio sin IVA con 2 decimales.
  function quitarIva(precioConIva) {
    validarNumero(precioConIva, 'El precio');
    return Math.round((aCentavos(precioConIva) * 100) / (100 + TASA_IVA * 100)) / 100;
  }

  // Aplica un porcentaje de descuento (0 a 100) a un precio; regresa el precio final con 2 decimales.
  function aplicarDescuento(precio, porcentaje) {
    validarNumero(precio, 'El precio');
    validarNumero(porcentaje, 'El descuento');
    if (porcentaje > 100) {
      throw new Error('El descuento debe estar entre 0 y 100.');
    }
    return Math.round((aCentavos(precio) * (100 - porcentaje)) / 100) / 100;
  }

  Object.assign(exportar, { quitarIva, aplicarDescuento });
})(typeof module !== 'undefined' ? module.exports : (globalThis.Calc = globalThis.Calc || {}));
