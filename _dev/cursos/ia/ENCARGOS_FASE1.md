# Encargos de la Fase 1 del curso de IA

Cada autor escribe un módulo completo siguiendo `_dev/cursos/ia/GUIA_DE_AUTOR_IA.md`. El temario de cada clase está en `_dev/cursos/ia/TEMARIO_FASE_1.md`.

Notas comunes:
- La plantilla (`_dev/cursos/ia/plantilla/`: `clase.html`, `banco.js`, `codigo.py`) usa como ejemplo el id `ia-0.1.1`. Cópiala y cambia id, rutas (`public/ia/fase1/…`) y contenido.
- **La Fase 0 ya está escrita** (`public/ia/fase0/0-M-C.html`). El lector la ha hecho: sabe Python básico, NumPy, Matplotlib y pandas (ia-0.1), vectores y matrices, funciones, exponencial y logaritmo, derivada, gradiente y regla de la cadena, probabilidad básica (ia-0.2), y qué es un modelo, la partición entrenamiento/validación/prueba, la normalización, k vecinos y las métricas (ia-0.3). Lo que uses de ahí, recuérdalo en una línea y enlaza la clase (`../fase0/0-2-4.html`). Si necesitas saber cómo se explicó algo, busca con Grep en esa página; no la leas entera.
- Las fórmulas que ya tienen ficha en la Fase 0 no se repiten: producto escalar, norma, multiplicación de matrices, función lineal, exponencial, logaritmo, pendiente, derivada, diferencias finitas, derivada parcial, gradiente, regla de la cadena, probabilidad condicionada, Bayes, media, varianza, desviación típica, distribución normal, normalización, distancia euclidiana, k vecinos, matriz de confusión, precisión y exhaustividad, F1 y sobreajuste.
- Esta fase enseña **qué es entrenar**: parámetros, pérdida, descenso de gradiente, sobreajuste y regularización. Son las piezas de las redes neuronales de la Fase 2, así que cada una se programa a mano con NumPy antes de usar ninguna biblioteca. scikit-learn se usa solo para comprobar el resultado, salvo en ia-1.2.4 e ia-1.3.3, donde es la herramienta.
- Tres autores trabajan a la vez, uno por módulo. Toca solo los archivos de tus clases.

## Módulo ia-1.1 · Regresión: predecir números (clases ia-1.1.1 a ia-1.1.4)

- **ia-1.1.1.** Los pisos y sus precios son datos inventados con semilla; dilo. La solución de mínimos cuadrados se deduce para una variable (sin matrices) y se comprueba con `np.polyfit`.
- **ia-1.1.2.** Es la clase más importante de la fase. El gradiente del error cuadrático medio se deduce paso a paso con la regla de la cadena de ia-0.2.4. Los tres pasos a mano se comprueban con el código. El laboratorio central: la recta sobre los datos y, al lado, la pérdida bajando, con un deslizador para la tasa de aprendizaje que deja ver la convergencia lenta, la buena y la divergencia.
- **ia-1.1.3.** El conjunto real es `load_diabetes()`; sus características vienen ya escaladas por scikit-learn, así que para mostrar el efecto de no escalar usa `load_diabetes(scaled=False)` o datos inventados con escalas muy distintas. Cita de la documentación qué mide cada columna.
- **ia-1.1.4.** La validación cruzada se programa a mano con índices de NumPy y se comprueba con scikit-learn.

## Módulo ia-1.2 · Clasificación: predecir categorías (clases ia-1.2.1 a ia-1.2.4)

- **ia-1.2.1 e ia-1.2.2.** Las horas de estudio y los aprobados son datos inventados con semilla. La regresión logística se entrena desde cero y se comprueba con `LogisticRegression`. El gradiente de la entropía cruzada se deduce entero.
- **ia-1.2.3.** Los dígitos son `load_digits()` (8×8 píxeles, 1 797 imágenes); cita sus características. La softmax se programa de forma numéricamente estable y se enseña por qué (un desbordamiento provocado a propósito). El entrenamiento completo debe tardar segundos.
- **ia-1.2.4.** El ejemplo del tenis es el clásico de los libros de aprendizaje automático: cita su origen. El conjunto real es `load_breast_cancer()`; cita de la documentación qué contiene. La ganancia de información de una pregunta se calcula a mano y se comprueba con código.

## Módulo ia-1.3 · Aprender sin etiquetas y flujo de trabajo completo (clases ia-1.3.1 a ia-1.3.3)

- **ia-1.3.1.** Los clientes son datos inventados con semilla. Para la compresión de colores usa `load_sample_image('china.jpg')` o `'flower.jpg'`, que vienen con scikit-learn; cita su autoría y licencia según la documentación. Reduce la imagen antes de agrupar para que el bloque tarde segundos.
- **ia-1.3.2.** El PCA se hace paso a paso con NumPy sobre `load_digits()` y se comprueba con `sklearn.decomposition.PCA` (los signos de las componentes pueden diferir: explícalo).
- **ia-1.3.3.** Proyecto con `load_diabetes()`: de explorar la tabla al informe final. Aquí sí se usan `Pipeline`, `cross_val_score` y `GridSearchCV`, cada uno presentado antes de usarse y citado de la documentación. Evalúa en prueba una sola vez y dilo. El informe final incluye las limitaciones.
