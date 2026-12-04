# Guía de autor de clases del curso de IA

Contrato para escribir una **clase** del curso «Redes neuronales e inteligencia artificial». Léela entera antes de empezar.

## 0. Qué leer (y qué no)

Lee, en este orden:
1. Esta guía.
2. `_dev/cursos/ia/ESTRUCTURA_DE_CLASE.md`: la estructura pedagógica de una clase.
3. La ficha de tus clases en `_dev/cursos/ia/TEMARIO_FASE_N.md`: qué se explica, con qué ejemplos, qué se programa y qué fórmulas llevan ficha. Ese es tu temario; cúbrelo entero.
4. La plantilla, que es una mini-clase completa y probada: `_dev/cursos/ia/plantilla/clase.html`, `banco.js` y `codigo.py`. Copia su estructura.
5. De `_dev/GUIA_DE_AUTOR.md` (la guía del curso de Física), **solo** los apartados 4 (componentes HTML), 5 (fórmulas KaTeX) y 6 (librerías `Viz`, `Num` y bancos de preguntas). El resto de esa guía no aplica aquí.
6. `_dev/REGLA_CONTEXTO.md`.

No leas enteros `core.js`, `viz.js`, `num.js` ni `quiz.js`, ni otras clases. Busca con Grep el detalle que necesites.

## 1. Las dos reglas que mandan

### Regla de fuentes: nada inventado

El dueño del curso exige que **toda la información enseñada tenga un respaldo real en internet**. En la práctica:

- **Todo dato que no puedas comprobar ejecutando código** necesita una fuente que hayas **abierto en esta sesión** (WebSearch o WebFetch; si no los tienes, `curl -sL URL`). Esto incluye fechas, nombres, historia, qué hace una función de una biblioteca, sus parámetros por defecto, pasos de instalación, características de un conjunto de datos y cualquier cifra del mundo real.
- **Fuentes preferidas**, por este orden: documentación oficial (docs.python.org/es/3, numpy.org/doc, matplotlib.org, pandas.pydata.org, scikit-learn.org, jupyter.org, packaging.python.org), Wikipedia en español o en inglés, artículos y libros originales, apuntes de universidades. Evita blogs y foros si hay algo mejor.
- Cada fuente va en la sección `#fuentes` de la clase, con su enlace y **qué respalda** («comportamiento de `np.dot`», «fecha y autor del perceptrón»). Mínimo 4 por clase.
- **No cites lo que no has abierto.** No inventes URL, capítulos ni páginas. Si no consigues verificar una afirmación, quítala de la clase.
- Los **enlaces a Wikipedia de las fichas de fórmula** también se comprueban: abre el artículo y confirma que trata de ese concepto. Prefiere el español; si no existe o es muy pobre, enlaza el inglés y escribe «(en inglés)».
- **Todo número calculado sale de ejecutar Python**, nunca de la cabeza: las salidas de los bloques las escribe la herramienta (apartado 4) y los números de ejemplos, ejercicios y preguntas los compruebas con `python -c "…"`.
- Los datos inventados para un ejemplo (las notas de una clase, los precios de unos pisos) son válidos si el texto dice que son un ejemplo inventado.

### Regla de contexto: nada sin presentar

Tu lector no ha desarrollado IA nunca y tiene matemáticas básicas. Ningún objeto, símbolo, palabra técnica o función de Python aparece sin haberse explicado antes en lenguaje llano y con un ejemplo, en una caja «En pocas palabras» o en un párrafo. Si se explicó en una clase anterior del curso, recuérdalo en una línea y enlaza esa clase. Prohibido «es evidente», «trivialmente» y similares: escribe el paso.

## 2. Archivos de una clase

Para la clase `ia-N.M.C` creas:

| Archivo | Contenido |
|---|---|
| `public/ia/faseN/N-M-C.html` | La clase (HTML y, al final, el script de figuras y laboratorios) |
| `public/assets/quiz/ia/N-M-C.js` | El banco de preguntas: `Quiz.registrar('ia-N.M.C', [ … ]);` |
| `public/ia/codigo/N-M-C.py` | Todo el código Python de la clase, en bloques |
| `public/ia/datos/…` | Solo si la clase necesita un archivo de datos (lo genera un bloque `[oculto]`) |

Las imágenes `public/ia/img/N-M-C-b*.png` las crea la herramienta; no las edites. **No modifiques ningún otro archivo** (CSS, librerías, temario, otras clases). Si te falta algo, impleméntalo dentro de tu página y dilo en el informe.

En la página: `<body data-id="ia-N.M.C" data-root="../..">`, los recursos se cargan con `../../assets/…` y el temario es `../../assets/js/cursos/ia-data.js`. Los enlaces a otras clases del curso son relativos (`0-1-2.html`, `../fase1/1-1-1.html`) y pueden apuntar a clases aún no escritas. Para repasar matemáticas puedes enlazar la Fase 0 del curso de Física: `../../fase0/0-5-3.html`.

## 3. Secciones y mínimos

Los `id` de las secciones son obligatorios (los comprueban las pruebas). Las nueve primeras son `<section class="etapa" id="…" data-corto="…">`; `resumen` y `fuentes` son `<section id="…">`. No numeres los `<h2>`: lo hace el núcleo.

| `id` | Sección | Mínimo |
|---|---|---|
| (cabecera) | Título, «en una frase», chips (tiempo, nivel, requisitos con enlace) y «Al terminar sabrás» | 3–5 capacidades concretas |
| `para-que` | ¿Para qué sirve? | Un problema real y concreto, al que la clase vuelve al final |
| `idea` | La idea, sin fórmulas | Una analogía; al menos **una figura** (`Viz` o SVG); un ejemplo diminuto hecho a mano; una caja «En pocas palabras» por cada palabra nueva |
| `paso-a-paso` | Paso a paso | Subsecciones `3.1`, `3.2`…, una idea cada una; **una ficha por cada fórmula nueva** (como mínimo, las que el temario lista en «Fórmulas con ficha»); un cálculo a mano por idea; una pregunta rápida con la respuesta oculta (`details.pista`) |
| `python` | Hazlo en Python | **≥ 4 bloques** de 5 a 25 líneas; primero desde cero, después con la biblioteca; un apartado «Cambia esto y observa» |
| `laboratorio` | Laboratorio interactivo | **≥ 1** laboratorio manipulable (mejor 2), con lecturas numéricas y guía «Qué observar» |
| `ejemplos` | Ejemplos resueltos | **≥ 3**, de dificultad creciente: directo, aplicado y uno que lleva la idea al límite |
| `errores` | Errores frecuentes y cómo depurarlos | Tabla de **≥ 4 filas** (síntoma, causa, cómo comprobarlo, arreglo); si aplica, un bloque `[error]` con el mensaje real de Python |
| `ejercicios` | Ejercicios | **≥ 5**, con pistas, comprobador y solución; al menos uno sobre código (predecir una salida o completar una línea) |
| `evaluacion` | Cuestionario | Banco de **≥ 10 preguntas**, **≥ 3 tipos**, **≥ 2** con datos aleatorios (`generar`) |
| `resumen` | Resumen y siguiente paso | Ideas en 5 líneas, chuleta (fórmulas y líneas de Python), respuesta al problema inicial, qué viene después |
| `fuentes` | Fuentes | **≥ 4** enlaces reales, cada uno con lo que respalda |

Extensión: **3 500–5 500 palabras** de texto. El recuento de la prueba incluye el código y el cuestionario, así que ahí verás entre 5 000 y 7 000; no pases de 7 000. Español neutro, de tú, frases cortas, punto decimal (`3.14`).

Las clases sin código (panoramas, historia) llevan `data-sin-codigo` en el `<body>` solo si de verdad no hay nada que programar; en la Fase 0 todas tienen código.

## 4. El código Python

**El código y las salidas no se escriben a mano en la página.** Se escriben una sola vez en `public/ia/codigo/N-M-C.py` y una herramienta los ejecuta y los vuelca en el HTML. Así lo que se ve es exactamente lo que se ejecutó.

### El archivo `.py`

```python
# Clase ia-0.1.3 · NumPy: vectores y matrices en código

# %% 1 · Crear un array
import numpy as np
a = np.array([1, 2, 3])        # forma: (3,)
print(a.shape)

# %% 2 · Un error de formas [error]
print(a + np.array([1, 2]))
```

- Cada bloque empieza con `# %% N · Título`, numerados 1, 2, 3… Los bloques comparten variables, como las celdas de un cuaderno.
- Etiquetas al final del título: `[error]` (el bloque debe fallar; se muestra el mensaje real de Python), `[variable]` (la salida cambia en cada ejecución, por ejemplo un tiempo medido) y `[oculto]` (se ejecuta pero no se muestra; sirve para crear un archivo de datos).
- Se ejecutan con `public/ia/datos/` como carpeta de trabajo: `pd.read_csv('iris.csv')` lee `public/ia/datos/iris.csv`.
- Reglas: toda fuente de azar con semilla fija; nada de `input()`; cada bloque termina mostrando algo (`print` o `plt.show()`); una figura se termina en el mismo bloque en que se empieza; la clase entera se ejecuta en menos de 2 minutos; comenta la forma de cada array (`# forma: (150, 4)`); nombres y comentarios en español.
- Entorno instalado: Python 3.13, NumPy 2.3, Matplotlib 3.10, pandas 2.3, scikit-learn 1.7 y, desde la Fase 2, PyTorch 2.11 y torchvision 0.26 (solo CPU), networkx 3.5, scikit-image 0.25 y, desde la Fase 5, Gymnasium 1.2 (con Box2D y pygame para dibujar los entornos) y, en la Fase 4, neat-python 2.0; en la Fase 7, transformers 5.8 y peft 0.22, sin ningún modelo ya entrenado descargado: el código que usa uno va en bloques `[sin-ejecutar]`, que el alumno ejecuta en su ordenador (ver el encargo de la Fase 7). No uses otras bibliotecas. No instales nada. PyTorch solo se usa donde lo diga el encargo de la fase.
- **Datos sin descargas:** el código no puede bajar nada de internet, salvo lo que el encargo de la fase permita de forma expresa. Usa los conjuntos reales que scikit-learn trae incluidos (`load_iris`, `load_digits`, `load_wine`, `load_breast_cancer`, `load_diabetes`, `load_sample_image`), los archivos de `public/ia/datos/` que cite el encargo, o datos generados en la clase con semilla, diciendo que son inventados. Nada de `fetch_…`.

### El hueco en la página

```html
<div class="bloque-py" data-bloque="1" data-titulo="Crear un array">
  <p>Qué va a hacer el bloque y qué deberías esperar ver.</p>
  <!-- py:inicio --><!-- py:fin -->
  <p><strong>Lectura:</strong> qué dice la salida y qué se aprende de ella.</p>
</div>
```

No escribas nada entre los dos comentarios. Cada bloque visible del `.py` tiene su hueco, con el mismo número.

### La herramienta

```bash
python _dev/cursos/ia/sincronizar.py 0-1-3
```

Ejecuta los bloques, rellena los huecos con el código, la salida y las figuras, y falla si un bloque da un error no previsto. **Escribe la «Lectura» después de sincronizar**, mirando la salida real. Si cambias el `.py`, vuelve a sincronizar.

Las afirmaciones de «Cambia esto y observa» («con `k = 15` el acierto baja a 0.93») también son resultados: ejecútalas antes de escribirlas.

### Versión Markdown

Cada clase se ofrece también en Markdown (`public/ia/md/N-M-C.md`), descargable desde un botón de su cabecera. **No se escribe a mano:** `_dev/cursos/ia/markdown.py` la genera a partir de la página HTML y del banco de preguntas, y `sincronizar.py` la rehace cada vez que sincronizas. Si cambias el texto o el banco después de sincronizar, vuelve a sincronizar (o ejecuta `python _dev/cursos/ia/markdown.py N-M-C`): `sincronizar.py --comprobar` falla si el Markdown no está al día. Usa solo los componentes de esta guía; uno nuevo no sabrá convertirlo el generador.

### Código que no se ejecuta

Las órdenes de terminal (`python --version`, `pip install numpy`) van fuera de `.bloque-py`, así, y copiadas de la documentación oficial que cites:

```html
<pre class="codigo" data-lenguaje="texto"><code>python -m venv .venv</code></pre>
```

## 5. Ficha de fórmula

Cada fórmula, ecuación o función matemática nueva va en una ficha con sus seis partes, con estos textos exactos en los `<dt>`:

```html
<div class="ficha-formula">
  <div class="ff-titulo">Ficha de fórmula <span class="nombre">Función sigmoide</span></div>
  <div class="ff-formula">$$\sigma(z) = \frac{1}{1 + e^{-z}}$$</div>
  <dl>
    <dt>Qué es</dt><dd>Una frase llana: para qué sirve.</dd>
    <dt>Cada símbolo</dt><dd>Todos los símbolos, uno por uno.</dd>
    <dt>Cómo trabaja</dt><dd>La fórmula con números concretos, paso a paso, y los casos extremos.</dd>
    <dt>En Python</dt><dd><code>1 / (1 + np.exp(-z))</code></dd>
    <dt>Para qué la usamos aquí</dt><dd>Su papel en esta clase.</dd>
    <dt>Saber más</dt><dd><a href="https://es.wikipedia.org/wiki/Función_sigmoide" target="_blank" rel="noopener">Función sigmoide en Wikipedia</a></dd>
  </dl>
</div>
```

Los números de «Cómo trabaja» se comprueban con Python. Una fórmula que ya tuvo ficha en una clase anterior no se repite: se recuerda en una línea con enlace a esa clase.

## 6. Otros componentes

- **En pocas palabras:** `<div class="caja nota"><div class="caja-titulo">En pocas palabras <span class="nombre">Vector</span></div><p>Qué es, un ejemplo y por qué importa aquí.</p></div>`
- **Cambia esto y observa:** `<div class="caja aplicacion"><div class="caja-titulo">Cambia esto y observa</div><ul>…</ul></div>`
- **Tabla de errores:** `<div class="tabla-scroll"><table class="tabla-datos tabla-errores">…</table></div>`
- **Laboratorios y figuras:** JavaScript con `Viz` (apartado 6 de la guía de Física). Las opciones de un desplegable (`panel.select`) no admiten LaTeX: escribe `x²`, no `$x^2$`. El laboratorio reproduce en el navegador la idea de la clase; sus números deben coincidir con los de Python. Si usa azar, usa `Num.rng(semilla)` y avisa de que sus cifras no son las del generador de Python. No uses colores fijos: rompen el modo oscuro.
- Cajas, ejemplos, ejercicios, comprobadores, pestañas y bancos de preguntas: igual que en la guía de Física (apartados 4 y 6). En cadenas de JavaScript, las barras de LaTeX se duplican (`'$\\frac{1}{2}$'`).
- En HTML, `<` y `>` dentro de texto o de fórmulas se escriben `&lt;` y `&gt;` (o `\lt`, `\gt` en fórmulas).

## 7. Pruebas

Una sola pasada al final, con todas tus clases juntas:

```bash
python _dev/cursos/ia/sincronizar.py 0-1-1 0-1-2 0-1-3 0-1-4
node _dev/test/probar.mjs "ia/fase0/0-1-*.html" --interactuar --enlaces
```

Objetivo: **0 problemas** (✘). Los avisos de «Enlace a archivo inexistente» hacia clases aún no escritas son aceptables. Un «Enlace externo roto (404)» es un problema: corrige el enlace. Un «Enlace externo sin verificar» es un aviso de que el sitio no respondió al comprobador; ábrelo tú para confirmar que existe. Corrige solo los ✘ y repite la orden hasta que no quede ninguno.

## 8. Informe final

En 150 palabras o menos: archivos creados; resultado de las pruebas; por cada clase, número de palabras, bloques de Python, laboratorios y fuentes; cualquier afirmación del temario que no hayas podido respaldar con una fuente y hayas quitado o cambiado; y cualquier limitación.
