# Plataforma multi-curso

La web es una plataforma con varios cursos y un único sistema de usuarios.

- `public/index.html`: catálogo. Con servidor, solo se muestra tras iniciar sesión; abierto como archivo, se muestra siempre.
- `public/assets/js/cursos.js`: registro de cursos (`window.CURSOS`). Añadir aquí cada curso nuevo.
- Física: portada `public/fisica.html`, temario `assets/js/curso-data.js`, clases `public/fase{N}/…`. Sus ids de clase no llevan prefijo (`1.1.1`) para conservar el progreso ya guardado.
- Cursos en diseño (`estado: 'en-diseno'`): solo tarjeta y página de plan (por ejemplo `public/ia.html`, ver `ia/PLAN.md`).

## Convenciones para un curso nuevo

1. **Ids con prefijo**: las clases usan `<curso>-<fase>.<módulo>.<clase>`, por ejemplo `ia-1.2.3`. Así el progreso (`progreso.sub_id`) y los intentos (`intentos.clave`) de todos los cursos conviven en las mismas tablas sin migrar la base de datos.
2. **Archivos**: portada `public/<curso>.html`, temario `public/assets/js/cursos/<curso>-data.js` (misma forma que `curso-data.js`, con `id` e `inicio`), clases en `public/<curso>/…`.
3. **core.js**: hoy `rutaSub`, `rutaQuiz` y el índice lateral asumen el temario de Física (`window.CURSO_DATA`). Cuando llegue el primer curso con clases hay que generalizarlos para leer el prefijo del id. Es el único cambio de núcleo pendiente.
4. **Servidor**: `servidor/index.mjs → cargarCurso()` lee solo `curso-data.js` para validar ids. Habrá que leer todos los temarios de `cursos.js` y unir sus conjuntos de ids. Las páginas «Mi progreso» y «Administración» muestran hoy el progreso de Física.
