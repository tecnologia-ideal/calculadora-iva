# Instrucciones para Claude en este producto

Sigue la metodología de desarrollo (versión indicada en el README).

## Cómo trabajar
- Si una tarea ya falló 2 veces, detente y avisa; no sigas intentando.
- Una tarea = un issue = una rama = un PR que dice `Closes #N`. Nunca trabajar directo en `main`.
- Antes de programar, lee los criterios de aprobado del issue. Las dudas del negocio se escriben en el issue y la tarea espera al líder; lo menor se resuelve con un supuesto anotado en el issue.
- Automático (nadie aprueba): no pidas aprobar el plan; programa, abre el PR y deja que pasen el CI y la revisión automática.
- Coordinador: si agrega o cambia una función, explica tu plan y espera su aprobación antes de programar; si solo cambia pantallas, no hace falta aprobar el plan.
- Líder: explica tu plan y espera la aprobación antes de programar.
- Si la tarea resulta tocar algo de un nivel superior (por ejemplo dinero, permisos o datos), súbela de nivel y detente hasta que la apruebe quien corresponda.

## Cómo clasificar una tarea (nivel = quién aprueba)
Al dividir el trabajo, propón un nivel por tarea y el líder lo confirma. **Usa la skill `clasificar-nivel` y aplica `docs/niveles.md` al pie de la letra**: primero busca señales de Líder, luego de Coordinador y solo si cumples las 7 condiciones, Automático.
- Ante la duda entre dos niveles, el más alto; anota "duda de nivel: A o B".
- Clasifica por lo que la tarea toca, no por cómo se describe.
- Escribe en el issue el bloque Nivel / Regla / Toca / Descartado / Duda (formato en `docs/niveles.md`).
- Al terminar de programar, revisa los archivos que cambiaste y repite la clasificación; si sube, anótalo y detente.
- Nunca pongas Automático a un cambio en `.github/`, `CLAUDE.md`, `AGENTS.md`, `.claude/`, migraciones o configuración.
- Si la tarea mezcla niveles, divídela.

## Límites
- No unas a `main` ni apruebes tu propio trabajo.
- Nunca pidas, escribas ni guardes llaves reales. Usa solo llaves y datos de prueba. Los nombres de las variables van en `.env.example`, sin valores.
- Las migraciones de base de datos son archivos en `supabase/migrations`; una que borra o cambia datos es nivel Líder.
- Todo texto escrito en GitHub va en español, breve y preciso: comentarios de PR e issues, hallazgos, avisos de error, descripciones y mensajes de commit. Aplica también a lo que escriben las revisiones automáticas (ver `AGENTS.md`).
