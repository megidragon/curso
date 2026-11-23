/* Banco de preguntas de ia-0.2.5 · Probabilidad y estadística mínimas */
Quiz.registrar('ia-0.2.5', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué significa, en este curso, que la probabilidad de sacar un 6 con un dado sea $1/6$?',
    opciones: ['Que, si tiras el dado muchísimas veces, saldrá 6 en una proporción cercana a $1/6$ de las tiradas', 'Que en cada 6 tiradas sale exactamente un 6', 'Que el 6 sale en la sexta tirada', 'Que es imposible sacar dos seises seguidos'], correcta: 0,
    explicacion: 'La probabilidad es una proporción a largo plazo. En 6 tiradas concretas puede no salir ningún 6, o salir varios.' },
  { tipo: 'numerica', enunciado: 'Sabiendo que un dado ha salido par, ¿qué probabilidad hay de que sea un 2?', respuesta: 1 / 3, tolerancia: 0.01,
    explicacion: 'Los casos pares son 2, 4 y 6; uno de ellos es el 2: $1/3 \\approx 0.333$.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const prev = r.pick([0.001, 0.005, 0.01, 0.02, 0.05]), s = r.pick([0.9, 0.95, 0.99]), e = r.pick([0.95, 0.99]);
      const vp = s * prev, fp = (1 - e) * (1 - prev), post = vp / (vp + fp);
      return { enunciado: 'Una enfermedad afecta al ' + (100 * prev) + ' % de la población. Un test tiene sensibilidad ' + (100 * s) + ' % y especificidad ' + (100 * e) + ' %. Si das positivo, ¿qué probabilidad (entre 0 y 1) hay de que estés enfermo?', respuesta: post,
        explicacion: '$P(+) = ' + s + ' \\cdot ' + prev + ' + ' + (Math.round((1 - e) * 1000) / 1000) + ' \\cdot ' + (Math.round((1 - prev) * 1000) / 1000) + ' \\approx ' + (vp + fp).toFixed(5) + '$. Bayes: $' + vp.toFixed(5) + ' / ' + (vp + fp).toFixed(5) + ' \\approx ' + post.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const xs = [r.int(1, 9), r.int(1, 9), r.int(1, 9), r.int(1, 9), r.int(1, 9)];
      const m = xs.reduce(function (a, b) { return a + b; }, 0) / 5;
      return { enunciado: 'Calcula la media de ' + xs.join(', ') + '.', respuesta: m,
        explicacion: 'Suma $' + (5 * m) + '$ entre 5 datos: $' + m + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const c = r.int(3, 8), d = r.int(1, 3);
      const xs = [c - d, c - d, c + d, c + d];
      return { enunciado: 'Calcula la desviación típica (dividiendo entre $n$) de ' + xs.join(', ') + '.', respuesta: d,
        explicacion: 'La media es ' + c + '; todas las desviaciones valen $\\pm' + d + '$, sus cuadrados ' + (d * d) + ', la varianza ' + (d * d) + ' y la desviación $\\sqrt{' + (d * d) + '} = ' + d + '$.' };
    } },
  { tipo: 'vf', enunciado: '$P(\\text{positivo} \\mid \\text{enfermo})$ y $P(\\text{enfermo} \\mid \\text{positivo})$ son siempre iguales.', correcta: false,
    explicacion: 'Son preguntas distintas. En el ejemplo de la clase, la primera vale 0.99 y la segunda 0.09.' },
  { tipo: 'vf', enunciado: 'Dos grupos de datos con la misma media pueden tener desviaciones típicas muy distintas.', correcta: true,
    explicacion: 'Los grupos A (5, 5, 6, 6, 7, 7) y B (1, 3, 6, 6, 9, 11) tienen media 6, pero desviaciones 0.82 y 3.37.' },
  { tipo: 'opcion', enunciado: '¿Qué valores puede devolver <code>rng.integers(1, 6)</code>?',
    opciones: ['1, 2, 3, 4 y 5', '1, 2, 3, 4, 5 y 6', '0, 1, 2, 3, 4 y 5', 'Cualquier número decimal entre 1 y 6'], correcta: 0,
    explicacion: 'El límite superior no se incluye. Para simular un dado hay que escribir <code>rng.integers(1, 7)</code>.' },
  { tipo: 'opcion', enunciado: 'Las alturas de un grupo siguen una normal con media 170 cm y desviación típica 7 cm. ¿Qué fracción, aproximadamente, mide entre 163 y 177 cm?',
    opciones: ['Un 68 %', 'Un 95 %', 'Un 99.7 %', 'Un 50 %'], correcta: 0,
    explicacion: '163 y 177 están a una desviación típica de la media, y en una normal cae ahí alrededor del 68 % de los valores.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve fijar la semilla con <code>np.random.default_rng(0)</code>?',
    opciones: ['Para que el programa produzca los mismos números «aleatorios» cada vez que se ejecuta', 'Para que los números sean más aleatorios', 'Para que todos los números salgan 0', 'Para que la simulación vaya más deprisa'], correcta: 0,
    explicacion: 'Con la misma semilla el generador repite la misma secuencia, y así cualquiera puede reproducir los resultados.' },
  { tipo: 'multiple', enunciado: 'Marca las afirmaciones ciertas sobre la varianza y la desviación típica.',
    opciones: ['La desviación típica es la raíz cuadrada de la varianza', 'La desviación típica tiene las mismas unidades que los datos', 'La varianza puede ser negativa', '<code>np.var</code> divide entre $n$ por defecto'], correctas: [0, 1, 3],
    explicacion: 'La varianza es una media de cuadrados, así que nunca es negativa. <code>np.var</code> usa <code>ddof=0</code> por defecto, es decir, divide entre $n$.' },
  { tipo: 'opcion', enunciado: 'Un test tiene un 99 % de sensibilidad y especificidad, y la condición es muy rara (1 de cada 1000). ¿Por qué la mayoría de los positivos son falsos?',
    opciones: ['Porque el 1 % de error se aplica a muchísimos sanos y produce más falsas alarmas que enfermos hay', 'Porque el test está mal fabricado', 'Porque la sensibilidad es baja', 'No es cierto: el 99 % de los positivos están enfermos'], correcta: 0,
    explicacion: 'De 100 000 personas: 99 enfermos detectados frente a 999 sanos con falso positivo. Solo 99 de 1098 positivos están enfermos.' }
]);
