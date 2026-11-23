/* Banco de preguntas de ia-1.2.2 · Entropía cruzada */
Quiz.registrar('ia-1.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Un pronosticador anuncia lluvia con un 99 % y no llueve. Otro anunció un 60 % y tampoco llueve. Según la entropía cruzada, ¿quién recibe más pérdida?',
    opciones: ['El del 99 %, unas cinco veces más', 'El del 60 %, por ser indeciso', 'Los dos lo mismo, porque los dos fallaron', 'Ninguno, porque la pérdida solo cuenta los aciertos'], correcta: 0,
    explicacion: 'La pérdida es $-\\ln$ de la probabilidad dada a lo que ocurrió: $-\\ln 0.01 \\approx 4.605$ frente a $-\\ln 0.4 \\approx 0.916$.' },
  { tipo: 'numerica', enunciado: 'Un ejemplo con $y = 1$ recibe $p = 0.5$. ¿Cuál es su entropía cruzada?', respuesta: 0.6931, tolerancia: 0.002,
    explicacion: '$-\\ln 0.5 \\approx 0.693$: la pérdida de un modelo que no sabe nada.' },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const y = r.int(0, 1), p = r.pick([0.1, 0.2, 0.3, 0.6, 0.7, 0.8, 0.9]);
      const q = y === 1 ? p : 1 - p, l = -Math.log(q);
      return { enunciado: 'Un ejemplo tiene etiqueta $y = ' + y + '$ y el modelo le da probabilidad de clase 1 $p = ' + p + '$. ¿Cuál es su pérdida de entropía cruzada?', respuesta: l,
        explicacion: 'La probabilidad dada a lo que ocurrió es ' + (y === 1 ? '$p = ' + p + '$' : '$1 - p = ' + (+q.toFixed(2)) + '$') + ', y la pérdida es $-\\ln(' + (+q.toFixed(2)) + ') \\approx ' + l.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const x = r.int(1, 5), y = r.int(0, 1), g = (0.5 - y) * x;
      return { enunciado: 'Un modelo con $w = 0$ y $b = 0$ ve un ejemplo con $x = ' + x + '$ y $y = ' + y + '$. ¿Cuánto vale $\\partial\\ell/\\partial w$?', respuesta: g,
        explicacion: 'Con pesos cero, $p = \\sigma(0) = 0.5$. El gradiente es $(p - y)\\,x = (0.5 - ' + y + ')\\cdot ' + x + ' = ' + g + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Cuál es la derivada de la entropía cruzada de un ejemplo respecto a su puntuación $z$, si $p = \\sigma(z)$?',
    opciones: ['$p - y$', '$2(p - y)$', '$(p - y)\\,p(1-p)$', '$-\\ln p$'], correcta: 0,
    explicacion: 'Al multiplicar $\\partial\\ell/\\partial p = -y/p + (1-y)/(1-p)$ por $\\sigma\'(z) = p(1-p)$, todo se simplifica a $p - y$. La opción con $p(1-p)$ es la del error cuadrático (salvo el 2).' },
  { tipo: 'vf', enunciado: 'Con el error cuadrático y una sigmoide, un modelo que da $p \\approx 0.001$ a un ejemplo de clase 1 recibe un gradiente muy pequeño respecto a $z$.', correcta: true,
    explicacion: 'Su pendiente respecto a $z$ es $2(p-y)\\,p(1-p)$, y el factor $p(1-p)$ es diminuto cuando $p$ está cerca de 0. Por eso el error cuadrático aprende muy despacio justo cuando el modelo más se equivoca.' },
  { tipo: 'vf', enunciado: 'Una entropía cruzada de 0.29 significa que el modelo acierta el 71 % de los ejemplos.', correcta: false,
    explicacion: 'La entropía cruzada mide la calidad de las probabilidades, no el porcentaje de aciertos. En el bloque 7, con pérdida 0.289, el acierto es 0.85.' },
  { tipo: 'multiple', enunciado: 'Marca todo lo que es cierto sobre la verosimilitud $\\mathcal{L}$ de un conjunto de ejemplos.',
    opciones: ['Es el producto de las probabilidades que el modelo da a lo ocurrido', 'Vale 1 si el modelo acierta todo con total seguridad', 'Con muchos ejemplos puede redondearse a 0 en el ordenador', 'Cuanto mayor es, mayor es la entropía cruzada'], correctas: [0, 1, 2],
    explicacion: 'La entropía cruzada es $-\\ln(\\mathcal{L})/n$: cuanto mayor la verosimilitud, menor la pérdida. Por eso maximizar una equivale a minimizar la otra.' },
  { tipo: 'opcion', enunciado: 'En NumPy, ¿qué línea calcula el gradiente de la entropía cruzada respecto a los pesos <code>w</code>, con <code>X</code> de forma (n, d)?',
    opciones: ['<code>X.T @ (p - y) / n</code>', '<code>X @ (p - y) / n</code>', '<code>np.mean(p - y)</code>', '<code>(p - y) @ w / n</code>'], correcta: 0,
    explicacion: 'Cada componente es $\\frac1n\\sum_i (p_i - y_i)x_{ij}$, que en matrices es $X^{\\mathsf T}(\\vb p - \\vb y)/n$, de forma (d,). <code>np.mean(p - y)</code> es el gradiente respecto a $b$.' },
  { tipo: 'opcion', enunciado: 'La pérdida de tu entrenamiento sale <code>inf</code>. ¿Cuál es la causa más probable?',
    opciones: ['Alguna probabilidad es exactamente 0 o 1 y la etiqueta es la contraria', 'La tasa de aprendizaje es demasiado pequeña', 'Has usado <code>np.mean</code> en lugar de <code>np.sum</code>', 'Hay más ejemplos de la clase 0 que de la 1'], correcta: 0,
    explicacion: 'Si $p = 1$ y $y = 0$, la pérdida es $-\\ln 0 = \\infty$. Se evita recortando con <code>np.clip(p, 1e-15, 1 - 1e-15)</code>.' },
  { tipo: 'numerica', enunciado: 'Cuatro ejemplos con probabilidades dadas a lo ocurrido 0.9, 0.8, 0.7 y 0.4. ¿Cuál es su verosimilitud?', respuesta: 0.2016, tolerancia: 0.002,
    explicacion: '$0.9 \\cdot 0.8 \\cdot 0.7 \\cdot 0.4 = 0.2016$. Su $-\\ln$ dividido entre 4 es la entropía cruzada media, 0.400.' },
  { tipo: 'opcion', enunciado: 'Si los datos se pueden separar perfectamente con una recta y no hay regularización, ¿qué hace el descenso de gradiente con la regresión logística?',
    opciones: ['Hace crecer los pesos sin límite, porque la pérdida siempre puede bajar un poco más', 'Se detiene en cuanto acierta todos los ejemplos', 'Hace que todas las probabilidades valgan 0.5', 'Da un error de división por cero'], correcta: 0,
    explicacion: 'La pérdida se acerca a 0 sin llegar nunca, a medida que los pesos crecen (ejemplo 3). La regularización lo evita.' }
]);
