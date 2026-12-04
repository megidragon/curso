# Plataforma multi-curso

La web es una plataforma con varios cursos y un único sistema de usuarios.

- `public/index.html`: catálogo. Con servidor, solo se muestra tras iniciar sesión; abierto como archivo, se muestra siempre.
- `public/assets/js/cursos.js`: registro de cursos (`window.CURSOS`). Añadir aquí cada curso nuevo.
- **Física:** portada `public/fisica.html`, temario `assets/js/curso-data.js`, clases `public/fase{N}/…`, bancos `assets/quiz/…`. Sus ids no llevan prefijo (`1.1.1`), para conservar el progreso ya guardado.
- **IA:** portada `public/ia.html`, temario `assets/js/cursos/ia-data.js` (generado), clases `public/ia/fase{N}/…`, bancos `assets/quiz/ia/…`, código Python `public/ia/codigo/…`. Versión Markdown descargable de cada clase en `public/ia/md/…` (generada; el botón aparece si el temario del curso tiene `markdown: true`). Ids con prefijo (`ia-0.1.1`). Diseño y guía de autor en `ia/`.

## Cómo funciona un curso con prefijo

1. **Temario del curso:** su archivo de datos define `id`, `prefijo` (`'ia-'`), `carpeta` (`'ia/'`) e `inicio`. Cada página carga el temario de su curso, y `core.js` saca de ahí las rutas (`Curso.rutaSub`, `Curso.rutaQuiz`), el índice lateral y la navegación.
2. **Ids con prefijo:** el progreso (`progreso.sub_id`) y los intentos (`intentos.clave`) de todos los cursos conviven en las mismas tablas. Claves de examen: `Mia-0.1` (módulo) y `Fia-0` (fase); `Curso.claveFase(n)` y `Curso.esDelCurso(clave)` lo resuelven.
3. **Páginas compartidas:** `examen.html` y `progreso.html` reciben `?curso=ia` para cargar el temario de ese curso (`Curso.rutaExamen()`, `Curso.rutaProgreso()`). Sin parámetro, Física.
4. **Portadas:** `assets/js/portada.js` pinta las cifras, el botón de continuar y el mapa de fases de cualquier curso.
5. **Servidor:** `servidor/index.mjs → cargarCurso()` lee `curso-data.js` y todos los `assets/js/cursos/*-data.js` para validar ids.
6. **Pruebas y publicación:** `node _dev/test/probar.mjs "ia/fase0/*.html"` y `node _dev/publicar.mjs ia-0.1`.

## Pendiente

- «Administración» (`admin.html`) muestra el progreso de los usuarios contando todos los cursos juntos.
- El glosario emergente solo existe para Física (`DATA.glosario` permite dar uno a cada curso).
