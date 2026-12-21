const PRECIO_MAXIMO = 1e9;

// Cálculo exacto con enteros (BigInt): 12 decimales de trabajo y redondeo a centavos hacia arriba en medio centavo.
const CENTAVO = 10n ** 10n;

function aEscala(valor) {
  return BigInt(valor.toFixed(12).replace('.', ''));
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

module.exports = { calcularIva };
