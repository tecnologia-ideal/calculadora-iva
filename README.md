# Producto nuevo (copiado de plantilla-producto)

Metodología: versión 1.0 (con propuestas 1.1 sin probar). Anotar aquí la versión que usa este producto.

## Qué trae esta plantilla
| Archivo | Para qué sirve |
|---|---|
| `.github/workflows/verifica-nivel.yml` | Respaldo: si el PR toca migraciones, `.github/`, login, cobros, dependencias o configuración, exige nivel Líder; si el PR marca menos, el chequeo falla y pone la etiqueta `aprueba:lider` |
| `.github/workflows/pruebas.yml` | CI: corre `npm test` en cada PR |
| `.github/ISSUE_TEMPLATE/tarea.yml` | Formulario de tarea con nivel (quién aprueba) y criterios de aprobado |
| `.github/pull_request_template.md` | PR con `Closes #N`, nivel, criterios y pruebas según el nivel |
| `AGENTS.md` | Reglas de revisión para Codex |
| `.github/workflows/claude.yml` | Claude trabaja desde GitHub: etiqueta `listo-para-claude` o comentario `@claude` |
| `.github/workflows/claude-corrige-codex.yml` | Ciclo automático: Codex revisa, Claude corrige y sube con `CORRECCION_TOKEN`, Codex revisa de nuevo; tope de 2 rondas y aviso a una persona. Necesita los secretos del paso 8b |
| `.claude/settings.json` | Activa el plugin `security-guidance` para Claude en este repo (también en la nube) |
| `.claude/skills/shadcn/` | Skill oficial de shadcn/ui: Claude usa los componentes con las reglas correctas (se activa si el producto tiene `components.json`) |
| `.claude/skills/webapp-testing/` | Skill de Anthropic para probar pantallas con Playwright (Apache 2.0) |
| `CLAUDE.md` | Reglas de trabajo para Claude |
| `.env.example` | Nombres de las variables, sin valores |
| `supabase/migrations/` | Cada cambio de la base es un archivo aquí |
| `docs/niveles.md` | Guía detallada para clasificar cada tarea (señales, casos grises, formato del nivel en el issue) |
| `.claude/skills/clasificar-nivel/` | Skill que obliga a clasificar cada tarea con `docs/niveles.md` y a escribir el bloque en el issue |
| `docs/pruebas-niveles/` | 24 casos con respuesta para medir qué tan bien clasifica Claude (casos sin respuestas y respuestas por separado) |
| `docs/plan-del-producto.md` | Plan: problema, alcance y tareas con nivel |
| `test/` | Prueba de ejemplo para que el CI pase desde el inicio |

## Cómo arrancar un producto nuevo (tutorial, en orden)
Marca con ✔ cada paso al terminarlo. **Quién:** L = líder (tú), C = Claude.

1. **Crear el repo (L).** En la plantilla pulsa **Use this template → Create a new repository**. Dueño: la organización. Nombre: el del producto. Visibilidad: privado.
2. **Dar acceso a Claude (L).** GitHub → organización → Settings → Third-party Access → Installed GitHub Apps → Claude → Configure → en "Only select repositories" agrega el repo nuevo → Save. Sin esto Claude no puede subir cambios.
3. **Candado de `main` (L).** En el repo: Settings → Rules → Rulesets → New branch ruleset. Rama `main`; exigir pull request, exigir que pasen las pruebas, bloquear borrado y force push. En repo privado de organización gratuita no se aplica: requiere GitHub Team (o repo público).
4. **Tablero (L + C).** Copiar el proyecto de la organización (ej. `inventario-mini`) y vincularlo al repo. Estados: Por hacer, En proceso, Esperando respuesta, En revisión, Terminado.
5. **Plan y tareas (L + C).** Llenar `docs/plan-del-producto.md`. Crear cada tarea con el formulario de issue: el nivel (quién aprueba: Automático / Coordinador / Líder) lo propone Claude con una línea de porqué y tú lo confirmas y escribes los criterios de aprobado; Claude puede proponer un borrador.
6. **Revisión con Codex (L).** Conectar ChatGPT con GitHub y activar el repo. Si no hay cuota, Claude hace una primera pasada y las tareas de nivel Líder esperan.
7. **Conexiones antes de la primera entrega (L).** Vercel y Supabase al repo; crear la rama de producción. Sentry, al publicar. Cuentas nuevas y claves las haces tú.
8. **Llaves (L).** Solo en Vercel y en los secretos de GitHub (Settings → Secrets). Nunca en el repo, chat, issues ni PR. Copia `.env.example` a `.env.local` (fuera de git).
9. **Primera tarea (C).** Reemplazar `test/ejemplo.test.js` por pruebas reales. A partir de aquí: una tarea = un issue = una rama = un PR con `Closes #N`.

## Cómo se trabaja cada tarea
Crear issue (nivel + criterios) → Claude trabaja (Automático: sin aprobar plan; Coordinador con función nueva y Líder: se aprueba el plan) → PR con pruebas → revisión → aprueba quien indica el nivel (Automático: nadie, lo une la regla; Coordinador; Líder) → se une a `main`. Duda del negocio: la tarea pasa a "Esperando respuesta".

## Qué no se copia solo
El candado de `main`, el acceso de Claude, el tablero y las conexiones con Vercel, Supabase, Sentry y Codex hay que hacerlos en cada producto (pasos 2 a 8).

## Niveles: quién aprueba
| Nivel | Quién aprueba | Qué entra |
|---|---|---|
| Automático | Nadie (regla automática; requiere el candado de `main`, sin probar) | Solo textos y estilos, pocos archivos, sin lógica, datos, dinero ni permisos |
| Coordinador | Coordinador | Pantallas y funciones que no tocan dinero, permisos ni datos |
| Líder | Líder | Dinero, permisos o datos |
Ante la duda, el nivel más alto. Etiquetas en las tareas: `aprueba:nadie`, `aprueba:coordinador`, `aprueba:lider` (las pone un flujo automático al crear la tarea; sin probar).

## Base de datos conectada (PRUEBA)
La página publicada de `calculadora-iva` se conecta a un proyecto de Supabase de **PRUEBA**, con usuarios y cálculos de mentira. Nada de esto es real ni de clientes. Los datos de conexión (URL y llave pública) y los usuarios de prueba viven en los secretos de GitHub (`PRUEBA_*`); el flujo `rls` comprueba con dos usuarios que cada quien ve solo lo suyo, y el flujo `publicar-pagina` arma la página con esa conexión.

## Unión automática
Los cambios de nivel Automático (solo texto o estilos) se unen solos cuando pasan todos los chequeos; nadie presiona nada. Los de nivel Coordinador o Líder siguen esperando a una persona.

Cuando un cambio Automático se une solo, el issue de la tarea también se cierra solo.

Prueba final: este PR debe unirse solo y cerrar su issue sin intervención.
