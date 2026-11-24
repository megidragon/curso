/* Banco de preguntas de ia-2.1.1 · La neurona artificial y el perceptrón */
Quiz.registrar('ia-2.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué calcula una neurona artificial de umbral antes de decidir?',
    opciones: ['Una suma de sus entradas multiplicadas por sus pesos, más el sesgo', 'El producto de todas sus entradas', 'La media de sus pesos', 'La entrada más grande'], correcta: 0,
    explicacion: 'La neurona calcula $z = w_1x_1 + \\dots + w_nx_n + b$ y decide 1 si $z \\ge 0$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w1 = r.pick([-2, -1, 1, 2, 3]), w2 = r.pick([-2, -1, 1, 2]), b = r.pick([-3, -2, -1, 0, 1]);
      const x1 = r.int(0, 2), x2 = r.int(0, 2);
      const z = w1 * x1 + w2 * x2 + b;
      return { enunciado: 'Una neurona tiene pesos $w = (' + w1 + ', ' + w2 + ')$ y sesgo $b = ' + b + '$. Calcula su puntuación $z$ para la entrada $x = (' + x1 + ', ' + x2 + ')$.',
        respuesta: z, tolAbs: 0.001,
        explicacion: '$z = ' + w1 + '\\cdot ' + x1 + ' + (' + w2 + ')\\cdot ' + x2 + ' + (' + b + ') = ' + z + '$.' };
    } },
  { tipo: 'vf', enunciado: 'En la regla del perceptrón, los pesos se modifican también cuando la neurona acierta.', correcta: false,
    explicacion: 'Si acierta, $y - \\hat y = 0$ y la corrección $\\eta(y - \\hat y)x_i$ es cero: solo corrige cuando falla.' },
  { tipo: 'opcion', enunciado: 'Una neurona dice 0 en un ejemplo cuya respuesta correcta es 1. Con $\\eta = 1$, ¿cómo cambia el peso $w_i$?',
    opciones: ['Se le suma la entrada $x_i$', 'Se le resta la entrada $x_i$', 'Se pone a cero', 'No cambia'], correcta: 0,
    explicacion: '$y - \\hat y = 1 - 0 = +1$, así que $w_i \\leftarrow w_i + x_i$. La suma $z$ sube y la próxima vez es más fácil decir 1.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w1 = r.int(-2, 2), w2 = r.int(-2, 2), b = r.int(-2, 2);
      const casos = [[0, 0], [0, 1], [1, 0], [1, 1]];
      const i = r.int(0, 3), x = casos[i];
      const y = r.int(0, 1);
      const z = w1 * x[0] + w2 * x[1] + b, pred = z >= 0 ? 1 : 0;
      const nb = b + (y - pred);
      return { enunciado: 'Perceptrón con $\\eta = 1$, pesos $w = (' + w1 + ', ' + w2 + ')$ y sesgo $b = ' + b + '$. Ve el ejemplo $x = (' + x[0] + ', ' + x[1] + ')$ con respuesta correcta $y = ' + y + '$. ¿Cuánto vale el sesgo tras procesarlo? (Decide 1 si $z \\ge 0$.)',
        respuesta: nb, tolAbs: 0.001,
        explicacion: '$z = ' + z + '$, así que $\\hat y = ' + pred + '$. ' + (pred === y ? 'Acierta: el sesgo no cambia, sigue en $' + b + '$.' : 'Falla: $b \\leftarrow ' + b + ' + (' + y + ' - ' + pred + ') = ' + nb + '$.') };
    } },
  { tipo: 'multiple', enunciado: 'Marca todo lo que es cierto sobre la frontera de decisión de una neurona con dos entradas.',
    opciones: ['Es una recta', 'Está formada por los puntos con $z = 0$', 'Si se multiplican pesos y sesgo por 2, no se mueve', 'Siempre pasa por el origen'], correctas: [0, 1, 2],
    explicacion: 'Es la recta $w_1x_1 + w_2x_2 + b = 0$; multiplicar todo por 2 da la misma recta. Solo pasa por el origen si $b = 0$.' },
  { tipo: 'opcion', enunciado: 'Con $w = (1, 1)$, ¿qué sesgo convierte la neurona en la puerta O (decide 1 si $z \\ge 0$)?',
    opciones: ['$b = -0.5$', '$b = -1.5$', '$b = -2.5$', '$b = 0.5$'], correcta: 0,
    explicacion: 'Con $b = -0.5$: (0,0) da $-0.5$ (0) y los demás casos dan $0.5$ o $1.5$ (1). Con $-1.5$ sería la puerta Y; con $0.5$, (0,0) daría 1.' },
  { tipo: 'vf', enunciado: 'Si existe una recta que separa perfectamente las dos clases, la regla del perceptrón termina encontrando una tras un número finito de correcciones.', correcta: true,
    explicacion: 'Es el teorema de convergencia del perceptrón (Novikoff). Si no existe tal recta, no hay garantía.' },
  { tipo: 'opcion', enunciado: '¿Cuál es la diferencia principal entre el perceptrón y la regresión logística?',
    opciones: ['El perceptrón decide con un escalón y solo corrige al fallar; la logística da una probabilidad con la sigmoide', 'La regresión logística tiene frontera curva y el perceptrón recta', 'El perceptrón no tiene sesgo', 'La regresión logística no usa pesos'], correcta: 0,
    explicacion: 'Las dos calculan $z = \\vb{w}\\cdot\\vb{x} + b$ y tienen frontera recta. Cambia la función final (escalón o sigmoide) y la forma de aprender.' },
  { tipo: 'opcion', enunciado: '¿Qué imprime <code>print((np.array([[1, 0], [0, 1]]) @ np.array([2.0, -1.0]) - 0.5 &gt;= 0).astype(int))</code>?',
    opciones: ['<code>[1 0]</code>', '<code>[0 1]</code>', '<code>[1 1]</code>', '<code>[2. -1.]</code>'], correcta: 0,
    explicacion: 'Las sumas son $2 - 0.5 = 1.5$ y $-1 - 0.5 = -1.5$; la comparación da <code>[True False]</code> y <code>astype(int)</code> lo convierte en <code>[1 0]</code>.' },
  { tipo: 'vf', enunciado: 'La neurona artificial es una copia fiel del funcionamiento de una neurona del cerebro.', correcta: false,
    explicacion: 'Solo se inspira en ella: recibe señales, las combina y dispara o no. Los modelos sencillos como el de McCulloch y Pitts se llaman a veces «caricaturas».' },
  { tipo: 'opcion', enunciado: 'En el atributo <code>coef_</code> de un <code>Perceptron</code> de scikit-learn ya entrenado, ¿qué hay?',
    opciones: ['Los pesos de las entradas', 'El sesgo', 'El acierto', 'El número de épocas'], correcta: 0,
    explicacion: '<code>coef_</code> guarda los pesos; el sesgo está en <code>intercept_</code> y el acierto lo da <code>score</code>.' }
]);
