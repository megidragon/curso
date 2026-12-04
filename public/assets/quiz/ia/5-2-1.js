/* Banco de preguntas de ia-5.2.1 · Aprender por prueba y error */
Quiz.registrar('ia-5.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué recibe un agente de aprendizaje por refuerzo para saber si lo está haciendo bien?',
    opciones: ['Una recompensa numérica tras sus acciones', 'La acción correcta para cada estado', 'Una tabla de ejemplos etiquetados', 'El código del entorno'], correcta: 0,
    explicacion: 'Solo recibe recompensas: nadie le dice cuál era la acción correcta. Esa es la diferencia con el aprendizaje supervisado.' },
  { tipo: 'numerica', enunciado: 'Un episodio da las recompensas 0, 0 y 8. ¿Cuál es su retorno con $\\gamma = 0.5$?', respuesta: 2, tolerancia: 0.001,
    explicacion: '$G = 0 + 0.5 \\cdot 0 + 0.5^2 \\cdot 8 = 0.25 \\cdot 8 = 2$.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const a = r.int(-2, 3), b = r.int(0, 4), c = r.int(1, 9), g = r.pick([0.5, 0.8, 0.9]);
      const G = a + g * b + g * g * c;
      return { enunciado: 'Un episodio da las recompensas ' + a + ', ' + b + ' y ' + c + '. Calcula su retorno con $\\gamma = ' + g + '$.', respuesta: Math.round(G * 1e6) / 1e6,
        explicacion: '$G = ' + a + ' + ' + g + ' \\cdot ' + b + ' + ' + g + '^2 \\cdot ' + c + ' = ' + (Math.round(G * 1e4) / 1e4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const g = r.pick([0.5, 0.75, 0.8, 0.9, 0.95, 0.98]);
      return { enunciado: 'Un agente recibe +1 en cada paso, para siempre. ¿Cuánto vale su retorno con $\\gamma = ' + g + '$?', respuesta: 1 / (1 - g),
        explicacion: 'La serie $1 + \\gamma + \\gamma^2 + \\dots$ suma $1/(1-\\gamma) = 1/' + (Math.round((1 - g) * 100) / 100) + ' = ' + (Math.round(1e4 / (1 - g)) / 1e4) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Con $\\gamma = 0$, el retorno de un episodio es solo la primera recompensa.', correcta: true,
    explicacion: 'Todos los términos llevan $\\gamma^k$ con $k \\ge 1$ salvo el primero, que lleva $\\gamma^0 = 1$. Con $\\gamma = 0$ los demás valen 0.' },
  { tipo: 'opcion', enunciado: 'En Gymnasium, un episodio de <code>CartPole-v1</code> se corta al llegar a 500 pasos con el palo en pie. ¿Qué indicador se pone a <code>True</code>?',
    opciones: ['<code>truncated</code>', '<code>terminated</code>', 'Ninguno: hay que contarlos a mano', '<code>info</code>'], correcta: 0,
    explicacion: '<code>truncated</code> indica un corte por un límite externo, como un número máximo de pasos. <code>terminated</code> se reserva para cuando la tarea se cumple o fracasa (el palo cae).' },
  { tipo: 'multiple', enunciado: 'Marca los ingredientes de un proceso de decisión de Márkov.',
    opciones: ['Un conjunto de estados', 'Un conjunto de acciones', 'Las probabilidades de transición $P(s\' \\mid s, a)$', 'Una tabla de ejemplos con la acción correcta'], correctas: [0, 1, 2],
    explicacion: 'Un MDP tiene estados, acciones, probabilidades de transición, recompensas y (en el objetivo) un descuento. No hay acciones «correctas» etiquetadas.' },
  { tipo: 'vf', enunciado: 'La propiedad de Márkov dice que el estado siguiente depende solo del estado y la acción actuales, no de los anteriores.', correcta: true,
    explicacion: 'Por eso el estado debe contener todo lo que importa. En <code>CartPole-v1</code> incluye las velocidades para que con él baste.' },
  { tipo: 'numerica', enunciado: 'En el lago resbaladizo, desde la casilla 0 se pide «izquierda». ¿Cuál es la probabilidad de seguir en la casilla 0 tras ese paso?', respuesta: 2 / 3, tolerancia: 0.01,
    explicacion: 'La izquierda (pedida) y la arriba (resbalón) chocan con el borde; cada una tiene probabilidad 1/3. En total, $2/3 \\approx 0.667$.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>env.step(accion)</code> en Gymnasium?',
    opciones: ['<code>obs, recompensa, terminated, truncated, info</code>', '<code>obs, info</code>', '<code>obs, recompensa, fin</code>', 'Solo la recompensa'], correcta: 0,
    explicacion: 'Cinco valores. <code>obs, info</code> es lo que devuelve <code>reset</code>.' },
  { tipo: 'opcion', enunciado: 'En el bloque 5, un agente al azar en <code>CartPole-v1</code> aguanta 22.8 pasos de media. ¿Para qué sirve ese número?',
    opciones: ['Es la línea base que un agente que aprenda debe superar', 'Es el máximo posible del entorno', 'Es el umbral de «resuelto» de la documentación', 'Es el descuento que hay que usar'], correcta: 0,
    explicacion: 'Lo que consigue un agente que no sabe nada es la referencia mínima. El máximo, y umbral de la v1, es 500.' },
  { tipo: 'opcion', enunciado: 'Ejecutas <code>env.step(0)</code> justo después de <code>gym.make(...)</code> y sale <code>ResetNeeded</code>. ¿Qué falta?',
    opciones: ['Llamar a <code>env.reset()</code> antes del primer paso', 'Instalar pygame', 'Usar la acción 1', 'Poner <code>render_mode</code>'], correcta: 0,
    explicacion: 'El mensaje lo dice: no se puede llamar a <code>env.step()</code> antes de <code>env.reset()</code>.' },
  { tipo: 'vf', enunciado: 'Con $\\gamma = 0.5$, el episodio −1, −1, −1, 10 tiene retorno positivo.', correcta: false,
    explicacion: '$-1 - 0.5 - 0.25 + 0.125 \\cdot 10 = -0.5$. El premio llega demasiado tarde para compensar.' }
]);
