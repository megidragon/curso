/* Banco de preguntas de la clase ia-2.3.5 · Diagnóstico: leer las curvas y ajustar hiperparámetros */
Quiz.registrar('ia-2.3.5', [
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const c = r.pick([2, 3, 4, 5, 10, 20, 100, 1000]);
      return { enunciado: 'Una red bien iniciada clasifica en ' + c + ' clases. ¿Qué entropía cruzada esperas antes de entrenar?', respuesta: Math.log(c),
        explicacion: 'Si reparte la probabilidad por igual, $-\\ln(1/' + c + ') = \\ln ' + c + ' = ' + Math.log(c).toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Para qué sirve comprobar que la red puede memorizar un solo lote de 32 ejemplos?',
    opciones: ['Para descartar errores en el código: si no puede ni memorizar, algo falla', 'Para medir cuánto generaliza', 'Para elegir la tasa de aprendizaje final', 'Para ahorrar memoria'], correcta: 0,
    explicacion: 'Una red con miles de pesos debe poder aprenderse 32 ejemplos. Si no lo consigue, el fallo está en gradientes, pérdida o etiquetas.' },
  { tipo: 'opcion', enunciado: 'La pérdida de entrenamiento baja a saltos: 1.7, 1.2, 1.3, 0.5, 1.5, 1.0… ¿Qué es lo más probable?',
    opciones: ['Tasa de aprendizaje demasiado alta', 'Tasa demasiado baja', 'Sobreajuste', 'Datos sin normalizar'], correcta: 0,
    explicacion: 'Los rebotes indican pasos tan grandes que se pasan del mínimo. Es el caso A de la clase (tasa 1.0).' },
  { tipo: 'opcion', enunciado: 'La pérdida de entrenamiento baja hasta 0.01 y la de validación se estanca en 0.56. ¿Qué es?',
    opciones: ['Sobreajuste', 'Tasa demasiado baja', 'Error en la softmax', 'Etiquetas desordenadas'], correcta: 0,
    explicacion: 'La red memoriza el entrenamiento y no mejora con datos nuevos. En el caso E, pasar de 200 a 2000 imágenes subió el acierto de 0.812 a 0.915.' },
  { tipo: 'vf', enunciado: 'Que la pérdida de entrenamiento baje demuestra que la red está aprendiendo algo útil.', correcta: false,
    explicacion: 'Con etiquetas desordenadas (caso C) también baja, porque la red empieza a memorizar. Zhang y coautores mostraron que las grandes redes pueden memorizar etiquetas aleatorias por completo. Hay que mirar la validación.' },
  { tipo: 'multiple', enunciado: 'Marca las buenas prácticas del método de depuración de la clase.',
    opciones: ['Cambiar una sola cosa cada vez', 'Fijar la semilla del azar', 'Mirar los datos justo antes de la red', 'Cambiar a la vez la tasa, la red y la inicialización para ganar tiempo'], correctas: [0, 1, 2],
    explicacion: 'Si cambias varias cosas a la vez no sabrás cuál causó el efecto. La semilla hace comparables las ejecuciones y mirar los datos destapa fallos como el caso D.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const a = r.int(2, 5), b = r.int(2, 5), c = r.int(2, 4);
      return { enunciado: 'Una búsqueda en rejilla prueba ' + a + ' tasas, ' + b + ' tamaños de capa y ' + c + ' valores de decaimiento. ¿Cuántos entrenamientos hace?', respuesta: a * b * c,
        explicacion: 'Todas las combinaciones: $' + a + ' \\cdot ' + b + ' \\cdot ' + c + ' = ' + (a * b * c) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué la búsqueda aleatoria suele ganar a la rejilla con el mismo número de pruebas?',
    opciones: ['Porque prueba muchos más valores distintos de cada hiperparámetro, y pocos hiperparámetros importan de verdad', 'Porque el azar siempre acierta', 'Porque usa menos memoria', 'Porque entrena cada red durante más épocas'], correcta: 0,
    explicacion: 'Es el argumento de Bergstra y Bengio: una rejilla 3×3 prueba 3 tasas; 9 pruebas al azar, 9. En la clase, la mejor aleatoria acertó 0.895 y la mejor de la rejilla, 0.866.' },
  { tipo: 'vf', enunciado: 'Según las recomendaciones de Bengio (2012), la tasa de aprendizaje inicial es a menudo el hiperparámetro más importante.', correcta: true,
    explicacion: 'Bengio recomienda asegurarse siempre de haberla ajustado, al menos hasta un factor de 2. Por eso se prueba en escala logarítmica.' },
  { tipo: 'opcion', enunciado: 'La pérdida vale 27.6 desde el principio y no se mueve, con 10 clases. ¿Qué compruebas primero?',
    opciones: ['El código de la pérdida y de la softmax (por ejemplo, el eje)', 'Si hace falta más datos', 'Si hay que añadir dropout', 'Si la red tiene pocas neuronas'], correcta: 0,
    explicacion: 'Es unas doce veces $\\ln 10$: un valor absurdo que apunta a un error de código. En el caso F, la softmax se calculaba con <code>eje=0</code>.' }
]);
