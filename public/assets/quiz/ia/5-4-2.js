Quiz.registrar('ia-5.4.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué tres piezas forman el AlphaZero de esta clase?',
    opciones: ['Una red con política y valor, la búsqueda guiada y el bucle de auto-juego', 'Un minimax, una poda alfa-beta y una base de aperturas', 'Una red de política entrenada con partidas humanas y partidas al azar', 'Un algoritmo genético, una red y un torneo'], correcta: 0,
    explicacion: 'La red propone y valora, la búsqueda calcula y el auto-juego fabrica los ejemplos con los que se entrena la red.' },
  { tipo: 'opcion', enunciado: '¿Qué se guarda de cada jugada de una partida de auto-juego?',
    opciones: ['La posición $s$, las visitas de la búsqueda $\\pi$ y el resultado final $z$ para el que movía', 'Solo la jugada elegida', 'La posición y el valor $v$ que predijo la red', 'El tiempo que tardó la búsqueda'], correcta: 0,
    explicacion: 'Los ejemplos son $(s, \\pi, z)$: $\\pi$ es el objetivo de la política y $z$ el del valor.' },
  { tipo: 'vf', enunciado: 'En una partida que gana el primer jugador, todas las posiciones de la partida reciben $z = +1$.', correcta: false,
    explicacion: 'Solo las posiciones en las que movía el ganador. Las del rival reciben $z = -1$: el signo cambia en cada jugada.' },
  { tipo: 'vf', enunciado: 'Que la pérdida de la red baje garantiza que el programa juega mejor.', correcta: false,
    explicacion: 'La red puede predecir bien sus propias partidas aunque sean malas. El progreso se mide con torneos entre versiones o contra un juez.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const z = r.pick([-1, 0, 1]), v = r.pick([-0.8, -0.4, -0.1, 0.2, 0.5, 0.9]);
      return { enunciado: 'La partida acabó con $z = ' + z + '$ y la red predijo $v = ' + v + '$. ¿Cuánto vale $(z - v)^2$?', respuesta: (z - v) * (z - v),
        explicacion: '$(' + z + ' - (' + v + '))^2 = ' + ((z - v) * (z - v)).toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const n = 20, g = r.int(11, 18), e = r.int(0, 20 - g), pts = g + 0.5 * e, p = pts / n, D = 400 * Math.log10(p / (1 - p));
      return { enunciado: 'Un torneo de 20 partidas acaba con ' + g + ' victorias, ' + e + ' empates y ' + (20 - g - e) + ' derrotas para A. ¿Qué diferencia de Elo explica ese resultado? ($D = 400\\log_{10}\\frac{p}{1-p}$)', respuesta: D,
        explicacion: 'Puntos: $' + pts + '$; $p = ' + p + '$; $D = 400\\log_{10}(' + p + '/' + (1 - p).toFixed(3) + ') = ' + D.toFixed(1) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Con 400 puntos de Elo de ventaja, ¿qué puntuación esperada $E_A$ tiene A? (tres decimales)', respuesta: 0.909, tolerancia: 0.002,
    explicacion: '$E_A = 1/(1 + 10^{-1}) = 1/1.1 = 0.909$: diez contra uno.' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace el código de la clase para que las partidas de auto-juego no sean todas iguales.',
    opciones: ['Sortear las primeras jugadas según $\\pi$', 'Mezclar ruido de Dirichlet con la previa en la raíz', 'Usar partidas humanas al principio', 'Elegir siempre la jugada más visitada desde la primera'], correctas: [0, 1],
    explicacion: 'El sorteo inicial y el ruido en la raíz dan variedad; no hay partidas humanas, y elegir siempre la más visitada haría las partidas repetitivas.' },
  { tipo: 'opcion', enunciado: '¿Por qué la softmax de la política se aplica solo a las jugadas legales?',
    opciones: ['Para que la probabilidad de las jugadas ilegales sea cero y la de las legales sume 1', 'Para que la red entrene más rápido', 'Porque la softmax no admite más de 7 valores', 'Para que el valor quede entre −1 y 1'], correcta: 0,
    explicacion: 'Las casillas ocupadas o columnas llenas no se pueden jugar; se excluyen antes de normalizar.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, ¿qué resultado consiguió la versión final con 25 simulaciones contra el jugador perfecto (minimax) en tres en raya?',
    opciones: ['10 puntos de 20: empató todas las partidas', '20 de 20', '0 de 20', '3.5 de 20'], correcta: 0,
    explicacion: 'Contra un jugador perfecto lo mejor posible es empatar: la versión final no perdió ninguna. La inicial con la misma búsqueda sacó 3.5.' },
  { tipo: 'vf', enunciado: 'En el torneo de Conecta 4 de la clase, la versión final ganó al MCTS clásico de 200 simulaciones.', correcta: false,
    explicacion: 'Sacó 1 punto de 6. Con 150 partidas de entrenamiento ha aprendido algo (gana todas a la inicial), pero no lo bastante.' }
]);
