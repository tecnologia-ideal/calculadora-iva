# Arrancar este producto con Claude en Chrome

Instrucción para el usuario: abre este repo en Chrome, abre Claude en Chrome y escribe:
"Lee ARRANCAR-CON-CLAUDE.md y haz los pasos que puedas; avísame en los que me toca a mí."

## Instrucciones para Claude
Lee este archivo y `README.md`. Haz los pasos en orden. Antes de cambiar cualquier ajuste de GitHub, pide el sí del líder en el chat, diciendo qué vas a cambiar y dónde. Nunca escribas contraseñas, llaves ni códigos; no crees cuentas.

| Paso | Qué hace Claude | Qué hace el líder |
|---|---|---|
| 1 Crear repo desde la plantilla | Pulsar "Use this template" y llenar nombre/privado (con su sí) | Decir el nombre del producto |
| 2 Acceso de la app de Claude al repo | Abrir Installed GitHub Apps → Claude → agregar el repo → Save (con su sí) | Confirmar |
| 3 Candado de `main` | Crear el ruleset (PR obligatorio, pruebas, sin borrar ni force push). Si aparece que requiere GitHub Team, avisar y parar | Decidir si paga Team o usa repo público |
| 4 Tablero | Copiar el proyecto de la organización y vincularlo al repo | Confirmar |
| 5 Plan y tareas | Proponer borrador de `docs/plan-del-producto.md` y de las tareas con riesgo | Escribir/aprobar criterios de aprobado |
| 6 Codex | Abrir la página de conexión | Iniciar sesión y autorizar |
| 7 Vercel, Supabase, Sentry | Abrir cada página de conexión | Crear cuentas, iniciar sesión y autorizar |
| 8 Llaves | Indicar dónde van (Vercel y Secrets de GitHub) | Pegar las llaves él mismo |
| 8b Ciclo Codex ↔ Claude | Indicar los secretos de GitHub Actions: `ANTHROPIC_API_KEY` y `CORRECCION_TOKEN` (token fino del líder, solo este repo, solo Contents lectura y escritura, vence en 30 días; anotar la fecha para renovarlo). Abrir la página de Secrets con el nombre ya escrito | Crear él mismo el token y pegar ambos valores. Dar a la app de Codex acceso a este repo |
| 9 Primera tarea | Cambiar `test/ejemplo.test.js` por pruebas reales | Aprobar según el riesgo |

Al terminar cada paso, marca ✔ en el README y di en una línea qué quedó hecho y qué sigue.
