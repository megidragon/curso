/* Banco de preguntas de ia-5.2.3 · Q-learning */
Quiz.registrar('ia-5.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué ventaja tiene el Q-learning frente a la iteración de valores?',
    opciones: ['No necesita conocer las probabilidades de transición ni las recompensas del entorno', 'Siempre necesita menos episodios', 'No usa ningún descuento', 'No necesita una tabla'], correcta: 0,
    explicacion: 'Es un método sin modelo: aprende de las transiciones que obtiene jugando, sin leer las reglas.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const q = r.pick([0, 0.2, 0.5, 1]), rec = r.pick([0, 1, -1]), m = r.pick([0.4, 0.8, 1, 2]), a = r.pick([0.1, 0.2, 0.5]), g = r.pick([0.9, 0.95]);
      const obj = rec + g * m, nuevo = q + a * (obj - q);
      return { enunciado: '$Q(s,a) = ' + q + '$, $r = ' + rec + '$, $\\max_{a\'} Q(s\', a\') = ' + m + '$, $\\alpha = ' + a + '$, $\\gamma = ' + g + '$. ¿Cuál es el nuevo $Q(s, a)$?', respuesta: Math.round(nuevo * 1e6) / 1e6,
        explicacion: 'Objetivo $' + rec + ' + ' + g + ' \\cdot ' + m + ' = ' + (Math.round(obj * 1e4) / 1e4) + '$. Nuevo: $' + q + ' + ' + a + '(' + (Math.round(obj * 1e4) / 1e4) + ' - ' + q + ') = ' + (Math.round(nuevo * 1e4) / 1e4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const q = r.pick([0.2, 0.4, 0.6]), m = r.pick([0.5, 0.7, 0.9]), g = r.pick([0.8, 0.9, 0.99]);
      const d = g * m - q;
      return { enunciado: 'Sin recompensa ($r = 0$), con $Q(s,a) = ' + q + '$, $\\max_{a\'} Q(s\', a\') = ' + m + '$ y $\\gamma = ' + g + '$, ¿cuánto vale el error de diferencia temporal $\\delta$?', respuesta: Math.round(d * 1e6) / 1e6,
        explicacion: '$\\delta = 0 + ' + g + ' \\cdot ' + m + ' - ' + q + ' = ' + (Math.round(d * 1e4) / 1e4) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Con $\\alpha = 0$, la tabla Q no cambia nunca.', correcta: true,
    explicacion: 'La corrección es $\\alpha\\,\\delta$; con $\\alpha = 0$ es siempre 0.' },
  { tipo: 'vf', enunciado: 'Si el estado siguiente es final (el agente cae en un agujero o llega a la meta), el objetivo es solo la recompensa $r$.', correcta: true,
    explicacion: 'Desde un estado final no hay futuro, así que se quita el término $\\gamma \\max Q(s\')$.' },
  { tipo: 'opcion', enunciado: '¿Qué significa $\\max_{a\'} Q(s\', a\')$ en la regla del Q-learning?',
    opciones: ['Lo mejor que el agente cree que podrá hacer desde el estado siguiente', 'La recompensa máxima del entorno', 'El valor de la acción que de verdad tomará después', 'El mayor valor de toda la tabla'], correcta: 0,
    explicacion: 'Es el mayor valor de la fila de $s\'$. Se usa aunque luego el agente explore y tome otra acción.' },
  { tipo: 'multiple', enunciado: 'Marca lo que forma una transición.',
    opciones: ['El estado de partida $s$', 'La acción $a$', 'La recompensa $r$ y el estado siguiente $s\'$', 'La tabla de probabilidades $P$'], correctas: [0, 1, 2],
    explicacion: 'Una transición es $(s, a, r, s\')$. La tabla $P$ es justo lo que el Q-learning no necesita.' },
  { tipo: 'opcion', enunciado: 'Con $\\varepsilon = 0.1$ y 4 acciones sin empates, ¿con qué probabilidad elige la regla ε-voraz la mejor acción?',
    opciones: ['0.925', '0.9', '0.1', '0.25'], correcta: 0,
    explicacion: 'El 90 % por ser la mejor más una de cada cuatro del 10 % al azar: $0.9 + 0.025 = 0.925$.' },
  { tipo: 'opcion', enunciado: 'Al hacer <code>Q[s]</code> sale <code>IndexError: only integers, slices…</code> y <code>print(s)</code> muestra <code>(0, {\'prob\': 1})</code>. ¿Qué pasa?',
    opciones: ['Se guardó en <code>s</code> el par que devuelve <code>reset</code>', 'La tabla es demasiado pequeña', 'Falta <code>env.close()</code>', 'El descuento es mayor que 1'], correcta: 0,
    explicacion: '<code>reset</code> devuelve <code>(estado, info)</code>; hay que separarlos: <code>s, info = env.reset(...)</code>.' },
  { tipo: 'numerica', enunciado: '¿Cuántas casillas tiene la tabla Q de <code>FrozenLake-v1</code> en el mapa de 4 × 4?', respuesta: 64, tolerancia: 0.0001,
    explicacion: '16 estados por 4 acciones: 64.' },
  { tipo: 'opcion', enunciado: 'En un entorno con mucho azar (el lago resbaladizo), ¿qué conviene hacer con $\\alpha$?',
    opciones: ['Bajarla, para promediar muchas muestras', 'Subirla a 1, para aprender más rápido', 'Ponerla a 0', 'Da igual'], correcta: 0,
    explicacion: 'Con $\\alpha$ grande la tabla solo recuerda las últimas muestras y salta; con $\\alpha$ pequeña promedia (ejemplo 3).' },
  { tipo: 'vf', enunciado: 'Para saber si el agente ha aprendido, conviene medir su política voraz sin exploración, aparte del entrenamiento.', correcta: true,
    explicacion: 'Mientras entrena, una parte de sus acciones es al azar. En el lago resbaladizo: 40.3 % al entrenar frente a 72.6 % sin explorar.' }
]);
