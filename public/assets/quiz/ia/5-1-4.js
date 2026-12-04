Quiz.registrar('ia-5.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En A*, ¿qué casilla se expande en cada paso?',
    opciones: ['La de menor $f = g + h$ entre las abiertas', 'La más cercana a la salida', 'La más cercana a la meta en línea recta', 'Una al azar'], correcta: 0,
    explicacion: 'A* combina lo andado ($g$) y la estimación de lo que falta ($h$) y expande la de menor suma.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = [r.int(0, 9), r.int(0, 9)], b = [r.int(0, 9), r.int(0, 9)];
      const d = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
      return { enunciado: 'Calcula la distancia Manhattan entre las casillas (' + a[0] + ', ' + a[1] + ') y (' + b[0] + ', ' + b[1] + ').',
        respuesta: d, explicacion: '$|' + a[0] + ' - ' + b[0] + '| + |' + a[1] + ' - ' + b[1] + '| = ' + d + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const g = r.int(1, 15), c = [r.int(0, 9), r.int(0, 9)], m = [r.int(0, 9), r.int(0, 9)];
      const h = Math.abs(c[0] - m[0]) + Math.abs(c[1] - m[1]);
      return { enunciado: 'A* ha llegado a la casilla (' + c[0] + ', ' + c[1] + ') en ' + g + ' pasos. La meta está en (' + m[0] + ', ' + m[1] + '). Con la heurística Manhattan, ¿cuánto vale $f$?',
        respuesta: g + h, explicacion: '$g = ' + g + '$, $h = ' + h + '$, $f = ' + (g + h) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Si la heurística nunca sobrestima la distancia real, A* encuentra el camino más corto.', correcta: true,
    explicacion: 'Es la condición de heurística admisible. En el bloque 3, Manhattan dio 14 pasos, como Dijkstra.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, ¿qué pasó con la heurística Manhattan × 3?',
    opciones: ['Exploró menos casillas pero devolvió un camino más largo (26 pasos frente a 14)', 'Exploró más casillas y encontró el mismo camino', 'No encontró ningún camino', 'Dio exactamente lo mismo que Manhattan'], correcta: 0,
    explicacion: 'Al sobrestimar, se lanza hacia la meta: 33 casillas exploradas, pero un camino de 26 pasos.' },
  { tipo: 'opcion', enunciado: '¿Qué algoritmo se obtiene si en A* se usa $h = 0$ siempre?',
    opciones: ['El algoritmo de Dijkstra', 'Minimax', 'La poda alfa-beta', 'MCTS'], correcta: 0,
    explicacion: 'Sin estimación, A* ordena solo por lo andado: es Dijkstra, que explora en todas direcciones.' },
  { tipo: 'opcion', enunciado: 'El guardia está persiguiendo y deja de ver al jugador cuando está fuera de su ronda. ¿A qué estado pasa?',
    opciones: ['Volver', 'Patrullar', 'Perseguir', 'Huir'], correcta: 0,
    explicacion: '$\\delta(\\text{perseguir}, \\text{no ve y fuera}) = \\text{volver}$. Si estuviera dentro de la ronda, pasaría directamente a patrullar.' },
  { tipo: 'vf', enunciado: 'Un selector de un árbol de comportamiento tiene éxito solo si todos sus hijos tienen éxito.', correcta: false,
    explicacion: 'Eso es la secuencia (y). El selector tiene éxito en cuanto uno de sus hijos lo tiene (o).' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el guardia de los bloques 6 a 9.',
    opciones: ['La máquina de estados y el árbol hicieron lo mismo en los 24 pasos', 'Persiguió al jugador 5 pasos', 'Para huir hubo que añadir una rama delante del árbol original', 'El guardia corre más que el jugador'], correctas: [0, 1, 2],
    explicacion: 'El bloque 8 imprime True; la traza muestra 5 pasos persiguiendo; la rama de huir se añadió delante. El jugador corre 2 casillas por paso y el guardia 1.' },
  { tipo: 'opcion', enunciado: '¿Por qué conviene meter en el montón tuplas <code>(f, g, casilla)</code> y no <code>(f, diccionario)</code>?',
    opciones: ['Si dos $f$ empatan, Python compara el siguiente elemento, y los diccionarios no se pueden ordenar', 'Porque los diccionarios ocupan más memoria', 'Porque <code>heapq</code> solo admite tres elementos', 'Porque así A* explora menos'], correcta: 0,
    explicacion: 'La comparación de tuplas sigue elemento a elemento; con dos diccionarios salta <code>TypeError</code>, como en el bloque 10.' },
  { tipo: 'opcion', enunciado: 'En un videojuego, ¿cuál suele ser el objetivo de la IA de los personajes?',
    opciones: ['Dar una experiencia atractiva y creíble al jugador', 'Ganar siempre al jugador', 'Usar el algoritmo más complejo posible', 'Explorar todo el mapa'], correcta: 0,
    explicacion: 'Un rival perfecto haría el juego imposible: se busca la ilusión de inteligencia y mejorar la experiencia.' }
]);
