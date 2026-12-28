// Funciona en Node (pruebas) y en el navegador (objeto global Calc).
(function (exportar) {
  const PRECIO_MAXIMO = 1e9;

  // Cálculo exacto con enteros (BigInt): 12 decimales de trabajo y redondeo a centavos hacia arriba en medio centavo.
  const CENTAVO = 10n ** 10n;

  // Usa el texto más corto del número (10000.005 y no 10000.004999...) para no arrastrar ruido de coma flotante.
  function aEscala(valor) {
    let texto = String(valor);
    if (texto.includes('e')) {
      texto = valor.toFixed(12);
    }
    const [entero, decimales = ''] = texto.split('.');
    return BigInt(entero + decimales.padEnd(12, '0').slice(0, 12));
  }

  function aCentavos(enEscala) {
    return (enEscala + CENTAVO / 2n) / CENTAVO;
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
    const base = aEscala(precio);
    const ivaCentavos = aCentavos((base * 16n) / 100n);
    const totalCentavos = aCentavos(base + ivaCentavos * CENTAVO);
    return { iva: Number(ivaCentavos) / 100, total: Number(totalCentavos) / 100 };
  }

  Object.assign(exportar, { calcularIva });
})(typeof module !== 'undefined' ? module.exports : (globalThis.Calc = globalThis.Calc || {}));
