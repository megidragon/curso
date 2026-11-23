/* Banco de preguntas de ia-1.1.3 · Muchas características: regresión múltiple y polinómica */
Quiz.registrar('ia-1.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'La matriz de datos $X$ tiene forma $(200, 5)$. ¿Qué forma tiene el vector de pesos $\\mathbf{w}$?',
    opciones: ['$(5,)$', '$(200,)$', '$(200, 5)$', '$(1,)$'], correcta: 0,
    explicacion: 'Hay un peso por característica (columna): 5. Así $X\\mathbf{w}$ tiene forma $(200,)$, una predicción por ejemplo.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = [r.int(-3, 3), r.int(-3, 3), r.int(1, 4)], x = [r.int(0, 9), r.int(0, 9), r.int(0, 9)], b = r.int(-5, 5);
      const y = w[0] * x[0] + w[1] * x[1] + w[2] * x[2] + b;
      return { enunciado: 'Con $\\mathbf{w} = (' + w.join(', ') + ')$ y $b = ' + b + '$, ¿qué predice el modelo lineal para el ejemplo $(' + x.join(', ') + ')$?', respuesta: y,
        explicacion: '$' + w[0] + '\\cdot' + x[0] + ' + (' + w[1] + ')\\cdot' + x[1] + ' + ' + w[2] + '\\cdot' + x[2] + ' + (' + b + ') = ' + y + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué línea calcula el gradiente de los pesos del ECM con NumPy?',
    opciones: ['<code>2 * X.T @ error / len(y)</code>', '<code>2 * X @ error / len(y)</code>', '<code>2 * error @ w / len(y)</code>', '<code>np.mean(2 * error)</code>'], correcta: 0,
    explicacion: 'Hace falta la transpuesta: $X^T$ tiene forma $(d, n)$ y por los $n$ errores da $d$ derivadas. <code>np.mean(2 * error)</code> es la del sesgo.' },
  { tipo: 'opcion', enunciado: 'Una característica va de 0 a 100 000 y otra de 0 a 1. Sin escalar, ¿qué le pasa al descenso de gradiente?',
    opciones: ['La tasa que evita divergir es tan pequeña que el otro peso apenas avanza', 'Converge igual de rápido', 'Siempre diverge con cualquier tasa', 'El modelo ignora la característica grande'], correcta: 0,
    explicacion: 'El gradiente de cada peso lleva multiplicado el valor de su característica. La grande obliga a una tasa diminuta y la pequeña avanza muy despacio con ella.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const mu = r.int(10, 50), sd = r.pick([2, 4, 5, 10]), k = r.pick([-2, -1, 1, 2, 3]);
      const x = mu + k * sd;
      return { enunciado: 'Una columna tiene media $' + mu + '$ y desviación típica $' + sd + '$. ¿Cuánto vale, normalizado, el valor $' + x + '$?', respuesta: k,
        explicacion: '$z = (' + x + ' - ' + mu + ')/' + sd + ' = ' + k + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Un modelo con las características $x$ y $x^2$ sigue siendo un modelo lineal en sus pesos.', correcta: true,
    explicacion: 'Cada peso multiplica a una columna y se suman: la regresión polinómica es una regresión lineal múltiple con columnas creadas.' },
  { tipo: 'vf', enunciado: 'Al subir el grado del polinomio, el ECM sobre los puntos de entrenamiento nunca aumenta.', correcta: true,
    explicacion: 'Un polinomio de grado mayor puede reproducir cualquiera de grado menor (poniendo a 0 los pesos sobrantes), así que su mínimo no puede ser peor. Pero eso no dice nada de los puntos nuevos.' },
  { tipo: 'numerica', enunciado: 'Con datos escalados, el peso de una característica es 30 y su desviación típica original es 6. ¿Cuál es el peso en unidades originales?', respuesta: 5, tolerancia: 0.001,
    explicacion: 'Peso original $= w_j/\\sigma_j = 30/6 = 5$.' },
  { tipo: 'multiple', enunciado: 'Marca lo cierto sobre el conjunto <code>load_diabetes</code>.',
    opciones: ['Tiene 442 pacientes y 10 características', 'El objetivo mide el avance de la enfermedad un año después', 'Por defecto scikit-learn lo da centrado y escalado', 'Se descarga de internet cada vez'], correctas: [0, 1, 2],
    explicacion: 'Según la documentación de scikit-learn: 442 ejemplos, 10 columnas, objetivo cuantitativo un año después, y las columnas centradas y escaladas salvo con <code>scaled=False</code>. Viene incluido con la biblioteca.' },
  { tipo: 'opcion', enunciado: 'Ajustas 20 puntos con un polinomio de grado 15 y el ECM con esos puntos es muy bajo. ¿Qué es lo más prudente pensar?',
    opciones: ['Puede estar sobreajustando: hay que medir con puntos que no ha visto', 'Es el mejor modelo posible', 'El grado 15 siempre generaliza mejor', 'Hay que subir el grado a 19'], correcta: 0,
    explicacion: 'Con tantos parámetros el polinomio se retuerce para pasar cerca de cada punto, y puede hacer disparates entre ellos y fuera (bloque 11, ejemplo 3).' },
  { tipo: 'numerica', enunciado: '¿Cuántos parámetros (pesos y sesgo) tiene una regresión polinómica de grado 4 con una sola entrada?', respuesta: 5, tolerancia: 0.001,
    explicacion: 'Pesos de $x, x^2, x^3, x^4$ y el sesgo: 5.' },
  { tipo: 'opcion', enunciado: 'Tras entrenar con columnas normalizadas, quieres comparar con <code>LinearRegression().fit(X, y)</code> entrenada con las columnas originales. ¿Qué debes hacer?',
    opciones: ['Dividir cada peso escalado por la desviación típica de su columna', 'Multiplicar cada peso por la media de su columna', 'Nada: los pesos son iguales', 'Restar la media a cada peso'], correcta: 0,
    explicacion: 'Como $z_j = (x_j - \\mu_j)/\\sigma_j$, el peso de $x_j$ es $w_j/\\sigma_j$ (y el sesgo cambia en $\\sum_j w_j\\mu_j/\\sigma_j$).' }
]);
