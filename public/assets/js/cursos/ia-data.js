/* Estructura del curso de IA para la web. ARCHIVO GENERADO: no lo edites a mano.
 * Fuente: _dev/cursos/ia/TEMARIO_FASE_N.md → node _dev/cursos/ia/generar_datos.mjs
 * - Ruta de cada clase:   ia/fase{N}/{N-M-C}.html   (p. ej. ia/fase0/0-1-1.html para 'ia-0.1.1')
 * - Banco de preguntas:   assets/quiz/ia/{N-M-C}.js
 * - "listos": clases publicadas (se añaden con: node _dev/publicar.mjs ia-0.1)
 */
window.CURSO_DATA = {
  titulo: 'Redes neuronales e inteligencia artificial: de la neurona al LLM',
  tituloCorto: 'Redes neuronales e IA',
  id: 'ia',
  prefijo: 'ia-',          // prefijo de todos los ids de este curso
  carpeta: 'ia/',          // carpeta de sus clases dentro de public/
  inicio: 'ia.html',       // portada del curso
  herramientas: false,     // no usa la página de herramientas de Física
  markdown: true,          // cada clase ofrece su versión Markdown (ia/md/N-M-C.md, de _dev/cursos/ia/markdown.py)
  glosario: null,          // sin glosario emergente por ahora
  ejemploBusqueda: 'gradiente',
  version: '1.0',
  listos: ['ia-0.1.1', 'ia-0.1.2', 'ia-0.1.3', 'ia-0.1.4', 'ia-0.2.1', 'ia-0.2.2', 'ia-0.2.3', 'ia-0.2.4', 'ia-0.2.5', 'ia-0.3.1', 'ia-0.3.2', 'ia-0.3.3', 'ia-0.3.4', 'ia-1.1.1', 'ia-1.1.2', 'ia-1.1.3', 'ia-1.1.4', 'ia-1.2.1', 'ia-1.2.2', 'ia-1.2.3', 'ia-1.2.4', 'ia-1.3.1', 'ia-1.3.2', 'ia-1.3.3', 'ia-2.1.1', 'ia-2.1.2', 'ia-2.1.3', 'ia-2.1.4', 'ia-2.2.1', 'ia-2.2.2', 'ia-2.2.3', 'ia-2.2.4', 'ia-2.3.1', 'ia-2.3.2', 'ia-2.3.3', 'ia-2.3.4', 'ia-2.3.5', 'ia-2.4.1', 'ia-2.4.2', 'ia-2.4.3', 'ia-2.4.4', 'ia-3.1.1', 'ia-3.1.2', 'ia-3.1.3', 'ia-3.1.4', 'ia-3.1.5', 'ia-3.2.1', 'ia-3.2.2', 'ia-3.2.3', 'ia-3.2.4', 'ia-3.3.1', 'ia-3.3.2', 'ia-3.3.3', 'ia-3.3.4', 'ia-3.4.1', 'ia-3.4.2', 'ia-3.4.3', 'ia-3.4.4', 'ia-3.5.1', 'ia-3.5.2', 'ia-3.5.3', 'ia-4.1.1', 'ia-4.1.2', 'ia-4.1.3', 'ia-4.1.4', 'ia-4.2.1', 'ia-4.2.2', 'ia-4.2.3', 'ia-4.2.4', 'ia-4.2.5', 'ia-4.3.1', 'ia-4.3.2', 'ia-5.1.1', 'ia-5.1.2', 'ia-5.1.3', 'ia-5.1.4', 'ia-5.2.1', 'ia-5.2.2', 'ia-5.2.3', 'ia-5.2.4', 'ia-5.3.1', 'ia-5.3.2', 'ia-5.3.3', 'ia-5.3.4', 'ia-5.4.1', 'ia-5.4.2', 'ia-5.4.3', 'ia-5.4.4', 'ia-6.1.1', 'ia-6.1.2', 'ia-6.1.3', 'ia-6.1.4', 'ia-6.2.1', 'ia-6.2.2', 'ia-6.2.3', 'ia-6.2.4', 'ia-6.3.1', 'ia-6.3.2', 'ia-6.3.3', 'ia-6.3.4', 'ia-6.3.5', 'ia-7.1.1', 'ia-7.1.2', 'ia-7.1.3', 'ia-7.1.4', 'ia-7.1.5', 'ia-7.2.1', 'ia-7.2.2', 'ia-7.2.3', 'ia-7.2.4', 'ia-7.2.5', 'ia-7.2.6', 'ia-7.3.1', 'ia-7.3.2', 'ia-7.3.3', 'ia-7.3.4'],
  fases: [
    {
      n: 0, titulo: 'Punto de partida: Python, matemáticas mínimas y primer contacto con la IA', color: '#0891b2',
      descripcion: 'Python desde cero, las cuatro ideas matemáticas que sostienen el curso y tu primer modelo entrenado y evaluado.',
      modulos: [
        { id: 'ia-0.1', titulo: 'Python para IA', submodulos: [
          { id: 'ia-0.1.1', titulo: 'Tu laboratorio: instalar Python y ejecutar tu primer programa', descripcion: 'Montar el entorno de trabajo y perderle el miedo a la pantalla de código.' },
          { id: 'ia-0.1.2', titulo: 'Python esencial: listas, bucles, condiciones y funciones', descripcion: 'Las piezas con las que se escribe cualquier programa del curso.' },
          { id: 'ia-0.1.3', titulo: 'NumPy: vectores y matrices en código', descripcion: 'La herramienta con la que se hacen todos los cálculos de IA.' },
          { id: 'ia-0.1.4', titulo: 'Ver los datos: tablas con pandas y gráficas con Matplotlib', descripcion: 'Antes de entrenar nada, hay que mirar los datos.' }
        ]},
        { id: 'ia-0.2', titulo: 'Las matemáticas que usaremos', submodulos: [
          { id: 'ia-0.2.1', titulo: 'Vectores y matrices: listas de números con significado', descripcion: 'Los datos y los modelos son tablas de números; aquí se aprende a operar con ellas.' },
          { id: 'ia-0.2.2', titulo: 'Funciones, exponenciales y logaritmos', descripcion: 'Un modelo es una función; estas son las que más aparecen.' },
          { id: 'ia-0.2.3', titulo: 'La derivada: cuánto cambia la salida si muevo un poco la entrada', descripcion: 'La idea que permite a un modelo saber hacia dónde mejorar.' },
          { id: 'ia-0.2.4', titulo: 'Varias variables: derivadas parciales, gradiente y regla de la cadena', descripcion: 'Un modelo tiene miles de ajustes; el gradiente dice cómo mover todos a la vez.' },
          { id: 'ia-0.2.5', titulo: 'Probabilidad y estadística mínimas', descripcion: 'Los modelos no dan certezas, dan probabilidades.' }
        ]},
        { id: 'ia-0.3', titulo: 'Primer contacto con la IA', submodulos: [
          { id: 'ia-0.3.1', titulo: 'Qué es (y qué no es) la inteligencia artificial', descripcion: 'El mapa del territorio antes de empezar a caminar.' },
          { id: 'ia-0.3.2', titulo: 'Los datos: la materia prima', descripcion: 'Un modelo solo puede ser tan bueno como los datos de los que aprende.' },
          { id: 'ia-0.3.3', titulo: 'Tu primer modelo: los k vecinos más cercanos, desde cero', descripcion: 'Clasificar algo nuevo mirando a qué se parece.' },
          { id: 'ia-0.3.4', titulo: '¿Funciona? Cómo se mide un modelo', descripcion: 'Acertar el 95 % puede ser un resultado pésimo.' }
        ]}
      ]
    },
    {
      n: 1, titulo: 'Aprendizaje automático clásico', color: '#2563eb',
      descripcion: 'Qué significa entrenar un modelo: regresión, clasificación, descenso de gradiente, sobreajuste y regularización.',
      modulos: [
        { id: 'ia-1.1', titulo: 'Regresión: predecir números', submodulos: [
          { id: 'ia-1.1.1', titulo: 'Regresión lineal: la recta que mejor se ajusta', descripcion: 'Predecir un número a partir de otro trazando una recta entre los datos.' },
          { id: 'ia-1.1.2', titulo: 'Descenso de gradiente: aprender bajando la cuesta', descripcion: 'El algoritmo con el que aprenden casi todos los modelos del curso.' },
          { id: 'ia-1.1.3', titulo: 'Muchas características: regresión múltiple y polinómica', descripcion: 'Del modelo con una entrada al modelo con muchas, escrito con matrices.' },
          { id: 'ia-1.1.4', titulo: 'Sobreajuste, regularización y validación cruzada', descripcion: 'Cómo evitar que el modelo memorice en lugar de aprender.' }
        ]},
        { id: 'ia-1.2', titulo: 'Clasificación: predecir categorías', submodulos: [
          { id: 'ia-1.2.1', titulo: 'Regresión logística: de una puntuación a una probabilidad', descripcion: 'El clasificador más simple, que es también una neurona.' },
          { id: 'ia-1.2.2', titulo: 'Entropía cruzada: la pérdida de los clasificadores', descripcion: 'Cómo se castiga a un modelo que estaba muy seguro y se equivocó.' },
          { id: 'ia-1.2.3', titulo: 'Más de dos clases: la función softmax', descripcion: 'Repartir el 100 % de la probabilidad entre varias opciones.' },
          { id: 'ia-1.2.4', titulo: 'Otros clasificadores: árboles, bosques y máquinas de vectores de soporte', descripcion: 'No todo son redes: para tablas de datos, estos modelos suelen ganar.' }
        ]},
        { id: 'ia-1.3', titulo: 'Aprender sin etiquetas y flujo de trabajo completo', submodulos: [
          { id: 'ia-1.3.1', titulo: 'Agrupar sin etiquetas: k-medias', descripcion: 'Encontrar grupos en datos que nadie ha clasificado.' },
          { id: 'ia-1.3.2', titulo: 'Reducir dimensiones: análisis de componentes principales', descripcion: 'Resumir cien columnas en dos sin perder lo esencial.' },
          { id: 'ia-1.3.3', titulo: 'Proyecto: un problema real de principio a fin con scikit-learn', descripcion: 'Todo lo aprendido en la fase, en el orden en que se hace en la práctica.' }
        ]}
      ]
    },
    {
      n: 2, titulo: 'Redes neuronales desde cero', color: '#7c3aed',
      descripcion: 'Cómo funciona y cómo aprende una red neuronal, construida pieza a pieza, y el paso a PyTorch.',
      modulos: [
        { id: 'ia-2.1', titulo: 'De la neurona al perceptrón multicapa', submodulos: [
          { id: 'ia-2.1.1', titulo: 'La neurona artificial y el perceptrón', descripcion: 'La pieza más pequeña de una red: sumar, comparar con un umbral y decidir.' },
          { id: 'ia-2.1.2', titulo: 'El muro del XOR: por qué hace falta más de una neurona', descripcion: 'Lo que una sola neurona no puede aprender, y cómo se arregla.' },
          { id: 'ia-2.1.3', titulo: 'Funciones de activación', descripcion: 'El ingrediente que permite a una red aprender curvas y no solo rectas.' },
          { id: 'ia-2.1.4', titulo: 'El perceptrón multicapa: propagación hacia delante', descripcion: 'Una red completa es una cadena de multiplicaciones de matrices y activaciones.' }
        ]},
        { id: 'ia-2.2', titulo: 'Retropropagación: cómo aprende una red', submodulos: [
          { id: 'ia-2.2.1', titulo: 'El grafo de cálculo y la regla de la cadena', descripcion: 'Cualquier cálculo, por largo que sea, se puede derivar pieza a pieza.' },
          { id: 'ia-2.2.2', titulo: 'Retropropagación a mano en una red pequeña', descripcion: 'El algoritmo central del aprendizaje profundo, con lápiz y papel.' },
          { id: 'ia-2.2.3', titulo: 'Construye tu propio motor de derivación automática', descripcion: 'Lo que hace PyTorch por dentro, en cien líneas.' },
          { id: 'ia-2.2.4', titulo: 'Proyecto: una red hecha desde cero que reconoce dígitos', descripcion: 'Primer resultado «de verdad»: más del 95 % de acierto con código propio.' }
        ]},
        { id: 'ia-2.3', titulo: 'Entrenar bien', submodulos: [
          { id: 'ia-2.3.1', titulo: 'Optimizadores: de SGD a Adam', descripcion: 'Formas más listas de bajar la cuesta.' },
          { id: 'ia-2.3.2', titulo: 'Inicialización y gradientes que se desvanecen o explotan', descripcion: 'Por qué una red profunda puede no aprender nada, y cómo se evita.' },
          { id: 'ia-2.3.3', titulo: 'Regularización en redes neuronales', descripcion: 'Técnicas para que la red generalice en lugar de memorizar.' },
          { id: 'ia-2.3.4', titulo: 'Normalización y calendario de la tasa de aprendizaje', descripcion: 'Dos ayudas que hacen el entrenamiento más rápido y más estable.' },
          { id: 'ia-2.3.5', titulo: 'Diagnóstico: leer las curvas y ajustar hiperparámetros', descripcion: 'Qué hacer cuando la red no aprende.' }
        ]},
        { id: 'ia-2.4', titulo: 'PyTorch: la herramienta profesional', submodulos: [
          { id: 'ia-2.4.1', titulo: 'Tensores y derivación automática', descripcion: 'Lo mismo que NumPy y que el motor de la clase ia-2.2.3, pero industrial.' },
          { id: 'ia-2.4.2', titulo: 'Modelos, datos y el bucle de entrenamiento', descripcion: 'El esqueleto que tendrán todos los programas del resto del curso.' },
          { id: 'ia-2.4.3', titulo: 'GPU, guardar modelos y reproducibilidad', descripcion: 'Lo necesario para trabajar con comodidad en proyectos reales.' },
          { id: 'ia-2.4.4', titulo: 'Proyecto: clasificador de prendas de ropa', descripcion: 'Un proyecto completo con todo lo aprendido en la fase.' }
        ]}
      ]
    },
    {
      n: 3, titulo: 'Tipos de redes neuronales', color: '#c026d3',
      descripcion: 'Las grandes familias de redes: convolucionales, recurrentes, autocodificadores, modelos generativos y otras.',
      modulos: [
        { id: 'ia-3.1', titulo: 'Redes convolucionales: ver imágenes', submodulos: [
          { id: 'ia-3.1.1', titulo: 'La convolución: un filtro que recorre la imagen', descripcion: 'La operación que permite a una red encontrar bordes, texturas y formas.' },
          { id: 'ia-3.1.2', titulo: 'Construir una red convolucional', descripcion: 'De filtros sueltos a una red que aprende sus propios filtros.' },
          { id: 'ia-3.1.3', titulo: 'Redes muy profundas: VGG, ResNet y las conexiones residuales', descripcion: 'El truco que permitió pasar de diez capas a más de cien.' },
          { id: 'ia-3.1.4', titulo: 'Aprendizaje por transferencia: reutilizar una red ya entrenada', descripcion: 'Cómo conseguir buenos resultados con pocas imágenes propias.' },
          { id: 'ia-3.1.5', titulo: 'Más allá de clasificar: detectar y segmentar', descripcion: 'Decir no solo qué hay en la imagen, sino dónde.' }
        ]},
        { id: 'ia-3.2', titulo: 'Redes recurrentes: datos en secuencia', submodulos: [
          { id: 'ia-3.2.1', titulo: 'Secuencias y la red recurrente simple', descripcion: 'Una red con memoria: lo que acaba de ver influye en lo que hace ahora.' },
          { id: 'ia-3.2.2', titulo: 'Retropropagación en el tiempo y el problema de la memoria corta', descripcion: 'Por qué la red recurrente simple olvida pronto.' },
          { id: 'ia-3.2.3', titulo: 'LSTM y GRU: memoria con puertas', descripcion: 'Celdas que aprenden qué recordar, qué olvidar y qué mostrar.' },
          { id: 'ia-3.2.4', titulo: 'Codificador y decodificador: de una secuencia a otra', descripcion: 'La arquitectura de los primeros traductores neuronales.' }
        ]},
        { id: 'ia-3.3', titulo: 'Autocodificadores y representaciones', submodulos: [
          { id: 'ia-3.3.1', titulo: 'Autocodificadores: comprimir para entender', descripcion: 'Una red que aprende a resumir los datos sin que nadie le dé etiquetas.' },
          { id: 'ia-3.3.2', titulo: 'Quitar ruido, detectar anomalías y pasear por el espacio latente', descripcion: 'Tres usos prácticos de un autocodificador.' },
          { id: 'ia-3.3.3', titulo: 'El autocodificador variacional (VAE)', descripcion: 'Un espacio latente ordenado del que se pueden sacar datos nuevos.' },
          { id: 'ia-3.3.4', titulo: 'Representaciones (embeddings) y aprendizaje contrastivo', descripcion: 'Convertir cosas en vectores de modo que lo parecido quede cerca.' }
        ]},
        { id: 'ia-3.4', titulo: 'Modelos generativos de imágenes', submodulos: [
          { id: 'ia-3.4.1', titulo: 'Redes generativas antagónicas (GAN)', descripcion: 'Dos redes que compiten: una falsifica y la otra intenta descubrirla.' },
          { id: 'ia-3.4.2', titulo: 'Modelos de difusión: la idea', descripcion: 'Aprender a crear imágenes aprendiendo a quitarles el ruido.' },
          { id: 'ia-3.4.3', titulo: 'Entrenar un modelo de difusión pequeño', descripcion: 'Del ruido puro a un dígito, paso a paso.' },
          { id: 'ia-3.4.4', titulo: 'De la difusión a los generadores de imágenes a partir de texto', descripcion: 'Qué hay dentro de los generadores de imágenes actuales.' }
        ]},
        { id: 'ia-3.5', titulo: 'Otras familias de redes', submodulos: [
          { id: 'ia-3.5.1', titulo: 'Redes neuronales de grafos', descripcion: 'Aprender de datos que son conexiones: redes sociales, moléculas, mapas.' },
          { id: 'ia-3.5.2', titulo: 'Memorias asociativas y mapas: Hopfield, Boltzmann y mapas autoorganizados', descripcion: 'Redes históricas con ideas que siguen vivas.' },
          { id: 'ia-3.5.3', titulo: 'Redes de impulsos y computación neuromórfica', descripcion: 'Neuronas que se comunican con pulsos, como las biológicas.' }
        ]}
      ]
    },
    {
      n: 4, titulo: 'Redes neuronales evolutivas (neuroevolución)', color: '#16a34a',
      descripcion: 'Entrenar redes sin gradientes, imitando la evolución: algoritmos genéticos, estrategias evolutivas y NEAT.',
      modulos: [
        { id: 'ia-4.1', titulo: 'Algoritmos evolutivos', submodulos: [
          { id: 'ia-4.1.1', titulo: 'La evolución como método de búsqueda', descripcion: 'Encontrar buenas soluciones probando, seleccionando y variando.' },
          { id: 'ia-4.1.2', titulo: 'El algoritmo genético, paso a paso', descripcion: 'El algoritmo evolutivo más conocido, con todas sus piezas.' },
          { id: 'ia-4.1.3', titulo: 'Estrategias evolutivas: evolucionar números reales', descripcion: 'La variante pensada para ajustar listas de números, como los pesos de una red.' },
          { id: 'ia-4.1.4', titulo: '¿Evolución o gradiente? Cuándo usar cada uno', descripcion: 'Dos formas de optimizar con ventajas opuestas.' }
        ]},
        { id: 'ia-4.2', titulo: 'Evolucionar redes neuronales', submodulos: [
          { id: 'ia-4.2.1', titulo: 'Evolucionar los pesos de una red fija', descripcion: 'Entrenar una red sin retropropagación.' },
          { id: 'ia-4.2.2', titulo: 'NEAT (I): evolucionar también la forma de la red', descripcion: 'Empezar con redes mínimas y dejar que crezcan solo si hace falta.' },
          { id: 'ia-4.2.3', titulo: 'NEAT (II): especies y práctica con neat-python', descripcion: 'Proteger las ideas nuevas el tiempo suficiente para que maduren.' },
          { id: 'ia-4.2.4', titulo: 'Codificaciones indirectas: CPPN e HyperNEAT', descripcion: 'Un genoma pequeño que describe una red grande.' },
          { id: 'ia-4.2.5', titulo: 'Neuroevolución moderna: gran escala, novedad y diversidad', descripcion: 'Las ideas actuales del campo.' }
        ]},
        { id: 'ia-4.3', titulo: 'Proyecto: coches que aprenden a conducir', submodulos: [
          { id: 'ia-4.3.1', titulo: 'Proyecto (I): el simulador, los sensores y el cerebro', descripcion: 'Preparar el mundo en el que va a ocurrir la evolución.' },
          { id: 'ia-4.3.2', titulo: 'Proyecto (II): evolucionar, visualizar y analizar', descripcion: 'Ver aparecer la conducción generación a generación.' }
        ]}
      ]
    },
    {
      n: 5, titulo: 'IA para juegos y aprendizaje por refuerzo', color: '#d97706',
      descripcion: 'Agentes que juegan: búsqueda, aprendizaje por refuerzo y auto-juego al estilo AlphaZero.',
      modulos: [
        { id: 'ia-5.1', titulo: 'Búsqueda clásica en juegos', submodulos: [
          { id: 'ia-5.1.1', titulo: 'Los juegos como árboles: el algoritmo minimax', descripcion: 'Jugar bien es imaginar lo que hará el rival.' },
          { id: 'ia-5.1.2', titulo: 'Poda alfa-beta y funciones de evaluación', descripcion: 'Cómo buscar más hondo sin mirar todas las jugadas.' },
          { id: 'ia-5.1.3', titulo: 'Búsqueda en árbol de Monte Carlo (MCTS)', descripcion: 'Valorar una jugada jugando muchas partidas al azar a partir de ella.' },
          { id: 'ia-5.1.4', titulo: 'Personajes que parecen inteligentes: caminos y comportamiento', descripcion: 'La IA que llevan dentro la mayoría de los videojuegos.' }
        ]},
        { id: 'ia-5.2', titulo: 'Fundamentos del aprendizaje por refuerzo', submodulos: [
          { id: 'ia-5.2.1', titulo: 'Aprender por prueba y error', descripcion: 'Nadie le dice al agente qué hacer: solo recibe premios y castigos.' },
          { id: 'ia-5.2.2', titulo: 'Valor, política y ecuación de Bellman', descripcion: 'Cuánto vale estar en cada situación.' },
          { id: 'ia-5.2.3', titulo: 'Q-learning: aprender sin conocer las reglas', descripcion: 'Rellenar, a base de experiencia, una tabla de «cuánto vale cada acción en cada estado».' },
          { id: 'ia-5.2.4', titulo: 'Explorar o explotar', descripcion: '¿Repito lo que ya sé que funciona o pruebo algo nuevo?' }
        ]},
        { id: 'ia-5.3', titulo: 'Aprendizaje por refuerzo profundo', submodulos: [
          { id: 'ia-5.3.1', titulo: 'Redes Q profundas (DQN)', descripcion: 'Sustituir la tabla por una red neuronal.' },
          { id: 'ia-5.3.2', titulo: 'Gradiente de política', descripcion: 'Aprender directamente qué hacer, sin pasar por los valores.' },
          { id: 'ia-5.3.3', titulo: 'Actor-crítico y PPO', descripcion: 'El algoritmo de uso general más extendido.' },
          { id: 'ia-5.3.4', titulo: 'Proyecto: un agente que aprende a jugar a la serpiente', descripcion: 'Diseñar el problema es más difícil que elegir el algoritmo.' }
        ]},
        { id: 'ia-5.4', titulo: 'Auto-juego y juegos complejos', submodulos: [
          { id: 'ia-5.4.1', titulo: 'De AlphaGo a AlphaZero', descripcion: 'Búsqueda y aprendizaje, juntos.' },
          { id: 'ia-5.4.2', titulo: 'Proyecto: un AlphaZero en miniatura', descripcion: 'Aprender Conecta 4 sin más ayuda que las reglas.' },
          { id: 'ia-5.4.3', titulo: 'Información oculta y varios agentes', descripcion: 'Juegos en los que no se ve todo o hay más de un rival.' },
          { id: 'ia-5.4.4', titulo: 'Juegos, evolución e IA generativa', descripcion: 'Las técnicas del curso reunidas dentro de un juego.' }
        ]}
      ]
    },
    {
      n: 6, titulo: 'Modelos de lenguaje: del texto a tu propio LM', color: '#dc2626',
      descripcion: 'Del texto a los números y de ahí a tu propio modelo de lenguaje tipo GPT, programado y entrenado desde cero.',
      modulos: [
        { id: 'ia-6.1', titulo: 'El texto como números', submodulos: [
          { id: 'ia-6.1.1', titulo: '¿Qué es un modelo de lenguaje?', descripcion: 'Una máquina de predecir qué viene después.' },
          { id: 'ia-6.1.2', titulo: 'Modelos de n-gramas y perplejidad', descripcion: 'El modelo de lenguaje más simple: una tabla de frecuencias.' },
          { id: 'ia-6.1.3', titulo: 'Tokenización: partir el texto en piezas', descripcion: 'El primer paso de todo LLM, y la causa de muchos de sus comportamientos extraños.' },
          { id: 'ia-6.1.4', titulo: 'Embeddings de palabras: el significado como dirección', descripcion: 'Convertir cada token en un vector donde lo parecido queda cerca.' }
        ]},
        { id: 'ia-6.2', titulo: 'Modelos de lenguaje neuronales y atención', submodulos: [
          { id: 'ia-6.2.1', titulo: 'Un modelo de lenguaje con una red neuronal', descripcion: 'Sustituir la tabla de frecuencias por una red que generaliza.' },
          { id: 'ia-6.2.2', titulo: 'Modelos de lenguaje recurrentes', descripcion: 'Un contexto que, en teoría, no tiene límite.' },
          { id: 'ia-6.2.3', titulo: 'La atención: mirar donde importa', descripcion: 'La idea que cambió el campo: consultar toda la entrada en vez de resumirla.' },
          { id: 'ia-6.2.4', titulo: 'Autoatención: consultas, claves y valores', descripcion: 'Cada token mira a todos los demás para entender su propio papel.' }
        ]},
        { id: 'ia-6.3', titulo: 'El Transformer y tu propio LM', submodulos: [
          { id: 'ia-6.3.1', titulo: 'Atención con varias cabezas y máscara causal', descripcion: 'Mirar varias cosas a la vez, y sin hacer trampa mirando el futuro.' },
          { id: 'ia-6.3.2', titulo: 'La posición: cómo sabe el modelo en qué orden van las palabras', descripcion: 'La atención, por sí sola, ve el texto como una bolsa de palabras desordenadas.' },
          { id: 'ia-6.3.3', titulo: 'El bloque Transformer', descripcion: 'La pieza que, repetida, forma todos los LLM.' },
          { id: 'ia-6.3.4', titulo: 'Construir un GPT pequeño desde cero', descripcion: 'El modelo completo en unas doscientas líneas.' },
          { id: 'ia-6.3.5', titulo: 'Entrenar tu modelo de lenguaje y generar texto', descripcion: 'De escribir ruido a escribir frases.' }
        ]}
      ]
    },
    {
      n: 7, titulo: 'Del LM al LLM: escalar, adaptar y usar modelos grandes', color: '#be185d',
      descripcion: 'Qué cambia al escalar hasta un LLM, y cómo se evalúa, se adapta y se conecta a documentos y herramientas.',
      modulos: [
        { id: 'ia-7.1', titulo: 'Del LM al LLM: qué cambia al escalar', submodulos: [
          { id: 'ia-7.1.1', titulo: 'Datos, parámetros y cómputo', descripcion: 'La misma arquitectura, multiplicada por mil o por un millón.' },
          { id: 'ia-7.1.2', titulo: 'Preentrenamiento y familias de modelos', descripcion: 'Aprender primero del texto en bruto y especializarse después.' },
          { id: 'ia-7.1.3', titulo: 'Entrenar a gran escala', descripcion: 'Los trucos de ingeniería que hacen posible un entrenamiento enorme.' },
          { id: 'ia-7.1.4', titulo: 'Inferencia eficiente: modelos más ligeros y más rápidos', descripcion: 'Cómo se consigue ejecutar un modelo grande en un ordenador normal.' },
          { id: 'ia-7.1.5', titulo: 'Evaluar un LLM', descripcion: 'Medir algo que responde con texto libre es difícil.' }
        ]},
        { id: 'ia-7.2', titulo: 'Adaptar y usar un LLM', submodulos: [
          { id: 'ia-7.2.1', titulo: 'Ajuste fino: completo y eficiente (LoRA)', descripcion: 'Especializar un modelo preentrenado sin volver a entrenarlo entero.' },
          { id: 'ia-7.2.2', titulo: 'Del modelo base al asistente', descripcion: 'Cómo un predictor de texto se convierte en algo que conversa y sigue instrucciones.' },
          { id: 'ia-7.2.3', titulo: 'Diseñar instrucciones (prompts)', descripcion: 'Obtener buenos resultados de un modelo sin modificarlo.' },
          { id: 'ia-7.2.4', titulo: 'Generación aumentada por recuperación (RAG)', descripcion: 'Dar al modelo los documentos que necesita justo antes de responder.' },
          { id: 'ia-7.2.5', titulo: 'Herramientas y agentes', descripcion: 'Un modelo que, además de escribir, actúa.' },
          { id: 'ia-7.2.6', titulo: 'Proyecto: un asistente para este curso', descripcion: 'Una aplicación completa con todo lo aprendido en el módulo.' }
        ]},
        { id: 'ia-7.3', titulo: 'Más allá del texto', submodulos: [
          { id: 'ia-7.3.1', titulo: 'Transformers para imágenes', descripcion: 'Tratar una imagen como una frase hecha de trozos.' },
          { id: 'ia-7.3.2', titulo: 'Unir texto e imagen: modelos multimodales', descripcion: 'Un mismo espacio de vectores para fotos y frases.' },
          { id: 'ia-7.3.3', titulo: 'Audio y voz', descripcion: 'Del sonido al texto y del texto al sonido.' },
          { id: 'ia-7.3.4', titulo: 'Fronteras: hacia dónde va el campo', descripcion: 'Un mapa para seguir aprendiendo por cuenta propia.' }
        ]}
      ]
    },
    {
      n: 8, titulo: 'IA en el mundo real', color: '#475569',
      descripcion: 'Datos reales, despliegue, interpretabilidad, seguridad y un proyecto final propio.',
      modulos: [
        { id: 'ia-8.1', titulo: 'Ingeniería de un proyecto de IA', submodulos: [
          { id: 'ia-8.1.1', titulo: 'Datos de verdad: recoger, limpiar y etiquetar', descripcion: 'En un proyecto real, la mayor parte del trabajo está en los datos.' },
          { id: 'ia-8.1.2', titulo: 'Experimentos ordenados y reproducibles', descripcion: 'Poder responder dentro de un mes a «¿cómo conseguí este resultado?».' },
          { id: 'ia-8.1.3', titulo: 'Poner un modelo en servicio', descripcion: 'Del cuaderno a algo que otras personas pueden usar.' },
          { id: 'ia-8.1.4', titulo: 'Hardware y costes', descripcion: 'Cuánta máquina hace falta y cuánto cuesta.' }
        ]},
        { id: 'ia-8.2', titulo: 'Interpretar, proteger y usar con responsabilidad', submodulos: [
          { id: 'ia-8.2.1', titulo: 'Abrir la caja negra: interpretabilidad', descripcion: 'Intentar saber por qué el modelo ha respondido lo que ha respondido.' },
          { id: 'ia-8.2.2', titulo: 'Robustez y ataques', descripcion: 'Cómo se engaña a un modelo y cómo se defiende.' },
          { id: 'ia-8.2.3', titulo: 'Sesgos, equidad y privacidad', descripcion: 'Un modelo aprende también los defectos de sus datos.' },
          { id: 'ia-8.2.4', titulo: 'Seguridad de la IA, alineamiento y marco legal', descripcion: 'Conseguir que un sistema haga lo que queremos, y no solo lo que le hemos pedido.' }
        ]},
        { id: 'ia-8.3', titulo: 'Proyecto final', submodulos: [
          { id: 'ia-8.3.1', titulo: 'Proyecto final (I): elegir y diseñar', descripcion: 'Un buen proyecto empieza por una pregunta concreta y una forma de medir la respuesta.' },
          { id: 'ia-8.3.2', titulo: 'Proyecto final (II): construir y evaluar', descripcion: 'Mejorar por pasos, midiendo cada cambio.' },
          { id: 'ia-8.3.3', titulo: 'Proyecto final (III): presentar y documentar', descripcion: 'Un resultado que no se puede explicar ni reproducir no sirve a nadie.' }
        ]}
      ]
    }
  ]
};
