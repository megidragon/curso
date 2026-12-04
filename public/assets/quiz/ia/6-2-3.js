/* Banco de preguntas de la clase ia-6.2.3 · La atención: mirar donde importa */
Quiz.registrar('ia-6.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué problema del codificador-decodificador clásico resuelve la atención?',
    opciones: ['Que toda la entrada tiene que caber en un vector de tamaño fijo', 'Que la softmax no suma 1', 'Que no se puede usar teacher forcing', 'Que el vocabulario de salida es pequeño'], correcta: 0,
    explicacion: 'Bahdanau, Cho y Bengio llamaron cuello de botella al vector de longitud fija; con atención el decodificador consulta todos los estados del codificador.' },
  { tipo: 'opcion', enunciado: '¿En qué orden calcula la atención el contexto de un paso?',
    opciones: ['Puntuar cada posición, softmax para obtener pesos, media ponderada de los estados', 'Media de los estados, softmax, puntuar', 'Softmax de los estados, puntuar, sumar', 'Elegir la posición con mayor puntuación y copiar su estado'], correcta: 0, mezclar: true,
    explicacion: 'Primero las puntuaciones $e_j$, luego los pesos $\\alpha = \\operatorname{softmax}(e)$ y por último $c = \\sum_j \\alpha_j h_j$.' },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const a = r.int(0, 3), b = r.int(0, 3), c = r.int(0, 3);
      const e = [a, b, c].map(Math.exp), s = e[0] + e[1] + e[2];
      return { enunciado: 'Puntuaciones $(' + a + ', ' + b + ', ' + c + ')$ sobre tres posiciones. ¿Qué peso de atención recibe la primera? (Tres decimales.)',
        respuesta: e[0] / s, explicacion: '$e^{' + a + '}/(e^{' + a + '} + e^{' + b + '} + e^{' + c + '}) \\approx ' + (e[0] / s).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const w = r.pick([[0.2, 0.3, 0.5], [0.1, 0.6, 0.3], [0.5, 0.25, 0.25], [0.7, 0.2, 0.1]]);
      const x = [r.int(1, 9), r.int(1, 9), r.int(1, 9)];
      const m = w[0] * x[0] + w[1] * x[1] + w[2] * x[2];
      return { enunciado: 'Pesos $(' + w.join(', ') + ')$ sobre los valores $' + x.join(', ') + '$. ¿Cuál es la media ponderada?',
        respuesta: m, explicacion: 'Los pesos suman 1: $' + w[0] + '\\cdot ' + x[0] + ' + ' + w[1] + '\\cdot ' + x[1] + ' + ' + w[2] + '\\cdot ' + x[2] + ' = ' + m.toFixed(2) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Si todas las puntuaciones son iguales, el contexto es la media aritmética de los estados del codificador.', correcta: true,
    explicacion: 'Cada peso vale $1/T$, y la media ponderada con pesos iguales es la media aritmética.' },
  { tipo: 'vf', enunciado: 'El contexto puede quedar fuera de la región que forman los estados del codificador.', correcta: false,
    explicacion: 'Es una media ponderada con pesos positivos que suman 1: siempre queda «entre» los estados (en su envolvente convexa, dice Wikipedia).' },
  { tipo: 'opcion', enunciado: 'Sin atención, ¿dónde se concentraron los errores del traductor de fechas?',
    opciones: ['En el día, lo primero que lee el codificador', 'En el año', 'En los guiones', 'Repartidos por igual'], correcta: 0,
    explicacion: 'En el bloque 6, 646 errores en la última cifra del día y 84 en la penúltima; el año salió siempre bien.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve <code>puntos.masked_fill(x == 0, float(\'-inf\'))</code>?',
    opciones: ['Para que el relleno reciba peso 0 tras la softmax', 'Para que la softmax sume 0', 'Para quitar el símbolo de inicio', 'Para que el gradiente sea infinito'], correcta: 0,
    explicacion: 'Donde la máscara vale <code>True</code> pone $-\\infty$, y $e^{-\\infty} = 0$.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de un mapa de atención.',
    opciones: ['Tiene una fila por símbolo escrito y una columna por posición de la entrada', 'Cada fila suma 1', 'Prueba con certeza qué posición influye más en el resultado', 'Bahdanau y sus coautores lo usaron para ver los alineamientos de sus traducciones'], correctas: [0, 1, 3],
    explicacion: 'Las filas son pesos de una softmax. Un peso alto es una pista, no una prueba: Wikipedia advierte que no siempre significa más influencia.' },
  { tipo: 'opcion', enunciado: 'Los pesos <code>alfa</code> tienen forma (8, 24) y los estados, (8, 24, 64). ¿Qué hace falta antes de <code>torch.bmm(…, estados)</code>?',
    opciones: ['<code>alfa.unsqueeze(1)</code>, para tener (8, 1, 24)', '<code>alfa.T</code>', 'Nada: <code>bmm</code> acepta dos dimensiones', '<code>estados.squeeze(1)</code>'], correcta: 0,
    explicacion: '<code>bmm</code> exige tensores de tres dimensiones; (8, 1, 24) por (8, 24, 64) da (8, 1, 64).' },
  { tipo: 'numerica', enunciado: 'Dos posiciones. ¿Qué diferencia de puntuaciones $e_1 - e_2$ da a la primera un peso de 0.9? (Dos decimales.)', respuesta: 2.197, tolerancia: 0.01,
    explicacion: '$e^{e_1 - e_2} = 0.9/0.1 = 9$, así que $e_1 - e_2 = \\ln 9 \\approx 2.20$.' }
]);
