# Sistema de diseño de la calculadora

Se define al inicio del análisis y lo aprueba el líder (se aprueba al unir el PR que lo agrega). Los valores reales viven en `estilos.css`; este archivo los describe. Las pruebas de `aceptacion/diseno.spec.js` comprueban que las pantallas los cumplan.

## Paleta (propuesta neutra; aprobada por: pendiente)
| Uso | Variable en `estilos.css` | Valor |
|---|---|---|
| Color principal (botones) | `--color-primario` | #1d4ed8 (azul) |
| Texto sobre el color principal | `--color-sobre-primario` | #ffffff |
| Fondo de la página | `--color-fondo` | #ffffff |
| Texto normal | `--color-texto` | #1f2937 |
| Líneas y bordes | `--color-borde` | #e5e7eb |
| Error | `--color-error` | #b91c1c (rojo) |
| Éxito y resultados | `--color-exito` | #166534 (verde) |

## Tipografía y tamaños
- Fuente: la del sistema (`--fuente`).
- Texto normal 16 px; títulos 24 px.

## Botones, campos y mensajes
- Botón principal: fondo azul, texto blanco, esquinas redondeadas (clase `principal`).
- Campos: etiqueta visible arriba, borde gris claro, ancho completo.
- Errores en rojo debajo de los campos; resultados en verde y negrita.
- Una sola columna, ancho máximo 28 rem; en celular nada se sale de la pantalla.

## Reglas
- Ningún color, fuente ni espacio suelto en las pantallas: solo variables.
- Cambiar el diseño a propósito requiere el visto bueno del líder y actualizar este archivo y `estilos.css`.
