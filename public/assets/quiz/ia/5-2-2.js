/* Banco de preguntas de ia-5.2.2 · Valor, política y ecuación de Bellman */
Quiz.registrar('ia-5.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es una política en aprendizaje por refuerzo?',
    opciones: ['La regla que dice qué acción tomar en cada estado', 'La recompensa máxima del entorno', 'La tabla de probabilidades de transición', 'El descuento $\\gamma$'], correcta: 0,
    explicacion: 'Una política $\\pi$ asigna a cada estado una acción (o una probabilidad para cada acción).' },
  { tipo: 'opcion', enunciado: '¿Qué dice, en palabras, la ecuación de Bellman óptima?',
    opciones: ['El valor de un estado es la mejor recompensa inmediata más el valor descontado del estado siguiente', 'El valor de un estado es la suma de todos los valores vecinos', 'El valor de un estado es la recompensa inmediata, sin más', 'El valor de un estado es $\\gamma$ elevado al número de pasos jugados'], correcta: 0,
    explicacion: '$V^*(s) = \\max_a \\sum_{s\'} P(s\' \\mid s,a)[R + \\gamma V^*(s\')]$: recompensa de hoy más valor descontado de mañana, con la mejor acción.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const rec = r.pick([0, 1, -1, 2]), v = r.pick([0.5, 0.8, 1, 2, 4]), g = r.pick([0.5, 0.8, 0.9]);
      const q = rec + g * v;
      return { enunciado: 'Una acción da recompensa ' + rec + ' y lleva con seguridad a un estado de valor ' + v + '. Con $\\gamma = ' + g + '$, ¿cuánto vale $Q(s, a)$?', respuesta: Math.round(q * 1e6) / 1e6,
        explicacion: '$Q = ' + rec + ' + ' + g + ' \\cdot ' + v + ' = ' + (Math.round(q * 1e4) / 1e4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const d = r.int(1, 6), g = r.pick([0.5, 0.8, 0.9]);
      const v = Math.pow(g, d - 1);
      return { enunciado: 'En el almacén firme (meta +1, sin más recompensas), ¿cuánto vale con $\\gamma = ' + g + '$ una casilla a ' + d + ' pasos de la meta, jugando bien?', respuesta: Math.round(v * 1e6) / 1e6,
        explicacion: 'El premio llega en el paso ' + d + ', así que se descuenta ' + (d - 1) + ' veces: $' + g + '^{' + (d - 1) + '} \\approx ' + (Math.round(v * 1e4) / 1e4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Una acción lleva a un estado de valor 1 con probabilidad 0.7 y a otro de valor 0 con probabilidad 0.3, sin recompensa. Con $\\gamma = 0.9$, ¿cuánto vale?', respuesta: 0.63, tolerancia: 0.002,
    explicacion: '$0.7 \\cdot 0.9 \\cdot 1 + 0.3 \\cdot 0 = 0.63$: es un valor esperado.' },
  { tipo: 'vf', enunciado: 'La iteración de valores necesita conocer las probabilidades de transición y las recompensas del entorno.', correcta: true,
    explicacion: 'Cada ronda usa $P(s\' \\mid s, a)$ y $R$. Cuando no se conocen, hace falta otro método, como el Q-learning de la clase siguiente.' },
  { tipo: 'vf', enunciado: 'En la iteración de valores, las casillas finales (meta y pozo) deben actualizarse en cada ronda como las demás.', correcta: false,
    explicacion: 'Desde un estado final no hay más futuro: su valor se queda en 0. La recompensa de entrar ya la cobra la casilla vecina.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el mundo resbaladizo del bloque 7.',
    opciones: ['Los valores bajan respecto al mundo firme', 'La casilla bajo el pozo cambia de acción para alejarse de él', 'Los valores suben porque hay más caminos', 'La política es idéntica en todas las casillas'], correctas: [0, 1],
    explicacion: 'Con resbalones los caminos se alargan y a veces se cae al pozo: los valores bajan (la salida, de 0.59 a 0.493) y (2, 3) pasa a ir hacia abajo.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>if es_final(f, c): continue</code> dentro de la ronda de Bellman?',
    opciones: ['Deja el valor de las casillas finales en 0', 'Termina la iteración de valores', 'Salta a la meta', 'Repite la ronda'], correcta: 0,
    explicacion: '<code>continue</code> pasa a la siguiente casilla sin calcular nada; como <code>nuevo</code> empieza en ceros, las finales se quedan en 0.' },
  { tipo: 'opcion', enunciado: 'Un robot sale por arriba del tablero y aparece abajo, sin error. ¿Qué ha pasado?',
    opciones: ['Se usó el índice −1, que NumPy interpreta como la última fila', 'La iteración no ha convergido', 'El descuento es demasiado alto', 'Falta <code>np.argmax</code>'], correcta: 0,
    explicacion: 'Los índices negativos cuentan desde el final: <code>V[-1, 0]</code> es la fila 3. Hay que comprobar los bordes antes.' },
  { tipo: 'numerica', enunciado: 'Una casilla tiene una acción que da +1 y deja al agente en la misma casilla, para siempre. Con $\\gamma = 0.8$, ¿cuánto vale?', respuesta: 5, tolerancia: 0.001,
    explicacion: '$V = 1 + 0.8 V$, así que $V = 1/(1 - 0.8) = 5$.' },
  { tipo: 'vf', enunciado: 'El valor de un estado con la política al azar nunca es mayor que su valor óptimo $V^*$.', correcta: true,
    explicacion: '$V^*$ es lo mejor que se puede conseguir desde ese estado con cualquier política.' }
]);
