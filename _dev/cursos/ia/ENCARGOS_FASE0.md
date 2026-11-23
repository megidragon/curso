# Encargos de la Fase 0 del curso de IA

Cada autor escribe un módulo completo siguiendo `_dev/cursos/ia/GUIA_DE_AUTOR_IA.md`. El temario de cada clase está en `_dev/cursos/ia/TEMARIO_FASE_0.md`.

Notas comunes:
- La plantilla (`_dev/cursos/ia/plantilla/`: `clase.html`, `banco.js`, `codigo.py`) usa como ejemplo el id `ia-0.1.1` y ya está sincronizada. Cópiala y cambia id, rutas y contenido.
- Lector: nunca ha programado ni ha desarrollado IA; tiene matemáticas básicas (operar, despejar una ecuación sencilla, leer una gráfica).
- Tres autores trabajan a la vez, uno por módulo. Toca solo los archivos de tus clases.
- El curso de Física de la misma plataforma tiene una Fase 0 de matemáticas desde cero. Puedes enlazarla como repaso opcional, con rutas `../../fase0/…`: `0-3-4.html` (el concepto de función), `0-4-2.html` (exponenciales y logaritmos), `0-5-1.html` (rectas, pendiente y tasa de cambio), `0-5-3.html` (la derivada).

## Módulo ia-0.1 · Python para IA (clases ia-0.1.1 a ia-0.1.4)

- **ia-0.1.1.** Los pasos de instalación, el entorno virtual y Jupyter se toman de la documentación oficial (python.org, docs.python.org, packaging.python.org, jupyter.org) y se citan. Di «Python 3.11 o posterior». El camino principal de la clase es escribir un archivo `.py` y ejecutarlo con `python archivo.py`; el cuaderno Jupyter se presenta como alternativa. Los tres errores provocados a propósito son bloques `[error]`. El laboratorio no necesita gráfica: puede ser un trazador que muestra, paso a paso, el valor de cada variable de un programa corto.
- **ia-0.1.2.** El contador de palabras usa un texto corto de dominio público o escrito para la clase.
- **ia-0.1.3.** El bloque que cronometra un bucle frente a NumPy lleva `[variable]`; en el texto no des tiempos exactos, sino el orden de magnitud que hayas observado («decenas de veces más rápido»).
- **ia-0.1.4.** Un bloque `[oculto]` crea `iris.csv` en la carpeta de datos a partir de `sklearn.datasets.load_iris()`, con nombres de columna en español, y otro crea `pisos.csv` con datos inventados (con semilla) que incluyen un dato erróneo evidente. La clase enlaza los dos archivos para descargarlos (`../datos/iris.csv`). Los hechos sobre Iris (150 flores, tres especies, quién las midió y cuándo) se citan.

## Módulo ia-0.2 · Las matemáticas que usaremos (clases ia-0.2.1 a ia-0.2.5)

- Cada idea se ve tres veces: dibujo o analogía, cálculo a mano y NumPy. Este módulo es donde más fichas de fórmula hay: todas las del temario.
- **ia-0.2.2.** El ejemplo de multiplicar cien probabilidades pequeñas hasta obtener cero se ejecuta de verdad (desbordamiento por abajo de la coma flotante) y se arregla sumando logaritmos.
- **ia-0.2.3 e ia-0.2.4.** La derivada y el gradiente numéricos se comparan siempre con el valor exacto. Los laboratorios (recta tangente que se mueve; curvas de nivel con la flecha del gradiente) son el centro de estas clases.
- **ia-0.2.5.** Las simulaciones llevan semilla. El ejemplo del test médico se calcula entero con el teorema de Bayes y se comprueba además con una simulación.

## Módulo ia-0.3 · Primer contacto con la IA (clases ia-0.3.1 a ia-0.3.4)

- **ia-0.3.1.** Es la clase con más datos históricos: cada fecha, nombre e hito (perceptrón, «inviernos», 2012, Transformer, LLM) se respalda con una fuente abierta en la sesión. No hagas afirmaciones sobre el estado actual de la IA que no puedas citar. Tiene código (el filtro de spam por reglas frente al que aprende contando palabras), con un puñado de correos de ejemplo inventados para la clase.
- **ia-0.3.2 a ia-0.3.4.** Usan el conjunto Iris cargado con `sklearn.datasets.load_iris()` (no dependas del `iris.csv` del módulo ia-0.1). El clasificador de k vecinos se programa desde cero con NumPy y se comprueba con `KNeighborsClassifier`. Las métricas se calculan a mano y se comprueban con `sklearn.metrics`. El laboratorio de ia-0.3.3 dibuja la frontera de decisión con un deslizador para k.
