# Plan del curso interactivo de Física

## 1. Resumen general

**Qué se construye:** un curso completo en HTML5 servido por **Node.js** con una base de datos **SQLite** (módulo nativo `node:sqlite`, sin dependencias). Convierte el temario `temario_integral_de_f_sica_avanzada.md` (versión 2: 7 fases, 30 módulos, 120 submódulos) en 120 clases interactivas, con cuentas de usuario que guardan el progreso, cada intento de cuestionario y de examen, y sus resultados. Ver `README.md` para arrancarlo (`npm start`).

**Cada submódulo es una clase** con la misma estructura, derivada de la metodología del temario:

| # | Sección | Contenido |
|---|---------|-----------|
| 1 | Planteamiento e intuición | Problema físico motivador, idea central, analogías y una figura o animación introductoria. |
| 2 | Desarrollo matemático | Deducción paso a paso (pasos revelables), definiciones, teoremas y ecuaciones clave destacadas. |
| 3 | Laboratorio interactivo | ≥ 3 simulaciones y herramientas con controles (deslizadores, arrastre, animación) y guía de «qué observar». |
| 4 | Ejemplos resueltos | ≥ 3 problemas con solución paso a paso. |
| 5 | Ejercicios guiados | ≥ 5 ejercicios con pistas graduadas, comprobación automática de la respuesta y solución completa. |
| 6 | Evaluación | Cuestionario autocorregible (opción múltiple, verdadero/falso, numérico con tolerancia, expresiones simbólicas, datos aleatorios) con explicación de cada respuesta. |
| — | Resumen y referencias | Fórmulas esenciales y bibliografía estándar para verificar y profundizar. |

**Además:** examen por módulo y por fase (preguntas aleatorias de los bancos de cada clase), página de herramientas (graficador, vectores 3D, plano complejo, matrices, campos vectoriales, EDO, Fourier, constantes y unidades, propagación de incertidumbres), página «Mi progreso» (resumen, gráfica de evolución, historial de intentos con el detalle de cada pregunta, CSV), cuenta de usuario y panel de administración.

## 2. Arquitectura técnica

```
servidor/index.mjs   servidor HTTP: archivos de public/ + API JSON (cabeceras de seguridad, sin salir de public/)
servidor/api.mjs     cuentas, sesiones, progreso, intentos, importación del progreso local, administración
servidor/db.mjs      esquema y consultas SQLite: usuarios, sesiones, progreso, intentos
servidor/auth.mjs    contraseñas con scrypt + sal, tokens de sesión (se guarda solo su hash), cookies HttpOnly
public/              el sitio: index, examen, herramientas, progreso, cuenta, admin, faseN/X-Y-Z.html
public/assets/js     core.js (maquetación, progreso, sincronización con la API), viz.js (gráficos 2D/3D,
                     animación, controles), num.js (cálculo numérico), quiz.js (evaluación + analizador
                     seguro de expresiones), panel-progreso.js, curso-data.js (estructura del curso)
public/assets/quiz   banco de preguntas de cada clase (reutilizado por los exámenes)
_dev/                guía de autor, pruebas automáticas de páginas (Chrome sin interfaz por CDP)
```

- Las páginas funcionan también abiertas como archivos (sin servidor): entonces el progreso se guarda en el navegador y puede importarse a una cuenta más tarde.
- Fórmulas con KaTeX (CDN). Scripts clásicos para que todo funcione también desde `file://`.

## 3. Plan de trabajo por fases

Se trabaja de abajo hacia arriba; ninguna tanda avanza sin pasar la puerta de calidad de la anterior.

| Etapa | Trabajo | Estado |
|---|---|---|
| 0 | Temario ampliado (v2) y este plan | Hecho |
| 1 | Base del sitio: estilos, núcleo, gráficos, cálculo numérico (verificado con valores de referencia), evaluaciones, portada, exámenes, pruebas automáticas | Hecho |
| 1b | Servidor Node.js + SQLite: cuentas, progreso, intentos, «Mi progreso», administración (6 pruebas de API) | Hecho |
| 2 | **Clase piloto 1.1.1** (fija el estándar) + guía de autor `_dev/GUIA_DE_AUTOR.md` | Hecho |
| 3a | Tanda piloto de agentes: resto del módulo 1.1, módulo 1.2 y herramientas → revisión antes de escalar | Hecho |
| 3b | Resto de la Fase 1 (módulos 1.3–1.8) | Hecho: 32 clases publicadas |
| 4 | Fase 2 (mecánica clásica y relatividad especial) | Hecho: 20 clases publicadas |
| 5 | Fases 3 y 4 (electrodinámica; termodinámica y física estadística) | Hecho: 29 clases publicadas |
| 6 | Fase 5 (mecánica cuántica) | Hecho: 16 clases publicadas |
| 7 | Fases 6 y 7 (relatividad general, teoría de campos, materia y partículas) | Hecho: 23 clases publicadas (la Fase 7 sin revisión independiente) |
| 8 | Revisión final integral, exámenes de fase, pulido y entrega | Pendiente |

Un agente por módulo; esfuerzo según la dificultad (alto para fundamentos y mecánica; extra alto para electrodinámica, física estadística, cuántica, relatividad general y teoría de campos).

## 4. Puerta de calidad (cada tanda)

1. **Pruebas automáticas** (`node _dev/test/probar.mjs … --interactuar --servidor`): cero errores de JavaScript, cero fórmulas con error de KaTeX o sin renderizar, secciones completas, laboratorios dibujados y operables (se mueven todos los controles), comprobadores y cuestionario operativos, intentos y visitas guardados en la base de datos, enlaces válidos, sin desbordamiento en móvil.
2. **Revisión visual** de capturas en escritorio y móvil.
3. **Revisión de contenido por un revisor independiente** (agente distinto del autor): exactitud física y matemática de cada deducción, ejemplo y respuesta; datos contrastados con fuentes fiables (CODATA/NIST, PDG, libros de texto de referencia); claridad pedagógica.
4. **Correcciones** y nueva pasada de pruebas; solo entonces se publica el módulo (`listos` en `curso-data.js`).

## 6. Estado final (17-11-2026)

- **Publicadas: 140 de 140 clases** (incluida la Fase 0, «Matemáticas desde cero», 20 clases, sin revisión independiente).
- **Ampliación de contexto** (`_dev/AMPLIACION.md`, `_dev/REGLA_CONTEXTO.md`): todas las clases de las Fases 1–7 tienen cajas «En pocas palabras» antes del primer uso de cada objeto o herramienta, y los pasos omitidos desarrollados; también hay un glosario emergente (`assets/js/glosario.js`). Sin revisión independiente. Prueba estática final: 146 páginas, 0 problemas.
- Pendiente de comprobar por el propietario: el paso intermedio de Sommerfeld corregido en 4.3.2 (π²/8 → π²/12).
- Fases 1–6: probadas (navegador + servidor) y con revisión científica independiente de cada módulo.
- Fase 7 (módulos 7.1–7.3): escrita y con una pasada de pruebas automáticas, **sin revisión independiente** por decisión del propietario (la corroborará él). En 7.3 los datos AME2020/NUBASE/PDG se citaron de memoria y la clase 7.3.4 es una versión más breve.
