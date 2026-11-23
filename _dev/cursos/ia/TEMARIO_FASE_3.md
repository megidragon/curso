# Fase 3 · Tipos de redes neuronales

**Objetivo de la fase:** conocer las grandes familias de redes neuronales, qué tipo de dato trata cada una y qué idea la hace funcionar: imágenes (convolucionales), secuencias (recurrentes), representaciones comprimidas (autocodificadores), generación de imágenes (GAN y difusión) y otras familias.

**Al terminar** el estudiante sabe elegir la arquitectura adecuada para un problema, ha entrenado al menos un modelo de cada familia y ha reutilizado modelos preentrenados. El Transformer, la arquitectura de los LLM, se estudia aparte en la Fase 6.

5 módulos · 20 clases. Requiere la Fase 2.

---

## Módulo ia-3.1 · Redes convolucionales: ver imágenes

### ia-3.1.1 · La convolución: un filtro que recorre la imagen
*La operación que permite a una red encontrar bordes, texturas y formas.*
- **Se explica:** por qué un perceptrón multicapa es mala idea para imágenes (demasiados pesos, y no entiende que un gato desplazado sigue siendo un gato); el filtro como plantilla pequeña que se desliza; el mapa de características; paso (*stride*) y relleno (*padding*); el tamaño de la salida; pesos compartidos.
- **Ejemplos prácticos:** aplicar a mano un filtro 3×3 a una imagen de 5×5; detectar bordes verticales y horizontales en una fotografía con filtros clásicos.
- **Python:** convolución 2D programada con bucles en NumPy; filtros de desenfoque y de bordes sobre una imagen real; comprobación con `torch.nn.functional.conv2d`.
- **Fórmulas con ficha:** [convolución](https://es.wikipedia.org/wiki/Convolución), [núcleo o filtro de imagen](https://es.wikipedia.org/wiki/Núcleo_%28procesamiento_digital_de_imágenes%29), [operador de Sobel](https://es.wikipedia.org/wiki/Operador_Sobel).

### ia-3.1.2 · Construir una red convolucional
*De filtros sueltos a una red que aprende sus propios filtros.*
- **Se explica:** capas convolucionales con varios canales; la reducción (*pooling*); el campo receptivo, es decir, cuánto «ve» cada neurona; la estructura clásica de LeNet: convoluciones, reducción y capas densas finales; cómo las primeras capas aprenden bordes y las últimas, formas completas.
- **Ejemplos prácticos:** seguir el tamaño de una imagen de 28×28 capa a capa; superar con una red convolucional pequeña al perceptrón multicapa de la Fase 2 usando menos parámetros.
- **Python:** red convolucional en PyTorch para dígitos y para CIFAR-10; visualización de los filtros aprendidos y de los mapas de activación.
- **Fórmulas con ficha:** [red neuronal convolucional](https://es.wikipedia.org/wiki/Red_neuronal_convolucional), [LeNet (en)](https://en.wikipedia.org/wiki/LeNet).

### ia-3.1.3 · Redes muy profundas: VGG, ResNet y las conexiones residuales
*El truco que permitió pasar de diez capas a más de cien.*
- **Se explica:** la historia reciente (AlexNet en 2012, VGG, ResNet en 2015); por qué añadir capas llegó a empeorar los resultados; la conexión residual: sumar la entrada a la salida del bloque, de modo que cada bloque aprenda solo la corrección; por qué eso deja pasar el gradiente. Esta misma idea reaparece en el Transformer.
- **Ejemplos prácticos:** una red plana de veinte capas frente a una residual de la misma profundidad, sobre los mismos datos.
- **Python:** bloque residual en PyTorch; ResNet pequeña para CIFAR-10; comparación de curvas de entrenamiento con y sin conexiones residuales.
- **Fórmulas con ficha:** [red neuronal residual (en)](https://en.wikipedia.org/wiki/Residual_neural_network), [AlexNet](https://es.wikipedia.org/wiki/AlexNet).

### ia-3.1.4 · Aprendizaje por transferencia: reutilizar una red ya entrenada
*Cómo conseguir buenos resultados con pocas imágenes propias.*
- **Se explica:** qué aprende una red entrenada con millones de imágenes y por qué sirve para otros problemas; usarla como extractor de características con sus capas congeladas; el ajuste fino; el aumento de datos para imágenes; cuántos datos hacen falta en cada caso.
- **Ejemplos prácticos:** un clasificador de dos categorías elegidas por el estudiante (por ejemplo, dos razas de perro) con un centenar de fotos por clase.
- **Python:** cargar una ResNet-18 preentrenada con `torchvision`; sustituir la última capa; entrenar solo esa capa y, después, toda la red con una tasa pequeña; comparar con entrenar desde cero.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [aprendizaje por transferencia](https://es.wikipedia.org/wiki/Aprendizaje_por_transferencia), [ImageNet (en)](https://en.wikipedia.org/wiki/ImageNet).

### ia-3.1.5 · Más allá de clasificar: detectar y segmentar
*Decir no solo qué hay en la imagen, sino dónde.*
- **Se explica:** las tres tareas de visión (clasificar, detectar con cajas, segmentar píxel a píxel); cómo se mide el acierto de una caja con la intersección sobre la unión; la idea de los detectores de una pasada (familia YOLO); la arquitectura U-Net para segmentación.
- **Ejemplos prácticos:** calcular a mano la intersección sobre la unión de dos cajas; detectar personas y coches en una foto propia con un modelo preentrenado.
- **Python:** función de intersección sobre la unión; uso de un detector y de un segmentador preentrenados de `torchvision`, dibujando los resultados sobre la imagen.
- **Fórmulas con ficha:** [índice de Jaccard (intersección sobre la unión)](https://es.wikipedia.org/wiki/Índice_de_Jaccard), [detección de objetos](https://es.wikipedia.org/wiki/Detección_de_objetos), [U-Net (en)](https://en.wikipedia.org/wiki/U-Net).

---

## Módulo ia-3.2 · Redes recurrentes: datos en secuencia

### ia-3.2.1 · Secuencias y la red recurrente simple
*Una red con memoria: lo que acaba de ver influye en lo que hace ahora.*
- **Se explica:** datos en los que el orden importa (texto, sonido, temperaturas); el estado oculto como resumen de lo visto hasta ahora; la misma celda aplicada paso a paso; la red «desenrollada» en el tiempo; los esquemas de uso (una salida al final, una salida en cada paso).
- **Ejemplos prácticos:** procesar a mano una secuencia de tres números con una celda de un solo peso; predecir el siguiente valor de una onda.
- **Python:** celda recurrente desde cero con NumPy; predicción de una serie con `nn.RNN`.
- **Fórmulas con ficha:** [red neuronal recurrente](https://es.wikipedia.org/wiki/Red_neuronal_recurrente).

### ia-3.2.2 · Retropropagación en el tiempo y el problema de la memoria corta
*Por qué la red recurrente simple olvida pronto.*
- **Se explica:** aplicar la retropropagación a la red desenrollada; la versión truncada para secuencias largas; cómo el gradiente se multiplica una y otra vez por el mismo factor y se desvanece o explota; el recorte de gradientes como remedio parcial.
- **Ejemplos prácticos:** la tarea de «recordar el primer símbolo» con secuencias cada vez más largas: a partir de cierta longitud la red deja de acertar.
- **Python:** medir el tamaño del gradiente que llega a cada paso de tiempo; experimento de memoria con distintas longitudes.
- **Fórmulas con ficha:** [retropropagación a través del tiempo (en)](https://en.wikipedia.org/wiki/Backpropagation_through_time).

### ia-3.2.3 · LSTM y GRU: memoria con puertas
*Celdas que aprenden qué recordar, qué olvidar y qué mostrar.*
- **Se explica:** la idea de una cinta de memoria aparte, que se modifica poco a poco; las tres puertas de la LSTM (olvido, entrada y salida) como válvulas entre 0 y 1; por qué así el gradiente sobrevive; la GRU como versión simplificada; cuándo usar cada una.
- **Ejemplos prácticos:** seguir a mano una celda LSTM durante dos pasos con números sencillos; repetir la tarea de memoria de la clase anterior y ver que ahora se resuelve.
- **Python:** celda LSTM desde cero; `nn.LSTM` y `nn.GRU` sobre la tarea de memoria y sobre la predicción de una serie de temperaturas.
- **Fórmulas con ficha:** [LSTM (memoria larga a corto plazo)](https://es.wikipedia.org/wiki/Memoria_larga_a_corto_plazo), [GRU (en)](https://en.wikipedia.org/wiki/Gated_recurrent_unit).

### ia-3.2.4 · Codificador y decodificador: de una secuencia a otra
*La arquitectura de los primeros traductores neuronales.*
- **Se explica:** tareas en las que la entrada y la salida son secuencias de longitud distinta; el codificador, que resume la entrada en un vector; el decodificador, que genera la salida elemento a elemento; entrenar dándole la respuesta correcta anterior (*teacher forcing*); el cuello de botella de resumirlo todo en un solo vector, que motiva la atención de la Fase 6.
- **Ejemplos prácticos:** un «traductor» de fechas escritas («3 de mayo de 2021») a formato numérico («2021-05-03»).
- **Python:** modelo codificador-decodificador con GRU en PyTorch; generación paso a paso; análisis de los fallos en fechas largas.
- **Fórmulas con ficha:** [seq2seq (en)](https://en.wikipedia.org/wiki/Seq2seq).

---

## Módulo ia-3.3 · Autocodificadores y representaciones

### ia-3.3.1 · Autocodificadores: comprimir para entender
*Una red que aprende a resumir los datos sin que nadie le dé etiquetas.*
- **Se explica:** la red en forma de reloj de arena: un codificador, un cuello estrecho y un decodificador; la pérdida de reconstrucción; el espacio latente como «resumen» aprendido; su relación con el análisis de componentes principales de la Fase 1.
- **Ejemplos prácticos:** comprimir dígitos de 784 números a 32 y reconstruirlos; a solo 2, para poder dibujar el espacio latente.
- **Python:** autocodificador en PyTorch; comparación de reconstrucciones con las de PCA; mapa 2D del espacio latente coloreado por dígito.
- **Fórmulas con ficha:** [autocodificador](https://es.wikipedia.org/wiki/Autocodificador).

### ia-3.3.2 · Quitar ruido, detectar anomalías y pasear por el espacio latente
*Tres usos prácticos de un autocodificador.*
- **Se explica:** el autocodificador que aprende a limpiar imágenes con ruido; detectar lo raro por su alto error de reconstrucción; interpolar entre dos puntos del espacio latente; por qué el espacio latente de un autocodificador normal tiene «huecos» de los que no sale nada con sentido.
- **Ejemplos prácticos:** limpiar dígitos con ruido; entrenar solo con un tipo de dígito y detectar los demás como anomalías; transformar poco a poco un 3 en un 8.
- **Python:** entrenamiento con ruido añadido; histograma de errores de reconstrucción con un umbral de anomalía; interpolación latente.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [detección de anomalías](https://es.wikipedia.org/wiki/Detección_de_anomalías).

### ia-3.3.3 · El autocodificador variacional (VAE)
*Un espacio latente ordenado del que se pueden sacar datos nuevos.*
- **Se explica:** codificar cada dato como una pequeña nube (media y varianza) en lugar de un punto; el truco de la reparametrización para poder derivar a través del azar; la pérdida con dos partes: reconstruir bien y mantener las nubes cerca de una normal estándar; la divergencia de Kullback-Leibler como medida de diferencia entre dos distribuciones; generar muestreando.
- **Ejemplos prácticos:** generar dígitos que no existen en los datos; recorrer una rejilla del espacio latente 2D y ver cómo cambian los dígitos.
- **Python:** VAE completo en PyTorch; generación y rejilla latente; efecto de dar más o menos peso al segundo término de la pérdida.
- **Fórmulas con ficha:** [autocodificador variacional (en)](https://en.wikipedia.org/wiki/Variational_autoencoder), [divergencia de Kullback-Leibler](https://es.wikipedia.org/wiki/Divergencia_de_Kullback-Leibler).

### ia-3.3.4 · Representaciones (*embeddings*) y aprendizaje contrastivo
*Convertir cosas en vectores de modo que lo parecido quede cerca.*
- **Se explica:** qué es un *embedding* y por qué es la moneda común de la IA moderna; medir el parecido con la similitud del coseno; aprender sin etiquetas juntando versiones distintas del mismo dato y separando las de datos diferentes; búsqueda por similitud. Esta clase prepara los *embeddings* de palabras de la Fase 6.
- **Ejemplos prácticos:** un buscador de «imágenes parecidas a esta»; calcular a mano la similitud del coseno de tres vectores.
- **Python:** extraer *embeddings* con una red preentrenada; búsqueda de vecinos más cercanos; entrenamiento contrastivo pequeño con pares aumentados.
- **Fórmulas con ficha:** [similitud coseno](https://es.wikipedia.org/wiki/Similitud_coseno), [aprendizaje autosupervisado y contrastivo (en)](https://en.wikipedia.org/wiki/Self-supervised_learning).

---

## Módulo ia-3.4 · Modelos generativos de imágenes

### ia-3.4.1 · Redes generativas antagónicas (GAN)
*Dos redes que compiten: una falsifica y la otra intenta descubrirla.*
- **Se explica:** el generador, que convierte ruido en imágenes, y el discriminador, que distingue reales de falsas; el entrenamiento por turnos como juego; por qué es inestable; el colapso de modos (el generador aprende a hacer siempre lo mismo); consejos prácticos.
- **Ejemplos prácticos:** el falsificador de billetes y el policía; una GAN que aprende a generar puntos sobre un anillo, y después dígitos.
- **Python:** GAN mínima en 2D con visualización del progreso; GAN convolucional pequeña para dígitos; observar un colapso de modos.
- **Fórmulas con ficha:** [red generativa antagónica](https://es.wikipedia.org/wiki/Red_generativa_antagónica), [minimax](https://es.wikipedia.org/wiki/Minimax).

### ia-3.4.2 · Modelos de difusión: la idea
*Aprender a crear imágenes aprendiendo a quitarles el ruido.*
- **Se explica:** el proceso directo: añadir un poco de ruido muchas veces hasta que solo queda ruido; el proceso inverso: una red que aprende a deshacer un paso; por qué es más estable que una GAN; el calendario de ruido; la fórmula que permite saltar a cualquier paso de golpe.
- **Ejemplos prácticos:** una gota de tinta que se difunde en agua, y la película proyectada al revés; emborronar una espiral de puntos paso a paso.
- **Python:** proceso directo sobre puntos 2D y sobre una imagen, con distintos calendarios de ruido; comprobación de la fórmula de salto directo.
- **Fórmulas con ficha:** [modelo de difusión (en)](https://en.wikipedia.org/wiki/Diffusion_model), [ruido gaussiano](https://es.wikipedia.org/wiki/Ruido_gaussiano).

### ia-3.4.3 · Entrenar un modelo de difusión pequeño
*Del ruido puro a un dígito, paso a paso.*
- **Se explica:** el objetivo de entrenamiento: predecir el ruido que se añadió; cómo se le dice a la red en qué paso está; la red en forma de U; el algoritmo de muestreo; cuántos pasos hacen falta.
- **Ejemplos prácticos:** un modelo que genera puntos sobre la espiral; un modelo que genera dígitos.
- **Python:** difusión completa en 2D con un perceptrón multicapa (rápida en CPU); versión para dígitos con una red en U pequeña (⏱, GPU opcional, con los pesos ya entrenados disponibles); película del proceso de generación.
- **Fórmulas con ficha:** ninguna nueva; se desarrolla la de la clase anterior.

### ia-3.4.4 · De la difusión a los generadores de imágenes a partir de texto
*Qué hay dentro de los generadores de imágenes actuales.*
- **Se explica:** difundir en un espacio latente comprimido (con el autocodificador del módulo ia-3.3) en lugar de en píxeles; condicionar la generación con un texto convertido en *embedding*; la guía que refuerza la obediencia al texto; qué controlan la semilla, el número de pasos y la fuerza de la guía.
- **Ejemplos prácticos:** generar la misma instrucción con distintas semillas, pasos y fuerzas de guía, y comparar.
- **Python:** uso de un modelo abierto preentrenado de texto a imagen (GPU opcional, con una galería de resultados ya calculados para quien no la tenga).
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [modelo de texto a imagen (en)](https://en.wikipedia.org/wiki/Text-to-image_model), [Stable Diffusion](https://es.wikipedia.org/wiki/Stable_Diffusion).

---

## Módulo ia-3.5 · Otras familias de redes

### ia-3.5.1 · Redes neuronales de grafos
*Aprender de datos que son conexiones: redes sociales, moléculas, mapas.*
- **Se explica:** qué es un grafo (nodos y aristas) y cómo se representa con una matriz de adyacencia; el paso de mensajes: cada nodo actualiza su estado mezclando el de sus vecinos; tareas sobre nodos, sobre aristas y sobre grafos enteros.
- **Ejemplos prácticos:** el club de kárate de Zachary: predecir a qué bando irá cada miembro conociendo solo dos etiquetas; una ronda de paso de mensajes a mano en un grafo de cuatro nodos.
- **Python:** capa de convolución de grafos desde cero con matrices en PyTorch; clasificación de los nodos del club de kárate; dibujo de los *embeddings* aprendidos.
- **Fórmulas con ficha:** [grafo](https://es.wikipedia.org/wiki/Grafo), [matriz de adyacencia](https://es.wikipedia.org/wiki/Matriz_de_adyacencia), [red neuronal de grafos (en)](https://en.wikipedia.org/wiki/Graph_neural_network).

### ia-3.5.2 · Memorias asociativas y mapas: Hopfield, Boltzmann y mapas autoorganizados
*Redes históricas con ideas que siguen vivas.*
- **Se explica:** la red de Hopfield, que guarda patrones como valles de una «energía» y los recupera a partir de una versión dañada; la máquina de Boltzmann y su papel en el renacer del aprendizaje profundo; los mapas autoorganizados de Kohonen, que ordenan los datos en una rejilla sin supervisión.
- **Ejemplos prácticos:** recuperar una letra pixelada a partir de una copia con ruido; un mapa que aprende a ordenar colores.
- **Python:** red de Hopfield en veinte líneas con recuperación de patrones; mapa autoorganizado de colores.
- **Fórmulas con ficha:** [red de Hopfield](https://es.wikipedia.org/wiki/Hopfield_%28RNA%29), [máquina de Boltzmann](https://es.wikipedia.org/wiki/Máquina_de_Boltzmann), [mapa autoorganizado](https://es.wikipedia.org/wiki/Mapa_autoorganizado).

### ia-3.5.3 · Redes de impulsos y computación neuromórfica
*Neuronas que se comunican con pulsos, como las biológicas.*
- **Se explica:** en qué se diferencia una neurona de impulsos de las del resto del curso; el modelo de «integración con fugas y disparo»; codificar información en el momento del disparo; aprendizaje local según qué neurona disparó antes; chips neuromórficos y su interés por el bajo consumo; estado actual y límites.
- **Ejemplos prácticos:** simular el voltaje de una neurona que recibe corriente y dispara; ver cómo cambia su frecuencia de disparo con la intensidad de la entrada.
- **Python:** simulación de una neurona de integración y disparo con NumPy; pequeña población con diagrama de disparos.
- **Fórmulas con ficha:** [red neuronal de impulsos](https://es.wikipedia.org/wiki/Red_neuronal_de_impulsos), [ingeniería neuromórfica](https://es.wikipedia.org/wiki/Ingeniería_neuromórfica).
