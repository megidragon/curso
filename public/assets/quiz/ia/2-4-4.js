/* Banco de preguntas de la clase ia-2.4.4 · Proyecto: clasificador de prendas de ropa */
Quiz.registrar('ia-2.4.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es Fashion-MNIST, según sus autores?',
    opciones: ['Un sustituto directo de MNIST: fotos de 28×28 de diez tipos de prenda, con la misma división en entrenamiento y prueba', 'Un conjunto de fotos en color de alta resolución de ropa', 'Una versión de MNIST con más dígitos', 'Un conjunto de texto con descripciones de ropa'], correcta: 0,
    explicacion: 'El artículo de Xiao, Rasul y Vollgraf lo presenta como sustituto directo de MNIST: mismo tamaño, formato y división. Original: 60 000 + 10 000 imágenes en escala de grises.' },
  { tipo: 'opcion', enunciado: '¿Con qué datos se decide qué configuración es mejor?',
    opciones: ['Con la validación', 'Con la prueba', 'Con el entrenamiento', 'Con la suma de los tres'], correcta: 0,
    explicacion: 'La validación sirve para decidir. La prueba se mira una sola vez, al final; si se usara para elegir, su cifra sería optimista.' },
  { tipo: 'vf', enunciado: 'Para saber qué cambio mejora un modelo, lo mejor es cambiar una sola cosa en cada experimento y mantener fijas las semillas.', correcta: true,
    explicacion: 'Así la diferencia entre dos experimentos se debe al cambio y no al azar ni a otro cambio a la vez.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const tot = 400, ac = r.int(250, 395);
      return { enunciado: 'En la matriz de confusión, la fila de una prenda suma ' + tot + ' y su casilla de la diagonal vale ' + ac + '. ¿Cuál es el acierto de esa clase?',
        respuesta: ac / tot,
        explicacion: 'Diagonal entre total de la fila: $' + ac + '/' + tot + ' = ' + (ac / tot).toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.pick([2000, 4000, 1000]), a = r.pick([0.75, 0.8, 0.85, 0.873, 0.9]);
      const err = Math.round((1 - a) * n);
      return { enunciado: 'Una red acierta el ' + (a * 100).toFixed(1) + ' % de ' + n + ' imágenes. ¿Cuántas falla?',
        respuesta: err,
        explicacion: '$(1 - ' + a + ')\\cdot ' + n + ' = ' + err + '$ imágenes.' };
    } },
  { tipo: 'opcion', enunciado: 'En el registro, el experimento 3 (15 épocas) subió el acierto de entrenamiento de 0.890 a 0.916, pero el de validación bajó de 0.867 a 0.859. ¿Qué indica?',
    opciones: ['Sobreajuste: la red memoriza el entrenamiento', 'Que la red es demasiado pequeña', 'Que la tasa de aprendizaje es demasiado baja', 'Un error en el código de evaluación'], correcta: 0,
    explicacion: 'Mejorar en los datos vistos y empeorar en los nuevos es la señal del sobreajuste. Lo frenaron el <em>dropout</em>, la normalización y el calendario.' },
  { tipo: 'multiple', enunciado: 'Marca las parejas que aparecieron entre las cinco confusiones más frecuentes del modelo final.',
    opciones: ['camisa ↔ camiseta', 'jersey ↔ abrigo', 'bolso ↔ pantalón', 'sandalia ↔ vestido'], correctas: [0, 1],
    explicacion: 'Las cinco mayores fueron entre prendas con mangas: camisa y camiseta, jersey y abrigo, y camisa con abrigo. Bolso y pantalón casi no se confundieron con nada.' },
  { tipo: 'opcion', enunciado: 'En la matriz de <code>sklearn.metrics.confusion_matrix(y_real, y_pred)</code>, ¿qué cuenta la casilla de la fila $i$ y la columna $j$?',
    opciones: ['Los ejemplos de clase real $i$ que se predijeron como $j$', 'Los ejemplos de clase real $j$ que se predijeron como $i$', 'La probabilidad media de la clase $j$', 'El número de veces que $i$ y $j$ aparecen juntos'], correcta: 0,
    explicacion: 'La documentación de scikit-learn define así la matriz: fila = clase real, columna = clase predicha.' },
  { tipo: 'opcion', enunciado: '¿Cuándo se llama a <code>calendario.step()</code> con <code>CosineAnnealingLR</code>?',
    opciones: ['Después de <code>optimizador.step()</code>; en nuestro proyecto, una vez al final de cada época', 'Antes de <code>optimizador.zero_grad()</code> en cada lote', 'Solo una vez, al crear el optimizador', 'Dentro del bucle de validación'], correcta: 0,
    explicacion: 'La documentación pide llamarlo después del <code>step()</code> del optimizador. Con <code>T_max</code> igual al número de épocas, se llama una vez por época.' },
  { tipo: 'vf', enunciado: 'Con nuestro subconjunto de 18 000 imágenes y un perceptrón multicapa, el modelo final llegó al 87.3 % de acierto en la prueba.', correcta: true,
    explicacion: 'La línea base se quedó en el 75.7 % y el modelo final en el 87.3 %: los errores bajaron de 970 a 508.' },
  { tipo: 'opcion', enunciado: 'Un compañero elige, entre cien configuraciones, la que mejor acierta en la prueba, y publica esa cifra. ¿Qué problema tiene?',
    opciones: ['La cifra es optimista: la ganadora es en parte la más afortunada con esas imágenes', 'Ninguno, es la forma correcta', 'Que cien configuraciones son pocas', 'Que la prueba debería ser más pequeña que la validación'], correcta: 0,
    explicacion: 'Elegir con la prueba es ajustarse a ella. La prueba solo es un examen honesto si se usa una vez, con el modelo ya decidido.' },
  { tipo: 'numerica', enunciado: '¿Cuántos parámetros aprende <code>nn.BatchNorm1d(128)</code>? (Una escala y un desplazamiento por neurona.)', respuesta: 256, tolerancia: 0.0001,
    explicacion: '$2\\cdot 128 = 256$. Las medias acumuladas también se guardan en el <code>state_dict</code>, pero no se aprenden con el gradiente.' }
]);
