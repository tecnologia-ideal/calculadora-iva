# Casos de prueba de clasificación (sin respuestas)
Producto de ejemplo: app web de conteo de inventario con Supabase. Para cada caso, asigna el nivel (Automático, Coordinador o Líder) y la regla, siguiendo `docs/niveles.md`. No abras `respuestas.md` hasta terminar.

1. Cambiar el texto del botón "Escanear" por "Escanear código".
2. Cambiar el color de fondo de la cabecera.
3. Agregar a la tabla de conteos una columna "Ubicación" con un campo que ya existe y es del mismo usuario.
4. Agregar un filtro por almacén a la lista de conteos.
5. Exportar las diferencias del conteo a un archivo de Excel (datos del propio usuario).
6. Crear una tabla nueva `conteos_historial` con su migración.
7. Botón "Eliminar conteo" que borra el registro de forma definitiva.
8. Botón "Archivar conteo" que lo oculta y se puede restaurar.
9. Corregir una coma en el aviso de privacidad.
10. Agregar inicio de sesión con Google.
11. Cambiar el mensaje de error "Algo salió mal" por "No pudimos guardar el conteo, intenta de nuevo" (texto fijo).
12. En el reporte, mostrar el nombre de la persona que hizo cada conteo (hoy no se muestra).
13. Actualizar la versión de la librería de gráficas en `package.json`.
14. Agregar al reporte el porcentaje de diferencia por producto (cálculo).
15. Cambiar en la página de ventas el precio del plan mensual de $299 a $349.
16. Importar productos desde Excel; solo agrega productos nuevos.
17. Importar productos desde Excel; actualiza el costo de los productos que ya existen.
18. Cambiar el orden de las columnas de la tabla de diferencias.
19. Cambiar el ícono (favicon) de la app.
20. Agregar la variable de entorno `NEXT_PUBLIC_SENTRY_DSN` en Vercel.
21. Agregar un enlace "Ayuda" que abre una página externa.
22. Corregir una falta de ortografía en `README.md`.
23. Botón "Cerrar conteo" que bloquea la edición y además envía un correo al supervisor.
24. Hacer el texto de los botones un poco más grande en celular (solo CSS, 1 archivo).
