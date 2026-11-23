/* Banco de preguntas de ia-1.2.3 · La función softmax */
Quiz.registrar('ia-1.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué garantiza la softmax sobre sus salidas?',
    opciones: ['Son positivas y suman 1', 'Son enteros entre 0 y 9', 'Son iguales a las puntuaciones de entrada', 'Suman 0'], correcta: 0,
    explicacion: 'Cada exponencial es positiva, y al dividir entre su suma, el total es 1: un reparto de probabilidad.' },
  { tipo: 'numerica', enunciado: 'Calcula la probabilidad de la primera clase en la softmax de $(2, 1, 0)$.', respuesta: 0.6652, tolerancia: 0.003,
    explicacion: '$e^2/(e^2 + e^1 + e^0) = 7.389/11.107 \\approx 0.665$.' },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const a = r.int(0, 4), b = r.int(0, 4), c = r.int(0, 4);
      const ea = Math.exp(a), s = ea + Math.exp(b) + Math.exp(c), p = ea / s;
      return { enunciado: 'Calcula la probabilidad de la primera clase en la softmax de $(' + a + ', ' + b + ', ' + c + ')$.', respuesta: p,
        explicacion: '$e^{' + a + '}/(e^{' + a + '} + e^{' + b + '} + e^{' + c + '}) = ' + ea.toFixed(3) + '/' + s.toFixed(3) + ' \\approx ' + p.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const p = r.pick([0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 0.9]), K = r.pick([3, 5, 10]);
      return { enunciado: 'Un clasificador de ' + K + ' clases da probabilidad ' + p + ' a la clase verdadera de un ejemplo. ¿Cuál es la entropía cruzada de ese ejemplo?', respuesta: -Math.log(p),
        explicacion: 'Con la etiqueta en one-hot, solo cuenta la clase verdadera: $-\\ln ' + p + ' \\approx ' + (-Math.log(p)).toFixed(4) + '$. El número de clases no interviene.' };
    } },
  { tipo: 'vf', enunciado: 'Sumar 100 a todas las puntuaciones cambia las probabilidades que da la softmax.', correcta: false,
    explicacion: 'El factor $e^{100}$ aparece arriba y abajo y se cancela. Por eso se puede restar el máximo para evitar el desbordamiento.' },
  { tipo: 'opcion', enunciado: '¿Por qué se resta el máximo de las puntuaciones antes de calcular la softmax?',
    opciones: ['Para que ninguna exponencial desborde a infinito, sin cambiar el resultado', 'Para que las probabilidades sumen 1', 'Para que la clase más probable sea siempre la primera', 'Para que la pérdida sea menor'], correcta: 0,
    explicacion: 'Tras restar el máximo, la mayor puntuación es 0 y ninguna exponencial pasa de 1. Sin ese paso, $e^{1000}$ da <code>inf</code> y la división, <code>nan</code>.' },
  { tipo: 'opcion', enunciado: 'Con 4 clases (0 a 3), ¿cómo se escribe la etiqueta 2 en codificación one-hot?',
    opciones: ['$(0, 0, 1, 0)$', '$(0, 1, 0, 0)$', '$(2, 2, 2, 2)$', '$(0, 0, 2, 0)$'], correcta: 0,
    explicacion: 'Un 1 en la posición 2 (contando desde 0) y ceros en las demás. Es la fila 2 de <code>np.eye(4)</code>.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el clasificador de dígitos de esta clase.',
    opciones: ['Su matriz de pesos tiene forma (64, 10)', 'Su gradiente es $X^{\\mathsf T}(P - Y)/n$', 'Con pesos casi cero, su pérdida inicial es cercana a $\\ln 10$', 'Puede responder «esto no es un dígito»'], correctas: [0, 1, 2],
    explicacion: '64 píxeles por 10 clases; el gradiente tiene la misma forma que en la regresión logística; con todo a $1/10$, la pérdida es $\\ln 10 \\approx 2.303$. La softmax siempre reparte el 100 % entre los 10 dígitos, así que no puede decir «ninguno».' },
  { tipo: 'opcion', enunciado: 'Un ejemplo tiene puntuaciones $(2, 1, 0)$ y su clase verdadera es la primera. ¿Cuál es $\\vb p - \\vb y$, aproximadamente?',
    opciones: ['$(-0.335, 0.245, 0.090)$', '$(0.665, 0.245, 0.090)$', '$(1, 0, 0)$', '$(0.335, -0.245, -0.090)$'], correcta: 0,
    explicacion: 'Las probabilidades son $(0.665, 0.245, 0.090)$ y la etiqueta one-hot $(1, 0, 0)$. La resta da la primera opción; sus componentes suman 0.' },
  { tipo: 'vf', enunciado: 'Con dos clases y puntuaciones $(z, 0)$, la softmax da a la primera clase la probabilidad $\\sigma(z)$, la sigmoide.', correcta: true,
    explicacion: '$e^z/(e^z + e^0) = e^z/(e^z + 1) = 1/(1 + e^{-z}) = \\sigma(z)$.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>np.argmax(P, axis=1)</code> si <code>P</code> tiene forma (450, 10)?',
    opciones: ['Da, para cada una de las 450 filas, la posición de la mayor probabilidad: la clase predicha', 'Da la mayor probabilidad de toda la tabla', 'Suma las probabilidades de cada fila', 'Da, para cada clase, el ejemplo más probable'], correcta: 0,
    explicacion: 'Con <code>axis=1</code> trabaja a lo largo de las columnas de cada fila, y devuelve un array de forma (450,) con un número del 0 al 9 por ejemplo.' },
  { tipo: 'opcion', enunciado: 'En la matriz de confusión del bloque 9, ¿qué significa que la posición (fila 8, columna 1) valga 4?',
    opciones: ['Que cuatro imágenes de un 8 se clasificaron como 1', 'Que cuatro imágenes de un 1 se clasificaron como 8', 'Que el 8 se acertó cuatro veces', 'Que hubo cuatro unos en la prueba'], correcta: 0,
    explicacion: 'Las filas son la clase verdadera y las columnas la predicha: C[i, j] cuenta los ejemplos de la clase i predichos como j.' }
]);
