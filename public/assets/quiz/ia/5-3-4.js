/* Banco de preguntas de la clase ia-5.3.4 · Proyecto: un agente que aprende a jugar a la serpiente */
Quiz.registrar('ia-5.3.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué debe hacer lo primero el método <code>reset</code> de un entorno propio de Gymnasium?',
    opciones: ['Llamar a <code>super().reset(seed=seed)</code> para sembrar <code>self.np_random</code>', 'Llamar a <code>check_env</code>', 'Devolver cinco valores', 'Crear el <code>action_space</code>'], correcta: 0,
    explicacion: 'Así la semilla controla el azar del entorno (en nuestro caso, dónde aparece la comida). Después devuelve la observación y un diccionario.' },
  { tipo: 'opcion', enunciado: '¿Qué cinco cosas devuelve <code>step</code> en Gymnasium?',
    opciones: ['observación, recompensa, terminated, truncated, info', 'observación, recompensa, done, info, semilla', 'acción, recompensa, observación, info, fin', 'recompensa, terminated, truncated, info, render'], correcta: 0,
    explicacion: '<code>terminated</code> indica un final según las reglas; <code>truncated</code>, un corte externo como un límite de tiempo.' },
  { tipo: 'vf', enunciado: 'En nuestra serpiente, que se acabe la partida por pasar 100 pasos sin comer se marca como <code>truncated</code>, no como <code>terminated</code>.', correcta: true,
    explicacion: 'Es un corte que añadimos nosotros (el «hambre»), no una regla del juego como chocar.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const lado = r.pick([6, 8, 10, 12, 16]);
      return { enunciado: '¿Cuántos números tiene la vista de tablero completo (3 capas) con un tablero de lado ' + lado + '?',
        respuesta: 3 * lado * lado, explicacion: '$3\\cdot ' + lado + '\\cdot ' + lado + ' = ' + (3 * lado * lado) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const k = r.int(1, 10), m = r.int(30, 200);
      const total = k * 1 - 1 - 0.01 * (m - k - 1);
      return { enunciado: 'Con la recompensa de comida (+1 por comer, −1 por morir, −0.01 en los demás pasos), una partida come ' + k + ' veces y muere en el paso ' + m + '. ¿Cuánto cobra en total, sin descuento?',
        respuesta: +total.toFixed(6), explicacion: '$' + k + ' - 1 - 0.01\\cdot ' + (m - k - 1) + ' = ' + (+total.toFixed(4)) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Con la recompensa de supervivencia (+1 por paso vivo), ¿qué aprendió el agente del bloque 7?',
    opciones: ['A no morir dando vueltas, casi sin comer', 'A comer más de 10 veces por partida', 'A chocar enseguida para acabar pronto', 'Nada: se comportaba como al azar'], correcta: 0,
    explicacion: 'Más del 80 % de las partidas llegaban al corte de 400 pasos con muy pocas comidas, y el bloque 8 encontró un bucle de 8 pasos.' },
  { tipo: 'opcion', enunciado: '¿Cómo comprobamos que la serpiente «da vueltas eternamente» sin fiarnos de la intuición?',
    opciones: ['Detectando que el tablero completo (cuerpo y comida) se repite con una política determinista', 'Mirando que la recompensa es alta', 'Contando los giros a la derecha', 'Con <code>check_env</code>'], correcta: 0,
    explicacion: 'Si el estado del juego se repite y la política es voraz, los pasos siguientes se repetirán igual una y otra vez.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según los resultados de la clase.',
    opciones: ['La vista reducida aprendió a comer mucho más que el tablero completo con el mismo presupuesto', 'Cambiar la recompensa cambió el comportamiento sin tocar el algoritmo', 'El tablero completo es siempre peor, con cualquier red y cualquier presupuesto', 'El agente al azar casi nunca come'], correctas: [0, 1, 3],
    explicacion: 'Lo del tablero completo vale para nuestra red y nuestros 153 600 pasos; con una red convolucional o más entrenamiento podría cambiar, y no lo hemos medido. Al azar come 0.23 veces por partida.' },
  { tipo: 'vf', enunciado: 'Un agente que hace trampas con la recompensa está fallando al optimizar.', correcta: false,
    explicacion: 'Al contrario: optimiza muy bien la recompensa que le dimos. El fallo está en el diseño de la recompensa.' },
  { tipo: 'opcion', enunciado: '¿Por qué la función <code>choca</code> no cuenta la última casilla del cuerpo?',
    opciones: ['Porque en ese mismo paso la cola avanza y deja libre la casilla', 'Porque la cola no forma parte de la serpiente', 'Para que la serpiente pueda dar media vuelta', 'Por un error que no importa'], correcta: 0,
    explicacion: 'Si no come, la cola se mueve a la vez que la cabeza; por eso la serpiente puede girar en un cuadrado de 2×2 sin morir.' },
  { tipo: 'opcion', enunciado: 'En el caso de <em>CoastRunners</em> que contó OpenAI en 2016, ¿qué hacía el agente?',
    opciones: ['Daba vueltas en una laguna golpeando objetivos que reaparecían, sin terminar la carrera', 'Ganaba la carrera siempre en primera posición', 'Se negaba a moverse', 'Hacía trampas modificando el código del juego'], correcta: 0,
    explicacion: 'El juego premiaba golpear objetivos, no terminar; aun así sacaba de media un 20 % más de puntos que los humanos.' }
]);
