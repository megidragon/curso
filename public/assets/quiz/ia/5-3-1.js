/* Banco de preguntas de la clase ia-5.3.1 · Redes Q profundas (DQN) */
Quiz.registrar('ia-5.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué no se puede usar directamente una tabla Q en CartPole?',
    opciones: ['Porque el estado son cuatro números reales y no hay una lista finita de estados', 'Porque solo hay dos acciones', 'Porque la recompensa es siempre +1', 'Porque el episodio termina a los 500 pasos'], correcta: 0,
    explicacion: 'Una tabla necesita una fila por estado. Con números reales habría que trocear cada variable, y las filas se multiplican (50 trozos dan 6 250 000 estados) sin que lo aprendido en una ayude a las vecinas.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve la red Q de esta clase cuando le das un estado?',
    opciones: ['Un valor Q por cada acción posible', 'La acción que hay que hacer, como número entero', 'La probabilidad de cada acción', 'El estado siguiente'], correcta: 0,
    explicacion: 'Recibe el estado y da tantas salidas como acciones: $Q(s,\\text{izq.})$ y $Q(s,\\text{der.})$. La acción voraz es la de mayor salida.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const rec = r.pick([0, 1, 2]), g = r.pick([0.9, 0.95, 0.99]), a = r.int(5, 30), b = r.int(5, 30);
      const y = rec + g * Math.max(a, b);
      return { enunciado: 'Una transición da $r = ' + rec + '$ y no termina el episodio. La red objetivo da $\\hat Q(s\', \\cdot) = (' + a + ', ' + b + ')$ y $\\gamma = ' + g + '$. ¿Cuánto vale el objetivo $y$?',
        respuesta: y, explicacion: '$y = r + \\gamma \\max \\hat Q(s\',a\') = ' + rec + ' + ' + g + '\\cdot ' + Math.max(a, b) + ' = ' + (+y.toFixed(4)) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const e = r.pick([0.2, 0.4, 0.6, 1.5, 2, 3, 4.5, -0.5, -2.5]);
      const l = Math.abs(e) < 1 ? 0.5 * e * e : Math.abs(e) - 0.5;
      return { enunciado: '¿Cuánto vale la pérdida de Huber (SmoothL1 con β = 1) de un error $e = ' + e + '$?',
        respuesta: l, explicacion: (Math.abs(e) < 1 ? 'Como $|e| \\lt 1$, se usa $\\tfrac12 e^2$' : 'Como $|e| \\ge 1$, se usa $|e| - \\tfrac12$') + ': $' + (+l.toFixed(4)) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Si una transición termina el episodio, su objetivo es solo la recompensa $r$.', correcta: true,
    explicacion: 'El factor $(1 - \\text{fin})$ vale 0 y anula el término del estado siguiente: después del final no hay nada que ganar.' },
  { tipo: 'opcion', enunciado: '¿Qué problema ataca la memoria de repetición?',
    opciones: ['Que los pasos seguidos de un episodio se parecen mucho y cada experiencia se usaría una sola vez', 'Que la red tiene demasiados pesos', 'Que el objetivo cambia con cada actualización', 'Que la recompensa puede ser negativa'], correcta: 0,
    explicacion: 'Al sacar lotes al azar se mezclan momentos distintos y cada experiencia se reutiliza muchas veces. El objetivo que se mueve es el problema de la red objetivo.' },
  { tipo: 'opcion', enunciado: '¿Qué hace la red objetivo?',
    opciones: ['Calcula los objetivos $y$ con una copia de la red que solo se actualiza cada cierto número de pasos', 'Elige las acciones durante la exploración', 'Guarda las experiencias pasadas', 'Sustituye a la pérdida de Huber'], correcta: 0,
    explicacion: 'Es una copia congelada: así la meta no se mueve con cada actualización. En el artículo de 2015 se clona cada $C$ actualizaciones.' },
  { tipo: 'multiple', enunciado: 'Marca lo que observaste en el bloque 7 (dos semillas, 10 000 pasos).',
    opciones: ['Con los dos remedios, la media final pasó de 100 pasos en las dos semillas', 'Sin red objetivo, los episodios acabaron durando menos que al azar', 'Sin memoria de repetición, el agente llegó a 500 pasos', 'Sin red objetivo hubo muchos más episodios porque eran muy cortos'], correctas: [0, 1, 3],
    explicacion: 'Medias finales: 139.5 y 196.4 con los dos remedios; 22.3 y 20.2 sin memoria; 9.9 y 9.5 sin red objetivo (al azar, 23.68), con más de 900 episodios por ser tan cortos.' },
  { tipo: 'opcion', enunciado: 'En <code>q(s).gather(1, a[:, None])</code>, ¿para qué sirve <code>[:, None]</code>?',
    opciones: ['Para que los índices tengan forma (k, 1), con tantas dimensiones como el tensor', 'Para convertir las acciones en números reales', 'Para quitar el gradiente', 'Para barajar el lote'], correcta: 0,
    explicacion: '<code>gather</code> exige que el índice tenga el mismo número de dimensiones que el tensor: (k, 2) necesita índices (k, 1). Sin eso salta el error del bloque 9.' },
  { tipo: 'numerica', enunciado: 'Una memoria circular tiene capacidad 8. ¿En qué casilla (contando desde 0) se guarda la experiencia número 21 (también contando desde 0)?', respuesta: 5, tolerancia: 0.001,
    explicacion: 'La experiencia $t$ va a la casilla $t \\bmod 8$: $21 = 2\\cdot 8 + 5$, casilla 5.' },
  { tipo: 'vf', enunciado: 'El DQN de Atari de 2013 recibía como entrada la posición de los objetos del juego, extraída a mano.', correcta: false,
    explicacion: 'Recibía los píxeles de la pantalla, pasados a grises, reducidos a 84×84 y con los 4 últimos fotogramas apilados.' },
  { tipo: 'opcion', enunciado: '¿Por qué se calcula el objetivo dentro de <code>torch.no_grad()</code>?',
    opciones: ['Porque el objetivo hace de etiqueta fija: no queremos que el gradiente mueva también la meta', 'Porque así la red aprende más rápido la acción voraz', 'Porque PyTorch no sabe derivar el máximo', 'Porque la pérdida de Huber no admite gradientes'], correcta: 0,
    explicacion: 'En una regresión la etiqueta no se optimiza. Sin <code>no_grad</code> el gradiente también fluiría por el cálculo de $y$.' }
]);
