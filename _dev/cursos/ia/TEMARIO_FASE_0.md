# Fase 0 · Punto de partida: Python, matemáticas mínimas y primer contacto con la IA

**Objetivo de la fase:** que una persona que nunca ha programado ni ha visto una derivada pueda escribir código Python con NumPy, entender las cuatro ideas matemáticas que sostienen todo el curso y entrenar y evaluar su primer modelo.

**Al terminar** el estudiante tiene su entorno de trabajo montado, lee y escribe programas cortos, sabe qué es un vector, una matriz, un gradiente y una probabilidad, y ha construido un clasificador sencillo desde cero.

3 módulos · 13 clases. La ficha de cada clase se explica en [`ESTRUCTURA_DE_CLASE.md`](ESTRUCTURA_DE_CLASE.md).

---

## Módulo ia-0.1 · Python para IA

Lo justo de programación para seguir el curso. No es un curso de Python: cada cosa se aprende porque se va a usar.

### ia-0.1.1 · Tu laboratorio: instalar Python y ejecutar tu primer programa
*Montar el entorno de trabajo y perderle el miedo a la pantalla de código.*
- **Se explica:** qué es un programa y qué hace el intérprete de Python; instalación; qué es un entorno virtual y por qué se usa; el cuaderno Jupyter como libreta de experimentos; cómo están organizados los bloques de código en este curso; cómo leer un mensaje de error.
- **Ejemplos prácticos:** usar Python como calculadora; un programa que convierte grados Celsius a Fahrenheit; provocar tres errores típicos a propósito y arreglarlos.
- **Python:** `print`, variables, números y textos, operaciones aritméticas, comentarios, lectura de un *traceback*.
- **Fórmulas con ficha:** ninguna.

### ia-0.1.2 · Python esencial: listas, bucles, condiciones y funciones
*Las piezas con las que se escribe cualquier programa del curso.*
- **Se explica:** listas y diccionarios como contenedores de datos; repetir con `for`; decidir con `if`; empaquetar pasos en una función; importar bibliotecas.
- **Ejemplos prácticos:** la nota media de una clase; contar cuántas veces aparece cada palabra en un texto (un anticipo de los modelos de lenguaje); una función que decide «aprobado o suspenso» según un umbral (un anticipo de los clasificadores).
- **Python:** listas, diccionarios, `for`, `if`/`else`, `def`, `return`, `import`, comprensión de listas.
- **Fórmulas con ficha:** ninguna.

### ia-0.1.3 · NumPy: vectores y matrices en código
*La herramienta con la que se hacen todos los cálculos de IA.*
- **Se explica:** qué es un *array*; su forma (`shape`) y por qué importa tanto; operaciones elemento a elemento; difusión (*broadcasting*); seleccionar filas, columnas y trozos; por qué «vectorizar» es cientos de veces más rápido que un bucle.
- **Ejemplos prácticos:** una imagen en blanco y negro como tabla de números entre 0 y 255; una tabla de alumnos por asignaturas; cronometrar la misma suma hecha con un bucle y con NumPy.
- **Python:** `np.array`, `shape`, `reshape`, indexado y rebanado, `sum`/`mean` por ejes, números aleatorios con semilla.
- **Fórmulas con ficha:** ninguna.

### ia-0.1.4 · Ver los datos: tablas con pandas y gráficas con Matplotlib
*Antes de entrenar nada, hay que mirar los datos.*
- **Se explica:** qué es un archivo CSV; cargar una tabla; resumirla (mínimo, máximo, media); los tres gráficos básicos (dispersión, línea, histograma) y qué pregunta responde cada uno.
- **Ejemplos prácticos:** explorar el conjunto de flores Iris: ¿qué medida separa mejor las especies?; descubrir un dato erróneo en una tabla de precios de pisos gracias a una gráfica.
- **Python:** `pd.read_csv`, `describe`, selección de columnas, `plt.scatter`, `plt.plot`, `plt.hist`, títulos y ejes.
- **Fórmulas con ficha:** ninguna.

---

## Módulo ia-0.2 · Las matemáticas que usaremos

Cuatro ideas, explicadas desde cero y siempre acompañadas de código: vectores y matrices, funciones, derivadas y probabilidad.

### ia-0.2.1 · Vectores y matrices: listas de números con significado
*Los datos y los modelos son tablas de números; aquí se aprende a operar con ellas.*
- **Se explica:** un vector como lista ordenada de números (las medidas de una flor, los píxeles de una imagen); su longitud; el producto escalar como medida de «cuánto se parecen» dos vectores; una matriz como tabla; multiplicar una matriz por un vector; por qué una capa de una red neuronal es exactamente esa multiplicación.
- **Ejemplos prácticos:** calcular el precio de la compra como producto escalar de cantidades y precios; comparar los gustos de dos personas con el producto escalar de sus valoraciones; aplicar una matriz a un punto para girarlo.
- **Python:** `np.dot`, operador `@`, `np.linalg.norm`, transpuesta, comprobación de formas.
- **Fórmulas con ficha:** [producto escalar](https://es.wikipedia.org/wiki/Producto_escalar), [norma de un vector](https://es.wikipedia.org/wiki/Norma_vectorial), [multiplicación de matrices](https://es.wikipedia.org/wiki/Multiplicación_de_matrices).

### ia-0.2.2 · Funciones, exponenciales y logaritmos
*Un modelo es una función; estas son las que más aparecen.*
- **Se explica:** una función como máquina que transforma una entrada en una salida; funciones lineales y no lineales; leer una gráfica; la exponencial como crecimiento que se multiplica; el logaritmo como su operación inversa; por qué el logaritmo convierte multiplicaciones en sumas y por qué eso salva los cálculos con probabilidades muy pequeñas.
- **Ejemplos prácticos:** el interés compuesto; multiplicar cien probabilidades pequeñas hasta que el ordenador devuelve cero, y arreglarlo sumando logaritmos.
- **Python:** definir funciones matemáticas, `np.exp`, `np.log`, dibujar funciones con Matplotlib.
- **Fórmulas con ficha:** [función lineal](https://es.wikipedia.org/wiki/Función_lineal), [función exponencial](https://es.wikipedia.org/wiki/Función_exponencial), [logaritmo](https://es.wikipedia.org/wiki/Logaritmo).

### ia-0.2.3 · La derivada: cuánto cambia la salida si muevo un poco la entrada
*La idea que permite a un modelo saber hacia dónde mejorar.*
- **Se explica:** la pendiente de una recta; la pendiente de una curva en un punto; la derivada como «sensibilidad»; calcularla de forma aproximada con dos puntos muy cercanos; qué significa que valga cero (cimas y valles); las pocas reglas de derivación que usa el curso.
- **Ejemplos prácticos:** la velocidad como derivada de la posición; encontrar el fondo de un valle siguiendo el signo de la pendiente, sin ver la curva entera.
- **Python:** derivada numérica por diferencias finitas; compararla con la derivada exacta; dibujar la recta tangente.
- **Fórmulas con ficha:** [pendiente de una recta](https://es.wikipedia.org/wiki/Pendiente_%28matemáticas%29), [derivada](https://es.wikipedia.org/wiki/Derivada), [diferencias finitas](https://es.wikipedia.org/wiki/Diferencia_finita).

### ia-0.2.4 · Varias variables: derivadas parciales, gradiente y regla de la cadena
*Un modelo tiene miles de ajustes; el gradiente dice cómo mover todos a la vez.*
- **Se explica:** funciones con varias entradas vistas como un paisaje con montañas y valles; la derivada parcial (mover una sola entrada y dejar quietas las demás); el gradiente como la flecha que apunta cuesta arriba; la regla de la cadena para funciones encadenadas, que es el corazón de la retropropagación.
- **Ejemplos prácticos:** el gradiente de un terreno en un mapa de curvas de nivel; una cadena de dos engranajes: si el primero gira el doble y el segundo el triple, el efecto total es seis veces.
- **Python:** gradiente numérico de una función de dos variables; dibujo de curvas de nivel con las flechas del gradiente.
- **Fórmulas con ficha:** [derivada parcial](https://es.wikipedia.org/wiki/Derivada_parcial), [gradiente](https://es.wikipedia.org/wiki/Gradiente), [regla de la cadena](https://es.wikipedia.org/wiki/Regla_de_la_cadena).

### ia-0.2.5 · Probabilidad y estadística mínimas
*Los modelos no dan certezas, dan probabilidades.*
- **Se explica:** probabilidad como proporción a largo plazo; probabilidad condicionada; el teorema de Bayes con un ejemplo médico; media, varianza y desviación típica; qué es una distribución; la distribución normal; qué significa «muestrear».
- **Ejemplos prácticos:** simular mil tiradas de un dado y ver cómo se estabilizan las proporciones; un test médico con un 99 % de acierto que, aun así, se equivoca en la mayoría de sus positivos; las alturas de una población como campana.
- **Python:** `np.random` con semilla, simulaciones, `mean`, `var`, `std`, histogramas.
- **Fórmulas con ficha:** [probabilidad condicionada](https://es.wikipedia.org/wiki/Probabilidad_condicionada), [teorema de Bayes](https://es.wikipedia.org/wiki/Teorema_de_Bayes), [media aritmética](https://es.wikipedia.org/wiki/Media_aritmética), [varianza](https://es.wikipedia.org/wiki/Varianza), [desviación típica](https://es.wikipedia.org/wiki/Desviación_típica), [distribución normal](https://es.wikipedia.org/wiki/Distribución_normal).

---

## Módulo ia-0.3 · Primer contacto con la IA

Qué es aprender de los datos, con un primer modelo completo construido a mano.

### ia-0.3.1 · Qué es (y qué no es) la inteligencia artificial
*El mapa del territorio antes de empezar a caminar.*
- **Se explica:** programar reglas frente a aprender de ejemplos; inteligencia artificial, aprendizaje automático y aprendizaje profundo, uno dentro del otro; los cuatro modos de aprender (supervisado, no supervisado, por refuerzo y autosupervisado), cada uno con un ejemplo; una historia breve: el perceptrón (1958), los «inviernos», el salto de 2012 con las redes profundas, el Transformer (2017) y los LLM; qué pueden y qué no pueden hacer los sistemas actuales; el mapa de este curso.
- **Ejemplos prácticos:** un filtro de spam escrito con reglas a mano frente a uno que aprende de correos etiquetados: cuál se rompe antes y por qué.
- **Python:** el filtro de reglas en diez líneas y un contador de palabras que «aprende» de ejemplos, para comparar.
- **Fórmulas con ficha:** ninguna. Para saber más: [inteligencia artificial](https://es.wikipedia.org/wiki/Inteligencia_artificial), [aprendizaje automático](https://es.wikipedia.org/wiki/Aprendizaje_automático), [aprendizaje profundo](https://es.wikipedia.org/wiki/Aprendizaje_profundo).

### ia-0.3.2 · Los datos: la materia prima
*Un modelo solo puede ser tan bueno como los datos de los que aprende.*
- **Se explica:** ejemplo, característica y etiqueta; por qué se separan los datos en entrenamiento, validación y prueba; la fuga de datos (hacer trampa sin querer); poner las características en la misma escala; datos desequilibrados.
- **Ejemplos prácticos:** un alumno que memoriza las respuestas del examen frente a uno que entiende: la diferencia entre acertar en entrenamiento y acertar en prueba; qué pasa cuando una característica se mide en metros y otra en milímetros.
- **Python:** barajar y partir un conjunto de datos a mano; normalizar restando la media y dividiendo por la desviación típica.
- **Fórmulas con ficha:** [normalización (unidad tipificada)](https://es.wikipedia.org/wiki/Unidad_tipificada).

### ia-0.3.3 · Tu primer modelo: los k vecinos más cercanos, desde cero
*Clasificar algo nuevo mirando a qué se parece.*
- **Se explica:** la idea de «dime con quién andas»; medir el parecido con la distancia entre dos puntos; votar entre los k vecinos; la frontera de decisión; cómo cambia el resultado con k pequeño y con k grande.
- **Ejemplos prácticos:** clasificar una flor Iris nueva a partir de dos medidas; clasificar a mano tres puntos sobre un dibujo antes de programarlo.
- **Python:** implementación completa en unas veinte líneas con NumPy; dibujo de la frontera de decisión para varios valores de k; comprobación con scikit-learn.
- **Fórmulas con ficha:** [distancia euclidiana](https://es.wikipedia.org/wiki/Distancia_euclidiana), [k vecinos más próximos](https://es.wikipedia.org/wiki/K_vecinos_más_próximos).

### ia-0.3.4 · ¿Funciona? Cómo se mide un modelo
*Acertar el 95 % puede ser un resultado pésimo.*
- **Se explica:** exactitud y cuándo engaña; la matriz de confusión; precisión y exhaustividad; el valor F1; compararse siempre con una línea base tonta; primera mirada al sobreajuste y al subajuste con las curvas de entrenamiento y validación.
- **Ejemplos prácticos:** un detector de una enfermedad rara que dice siempre «sano» y acierta el 99 %; elegir entre dos filtros de spam según qué error cuesta más.
- **Python:** calcular las cuatro métricas a mano a partir de las predicciones del modelo de la clase anterior; barrer k y dibujar el acierto en entrenamiento y en validación.
- **Fórmulas con ficha:** [matriz de confusión](https://es.wikipedia.org/wiki/Matriz_de_confusión), [precisión y exhaustividad](https://es.wikipedia.org/wiki/Precisión_y_exhaustividad), [valor F1](https://es.wikipedia.org/wiki/Valor-F), [sobreajuste](https://es.wikipedia.org/wiki/Sobreajuste).
