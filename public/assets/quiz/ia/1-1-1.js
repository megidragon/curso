/* Banco de preguntas de ia-1.1.1 · Regresión lineal: la recta que mejor se ajusta */
Quiz.registrar('ia-1.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En el modelo $\\hat{y} = w\\,x + b$, ¿qué representa $w$?',
    opciones: ['Cuánto sube la predicción por cada unidad que sube $x$', 'La predicción cuando $x = 0$', 'El error medio de la recta', 'El número de puntos'], correcta: 0,
    explicacion: '$w$ es la pendiente (o peso): multiplica a $x$, así que cada unidad más de $x$ suma $w$ a la predicción. La predicción en $x = 0$ es $b$.' },
  { tipo: 'opcion', enunciado: '¿Por qué el ECM eleva los errores al cuadrado en lugar de promediarlos tal cual?',
    opciones: ['Para que los errores positivos y negativos no se anulen y los grandes pesen más', 'Para que el resultado tenga las mismas unidades que $y$', 'Porque así el ECM siempre vale 0 en la recta óptima', 'Para que el cálculo sea más rápido'], correcta: 0,
    explicacion: 'Un +10 y un −10 sumados dan 0, como si no hubiera error. Al cuadrado, los dos cuentan 100. Las unidades del ECM son las de $y$ al cuadrado, y en la recta óptima casi nunca vale 0.' },
  { tipo: 'numerica', enunciado: 'Una recta comete los errores $3$, $-1$, $0$ y $-2$ sobre cuatro puntos. ¿Cuál es su ECM?', respuesta: 3.5, tolerancia: 0.001,
    explicacion: 'Cuadrados: $9, 1, 0, 4$. Suma: $14$. Entre 4: $3.5$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.pick([0.5, 1, 1.5, 2, 2.5]), b = r.int(1, 20), x = r.int(2, 30);
      return { enunciado: 'Con $w = ' + w + '$ y $b = ' + b + '$, ¿qué predice la recta $\\hat{y} = w\\,x + b$ para $x = ' + x + '$?', respuesta: w * x + b,
        explicacion: '$\\hat{y} = ' + w + ' \\cdot ' + x + ' + ' + b + ' = ' + (w * x + b) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.int(1, 4), b = r.int(0, 5);
      const e = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)];
      const x = [1, 2, 3], y = x.map(function (xi, i) { return w * xi + b + e[i]; });
      const ecm = (e[0] * e[0] + e[1] * e[1] + e[2] * e[2]) / 3;
      return { enunciado: 'Los puntos son $(1, ' + y[0] + ')$, $(2, ' + y[1] + ')$ y $(3, ' + y[2] + ')$. ¿Cuál es el ECM de la recta $\\hat{y} = ' + w + 'x + ' + b + '$?', respuesta: ecm,
        explicacion: 'Predicciones: $' + (w + b) + ', ' + (2 * w + b) + ', ' + (3 * w + b) + '$. Errores (real menos predicho): $' + e.join(', ') + '$. Media de sus cuadrados: $(' + e.map(function (v) { return v * v; }).join(' + ') + ')/3 = ' + (Math.round(ecm * 1000) / 1000) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'La recta de mínimos cuadrados siempre pasa por el punto $(\\bar{x}, \\bar{y})$.', correcta: true,
    explicacion: 'De $b = \\bar{y} - w\\,\\bar{x}$ se deduce que en $x = \\bar{x}$ la recta predice $w\\,\\bar{x} + \\bar{y} - w\\,\\bar{x} = \\bar{y}$.' },
  { tipo: 'vf', enunciado: 'Si una recta tiene un ECM menor que otra con los mismos datos, también tiene una raíz del ECM menor.', correcta: true,
    explicacion: 'La raíz cuadrada es creciente: si $a \\lt b$ (ambos positivos), $\\sqrt{a} \\lt \\sqrt{b}$. Por eso da igual usar una u otra para comparar rectas.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>np.polyfit(x, y, 1)</code>?',
    opciones: ['Un array con la pendiente y después la altura de la recta de mínimos cuadrados', 'Un array con la altura y después la pendiente', 'El ECM de la recta óptima', 'Las predicciones para cada <code>x</code>'], correcta: 0,
    explicacion: '<code>polyfit</code> devuelve los coeficientes del polinomio empezando por la potencia más alta: para grado 1, primero la pendiente $w$ y después $b$.' },
  { tipo: 'multiple', enunciado: 'Marca todo lo que es cierto sobre la recta de mínimos cuadrados.',
    opciones: ['Hace mínimo el ECM entre todas las rectas posibles', 'Sus residuos suman cero', 'Pasa siempre por todos los puntos', 'Un solo valor atípico puede cambiarla mucho'], correctas: [0, 1, 3],
    explicacion: 'Es la de menor ECM, y la ecuación $\\partial\\,\\text{ECM}/\\partial b = 0$ obliga a que los residuos sumen cero. Solo pasa por todos los puntos si están alineados. Como el error se eleva al cuadrado, un atípico pesa muchísimo (ejemplo 3).' },
  { tipo: 'opcion', enunciado: 'Ajustas una recta con pisos de 40 a 120 m². ¿Qué predicción es más arriesgada?',
    opciones: ['La de un piso de 400 m²', 'La de un piso de 85 m²', 'La de un piso de 60 m²', 'Todas son igual de fiables'], correcta: 0,
    explicacion: 'Predecir lejos del rango de los datos (extrapolar) supone que la recta sigue valiendo donde no hay datos que lo confirmen. 60 y 85 m² están dentro del rango.' },
  { tipo: 'numerica', enunciado: 'Para unos datos, $\\bar{x} = 10$, $\\bar{y} = 50$, $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = 120$ y $\\sum (x_i - \\bar{x})^2 = 40$. ¿Cuánto vale $b$ en la recta de mínimos cuadrados?', respuesta: 20, tolerancia: 0.001,
    explicacion: '$w = 120/40 = 3$ y $b = \\bar{y} - w\\,\\bar{x} = 50 - 3 \\cdot 10 = 20$.' },
  { tipo: 'opcion', enunciado: 'Con $w = 0$, ¿qué valor de $b$ hace mínimo el ECM?',
    opciones: ['La media de las $y$', 'La mayor de las $y$', 'Cero', 'La media de las $x$'], correcta: 0,
    explicacion: 'Con $w = 0$ la fórmula queda $b = \\bar{y}$: la recta horizontal que mejor se ajusta pasa por la media, y su ECM es la varianza de las $y$.' }
]);
