---
name: clasificar-nivel
description: Asigna el nivel de aprobación (Automático, Coordinador o Líder) a una tarea de desarrollo; define quién tiene que aprobarla. Úsalo siempre que haya que crear o dividir tareas, escribir un issue, estimar riesgo o decir si un cambio necesita aprobación humana, aunque no mencionen "nivel", y de nuevo antes de abrir un PR para confirmar que el nivel no subió.
---

# Clasificar el nivel de una tarea

El nivel es quién tiene que decir que sí. Clasificar mal en un sentido deja pasar sin revisión un cambio que toca dinero, permisos o datos; en el otro, frena al equipo con aprobaciones inútiles. Por eso se usa siempre la misma guía en lugar del criterio del momento. La guía completa y única es `docs/niveles.md`: **léela completa antes de clasificar** (no te fíes de tu memoria) y aplícala en orden.

## Pasos
1. Lee `docs/niveles.md`.
2. Paso 1: busca señales de **Líder** en la tarea y en los archivos que tocaría. Una sola basta.
3. Paso 2: si no es Líder, ¿es **Coordinador**?
4. Paso 3: solo si cumple las 7 condiciones, **Automático**.
5. Ante la duda entre dos niveles, el más alto; anota "duda de nivel: A o B".
6. Si la tarea mezcla niveles, propón dividirla.
7. Escribe en el issue este bloque (y no pongas el nivel sin él):
```
Nivel: Líder | Coordinador | Automático
Regla: (paso y señal)
Toca: (archivos o áreas)
Descartado: (por qué no es de un nivel más alto; si es Automático, las 7 condiciones)
Duda de nivel: (ninguna, o "A o B" y por qué)
```
8. Antes de abrir el PR, vuelve a correr los pasos con los archivos realmente cambiados. Si el nivel sube, anótalo en el issue y detente hasta que apruebe quien corresponda. Nunca bajes un nivel por tu cuenta.

El líder confirma o corrige el nivel. Si corrige, propón agregar el caso a "Casos grises" de `docs/niveles.md`.
