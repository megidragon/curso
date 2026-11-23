/* Banco de preguntas de ia-1.3.3 · Proyecto: un problema real de principio a fin con scikit-learn */
Quiz.registrar('ia-1.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cuándo se deben usar los datos de prueba?',
    opciones: ['Una sola vez, al final, para evaluar el modelo ya elegido', 'En cada pliegue de la validación cruzada', 'Para elegir los hiperparámetros', 'Para explorar qué columnas importan'], correcta: 0,
    explicacion: 'Todo lo demás se decide con el entrenamiento y la validación cruzada. Si la prueba influye en las decisiones, su nota deja de medir cómo generaliza el modelo.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>DummyRegressor()</code> con sus opciones por defecto?',
    opciones: ['Predice siempre la media del entrenamiento', 'Ajusta una recta', 'Predice siempre 0', 'Copia el valor del paciente más parecido'], correcta: 0,
    explicacion: 'Su estrategia por defecto es la media. Sirve como línea base: un modelo útil debe superarla con claridad.' },
  { tipo: 'vf', enunciado: 'El coeficiente $R^2$ nunca puede ser negativo.', correcta: false,
    explicacion: 'Si el modelo se equivoca más que predecir siempre la media, el cociente supera 1 y $R^2$ sale negativo, sin límite inferior.' },
  { tipo: 'vf', enunciado: 'Dentro de un <code>Pipeline</code> evaluado con <code>cross_val_score</code>, el <code>StandardScaler</code> calcula la media y la desviación solo con los datos de entrenamiento de cada pliegue.', correcta: true,
    explicacion: 'En cada pliegue se reentrena la tubería entera con los datos de entrenamiento de ese pliegue; así no hay fuga desde el pliegue de validación.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const res = r.int(10, 60), tot = r.int(80, 200);
      return { enunciado: 'Un modelo acumula ' + res + ' de errores al cuadrado y la variación total de los valores reales respecto a su media es ' + tot + '. ¿Cuánto vale $R^2$?', respuesta: 1 - res / tot,
        explicacion: '$R^2 = 1 - ' + res + '/' + tot + ' \approx ' + (1 - res / tot).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 6), b = r.int(2, 5), cv = r.pick([3, 5, 10]);
      return { enunciado: 'Una rejilla de <code>GridSearchCV</code> tiene ' + a + ' valores de un hiperparámetro y ' + b + ' de otro, con <code>cv=' + cv + '</code>. ¿Cuántos entrenamientos hace en total, contando el reentrenamiento final?', respuesta: a * b * cv + 1,
        explicacion: '$' + a + ' \times ' + b + ' = ' + (a * b) + '$ combinaciones, cada una ' + cv + ' veces: $' + (a * b * cv) + '$, más 1 final: $' + (a * b * cv + 1) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Un modelo comete los errores 2, −2, 1 y −1. Calcula su raíz del error cuadrático medio.', respuesta: Math.sqrt(2.5), tolerancia: 0.01,
    explicacion: 'Cuadrados: 4, 4, 1, 1; media $10/4 = 2.5$; raíz $\approx 1.58$.' },
  { tipo: 'opcion', enunciado: 'En <code>Pipeline([(\'escalar\', StandardScaler()), (\'modelo\', Ridge())])</code>, ¿cómo se escribe en la rejilla el parámetro <code>alpha</code> de <code>Ridge</code>?',
    opciones: ['<code>modelo__alpha</code>', '<code>alpha</code>', '<code>Ridge.alpha</code>', '<code>modelo_alpha</code>'], correcta: 0,
    explicacion: 'Nombre del paso, dos guiones bajos y nombre del parámetro. Con <code>alpha</code> a secas, scikit-learn lanza <code>ValueError: Invalid parameter</code>.' },
  { tipo: 'opcion', enunciado: 'Dos modelos sacan $R^2$ medio de 0.526 y 0.527 en validación cruzada; las notas de los pliegues varían entre 0.48 y 0.57. ¿Qué concluyes?',
    opciones: ['Empatan en la práctica: la diferencia es mucho menor que la variación entre pliegues', 'El segundo es claramente mejor', 'El primero es claramente mejor', 'Hay que decidir mirando la prueba'], correcta: 0,
    explicacion: 'Una diferencia de 0.001 es ruido frente a una dispersión de casi 0.1 entre pliegues. Puedes elegir cualquiera; nunca decidir con la prueba.' },
  { tipo: 'multiple', enunciado: 'Marca lo que debe incluir el informe final de un proyecto.',
    opciones: ['La nota en prueba, evaluada una sola vez', 'La línea base para comparar', 'Las limitaciones (tamaño de la muestra, origen de los datos…)', 'Solo la mejor nota entre todas las particiones probadas'], correctas: [0, 1, 2],
    explicacion: 'Un informe honesto da la nota de prueba tal cual, con la línea base al lado y sus limitaciones. Escoger la mejor de muchas particiones sería optimista.' },
  { tipo: 'opcion', enunciado: 'Eliges, entre 200 columnas de puro azar, las 10 con mejor $R^2$ en prueba, y te sale 0.2. ¿Qué ha pasado?',
    opciones: ['La elección mirando la prueba ha fabricado una nota optimista por casualidad', 'Esas columnas sí tienen información', 'El $R^2$ está mal calculado', 'Es lo que se espera de un buen modelo'], correcta: 0,
    explicacion: 'Con 89 pacientes, algunas columnas de azar coinciden por casualidad con la prueba. La validación cruzada de esas mismas columnas da cerca de 0 (−0.023 en la clase).' },
  { tipo: 'numerica', enunciado: 'Dos columnas tienen covarianza 6 y desviaciones típicas 3 y 4. ¿Cuánto vale su coeficiente de correlación de Pearson?', respuesta: 0.5, tolerancia: 0.001,
    explicacion: '$r = 6/(3 \times 4) = 0.5$: relación lineal creciente moderada.' }
]);
