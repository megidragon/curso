/* Banco de preguntas de la plantilla. En una clase real: ≥ 10 preguntas, ≥ 3 tipos, ≥ 2 con datos aleatorios. */
Quiz.registrar('ia-0.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué mide la media aritmética de una lista de números?',
    opciones: ['El valor «central» alrededor del cual se reparten', 'El número más grande', 'Cuántos números hay', 'La diferencia entre el mayor y el menor'], correcta: 0,
    explicacion: 'La media es la suma de todos los valores dividida entre cuántos son: un único número que resume dónde está el «centro» de la lista.' },
  { tipo: 'numerica', enunciado: 'Calcula la media de 2, 4 y 9.', respuesta: 5, tolerancia: 0.001,
    explicacion: 'Se suman los tres valores, $2 + 4 + 9 = 15$, y se divide entre tres: $15 / 3 = 5$.' },
  { tipo: 'vf', enunciado: 'La media de una lista siempre es uno de los números de la lista.', correcta: false,
    explicacion: 'No tiene por qué: la media de 1 y 2 es 1.5, que no está en la lista.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(1, 9), b = r.int(1, 9), c = r.int(1, 9), d = r.int(1, 9);
      return { enunciado: 'Calcula la media de ' + a + ', ' + b + ', ' + c + ' y ' + d + '.', respuesta: (a + b + c + d) / 4,
        explicacion: 'Suma: $' + (a + b + c + d) + '$. Entre cuatro: $' + ((a + b + c + d) / 4) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué línea de Python calcula la media de la lista <code>notas</code>?',
    opciones: ['<code>sum(notas) / len(notas)</code>', '<code>len(notas) / sum(notas)</code>', '<code>sum(notas)</code>', '<code>max(notas) / 2</code>'], correcta: 0,
    explicacion: '<code>sum</code> suma los elementos y <code>len</code> dice cuántos hay; la media es el cociente en ese orden.' },
  { tipo: 'multiple', enunciado: 'Marca todo lo que es cierto sobre la media de 10, 10 y 40.',
    opciones: ['Vale 20', 'Es mayor que dos de los tres valores', 'Coincide con el valor que más se repite', 'Si el 40 pasa a ser 70, la media sube a 30'], correctas: [0, 1, 3],
    explicacion: '$(10+10+40)/3 = 20$, mayor que los dos dieces. El valor más repetido es 10, no 20. Con 70 en lugar de 40: $(10+10+70)/3 = 30$.' }
]);
