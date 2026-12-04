# Curso de IA: estado

**Estado: en desarrollo, fase a fase.** El diseño completo está en esta carpeta; empieza por [`README.md`](README.md).

- Visión general, mapa de fases, rutas y herramientas: [`README.md`](README.md)
- Plantilla de clase, ficha de fórmula y convenciones de Python: [`ESTRUCTURA_DE_CLASE.md`](ESTRUCTURA_DE_CLASE.md)
- Temario detallado, clase a clase: `TEMARIO_FASE_0.md` a `TEMARIO_FASE_8.md` (9 fases, 31 módulos, 127 clases)
- Para escribir clases: [`GUIA_DE_AUTOR_IA.md`](GUIA_DE_AUTOR_IA.md), la plantilla de `plantilla/` y los encargos por fase (`ENCARGOS_FASE0.md` a `ENCARGOS_FASE7.md`)

| Fase | Estado |
|---|---|
| 0 | Escrita y publicada (23-11-2026): 13 clases, sin revisión independiente |
| 1 | Escrita y publicada (23-11-2026): 11 clases, sin revisión independiente |
| 2 | Escrita y publicada (24-11-2026): 17 clases, sin revisión independiente |
| 3 | Escrita y publicada (24-11-2026): 20 clases, sin revisión independiente |
| 4 | Escrita y publicada (04-12-2026): 11 clases, sin revisión independiente |
| 5 | Escrita y publicada (04-12-2026): 16 clases, sin revisión independiente |
| 6 | Escrita y publicada (04-12-2026): 13 clases, sin revisión independiente |
| 7 | Escrita y publicada (05-12-2026): 15 clases, sin revisión independiente. Los modelos de Hugging Face no se descargan: su código va en bloques `[sin-ejecutar]` que ejecuta el alumno |
| 8 | Diseñada, sin escribir |

## Reglas del contenido

- **Fuentes reales:** todo dato lleva una fuente de internet abierta por el autor y citada en la sección «Fuentes» de la clase.
- **Código ejecutado:** el código de cada clase vive en `public/ia/codigo/N-M-C.py` y sus salidas las vuelca una herramienta; no se escriben a mano.
- **Versión Markdown:** cada clase tiene su `.md` descargable (`public/ia/md/`), generado desde la página por `markdown.py`; nunca se edita a mano.
- **Sin revisión independiente:** las clases pasan las pruebas automáticas, pero nadie distinto del autor revisa su contenido. Queda para el dueño del curso.

## Herramientas

- `node _dev/cursos/ia/generar_datos.mjs`: regenera el temario web (`public/assets/js/cursos/ia-data.js`) a partir de los `TEMARIO_FASE_N.md`. Conserva la lista de clases publicadas.
- `python _dev/cursos/ia/sincronizar.py 0-1-3`: ejecuta el código de una clase y vuelca en su página el código y la salida real. Con `--todas --comprobar` verifica que ninguna página se ha desviado de la ejecución.
- `python _dev/cursos/ia/markdown.py 1-2-1` (o `--todas`, `--comprobar`): genera la versión Markdown de las clases. `sincronizar.py` y `publicar.mjs` la llaman solos.
- `node _dev/test/probar.mjs "ia/fase0/*.html" --interactuar --enlaces`: pruebas de las clases, incluidos los enlaces externos a las fuentes.
- `node _dev/publicar.mjs ia-0.1`: publica un módulo.

Cómo encaja el curso en la plataforma: [`../README.md`](../README.md).
