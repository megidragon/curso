# Encargos de la Fase 5 del curso de IA

Cada autor escribe un módulo completo siguiendo `_dev/cursos/ia/GUIA_DE_AUTOR_IA.md`. El temario de cada clase está en `_dev/cursos/ia/TEMARIO_FASE_5.md`.

Notas comunes:
- La plantilla (`_dev/cursos/ia/plantilla/`) usa como ejemplo el id `ia-0.1.1`. Cópiala y cambia id, rutas (`public/ia/fase5/…`) y contenido.
- **Qué sabe el lector.** Los módulos ia-5.1 e ia-5.2 solo requieren la Fase 0 (Python, NumPy, Matplotlib, probabilidad básica, `public/ia/fase0/`). Los módulos ia-5.3 e ia-5.4 requieren además la Fase 2 (perceptrón multicapa, retropropagación, optimizadores, PyTorch: ia-2.4.1 a ia-2.4.4) y las redes convolucionales de ia-3.1 (`public/ia/fase2/`, `public/ia/fase3/`). Lo que uses de ahí, recuérdalo en una línea y enlaza la clase. Para saber cómo se explicó algo, busca con Grep en esa página; no la leas entera. Las fórmulas que ya tienen ficha en fases anteriores no se repiten (Grep de `ficha-formula` y del nombre en `public/ia/fase*/`).
- **La Fase 4 (neuroevolución) aún no está escrita.** Puedes enlazar sus clases por su ruta (`../fase4/4-1-2.html`), pero no afirmes nada de su contenido ni de sus resultados. Lo que el temario toma de ella (la comparación de ia-5.3.1, el algoritmo genético de ia-5.4.4) se programa o se explica dentro de tu clase.
- **Entorno:** además de lo de siempre, Gymnasium 1.2.2 con Box2D (`LunarLander-v3`) y pygame (para `render_mode='rgb_array'`). PyTorch 2.11 solo CPU. Semillas fijas en todo: `np.random.default_rng`, `torch.manual_seed`, `env.reset(seed=…)` y `env.action_space.seed(…)`. Si una salida cambia entre dos ejecuciones de `--comprobar`, fija lo que falte o imprime menos decimales.
- **«Vídeos» del agente:** no hay vídeo en la página. Enséñalo con una figura de Matplotlib con varios fotogramas de `env.render()` (modo `rgb_array`) en fila, o con gráficas de la trayectoria; el movimiento, si lo quieres, va en un laboratorio en JavaScript.
- **Jugar contra el programa:** `input()` no se puede usar en un bloque. El juego interactivo va en un laboratorio (JavaScript en la página); en Python, partidas programa contra programa o con jugadas fijadas.
- **Tiempo:** cada clase entera se ejecuta en menos de 4 minutos en CPU. **El resultado real manda:** si un agente no aprende tanto como sugiere el temario en ese tiempo (PPO en `LunarLander-v3`, AlphaZero en Conecta 4), se muestra lo que da, se explica qué haría falta y se citan de una fuente las cifras de referencia. No hay pesos ya entrenados que ofrecer: no los menciones.
- Los hitos históricos (Deep Blue, TD-Gammon, DQN en Atari, AlphaGo, AlphaZero, Libratus, Pluribus, AlphaStar, OpenAI Five…) solo con fuentes abiertas: artículos originales (arXiv, Nature cuando sea accesible) o páginas de sus autores. Fechas y cifras, exactamente como en la fuente.
- Los entornos Atari no están instalados: se citan, no se ejecutan.
- Cuatro autores trabajan a la vez, uno por módulo. Toca solo los archivos de tus clases. Para enlazar una clase de otro módulo de esta fase usa su ruta (`5-1-3.html`) aunque aún no exista. Cada `.py` es independiente: no puede importar código de otra clase; si reutilizas el MCTS o el Conecta 4 de otra clase, cópialo en tu `.py` y dilo. No ejecutes `publicar.mjs`.

## Módulo ia-5.1 · Búsqueda clásica en juegos (ia-5.1.1 a ia-5.1.4)

- **ia-5.1.1.** Que el tres en raya bien jugado acaba en empate se demuestra con el propio minimax (valor de la posición inicial), además de citarlo. Laboratorio: jugar contra el minimax.
- **ia-5.1.2.** Los recuentos de posiciones con y sin poda salen del código. El jugador de Conecta 4 debe caber en el tiempo: la profundidad que uses es la que quepa (dila).
- **ia-5.1.3.** El torneo MCTS contra alfa-beta, con pocas partidas y presupuestos pequeños; los porcentajes son los reales. La fórmula UCT/UCB1 se cita del artículo de Kocsis y Szepesvári o de una fuente equivalente abierta.
- **ia-5.1.4.** A*, la máquina de estados y el árbol de comportamiento son código propio. La afirmación sobre el uso de estas técnicas en videojuegos concretos, solo con fuente.

## Módulo ia-5.2 · Fundamentos del aprendizaje por refuerzo (ia-5.2.1 a ia-5.2.4)

- Cada entorno de Gymnasium que uses (`CartPole-v1`, `FrozenLake-v1`, `Taxi-v3`…) se cita de su página en `gymnasium.farama.org`: observación, acciones, recompensas y fin del episodio, como dice la documentación.
- **ia-5.2.2.** La cuadrícula 4×4 con meta y pozo es propia (dila inventada); los valores de las tres rondas a mano salen del código.
- **ia-5.2.3.** `FrozenLake-v1` (di si usas la versión resbaladiza o no) y `Taxi-v3`.
- **ia-5.2.4.** El banco de tragaperras es propio, con semilla.

## Módulo ia-5.3 · Aprendizaje por refuerzo profundo (ia-5.3.1 a ia-5.3.4)

- Algoritmos programados en PyTorch dentro de la clase (no hay bibliotecas de RL instaladas). Los artículos de DQN, REINFORCE, actor-crítico y PPO se citan desde arXiv o su fuente abierta; los hiperparámetros «típicos», de la fuente que cites.
- **ia-5.3.1.** Las curvas «con y sin cada remedio» con pocas semillas y episodios: las que quepan en el tiempo. La comparación con la neuroevolución (ia-4.2.1) es solo un enlace y una frase, sin cifras.
- **ia-5.3.3.** `LunarLander-v3`: el umbral de «resuelto» (200 puntos) se cita de la documentación de Gymnasium. Si PPO no llega en el tiempo, se muestra hasta dónde llega.
- **ia-5.3.4.** El entorno de la serpiente es propio, con la interfaz `gymnasium.Env` (cita la documentación de cómo crear un entorno). El comportamiento tramposo («dar vueltas eternamente») se provoca de verdad o no se afirma.

## Módulo ia-5.4 · Auto-juego y juegos complejos (ia-5.4.1 a ia-5.4.4)

- **ia-5.4.1.** La línea de tiempo, con una fuente por hito. La fórmula PUCT, del artículo de AlphaZero o AlphaGo Zero.
- **ia-5.4.2.** Primero tres en raya (que aprenda de verdad en el tiempo de la clase); después Conecta 4 con el presupuesto que quepa, enseñando el resultado real del torneo. El Elo se calcula con su fórmula a partir de los resultados del torneo.
- **ia-5.4.3.** Piedra, papel o tijera y el póker de Kuhn en NumPy. El valor del juego de Kuhn y su equilibrio se citan de una fuente y se comparan con lo que da el código.
- **ia-5.4.4.** El algoritmo genético y el A* se programan (compactos) en la clase. La mención de personajes con modelos de lenguaje es un anticipo con enlace a la Fase 6, sin código.
