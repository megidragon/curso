# Fase 1 · Aprendizaje automático clásico

**Objetivo de la fase:** entender qué significa «entrenar un modelo» con los modelos más sencillos que existen. Aquí aparecen, en pequeño, todas las piezas que luego usan las redes neuronales: parámetros, función de pérdida, descenso de gradiente, sobreajuste y regularización.

**Al terminar** el estudiante sabe ajustar una recta y un clasificador con descenso de gradiente programado a mano, mide y controla el sobreajuste y resuelve un problema real con scikit-learn de principio a fin.

3 módulos · 11 clases. Requiere la Fase 0.

---

## Módulo ia-1.1 · Regresión: predecir números

### ia-1.1.1 · Regresión lineal: la recta que mejor se ajusta
*Predecir un número a partir de otro trazando una recta entre los datos.*
- **Se explica:** el modelo `y = w·x + b` y el papel de sus dos parámetros (inclinación y altura); qué significa que una recta sea «mejor» que otra; el error de cada punto; el error cuadrático medio como nota global; la solución exacta por mínimos cuadrados.
- **Ejemplos prácticos:** precio de un piso según sus metros; probar tres rectas a ojo y calcular a mano el error de cada una con cuatro puntos.
- **Python:** generar datos con ruido; calcular el error de una recta cualquiera; la recta óptima con la fórmula de mínimos cuadrados; comprobación con `np.polyfit`.
- **Fórmulas con ficha:** [regresión lineal](https://es.wikipedia.org/wiki/Regresión_lineal), [error cuadrático medio](https://es.wikipedia.org/wiki/Error_cuadrático_medio), [mínimos cuadrados](https://es.wikipedia.org/wiki/Mínimos_cuadrados).

### ia-1.1.2 · Descenso de gradiente: aprender bajando la cuesta
*El algoritmo con el que aprenden casi todos los modelos del curso.*
- **Se explica:** la pérdida vista como un paisaje sobre los parámetros; bajar a ciegas siguiendo la pendiente; la tasa de aprendizaje como tamaño del paso; cómo se obtiene el gradiente del error cuadrático medio, paso a paso; qué ocurre con pasos demasiado grandes o demasiado pequeños; época e iteración.
- **Ejemplos prácticos:** un senderista con niebla que quiere llegar al valle; tres pasos de descenso hechos a mano con tres puntos.
- **Python:** bucle de entrenamiento completo en quince líneas; curva de pérdida; animación de la recta acercándose a los datos; comparación del resultado con la solución exacta de la clase anterior.
- **Fórmulas con ficha:** [descenso del gradiente](https://es.wikipedia.org/wiki/Descenso_del_gradiente), [función de pérdida](https://es.wikipedia.org/wiki/Función_de_pérdida), [tasa de aprendizaje (en)](https://en.wikipedia.org/wiki/Learning_rate).

### ia-1.1.3 · Muchas características: regresión múltiple y polinómica
*Del modelo con una entrada al modelo con muchas, escrito con matrices.*
- **Se explica:** varias entradas a la vez (metros, habitaciones, antigüedad); el modelo como producto de una matriz de datos por un vector de pesos; por qué hay que escalar las características para que el descenso funcione; crear características nuevas (por ejemplo, `x²`) para ajustar curvas con un modelo lineal.
- **Ejemplos prácticos:** predecir la evolución de la diabetes de 442 pacientes a partir de diez medidas (conjunto de datos real incluido en scikit-learn); ajustar una trayectoria curva con una regresión polinómica.
- **Python:** descenso de gradiente vectorizado con NumPy; efecto de escalar y no escalar sobre la velocidad de aprendizaje; ajuste polinómico de grado 2, 5 y 15.
- **Fórmulas con ficha:** [regresión lineal múltiple (forma matricial)](https://es.wikipedia.org/wiki/Regresión_lineal#Regresión_lineal_múltiple), [regresión polinómica (en)](https://en.wikipedia.org/wiki/Polynomial_regression).

### ia-1.1.4 · Sobreajuste, regularización y validación cruzada
*Cómo evitar que el modelo memorice en lugar de aprender.*
- **Se explica:** el polinomio de grado 15 que pasa por todos los puntos y predice disparates; el equilibrio entre sesgo y varianza; regularización L2 (penalizar los pesos grandes) y L1 (llevar pesos a cero); hiperparámetros frente a parámetros; la validación cruzada para elegirlos sin tocar los datos de prueba.
- **Ejemplos prácticos:** el mismo conjunto ajustado con modelos demasiado simples, adecuados y demasiado complejos; elegir la fuerza de la regularización con validación cruzada de cinco pliegues.
- **Python:** añadir el término L2 al descenso de gradiente de la clase anterior; curvas de error de entrenamiento y validación frente a la complejidad; validación cruzada programada a mano.
- **Fórmulas con ficha:** [dilema sesgo-varianza](https://es.wikipedia.org/wiki/Dilema_sesgo-varianza), [regularización](https://es.wikipedia.org/wiki/Regularización_%28matemáticas%29), [regularización L2 o de Tíjonov](https://es.wikipedia.org/wiki/Regularización_de_Tíjonov), [regularización L1 o lasso (en)](https://en.wikipedia.org/wiki/Lasso_%28statistics%29), [validación cruzada](https://es.wikipedia.org/wiki/Validación_cruzada).

---

## Módulo ia-1.2 · Clasificación: predecir categorías

### ia-1.2.1 · Regresión logística: de una puntuación a una probabilidad
*El clasificador más simple, que es también una neurona.*
- **Se explica:** por qué una recta no sirve para responder «sí o no»; la función sigmoide, que aplasta cualquier número entre 0 y 1; interpretar la salida como probabilidad; el umbral de decisión; la frontera de decisión como una recta que separa las clases.
- **Ejemplos prácticos:** probabilidad de aprobar según las horas de estudio; decidir a mano la clase de tres puntos con unos pesos dados.
- **Python:** la sigmoide y su gráfica; predicción con pesos fijados a mano; dibujo de la frontera sobre los datos.
- **Fórmulas con ficha:** [función sigmoide](https://es.wikipedia.org/wiki/Función_sigmoide), [regresión logística](https://es.wikipedia.org/wiki/Regresión_logística).

### ia-1.2.2 · Entropía cruzada: la pérdida de los clasificadores
*Cómo se castiga a un modelo que estaba muy seguro y se equivocó.*
- **Se explica:** por qué el error cuadrático no es buena idea aquí; la verosimilitud (qué probabilidad daba el modelo a lo que de verdad ocurrió); su logaritmo cambiado de signo como pérdida; la entropía cruzada binaria; el gradiente resultante, que tiene la misma forma sencilla que en la regresión lineal.
- **Ejemplos prácticos:** dos pronosticadores del tiempo, uno prudente y otro temerario: quién sale peor parado cuando falla; cálculo a mano de la pérdida con cuatro ejemplos.
- **Python:** entrenar la regresión logística completa con descenso de gradiente sobre un conjunto de dos clases; curva de pérdida y evolución de la frontera.
- **Fórmulas con ficha:** [máxima verosimilitud](https://es.wikipedia.org/wiki/Máxima_verosimilitud), [entropía cruzada](https://es.wikipedia.org/wiki/Entropía_cruzada).

### ia-1.2.3 · Más de dos clases: la función softmax
*Repartir el 100 % de la probabilidad entre varias opciones.*
- **Se explica:** una puntuación por clase; la softmax, que convierte un grupo de puntuaciones en probabilidades que suman 1; la codificación *one-hot* de las etiquetas; la entropía cruzada con varias clases. Estas dos piezas son exactamente la última capa de un LLM.
- **Ejemplos prácticos:** convertir a mano las puntuaciones `[2, 1, 0]` en probabilidades; reconocer dígitos escritos a mano de 8×8 píxeles.
- **Python:** softmax estable numéricamente; clasificador de dígitos entrenado desde cero con NumPy; ver qué dígitos confunde.
- **Fórmulas con ficha:** [función softmax](https://es.wikipedia.org/wiki/Función_SoftMax), [codificación one-hot (en)](https://en.wikipedia.org/wiki/One-hot).

### ia-1.2.4 · Otros clasificadores: árboles, bosques y máquinas de vectores de soporte
*No todo son redes: para tablas de datos, estos modelos suelen ganar.*
- **Se explica:** el árbol de decisión como juego de preguntas; cómo elige cada pregunta midiendo el desorden (entropía e impureza de Gini); por qué muchos árboles distintos votando aciertan más que uno (bosque aleatorio); la idea de margen máximo de las máquinas de vectores de soporte; cuándo elegir cada modelo.
- **Ejemplos prácticos:** un árbol hecho a mano para decidir si se juega al tenis según el tiempo; clasificar tumores de mama como benignos o malignos (conjunto de datos real de Wisconsin, incluido en scikit-learn) con un árbol y con un bosque.
- **Python:** cálculo a mano de la ganancia de información de una pregunta; árbol, bosque y SVM con scikit-learn sobre los mismos datos; dibujo del árbol aprendido.
- **Fórmulas con ficha:** [árbol de decisión](https://es.wikipedia.org/wiki/Aprendizaje_basado_en_árboles_de_decisión), [entropía de la información](https://es.wikipedia.org/wiki/Entropía_%28información%29), [bosque aleatorio](https://es.wikipedia.org/wiki/Random_forest), [máquinas de vectores de soporte](https://es.wikipedia.org/wiki/Máquinas_de_vectores_de_soporte).

---

## Módulo ia-1.3 · Aprender sin etiquetas y flujo de trabajo completo

### ia-1.3.1 · Agrupar sin etiquetas: k-medias
*Encontrar grupos en datos que nadie ha clasificado.*
- **Se explica:** qué es el aprendizaje no supervisado; el algoritmo en dos pasos que se repiten (asignar cada punto al centro más cercano y mover cada centro a la media de sus puntos); cómo elegir el número de grupos; cuándo falla.
- **Ejemplos prácticos:** segmentar clientes según gasto y frecuencia; reducir una fotografía a ocho colores.
- **Python:** k-medias desde cero con animación de los centros; método del codo; compresión de colores de una imagen.
- **Fórmulas con ficha:** [k-medias](https://es.wikipedia.org/wiki/K-medias).

### ia-1.3.2 · Reducir dimensiones: análisis de componentes principales
*Resumir cien columnas en dos sin perder lo esencial.*
- **Se explica:** por qué muchas características están repetidas; buscar la dirección en la que los datos varían más; proyectar sobre ella; cuánta información conserva cada componente; valores y vectores propios explicados como «direcciones que la matriz solo estira».
- **Ejemplos prácticos:** aplastar una nube de puntos 3D sobre un plano; dibujar los dígitos escritos a mano (64 dimensiones) en un mapa de dos.
- **Python:** PCA paso a paso con NumPy (centrar, covarianza, vectores propios); visualización de dígitos en 2D; reconstrucción con pocas componentes.
- **Fórmulas con ficha:** [análisis de componentes principales](https://es.wikipedia.org/wiki/Análisis_de_componentes_principales), [covarianza](https://es.wikipedia.org/wiki/Covarianza), [vector propio y valor propio](https://es.wikipedia.org/wiki/Vector_propio_y_valor_propio).

### ia-1.3.3 · Proyecto: un problema real de principio a fin con scikit-learn
*Todo lo aprendido en la fase, en el orden en que se hace en la práctica.*
- **Se explica:** el flujo de trabajo profesional: entender el problema, explorar los datos, preparar las características, fijar una línea base, comparar modelos con validación cruzada, ajustar hiperparámetros, evaluar una sola vez en prueba e informar del resultado con sus limitaciones.
- **Ejemplos prácticos:** predecir la evolución de la diabetes con el conjunto de datos real de scikit-learn, de la tabla de datos al informe final.
- **Python:** `train_test_split`, `Pipeline`, `StandardScaler`, `cross_val_score`, `GridSearchCV`; comparación de regresión lineal, regularizada y bosque aleatorio; gráfica de predicho frente a real.
- **Fórmulas con ficha:** [coeficiente de determinación R²](https://es.wikipedia.org/wiki/Coeficiente_de_determinación).
