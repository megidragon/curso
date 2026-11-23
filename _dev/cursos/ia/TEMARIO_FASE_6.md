# Fase 6 · Modelos de lenguaje: del texto a tu propio LM

**Objetivo de la fase:** entender por completo cómo funciona un modelo de lenguaje construyendo uno pequeño. Se empieza contando letras, se pasa por los *embeddings* y la atención, y se termina programando y entrenando desde cero un **LM pequeño** tipo GPT. Es la primera de las dos fases de lenguaje: la Fase 7 explica qué cambia al escalarlo hasta un **LLM**, cómo se adapta y cómo se usa.

**Sobre los nombres.** Un *modelo de lenguaje* (LM) es cualquier modelo que predice el siguiente fragmento de un texto. Un *modelo de lenguaje grande* (LLM) es lo mismo con miles de millones de parámetros y entrenado con cantidades enormes de texto. La arquitectura es la misma: lo que se aprende con el modelo pequeño vale para el grande.

**Al terminar** el estudiante ha programado un tokenizador, un modelo de n-gramas, *embeddings* de palabras, la atención y un Transformer completo, y ha entrenado su propio modelo generador de texto.

3 módulos · 13 clases. Requiere la Fase 2 y los módulos ia-3.2 e ia-3.3.

---

## Módulo ia-6.1 · El texto como números

### ia-6.1.1 · ¿Qué es un modelo de lenguaje?
*Una máquina de predecir qué viene después.*
- **Se explica:** el autocompletar del móvil como modelo de lenguaje; la probabilidad de la siguiente pieza de texto dado lo anterior; la probabilidad de una frase entera como producto de esas probabilidades; generar texto es predecir, elegir, añadir y repetir; por qué una tarea tan simple obliga a aprender gramática, hechos y algo de razonamiento.
- **Ejemplos prácticos:** contar qué letra suele seguir a cada letra en una lista de nombres de municipios españoles; adivinar la siguiente palabra de varias frases y comparar con las de un compañero.
- **Python:** leer la lista de nombres, contar pares de letras con un diccionario y mostrar los más frecuentes.
- **Fórmulas con ficha:** [modelo de lenguaje](https://es.wikipedia.org/wiki/Modelo_de_lenguaje), [regla de la cadena de la probabilidad (en)](https://en.wikipedia.org/wiki/Chain_rule_%28probability%29).

### ia-6.1.2 · Modelos de n-gramas y perplejidad
*El modelo de lenguaje más simple: una tabla de frecuencias.*
- **Se explica:** bigramas y trigramas; convertir la tabla de conteos en probabilidades; generar muestreando de la tabla; el suavizado para los casos nunca vistos; medir la calidad con la verosimilitud y con la perplejidad (entre cuántas opciones «duda» el modelo, de media); el límite del enfoque: la tabla explota al alargar el contexto.
- **Ejemplos prácticos:** generar nombres de pueblos inventados que suenan reales; calcular a mano la perplejidad de un modelo sobre una palabra corta.
- **Python:** modelo de bigramas completo con una matriz de NumPy; generación; cálculo de la perplejidad; comparación de bigramas y trigramas.
- **Fórmulas con ficha:** [n-grama](https://es.wikipedia.org/wiki/N-grama), [cadena de Márkov](https://es.wikipedia.org/wiki/Cadena_de_Márkov), [suavizado de Laplace (en)](https://en.wikipedia.org/wiki/Additive_smoothing), [perplejidad](https://es.wikipedia.org/wiki/Perplejidad).

### ia-6.1.3 · Tokenización: partir el texto en piezas
*El primer paso de todo LLM, y la causa de muchos de sus comportamientos extraños.*
- **Se explica:** las tres opciones (caracteres, palabras y subpalabras) con sus ventajas y sus problemas; la codificación por pares de bytes (BPE): empezar por caracteres y fusionar una y otra vez el par más frecuente; el vocabulario; los tokens especiales; por qué a los LLM les cuesta contar letras o hacer aritmética.
- **Ejemplos prácticos:** aplicar BPE a mano a una frase corta durante cuatro fusiones; ver cómo trocea un tokenizador real palabras comunes, palabras raras, números y emojis.
- **Python:** BPE desde cero (entrenar, codificar y decodificar) sobre un texto en español; comparación con un tokenizador de la biblioteca `tokenizers`.
- **Fórmulas con ficha:** [tokenización en modelos de lenguaje (en)](https://en.wikipedia.org/wiki/Large_language_model#Tokenization), [codificación por pares de bytes (en)](https://en.wikipedia.org/wiki/Byte_pair_encoding).

### ia-6.1.4 · *Embeddings* de palabras: el significado como dirección
*Convertir cada token en un vector donde lo parecido queda cerca.*
- **Se explica:** el problema de la codificación *one-hot* (todas las palabras quedan igual de lejos unas de otras); la idea de que una palabra se conoce por las palabras que la acompañan; word2vec: aprender los vectores prediciendo las palabras vecinas; las analogías como sumas y restas de vectores; los sesgos que estos vectores heredan de los textos.
- **Ejemplos prácticos:** «rey − hombre + mujer ≈ reina»; encontrar las palabras más cercanas a una dada; un mapa 2D de palabras de varias familias.
- **Python:** word2vec pequeño (skip-gram con muestreo negativo) en PyTorch sobre un texto en español; similitud del coseno; visualización con PCA; exploración de unos *embeddings* ya entrenados.
- **Fórmulas con ficha:** [word embedding](https://es.wikipedia.org/wiki/Word_embedding), [word2vec](https://es.wikipedia.org/wiki/Word2vec), [semántica distribucional](https://es.wikipedia.org/wiki/Semántica_distribucional).

---

## Módulo ia-6.2 · Modelos de lenguaje neuronales y atención

### ia-6.2.1 · Un modelo de lenguaje con una red neuronal
*Sustituir la tabla de frecuencias por una red que generaliza.*
- **Se explica:** el modelo neuronal clásico (Bengio, 2003): tomar los últimos tokens, buscar sus *embeddings*, pasarlos por un perceptrón multicapa y terminar en una softmax sobre el vocabulario; por qué generaliza a combinaciones nunca vistas; la entropía cruzada como pérdida y su relación directa con la perplejidad.
- **Ejemplos prácticos:** el generador de nombres de la clase ia-6.1.2, ahora neuronal: comparar la perplejidad y la calidad de lo generado.
- **Python:** modelo completo en PyTorch (tabla de *embeddings*, capa oculta y salida); entrenamiento y generación; visualización de los *embeddings* de las letras, donde las vocales acaban agrupadas.
- **Fórmulas con ficha:** [modelo de lenguaje neuronal (en)](https://en.wikipedia.org/wiki/Language_model#Neural_models).

### ia-6.2.2 · Modelos de lenguaje recurrentes
*Un contexto que, en teoría, no tiene límite.*
- **Se explica:** usar la red recurrente del módulo ia-3.2 como modelo de lenguaje, leyendo carácter a carácter; entrenar por trozos de texto; qué aprende primero (ortografía), qué después (palabras) y qué nunca llega a aprender (coherencia a larga distancia); por qué son difíciles de paralelizar.
- **Ejemplos prácticos:** un modelo que escribe «al estilo del *Quijote*»; comparar los textos generados tras una, diez y cincuenta pasadas de entrenamiento.
- **Python:** LSTM a nivel de carácter en PyTorch sobre el *Quijote* (⏱ unos minutos en CPU); generación con distintas temperaturas.
- **Fórmulas con ficha:** ninguna nueva.

### ia-6.2.3 · La atención: mirar donde importa
*La idea que cambió el campo: consultar toda la entrada en vez de resumirla.*
- **Se explica:** el cuello de botella del codificador-decodificador de la clase ia-3.2.4; la solución: en cada paso, el decodificador puntúa todas las posiciones de la entrada, convierte las puntuaciones en pesos con una softmax y toma la media ponderada; el mapa de atención como ventana a lo que hace el modelo.
- **Ejemplos prácticos:** calcular a mano una atención sobre tres posiciones; añadir atención al traductor de fechas y ver en el mapa cómo «mira» el día, el mes y el año cuando toca.
- **Python:** capa de atención añadida al modelo de la clase ia-3.2.4; comparación de aciertos con y sin atención; dibujo de los mapas de atención.
- **Fórmulas con ficha:** [mecanismo de atención (en)](https://en.wikipedia.org/wiki/Attention_%28machine_learning%29), [media ponderada](https://es.wikipedia.org/wiki/Media_ponderada).

### ia-6.2.4 · Autoatención: consultas, claves y valores
*Cada token mira a todos los demás para entender su propio papel.*
- **Se explica:** la atención de una secuencia sobre sí misma; la analogía de la biblioteca: cada token formula una consulta, ofrece una clave y aporta un valor; la puntuación como producto escalar entre consulta y clave; por qué se divide por la raíz del tamaño; el resultado: vectores nuevos que mezclan contexto.
- **Ejemplos prácticos:** en «el banco del parque estaba mojado», ver cómo «banco» recoge información de «parque»; autoatención hecha a mano con tres tokens de dos dimensiones.
- **Python:** autoatención en NumPy en doce líneas; la misma operación en PyTorch; visualización de la matriz de pesos.
- **Fórmulas con ficha:** [atención por producto escalar escalado (en)](https://en.wikipedia.org/wiki/Attention_%28machine_learning%29#Scaled_dot-product_attention).

---

## Módulo ia-6.3 · El Transformer y tu propio LM

### ia-6.3.1 · Atención con varias cabezas y máscara causal
*Mirar varias cosas a la vez, y sin hacer trampa mirando el futuro.*
- **Se explica:** varias atenciones en paralelo, cada una especializada en un tipo de relación; cómo se reparten y se vuelven a unir las dimensiones; la máscara causal, que impide a cada posición ver las siguientes; gracias a ella, una sola pasada entrena la predicción de todos los tokens de la secuencia a la vez.
- **Ejemplos prácticos:** construir la máscara triangular de una secuencia de cuatro tokens y ver qué puntuaciones se anulan; comprobar que cambiar un token futuro no altera las salidas anteriores.
- **Python:** módulo de atención multicabeza con máscara en PyTorch, con las formas de los tensores comentadas en cada línea; prueba de causalidad.
- **Fórmulas con ficha:** [Transformer: atención multicabeza y enmascaramiento (en)](https://en.wikipedia.org/wiki/Transformer_%28deep_learning%29).

### ia-6.3.2 · La posición: cómo sabe el modelo en qué orden van las palabras
*La atención, por sí sola, ve el texto como una bolsa de palabras desordenadas.*
- **Se explica:** por qué «el perro muerde al hombre» y «el hombre muerde al perro» serían indistinguibles; las soluciones: codificación con senos y cosenos, posiciones aprendidas y posiciones rotatorias; ventajas de cada una y qué tiene que ver con la longitud máxima del contexto.
- **Ejemplos prácticos:** comprobar que la autoatención sin posiciones da el mismo resultado al barajar las palabras; dibujar la codificación sinusoidal como un «código de barras» distinto para cada posición.
- **Python:** codificación sinusoidal y su visualización; tabla de posiciones aprendidas; experimento de barajado con y sin posiciones.
- **Fórmulas con ficha:** [codificación posicional (en)](https://en.wikipedia.org/wiki/Transformer_%28deep_learning%29#Positional_encoding), [funciones seno y coseno](https://es.wikipedia.org/wiki/Función_trigonométrica).

### ia-6.3.3 · El bloque Transformer
*La pieza que, repetida, forma todos los LLM.*
- **Se explica:** las dos mitades del bloque: la atención (los tokens se comunican) y el perceptrón multicapa (cada token procesa lo recibido); las conexiones residuales de la clase ia-3.1.3 y la normalización por capas de la clase ia-2.3.4, y por qué son imprescindibles aquí; el orden de las piezas; contar los parámetros de un bloque.
- **Ejemplos prácticos:** seguir la forma de los datos a través de un bloque; calcular cuántos parámetros tiene un modelo de seis bloques y compararlo con modelos conocidos.
- **Python:** clase `Bloque` en PyTorch; función que cuenta parámetros por componente.
- **Fórmulas con ficha:** [Transformer](https://es.wikipedia.org/wiki/Transformador_%28modelo_de_aprendizaje_automático%29).

### ia-6.3.4 · Construir un GPT pequeño desde cero
*El modelo completo en unas doscientas líneas.*
- **Se explica:** el montaje: tabla de *embeddings* de tokens, posiciones, pila de bloques, normalización final y capa de salida al vocabulario; el camino de un texto desde los caracteres hasta las probabilidades del siguiente token; la función de generación; los hiperparámetros de tamaño (dimensión, cabezas, bloques y longitud de contexto) y qué controla cada uno.
- **Ejemplos prácticos:** pasar una frase por el modelo sin entrenar y comprobar que su pérdida inicial coincide con la de elegir al azar entre todo el vocabulario.
- **Python:** modelo GPT completo, comentado sección a sección; comprobaciones de formas y de la pérdida inicial; generación de texto sin entrenar (ruido).
- **Fórmulas con ficha:** [GPT, transformador generativo preentrenado](https://es.wikipedia.org/wiki/Transformador_generativo_preentrenado).

### ia-6.3.5 · Entrenar tu modelo de lenguaje y generar texto
*De escribir ruido a escribir frases.*
- **Se explica:** preparar los datos (texto, tokens y lotes de fragmentos); el bucle de entrenamiento con el optimizador y el calendario de tasa del módulo ia-2.3; leer la curva de pérdida y detectar el sobreajuste; las estrategias de generación: elegir siempre lo más probable, la temperatura, top-k y top-p; cómo se nota cada una en el texto.
- **Ejemplos prácticos:** el mismo modelo generando con temperatura 0.2, 0.8 y 1.5; textos generados al principio, a mitad y al final del entrenamiento.
- **Python:** entrenamiento de un modelo de alrededor de un millón de parámetros sobre el *Quijote* o sobre cuentos sencillos (⏱ CPU en unos minutos con el tamaño mínimo; GPU opcional para el tamaño mayor, con los pesos ya entrenados disponibles); funciones de muestreo.
- **Fórmulas con ficha:** [temperatura en la softmax (en)](https://en.wikipedia.org/wiki/Softmax_function), [muestreo top-p o de núcleo (en)](https://en.wikipedia.org/wiki/Top-p_sampling).

