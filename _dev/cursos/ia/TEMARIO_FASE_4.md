# Fase 4 · Redes neuronales evolutivas (neuroevolución)

**Objetivo de la fase:** aprender a entrenar redes neuronales **sin gradientes**, imitando la evolución: una población de redes, las mejores se reproducen con pequeñas variaciones y, generación tras generación, aparece el comportamiento buscado. Se evoluciona primero solo los pesos y después también la forma de la red.

**Al terminar** el estudiante ha programado un algoritmo genético y una estrategia evolutiva, entiende y usa NEAT, sabe cuándo la evolución es mejor opción que el descenso de gradiente y ha construido un simulador donde unos coches aprenden a conducir solos.

3 módulos · 11 clases. Requiere el módulo ia-2.1 (qué es una red y cómo calcula su salida); para el proyecto conviene también ia-2.4.

---

## Módulo ia-4.1 · Algoritmos evolutivos

### ia-4.1.1 · La evolución como método de búsqueda
*Encontrar buenas soluciones probando, seleccionando y variando.*
- **Se explica:** las tres piezas de la evolución (variación, selección y herencia) convertidas en algoritmo; individuo, población, generación y función de aptitud; optimizar sin necesidad de derivadas; diferencia entre mejorar a un solo candidato (escalada de colina) y mantener una población; exploración frente a explotación.
- **Ejemplos prácticos:** hacer «evolucionar» una frase al azar hasta que coincide con una frase objetivo; contar cuántos intentos harían falta por puro azar y cuántos necesita la evolución.
- **Python:** el programa de la frase en veinte líneas; curva de la mejor aptitud por generación; comparación con la búsqueda aleatoria.
- **Fórmulas con ficha:** [algoritmo evolutivo](https://es.wikipedia.org/wiki/Algoritmo_evolutivo), [función de aptitud](https://es.wikipedia.org/wiki/Función_de_aptitud), [algoritmo de escalada de colina](https://es.wikipedia.org/wiki/Algoritmo_hill_climbing).

### ia-4.1.2 · El algoritmo genético, paso a paso
*El algoritmo evolutivo más conocido, con todas sus piezas.*
- **Se explica:** cómo codificar una solución como una lista de «genes»; selección por ruleta y por torneo; el cruce de dos padres; la mutación y su probabilidad; el elitismo (no perder nunca al mejor); la convergencia prematura y la diversidad.
- **Ejemplos prácticos:** el problema de la mochila (qué objetos llevar sin pasarse de peso) resuelto a mano durante dos generaciones con una población de cuatro; una ruta corta entre diez ciudades.
- **Python:** algoritmo genético genérico y reutilizable; aplicación a la mochila y al viajante; efecto de la probabilidad de mutación y del tamaño de la población.
- **Fórmulas con ficha:** [algoritmo genético](https://es.wikipedia.org/wiki/Algoritmo_genético), [selección por torneo (en)](https://en.wikipedia.org/wiki/Tournament_selection), [cruce (en)](https://en.wikipedia.org/wiki/Crossover_%28evolutionary_algorithm%29), [problema de la mochila](https://es.wikipedia.org/wiki/Problema_de_la_mochila).

### ia-4.1.3 · Estrategias evolutivas: evolucionar números reales
*La variante pensada para ajustar listas de números, como los pesos de una red.*
- **Se explica:** mutar sumando ruido gaussiano; los esquemas (1+1), (μ, λ) y (μ + λ); adaptar el tamaño de la mutación sobre la marcha; la idea de CMA-ES: aprender en qué direcciones conviene mutar; funciones de prueba con muchas trampas.
- **Ejemplos prácticos:** encontrar el mínimo de una función llena de valles falsos, donde el descenso de gradiente se queda atrapado.
- **Python:** estrategias (1+1) y (μ, λ) desde cero; visualización de la población moviéndose sobre el mapa de la función; comparación con descenso de gradiente desde el mismo punto.
- **Fórmulas con ficha:** [estrategia evolutiva](https://es.wikipedia.org/wiki/Estrategia_evolutiva), [CMA-ES (en)](https://en.wikipedia.org/wiki/CMA-ES), [función de Rastrigin (en)](https://en.wikipedia.org/wiki/Rastrigin_function).

### ia-4.1.4 · ¿Evolución o gradiente? Cuándo usar cada uno
*Dos formas de optimizar con ventajas opuestas.*
- **Se explica:** qué necesita cada método (el gradiente exige poder derivar; la evolución solo necesita poder evaluar); problemas no derivables, recompensas escasas o engañosas; coste en número de evaluaciones; facilidad para repartir el trabajo entre muchos procesadores; combinaciones de ambos.
- **Ejemplos prácticos:** el mismo problema de ajuste resuelto con los dos métodos, contando evaluaciones; un problema con una función a saltos, donde el gradiente vale cero en casi todas partes.
- **Python:** experimento comparativo con tabla de resultados (calidad, evaluaciones y tiempo).
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [optimización sin derivadas (en)](https://en.wikipedia.org/wiki/Derivative-free_optimization).

---

## Módulo ia-4.2 · Evolucionar redes neuronales

### ia-4.2.1 · Evolucionar los pesos de una red fija
*Entrenar una red sin retropropagación.*
- **Se explica:** aplanar todos los pesos de una red en un solo vector de genes; evaluar la aptitud haciendo actuar a la red; el bucle completo de neuroevolución; por qué encaja tan bien con problemas de control, donde no hay una «respuesta correcta» por cada paso.
- **Ejemplos prácticos:** aprender el XOR sin derivadas; mantener en equilibrio un palo sobre un carrito (CartPole).
- **Python:** red pequeña con NumPy más el algoritmo genético de la clase ia-4.1.2; resolución de XOR y de CartPole; ver actuar al mejor individuo de cada generación.
- **Fórmulas con ficha:** [neuroevolución](https://es.wikipedia.org/wiki/Neuroevolución).

### ia-4.2.2 · NEAT (I): evolucionar también la forma de la red
*Empezar con redes mínimas y dejar que crezcan solo si hace falta.*
- **Se explica:** por qué elegir la arquitectura a mano es una limitación; el genoma de NEAT: genes de nodo y genes de conexión; las dos mutaciones estructurales (añadir una conexión y añadir un nodo partiendo una conexión); los números de innovación, que permiten alinear y cruzar dos redes de formas distintas.
- **Ejemplos prácticos:** dibujar una red a partir de su genoma; aplicar a mano una mutación de cada tipo; cruzar dos genomas pequeños alineando sus genes.
- **Python:** estructuras de datos del genoma; las dos mutaciones y el cruce; función que dibuja la red.
- **Fórmulas con ficha:** [NEAT, neuroevolución de topologías aumentadas (en)](https://en.wikipedia.org/wiki/Neuroevolution_of_augmenting_topologies).

### ia-4.2.3 · NEAT (II): especies y práctica con neat-python
*Proteger las ideas nuevas el tiempo suficiente para que maduren.*
- **Se explica:** por qué una estructura nueva suele rendir peor al principio y desaparecería; agrupar las redes en especies según su distancia de compatibilidad; repartir la aptitud dentro de cada especie; los parámetros principales de la biblioteca y cómo leer sus informes.
- **Ejemplos prácticos:** NEAT descubriendo por sí mismo la neurona oculta que necesita el XOR; equilibrar el palo del CartPole.
- **Python:** archivo de configuración de `neat-python` explicado línea a línea; ejecución, gráficas de aptitud y de especies; dibujo de la red ganadora.
- **Fórmulas con ficha:** [especiación en algoritmos genéticos (en)](https://en.wikipedia.org/wiki/Speciation_%28genetic_algorithm%29).

### ia-4.2.4 · Codificaciones indirectas: CPPN e HyperNEAT
*Un genoma pequeño que describe una red grande.*
- **Se explica:** en biología el ADN no enumera cada conexión del cerebro, describe cómo construirlo; las redes productoras de patrones (CPPN), que generan dibujos con simetrías y repeticiones; HyperNEAT: usar una de estas redes para «pintar» los pesos de otra red mucho mayor a partir de la posición de sus neuronas.
- **Ejemplos prácticos:** generar imágenes abstractas con una red productora de patrones y criarlas eligiendo las que más gustan.
- **Python:** red productora de patrones que pinta imágenes; evolución interactiva de imágenes; ejemplo pequeño de pesos generados por posición.
- **Fórmulas con ficha:** [red productora de patrones composicionales (en)](https://en.wikipedia.org/wiki/Compositional_pattern-producing_network), [HyperNEAT (en)](https://en.wikipedia.org/wiki/HyperNEAT).

### ia-4.2.5 · Neuroevolución moderna: gran escala, novedad y diversidad
*Las ideas actuales del campo.*
- **Se explica:** estrategias evolutivas a gran escala como alternativa al aprendizaje por refuerzo, y cómo estiman una dirección de mejora a partir de perturbaciones al azar; los objetivos engañosos; la búsqueda de novedad (premiar lo distinto en lugar de lo mejor); los algoritmos de calidad y diversidad, como MAP-Elites, que devuelven un catálogo de soluciones buenas y diferentes.
- **Ejemplos prácticos:** un laberinto con un callejón sin salida muy cerca de la meta: buscar «acercarse a la meta» fracasa y buscar novedad lo resuelve.
- **Python:** estrategia evolutiva con estimación de la dirección de mejora; búsqueda de novedad en el laberinto; MAP-Elites sobre un problema sencillo, con su mapa de soluciones.
- **Fórmulas con ficha:** [estrategias evolutivas naturales (en)](https://en.wikipedia.org/wiki/Natural_evolution_strategy), [computación evolutiva](https://es.wikipedia.org/wiki/Computación_evolutiva).

---

## Módulo ia-4.3 · Proyecto: coches que aprenden a conducir

### ia-4.3.1 · Proyecto (I): el simulador, los sensores y el cerebro
*Preparar el mundo en el que va a ocurrir la evolución.*
- **Se explica:** diseñar un simulador sencillo: pista en 2D, física mínima del coche y detección de choques; los sensores de distancia como entradas de la red; las salidas (girar y acelerar); diseñar la función de aptitud y los comportamientos tramposos que aparecen cuando está mal planteada.
- **Ejemplos prácticos:** conducir el coche a mano con el teclado para comprobar el simulador; tres funciones de aptitud distintas y el comportamiento que produce cada una (por ejemplo, coches que giran en círculos para «recorrer distancia»).
- **Python:** simulador completo con NumPy y animación con Matplotlib; cálculo de sensores por lanzamiento de rayos; red controladora.
- **Fórmulas con ficha:** [intersección de dos rectas](https://es.wikipedia.org/wiki/Intersección_de_dos_rectas), [trazado de rayos (*ray casting*)](https://es.wikipedia.org/wiki/Ray_casting).

### ia-4.3.2 · Proyecto (II): evolucionar, visualizar y analizar
*Ver aparecer la conducción generación a generación.*
- **Se explica:** ejecutar la evolución con pesos fijos y con NEAT; guardar al mejor de cada generación; leer las curvas de aptitud; comprobar si lo aprendido sirve en una pista nueva (generalización) y cómo mejorarla entrenando en varias pistas; mirar dentro de la red ganadora para entender qué hace.
- **Ejemplos prácticos:** vídeo de la generación 1, la 10 y la 50; el mismo coche en una pista que nunca ha visto.
- **Python:** bucle evolutivo sobre el simulador; reproducción animada de los mejores; comparación entre pesos fijos y NEAT; informe final.
- **Fórmulas con ficha:** ninguna nueva.
