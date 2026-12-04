/* Banco de preguntas de la clase ia-7.1.5 · Evaluar un LLM */
Quiz.registrar('ia-7.1.5', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué mostró el <em>Quijote</em> con las palabras barajadas en el bloque 1?',
    opciones: ['Que su perplejidad (7.14) es casi tan baja como la del original (5.92), aunque no tenga sentido', 'Que la perplejidad se dispara con un texto sin sentido', 'Que el modelo no conoce sus caracteres', 'Que la perplejidad mide si el texto es verdad'], correcta: 0,
    explicacion: 'Dentro de cada palabra los caracteres siguen siendo predecibles: la perplejidad de caracteres no mide el sentido.' },
  { tipo: 'vf', enunciado: 'Se puede comparar directamente la perplejidad de dos modelos con tokenizadores distintos.', correcta: false,
    explicacion: 'La pérdida es por token, y los tokens son distintos: hay que usar una unidad común.' },
  { tipo: 'opcion', enunciado: '¿Qué es la contaminación de una prueba de referencia?',
    opciones: ['Que sus preguntas estuvieran en los datos de entrenamiento del modelo', 'Que tenga preguntas mal escritas', 'Que los modelos saquen todos un 100 %', 'Que se corrija con otro modelo'], correcta: 0,
    explicacion: 'El modelo puede haberlas memorizado. El loro del bloque 5 sacó 1.00 en la pública y 0.00 en la privada.' },
  { tipo: 'opcion', enunciado: '¿Qué es la saturación de una prueba?',
    opciones: ['Que los modelos sacan notas tan altas que la prueba ya no distingue entre ellos', 'Que tiene demasiadas preguntas', 'Que se ha filtrado en internet', 'Que tarda mucho en ejecutarse'], correcta: 0,
    explicacion: 'Cuando eso ocurre hacen falta pruebas más difíciles.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const p = r.pick([0.6, 0.7, 0.8, 0.9]), n = r.pick([20, 50, 100, 400]);
      const m = 1.96 * Math.sqrt(p * (1 - p) / n);
      return { enunciado: 'Un modelo acierta el ' + Math.round(100 * p) + ' % de ' + n + ' preguntas. ¿Cuánto vale el margen del intervalo de Wald al 95 %? (Tres decimales.)',
        respuesta: m, explicacion: '$1.96\\sqrt{' + p + ' \\cdot ' + (1 - p).toFixed(1) + '/' + n + '} = ' + m.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const t = r.pick([0.5, 0.75, 0.8, 0.9]);
      return { enunciado: 'Con un umbral de confianza $t = ' + t + '$, ¿cuántos puntos resta cada error?',
        respuesta: t / (1 - t), explicacion: '$t/(1-t) = ' + t + '/' + (1 - t).toFixed(2) + ' = ' + (t / (1 - t)).toFixed(2) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Según Kalai y otros (2025), ¿por qué persisten las alucinaciones tras el ajuste de los modelos?',
    opciones: ['Porque la mayoría de las evaluaciones puntúan igual un «no lo sé» que un fallo, y adivinar sube la nota', 'Porque los modelos tienen pocos parámetros', 'Porque se entrenan en float16', 'Porque no tienen caché'], correcta: 0,
    explicacion: 'Los modelos se optimizan para ser buenos haciendo exámenes de nota 0-1.' },
  { tipo: 'vf', enunciado: 'En el bloque 7, «chuleta + adivina» ganó al «prudente» con la nota habitual y perdió con el umbral $t = 0.75$.', correcta: true,
    explicacion: '0.45 frente a 0.40 con la nota 0-1; −1.20 frente a 0.40 con umbral, por sus 11 errores.' },
  { tipo: 'multiple', enunciado: 'Marca los sesgos de un LLM como juez documentados por Zheng y otros (2023).',
    opciones: ['De posición', 'De extensión (preferir lo más largo)', 'De autopromoción (preferir lo suyo)', 'Preferir siempre la respuesta correcta'], correctas: [0, 1, 2],
    explicacion: 'Aun así, GPT-4 coincidió con personas expertas en más del 80 % de los casos.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, ¿qué sesgo NO se detecta preguntando en los dos órdenes?',
    opciones: ['El de extensión: el juez es coherente pero elige la respuesta larga aunque sea errónea', 'El de posición', 'Ninguno: los detecta todos', 'El de formato'], correcta: 0,
    explicacion: 'El juez de la más larga dio veredictos coherentes, pero eligió 401 en vez de 391.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve pasar el arnés a «modelos» de juguete (siempre lo mismo, al azar, el loro)?',
    opciones: ['Para comprobar que el arnés mide lo que debe: sus notas se conocen de antemano', 'Para tener más modelos en la tabla', 'Para entrenar el GPT', 'Para calcular la perplejidad'], correcta: 0,
    explicacion: 'Si el que contesta siempre lo mismo no saca 0, el fallo está en la corrección.' },
  { tipo: 'vf', enunciado: 'Antes de usar una pregunta sobre algo inventado para cazar alucinaciones, conviene comprobar que de verdad no existe.', correcta: true,
    explicacion: 'En el bloque 7 se comprueba, por ejemplo, que «dragón» no aparece en el <em>Quijote</em>.' }
]);
