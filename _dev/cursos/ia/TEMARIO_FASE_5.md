# Fase 5 · Lenguaje: del modelo de lenguaje pequeño (LM) al LLM

**Objetivo de la fase:** entender por completo cómo funciona un modelo de lenguaje. Se empieza contando letras, se construye y se entrena un **LM pequeño** tipo GPT desde cero, y después se explica qué cambia al escalarlo hasta un **LLM**, cómo se adapta y cómo se usa.

**Sobre los nombres.** Un *modelo de lenguaje* (LM) es cualquier modelo que predice el siguiente fragmento de un texto. Un *modelo de lenguaje grande* (LLM) es lo mismo con miles de millones de parámetros y entrenado con cantidades enormes de texto. La arquitectura es la misma: lo que se aprende con el modelo pequeño vale para el grande.

**Al terminar** el estudiante ha programado un tokenizador, la atención y un Transformer completo; ha entrenado su propio modelo generador de texto; y sabe ajustar un modelo preentrenado, diseñar instrucciones, conectarlo a documentos y a herramientas, y evaluarlo.

6 módulos · 28 clases. Requiere la Fase 2 y los módulos ia-3.2 e ia-3.3.

---

## Módulo ia-5.1 · El texto como números

### ia-5.1.1 · ¿Qué es un modelo de lenguaje?
*Una máquina de predecir qué viene después.*
- **Se explica:** el autocompletar del móvil como modelo de lenguaje; la probabilidad de la siguiente pieza de texto dado lo anterior; la probabilidad de una frase entera como producto de esas probabilidades; generar texto es predecir, elegir, añadir y repetir; por qué una tarea tan simple obliga a aprender gramática, hechos y algo de razonamiento.
- **Ejemplos prácticos:** contar qué letra suele seguir a cada letra en una lista de nombres de municipios españoles; adivinar la siguiente palabra de varias frases y comparar con las de un compañero.
- **Python:** leer la lista de nombres, contar pares de letras con un diccionario y mostrar los más frecuentes.
- **Fórmulas con ficha:** [modelo de lenguaje](https://es.wikipedia.org/wiki/Modelo_de_lenguaje), [regla de la cadena de la probabilidad (en)](https://en.wikipedia.org/wiki/Chain_rule_%28probability%29).

### ia-5.1.2 · Modelos de n-gramas y perplejidad
*El modelo de lenguaje más simple: una tabla de frecuencias.*
- **Se explica:** bigramas y trigramas; convertir la tabla de conteos en probabilidades; generar muestreando de la tabla; el suavizado para los casos nunca vistos; medir la calidad con la verosimilitud y con la perplejidad (entre cuántas opciones «duda» el modelo, de media); el límite del enfoque: la tabla explota al alargar el contexto.
- **Ejemplos prácticos:** generar nombres de pueblos inventados que suenan reales; calcular a mano la perplejidad de un modelo sobre una palabra corta.
- **Python:** modelo de bigramas completo con una matriz de NumPy; generación; cálculo de la perplejidad; comparación de bigramas y trigramas.
- **Fórmulas con ficha:** [n-grama](https://es.wikipedia.org/wiki/N-grama), [cadena de Márkov](https://es.wikipedia.org/wiki/Cadena_de_Márkov), [suavizado de Laplace (en)](https://en.wikipedia.org/wiki/Additive_smoothing), [perplejidad](https://es.wikipedia.org/wiki/Perplejidad).

### ia-5.1.3 · Tokenización: partir el texto en piezas
*El primer paso de todo LLM, y la causa de muchos de sus comportamientos extraños.*
- **Se explica:** las tres opciones (caracteres, palabras y subpalabras) con sus ventajas y sus problemas; la codificación por pares de bytes (BPE): empezar por caracteres y fusionar una y otra vez el par más frecuente; el vocabulario; los tokens especiales; por qué a los LLM les cuesta contar letras o hacer aritmética.
- **Ejemplos prácticos:** aplicar BPE a mano a una frase corta durante cuatro fusiones; ver cómo trocea un tokenizador real palabras comunes, palabras raras, números y emojis.
- **Python:** BPE desde cero (entrenar, codificar y decodificar) sobre un texto en español; comparación con un tokenizador de la biblioteca `tokenizers`.
- **Fórmulas con ficha:** [tokenización en modelos de lenguaje (en)](https://en.wikipedia.org/wiki/Large_language_model#Tokenization), [codificación por pares de bytes (en)](https://en.wikipedia.org/wiki/Byte_pair_encoding).

### ia-5.1.4 · *Embeddings* de palabras: el significado como dirección
*Convertir cada token en un vector donde lo parecido queda cerca.*
- **Se explica:** el problema de la codificación *one-hot* (todas las palabras quedan igual de lejos unas de otras); la idea de que una palabra se conoce por las palabras que la acompañan; word2vec: aprender los vectores prediciendo las palabras vecinas; las analogías como sumas y restas de vectores; los sesgos que estos vectores heredan de los textos.
- **Ejemplos prácticos:** «rey − hombre + mujer ≈ reina»; encontrar las palabras más cercanas a una dada; un mapa 2D de palabras de varias familias.
- **Python:** word2vec pequeño (skip-gram con muestreo negativo) en PyTorch sobre un texto en español; similitud del coseno; visualización con PCA; exploración de unos *embeddings* ya entrenados.
- **Fórmulas con ficha:** [word embedding](https://es.wikipedia.org/wiki/Word_embedding), [word2vec](https://es.wikipedia.org/wiki/Word2vec), [semántica distribucional](https://es.wikipedia.org/wiki/Semántica_distribucional).

---

## Módulo ia-5.2 · Modelos de lenguaje neuronales y atención

### ia-5.2.1 · Un modelo de lenguaje con una red neuronal
*Sustituir la tabla de frecuencias por una red que generaliza.*
- **Se explica:** el modelo neuronal clásico (Bengio, 2003): tomar los últimos tokens, buscar sus *embeddings*, pasarlos por un perceptrón multicapa y terminar en una softmax sobre el vocabulario; por qué generaliza a combinaciones nunca vistas; la entropía cruzada como pérdida y su relación directa con la perplejidad.
- **Ejemplos prácticos:** el generador de nombres de la clase ia-5.1.2, ahora neuronal: comparar la perplejidad y la calidad de lo generado.
- **Python:** modelo completo en PyTorch (tabla de *embeddings*, capa oculta y salida); entrenamiento y generación; visualización de los *embeddings* de las letras, donde las vocales acaban agrupadas.
- **Fórmulas con ficha:** [modelo de lenguaje neuronal (en)](https://en.wikipedia.org/wiki/Language_model#Neural_models).

### ia-5.2.2 · Modelos de lenguaje recurrentes
*Un contexto que, en teoría, no tiene límite.*
- **Se explica:** usar la red recurrente del módulo ia-3.2 como modelo de lenguaje, leyendo carácter a carácter; entrenar por trozos de texto; qué aprende primero (ortografía), qué después (palabras) y qué nunca llega a aprender (coherencia a larga distancia); por qué son difíciles de paralelizar.
- **Ejemplos prácticos:** un modelo que escribe «al estilo del *Quijote*»; comparar los textos generados tras una, diez y cincuenta pasadas de entrenamiento.
- **Python:** LSTM a nivel de carácter en PyTorch sobre el *Quijote* (⏱ unos minutos en CPU); generación con distintas temperaturas.
- **Fórmulas con ficha:** ninguna nueva.

### ia-5.2.3 · La atención: mirar donde importa
*La idea que cambió el campo: consultar toda la entrada en vez de resumirla.*
- **Se explica:** el cuello de botella del codificador-decodificador de la clase ia-3.2.4; la solución: en cada paso, el decodificador puntúa todas las posiciones de la entrada, convierte las puntuaciones en pesos con una softmax y toma la media ponderada; el mapa de atención como ventana a lo que hace el modelo.
- **Ejemplos prácticos:** calcular a mano una atención sobre tres posiciones; añadir atención al traductor de fechas y ver en el mapa cómo «mira» el día, el mes y el año cuando toca.
- **Python:** capa de atención añadida al modelo de la clase ia-3.2.4; comparación de aciertos con y sin atención; dibujo de los mapas de atención.
- **Fórmulas con ficha:** [mecanismo de atención (en)](https://en.wikipedia.org/wiki/Attention_%28machine_learning%29), [media ponderada](https://es.wikipedia.org/wiki/Media_ponderada).

### ia-5.2.4 · Autoatención: consultas, claves y valores
*Cada token mira a todos los demás para entender su propio papel.*
- **Se explica:** la atención de una secuencia sobre sí misma; la analogía de la biblioteca: cada token formula una consulta, ofrece una clave y aporta un valor; la puntuación como producto escalar entre consulta y clave; por qué se divide por la raíz del tamaño; el resultado: vectores nuevos que mezclan contexto.
- **Ejemplos prácticos:** en «el banco del parque estaba mojado», ver cómo «banco» recoge información de «parque»; autoatención hecha a mano con tres tokens de dos dimensiones.
- **Python:** autoatención en NumPy en doce líneas; la misma operación en PyTorch; visualización de la matriz de pesos.
- **Fórmulas con ficha:** [atención por producto escalar escalado (en)](https://en.wikipedia.org/wiki/Attention_%28machine_learning%29#Scaled_dot-product_attention).

---

## Módulo ia-5.3 · El Transformer y tu propio LM

### ia-5.3.1 · Atención con varias cabezas y máscara causal
*Mirar varias cosas a la vez, y sin hacer trampa mirando el futuro.*
- **Se explica:** varias atenciones en paralelo, cada una especializada en un tipo de relación; cómo se reparten y se vuelven a unir las dimensiones; la máscara causal, que impide a cada posición ver las siguientes; gracias a ella, una sola pasada entrena la predicción de todos los tokens de la secuencia a la vez.
- **Ejemplos prácticos:** construir la máscara triangular de una secuencia de cuatro tokens y ver qué puntuaciones se anulan; comprobar que cambiar un token futuro no altera las salidas anteriores.
- **Python:** módulo de atención multicabeza con máscara en PyTorch, con las formas de los tensores comentadas en cada línea; prueba de causalidad.
- **Fórmulas con ficha:** [Transformer: atención multicabeza y enmascaramiento (en)](https://en.wikipedia.org/wiki/Transformer_%28deep_learning%29).

### ia-5.3.2 · La posición: cómo sabe el modelo en qué orden van las palabras
*La atención, por sí sola, ve el texto como una bolsa de palabras desordenadas.*
- **Se explica:** por qué «el perro muerde al hombre» y «el hombre muerde al perro» serían indistinguibles; las soluciones: codificación con senos y cosenos, posiciones aprendidas y posiciones rotatorias; ventajas de cada una y qué tiene que ver con la longitud máxima del contexto.
- **Ejemplos prácticos:** comprobar que la autoatención sin posiciones da el mismo resultado al barajar las palabras; dibujar la codificación sinusoidal como un «código de barras» distinto para cada posición.
- **Python:** codificación sinusoidal y su visualización; tabla de posiciones aprendidas; experimento de barajado con y sin posiciones.
- **Fórmulas con ficha:** [codificación posicional (en)](https://en.wikipedia.org/wiki/Transformer_%28deep_learning%29#Positional_encoding), [funciones seno y coseno](https://es.wikipedia.org/wiki/Función_trigonométrica).

### ia-5.3.3 · El bloque Transformer
*La pieza que, repetida, forma todos los LLM.*
- **Se explica:** las dos mitades del bloque: la atención (los tokens se comunican) y el perceptrón multicapa (cada token procesa lo recibido); las conexiones residuales de la clase ia-3.1.3 y la normalización por capas de la clase ia-2.3.4, y por qué son imprescindibles aquí; el orden de las piezas; contar los parámetros de un bloque.
- **Ejemplos prácticos:** seguir la forma de los datos a través de un bloque; calcular cuántos parámetros tiene un modelo de seis bloques y compararlo con modelos conocidos.
- **Python:** clase `Bloque` en PyTorch; función que cuenta parámetros por componente.
- **Fórmulas con ficha:** [Transformer](https://es.wikipedia.org/wiki/Transformador_%28modelo_de_aprendizaje_automático%29).

### ia-5.3.4 · Construir un GPT pequeño desde cero
*El modelo completo en unas doscientas líneas.*
- **Se explica:** el montaje: tabla de *embeddings* de tokens, posiciones, pila de bloques, normalización final y capa de salida al vocabulario; el camino de un texto desde los caracteres hasta las probabilidades del siguiente token; la función de generación; los hiperparámetros de tamaño (dimensión, cabezas, bloques y longitud de contexto) y qué controla cada uno.
- **Ejemplos prácticos:** pasar una frase por el modelo sin entrenar y comprobar que su pérdida inicial coincide con la de elegir al azar entre todo el vocabulario.
- **Python:** modelo GPT completo, comentado sección a sección; comprobaciones de formas y de la pérdida inicial; generación de texto sin entrenar (ruido).
- **Fórmulas con ficha:** [GPT, transformador generativo preentrenado](https://es.wikipedia.org/wiki/Transformador_generativo_preentrenado).

### ia-5.3.5 · Entrenar tu modelo de lenguaje y generar texto
*De escribir ruido a escribir frases.*
- **Se explica:** preparar los datos (texto, tokens y lotes de fragmentos); el bucle de entrenamiento con el optimizador y el calendario de tasa del módulo ia-2.3; leer la curva de pérdida y detectar el sobreajuste; las estrategias de generación: elegir siempre lo más probable, la temperatura, top-k y top-p; cómo se nota cada una en el texto.
- **Ejemplos prácticos:** el mismo modelo generando con temperatura 0.2, 0.8 y 1.5; textos generados al principio, a mitad y al final del entrenamiento.
- **Python:** entrenamiento de un modelo de alrededor de un millón de parámetros sobre el *Quijote* o sobre cuentos sencillos (⏱ CPU en unos minutos con el tamaño mínimo; GPU opcional para el tamaño mayor, con los pesos ya entrenados disponibles); funciones de muestreo.
- **Fórmulas con ficha:** [temperatura en la softmax (en)](https://en.wikipedia.org/wiki/Softmax_function), [muestreo top-p o de núcleo (en)](https://en.wikipedia.org/wiki/Top-p_sampling).

---

## Módulo ia-5.4 · Del LM al LLM: qué cambia al escalar

### ia-5.4.1 · Datos, parámetros y cómputo
*La misma arquitectura, multiplicada por mil o por un millón.*
- **Se explica:** los órdenes de magnitud: el modelo propio (un millón de parámetros, un libro) frente a un LLM (miles de millones de parámetros, una fracción importante del texto público); las leyes de escala: cómo mejora la pérdida al aumentar datos, tamaño y cómputo; capacidades que aparecen al crecer; la ventana de contexto; por qué entrenar un LLM cuesta lo que cuesta.
- **Ejemplos prácticos:** estimar cuánto ocuparía en memoria un modelo de siete mil millones de parámetros; entrenar el modelo propio en tres tamaños y dibujar su pequeña «ley de escala».
- **Python:** calculadora de parámetros y de memoria de un Transformer; experimento con tres tamaños de modelo.
- **Fórmulas con ficha:** [leyes de escala neuronales (en)](https://en.wikipedia.org/wiki/Neural_scaling_law), [modelo de lenguaje grande](https://es.wikipedia.org/wiki/Modelo_extenso_de_lenguaje).

### ia-5.4.2 · Preentrenamiento y familias de modelos
*Aprender primero del texto en bruto y especializarse después.*
- **Se explica:** el aprendizaje autosupervisado: el propio texto da las etiquetas; las tres familias: solo codificador (BERT, que adivina palabras tapadas y sirve para comprender), solo decodificador (GPT, que predice la siguiente y sirve para generar) y codificador-decodificador (T5, para transformar un texto en otro); qué familia conviene para cada tarea.
- **Ejemplos prácticos:** rellenar huecos con un modelo tipo BERT; clasificar opiniones como positivas o negativas; continuar un texto con un modelo generativo pequeño.
- **Python:** `transformers` de Hugging Face: cargar tokenizador y modelo, funciones `pipeline`, inspeccionar entradas y salidas.
- **Fórmulas con ficha:** [BERT](https://es.wikipedia.org/wiki/BERT_%28modelo_de_lenguaje%29), [aprendizaje autosupervisado (en)](https://en.wikipedia.org/wiki/Self-supervised_learning).

### ia-5.4.3 · Entrenar a gran escala
*Los trucos de ingeniería que hacen posible un entrenamiento enorme.*
- **Se explica:** de dónde salen y cómo se limpian los datos; la precisión mixta (usar números de menos bits); acumular gradientes para simular lotes grandes; guardar puntos de control; repartir el trabajo entre muchas GPU; cómo estimar el tiempo y el coste de un entrenamiento antes de lanzarlo.
- **Ejemplos prácticos:** estimar cuánto tardaría el modelo propio con cien veces más datos; activar la precisión mixta y medir la mejora.
- **Python:** acumulación de gradientes y precisión mixta añadidas al bucle de la clase ia-5.3.5; calculadora de coste de entrenamiento.
- **Fórmulas con ficha:** [coma flotante y precisión](https://es.wikipedia.org/wiki/Coma_flotante).

### ia-5.4.4 · Inferencia eficiente: modelos más ligeros y más rápidos
*Cómo se consigue ejecutar un modelo grande en un ordenador normal.*
- **Se explica:** por qué generar es caro (una pasada por cada token); la caché de claves y valores para no recalcular lo ya procesado; la cuantización (guardar cada peso con 8 o 4 bits); la destilación (un modelo pequeño que aprende de uno grande); los modelos de lenguaje pequeños y para qué bastan.
- **Ejemplos prácticos:** cuantizar a mano un vector de pesos y medir el error cometido; ejecutar en local un modelo abierto pequeño y medir los tokens por segundo antes y después de cuantizarlo.
- **Python:** caché añadida al GPT propio con medida de la aceleración; cuantización sencilla de una matriz; carga de un modelo abierto cuantizado.
- **Fórmulas con ficha:** [cuantización](https://es.wikipedia.org/wiki/Cuantificación_digital), [destilación de conocimiento (en)](https://en.wikipedia.org/wiki/Knowledge_distillation).

### ia-5.4.5 · Evaluar un LLM
*Medir algo que responde con texto libre es difícil.*
- **Se explica:** la perplejidad y sus límites; las pruebas de referencia (*benchmarks*) y sus problemas: contaminación con los datos de entrenamiento y saturación; las alucinaciones: por qué ocurren y cómo detectarlas; evaluación humana y evaluación con otro modelo como juez; cómo diseñar una evaluación propia para una tarea concreta.
- **Ejemplos prácticos:** construir una prueba de veinte preguntas sobre un tema y pasársela a dos modelos; cazar alucinaciones preguntando por datos que no existen.
- **Python:** arnés de evaluación mínimo (preguntas, respuestas esperadas, corrección automática y tabla de resultados).
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [alucinación (inteligencia artificial)](https://es.wikipedia.org/wiki/Alucinación_%28inteligencia_artificial%29), [pruebas de referencia de modelos de lenguaje (en)](https://en.wikipedia.org/wiki/Language_model_benchmark).

---

## Módulo ia-5.5 · Adaptar y usar un LLM

### ia-5.5.1 · Ajuste fino: completo y eficiente (LoRA)
*Especializar un modelo preentrenado sin volver a entrenarlo entero.*
- **Se explica:** qué es el ajuste fino y cuándo merece la pena; el riesgo de olvidar lo aprendido; los métodos eficientes: congelar el modelo y entrenar solo unas matrices pequeñas añadidas (LoRA); qué es una matriz de bajo rango y por qué basta; cuántos datos hacen falta.
- **Ejemplos prácticos:** contar cuántos parámetros se entrenan con LoRA frente al ajuste completo; ajustar un modelo pequeño para clasificar mensajes o para escribir con un estilo concreto.
- **Python:** LoRA programado desde cero sobre una capa lineal; ajuste fino de un modelo pequeño con la biblioteca `peft`; comparación antes y después.
- **Fórmulas con ficha:** [ajuste fino (en)](https://en.wikipedia.org/wiki/Fine-tuning_%28deep_learning%29), [rango de una matriz](https://es.wikipedia.org/wiki/Rango_%28álgebra_lineal%29).

### ia-5.5.2 · Del modelo base al asistente
*Cómo un predictor de texto se convierte en algo que conversa y sigue instrucciones.*
- **Se explica:** un modelo base solo continúa texto; el ajuste con ejemplos de instrucción y respuesta; las plantillas de conversación y sus tokens especiales; el mensaje de sistema; el ajuste a partir de preferencias humanas, en visión general; por qué el asistente tiene una «personalidad» y unas normas.
- **Ejemplos prácticos:** la misma pregunta enviada a un modelo base y a su versión de conversación; ver el texto exacto que recibe el modelo tras aplicar la plantilla.
- **Python:** aplicar una plantilla de conversación con `transformers`; pequeño ajuste de instrucciones sobre el modelo de la clase anterior.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [aprendizaje por refuerzo a partir de retroalimentación humana (en)](https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback).

### ia-5.5.3 · Diseñar instrucciones (*prompts*)
*Obtener buenos resultados de un modelo sin modificarlo.*
- **Se explica:** el modelo solo sabe lo que hay en su contexto; dar contexto, objetivo y formato; ejemplos dentro de la instrucción; pedir el razonamiento paso a paso; salidas estructuradas (por ejemplo, JSON) y cómo validarlas; evaluar las instrucciones con casos de prueba en lugar de a ojo.
- **Ejemplos prácticos:** mejorar por pasos una instrucción vaga hasta que supera una batería de casos; extraer los datos de una factura en un formato fijo.
- **Python:** llamadas a un modelo (uno abierto en local o la API de un modelo comercial); función de validación de salidas; comparación de variantes de una instrucción sobre la batería de casos.
- **Fórmulas con ficha:** ninguna. Para saber más: [ingeniería de instrucciones](https://es.wikipedia.org/wiki/Ingeniería_de_instrucciones).

### ia-5.5.4 · Generación aumentada por recuperación (RAG)
*Dar al modelo los documentos que necesita justo antes de responder.*
- **Se explica:** el modelo no conoce los documentos propios ni lo ocurrido después de su entrenamiento; la solución: buscar los fragmentos relevantes y pegarlos en la instrucción; los *embeddings* de frases; trocear documentos; la búsqueda por similitud; citar las fuentes; los fallos típicos (recuperar lo que no era, o ignorar lo recuperado).
- **Ejemplos prácticos:** un «pregunta a tus apuntes» sobre los documentos de este curso; comparar las respuestas con y sin recuperación.
- **Python:** troceado; *embeddings* con un modelo abierto; búsqueda vectorial con NumPy; montaje completo de la instrucción con las citas.
- **Fórmulas con ficha:** [generación aumentada por recuperación](https://es.wikipedia.org/wiki/Generación_aumentada_por_recuperación), [base de datos vectorial (en)](https://en.wikipedia.org/wiki/Vector_database).

### ia-5.5.5 · Herramientas y agentes
*Un modelo que, además de escribir, actúa.*
- **Se explica:** las llamadas a funciones: el modelo pide ejecutar una herramienta, el programa la ejecuta y le devuelve el resultado; el bucle del agente (pensar, actuar, observar y repetir); herramientas típicas (calculadora, buscador, ejecución de código); los riesgos: errores que se acumulan, acciones irreversibles e instrucciones maliciosas escondidas en los datos; límites y supervisión humana.
- **Ejemplos prácticos:** un asistente que resuelve con una calculadora los problemas de aritmética que el modelo solo falla; un agente que consulta una pequeña base de datos para responder.
- **Python:** bucle de agente en unas cuarenta líneas, con dos herramientas, registro de cada paso y límite de pasos.
- **Fórmulas con ficha:** ninguna. Para saber más: [agente inteligente](https://es.wikipedia.org/wiki/Agente_inteligente_%28inteligencia_artificial%29).

### ia-5.5.6 · Proyecto: un asistente para este curso
*Una aplicación completa con todo lo aprendido en el módulo.*
- **Se explica:** diseñar la aplicación: qué debe hacer, con qué documentos y cómo se sabrá si funciona; combinar instrucciones, recuperación de documentos y una herramienta; construir el conjunto de evaluación antes que la aplicación; iterar midiendo.
- **Ejemplos prácticos:** un asistente que responde dudas sobre el temario citando la clase, y que propone ejercicios.
- **Python:** aplicación completa de línea de comandos; evaluación con el arnés de la clase ia-5.4.5; informe de aciertos y fallos.
- **Fórmulas con ficha:** ninguna nueva.

---

## Módulo ia-5.6 · Más allá del texto

### ia-5.6.1 · Transformers para imágenes
*Tratar una imagen como una frase hecha de trozos.*
- **Se explica:** cortar la imagen en parches y tratar cada parche como un token; el resto es el mismo Transformer de la clase ia-5.3.3; comparación con las redes convolucionales del módulo ia-3.1: cuándo gana cada una y por qué el Transformer necesita más datos.
- **Ejemplos prácticos:** convertir una imagen de 32×32 en una secuencia de dieciséis parches; ver a qué parches atiende el modelo para decidir la clase.
- **Python:** Transformer de visión pequeño en PyTorch, reutilizando el bloque propio; mapas de atención sobre la imagen.
- **Fórmulas con ficha:** [Transformer de visión (en)](https://en.wikipedia.org/wiki/Vision_transformer).

### ia-5.6.2 · Unir texto e imagen: modelos multimodales
*Un mismo espacio de vectores para fotos y frases.*
- **Se explica:** el entrenamiento contrastivo de la clase ia-3.3.4 aplicado a pares de imagen y texto; clasificar imágenes sin haber entrenado para ello, solo describiendo las clases con palabras; cómo se conecta un codificador de imágenes a un LLM para que «vea».
- **Ejemplos prácticos:** un buscador de fotos por descripción; un clasificador para categorías inventadas en el momento.
- **Python:** uso de un modelo abierto de tipo CLIP: *embeddings* de imágenes y de textos, matriz de similitudes y búsqueda.
- **Fórmulas con ficha:** [CLIP (en)](https://en.wikipedia.org/wiki/Contrastive_Language-Image_Pre-training), [aprendizaje multimodal (en)](https://en.wikipedia.org/wiki/Multimodal_learning).

### ia-5.6.3 · Audio y voz
*Del sonido al texto y del texto al sonido.*
- **Se explica:** el sonido como onda y como lista de números; el espectrograma, que convierte el audio en una «imagen» de frecuencias a lo largo del tiempo; el reconocimiento de voz con un Transformer codificador-decodificador; la síntesis de voz, en visión general.
- **Ejemplos prácticos:** ver el espectrograma de la propia voz diciendo dos vocales; transcribir una grabación.
- **Python:** cargar y dibujar un audio; calcular su espectrograma; transcribir con un modelo abierto de reconocimiento de voz.
- **Fórmulas con ficha:** [espectrograma](https://es.wikipedia.org/wiki/Espectrograma), [transformada de Fourier](https://es.wikipedia.org/wiki/Transformada_de_Fourier), [reconocimiento del habla](https://es.wikipedia.org/wiki/Reconocimiento_del_habla).

### ia-5.6.4 · Fronteras: hacia dónde va el campo
*Un mapa para seguir aprendiendo por cuenta propia.*
- **Se explica:** las líneas de trabajo abiertas: modelos que razonan paso a paso antes de responder, contextos cada vez más largos y memoria, agentes que trabajan durante horas, modelos pequeños y especializados, eficiencia; cómo leer un artículo de investigación; cómo distinguir un avance real de la publicidad; fuentes para mantenerse al día.
- **Ejemplos prácticos:** lectura guiada del artículo original del Transformer, sección a sección, reconociendo cada pieza construida en el módulo ia-5.3.
- **Python:** localizar en el código propio cada ecuación y cada figura del artículo.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [«Attention Is All You Need» (en)](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need).
