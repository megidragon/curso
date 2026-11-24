Quiz.registrar('ia-3.5.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué significa que una memoria sea <em>asociativa</em>?',
    opciones: ['Que recupera un recuerdo a partir de una parte o de una copia parecida', 'Que guarda cada dato en una dirección numerada', 'Que necesita etiquetas para aprender', 'Que solo guarda un recuerdo'], correcta: 0,
    explicacion: 'Busca por contenido: una copia dañada basta para recuperar el recuerdo completo, como la T con 12 píxeles cambiados.' },
  { tipo: 'vf', enunciado: 'En una red de Hopfield, actualizar una neurona con la regla del signo nunca hace subir la energía.', correcta: true,
    explicacion: 'La neurona toma el signo de lo que recibe, así que el término $-s_i \\sum_j w_{ij}s_j$ queda negativo o igual que antes.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.pick([4, 5, 8, 10]), a = r.pick([1, -1]), c = r.pick([1, -1]);
      const v = a * c / n;
      return { enunciado: 'Una red de Hopfield de ' + n + ' neuronas guarda un único recuerdo en el que la neurona 0 vale ' + a + ' y la neurona 1 vale ' + c + '. ¿Cuánto vale $w_{01}$ con la regla de Hebb?', respuesta: v,
        explicacion: '$w_{01} = \\xi_0 \\xi_1 / N = (' + a + ')(' + c + ')/' + n + ' = ' + v + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const d = r.pick([-2, -1, 1, 2, 3]), T = r.pick([0.5, 1, 2, 4]), p = 1 / (1 + Math.exp(-d / T));
      return { enunciado: 'En una máquina de Boltzmann, una neurona recibe $\\Delta E_i = ' + d + '$ con temperatura $T = ' + T + '$. ¿Con qué probabilidad se enciende? Da tres decimales.', respuesta: p,
        explicacion: '$1/(1 + e^{-' + '(' + d + ')/' + T + '}) = ' + p.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Con la regla de Hebb, ¿cuántos recuerdos al azar caben aproximadamente en una red de Hopfield de 200 neuronas? (capacidad ≈ 0.138 N)', respuesta: 27.6, tolerancia: 0.05,
    explicacion: '$0.138 \\times 200 = 27.6$: unos 27 o 28 recuerdos.' },
  { tipo: 'opcion', enunciado: 'Si guardas la T en una red de Hopfield, ¿qué otro estado es también un valle de la energía?',
    opciones: ['La T con todos los píxeles invertidos', 'Un dibujo en blanco', 'La L', 'Ninguno: solo la T'], correcta: 0,
    explicacion: '$E(-\\mathbf s) = E(\\mathbf s)$ y cada neurona del negativo recibe lo contrario, así que no cambia: es un estado espurio.' },
  { tipo: 'opcion', enunciado: '¿Qué ocurre en una máquina de Boltzmann cuando la temperatura $T$ se hace muy grande?',
    opciones: ['Cada neurona se enciende con probabilidad cercana a 0.5', 'Las neuronas siguen exactamente la regla de Hopfield', 'Todas las neuronas se apagan', 'La energía se hace cero'], correcta: 0,
    explicacion: '$\\Delta E/T \\to 0$ y la sigmoide de 0 es 0.5: casi una moneda al aire. Con $T \\to 0$ se recupera la regla determinista.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto del mapa autoorganizado de Kohonen.',
    opciones: ['Aprende sin etiquetas', 'La casilla ganadora es la más parecida al dato', 'Las vecinas de la ganadora en la rejilla también se acercan al dato', 'La vecindad crece durante el entrenamiento'], correctas: [0, 1, 2],
    explicacion: 'Es no supervisado, gana la casilla más cercana y arrastra a sus vecinas. La vecindad y la tasa <em>bajan</em> con el tiempo.' },
  { tipo: 'vf', enunciado: 'El premio Nobel de Física de 2024 fue para John Hopfield y Geoffrey Hinton.', correcta: true,
    explicacion: 'Según la nota de prensa del Nobel, «por descubrimientos e invenciones fundamentales que permiten el aprendizaje automático con redes neuronales artificiales».' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>np.fill_diagonal(W, 0)</code>?',
    opciones: ['Pone a 0 la diagonal de <code>W</code> en su sitio y devuelve <code>None</code>', 'Devuelve una copia de <code>W</code> con la diagonal a 0', 'Pone a 0 todo salvo la diagonal', 'Rellena <code>W</code> de ceros'], correcta: 0,
    explicacion: 'Modifica la matriz que recibe. Por eso <code>W = np.fill_diagonal(W, 0)</code> deja <code>W</code> valiendo <code>None</code>.' },
  { tipo: 'opcion', enunciado: '¿Qué aportaron las máquinas de Boltzmann restringidas al aprendizaje profundo?',
    opciones: ['Apiladas y entrenadas capa a capa formaron las <em>deep belief networks</em> de 2006, uno de los primeros algoritmos eficaces de aprendizaje profundo', 'Inventaron la retropropagación', 'Sustituyeron a las redes convolucionales', 'Eliminaron la necesidad de datos'], correcta: 0,
    explicacion: 'Hinton, Osindero y Teh (2006) entrenaron RBM apiladas una a una; ese trabajo se cita como uno de los primeros algoritmos eficaces de aprendizaje profundo.' },
  { tipo: 'numerica', enunciado: 'Una casilla de un mapa autoorganizado vale 0.2 en una componente, el dato vale 1, $\\alpha = 0.5$ y $\\Theta = 1$ (es la ganadora). ¿Cuánto vale tras la actualización?', respuesta: 0.6, tolerancia: 0.001,
    explicacion: '$0.2 + 0.5 \\cdot 1 \\cdot (1 - 0.2) = 0.6$.' }
]);
