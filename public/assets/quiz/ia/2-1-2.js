/* Banco de preguntas de ia-2.1.2 · El muro del XOR */
Quiz.registrar('ia-2.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué significa que dos clases de puntos del plano sean linealmente separables?',
    opciones: ['Que existe una recta que deja cada clase a un lado', 'Que los puntos están alineados', 'Que hay el mismo número de puntos en cada clase', 'Que los puntos de una clase están más cerca del origen'], correcta: 0,
    explicacion: 'Separable con una recta: existe $\\vb{w}, b$ con $\\vb{w}\\cdot\\vb{x} + b \\gt 0$ en una clase y $\\lt 0$ en la otra.' },
  { tipo: 'opcion', enunciado: '¿Cuál es la tabla del XOR para las entradas (0,0), (0,1), (1,0), (1,1)?',
    opciones: ['0, 1, 1, 0', '0, 0, 0, 1', '0, 1, 1, 1', '1, 0, 0, 1'], correcta: 0,
    explicacion: 'El XOR da 1 solo cuando las entradas son distintas. 0,0,0,1 es la Y; 0,1,1,1 la O; 1,0,0,1 el XNOR.' },
  { tipo: 'vf', enunciado: 'Con suficientes épocas, el perceptrón de una sola neurona termina aprendiendo el XOR.', correcta: false,
    explicacion: 'No existe ninguna recta que lo separe, así que ninguna neurona sola puede acertar los cuatro casos, por muchas épocas que se entrene.' },
  { tipo: 'numerica', enunciado: '¿Cuántos de los cuatro casos del XOR puede acertar, como máximo, una sola neurona de umbral?', respuesta: 3, tolerancia: 0.001,
    explicacion: 'Cualquier recta deja al menos un caso en el lado equivocado; la búsqueda del bloque 2 no pasa de 3 aciertos.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const casos = [[0, 0], [0, 1], [1, 0], [1, 1]];
      const x = casos[r.int(0, 3)];
      const b1 = r.pick([-0.5, -1.5]);
      const z = x[0] + x[1] + b1;
      return { enunciado: 'Una neurona oculta tiene pesos $(1, 1)$ y sesgo $' + b1 + '$. ¿Qué valor (0 o 1) da para la entrada $(' + x[0] + ', ' + x[1] + ')$? (Escalón: 1 si $z \\ge 0$.)',
        respuesta: z >= 0 ? 1 : 0, tolAbs: 0.001,
        explicacion: '$z = ' + x[0] + ' + ' + x[1] + ' + (' + b1 + ') = ' + z + '$, así que vale ' + (z >= 0 ? 1 : 0) + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const casos = [[0, 0], [0, 1], [1, 0], [1, 1]];
      const i = r.int(0, 3), x = casos[i];
      const h1 = (x[0] + x[1] - 0.5) >= 0 ? 1 : 0, h2 = (x[0] + x[1] - 1.5) >= 0 ? 1 : 0;
      const z = h1 - h2 - 0.5;
      return { enunciado: 'En la red XOR de la clase ($h_1$ = O con sesgo −0.5, $h_2$ = Y con sesgo −1.5, salida $h_1 - h_2 - 0.5$), ¿cuánto vale la puntuación de la neurona de salida para la entrada $(' + x[0] + ', ' + x[1] + ')$?',
        respuesta: z, tolAbs: 0.001,
        explicacion: '$h_1 = ' + h1 + '$, $h_2 = ' + h2 + '$, y $' + h1 + ' - ' + h2 + ' - 0.5 = ' + z + '$.' };
    } },
  { tipo: 'multiple', enunciado: 'Marca las puertas lógicas de dos entradas que una sola neurona de umbral puede representar.',
    opciones: ['Y', 'O', 'NO-Y (NAND)', 'XOR', 'XNOR'], correctas: [0, 1, 2],
    explicacion: 'Y, O y NAND son separables. XOR y XNOR son las dos únicas funciones de dos entradas que no lo son.' },
  { tipo: 'opcion', enunciado: 'En la red XOR, ¿a qué punto $(h_1, h_2)$ de la capa oculta van las entradas (0, 1) y (1, 0)?',
    opciones: ['A (1, 0) las dos', 'A (0, 1) y (1, 0), respectivamente', 'A (1, 1) las dos', 'A (0, 0) las dos'], correcta: 0,
    explicacion: 'Las dos tienen una sola entrada a 1: la O ($h_1$) se enciende y la Y ($h_2$) no. Juntarlas en un mismo punto es lo que hace el problema separable.' },
  { tipo: 'vf', enunciado: 'Minsky y Papert creían que ninguna red, ni siquiera con varias capas, podía calcular el XOR.', correcta: false,
    explicacion: 'Sabían que con varias capas sí se podía. El problema de la época era que nadie sabía cómo entrenar redes de varias capas.' },
  { tipo: 'opcion', enunciado: 'Si <code>W1</code> tiene una fila por neurona oculta y <code>X</code> una fila por ejemplo, ¿cómo se calcula la capa oculta?',
    opciones: ['<code>escalon(X @ W1.T + b1)</code>', '<code>escalon(W1 @ X + b1)</code>', '<code>escalon(X * W1 + b1)</code>', '<code>escalon(X + W1 + b1)</code>'], correcta: 0,
    explicacion: 'Cada fila de <code>X</code> debe multiplicarse por cada fila de <code>W1</code>: eso es <code>X @ W1.T</code>, de forma (ejemplos, neuronas). Luego se suma el sesgo y se aplica el escalón.' },
  { tipo: 'opcion', enunciado: '¿Qué hace la capa oculta en la red que resuelve el XOR?',
    opciones: ['Transforma los casos en puntos nuevos que una recta sí puede separar', 'Memoriza las cuatro respuestas', 'Cambia las respuestas correctas', 'Elimina el caso (1, 1)'], correcta: 0,
    explicacion: 'Recoloca los datos: en el plano $(h_1, h_2)$ los rojos coinciden en (1, 0) y la neurona de salida los separa con una recta.' }
]);
