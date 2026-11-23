/* Catálogo de cursos de la plataforma (lo lee la portada index.html y las portadas de curso).
 *
 * Cada curso:
 *   id          identificador corto y estable (también prefijo de sus ids de clase, ver abajo)
 *   titulo      nombre completo · tituloCorto para tarjetas y barra superior
 *   resumen     una o dos frases para la tarjeta del catálogo
 *   inicio      portada del curso (relativa a public/)
 *   datos       archivo con la estructura del curso (fases → módulos → clases), si ya existe
 *   estado      'disponible' | 'en-desarrollo' (se publica por fases) | 'en-diseno' (solo plan)
 *   prefijo     prefijo de sus ids de clase ('' en Física); clases = número total de clases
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
    resumen: 'De Python y las matemáticas mínimas a programar y entrenar tu propio modelo de lenguaje: redes neuronales desde cero, neuroevolución, IA para juegos y LLM. Código Python con salidas reales en cada clase.',
    inicio: 'ia.html',
    datos: 'assets/js/cursos/ia-data.js',
    prefijo: 'ia-',
    clases: 127,
    estado: 'en-desarrollo',
    color: '#7c3aed',
    temas: ['Python', 'Redes neuronales', 'Neuroevolución', 'IA de juegos', 'Modelos de lenguaje', 'LLM']
  }
];
