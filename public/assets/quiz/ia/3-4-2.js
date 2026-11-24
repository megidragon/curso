/* Banco de preguntas de ia-3.4.2 · Modelos de difusión: la idea */
Quiz.registrar('ia-3.4.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace el proceso directo de un modelo de difusión?',
    opciones: ['Añade ruido gaussiano al dato poco a poco hasta que solo queda ruido', 'Quita el ruido de una imagen paso a paso', 'Entrena una red para distinguir datos reales de falsos', 'Comprime la imagen en un vector pequeño'], correcta: 0,
    explicacion: 'El proceso directo es la receta fija que destruye el dato. Quitar el ruido es el proceso inverso, el que aprende la red.' },
  { tipo: 'vf', enunciado: 'El proceso directo tiene parámetros que se aprenden con descenso de gradiente.', correcta: false,
    explicacion: 'Es una receta fija: solo depende del calendario $\\beta_t$, que se elige a mano. Lo que se aprende es el proceso inverso.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const x = r.pick([1, 1.5, 2, -1, 3]), b = r.pick([0.19, 0.36, 0.51]), e = r.pick([0.5, -0.5, 1, -1]);
      const v = Math.sqrt(1 - b) * x + Math.sqrt(b) * e;
      return { enunciado: 'Da un paso del proceso directo: $x_{t-1} = ' + x + '$, $\\beta_t = ' + b + '$ y $\\varepsilon = ' + e + '$. ¿Cuánto vale $x_t = \\sqrt{1-\\beta_t}\\,x_{t-1} + \\sqrt{\\beta_t}\\,\\varepsilon$?', respuesta: v,
        explicacion: '$\\sqrt{' + (Math.round((1 - b) * 100) / 100) + '} = ' + Math.sqrt(1 - b).toFixed(2) + '$ y $\\sqrt{' + b + '} = ' + Math.sqrt(b).toFixed(2) + '$: $x_t = ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const bs = [r.pick([0.1, 0.2]), r.pick([0.1, 0.3]), r.pick([0.2, 0.4])];
      const ab = (1 - bs[0]) * (1 - bs[1]) * (1 - bs[2]);
      return { enunciado: 'Un calendario de tres pasos tiene $\\beta = ' + bs.join(', ') + '$. ¿Cuánto vale $\\bar\\alpha_3$?', respuesta: ab,
        explicacion: '$\\bar\\alpha_3 = (1 - ' + bs[0] + ')(1 - ' + bs[1] + ')(1 - ' + bs[2] + ') = ' + ab.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Con $\\bar\\alpha_t = 0.64$ y $x_0 = 2$, ¿cuál es la media de $x_t$ según la fórmula de salto?', respuesta: 1.6, tolerancia: 0.01,
    explicacion: 'La media es $\\sqrt{\\bar\\alpha_t}\\,x_0 = 0.8 \\cdot 2 = 1.6$.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirven las raíces cuadradas en $x_t = \\sqrt{1-\\beta_t}\\,x_{t-1} + \\sqrt{\\beta_t}\\,\\varepsilon$?',
    opciones: ['Para que, si el dato tiene varianza 1, la siga teniendo después del paso', 'Para que el ruido sea siempre positivo', 'Para que el paso sea reversible sin red', 'Para que $\\beta_t$ sea más pequeño'], correcta: 0,
    explicacion: 'Las varianzas de cosas independientes se suman: $(1 - \\beta_t)\\cdot 1 + \\beta_t \\cdot 1 = 1$. Así la nube no crece ni se encoge.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de la fórmula de salto $x_t = \\sqrt{\\bar\\alpha_t}\\,x_0 + \\sqrt{1-\\bar\\alpha_t}\\,\\varepsilon$.',
    opciones: ['Da el mismo reparto de $x_t$ que aplicar $t$ pasos pequeños', 'Permite fabricar ejemplos de cualquier paso con una sola cuenta', 'Da exactamente el mismo número que los $t$ pasos con cualquier ruido', 'Si $\\bar\\alpha_t = 0$, $x_t$ es ruido puro'], correctas: [0, 1, 3],
    explicacion: 'Coinciden los repartos (media y desviación, bloque 5), no cada número concreto, porque el ruido de un salto no es el mismo que el de $t$ pasos.' },
  { tipo: 'opcion', enunciado: '¿Por qué se dice que un modelo de difusión es más estable de entrenar que una GAN?',
    opciones: ['Porque es una sola red con una pérdida de regresión y una respuesta correcta conocida en cada ejemplo', 'Porque usa dos redes que se vigilan', 'Porque no necesita datos', 'Porque genera en un solo paso'], correcta: 0,
    explicacion: 'No hay juego entre rivales: la red aprende a predecir el ruido que se añadió, con el error cuadrático medio. Genera en muchos pasos, no en uno.' },
  { tipo: 'opcion', enunciado: 'Tienes <code>ab</code> de forma (500,) y <code>x0</code> de forma (500, 2). ¿Qué línea multiplica cada punto por su propio $\\sqrt{\\bar\\alpha}$?',
    opciones: ['<code>np.sqrt(ab)[:, None] * x0</code>', '<code>np.sqrt(ab) * x0</code>', '<code>np.sqrt(ab).T * x0</code>', '<code>np.sqrt(ab) @ x0</code>'], correcta: 0,
    explicacion: '<code>[:, None]</code> da forma (500, 1), que se estira a (500, 2). La segunda da el error del bloque 8; <code>.T</code> no cambia un vector de una dimensión.' },
  { tipo: 'numerica', enunciado: 'Con $\\beta_t = 0.001$ constante, ¿cuánto vale $\\bar\\alpha_{1000} = 0.999^{1000}$? (Tres decimales.)', respuesta: 0.368, tolerancia: 0.01,
    explicacion: '$0.999^{1000} = e^{1000 \\ln 0.999} \\approx e^{-1} \\approx 0.368$: el calendario no llega a ruido puro.' }
]);
