# Fase 5 · IA para juegos y aprendizaje por refuerzo

**Objetivo de la fase:** construir agentes que juegan. Primero con búsqueda (pensar jugadas por adelantado), después con aprendizaje por refuerzo (aprender de la experiencia, a base de premios y castigos) y por último combinando ambos con redes neuronales, como hicieron AlphaGo y AlphaZero.

**Al terminar** el estudiante ha programado un jugador imbatible de tres en raya, un buen jugador de Conecta 4, personajes con comportamiento creíble, agentes que aprenden solos a resolver entornos de control y una versión en miniatura de AlphaZero.

4 módulos · 16 clases. Los módulos ia-5.1 e ia-5.2 solo requieren la Fase 0. Los módulos ia-5.3 e ia-5.4 requieren la Fase 2 y el módulo ia-3.1.

---

## Módulo ia-5.1 · Búsqueda clásica en juegos

### ia-5.1.1 · Los juegos como árboles: el algoritmo minimax
*Jugar bien es imaginar lo que hará el rival.*
- **Se explica:** estado, jugada y resultado; el árbol de juego, con todas las partidas posibles; juegos de suma cero; minimax: yo elijo lo mejor para mí suponiendo que el rival elegirá lo peor para mí; el valor de una posición; por qué el tres en raya bien jugado siempre acaba en empate.
- **Ejemplos prácticos:** resolver a mano un árbol de dos niveles; un tres en raya contra el que es imposible ganar.
- **Python:** representación del tablero; generador de jugadas; minimax recursivo; partida contra el programa en la consola.
- **Fórmulas con ficha:** [minimax](https://es.wikipedia.org/wiki/Minimax), [árbol de juego](https://es.wikipedia.org/wiki/Árbol_de_juego), [juego de suma cero](https://es.wikipedia.org/wiki/Juego_de_suma_cero).

### ia-5.1.2 · Poda alfa-beta y funciones de evaluación
*Cómo buscar más hondo sin mirar todas las jugadas.*
- **Se explica:** el árbol crece tan rápido que no se puede recorrer entero; la poda alfa-beta: dejar de mirar una rama en cuanto se sabe que no se va a elegir; por qué da exactamente el mismo resultado que minimax; el límite de profundidad y la función de evaluación (puntuar una posición sin terminar la partida); ordenar las jugadas para podar más.
- **Ejemplos prácticos:** podar a mano un árbol pequeño marcando las ramas que se descartan; un jugador de Conecta 4 que ve seis jugadas por delante.
- **Python:** alfa-beta sobre Conecta 4; contador de posiciones visitadas con y sin poda; diseño y mejora de la función de evaluación.
- **Fórmulas con ficha:** [poda alfa-beta](https://es.wikipedia.org/wiki/Poda_alfa-beta), [función de evaluación (en)](https://en.wikipedia.org/wiki/Evaluation_function), [factor de ramificación (en)](https://en.wikipedia.org/wiki/Branching_factor).

### ia-5.1.3 · Búsqueda en árbol de Monte Carlo (MCTS)
*Valorar una jugada jugando muchas partidas al azar a partir de ella.*
- **Se explica:** qué hacer cuando no se sabe escribir una buena función de evaluación; estimar el valor de una posición con partidas aleatorias; las cuatro fases del algoritmo (selección, expansión, simulación y retropropagación del resultado); la fórmula que reparte las simulaciones entre lo prometedor y lo poco explorado.
- **Ejemplos prácticos:** estimar a mano el valor de dos jugadas con diez partidas simuladas cada una; un jugador de Conecta 4 que no sabe nada del juego salvo las reglas.
- **Python:** MCTS completo y genérico; torneo contra el jugador alfa-beta de la clase anterior con distintos presupuestos de simulaciones.
- **Fórmulas con ficha:** [árbol de búsqueda Monte Carlo](https://es.wikipedia.org/wiki/Árbol_de_búsqueda_Monte_Carlo), [método de Montecarlo](https://es.wikipedia.org/wiki/Método_de_Montecarlo).

### ia-5.1.4 · Personajes que parecen inteligentes: caminos y comportamiento
*La IA que llevan dentro la mayoría de los videojuegos.*
- **Se explica:** encontrar el camino más corto en un mapa con el algoritmo A*, y el papel de la heurística; las máquinas de estados finitos para organizar comportamientos (patrullar, perseguir, huir); los árboles de comportamiento como alternativa que escala mejor; por qué en un videojuego el objetivo es divertir y no ganar.
- **Ejemplos prácticos:** trazar a mano un camino con A* en una cuadrícula con obstáculos; un guardia que patrulla, persigue al jugador cuando lo ve y vuelve a su ronda cuando lo pierde.
- **Python:** A* en una cuadrícula con animación de las casillas exploradas; máquina de estados del guardia; el mismo comportamiento como árbol de comportamiento.
- **Fórmulas con ficha:** [algoritmo A*](https://es.wikipedia.org/wiki/Algoritmo_de_búsqueda_A*), [distancia Manhattan](https://es.wikipedia.org/wiki/Geometría_del_taxista), [autómata finito](https://es.wikipedia.org/wiki/Autómata_finito), [árbol de comportamiento (en)](https://en.wikipedia.org/wiki/Behavior_tree_%28artificial_intelligence,_robotics_and_control%29).

---

## Módulo ia-5.2 · Fundamentos del aprendizaje por refuerzo

### ia-5.2.1 · Aprender por prueba y error
*Nadie le dice al agente qué hacer: solo recibe premios y castigos.*
- **Se explica:** agente, entorno, estado, acción y recompensa; el bucle de interacción; el episodio; la recompensa acumulada con descuento (lo inmediato vale más que lo lejano); el proceso de decisión de Márkov; en qué se diferencia del aprendizaje supervisado de las fases anteriores.
- **Ejemplos prácticos:** adiestrar a un perro con premios; calcular a mano la recompensa acumulada de un episodio con distintos descuentos.
- **Python:** primer contacto con Gymnasium; un agente que actúa al azar en dos entornos; medir su recompensa media como línea base.
- **Fórmulas con ficha:** [aprendizaje por refuerzo](https://es.wikipedia.org/wiki/Aprendizaje_por_refuerzo), [proceso de decisión de Márkov](https://es.wikipedia.org/wiki/Proceso_de_decisión_de_Márkov).

### ia-5.2.2 · Valor, política y ecuación de Bellman
*Cuánto vale estar en cada situación.*
- **Se explica:** la política como regla de comportamiento; el valor de un estado y el valor de una acción; la ecuación de Bellman: el valor de hoy es la recompensa inmediata más el valor descontado de mañana; calcular todos los valores repitiendo esa relación cuando se conocen las reglas del entorno.
- **Ejemplos prácticos:** un mundo de cuadrícula de 4×4 con una meta y un pozo: tres rondas de cálculo de valores hechas a mano.
- **Python:** iteración de valores sobre la cuadrícula; mapa de valores y flechas de la mejor política.
- **Fórmulas con ficha:** [ecuación de Bellman](https://es.wikipedia.org/wiki/Ecuación_de_Bellman), [programación dinámica](https://es.wikipedia.org/wiki/Programación_dinámica).

### ia-5.2.3 · Q-learning: aprender sin conocer las reglas
*Rellenar, a base de experiencia, una tabla de «cuánto vale cada acción en cada estado».*
- **Se explica:** qué hacer cuando el agente no conoce las reglas del entorno y solo puede probar; la tabla Q; la actualización tras cada paso: corregir la estimación acercándola a «lo recibido más lo mejor que espero después»; la tasa de aprendizaje y el descuento; convergencia.
- **Ejemplos prácticos:** cinco actualizaciones de la tabla hechas a mano; un agente que aprende a cruzar un lago helado sin caer en los agujeros y otro que aprende a recoger y dejar pasajeros.
- **Python:** Q-learning tabular desde cero sobre dos entornos de Gymnasium; curva de recompensa; visualización de la tabla aprendida.
- **Fórmulas con ficha:** [Q-learning](https://es.wikipedia.org/wiki/Q-learning), [aprendizaje por diferencias temporales (en)](https://en.wikipedia.org/wiki/Temporal_difference_learning).

### ia-5.2.4 · Explorar o explotar
*¿Repito lo que ya sé que funciona o pruebo algo nuevo?*
- **Se explica:** el dilema en su versión más pura: varias máquinas tragaperras con premios desconocidos; las estrategias: voraz, ε-voraz (probar al azar de vez en cuando), reducir la exploración con el tiempo y dar un «bono de optimismo» a lo poco probado; cómo afecta la exploración al Q-learning de la clase anterior.
- **Ejemplos prácticos:** elegir restaurante: ¿el de siempre o uno nuevo?; simular mil tiradas con cada estrategia.
- **Python:** banco de pruebas de tragaperras; comparación de estrategias con curvas de recompensa y de «arrepentimiento»; Q-learning con distintos calendarios de exploración.
- **Fórmulas con ficha:** [bandido multibrazo](https://es.wikipedia.org/wiki/Bandido_multibrazo), [dilema de exploración y explotación (en)](https://en.wikipedia.org/wiki/Exploration%E2%80%93exploitation_dilemma).

---

## Módulo ia-5.3 · Aprendizaje por refuerzo profundo

### ia-5.3.1 · Redes Q profundas (DQN)
*Sustituir la tabla por una red neuronal.*
- **Se explica:** cuando hay demasiados estados para una tabla, una red aprende a estimar los valores; por qué hacerlo sin más es inestable; los dos remedios: la memoria de repetición (entrenar con experiencias pasadas elegidas al azar) y la red objetivo (una copia que cambia despacio); cómo este método aprendió a jugar a videojuegos clásicos a partir de la pantalla.
- **Ejemplos prácticos:** el equilibrio del palo sobre el carrito, ahora aprendido por refuerzo; comparar con la solución por neuroevolución de la clase ia-4.2.1.
- **Python:** DQN completo en PyTorch; curvas de recompensa con y sin cada uno de los dos remedios.
- **Fórmulas con ficha:** [aprendizaje Q profundo (en)](https://en.wikipedia.org/wiki/Q-learning#Deep_Q-learning), [aprendizaje por refuerzo profundo (en)](https://en.wikipedia.org/wiki/Deep_reinforcement_learning).

### ia-5.3.2 · Gradiente de política
*Aprender directamente qué hacer, sin pasar por los valores.*
- **Se explica:** una red que devuelve la probabilidad de cada acción; la idea central: hacer más probables las acciones que llevaron a buenas recompensas; el algoritmo REINFORCE; por qué sus estimaciones tienen tanto ruido; restar una línea base para reducirlo.
- **Ejemplos prácticos:** un cálculo a mano con un episodio de tres pasos: qué acciones se refuerzan y cuánto.
- **Python:** REINFORCE en PyTorch sobre el carrito; el mismo algoritmo con línea base; comparación de la variabilidad entre semillas.
- **Fórmulas con ficha:** [métodos de gradiente de política (en)](https://en.wikipedia.org/wiki/Policy_gradient_method).

### ia-5.3.3 · Actor-crítico y PPO
*El algoritmo de uso general más extendido.*
- **Se explica:** combinar las dos ideas: un actor que decide y un crítico que valora; la ventaja (cuánto mejor fue una acción de lo esperado); el problema de los pasos demasiado grandes, que estropean la política; PPO: limitar cuánto puede cambiar la política en cada actualización; sus hiperparámetros principales.
- **Ejemplos prácticos:** aterrizar un módulo lunar: de estrellarse siempre a posarse con suavidad.
- **Python:** actor-crítico sencillo; PPO completo en PyTorch sobre el entorno de aterrizaje (⏱ unos minutos en CPU); vídeo del agente antes y después.
- **Fórmulas con ficha:** [actor-crítico (en)](https://en.wikipedia.org/wiki/Actor-critic_algorithm), [optimización proximal de políticas, PPO (en)](https://en.wikipedia.org/wiki/Proximal_policy_optimization).

### ia-5.3.4 · Proyecto: un agente que aprende a jugar a la serpiente
*Diseñar el problema es más difícil que elegir el algoritmo.*
- **Se explica:** construir un entorno propio con la interfaz de Gymnasium; decidir qué ve el agente (observación) y qué se premia (recompensa); los comportamientos tramposos que provoca una recompensa mal diseñada; entrenar, medir y mejorar.
- **Ejemplos prácticos:** una serpiente que da vueltas eternamente para no morir, y cómo cambiar la recompensa para evitarlo; comparación entre una observación reducida y el tablero completo.
- **Python:** entorno de la serpiente; entrenamiento con DQN o con PPO; curvas, vídeos de partidas e informe.
- **Fórmulas con ficha:** ninguna nueva.

---

## Módulo ia-5.4 · Auto-juego y juegos complejos

### ia-5.4.1 · De AlphaGo a AlphaZero
*Búsqueda y aprendizaje, juntos.*
- **Se explica:** por qué el go resistió a los métodos del módulo ia-5.1; la combinación: una red que propone jugadas (política) y valora posiciones (valor), y una búsqueda en árbol guiada por ella; el auto-juego: el programa aprende jugando contra sí mismo y la búsqueda le sirve de profesor; el paso de AlphaGo (que partía de partidas humanas) a AlphaZero (que parte solo de las reglas).
- **Ejemplos prácticos:** seguir a mano una simulación de la búsqueda guiada por red en un árbol pequeño; línea de tiempo desde Deep Blue hasta AlphaZero.
- **Python:** modificar el MCTS de la clase ia-5.1.3 para que use probabilidades previas y un valor dados por una función, todavía sin red.
- **Fórmulas con ficha:** [AlphaGo](https://es.wikipedia.org/wiki/AlphaGo), [AlphaZero](https://es.wikipedia.org/wiki/AlphaZero).

### ia-5.4.2 · Proyecto: un AlphaZero en miniatura
*Aprender Conecta 4 sin más ayuda que las reglas.*
- **Se explica:** las tres piezas del sistema: la red con dos salidas, la búsqueda guiada y el bucle de auto-juego; qué se guarda de cada partida y con qué se entrena la red; cómo medir el progreso enfrentando versiones sucesivas.
- **Ejemplos prácticos:** el programa en tres en raya (aprende en un minuto) y en Conecta 4; partidas de la versión inicial contra la final.
- **Python:** red convolucional de política y valor en PyTorch; búsqueda guiada; generación de partidas; entrenamiento; torneo entre versiones y contra los jugadores del módulo ia-5.1 (⏱ GPU opcional, con los pesos ya entrenados disponibles).
- **Fórmulas con ficha:** [sistema de puntuación Elo](https://es.wikipedia.org/wiki/Sistema_de_puntuación_Elo).

### ia-5.4.3 · Información oculta y varios agentes
*Juegos en los que no se ve todo o hay más de un rival.*
- **Se explica:** por qué el póker es distinto del ajedrez: cartas ocultas y faroles; el equilibrio de Nash como estrategia que nadie puede explotar; aprender de los arrepentimientos acumulados; los juegos con muchos agentes que cooperan o compiten; hitos en póker y en videojuegos de estrategia.
- **Ejemplos prácticos:** piedra, papel o tijera: por qué la mejor estrategia es jugar al azar a partes iguales, y cómo se descubre sola; un póker simplificado de tres cartas.
- **Python:** ajuste por arrepentimiento en piedra, papel o tijera, convergiendo al equilibrio; minimización del arrepentimiento contrafactual en el póker de tres cartas.
- **Fórmulas con ficha:** [equilibrio de Nash](https://es.wikipedia.org/wiki/Equilibrio_de_Nash), [teoría de juegos](https://es.wikipedia.org/wiki/Teoría_de_juegos), [arrepentimiento en teoría de la decisión (en)](https://en.wikipedia.org/wiki/Regret_%28decision_theory%29), [póker de Kuhn (en)](https://en.wikipedia.org/wiki/Kuhn_poker).

### ia-5.4.4 · Juegos, evolución e IA generativa
*Las técnicas del curso reunidas dentro de un juego.*
- **Se explica:** la neuroevolución de la Fase 4 aplicada a agentes de juego, y cuándo conviene frente al refuerzo; la generación de contenido por procedimientos (niveles, mapas, objetos) con algoritmos clásicos y con evolución; los juegos como banco de pruebas de la IA; un anticipo de lo que viene: personajes que conversan usando un modelo de lenguaje, que se construyen en las Fases 6 y 7.
- **Ejemplos prácticos:** generar mazmorras jugables y comprobar con A* que tienen solución; evolucionar niveles hasta alcanzar una dificultad buscada.
- **Python:** generador de niveles con comprobación de que se pueden completar; evolución de niveles con el algoritmo genético de la clase ia-4.1.2, midiendo la dificultad con la longitud del camino que encuentra el A* de la clase ia-5.1.4.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [generación por procedimientos](https://es.wikipedia.org/wiki/Generación_por_procedimientos), [autómata celular](https://es.wikipedia.org/wiki/Autómata_celular).
