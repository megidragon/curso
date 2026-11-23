/* Banco de preguntas de ia-1.2.1 · Regresión logística */
Quiz.registrar('ia-1.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué no conviene usar una recta de regresión para predecir la probabilidad de aprobar?',
    opciones: ['Porque una recta acaba dando valores menores que 0 o mayores que 1', 'Porque una recta no se puede calcular con NumPy', 'Porque las rectas solo sirven con datos sin ruido', 'Porque una recta siempre predice 0.5'], correcta: 0,
    explicacion: 'Una recta sube (o baja) sin límite, así que para valores grandes o pequeños de la entrada se sale del intervalo de 0 a 1, donde viven las probabilidades.' },
  { tipo: 'numerica', enunciado: 'Calcula $\\sigma(0)$, la sigmoide de 0.', respuesta: 0.5, tolerancia: 0.001,
    explicacion: '$e^{0} = 1$, así que $\\sigma(0) = 1/(1+1) = 0.5$.' },
  { tipo: 'vf', enunciado: 'La sigmoide puede devolver exactamente 1 para algún número finito $z$ (en matemáticas exactas, no en el ordenador).', correcta: false,
    explicacion: '$e^{-z}$ es siempre positiva, así que $1 + e^{-z}$ es siempre mayor que 1 y $\\sigma(z)$ siempre menor que 1. Se acerca tanto como se quiera, pero no llega.' },
  { tipo: 'numerica', tolerancia: 0.005,
    generar: function (r) {
      const w = r.pick([0.5, 0.8, 1, 1.5, 2]), b = r.pick([-6, -5, -4, -3]), x = r.int(1, 8);
      const z = w * x + b, p = 1 / (1 + Math.exp(-z));
      return { enunciado: 'Un modelo tiene $w = ' + w + '$ y $b = ' + b + '$. ¿Qué probabilidad de clase 1 da a un ejemplo con $x = ' + x + '$?', respuesta: p,
        explicacion: 'Puntuación: $z = ' + w + ' \\cdot ' + x + ' + (' + b + ') = ' + (+z.toFixed(4)) + '$. Sigmoide: $1/(1+e^{-z}) \\approx ' + p.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.pick([0.5, 1, 2, 4]), f = r.int(2, 8), b = -w * f;
      return { enunciado: 'Con $w = ' + w + '$ y $b = ' + b + '$, ¿en qué valor de $x$ está la frontera de decisión (umbral 0.5)?', respuesta: f,
        explicacion: 'Con umbral 0.5 la frontera está donde $z = 0$: $' + w + 'x + (' + b + ') = 0$, así que $x = ' + (-b) + '/' + w + ' = ' + f + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Con umbral 0.5, ¿qué condición sobre la puntuación $z$ equivale a predecir la clase 1?',
    opciones: ['$z \\ge 0$', '$z \\ge 0.5$', '$z \\ge 1$', '$z \\le 0$'], correcta: 0,
    explicacion: 'La sigmoide vale 0.5 en $z = 0$ y siempre sube, así que $\\sigma(z) \\ge 0.5$ exactamente cuando $z \\ge 0$. Confundir el umbral de la probabilidad con el de la puntuación es un error típico.' },
  { tipo: 'multiple', enunciado: 'Marca todo lo que es cierto sobre la frontera de decisión de una regresión logística con dos características.',
    opciones: ['Es una recta', 'Está donde la puntuación vale 0 (con umbral 0.5)', 'Puede separar cualquier conjunto de puntos', 'Si multiplicas los tres pesos por 2, la frontera no se mueve'], correctas: [0, 1, 3],
    explicacion: '$w_1x_1 + w_2x_2 + b = 0$ es una recta, y multiplicarla entera por 2 da la misma recta. Pero una recta no separa cualquier patrón: el XOR del ejemplo 3 no se puede separar.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>(p &gt;= 0.5).astype(int)</code> si <code>p</code> es un array de probabilidades?',
    opciones: ['Convierte cada probabilidad en la clase 0 o 1 con umbral 0.5', 'Redondea cada probabilidad a un decimal', 'Calcula el acierto del modelo', 'Aplica la sigmoide a <code>p</code>'], correcta: 0,
    explicacion: 'La comparación da un array de <code>True</code>/<code>False</code>, y <code>astype(int)</code> lo convierte en 1/0: es la decisión con umbral 0.5.' },
  { tipo: 'vf', enunciado: 'Si bajas el umbral de 0.5 a 0.2, el modelo predice la clase 1 para más ejemplos (o para los mismos), nunca para menos.', correcta: true,
    explicacion: 'Todo ejemplo con $p \\ge 0.5$ también cumple $p \\ge 0.2$, y además entran los que tienen $p$ entre 0.2 y 0.5.' },
  { tipo: 'opcion', enunciado: 'En <code>LogisticRegression(C=np.inf)</code>, ¿para qué sirve <code>C=np.inf</code>?',
    opciones: ['Para desactivar la regularización que scikit-learn aplica por defecto', 'Para entrenar durante infinitas iteraciones', 'Para que las probabilidades puedan ser infinitas', 'Para usar infinitas características'], correcta: 0,
    explicacion: 'La documentación indica que la regularización se aplica por defecto (con C = 1) y que C = np.inf da una regresión logística sin penalización.' },
  { tipo: 'numerica', enunciado: 'Con $w_1 = 1$, $w_2 = 1.5$ y $b = -14$, ¿qué puntuación $z$ tiene un alumno con 6 horas de estudio y 7 de sueño?', respuesta: 2.5, tolerancia: 0.001,
    explicacion: '$z = 1 \\cdot 6 + 1.5 \\cdot 7 - 14 = 6 + 10.5 - 14 = 2.5$, que da $p \\approx 0.924$.' },
  { tipo: 'opcion', enunciado: 'scikit-learn responde <code>ValueError: Expected 2D array, got 1D array instead</code> al hacer <code>modelo.fit(horas, aprobado)</code> con <code>horas</code> de forma (40,). ¿Cuál es el arreglo?',
    opciones: ['<code>modelo.fit(horas.reshape(-1, 1), aprobado)</code>', '<code>modelo.fit(aprobado, horas)</code>', '<code>modelo.fit(list(horas), aprobado)</code>', '<code>modelo.fit(horas.T, aprobado)</code>'], correcta: 0,
    explicacion: 'scikit-learn espera una tabla con una fila por ejemplo y una columna por característica: <code>reshape(-1, 1)</code> pasa de (40,) a (40, 1). Trasponer un array de una dimensión no cambia nada.' }
]);
