# Niveles: quién aprueba cada tarea (guía de clasificación)

Nivel = quién tiene que decir que sí: **Automático** (nadie), **Coordinador** o **Líder**.
Claude propone el nivel al dividir el trabajo; el líder lo confirma. Esta guía se aplica en orden: se empieza por Líder, luego Coordinador y solo al final Automático. **Automático se gana, no se asume**: hay que cumplir todas sus condiciones.

## Paso 1. ¿Es Líder? (basta UNA señal)
| Área | Señales (si la tarea hace o toca esto → Líder) |
|---|---|
| **Dinero** | Cobros, precios que se cobran, suscripciones, facturas (CFDI), pasarelas de pago, descuentos, impuestos, comisiones, cualquier cálculo que cambie un monto que paga o cobra alguien |
| **Identidad y permisos** | Login, registro, contraseñas, sesiones, recuperación de cuenta, roles, quién ve o edita qué, invitaciones, **separación de datos entre empresas**, políticas RLS |
| **Datos guardados** | Cambiar la estructura de la base (migraciones); **borrar, sobrescribir o modificar en lote** datos existentes; migrar datos; respaldos y restauración; exportar datos de clientes a terceros |
| **Datos personales** | Mostrar, guardar o enviar nombres, teléfonos, correos, direcciones u otros datos de personas a quien antes no los veía |
| **Secretos y configuración** | Llaves, variables de entorno, ajustes de Vercel, Supabase o Sentry, dominios, CORS, cabeceras de seguridad, GitHub Actions, reglas del repo |
| **Seguridad de entradas** | Subida de archivos, endpoints nuevos (API), validación de lo que escribe el usuario, enlaces a sitios externos, ejecución de código |
| **Efectos que no se deshacen** | Enviar correos o mensajes a clientes, publicar a producción, borrar archivos, cualquier cosa que afecte a usuarios reales sin poder revertirse |
| **Textos legales** | Aviso de privacidad, términos y condiciones, precios visibles al cliente |

Archivos que casi siempre indican Líder (ajustar por producto): `supabase/migrations/**`, carpetas o archivos de `auth`, `login`, `middleware`, `api`, `payments`, `billing`, `.env*`, `vercel.json`, `.github/**`, `package.json` (dependencias nuevas), `.claude/**`, `CLAUDE.md`, `AGENTS.md`.

## Paso 2. ¿Es Coordinador? (si no es Líder)
Cambia lo que **hace** el sistema o **cómo se usa**, sin tocar nada del paso 1:
- Pantalla, formulario o flujo nuevo; reordenar o agregar elementos que se usan (botones, columnas, filtros).
- Cálculo o regla de negocio que no mueve dinero (por ejemplo, diferencia entre conteo y sistema).
- Reporte, exportación a archivo o importación que **solo agrega** registros nuevos del propio usuario.
- Mostrar un dato que antes no se mostraba, si es del mismo usuario o empresa y no es personal.
Exigencias: si agrega o cambia una función, **plan aprobado antes de programar** y **prueba automática** (un caso normal y uno de error).

## Paso 3. ¿Es Automático? (deben cumplirse TODAS)
1. Cambia solo texto fijo visible, estilos (color, tamaño, espacio), íconos o traducciones; o texto de documentación (`README.md`, `docs/`, salvo `CLAUDE.md` y `AGENTS.md`). Reordenar columnas, botones o filtros NO es Automático (es Coordinador).
2. No cambia lógica: ningún `if`, cálculo, consulta ni condición.
3. Máximo 3 archivos y 50 líneas.
4. No agrega dependencias ni toca archivos de la lista del paso 1.
5. No muestra ningún dato nuevo (el texto es fijo, no sale de la base).
6. No es un texto legal ni de precios.
7. Pasan el CI y la revisión automática, y se ve bien en el enlace de Vercel.
Si falla UNA condición → Coordinador.

## Casos grises (qué hacer)
| Caso | Nivel | Porque |
|---|---|---|
| Importar catálogo que **sobrescribe** productos existentes | Líder | Modifica datos guardados en lote |
| Importar catálogo que solo agrega productos nuevos | Coordinador | Solo agrega, del propio usuario |
| "Solo cambiar un texto" que ahora viene de la base de datos | Coordinador (Líder si es de otra empresa o personal) | Deja de ser texto fijo |
| Mostrar el precio de otro usuario o empresa | Líder | Permisos y separación de datos |
| Botón "Eliminar" que borra un registro | Líder | Borra datos |
| Botón "Ocultar" que solo lo esconde (se puede recuperar) | Coordinador | No pierde datos |
| Cambiar el texto de un botón de pago | Líder | Texto de dinero |
| Actualizar una dependencia de rutina | Líder | Toca `package.json` y puede abrir fallas |
| Corregir una falta de ortografía en pantalla | Automático | Cumple las 7 condiciones |
| Cambiar el color o el espacio de un botón | Automático | Cumple las 7 condiciones |

## Reglas para no equivocarse
1. **Ante la duda entre dos niveles, el más alto**, y se anota "duda de nivel: A o B".
2. **Se clasifica por lo que toca, no por cómo se describe** ("un cambio chico" puede ser Líder).
3. **Se revisa al final:** al terminar de programar, Claude mira los archivos que cambió y vuelve a pasar los pasos 1 a 3. Si ahora sale un nivel más alto, lo sube, lo anota y se detiene.
4. **Nunca se baja de nivel** una tarea que ya subió, salvo que el líder lo diga.
5. Si la tarea mezcla cosas de varios niveles, **se divide**: cada parte con su nivel.

## Cómo se escribe el nivel en la tarea
Claude copia esto en el issue:
```
Nivel: Líder | Coordinador | Automático
Regla: (número del paso y señal, por ejemplo "Paso 1, Identidad y permisos")
Toca: (archivos o áreas)
Descartado: (por qué no es de un nivel más alto; si es Automático, las 7 condiciones marcadas)
Duda de nivel: (ninguna, o "A o B" y por qué)
```
El líder confirma o corrige. Cada corrección del líder se agrega a "Casos grises" para que Claude no repita el error.
