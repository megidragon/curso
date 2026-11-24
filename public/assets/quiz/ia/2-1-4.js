/* Banco de preguntas de ia-2.1.4 · El perceptrón multicapa */
Quiz.registrar('ia-2.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace cada capa de un perceptrón multicapa?',
    opciones: ['Multiplica por una matriz de pesos, suma un sesgo y aplica una activación', 'Ordena las entradas de mayor a menor', 'Elige la entrada más grande', 'Suma todas las entradas sin pesos'], correcta: 0,
    explicacion: 'Cada capa calcula $\\vb{a}^{(l)} = g(W^{(l)}\\vb{a}^{(l-1)} + \\vb{b}^{(l)})$: «matriz, sesgo, activación».' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 10), b = r.pick([3, 4, 5, 8, 16]), c = r.int(1, 5);
      const n = a * b + b + b * c + c;
      return { enunciado: '¿Cuántos parámetros (pesos y sesgos) tiene una red ' + a + '-' + b + '-' + c + '?', respuesta: n, tolAbs: 0.5,
        explicacion: 'Capa 1: $' + a + '\\cdot' + b + ' + ' + b + ' = ' + (a * b + b) + '$. Capa 2: $' + b + '\\cdot' + c + ' + ' + c + ' = ' + (b * c + c) + '$. Total: $' + n + '$.' };
    } },
  { tipo: 'numerica', enunciado: '¿Cuántos parámetros tiene una red 784-128-10?', respuesta: 101770, tolerancia: 0.0001,
    explicacion: '$784\\cdot128 + 128 = 100\\,480$ y $128\\cdot10 + 10 = 1\\,290$: total $101\\,770$.' },
  { tipo: 'opcion', enunciado: 'Con el convenio de la clase (una fila por neurona), ¿qué forma tiene la matriz de pesos de la primera capa de una red 784-128-10?',
    opciones: ['(128, 784)', '(784, 128)', '(128, 10)', '(784, 10)'], correcta: 0,
    explicacion: 'Una fila por cada una de las 128 neuronas de la capa y una columna por cada una de las 784 entradas. scikit-learn la guarda traspuesta, (784, 128).' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x1 = r.int(-2, 3), x2 = r.int(-2, 3);
      const z = [x1, -x1 + x2 - 2, 0.5 * x1 - x2 + 1];
      const h = z.map(function (v) { return Math.max(0, v); });
      const y = h[0] + 2 * h[1] - h[2] + 0.5;
      return { enunciado: 'Red 2-3-1 de la clase: $W^{(1)} = \\begin{pmatrix}1 & 0\\\\ -1 & 1\\\\ 0.5 & -1\\end{pmatrix}$, $\\vb{b}^{(1)} = (0, -2, 1)$, ReLU, $W^{(2)} = (1\\ \\ 2\\ \\ {-1})$, $b^{(2)} = 0.5$, salida sin activación. Calcula la salida para $\\vb{x} = (' + x1 + ', ' + x2 + ')$.',
        respuesta: y, tolAbs: 0.001,
        explicacion: '$\\vb{z}_1 = (' + z.join(', ') + ')$, ReLU: $(' + h.join(', ') + ')$. Salida: $' + h[0] + ' + 2\\cdot' + h[1] + ' - ' + h[2] + ' + 0.5 = ' + y + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Un lote de 16 ejemplos entra en una red 10-32-4. ¿Qué forma tiene la salida?',
    opciones: ['(16, 4)', '(4, 16)', '(16, 32)', '(10, 4)'], correcta: 0,
    explicacion: 'Una fila por ejemplo y una columna por neurona de salida: $(16, 10) \\to (16, 32) \\to (16, 4)$.' },
  { tipo: 'vf', enunciado: 'El teorema de aproximación universal garantiza que el entrenamiento encontrará los pesos que aproximan la función.', correcta: false,
    explicacion: 'Es un teorema de existencia: dice que esos pesos existen, no cómo encontrarlos ni cuántas neuronas hacen falta.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el teorema de aproximación universal.',
    opciones: ['Basta con una sola capa oculta', 'Se refiere a funciones continuas en una región acotada', 'Da el número exacto de neuronas necesario', 'Garantiza un buen resultado con ejemplos nuevos'], correctas: [0, 1],
    explicacion: 'Habla de una capa oculta y de funciones continuas en un compacto $K$. No da el tamaño de la red ni dice nada de generalizar.' },
  { tipo: 'opcion', enunciado: '¿Cuántas neuronas ocultas sigmoide hacen falta, en la construcción de la clase, para un «bulto»?',
    opciones: ['2: un escalón que sube y otro que se resta', '1', '3', '4'], correcta: 0,
    explicacion: 'El bulto es $\\sigma(k(x - a)) - \\sigma(k(x - c))$: dos neuronas ocultas y una salida que las resta.' },
  { tipo: 'opcion', enunciado: '¿Qué línea aplica una capa a un lote <code>A</code> (un ejemplo por fila) con <code>W</code> de forma (salidas, entradas)?',
    opciones: ['<code>A = g(A @ W.T + b)</code>', '<code>A = g(W @ A + b)</code>', '<code>A = g(A * W + b)</code>', '<code>A = g(A @ W) + b</code>'], correcta: 0,
    explicacion: '<code>A @ W.T</code> tiene forma (ejemplos, salidas); se suma el sesgo a cada fila y después se aplica la activación.' },
  { tipo: 'vf', enunciado: 'Existen funciones que una red profunda calcula con pocos nodos y que una red mucho menos profunda solo puede aproximar con un número exponencialmente mayor de nodos.', correcta: true,
    explicacion: 'Es el resultado de Telgarsky (2016). Por eso la profundidad suele ahorrar neuronas, aunque no lo garantiza para cualquier problema.' },
  { tipo: 'numerica', enunciado: '¿Cuántas capas con pesos tiene una red 784-256-128-10?', respuesta: 3, tolerancia: 0.001,
    explicacion: 'Hay una matriz de pesos entre cada par de capas consecutivas: 784→256, 256→128 y 128→10. La capa de entrada no tiene pesos.' }
]);
