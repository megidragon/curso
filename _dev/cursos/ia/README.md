# Curso «Redes neuronales e inteligencia artificial: de la neurona al LLM»

Diseño del curso: qué se enseña, cómo se divide y cómo es cada clase. Esta serie de documentos describe el contenido; no planifica su desarrollo.

## Documentos de la serie

| Documento | Contenido |
|---|---|
| `README.md` (este) | Visión general: para quién es, qué se aprende, mapa de fases, rutas y herramientas |
| [`ESTRUCTURA_DE_CLASE.md`](ESTRUCTURA_DE_CLASE.md) | Plantilla de una clase, ficha de fórmula con enlace a Wikipedia y convenciones del código Python |
| [`TEMARIO_FASE_0.md`](TEMARIO_FASE_0.md) | Punto de partida: Python, matemáticas mínimas y primer contacto con la IA |
| [`TEMARIO_FASE_1.md`](TEMARIO_FASE_1.md) | Aprendizaje automático clásico |
| [`TEMARIO_FASE_2.md`](TEMARIO_FASE_2.md) | Redes neuronales desde cero |
| [`TEMARIO_FASE_3.md`](TEMARIO_FASE_3.md) | Tipos de redes neuronales |
| [`TEMARIO_FASE_4.md`](TEMARIO_FASE_4.md) | Redes neuronales evolutivas (neuroevolución) |
| [`TEMARIO_FASE_5.md`](TEMARIO_FASE_5.md) | IA para juegos y aprendizaje por refuerzo |
| [`TEMARIO_FASE_6.md`](TEMARIO_FASE_6.md) | Modelos de lenguaje: del texto a tu propio LM |
| [`TEMARIO_FASE_7.md`](TEMARIO_FASE_7.md) | Del LM al LLM: escalar, adaptar y usar modelos grandes |
| [`TEMARIO_FASE_8.md`](TEMARIO_FASE_8.md) | IA en el mundo real: ingeniería, seguridad y proyecto final |

## Para quién es

Para una persona **sin experiencia previa en el desarrollo de IA** que tiene matemáticas básicas: operar con números y fracciones, despejar una ecuación sencilla y leer una gráfica. No se supone que sepa programar, ni cálculo, ni álgebra lineal: la Fase 0 enseña el Python y las matemáticas que hacen falta, y cada clase vuelve a explicar lo que usa.

Quien ya programe en Python puede saltarse el módulo ia-0.1. Quien haya hecho el curso de Física de la plataforma tiene cubierto el módulo ia-0.2.

## Qué sabrá hacer al terminar

- Explicar con sus palabras cómo aprende una red neuronal y programar una desde cero, sin bibliotecas de IA.
- Entrenar y depurar redes con PyTorch: imágenes, secuencias, modelos generativos.
- Evolucionar redes neuronales sin gradientes (algoritmos genéticos, NEAT) y saber cuándo conviene.
- Programar agentes que juegan: búsqueda (minimax, MCTS), aprendizaje por refuerzo y auto-juego al estilo AlphaZero.
- Construir y entrenar un **modelo de lenguaje pequeño (LM)** tipo GPT de principio a fin, y entender qué cambia al escalarlo hasta un **LLM**.
- Adaptar y usar LLM: ajuste fino, instrucciones, recuperación de documentos (RAG) y agentes con herramientas.
- Evaluar un modelo con honestidad, detectar sus fallos y razonar sobre sus riesgos.

## Principios del curso

1. **Nada se usa sin presentarlo antes.** Cada objeto, símbolo o herramienta se explica en lenguaje llano, con un ejemplo, antes de su primer uso (la misma regla de contexto del curso de Física).
2. **Primero la intuición, después la fórmula, después el código.** Toda idea se ve tres veces: con una analogía o un dibujo, con números hechos a mano y con Python.
3. **Desde cero primero, biblioteca después.** Lo importante se programa una vez a mano (NumPy) para entenderlo, y luego se usa la herramienta profesional (scikit-learn, PyTorch).
4. **Toda fórmula lleva su ficha.** Qué es, qué significa cada símbolo, cómo trabaja con números concretos, su equivalente en Python y un enlace a Wikipedia para profundizar.
5. **Todo se puede ejecutar en un portátil corriente.** Los ejemplos tardan segundos o pocos minutos en CPU. Lo que necesite GPU se marca como opcional y se entrega también el resultado ya calculado.
6. **Se aprende construyendo.** Cada módulo termina en algo que funciona, y varias fases terminan en un proyecto.

## Mapa del curso

Los identificadores llevan el prefijo `ia-` (curso), seguido de fase, módulo y clase: `ia-6.3.4` es la clase 4 del módulo 3 de la Fase 6.

El orden va de lo más sencillo a lo más complejo. Los modelos de lenguaje, la parte técnica más exigente, ocupan las dos últimas fases técnicas (6 y 7), y la Fase 8 cierra el curso con la ingeniería, la seguridad y el proyecto final.

| Fase | Título | Módulos | Clases |
|---|---|---|---|
| 0 | Punto de partida: Python, matemáticas mínimas y primer contacto | 3 | 13 |
| 1 | Aprendizaje automático clásico | 3 | 11 |
| 2 | Redes neuronales desde cero | 4 | 17 |
| 3 | Tipos de redes neuronales | 5 | 20 |
| 4 | Redes neuronales evolutivas (neuroevolución) | 3 | 11 |
| 5 | IA para juegos y aprendizaje por refuerzo | 4 | 16 |
| 6 | Modelos de lenguaje: del texto a tu propio LM | 3 | 13 |
| 7 | Del LM al LLM: escalar, adaptar y usar modelos grandes | 3 | 15 |
| 8 | IA en el mundo real | 3 | 11 |
| | **Total** | **31** | **127** |

Cada clase está pensada para dos o tres horas de trabajo, contando leer, ejecutar el código y hacer los ejercicios. El curso completo ronda las 300 horas.

### Módulos de cada fase

- **Fase 0.** ia-0.1 Python para IA · ia-0.2 Las matemáticas que usaremos · ia-0.3 Primer contacto con la IA
- **Fase 1.** ia-1.1 Regresión: predecir números · ia-1.2 Clasificación: predecir categorías · ia-1.3 Aprender sin etiquetas y flujo de trabajo completo
- **Fase 2.** ia-2.1 De la neurona al perceptrón multicapa · ia-2.2 Retropropagación · ia-2.3 Entrenar bien · ia-2.4 PyTorch
- **Fase 3.** ia-3.1 Redes convolucionales · ia-3.2 Redes recurrentes · ia-3.3 Autocodificadores y representaciones · ia-3.4 Modelos generativos de imágenes · ia-3.5 Otras familias de redes
- **Fase 4.** ia-4.1 Algoritmos evolutivos · ia-4.2 Evolucionar redes neuronales · ia-4.3 Proyecto: coches que aprenden a conducir
- **Fase 5.** ia-5.1 Búsqueda clásica en juegos · ia-5.2 Fundamentos del aprendizaje por refuerzo · ia-5.3 Aprendizaje por refuerzo profundo · ia-5.4 Auto-juego y juegos complejos
- **Fase 6.** ia-6.1 El texto como números · ia-6.2 Modelos de lenguaje neuronales y atención · ia-6.3 El Transformer y tu propio LM
- **Fase 7.** ia-7.1 Del LM al LLM: qué cambia al escalar · ia-7.2 Adaptar y usar un LLM · ia-7.3 Más allá del texto
- **Fase 8.** ia-8.1 Ingeniería de un proyecto de IA · ia-8.2 Interpretar, proteger y usar con responsabilidad · ia-8.3 Proyecto final

## Qué fase necesita a cuál

Las Fases 0, 1 y 2 son el tronco común y se hacen en orden. A partir de ahí el curso se abre:

| Para empezar… | hace falta haber hecho… |
|---|---|
| Fase 3 (tipos de redes) | Fase 2 |
| Fase 4 (neuroevolución) | Módulo ia-2.1; para los proyectos, también ia-2.4 |
| Módulos ia-5.1 e ia-5.2 (búsqueda y refuerzo básico) | Fase 0 |
| Módulos ia-5.3 e ia-5.4 (refuerzo profundo, AlphaZero) | Fase 2 y el módulo ia-3.1 |
| Fase 6 (modelos de lenguaje) | Fase 2 y los módulos ia-3.2 (recurrentes) e ia-3.3 (representaciones) |
| Fase 7 (LLM) | Fase 6 |
| Fase 8 | Fase 2; el módulo ia-8.2 aprovecha más con las Fases 6 y 7 |

### Rutas sugeridas

- **Ruta completa:** Fases 0 a 8 en orden.
- **Ruta LLM** (lo mínimo para llegar a los modelos de lenguaje): Fase 0 → ia-1.1, ia-1.2 → Fase 2 → ia-3.2, ia-3.3 → Fases 6 y 7 → ia-8.2.
- **Ruta juegos y evolución:** Fase 0 → Fase 2 → Fase 4 → ia-3.1 → Fase 5.
- **Ruta imágenes y modelos generativos:** Fase 0 → ia-1.1, ia-1.2 → Fase 2 → ia-3.1, ia-3.3, ia-3.4 → ia-7.3.

## Herramientas

Python es el lenguaje por defecto de todas las demostraciones. Se introduce cada biblioteca en la clase donde se usa por primera vez.

| Herramienta | Para qué | Desde |
|---|---|---|
| Python 3.11 o posterior, cuadernos Jupyter | Todo el código del curso | ia-0.1.1 |
| NumPy | Vectores y matrices; todo lo que se programa «desde cero» | ia-0.1.3 |
| Matplotlib, pandas | Gráficas y tablas de datos | ia-0.1.4 |
| scikit-learn | Aprendizaje automático clásico y utilidades de datos | ia-1.3.3 (antes, solo para cargar datos) |
| PyTorch | Redes neuronales | ia-2.4.1 |
| neat-python | Neuroevolución con NEAT | ia-4.2.3 |
| Gymnasium | Entornos de aprendizaje por refuerzo | ia-5.2.1 |
| Hugging Face (`tokenizers`, `transformers`, `datasets`, `peft`) | Modelos de lenguaje preentrenados y ajuste fino | ia-6.1.3 |

## Vocabulario

El curso está en español. Cuando el término habitual en la profesión es inglés, se da el español y, la primera vez, el inglés entre paréntesis, porque es el que el estudiante encontrará en la documentación y en el código.

| En el curso | En inglés |
|---|---|
| aprendizaje automático | machine learning (ML) |
| aprendizaje profundo | deep learning (DL) |
| retropropagación | backpropagation |
| descenso de gradiente | gradient descent |
| tasa de aprendizaje | learning rate |
| sobreajuste | overfitting |
| lote, minilote | batch, mini-batch |
| ajuste fino | fine-tuning |
| modelo de lenguaje (LM), modelo de lenguaje grande (LLM) | language model, large language model |
| token (se deja en inglés), incrustación o *embedding* | token, embedding |
| instrucción (*prompt*) | prompt |
| aprendizaje por refuerzo | reinforcement learning (RL) |

## Qué queda fuera, por ahora

Robótica, sistemas de recomendación, series temporales a fondo, teoría estadística del aprendizaje y entrenamiento distribuido en grandes clústeres. Son candidatos a módulos futuros.
