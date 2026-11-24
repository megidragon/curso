/* Banco de preguntas de la clase ia-2.2.2 · Retropropagación a mano en una red pequeña */
Quiz.registrar('ia-2.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿En qué orden se hacen los cuatro pasos de un paso de entrenamiento?',
    opciones: ['Hacia delante, pérdida, hacia atrás, actualizar', 'Hacia atrás, hacia delante, pérdida, actualizar', 'Actualizar, hacia delante, pérdida, hacia atrás', 'Pérdida, hacia atrás, hacia delante, actualizar'], correcta: 0, mezclar: false,
    explicacion: 'Primero hay que calcular la salida (hacia delante) para poder medir la pérdida; después se calculan los gradientes (hacia atrás), que necesitan los valores guardados, y con ellos se actualizan los pesos.' },
  { tipo: 'opcion', enunciado: 'El gradiente del peso que va de la neurona $i$ a la neurona $j$ es…',
    opciones: ['el error $\\delta_j$ por la activación $a_i$ que le llegó', 'el error $\\delta_i$ por el peso', 'la activación $a_j$ por la activación $a_i$', 'el error $\\delta_j$ dividido entre $a_i$'], correcta: 0,
    explicacion: 'La suma $z_j$ contiene el término $w_{j,i}\\,a_i$; su derivada respecto al peso es $a_i$. Por la regla de la cadena: $\\partial L/\\partial w_{j,i} = \\delta_j\\, a_i$.' },
  { tipo: 'vf', enunciado: 'El error de una neurona oculta se calcula a partir de los errores de la capa siguiente, multiplicados por los pesos que las unen y por la derivada de su activación.', correcta: true,
    explicacion: 'Es la regla central de la retropropagación: $\\delta^{(l)}_j = \\bigl(\\sum_k \\delta^{(l+1)}_k w_{k,j}\\bigr)\\,\\sigma\'(z_j)$.' },
  { tipo: 'vf', enunciado: 'La comprobación numérica de gradientes es tan rápida que se puede usar en cada paso de entrenamiento de una red grande.', correcta: false,
    explicacion: 'Necesita dos pasadas hacia delante por cada parámetro: con 100 000 parámetros, 200 000 pasadas por paso. Solo se usa para depurar.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const yh = r.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), y = r.pick([0, 1]);
      const d = 2 * (yh - y) * yh * (1 - yh);
      return { enunciado: 'Una neurona de salida con sigmoide responde $\\hat y = ' + yh + '$ y el objetivo es $y = ' + y + '$. Con pérdida $(\\hat y - y)^2$, ¿cuánto vale su error $\\delta$?',
        respuesta: d,
        explicacion: '$\\delta = 2(\\hat y - y)\\,\\hat y(1-\\hat y) = 2(' + (yh - y).toFixed(1) + ')\\cdot ' + (yh * (1 - yh)).toFixed(2) + ' = ' + d.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const d2 = r.pick([-0.2, -0.1, 0.1, 0.2]), w = r.pick([-0.8, -0.5, 0.5, 0.8]), h = r.pick([0.2, 0.5, 0.8]);
      const d1 = d2 * w * h * (1 - h);
      return { enunciado: 'El error de la salida es $\\delta_2 = ' + d2 + '$. Una neurona oculta con sigmoide tiene activación $h = ' + h + '$ y se une a la salida con peso $' + w + '$. ¿Cuánto vale su error $\\delta_1$?',
        respuesta: d1,
        explicacion: '$\\delta_1 = \\delta_2\\, w\\, h(1-h) = ' + d2 + '\\cdot(' + w + ')\\cdot ' + (h * (1 - h)).toFixed(2) + ' = ' + d1.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Un peso vale 0.3, su gradiente es 0.05 y la tasa de aprendizaje es 2. ¿Cuánto vale tras un paso?', respuesta: 0.2, tolerancia: 0.001,
    explicacion: '$w - \\eta\\,g = 0.3 - 2 \\cdot 0.05 = 0.2$.' },
  { tipo: 'opcion', enunciado: 'La comprobación de gradientes da un error relativo de $3 \\cdot 10^{-11}$. ¿Qué concluyes?',
    opciones: ['El gradiente de la retropropagación es correcto', 'Hay un error grave', 'Hay que usar un $h$ más grande', 'La red está saturada'], correcta: 0,
    explicacion: 'Un error relativo de $10^{-7}$ o menos indica que los dos cálculos coinciden; $3\\cdot 10^{-11}$ está muy por debajo.' },
  { tipo: 'multiple', enunciado: 'Marca las causas por las que el error $\\delta$ de una neurona oculta puede ser casi 0.',
    opciones: ['Su activación está saturada (derivada casi 0)', 'El peso que la une con la salida es casi 0', 'La red ya acierta exactamente ($\\hat y = y$)', 'Su entrada $x$ es muy grande'], correctas: [0, 1, 2],
    explicacion: '$\\delta_1 = \\delta_2 w\\,\\sigma\'(z)$: cualquiera de los tres factores a cero lo anula, y $\\delta_2$ es 0 si $\\hat y = y$. Una entrada grande no anula $\\delta$ por sí misma (afecta al gradiente del peso, no al error de la neurona).' },
  { tipo: 'opcion', enunciado: 'Con <code>x</code> de forma <code>(2,)</code> y <code>delta1</code> de forma <code>(2,)</code>, ¿qué línea da el gradiente de <code>W1</code> (fila = neurona oculta, columna = entrada)?',
    opciones: ['<code>np.outer(delta1, x)</code>', '<code>np.outer(x, delta1)</code>', '<code>delta1 * x</code>', '<code>delta1 @ x</code>'], correcta: 0,
    explicacion: '<code>np.outer(delta1, x)[j, i] = delta1[j] * x[i]</code>: error de la neurona $j$ por la entrada $i$. La segunda opción da la traspuesta; las dos últimas dan un vector o un número.' },
  { tipo: 'vf', enunciado: 'En sentido estricto, «retropropagación» nombra solo el cálculo del gradiente; mover los pesos es tarea del descenso de gradiente.', correcta: true,
    explicacion: 'La retropropagación calcula los gradientes; el optimizador (descenso de gradiente u otro) decide cómo usarlos. En la práctica la palabra se usa a menudo para todo el proceso.' }
]);
