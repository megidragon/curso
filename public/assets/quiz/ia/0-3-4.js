/* Banco de preguntas de la clase ia-0.3.4 · ¿Funciona? Cómo se mide un modelo */
Quiz.registrar('ia-0.3.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Un detector de una enfermedad que tiene 1 de cada 100 personas acierta el 99 %. ¿Qué puedes concluir?',
    opciones: ['Nada todavía: un detector que dice siempre «sano» también acierta el 99 %', 'Que es un detector excelente', 'Que detecta al 99 % de los enfermos', 'Que se equivoca con el 99 % de los sanos'], correcta: 0,
    explicacion: 'Con clases tan desequilibradas, la exactitud de la línea base ya es 0.99. Hay que mirar la exhaustividad: cuántos enfermos encuentra.' },
  { tipo: 'opcion', enunciado: 'Un filtro manda a la papelera un correo normal (positivo = spam). ¿Qué tipo de resultado es?',
    opciones: ['Falso positivo', 'Falso negativo', 'Verdadero positivo', 'Verdadero negativo'], correcta: 0,
    explicacion: 'Dijo «sí, es spam» cuando la respuesta real era «no»: falso positivo.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const vp = r.int(5, 40), fp = r.int(1, 20);
      return { enunciado: 'Un modelo tiene $VP = ' + vp + '$ y $FP = ' + fp + '$. ¿Cuál es su precisión?',
        respuesta: vp / (vp + fp), explicacion: 'Precisión $= VP/(VP+FP) = ' + vp + '/' + (vp + fp) + ' \\approx ' + (vp / (vp + fp)).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const vp = r.int(5, 40), fn = r.int(1, 20);
      return { enunciado: 'Un modelo tiene $VP = ' + vp + '$ y $FN = ' + fn + '$. ¿Cuál es su exhaustividad?',
        respuesta: vp / (vp + fn), explicacion: 'Exhaustividad $= VP/(VP+FN) = ' + vp + '/' + (vp + fn) + ' \\approx ' + (vp / (vp + fn)).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const p = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]), q = r.pick([0.4, 0.5, 0.6, 0.7]);
      const f = 2 * p * q / (p + q);
      return { enunciado: 'Precisión ' + p + ' y exhaustividad ' + q + '. ¿Cuánto vale $F_1$?',
        respuesta: f, explicacion: '$F_1 = 2 \\cdot ' + p + ' \\cdot ' + q + '/(' + p + ' + ' + q + ') \\approx ' + f.toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'En un detector de incendios, ¿qué métrica es la más importante?',
    opciones: ['La exhaustividad: que no se escape ningún fuego', 'La precisión: que no haya falsas alarmas', 'La exactitud', 'Ninguna: da igual'], correcta: 0,
    explicacion: 'Un falso negativo (fuego sin alarma) es mucho más caro que una falsa alarma. Importa no dejar escapar positivos: exhaustividad.' },
  { tipo: 'vf', enunciado: 'En la matriz de confusión de scikit-learn, las filas son las clases reales y las columnas las predichas.', correcta: true,
    explicacion: 'La casilla (i, j) cuenta los ejemplos de la clase real i que el modelo predijo como j.' },
  { tipo: 'opcion', enunciado: 'Un modelo tiene exactitud 0.99 en entrenamiento y 0.70 en validación. ¿Qué le pasa?',
    opciones: ['Sobreajuste', 'Subajuste', 'Nada: es un buen modelo', 'Fuga de datos seguro'], correcta: 0,
    explicacion: 'Mucho mejor en los datos que ya conoce que en los nuevos: brecha de 0.29, sobreajuste.' },
  { tipo: 'opcion', enunciado: 'Exactitud de entrenamiento 0.52 y de validación 0.50 en un problema de tres clases equilibradas. ¿Qué le pasa?',
    opciones: ['Subajuste: no aprende ni sus propios datos', 'Sobreajuste', 'Es un modelo perfecto', 'Ha memorizado el entrenamiento'], correcta: 0,
    explicacion: 'La brecha es pequeña, pero las dos exactitudes son bajas: el modelo es demasiado simple.' },
  { tipo: 'multiple', enunciado: 'Marca las métricas que NO usan los verdaderos negativos ($VN$).',
    opciones: ['Precisión', 'Exhaustividad', 'F1', 'Exactitud'], correctas: [0, 1, 2],
    explicacion: 'Precisión $VP/(VP+FP)$, exhaustividad $VP/(VP+FN)$ y F1 solo usan $VP$, $FP$ y $FN$. La exactitud sí cuenta $VN$, y por eso engaña cuando los negativos son mayoría.' },
  { tipo: 'opcion', enunciado: '¿Con qué datos se elige el valor de k del k-NN?',
    opciones: ['Con los de validación', 'Con los de prueba', 'Con los de entrenamiento, mirando su exactitud', 'Con todos juntos'], correcta: 0,
    explicacion: 'Se decide con validación y la prueba se mira una sola vez al final. Con el entrenamiento, k = 1 siempre parecería el mejor.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const a = r.pick([200, 300, 400]), b = r.pick([50, 100, 150]), c = r.pick([25, 50]);
      return { enunciado: 'Una prueba tiene ' + a + ' ejemplos de la clase A, ' + b + ' de la B y ' + c + ' de la C. ¿Qué exactitud tiene la línea base que dice siempre la clase más frecuente?',
        respuesta: a / (a + b + c), explicacion: 'Dice siempre A y acierta $' + a + '/' + (a + b + c) + ' \\approx ' + (a / (a + b + c)).toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Si dos filtros de spam tienen casi el mismo F1, da igual cuál elijas.', correcta: false,
    explicacion: 'En la clase, los filtros A y B tenían F1 0.818 y 0.814, pero si perder un correo bueno cuesta 10 veces más, B (más preciso) cuesta 50 frente a 310.' }
]);
