/* Banco de preguntas de ia-3.2.3 · LSTM y GRU: memoria con puertas */
Quiz.registrar('ia-3.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es una «puerta» en una celda LSTM o GRU?',
    opciones: ['Un vector de valores entre 0 y 1 que multiplica a otro vector, posición a posición', 'Una capa que solo deja pasar números enteros', 'Un interruptor que el programador abre a mano', 'La función de pérdida de la red'], correcta: 0,
    explicacion: 'Se calcula con una sigmoide: 0 cierra el paso, 1 lo deja pasar entero. La red aprende los pesos que la calculan.' },
  { tipo: 'opcion', enunciado: '¿Qué decide la puerta de olvido $f_t$ de la LSTM?',
    opciones: ['Qué parte de la cinta $c_{t-1}$ se conserva', 'Qué parte de la cinta se muestra como $h_t$', 'Cuánto del candidato se escribe', 'La tasa de aprendizaje'], correcta: 0,
    explicacion: '$c_t = f_t \\odot c_{t-1} + i_t \\odot g_t$: $f_t$ multiplica a la cinta anterior.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const c0 = r.int(1, 4), f = r.int(5, 9) / 10, i = r.int(1, 9) / 10, g = r.int(-9, 9) / 10;
      const c = f * c0 + i * g;
      return { enunciado: 'Una LSTM de un número tiene $c_{t-1} = ' + c0 + '$, $f_t = ' + f + '$, $i_t = ' + i + '$ y $g_t = ' + g + '$. ¿Cuánto vale $c_t$?', respuesta: Math.round(c * 1000) / 1000,
        explicacion: '$c_t = ' + f + ' \\cdot ' + c0 + ' + ' + i + ' \\cdot (' + g + ') = ' + c.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const nx = r.int(1, 8), nh = r.int(4, 32);
      const pieza = nh * nx + nh * nh + 2 * nh;
      return { enunciado: '¿Cuántos parámetros tiene <code>nn.LSTM(input_size=' + nx + ', hidden_size=' + nh + ')</code>?', respuesta: 4 * pieza,
        explicacion: 'Cada pieza: $' + nh + ' \\cdot ' + nx + ' + ' + nh + ' \\cdot ' + nh + ' + 2 \\cdot ' + nh + ' = ' + pieza + '$. Cuatro piezas: $' + (4 * pieza) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Hacia atrás, el gradiente que viaja por la cinta de la LSTM se multiplica en cada paso por la puerta de olvido, sin pasar por una tangente.', correcta: true,
    explicacion: 'Por eso, con $f$ cerca de 1, llega lejos: $0.95^{40} = 0.1285$, frente a $0.5^{40} \\approx 10^{-12}$.' },
  { tipo: 'opcion', enunciado: 'En el bloque 5, una LSTM con el sesgo de olvido de fábrica se quedó en 0.250 con 40 pasos. ¿Por qué?',
    opciones: ['Con sesgo 0 la puerta de olvido vale alrededor de 0.5 y la celda olvida tan deprisa como la red simple', 'La LSTM no sirve para tareas de memoria', 'Le faltan parámetros', 'El recorte del gradiente la bloquea'], correcta: 0,
    explicacion: 'Con el sesgo en 3 al empezar (puerta casi abierta), la misma LSTM acertó el 100 %.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre la GRU.',
    opciones: ['Tiene una puerta de reinicio y otra de actualización', 'No tiene cinta aparte ni puerta de salida', 'Tiene unos tres cuartos de los parámetros de una LSTM del mismo tamaño', 'Tiene cuatro piezas, como la LSTM'], correctas: [0, 1, 2],
    explicacion: 'La GRU tiene tres piezas (dos puertas y un candidato), frente a las cuatro de la LSTM.' },
  { tipo: 'numerica', enunciado: 'En la GRU de PyTorch, $h_t = (1 - z_t)\\,n_t + z_t\\,h_{t-1}$. Con $z = 0.75$, $n = 2$ y $h_{t-1} = -2$, ¿cuánto vale $h_t$?', respuesta: -1, tolerancia: 0.001,
    explicacion: '$0.25 \\cdot 2 + 0.75 \\cdot (-2) = 0.5 - 1.5 = -1$.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>nn.LSTM</code> al llamarla?',
    opciones: ['<code>salida, (h_n, c_n)</code>', '<code>salida, h_n</code>', '<code>(h_n, c_n)</code> solamente', '<code>salida</code> solamente'], correcta: 0,
    explicacion: 'La LSTM lleva dos vectores de estado, así que devuelve el último de cada uno en una pareja.' },
  { tipo: 'opcion', enunciado: '¿En qué orden apila PyTorch las cuatro piezas en <code>weight_ih_l0</code> de una LSTM?',
    opciones: ['$i, f, g, o$', '$f, i, o, g$', '$o, g, f, i$', '$f, g, i, o$'], correcta: 0,
    explicacion: 'Según la documentación: entrada, olvido, candidato y salida. Hay que respetarlo para tocar el sesgo de olvido: es el segundo bloque.' },
  { tipo: 'vf', enunciado: 'Con $f_t = 1$ e $i_t = 0$ en todos los pasos, la cinta de la LSTM no cambia nunca.', correcta: true,
    explicacion: '$c_t = 1 \\cdot c_{t-1} + 0 = c_{t-1}$: memoria perfecta, aunque la celda no aprende nada nuevo.' },
  { tipo: 'opcion', enunciado: 'En la serie de temperaturas, la LSTM tuvo un error típico de 0.61 °C y el ruido diario añadido tiene desviación 0.6 °C. ¿Qué se concluye?',
    opciones: ['La red está casi en el mínimo posible: el ruido diario no se puede predecir', 'La red no ha aprendido nada', 'Hacen falta muchas más capas', 'La GRU es siempre peor'], correcta: 0,
    explicacion: 'La parte aleatoria de cada día es imposible de adivinar; ninguna red bajará mucho de ese suelo.' }
]);
