# Fase 2 · Redes neuronales desde cero

**Objetivo de la fase:** entender de verdad cómo funciona y cómo aprende una red neuronal, construyéndola pieza a pieza sin bibliotecas de IA, y pasar después a la herramienta profesional (PyTorch) sabiendo qué hace por dentro.

**Al terminar** el estudiante ha programado un perceptrón, ha hecho una retropropagación a mano, ha escrito su propio motor de derivación automática, ha entrenado con NumPy una red que reconoce dígitos y sabe entrenar, diagnosticar y guardar modelos con PyTorch.

4 módulos · 17 clases. Requiere las Fases 0 y 1.

---

## Módulo ia-2.1 · De la neurona al perceptrón multicapa

### ia-2.1.1 · La neurona artificial y el perceptrón
*La pieza más pequeña de una red: sumar, comparar con un umbral y decidir.*
- **Se explica:** la neurona biológica como inspiración (no como copia); la neurona artificial: entradas, pesos, sesgo, suma ponderada y decisión; qué representa cada peso; la regla de aprendizaje del perceptrón (corregir los pesos solo cuando se equivoca); su relación con la regresión logística de la Fase 1.
- **Ejemplos prácticos:** una neurona que decide si salir a pasear según el tiempo, la compañía y el cansancio; aprender las puertas lógicas Y y O, con los cuatro casos hechos a mano.
- **Python:** perceptrón completo en veinte líneas; entrenamiento sobre Y y O; animación de la recta de decisión moviéndose en cada corrección.
- **Fórmulas con ficha:** [neurona artificial](https://es.wikipedia.org/wiki/Neurona_de_McCulloch-Pitts), [perceptrón y su regla de aprendizaje](https://es.wikipedia.org/wiki/Perceptrón).

### ia-2.1.2 · El muro del XOR: por qué hace falta más de una neurona
*Lo que una sola neurona no puede aprender, y cómo se arregla.*
- **Se explica:** qué significa que dos clases sean separables con una recta; la función O exclusiva (XOR), que no lo es; cómo este límite frenó la investigación durante años; la solución: una capa intermedia que transforma el problema hasta hacerlo separable.
- **Ejemplos prácticos:** intentar separar el XOR con una regla sobre un dibujo; resolverlo a mano con dos neuronas ocultas y una de salida, eligiendo los pesos uno a uno.
- **Python:** ver al perceptrón de la clase anterior fracasar con el XOR; red de tres neuronas con pesos puestos a mano que lo resuelve; dibujo del espacio transformado por la capa oculta.
- **Fórmulas con ficha:** [separabilidad lineal (en)](https://en.wikipedia.org/wiki/Linear_separability), [puerta XOR](https://es.wikipedia.org/wiki/Puerta_XOR).

### ia-2.1.3 · Funciones de activación
*El ingrediente que permite a una red aprender curvas y no solo rectas.*
- **Se explica:** por qué apilar capas sin activación equivale a una sola capa; escalón, sigmoide, tangente hiperbólica y ReLU, con la forma, la derivada, las ventajas y los problemas de cada una; la saturación; variantes modernas (Leaky ReLU, GELU) y cuál usar por defecto.
- **Ejemplos prácticos:** demostrar con números que dos capas lineales seguidas son una sola; ver cómo una neurona saturada deja de aprender.
- **Python:** gráfica de cada activación y de su derivada; la misma red pequeña entrenada con cada una, comparando resultados.
- **Fórmulas con ficha:** [función de activación](https://es.wikipedia.org/wiki/Función_de_activación), [tangente hiperbólica](https://es.wikipedia.org/wiki/Tangente_hiperbólica), [ReLU o rectificador](https://es.wikipedia.org/wiki/Rectificador_%28redes_neuronales%29).

### ia-2.1.4 · El perceptrón multicapa: propagación hacia delante
*Una red completa es una cadena de multiplicaciones de matrices y activaciones.*
- **Se explica:** capas de entrada, ocultas y de salida; cada capa como «matriz por vector, más sesgo, más activación»; seguir las formas de los datos capa a capa; contar los parámetros de una red; el teorema de aproximación universal explicado con dibujos (sumar escalones para imitar cualquier curva); por qué más profundidad suele ser mejor que más anchura.
- **Ejemplos prácticos:** propagar a mano una entrada por una red 2-3-1 con números sencillos; contar los parámetros de una red 784-128-10.
- **Python:** función `adelante` genérica con NumPy para cualquier número de capas; construir a mano una red que dibuja un «bulto» y sumar varios para aproximar una curva.
- **Fórmulas con ficha:** [perceptrón multicapa](https://es.wikipedia.org/wiki/Perceptrón_multicapa), [teorema de aproximación universal](https://es.wikipedia.org/wiki/Teorema_de_aproximación_universal).

---

## Módulo ia-2.2 · Retropropagación: cómo aprende una red

### ia-2.2.1 · El grafo de cálculo y la regla de la cadena
*Cualquier cálculo, por largo que sea, se puede derivar pieza a pieza.*
- **Se explica:** descomponer una expresión en operaciones simples conectadas en un grafo; la derivada local de cada operación (suma, producto, potencia); recorrer el grafo hacia atrás multiplicando derivadas locales; qué pasa cuando un valor se usa en dos sitios (las contribuciones se suman).
- **Ejemplos prácticos:** derivar `f = (a·b + c)²` a mano siguiendo el grafo nodo a nodo; comprobar el resultado moviendo un poco cada entrada.
- **Python:** el mismo cálculo paso a paso con variables intermedias; verificación con derivadas numéricas.
- **Fórmulas con ficha:** [regla de la cadena](https://es.wikipedia.org/wiki/Regla_de_la_cadena) (repaso), [grafo de cálculo y diferenciación automática](https://es.wikipedia.org/wiki/Diferenciación_automática).

### ia-2.2.2 · Retropropagación a mano en una red pequeña
*El algoritmo central del aprendizaje profundo, con lápiz y papel.*
- **Se explica:** el plan en cuatro pasos (hacia delante, medir la pérdida, hacia atrás, actualizar); el error de cada capa obtenido a partir del error de la capa siguiente; el gradiente de cada peso como «error de la neurona por la entrada que le llegó»; la comprobación de gradientes como red de seguridad.
- **Ejemplos prácticos:** una red 2-2-1 con todos los números a la vista: se calcula cada gradiente, se actualizan los pesos una vez y se comprueba que la pérdida ha bajado.
- **Python:** el mismo ejemplo reproducido línea a línea; función de comprobación numérica de gradientes.
- **Fórmulas con ficha:** [retropropagación](https://es.wikipedia.org/wiki/Propagación_hacia_atrás).

### ia-2.2.3 · Construye tu propio motor de derivación automática
*Lo que hace PyTorch por dentro, en cien líneas.*
- **Se explica:** un objeto `Valor` que guarda un número, de qué operación salió y cómo repartir su gradiente; sobrecargar la suma y el producto; el orden correcto para recorrer el grafo hacia atrás (orden topológico); construir neuronas, capas y redes sobre esa pieza.
- **Ejemplos prácticos:** derivar automáticamente la expresión de la clase ia-2.2.1 y obtener los mismos números; entrenar una red diminuta para separar dos lunas entrelazadas.
- **Python:** el motor completo (clase `Valor`, `Neurona`, `Capa`, `Red`); bucle de entrenamiento; comparación de sus gradientes con los de PyTorch.
- **Fórmulas con ficha:** [ordenamiento topológico](https://es.wikipedia.org/wiki/Ordenamiento_topológico).

### ia-2.2.4 · Proyecto: una red hecha desde cero que reconoce dígitos
*Primer resultado «de verdad»: más del 95 % de acierto con código propio.*
- **Se explica:** el conjunto MNIST; pasar de bucles a operaciones con matrices para procesar un lote entero a la vez; la retropropagación en forma matricial; entrenamiento por minilotes; qué aprende cada neurona oculta.
- **Ejemplos prácticos:** entrenar una red 784-128-10; mirar los dígitos en los que falla y entender por qué; visualizar los pesos de la primera capa como imágenes.
- **Python:** red completa en NumPy (unas ochenta líneas): inicialización, propagación, softmax con entropía cruzada, retropropagación, actualización y evaluación.
- **Fórmulas con ficha:** [gradiente de softmax con entropía cruzada (en)](https://en.wikipedia.org/wiki/Softmax_function), [descenso de gradiente estocástico](https://es.wikipedia.org/wiki/Descenso_de_gradiente_estocástico).

---

## Módulo ia-2.3 · Entrenar bien

### ia-2.3.1 · Optimizadores: de SGD a Adam
*Formas más listas de bajar la cuesta.*
- **Se explica:** lote completo, un ejemplo o minilote, y por qué el ruido ayuda; el momento (inercia que suaviza el zigzag); RMSProp (un tamaño de paso distinto para cada parámetro); Adam como combinación de ambos; cuál usar por defecto.
- **Ejemplos prácticos:** una canica bajando por un valle estrecho y alargado, con y sin inercia; dos pasos de Adam calculados a mano.
- **Python:** los cuatro optimizadores programados desde cero; carrera entre ellos sobre una superficie difícil, con las trayectorias dibujadas.
- **Fórmulas con ficha:** [descenso de gradiente estocástico con momento, RMSProp y Adam (en)](https://en.wikipedia.org/wiki/Stochastic_gradient_descent), [media móvil exponencial](https://es.wikipedia.org/wiki/Media_móvil#Media_móvil_exponencial).

### ia-2.3.2 · Inicialización y gradientes que se desvanecen o explotan
*Por qué una red profunda puede no aprender nada, y cómo se evita.*
- **Se explica:** por qué no se pueden iniciar todos los pesos a cero (todas las neuronas aprenderían lo mismo); cómo la señal se apaga o se dispara al atravesar muchas capas; las inicializaciones de Xavier y de He; el mismo problema en los gradientes al ir hacia atrás; el recorte de gradientes.
- **Ejemplos prácticos:** multiplicar un número cincuenta veces por 0.9 y por 1.1; ver el histograma de las activaciones de cada capa en una red de diez capas con tres inicializaciones distintas.
- **Python:** experimento de activaciones y gradientes por capa; comparación de inicializaciones en el entrenamiento.
- **Fórmulas con ficha:** [problema de desvanecimiento del gradiente](https://es.wikipedia.org/wiki/Problema_de_desvanecimiento_de_gradiente), [inicialización de pesos (en)](https://en.wikipedia.org/wiki/Weight_initialization).

### ia-2.3.3 · Regularización en redes neuronales
*Técnicas para que la red generalice en lugar de memorizar.*
- **Se explica:** el sobreajuste en redes, que tienen capacidad de sobra para memorizar; el decaimiento de pesos; el *dropout* (apagar neuronas al azar durante el entrenamiento) y por qué funciona; la parada temprana; el aumento de datos.
- **Ejemplos prácticos:** una red grande entrenada con solo mil imágenes: 100 % de acierto en entrenamiento y mucho menos en validación; el mismo caso con cada técnica.
- **Python:** *dropout* programado desde cero (incluido el reescalado); parada temprana; aumento de datos sencillo (desplazar y girar dígitos).
- **Fórmulas con ficha:** [dropout (en)](https://en.wikipedia.org/wiki/Dilution_%28neural_networks%29), [parada temprana (en)](https://en.wikipedia.org/wiki/Early_stopping), [aumento de datos (en)](https://en.wikipedia.org/wiki/Data_augmentation).

### ia-2.3.4 · Normalización y calendario de la tasa de aprendizaje
*Dos ayudas que hacen el entrenamiento más rápido y más estable.*
- **Se explica:** por qué conviene que las activaciones mantengan una escala controlada; la normalización por lotes y la normalización por capas, y cuándo se usa cada una; por qué la tasa de aprendizaje no debería ser constante: calentamiento al principio y decaimiento después; cómo encontrar una buena tasa inicial.
- **Ejemplos prácticos:** normalizar a mano un lote de cuatro activaciones; entrenar la misma red con tasa fija y con calentamiento más decaimiento en coseno.
- **Python:** normalización por lotes desde cero (modos de entrenamiento y de evaluación); calendarios de tasa dibujados; barrido de tasas de aprendizaje.
- **Fórmulas con ficha:** [normalización por lotes (en)](https://en.wikipedia.org/wiki/Batch_normalization), [normalización por capas (en)](https://en.wikipedia.org/wiki/Normalization_%28machine_learning%29).

### ia-2.3.5 · Diagnóstico: leer las curvas y ajustar hiperparámetros
*Qué hacer cuando la red no aprende.*
- **Se explica:** un método ordenado de depuración: empezar por un modelo mínimo, comprobar que es capaz de memorizar un solo lote, mirar los datos tal como le llegan a la red, y cambiar una sola cosa cada vez; leer las curvas de pérdida (no baja, baja y rebota, se separa de la de validación); qué hiperparámetros importan más; búsqueda aleatoria frente a búsqueda en rejilla.
- **Ejemplos prácticos:** seis entrenamientos «enfermos» con su curva, para diagnosticar cada uno: tasa demasiado alta, tasa demasiado baja, etiquetas desordenadas, datos sin normalizar, sobreajuste y un error en el código.
- **Python:** reproducir y arreglar cada caso; búsqueda aleatoria de hiperparámetros con tabla de resultados.
- **Fórmulas con ficha:** ninguna. Para saber más: [optimización de hiperparámetros (en)](https://en.wikipedia.org/wiki/Hyperparameter_optimization).

---

## Módulo ia-2.4 · PyTorch: la herramienta profesional

### ia-2.4.1 · Tensores y derivación automática
*Lo mismo que NumPy y que el motor de la clase ia-2.2.3, pero industrial.*
- **Se explica:** el tensor como *array* que además recuerda cómo se calculó; equivalencias entre NumPy y PyTorch; `requires_grad`, `backward()` y `.grad`; por qué hay que poner los gradientes a cero en cada paso; cuándo desactivar el cálculo de gradientes.
- **Ejemplos prácticos:** repetir el grafo de la clase ia-2.2.1 y la regresión lineal de la clase ia-1.1.2, ahora sin escribir ninguna derivada.
- **Python:** `torch.tensor`, operaciones, `backward`, `torch.no_grad`, conversión desde y hacia NumPy.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [PyTorch](https://es.wikipedia.org/wiki/PyTorch), [tensor en aprendizaje automático (en)](https://en.wikipedia.org/wiki/Tensor_%28machine_learning%29).

### ia-2.4.2 · Modelos, datos y el bucle de entrenamiento
*El esqueleto que tendrán todos los programas del resto del curso.*
- **Se explica:** definir una red con `nn.Module`; las capas ya hechas (`nn.Linear`, activaciones); funciones de pérdida y optimizadores de la biblioteca; `Dataset` y `DataLoader` para servir los datos por lotes; las cinco líneas del paso de entrenamiento y qué hace cada una; el bucle de validación.
- **Ejemplos prácticos:** reescribir en PyTorch la red de dígitos de la clase ia-2.2.4 y comprobar que llega al mismo acierto con una tercera parte del código.
- **Python:** plantilla completa de entrenamiento y evaluación, comentada línea a línea, reutilizable en todo el curso.
- **Fórmulas con ficha:** ninguna nueva.

### ia-2.4.3 · GPU, guardar modelos y reproducibilidad
*Lo necesario para trabajar con comodidad en proyectos reales.*
- **Se explica:** qué es una GPU y por qué acelera las redes; mover modelo y datos a un dispositivo; guardar y cargar pesos; puntos de control para reanudar un entrenamiento; modos `train` y `eval`; fijar semillas; errores típicos de forma y de dispositivo.
- **Ejemplos prácticos:** cronometrar el mismo entrenamiento en CPU y, si la hay, en GPU; interrumpir un entrenamiento y reanudarlo desde el punto de control.
- **Python:** `device`, `.to()`, `state_dict`, `torch.save`, `torch.load`, función de semillas.
- **Fórmulas con ficha:** ninguna. Para saber más: [unidad de procesamiento gráfico](https://es.wikipedia.org/wiki/Unidad_de_procesamiento_gráfico).

### ia-2.4.4 · Proyecto: clasificador de prendas de ropa
*Un proyecto completo con todo lo aprendido en la fase.*
- **Se explica:** el conjunto Fashion-MNIST; fijar una línea base; mejorar por pasos aplicando lo visto en el módulo ia-2.3 (optimizador, inicialización, regularización, normalización, calendario de tasa); llevar un registro de experimentos; analizar los errores con la matriz de confusión.
- **Ejemplos prácticos:** de un 80 % de acierto inicial a cerca de un 90 % con un perceptrón multicapa bien entrenado; descubrir qué prendas se confunden entre sí.
- **Python:** proyecto completo sobre la plantilla de la clase ia-2.4.2, con tabla de experimentos e informe de resultados.
- **Fórmulas con ficha:** ninguna nueva.
