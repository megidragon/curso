# Guía de autor de clases del Curso de Física

Esta guía es el contrato para escribir cada **clase** (= submódulo del temario). Léela entera antes de empezar. El modelo de referencia, que fija el estándar de calidad, es la clase piloto:

- `public/fase1/1-1-1.html` (página) y `public/assets/quiz/1-1-1.js` (banco de preguntas). **Léelos completos** antes de escribir nada: copia su estructura, su nivel de detalle y su forma de programar los laboratorios.

El temario completo está en `temario_integral_de_f_sica_avanzada.md` y la estructura (ids, títulos) en `public/assets/js/curso-data.js`.

**Economía de trabajo** (el presupuesto de uso es limitado y compartido por muchos agentes): el apartado 6 de esta guía resume toda la API; **no leas enteros** `viz.js`, `num.js`, `quiz.js` ni `core.js` — busca con Grep la función concreta cuando necesites un detalle. Lee entera la clase piloto, pero no otras clases salvo que te lo pidan. No vuelvas a leer archivos que ya leíste; escribe cada clase de una vez y prueba las cuatro juntas con un patrón (`"faseN/X-Y-*.html"`).

---

## 0. Regla de contexto (prioritaria)

Lee y aplica `_dev/REGLA_CONTEXTO.md`: ningún objeto físico ni herramienta matemática se usa sin presentarlo antes en palabras sencillas, con un ejemplo y una caja «En pocas palabras». El glosario emergente (`public/assets/js/glosario.js`) complementa pero no sustituye esas explicaciones.

## 1. Qué archivos creas (y cuáles NO tocas)

Para el submódulo `X.Y.Z` creas exactamente dos archivos:

| Archivo | Contenido |
|---|---|
| `public/faseX/X-Y-Z.html` | La clase completa (HTML + script del laboratorio al final). |
| `public/assets/quiz/X-Y-Z.js` | El banco de preguntas: `Quiz.registrar('X.Y.Z', [ … ]);` |

**Prohibido modificar** cualquier otro archivo: `assets/css/curso.css`, `assets/js/*.js` (core, viz, num, quiz, curso-data, panel-progreso), otras clases, el servidor, las pruebas. Otros autores trabajan en paralelo con esos archivos. Si necesitas algo que la librería no ofrece, impleméntalo **dentro de tu página** (en su `<script>` o en un `<style>` propio, con selectores que empiecen por un id de tu página) y menciónalo en tu informe final.

## 2. Esqueleto obligatorio de la página

```html
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>X.Y.Z Título corto · Curso de Física</title>
<link rel="stylesheet" href="../assets/css/curso.css">
<script src="../assets/js/curso-data.js"></script>
<script src="../assets/js/core.js"></script>
<script src="../assets/js/num.js"></script>
<script src="../assets/js/viz.js"></script>
<script src="../assets/js/quiz.js"></script>
<script src="../assets/quiz/X-Y-Z.js"></script>
</head>
<body data-id="X.Y.Z" data-root="..">
<main class="contenido">
<article class="ancho leccion">
  <header class="leccion-cabecera">
    <h1>Título</h1>
    <p class="subtitulo">Una frase que diga de qué va y para qué sirve.</p>
    <div class="chips"><span class="chip">⏱ 2–3 h</span><span class="chip">Nivel: …</span><span class="chip">Prerrequisitos: <a href="…">X.Y.Z</a>…</span></div>
  </header>
  <section class="objetivos"><h2>Objetivos de aprendizaje</h2><ul>…</ul></section>
  <section class="etapa" id="intuicion" data-corto="Intuición"><h2>Planteamiento e intuición</h2> … </section>
  <section class="etapa" id="desarrollo" data-corto="Desarrollo"><h2>Desarrollo matemático</h2> … </section>
  <section class="etapa" id="laboratorio" data-corto="Laboratorio"><h2>Laboratorio interactivo</h2> … </section>
  <section class="etapa" id="ejemplos" data-corto="Ejemplos"><h2>Ejemplos resueltos</h2> … </section>
  <section class="etapa" id="ejercicios" data-corto="Ejercicios"><h2>Ejercicios guiados</h2> … </section>
  <section class="etapa" id="evaluacion" data-corto="Evaluación"><h2>Evaluación</h2><p>…</p><div class="quiz" data-quiz="X.Y.Z"></div></section>
  <section id="resumen"><h2>Resumen</h2> … </section>
  <section id="referencias"><h2>Referencias y lecturas</h2><ul class="referencias">…</ul></section>
</article>
</main>
<script>
Curso.alCargar(function () {
  'use strict';
  /* figuras y laboratorios: un bloque (function () { … })(); por cada uno */
});
</script>
</body>
</html>
```

- No numeres los `<h2>` de las etapas: el núcleo añade el número. Las subsecciones son `<h3 id="…">2.1 Título</h3>`, `2.2 …`.
- El núcleo construye solo la barra superior, el índice lateral, las migas, el indicador de etapas, el índice de la página, la navegación anterior/siguiente y el registro de progreso. No los escribas.
- Los enlaces a otras clases son relativos: `1-2-3.html` (misma fase) o `../fase2/2-2-2.html`. Pueden apuntar a clases que aún no existen (se escribirán).

## 3. Estándar de contenido (mínimos)

| Sección | Mínimo exigido |
|---|---|
| Cabecera | título, subtítulo, chips (tiempo, nivel, prerrequisitos con enlaces). 3–6 objetivos concretos y evaluables. |
| 1. Intuición | Un problema físico motivador concreto; la idea central en una `caja intuicion`; al menos **una figura** (gráfico `Viz` o SVG) que se entienda sola; conexión con clases previas y posteriores. |
| 2. Desarrollo | Teoría rigurosa y completa del temario del submódulo, en subsecciones `2.1, 2.2…`; **todas** las ecuaciones importantes deducidas, no solo enunciadas; al menos **2 derivaciones** paso a paso con `.derivacion[data-revelar]`; definiciones y teoremas en cajas; ≥ 2 `ec-clave`; notas `cuidado` sobre errores típicos; aplicaciones físicas reales. |
| 3. Laboratorio | **≥ 3 laboratorios interactivos** (el piloto tiene 4), cada uno con lienzo, panel de controles, lecturas numéricas y guía «Qué observar» con experimentos concretos que el estudiante pueda comprobar. Animación cuando el fenómeno evoluciona en el tiempo. Simulaciones físicamente correctas (integradores de `Num`, no aproximaciones visuales arbitrarias). |
| 4. Ejemplos | **≥ 3** ejemplos resueltos (`.solucion[data-pasos]` con `.paso`), con datos realistas, unidades, un `.resultado` final y una comprobación de sensatez (límites, órdenes de magnitud, unidades). |
| 5. Ejercicios | **≥ 5** ejercicios graduados (básico/intermedio/avanzado), cada uno con pistas en `details.pista`, al menos un comprobador `.comprobar` (numérico o simbólico) y solución completa en `details.solucion`. |
| 6. Evaluación | Banco con **≥ 10 preguntas**, de **≥ 3 tipos** distintos, **≥ 3** con datos aleatorios (`generar`), explicación didáctica en cada una. |
| Resumen | Fórmulas esenciales (`formula-resumen`) e ideas clave. |
| Referencias | Libros de texto estándar y fuentes de datos **reales y verificables**. No inventes capítulos ni páginas: si no estás seguro del capítulo, cita solo el libro. |

Extensión orientativa: **5 000–9 000 palabras** visibles por clase (la piloto tiene ~6 300) y cientos de fórmulas. El curso debe ser muy detallado y explicativo: explica el *porqué* de cada paso, anticipa dudas, conecta con la física.

### Estilo
- Español neutro, tratamiento de **tú**. Claro, riguroso y cercano. Frases cortas.
- Define todo símbolo la primera vez que aparece. Unidades del SI. **Punto decimal** (`9.81`).
- Para cantidades físicas: valor + unidad con espacio (`3.0 m/s`). Usa `\mathrm{}` para unidades dentro de fórmulas.
- Nada de relleno ni frases genéricas; cada párrafo debe enseñar algo.

### Convenios de notación del curso (obligatorios)
- Vectores en negrita `\mathbf{v}` (o `\vb{v}`), unitarios `\hat{\mathbf{x}}` (`\vu{x}`). Producto escalar `\cdot`, vectorial `\times`.
- Coordenadas esféricas: $\theta$ ángulo polar (desde $+z$), $\varphi$ azimutal (convenio físico ISO 80000-2).
- Complejo conjugado $z^*$; unidad imaginaria $\mathrm{i}$ (`\ii`); número $\mathrm{e}$ (`\e`).
- Transformada de Fourier: $\tilde f(k)=\int f(x)\,\mathrm{e}^{-\mathrm{i}kx}\,\mathrm{d}x$, $f(x)=\frac{1}{2\pi}\int\tilde f(k)\,\mathrm{e}^{\mathrm{i}kx}\,\mathrm{d}k$ (indica siempre el convenio si usas otro).
- Electromagnetismo en **SI** ($\varepsilon_0$, $\mu_0$).
- Relatividad y teoría de campos: métrica de Minkowski con signatura **$(+,-,-,-)$** en todo el curso; $x^\mu=(ct,\mathbf{x})$. En relatividad general avisa en una caja `cuidado` de que muchos textos (Carroll, MTW, Wald) usan $(-,+,+,+)$.
- Mecánica cuántica: $\hbar$ explícito; polinomios de Hermite «físicos»; armónicos esféricos con fase de Condon-Shortley.
- Termodinámica: $k_B$ explícito, $\beta=1/k_BT$.
- Logaritmos: $\ln$ natural, $\log_{10}$ decimal (en las respuestas escritas, `ln(x)` es natural y `log(x)` decimal).
- Constantes: valores CODATA 2018 (están en `Num.CONST`).

## 4. Componentes HTML

```html
<!-- Cajas: definicion | teorema | intuicion | nota | cuidado | historia | aplicacion -->
<div class="caja definicion"><div class="caja-titulo">Definición <span class="nombre">Nombre</span></div><p>…</p></div>

<!-- Ecuación clave -->
<div class="ec-clave"><span class="ec-nombre">Ecuación clave</span>$$ … $$</div>

<!-- Derivación con pasos revelables (el primer paso se ve; botón «Siguiente paso») -->
<div class="derivacion" data-revelar>
  <div class="der-titulo">Deducción de …</div>
  <div class="paso"><p>…$$…$$</p><p class="por-que">Por qué este paso…</p></div>
  <div class="paso">…</div>
</div>

<!-- Ejemplo resuelto (solución paso a paso oculta hasta pulsar) -->
<div class="ejemplo">
  <div class="ej-cabecera"><span class="ej-titulo">Ejemplo 1 <span class="nombre">Título</span></span></div>
  <div class="enunciado"><p>…</p></div>
  <div class="solucion" data-pasos>
    <div class="paso"><p><strong>Planteamiento.</strong> …</p></div>
    <div class="paso">… <span class="resultado">$…$</span></div>
  </div>
</div>

<!-- Ejercicio guiado -->
<div class="ejercicio">
  <div class="ex-cabecera"><span class="ex-titulo">Ejercicio 1</span><span class="nivel nivel-1">básico</span></div>  <!-- nivel-2 intermedio, nivel-3 avanzado -->
  <p>Enunciado…</p>
  <details class="pista"><summary>Pista 1</summary><div><p>…</p></div></details>
  <div class="comprobar" data-tipo="num" data-respuesta="0.0748" data-tol="0.01" data-etiqueta="$N/N_0=$" data-unidad="m/s"></div>
  <div class="comprobar" data-tipo="expr" data-respuesta="x*exp(-x)" data-vars="x" data-dominio='{"x":[0,3]}' data-etiqueta="$f'(x)=$"></div>
  <details class="solucion"><summary>Solución</summary><div><p>…</p></div></details>
</div>

<!-- Pestañas -->
<div class="pestanas"><div class="pst-panel" data-titulo="Cartesianas">…</div><div class="pst-panel" data-titulo="Polares">…</div></div>

<!-- Figura con gráfico(s) -->
<figure class="figura"><div id="fig-algo"></div><figcaption>…</figcaption></figure>
<figure class="figura"><div class="fig-grid"><div><div id="fig-a"></div><div class="fig-pie">…</div></div> … (3 columnas; .fig-grid.dos para 2)</div></figure>

<!-- Laboratorio -->
<div class="lab" id="lab-nombre">
  <div class="lab-cabecera"><span class="lab-etq">Lab 1</span><span class="lab-titulo">Título</span></div>
  <div class="lab-cuerpo">
    <div class="lab-lienzo" id="lab-nombre-lienzo"></div>          <!-- o: <div class="lab-lienzo doble"><div id="a"></div><div id="b"></div></div> -->
    <div class="lab-panel" id="lab-nombre-panel"></div>
  </div>
  <div class="lab-guia"><p><strong>Qué observar:</strong> …</p><ul><li>Experimento concreto…</li></ul></div>
</div>
```

Comprobadores (`.comprobar`): `data-tipo` = `num` (por defecto) | `expr` | `texto`; `data-respuesta`; `data-tol` (relativa, por defecto 0.01); `data-tol-abs`; `data-vars` (para `expr`); `data-dominio` (JSON con comillas simples por fuera); `data-aceptar` (para `texto`, alternativas separadas por `|`). La respuesta numérica también puede ser una expresión sin variables (`2*pi`, `sqrt(2)/2`).

Tablas anchas: envuélvelas en `<div class="tabla-scroll">`.

## 5. Fórmulas (KaTeX)

- En línea `$…$` o `\(…\)`; en bloque `$$…$$` o `\[…\]`. Para varias líneas: `$$\begin{aligned} a &= b \\ c &= d \end{aligned}$$`.
- **En HTML, los signos `<` y `>` dentro de fórmulas se escriben `\lt` y `\gt`** (o `&lt;`), porque `<b` abriría una etiqueta HTML.
- Macros disponibles: `\dv{f}{x}`, `\pdv{f}{x}`, `\vb{v}`, `\vu{x}`, `\abs{x}`, `\norm{x}`, `\ket{\psi}`, `\bra{\phi}`, `\braket{\phi|\psi}` (un solo argumento con `|`), `\mel{a}{O}{b}`, `\expval{A}`, `\comm{A}{B}`, `\acomm{A}{B}`, `\Tr`, `\tr`, `\sgn`, `\Res`, `\e`, `\ii`, `\dd` (d recta), `\R \C \N \Z \Q`, `\order{x}`, `\slashed{p}`, `\cte`, `\grad \divg \rot`.
- En cadenas de JavaScript (bancos de preguntas, etiquetas de controles) **duplica las barras**: `'$\\frac{1}{2}$'`.
- `$` suelto en texto se interpreta como fórmula: para dinero o similares usa `<span class="sin-math">`.

## 6. Librerías JavaScript (resumen; el código fuente está comentado)

### `Curso` (core.js)
`Curso.alCargar(fn)` (todo tu código va dentro), `Curso.fmt(x, cifras)` (formato numérico con notación científica legible), `Curso.tex(str)` → HTML de una fórmula, `Curso.texEn(el, str)`, `Curso.renderMath(el)` (renderiza `$…$` en contenido que insertes dinámicamente), `Curso.aviso(msj)`, `Curso.iniciarComponentes(el)`.

### `Viz` (viz.js)
- `new Viz.Plot2D(contenedor, op)` — op: `xmin,xmax,ymin,ymax`, `height` o `aspect` (alto/ancho) y `maxHeight`, `equal` (misma escala en x e y), `axes: 'box'|'center'|false`, `grid`, `minor`, `xlabel`, `ylabel`, `title`, `xticks:'pi'|número`, `xfmt/yfmt`, `zoom`, `pan`, `coords`, `draw: function (p) {…}`.
  Métodos de dibujo (coordenadas del mundo): `fn(f, {color,width,dash,from,to,samples})`, `param(t→[x,y], t0, t1, op)`, `path(pts, op)`, `line`, `hline`, `vline`, `arrow(x1,y1,x2,y2,op)`, `vector(x,y,vx,vy,op)`, `point(x,y,{r,color,label,hueco})`, `circle(cx,cy,r,{fill,fillAlpha})`, `rect`, `polygon(pts,{fill,fillAlpha})`, `text(str,x,y,{size,bold,align,dx,dy,color})`, `label(texto|tex, x, y, {tex:true, align, dx, dy, color})` (HTML/LaTeX encima del lienzo), `fillBetween(f,g,a,b,op)`, `area(f,a,b,op)`, `bars(xs,hs,w,op)`, `vectorField(F,{n,normalize,colormap})`, `streamlines(F,{n})`, `heatmap(f,{colormap,min,max,simetrico,res})`, `contour(f, niveles, {color|colormap})`, `legend([{label,color,dash,punto}])`.
  Interacción: `handle({x,y,color,label,onDrag(x,y),constrain(x,y)→[x,y],snap})` (puntos arrastrables), `onClick(fn)`, `onMove(fn)`, `setView(...)`, `redraw()`.
  Colores: `0…7` (serie), `'azul','rojo','verde','naranja','violeta','cian','rosa','gris','texto','eje','tenue'` — se adaptan al tema claro/oscuro. **No uses colores fijos** (`#fff`, `black`…) en los gráficos: rompen el modo oscuro.
- `new Viz.Plot3D(contenedor, op)` — op: `height|aspect`, `rango`, `az`, `el`, `perspectiva`, `ejes`, `caja`, `etiquetas`, `autoRotar`, `draw`. Métodos: `line(a,b,op)`, `polyline`, `curve(t→[x,y,z],t0,t1,op)`, `arrow(a,b,{label})`, `vector(o,v,op)`, `point(p,op)`, `text`, `label`, `polygon(pts,op)`, `surface((x,y)→z,{x:[a,b],y:[c,d],n,colormap})`, `paramSurface((u,v)→[x,y,z], ur, vr, op)`, `sphere(c,r,op)`, `axes()`, `box()`, `gridPlane(z0)`. Se gira arrastrando.
- `Viz.anim(fn(t, dt), {el, autoplay, velocidad, boton})` → `{play, pause, toggle, reset, isPlaying, t}`. Se pausa sola fuera de pantalla. Úsala para toda animación (nunca `setInterval`).
- `Viz.panel(contenedor)`: `.title(txt)`, `.slider({label, min, max, step, value, unit, fmt, log, onInput, onChange})` → `{value, set(v)}`, `.select({label, options:[[v,txt]…], value, onChange})`, `.checkbox({label, value, onChange})`, `.radio({label, options, value, onChange})`, `.buttons([{label, onClick, primary}])`, `.input({label, value, validate, onChange})`, `.readouts([[id, etiqueta]…])` → `{set(id, html)}`, `.html(str)`, `.sep()`. Las etiquetas admiten `$…$`.
- `Viz.colormap(nombre, t)` (viridis, magma, inferno, coolwarm, azulrojo, gris, fase), `Viz.color(i)`, `Viz.alpha(c, a)`.

### `Num` (num.js)
`linspace, range, clamp, sum, approx, deg, rad`; complejos `Num.cx(re,im)` con `add, sub, mul, div, conj, abs, arg, exp, log, pow, sqrt, sin, cos`; vectores `dot, cross, norm, add, sub, scale, normalize, angle`; matrices `zeros, identity, transpose, matmul, matvec, det, inv, solve, trace, eigSym (Jacobi), eigvals (QR, complejos), eigvecFor`; cálculo `deriv, deriv2, integrate (Simpson), integrateAdaptive, gaussLegendre`; raíces `bisect, newton, roots`; EDO `rk4Step, rk4, rk45 (adaptativo), eulerStep, verletStep, symplecticEulerStep`; `fft, dft`; especiales `factorial, gamma, lgamma, binom, erf, erfc, legendreP, assocLegendreP, sphericalY, realSphericalY, hermiteH, hoPsi, laguerreL, besselJ, besselY, sphBesselJ, besselJZeros, zeta, doubleFactorial`; azar `Num.rng(semilla)` → `r()` con `r.gauss(), r.int(a,b), r.uniform(a,b), r.pick(arr), r.shuffle(arr)`; estadística `mean, variance, std, histogram, linearFit`; constantes `Num.CONST` (c, h, hbar, e, kB, NA, R, G, g, me, mp, mn, u, eps0, mu0, ke, alpha, a0, Ry, sigmaSB, bWien, eV, muB, Msol, Rtierra, Mtierra, UA).

### Bancos de preguntas (`Quiz.registrar`)
```js
Quiz.registrar('X.Y.Z', [
  { tipo: 'opcion', dificultad: 1, enunciado: '…$\\vec F$…', opciones: ['…', '…', '…', '…'], correcta: 0, explicacion: '…' },
  { tipo: 'multiple', enunciado: '…', opciones: [...], correctas: [0, 2], explicacion: '…' },
  { tipo: 'vf', enunciado: '…', correcta: true, explicacion: '…' },
  { tipo: 'numerica', enunciado: '…', respuesta: 9.81, tolerancia: 0.01, unidad: 'm/s²', explicacion: '…' },
  { tipo: 'expresion', enunciado: '…', respuesta: '2*x*cos(x^2)', variables: ['x'], dominio: { x: [-2, 2] }, explicacion: '…' },
  { tipo: 'numerica', unidad: 's', tolerancia: 0.01,
    generar: function (r) {            // r = generador aleatorio (Num.rng): r(), r.int, r.uniform, r.pick…
      const l = r.pick([0.1, 0.2, 0.5]);
      return { enunciado: '… λ = ' + l + ' …', respuesta: Math.LN2 / l, explicacion: '…' };
    } }
]);
```
- Las opciones se barajan solas (pon `mezclar: false` si el orden importa, p. ej. «todas las anteriores»). Distractores plausibles basados en errores típicos.
- `expresion`: el estudiante escribe con sintaxis tipo calculadora (`sin`, `cos`, `exp`, `ln`, `sqrt`, `^`, `pi`, multiplicación implícita `2x`). La corrección compara numéricamente en puntos al azar del `dominio`: elige dominios **sin singularidades**. No preguntes cosas que se respondan copiando el enunciado (p. ej. «reescribe cos²x»): pide derivadas, primitivas, soluciones, resultados.
- Nunca una pregunta cuya respuesta dependa de interpretar ambigüedades; da los datos con sus unidades.
- Si una respuesta numérica puede ser 0, devuelve **0 exacto** (en `generar`, redondea: `Math.abs(x) < 1e-12 ? 0 : x`); un valor como `4.4e-16` haría rechazar un «0» correcto. Para respuestas muy pequeñas o nulas define `tolAbs`.
- `Viz.Plot2D`/`Plot3D` redibujan solos al asignar `p.draw = …`; las lecturas de `panel.readouts` tienen además `setEtiqueta(id, html)` y `mostrar(id, visible)`.

## 7. Exactitud y verificación de la información

1. **Calcula todos los números** que aparezcan (ejemplos, ejercicios, preguntas) con Node (`node -e "…"`) antes de escribirlos, y comprueba que las respuestas de los comprobadores y del banco son correctas.
2. Para datos empíricos (constantes, masas, vidas medias, valores experimentales, fechas históricas) usa fuentes fiables: CODATA/NIST, PDG, NNDC, IUPAC, libros de texto de referencia, apuntes universitarios. Si no estás completamente seguro de un dato o de un detalle teórico, **búscalo en la web** (WebSearch/WebFetch) y contrástalo antes de usarlo. Cita la fuente en «Referencias».
3. Revisa signos, factores de 2 y de $\pi$, convenios y unidades de cada fórmula. Comprueba los límites conocidos (casos particulares) de cada resultado.
4. Las simulaciones deben reproducir la física: compara un caso con la solución analítica (p. ej. el periodo simulado frente al teórico) mientras programas.

## 8. Pruebas automáticas (obligatorio pasarlas)

Desde la carpeta del proyecto:

```bash
node _dev/test/probar.mjs fase1/1-2-1.html --interactuar                 # navegador sin interfaz (file://)
node _dev/test/probar.mjs fase1/1-2-1.html --interactuar --servidor      # a través del servidor Node + BD temporal
node _dev/test/probar.mjs fase1/1-2-1.html --capturas --movil --salida <carpeta>   # capturas de escritorio y móvil
```

El probador comprueba: estructura y secciones, enlaces, banco de preguntas (formato, que cada respuesta de referencia se acepte a sí misma, alternativas aleatorias), errores de JavaScript, fórmulas con error de KaTeX o sin renderizar, desbordamiento horizontal (también en móvil), lienzos sin dibujo, y con `--interactuar` mueve todos los deslizadores, pulsa todos los botones, revela soluciones, usa los comprobadores y completa el cuestionario. **Objetivo: 0 problemas.** Los avisos «Enlace a archivo inexistente» hacia clases que aún no existen son aceptables.

Mira tú mismo las capturas (herramienta Read sobre los PNG): los gráficos deben verse bien, con escalas adecuadas, sin textos solapados y legibles en móvil. Usa como salida `_dev/test/capturas/<tu-módulo>/` (carpeta ignorada), nunca una carpeta dentro de `public/`.

## 9. Lista de comprobación final

- [ ] Todas las secciones con el mínimo de la tabla del apartado 3.
- [ ] Cada fórmula deducida o justificada; notación según los convenios.
- [ ] Números verificados con cálculo; datos empíricos con fuente.
- [ ] Laboratorios correctos, con lecturas y guía de experimentos; animaciones con `Viz.anim`.
- [ ] Banco ≥ 10 preguntas, ≥ 3 tipos, ≥ 3 aleatorias, explicaciones didácticas.
- [ ] Pruebas: 0 problemas en modo archivo y en modo servidor; capturas revisadas en escritorio y móvil.
- [ ] Solo has creado/modificado tus archivos.

## 10. Informe final (breve)

Al terminar, responde en ≤ 200 palabras: archivos creados; resultado de las pruebas (problemas = 0, nº de palabras/fórmulas/lienzos por clase); qué laboratorios tiene cada clase; datos que verificaste en la web (con la fuente); cualquier limitación o algo que hayas tenido que implementar localmente porque faltaba en las librerías.
