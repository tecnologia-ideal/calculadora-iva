# Reglas de revisión (para Codex)

## Code Review Rules
- Escribe TODOS los comentarios de revisión, títulos, resúmenes y explicaciones de errores en español, claro y breve. Cada hallazgo dice qué falla, en qué caso y cómo corregirlo, sin tecnicismos innecesarios.

Revisa el PR contra los criterios de aprobado del issue vinculado (`Closes #N`).

## Qué revisar siempre
- ¿Cumple cada criterio de aprobado? Señala los que no.
- Errores lógicos, casos límite y manejo de errores.
- Que haya pruebas acordes al riesgo: Automático (CI y vista en Vercel), Coordinador (si hay función nueva, prueba con caso normal y de error), Líder (además casos de abuso).

## Seguridad (obligatorio en nivel Líder)
- Ninguna llave, contraseña ni token en el código, los comentarios, las pruebas o los archivos de ejemplo.
- Separación de datos entre empresas o usuarios: debe hacerse en la base de datos (RLS de Supabase), no solo en el navegador.
- La llave `service_role` de Supabase solo en servidor; nunca en código que llegue al navegador.
- Entradas del usuario validadas; salida segura en pantallas (sin inyectar HTML sin escapar).
- Migraciones que borran o cambian datos: pedir respaldo verificado antes de publicarlas.

## Qué no hacer
- No unir el PR ni aprobarlo en lugar de una persona.
- No pedir cambios de estilo menores que no afecten criterios, seguridad o pruebas.
