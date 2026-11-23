# Estructura de una clase

Todas las clases del curso siguen la misma estructura, para que el estudiante sepa siempre dónde está y qué viene después. Está pensada para alguien sin experiencia en IA y con matemáticas básicas.

## Las tres reglas que mandan

1. **Contexto antes de uso.** Ningún objeto, símbolo, palabra técnica o función de Python aparece sin haberse presentado antes en lenguaje llano y con un ejemplo. Si se presentó en otra clase, se recuerda en una línea y se enlaza.
2. **Tres pasadas por cada idea.** Primero una intuición (analogía, dibujo o caso cotidiano), después un cálculo pequeño hecho a mano con números concretos y por último el código Python que hace lo mismo.
3. **Nada de «es evidente».** Los pasos intermedios se escriben. Si un resultado se da sin deducir, se dice de forma explícita y se enlaza dónde está la deducción.

## Secciones de la clase

Las secciones van siempre en este orden. Entre paréntesis, la parte aproximada del tiempo de estudio.

### 0. Cabecera
- **Título e identificador** (por ejemplo, `ia-1.1.2 · Descenso de gradiente`).
- **En una frase:** qué es lo que se aprende, sin jerga.
- **Al terminar sabrás:** tres o cuatro capacidades concretas, redactadas como acciones («calcular…», «programar…», «explicar por qué…»).
- **Necesitas:** clases previas, con enlace, y lo que se usa de cada una.
- **Tiempo estimado** y **nivel** (inicial, medio o avanzado).

### 1. ¿Para qué sirve? (5 %)
Un problema real y concreto que no se puede resolver sin la idea de la clase. Por ejemplo: «Tienes los precios de 50 pisos y sus metros. ¿Cuánto debería costar uno de 80 m²?». La clase entera vuelve a este problema y lo resuelve al final.

### 2. La idea, sin fórmulas (10 %)
- Una analogía cotidiana y un dibujo.
- Un ejemplo diminuto resuelto a mano, con tres o cuatro números, donde se ve el mecanismo completo.
- Las palabras nuevas, cada una en una caja **«En pocas palabras»**: qué es, un ejemplo y por qué importa aquí.

### 3. Paso a paso (25 %)
El desarrollo completo, en subsecciones cortas. Cada subsección introduce **una** idea nueva y sigue este patrón:
1. La pregunta que responde.
2. La explicación, apoyada en el ejemplo de la sección 2.
3. La fórmula, si la hay, dentro de una **ficha de fórmula** (ver más abajo).
4. Un cálculo a mano con números.
5. Una pregunta rápida de comprobación, con la respuesta oculta.

### 4. Hazlo en Python (25 %)
La demostración práctica. Es el centro de la clase cuando el tema lo permite.
- El código se divide en **bloques numerados y cortos** (de 5 a 25 líneas). Cada bloque hace una sola cosa.
- Antes de cada bloque: qué va a hacer y qué deberías esperar ver.
- Después de cada bloque: la **salida real** del programa y su lectura («el error bajó de 18.7 a 0.02: está aprendiendo»).
- **Desde cero primero:** la versión con Python y NumPy que deja ver el mecanismo. **Biblioteca después:** las mismas tres o cuatro líneas con scikit-learn o PyTorch, comprobando que dan el mismo resultado.
- Cada demostración termina con un apartado **«Cambia esto y observa»**: dos o tres modificaciones propuestas (otra tasa de aprendizaje, más datos, otra semilla) y qué se aprende de cada una.

### 5. Laboratorio interactivo (10 %)
Una o varias visualizaciones manipulables en la propia página: mover un deslizador y ver cambiar la recta, la frontera de decisión, el mapa de atención o la población que evoluciona. No requiere instalar nada y sirve para afianzar la intuición.

### 6. Ejemplos resueltos (10 %)
Al menos tres, de dificultad creciente:
1. Uno directo, que repite el mecanismo con otros números.
2. Uno aplicado, con datos reales.
3. Uno que pone la idea al límite o muestra dónde falla.

Cada ejemplo tiene enunciado, planteamiento, solución desglosada y comentario final.

### 7. Errores frecuentes y cómo depurarlos (5 %)
Una tabla «síntoma → causa probable → cómo comprobarlo → arreglo». Incluye los mensajes de error reales de Python que el estudiante va a encontrar y los malentendidos conceptuales típicos.

### 8. Ejercicios (5 %)
Cinco o más, con pistas graduadas y comprobación:
- de cálculo a mano;
- de completar o modificar código;
- de interpretación («¿qué pasaría si…?»);
- uno abierto, de exploración.

### 9. Cuestionario (5 %)
Diez preguntas o más, corregidas al instante, con la explicación de cada respuesta. Aprobar con un 70 % marca la clase como completada.

### 10. Resumen y siguiente paso
- Las ideas de la clase en cinco líneas.
- **Chuleta:** las fórmulas y las líneas de Python que conviene recordar.
- Cómo conecta con la clase siguiente.
- **Para saber más:** enlaces a Wikipedia de cada concepto, el artículo original cuando existe y una o dos lecturas recomendadas.

Las clases sin fórmulas ni código (historia, ética, panoramas) sustituyen las secciones 3 y 4 por el análisis de casos reales, y mantienen el resto.

## La ficha de fórmula

Cada vez que aparece una fórmula, una ecuación o una función matemática por primera vez, va dentro de una ficha con estos seis campos, siempre en este orden:

| Campo | Qué contiene |
|---|---|
| **Qué es** | Una frase en lenguaje llano: para qué sirve esa función |
| **Cada símbolo** | Todos los símbolos de la fórmula, uno por uno, con su significado y sus unidades o rango |
| **Cómo trabaja** | La fórmula aplicada a números concretos, paso a paso, y qué ocurre en los casos extremos |
| **En Python** | La línea o las pocas líneas de código equivalentes |
| **Para qué la usamos aquí** | Su papel en esta clase |
| **Saber más** | Enlace a Wikipedia con la explicación en profundidad |

El enlace es al artículo de Wikipedia en español. Si no existe o es muy pobre, se enlaza el artículo en inglés y se indica «(en inglés)». Cuando una fórmula ya tuvo su ficha en una clase anterior, no se repite: se recuerda en una línea y se enlaza a esa clase.

### Ejemplo de ficha

> **Ficha de fórmula · Función sigmoide**
>
> $$\sigma(z) = \frac{1}{1 + e^{-z}}$$
>
> - **Qué es:** una función que toma cualquier número y lo convierte en otro entre 0 y 1. Se usa para transformar una puntuación en una probabilidad.
> - **Cada símbolo:** $z$ es el número de entrada, que puede ser cualquiera, positivo o negativo. $e$ es el número de Euler, aproximadamente 2.718 (clase ia-0.2.2). $\sigma(z)$, «sigma de z», es el resultado.
> - **Cómo trabaja:** con $z = 0$ da $1/(1+1) = 0.5$. Con $z = 2$ da $1/(1+0.135) \approx 0.88$. Con $z = -2$ da $1/(1+7.39) \approx 0.12$. Cuanto más grande es $z$, más se acerca a 1; cuanto más negativo, más se acerca a 0. Nunca llega a tocar ninguno de los dos.
> - **En Python:** `1 / (1 + np.exp(-z))`
> - **Para qué la usamos aquí:** el modelo calcula una puntuación para cada correo; la sigmoide la convierte en «probabilidad de que sea spam».
> - **Saber más:** [Función sigmoide en Wikipedia](https://es.wikipedia.org/wiki/Función_sigmoide)

## Convenciones del código Python

- **Versión y bibliotecas:** Python 3.11 o posterior. Las bibliotecas permitidas son las de la tabla «Herramientas» del [README](README.md), y cada una se presenta antes de usarse.
- **Autocontenido:** el código de una clase funciona copiándolo en orden en un archivo o cuaderno nuevo. Si un bloque depende de otro anterior, se dice.
- **Reproducible:** toda fuente de azar lleva semilla fija (`np.random.seed(0)`, `torch.manual_seed(0)`), para que el estudiante obtenga los mismos números que la clase.
- **Ligero:** cada demostración corre en CPU en menos de dos minutos. Lo que tarde más se marca con «⏱ tarda unos N minutos», y lo que pida GPU, con «GPU opcional», acompañado del resultado ya calculado.
- **Legible antes que elegante:** nombres descriptivos en español (`tasa`, `pesos`, `perdida`), una operación por línea cuando ayuda, y un comentario en cada línea que introduce algo nuevo. Los nombres propios de las bibliotecas quedan en inglés.
- **Salida visible:** cada bloque termina mostrando algo (un `print` o una gráfica), y la clase reproduce esa salida.
- **Formas a la vista:** al trabajar con matrices o tensores se comenta la forma de cada uno (`# forma: (lote, 784)`), porque los errores de forma son los más frecuentes.
- **Datos pequeños y abiertos:** conjuntos de datos clásicos y de libre uso (Iris, MNIST, Fashion-MNIST, CIFAR-10, textos de dominio público como el *Quijote*), o datos generados en la propia clase.

### Ejemplo de bloque de código

> **Bloque 2 de 4 · Un paso de descenso de gradiente.** Partimos de un modelo que no sabe nada (`w = 0`) y damos un único paso. Si la idea funciona, `w` debería acercarse a 2, que es la relación real entre las horas y la nota.

```python
import numpy as np

x = np.array([1.0, 2.0, 3.0])        # horas de estudio de tres alumnos
y = np.array([2.0, 4.0, 6.0])        # nota que sacó cada uno
w = 0.0                              # el modelo empieza sin saber nada
tasa = 0.1                           # tamaño del paso (tasa de aprendizaje)

pred = w * x                         # lo que el modelo predice ahora: [0, 0, 0]
grad = np.mean(2 * (pred - y) * x)   # pendiente del error respecto a w
w = w - tasa * grad                  # un paso cuesta abajo
print(grad, w)
```

```text
-18.666666666666668 1.866666666666667
```

> **Lectura:** la pendiente es negativa, así que el error baja al aumentar `w`. Con un solo paso, `w` ha pasado de 0 a 1.87, muy cerca del 2 correcto.
>
> **Cambia esto y observa:** pon `tasa = 0.3`. Ahora `w` salta a 5.6, se pasa de largo. Con `tasa = 0.01` apenas se mueve. La clase explica por qué.

## Cómo se describe cada clase en el temario

En los documentos `TEMARIO_FASE_N.md`, cada clase tiene esta ficha:

- **Título** con su identificador y, debajo, la clase resumida en una frase.
- **Se explica:** los conceptos que se desarrollan, en el orden en que aparecen.
- **Ejemplos prácticos:** los casos concretos con los que se trabaja.
- **Python:** qué se programa en la demostración.
- **Fórmulas con ficha:** las fórmulas que se presentan por primera vez en esa clase, cada una con su enlace a Wikipedia. Los enlaces marcados «(en)» llevan al artículo en inglés.
