/* Catálogo de cursos de la plataforma (lo lee la portada index.html y las portadas de curso).
 *
 * Cada curso:
 *   id          identificador corto y estable (también prefijo de sus ids de clase, ver abajo)
 *   titulo      nombre completo · tituloCorto para tarjetas y barra superior
 *   resumen     una o dos frases para la tarjeta del catálogo
 *   inicio      portada del curso (relativa a public/)
 *   datos       archivo con la estructura del curso (fases → módulos → clases), si ya existe
 *   estado      'disponible' | 'en-diseno'
 *   color       color de acento de la tarjeta
 *   temas       etiquetas cortas que se muestran en la tarjeta
 *   planificado (solo cursos en diseño) módulos previstos: [{ id, titulo, descripcion, temas: [] }]
 *
 * Ids de clase: el curso de física usa ids sin prefijo ('1.1.1') por compatibilidad con el
 * progreso ya guardado. Los cursos nuevos usarán su id como prefijo ('ia-1.1.1'), de modo que
 * el progreso y los intentos de todos los cursos convivan en las mismas tablas sin chocar.
 * Ver _dev/cursos/README.md.
 */
window.CURSOS = [
  {
    id: 'fisica',
    titulo: 'Física: de los fundamentos matemáticos a la física avanzada',
    tituloCorto: 'Física',
    resumen: 'Desde el álgebra elemental hasta la relatividad general y la teoría cuántica de campos: 140 clases con deducciones paso a paso, laboratorios interactivos y evaluaciones.',
    inicio: 'fisica.html',
    datos: 'assets/js/curso-data.js',
    clases: 140,
    estado: 'disponible',
    color: '#2563eb',
    temas: ['Matemáticas', 'Mecánica', 'Electromagnetismo', 'Termodinámica', 'Cuántica', 'Relatividad']
  },
  {
    id: 'ia',
    titulo: 'Desarrollo de redes neuronales e inteligencia artificial',
    tituloCorto: 'Redes neuronales e IA',
    resumen: 'Construir redes neuronales desde cero: neuroevolución, los grandes tipos de redes, modelos de lenguaje (de un LM pequeño a un LLM) e IA para juegos.',
    inicio: 'ia.html',
    datos: null,
    estado: 'en-diseno',
    color: '#7c3aed',
    temas: ['Neuroevolución', 'Arquitecturas', 'Modelos de lenguaje', 'IA de juegos'],
    // MAQUETA: primeros submódulos acordados; el temario completo se diseñará más adelante.
    // Anotaciones de diseño en _dev/cursos/ia/PLAN.md
    planificado: [
      {
        id: 'ia-A', titulo: 'Redes neuronales evolutivas (neuroevolución)',
        descripcion: 'Entrenar redes sin gradientes: poblaciones, mutación, cruce y selección; evolución de pesos y de topologías.',
        temas: ['Algoritmos genéticos', 'Evolución de pesos', 'NEAT (topologías crecientes)', 'Estrategias evolutivas']
      },
      {
        id: 'ia-B', titulo: 'Tipos de redes neuronales',
        descripcion: 'Del perceptrón a las arquitecturas modernas: qué problema resuelve cada una y cómo se entrena.',
        temas: ['Perceptrón y MLP', 'Retropropagación', 'Convolucionales (CNN)', 'Recurrentes (RNN, LSTM, GRU)', 'Autocodificadores', 'Transformers']
      },
      {
        id: 'ia-C', titulo: 'Modelos de lenguaje: del LM al LLM',
        descripcion: 'Primero un modelo de lenguaje pequeño (LM) entrenado de principio a fin, y después qué cambia al escalar a un LLM.',
        temas: ['Tokenización', 'n-gramas y embeddings', 'Atención', 'Un LM pequeño desde cero', 'Escalado y preentrenamiento', 'Ajuste fino y alineamiento']
      },
      {
        id: 'ia-D', titulo: 'IA para juegos',
        descripcion: 'Agentes que juegan: búsqueda clásica, aprendizaje por refuerzo y combinaciones de ambos.',
        temas: ['Minimax y poda alfa-beta', 'Búsqueda Monte Carlo (MCTS)', 'Aprendizaje por refuerzo', 'Redes de valor y política', 'Comportamiento de NPC']
      }
    ]
  }
];
