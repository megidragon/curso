# Curso de IA: desarrollo de redes neuronales (MAQUETA)

Estado: **reservado, en diseño**. Existe la tarjeta en el catálogo (`public/assets/js/cursos.js`, id `ia`) y la página `public/ia.html`, que muestra los bloques previstos. No hay clases todavía.

## Bloques acordados (primeros submódulos; habrá muchos más)

| Id provisional | Bloque | Contenido previsto |
|---|---|---|
| ia-A | Redes neuronales evolutivas (neuroevolución) | algoritmos genéticos, evolución de pesos, NEAT (evolución de topologías), estrategias evolutivas |
| ia-B | Tipos de redes neuronales | perceptrón y MLP, retropropagación, CNN, RNN/LSTM/GRU, autocodificadores, transformers |
| ia-C | Modelos de lenguaje: del LM al LLM | tokenización, n-gramas y embeddings, atención, **un LM pequeño entrenado desde cero**, escalado y preentrenamiento, ajuste fino y alineamiento |
| ia-D | IA para juegos | minimax y poda alfa-beta, MCTS, aprendizaje por refuerzo, redes de valor y política, comportamiento de NPC |

Nota de terminología: un «LM» es cualquier modelo de lenguaje (language model); «LLM» es un modelo de lenguaje grande. La idea del bloque ia-C es construir primero uno pequeño que quepa en el navegador y después explicar qué cambia al escalar. A los modelos pequeños actuales también se les llama a veces SLM (small language model).

## Pendiente de diseñar

- Temario completo en fases → módulos → clases, como `temario_integral_de_f_sica_avanzada.md`.
- Fase previa de requisitos: qué se reutiliza de Física (Fase 0, módulo 1.2 de álgebra lineal, 1.7 de probabilidad) y qué falta (programación).
- Laboratorios: entrenar redes pequeñas en el navegador (JavaScript puro o WebGPU), visualizar fronteras de decisión, curvas de pérdida, poblaciones evolutivas y partidas de juegos.

## Cómo pasarlo de maqueta a curso real

Ver `_dev/cursos/README.md`. En resumen: crear `public/assets/js/cursos/ia-data.js` con la misma forma que `curso-data.js`, poner las clases en `public/ia/…` con ids con prefijo (`ia-1.1.1`), cambiar `estado` a `'disponible'` en `cursos.js` y registrar el curso en el servidor.
