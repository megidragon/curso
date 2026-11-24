/* Banco de preguntas de ia-3.2.1 · Secuencias y la red recurrente simple */
Quiz.registrar('ia-3.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué tiene de especial un dato «en secuencia»?',
    opciones: ['El orden de sus elementos tiene significado', 'Todos sus elementos son iguales', 'Siempre son números enteros', 'Siempre tiene la misma longitud'], correcta: 0,
    explicacion: 'En una secuencia (un texto, una serie de temperaturas) el orden importa: «roma» y «amor» tienen las mismas letras y no significan lo mismo.' },
  { tipo: 'opcion', enunciado: '¿Qué es el estado oculto $h_t$ de una red recurrente?',
    opciones: ['Un vector que resume lo visto hasta el paso $t$ y pasa al paso siguiente', 'La respuesta correcta del paso $t$', 'El peso que multiplica al dato', 'El número de pasos de la secuencia'], correcta: 0,
    explicacion: 'Es la memoria de la red: la celda lo recibe, lo combina con el dato nuevo y devuelve uno actualizado.' },
  { tipo: 'vf', enunciado: 'En una red recurrente, cada paso de tiempo tiene sus propios pesos.', correcta: false,
    explicacion: 'Al contrario: la misma celda, con los mismos pesos, se aplica en todos los pasos. Por eso puede leer secuencias de cualquier longitud.' },
  { tipo: 'numerica', enunciado: 'Una celda de un número con $w = 0.5$, $u = 0.8$ y sesgo 0 parte de $h_0 = 0$ y lee $x_1 = 1$. ¿Cuánto vale $h_1 = \\tanh(w x_1 + u h_0)$? (Cuatro decimales.)', respuesta: 0.4621, tolerancia: 0.001,
    explicacion: '$0.5 \\cdot 1 + 0.8 \\cdot 0 = 0.5$ y $\\tanh(0.5) = 0.4621$.' },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const nx = r.int(1, 6), nh = r.int(2, 20);
      const total = nh * nx + nh * nh + 2 * nh;
      return { enunciado: '¿Cuántos parámetros tiene <code>nn.RNN(input_size=' + nx + ', hidden_size=' + nh + ')</code>?', respuesta: total,
        explicacion: '$W_x$: $' + nh + ' \\times ' + nx + ' = ' + (nh * nx) + '$. $W_h$: $' + nh + ' \\times ' + nh + ' = ' + (nh * nh) + '$. Dos sesgos de ' + nh + ': $' + (2 * nh) + '$. Total: $' + total + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const n = r.int(10, 60) * 10, L = r.int(2, 9) * 5;
      return { enunciado: 'Una serie de ' + n + ' valores se corta en ventanas de ' + L + ' valores, cada una con el valor siguiente como objetivo. ¿Cuántos ejemplos salen?', respuesta: n - L,
        explicacion: 'La ventana puede empezar en las posiciones 0 a ' + (n - L - 1) + ': $' + n + ' - ' + L + ' = ' + (n - L) + '$ ejemplos.' };
    } },
  { tipo: 'opcion', enunciado: 'Con <code>batch_first=True</code>, ¿qué forma espera <code>nn.RNN(1, 32)</code> para un lote de 64 ventanas de 30 valores?',
    opciones: ['(64, 30, 1)', '(64, 30)', '(30, 64, 1)', '(1, 30, 64)'], correcta: 0,
    explicacion: 'Lote, pasos y características por paso. Una serie de un solo número por paso necesita el último eje de tamaño 1.' },
  { tipo: 'opcion', enunciado: 'Quieres clasificar reseñas de cine como positivas o negativas. ¿Qué esquema de uso de la red recurrente encaja?',
    opciones: ['Una salida al final, tras leer toda la reseña', 'Una salida en cada palabra', 'Ninguna salida', 'Una salida al principio, antes de leer'], correcta: 0,
    explicacion: 'La respuesta es una sola etiqueta para toda la secuencia: se lee entera y se mira el estado del último paso.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre la red desenrollada en el tiempo.',
    opciones: ['Tiene una copia de la celda por cada paso', 'Todas las copias comparten los pesos', 'Se puede entrenar con retropropagación', 'Cada copia aprende pesos distintos'], correctas: [0, 1, 2],
    explicacion: 'Desenrollar es dibujar una copia por paso; las copias comparten pesos y la red resultante se entrena con retropropagación, sumando lo que aporta cada copia.' },
  { tipo: 'vf', enunciado: 'Si el peso recurrente $u$ (o la matriz $W_h$) es cero, la red recurrente no tiene memoria.', correcta: true,
    explicacion: 'Con $W_h = 0$, $h_t = \\tanh(W_x x_t + b)$ solo depende del dato actual.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, ¿por qué crece el error al predecir 100 pasos encadenados?',
    opciones: ['Cada predicción, un poco equivocada, entra en la ventana y empuja la siguiente', 'La red olvida sus pesos', 'El ruido de la serie crece con el tiempo', 'PyTorch pierde precisión'], correcta: 0,
    explicacion: 'Desde el segundo paso la red lee sus propias predicciones: los errores se acumulan.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>salida, h_n = capa(x)</code> con <code>nn.RNN</code>?',
    opciones: ['Los estados de todos los pasos y el estado del último paso', 'La predicción y la pérdida', 'Los pesos y los sesgos', 'El primer estado y el último'], correcta: 0,
    explicacion: '<code>salida</code> tiene un estado por paso, forma (lote, pasos, n_h) con <code>batch_first=True</code>; <code>h_n</code> solo el último, forma (capas, lote, n_h).' }
]);
