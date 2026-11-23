# Fase 7 · Del LM al LLM: escalar, adaptar y usar modelos grandes

**Objetivo de la fase:** pasar del modelo pequeño construido en la Fase 6 a los modelos de lenguaje grandes de hoy: qué cambia al escalar, cómo se entrenan y se ejecutan, cómo se evalúan, cómo se convierten en asistentes, y cómo se adaptan y se conectan a documentos y herramientas. Es la parte técnica más compleja del curso.

**Al terminar** el estudiante sabe estimar el tamaño y el coste de un LLM, ejecutar uno abierto en su ordenador, evaluarlo, ajustarlo con LoRA, diseñar instrucciones, montar una búsqueda en documentos (RAG) y un agente con herramientas, y conoce cómo se extienden estas ideas a imágenes y audio.

3 módulos · 15 clases. Requiere la Fase 6.

---

## Módulo ia-7.1 · Del LM al LLM: qué cambia al escalar

### ia-7.1.1 · Datos, parámetros y cómputo
*La misma arquitectura, multiplicada por mil o por un millón.*
- **Se explica:** los órdenes de magnitud: el modelo propio (un millón de parámetros, un libro) frente a un LLM (miles de millones de parámetros, una fracción importante del texto público); las leyes de escala: cómo mejora la pérdida al aumentar datos, tamaño y cómputo; capacidades que aparecen al crecer; la ventana de contexto; por qué entrenar un LLM cuesta lo que cuesta.
- **Ejemplos prácticos:** estimar cuánto ocuparía en memoria un modelo de siete mil millones de parámetros; entrenar el modelo propio en tres tamaños y dibujar su pequeña «ley de escala».
- **Python:** calculadora de parámetros y de memoria de un Transformer; experimento con tres tamaños de modelo.
- **Fórmulas con ficha:** [leyes de escala neuronales (en)](https://en.wikipedia.org/wiki/Neural_scaling_law), [modelo de lenguaje grande](https://es.wikipedia.org/wiki/Modelo_extenso_de_lenguaje).

### ia-7.1.2 · Preentrenamiento y familias de modelos
*Aprender primero del texto en bruto y especializarse después.*
- **Se explica:** el aprendizaje autosupervisado: el propio texto da las etiquetas; las tres familias: solo codificador (BERT, que adivina palabras tapadas y sirve para comprender), solo decodificador (GPT, que predice la siguiente y sirve para generar) y codificador-decodificador (T5, para transformar un texto en otro); qué familia conviene para cada tarea.
- **Ejemplos prácticos:** rellenar huecos con un modelo tipo BERT; clasificar opiniones como positivas o negativas; continuar un texto con un modelo generativo pequeño.
- **Python:** `transformers` de Hugging Face: cargar tokenizador y modelo, funciones `pipeline`, inspeccionar entradas y salidas.
- **Fórmulas con ficha:** [BERT](https://es.wikipedia.org/wiki/BERT_%28modelo_de_lenguaje%29), [aprendizaje autosupervisado (en)](https://en.wikipedia.org/wiki/Self-supervised_learning).

### ia-7.1.3 · Entrenar a gran escala
*Los trucos de ingeniería que hacen posible un entrenamiento enorme.*
- **Se explica:** de dónde salen y cómo se limpian los datos; la precisión mixta (usar números de menos bits); acumular gradientes para simular lotes grandes; guardar puntos de control; repartir el trabajo entre muchas GPU; cómo estimar el tiempo y el coste de un entrenamiento antes de lanzarlo.
- **Ejemplos prácticos:** estimar cuánto tardaría el modelo propio con cien veces más datos; activar la precisión mixta y medir la mejora.
- **Python:** acumulación de gradientes y precisión mixta añadidas al bucle de la clase ia-6.3.5; calculadora de coste de entrenamiento.
- **Fórmulas con ficha:** [coma flotante y precisión](https://es.wikipedia.org/wiki/Coma_flotante).

### ia-7.1.4 · Inferencia eficiente: modelos más ligeros y más rápidos
*Cómo se consigue ejecutar un modelo grande en un ordenador normal.*
- **Se explica:** por qué generar es caro (una pasada por cada token); la caché de claves y valores para no recalcular lo ya procesado; la cuantización (guardar cada peso con 8 o 4 bits); la destilación (un modelo pequeño que aprende de uno grande); los modelos de lenguaje pequeños y para qué bastan.
- **Ejemplos prácticos:** cuantizar a mano un vector de pesos y medir el error cometido; ejecutar en local un modelo abierto pequeño y medir los tokens por segundo antes y después de cuantizarlo.
- **Python:** caché añadida al GPT propio con medida de la aceleración; cuantización sencilla de una matriz; carga de un modelo abierto cuantizado.
- **Fórmulas con ficha:** [cuantización](https://es.wikipedia.org/wiki/Cuantificación_digital), [destilación de conocimiento (en)](https://en.wikipedia.org/wiki/Knowledge_distillation).

### ia-7.1.5 · Evaluar un LLM
*Medir algo que responde con texto libre es difícil.*
- **Se explica:** la perplejidad y sus límites; las pruebas de referencia (*benchmarks*) y sus problemas: contaminación con los datos de entrenamiento y saturación; las alucinaciones: por qué ocurren y cómo detectarlas; evaluación humana y evaluación con otro modelo como juez; cómo diseñar una evaluación propia para una tarea concreta.
- **Ejemplos prácticos:** construir una prueba de veinte preguntas sobre un tema y pasársela a dos modelos; cazar alucinaciones preguntando por datos que no existen.
- **Python:** arnés de evaluación mínimo (preguntas, respuestas esperadas, corrección automática y tabla de resultados).
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [alucinación (inteligencia artificial)](https://es.wikipedia.org/wiki/Alucinación_%28inteligencia_artificial%29), [pruebas de referencia de modelos de lenguaje (en)](https://en.wikipedia.org/wiki/Language_model_benchmark).

---

## Módulo ia-7.2 · Adaptar y usar un LLM

### ia-7.2.1 · Ajuste fino: completo y eficiente (LoRA)
*Especializar un modelo preentrenado sin volver a entrenarlo entero.*
- **Se explica:** qué es el ajuste fino y cuándo merece la pena; el riesgo de olvidar lo aprendido; los métodos eficientes: congelar el modelo y entrenar solo unas matrices pequeñas añadidas (LoRA); qué es una matriz de bajo rango y por qué basta; cuántos datos hacen falta.
- **Ejemplos prácticos:** contar cuántos parámetros se entrenan con LoRA frente al ajuste completo; ajustar un modelo pequeño para clasificar mensajes o para escribir con un estilo concreto.
- **Python:** LoRA programado desde cero sobre una capa lineal; ajuste fino de un modelo pequeño con la biblioteca `peft`; comparación antes y después.
- **Fórmulas con ficha:** [ajuste fino (en)](https://en.wikipedia.org/wiki/Fine-tuning_%28deep_learning%29), [rango de una matriz](https://es.wikipedia.org/wiki/Rango_%28álgebra_lineal%29).

### ia-7.2.2 · Del modelo base al asistente
*Cómo un predictor de texto se convierte en algo que conversa y sigue instrucciones.*
- **Se explica:** un modelo base solo continúa texto; el ajuste con ejemplos de instrucción y respuesta; las plantillas de conversación y sus tokens especiales; el mensaje de sistema; el ajuste a partir de preferencias humanas, en visión general; por qué el asistente tiene una «personalidad» y unas normas.
- **Ejemplos prácticos:** la misma pregunta enviada a un modelo base y a su versión de conversación; ver el texto exacto que recibe el modelo tras aplicar la plantilla.
- **Python:** aplicar una plantilla de conversación con `transformers`; pequeño ajuste de instrucciones sobre el modelo de la clase anterior.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [aprendizaje por refuerzo a partir de retroalimentación humana (en)](https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback).

### ia-7.2.3 · Diseñar instrucciones (*prompts*)
*Obtener buenos resultados de un modelo sin modificarlo.*
- **Se explica:** el modelo solo sabe lo que hay en su contexto; dar contexto, objetivo y formato; ejemplos dentro de la instrucción; pedir el razonamiento paso a paso; salidas estructuradas (por ejemplo, JSON) y cómo validarlas; evaluar las instrucciones con casos de prueba en lugar de a ojo.
- **Ejemplos prácticos:** mejorar por pasos una instrucción vaga hasta que supera una batería de casos; extraer los datos de una factura en un formato fijo.
- **Python:** llamadas a un modelo (uno abierto en local o la API de un modelo comercial); función de validación de salidas; comparación de variantes de una instrucción sobre la batería de casos.
- **Fórmulas con ficha:** ninguna. Para saber más: [ingeniería de instrucciones](https://es.wikipedia.org/wiki/Ingeniería_de_instrucciones).

### ia-7.2.4 · Generación aumentada por recuperación (RAG)
*Dar al modelo los documentos que necesita justo antes de responder.*
- **Se explica:** el modelo no conoce los documentos propios ni lo ocurrido después de su entrenamiento; la solución: buscar los fragmentos relevantes y pegarlos en la instrucción; los *embeddings* de frases; trocear documentos; la búsqueda por similitud; citar las fuentes; los fallos típicos (recuperar lo que no era, o ignorar lo recuperado).
- **Ejemplos prácticos:** un «pregunta a tus apuntes» sobre los documentos de este curso; comparar las respuestas con y sin recuperación.
- **Python:** troceado; *embeddings* con un modelo abierto; búsqueda vectorial con NumPy; montaje completo de la instrucción con las citas.
- **Fórmulas con ficha:** [generación aumentada por recuperación](https://es.wikipedia.org/wiki/Generación_aumentada_por_recuperación), [base de datos vectorial (en)](https://en.wikipedia.org/wiki/Vector_database).

### ia-7.2.5 · Herramientas y agentes
*Un modelo que, además de escribir, actúa.*
- **Se explica:** las llamadas a funciones: el modelo pide ejecutar una herramienta, el programa la ejecuta y le devuelve el resultado; el bucle del agente (pensar, actuar, observar y repetir); herramientas típicas (calculadora, buscador, ejecución de código); los riesgos: errores que se acumulan, acciones irreversibles e instrucciones maliciosas escondidas en los datos; límites y supervisión humana.
- **Ejemplos prácticos:** un asistente que resuelve con una calculadora los problemas de aritmética que el modelo solo falla; un agente que consulta una pequeña base de datos para responder.
- **Python:** bucle de agente en unas cuarenta líneas, con dos herramientas, registro de cada paso y límite de pasos.
- **Fórmulas con ficha:** ninguna. Para saber más: [agente inteligente](https://es.wikipedia.org/wiki/Agente_inteligente_%28inteligencia_artificial%29).

### ia-7.2.6 · Proyecto: un asistente para este curso
*Una aplicación completa con todo lo aprendido en el módulo.*
- **Se explica:** diseñar la aplicación: qué debe hacer, con qué documentos y cómo se sabrá si funciona; combinar instrucciones, recuperación de documentos y una herramienta; construir el conjunto de evaluación antes que la aplicación; iterar midiendo.
- **Ejemplos prácticos:** un asistente que responde dudas sobre el temario citando la clase, y que propone ejercicios.
- **Python:** aplicación completa de línea de comandos; evaluación con el arnés de la clase ia-7.1.5; informe de aciertos y fallos.
- **Fórmulas con ficha:** ninguna nueva.

---

## Módulo ia-7.3 · Más allá del texto

### ia-7.3.1 · Transformers para imágenes
*Tratar una imagen como una frase hecha de trozos.*
- **Se explica:** cortar la imagen en parches y tratar cada parche como un token; el resto es el mismo Transformer de la clase ia-6.3.3; comparación con las redes convolucionales del módulo ia-3.1: cuándo gana cada una y por qué el Transformer necesita más datos.
- **Ejemplos prácticos:** convertir una imagen de 32×32 en una secuencia de dieciséis parches; ver a qué parches atiende el modelo para decidir la clase.
- **Python:** Transformer de visión pequeño en PyTorch, reutilizando el bloque propio; mapas de atención sobre la imagen.
- **Fórmulas con ficha:** [Transformer de visión (en)](https://en.wikipedia.org/wiki/Vision_transformer).

### ia-7.3.2 · Unir texto e imagen: modelos multimodales
*Un mismo espacio de vectores para fotos y frases.*
- **Se explica:** el entrenamiento contrastivo de la clase ia-3.3.4 aplicado a pares de imagen y texto; clasificar imágenes sin haber entrenado para ello, solo describiendo las clases con palabras; cómo se conecta un codificador de imágenes a un LLM para que «vea».
- **Ejemplos prácticos:** un buscador de fotos por descripción; un clasificador para categorías inventadas en el momento.
- **Python:** uso de un modelo abierto de tipo CLIP: *embeddings* de imágenes y de textos, matriz de similitudes y búsqueda.
- **Fórmulas con ficha:** [CLIP (en)](https://en.wikipedia.org/wiki/Contrastive_Language-Image_Pre-training), [aprendizaje multimodal (en)](https://en.wikipedia.org/wiki/Multimodal_learning).

### ia-7.3.3 · Audio y voz
*Del sonido al texto y del texto al sonido.*
- **Se explica:** el sonido como onda y como lista de números; el espectrograma, que convierte el audio en una «imagen» de frecuencias a lo largo del tiempo; el reconocimiento de voz con un Transformer codificador-decodificador; la síntesis de voz, en visión general.
- **Ejemplos prácticos:** ver el espectrograma de la propia voz diciendo dos vocales; transcribir una grabación.
- **Python:** cargar y dibujar un audio; calcular su espectrograma; transcribir con un modelo abierto de reconocimiento de voz.
- **Fórmulas con ficha:** [espectrograma](https://es.wikipedia.org/wiki/Espectrograma), [transformada de Fourier](https://es.wikipedia.org/wiki/Transformada_de_Fourier), [reconocimiento del habla](https://es.wikipedia.org/wiki/Reconocimiento_del_habla).

### ia-7.3.4 · Fronteras: hacia dónde va el campo
*Un mapa para seguir aprendiendo por cuenta propia.*
- **Se explica:** las líneas de trabajo abiertas: modelos que razonan paso a paso antes de responder, contextos cada vez más largos y memoria, agentes que trabajan durante horas, modelos pequeños y especializados, eficiencia; cómo leer un artículo de investigación; cómo distinguir un avance real de la publicidad; fuentes para mantenerse al día.
- **Ejemplos prácticos:** lectura guiada del artículo original del Transformer, sección a sección, reconociendo cada pieza construida en el módulo ia-6.3.
- **Python:** localizar en el código propio cada ecuación y cada figura del artículo.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [«Attention Is All You Need» (en)](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need).
