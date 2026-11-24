/* Banco de preguntas de ia-2.1.3 · Funciones de activación */
Quiz.registrar('ia-2.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué ocurre si una red de varias capas no tiene ninguna función de activación (o usa la identidad)?',
    opciones: ['Equivale a una sola capa lineal', 'Aprende más rápido y mejor', 'No se puede calcular la salida', 'Solo funciona con dos entradas'], correcta: 0,
    explicacion: '$W_2(W_1\\vb{x} + \\vb{b}_1) + \\vb{b}_2 = (W_2W_1)\\vb{x} + (W_2\\vb{b}_1 + \\vb{b}_2)$: el resultado es una sola capa lineal, con frontera recta.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const z = r.pick([-3, -2, -1.5, -0.5, 0, 0.5, 1.5, 2, 3]);
      return { enunciado: 'Calcula $\\operatorname{ReLU}(' + z + ')$.', respuesta: Math.max(0, z), tolAbs: 0.001,
        explicacion: 'ReLU devuelve el mayor de 0 y $z$: $\\max(0, ' + z + ') = ' + Math.max(0, z) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const s = r.pick([0.1, 0.2, 0.3, 0.5, 0.7, 0.8, 0.9]);
      const d = Math.round(s * (1 - s) * 10000) / 10000;
      return { enunciado: 'Una neurona sigmoide tiene salida $\\sigma(z) = ' + s + '$. ¿Cuánto vale la derivada $\\sigma\'(z)$ en ese punto?', respuesta: d, tolAbs: 0.001,
        explicacion: '$\\sigma\'(z) = \\sigma(z)(1 - \\sigma(z)) = ' + s + '\\cdot ' + Math.round((1 - s) * 10) / 10 + ' = ' + d + '$.' };
    } },
  { tipo: 'numerica', enunciado: '¿Cuál es el valor máximo de la derivada de la sigmoide?', respuesta: 0.25, tolerancia: 0.001,
    explicacion: 'Se alcanza en $z = 0$: $\\sigma(0)(1 - \\sigma(0)) = 0.5 \\cdot 0.5 = 0.25$.' },
  { tipo: 'opcion', enunciado: '¿Entre qué valores está la salida de la tangente hiperbólica?',
    opciones: ['Entre −1 y 1', 'Entre 0 y 1', 'Entre 0 e infinito', 'Entre −infinito e infinito'], correcta: 0,
    explicacion: '$\\tanh$ es una S centrada en el origen que tiende a −1 por la izquierda y a 1 por la derecha. Entre 0 y 1 está la sigmoide; de 0 a infinito, ReLU.' },
  { tipo: 'vf', enunciado: 'Una neurona sigmoide saturada (con $z$ muy grande) y equivocada corrige sus pesos rápidamente porque su error es grande.', correcta: false,
    explicacion: 'La corrección lleva el factor $\\sigma\'(z)$, que es casi 0 en la zona saturada. Por mucho que se equivoque, aprende muy despacio.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre ReLU.',
    opciones: ['Su derivada vale 1 para todo $z$ positivo', 'No se satura para valores positivos', 'Una neurona con $z \\lt 0$ en todos los ejemplos deja de aprender', 'Su salida está siempre entre 0 y 1'], correctas: [0, 1, 2],
    explicacion: 'ReLU deja pasar los positivos tal cual (sin techo), con pendiente 1. Si $z$ es siempre negativo, la derivada es 0: es una ReLU muerta.' },
  { tipo: 'opcion', enunciado: '¿Qué problema intenta evitar Leaky ReLU?',
    opciones: ['Que las neuronas mueran al quedarse con $z \\lt 0$', 'Que la salida supere 1', 'Que la red sea lineal', 'Que se use demasiada memoria'], correcta: 0,
    explicacion: 'Para $z \\le 0$ da $0.01z$, con derivada 0.01: pequeña, pero no cero, así que la neurona puede recuperarse.' },
  { tipo: 'opcion', enunciado: '¿Qué activación usa <code>MLPClassifier</code> de scikit-learn en las capas ocultas si no se indica otra?',
    opciones: ["<code>'relu'</code>", "<code>'logistic'</code>", "<code>'tanh'</code>", "<code>'identity'</code>"], correcta: 0,
    explicacion: "El valor por defecto del parámetro <code>activation</code> es <code>'relu'</code>." },
  { tipo: 'numerica', enunciado: 'Una capa sin activación calcula $h = 2x + 3$ y la siguiente $y = 4h - 1$. ¿Qué peso tiene la neurona única equivalente?', respuesta: 8, tolerancia: 0.001,
    explicacion: '$y = 4(2x + 3) - 1 = 8x + 11$: peso 8 y sesgo 11.' },
  { tipo: 'opcion', enunciado: '¿Qué imprime <code>print(np.maximum(0, np.array([-1.0, 2.0])))</code>?',
    opciones: ['<code>[0. 2.]</code>', '<code>[-1. 2.]</code>', '<code>2.0</code>', '<code>[0. 0.]</code>'], correcta: 0,
    explicacion: '<code>np.maximum</code> compara elemento a elemento: el mayor de 0 y −1 es 0, y el de 0 y 2 es 2.' },
  { tipo: 'vf', enunciado: 'En la capa de salida de un clasificador «sí o no» conviene usar ReLU porque es la activación por defecto.', correcta: false,
    explicacion: 'La salida depende de la tarea: para «sí o no» se usa la sigmoide, que da una probabilidad entre 0 y 1. ReLU es la opción por defecto en las capas ocultas.' }
]);
