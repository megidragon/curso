/* Banco de preguntas de la clase ia-6.1.2 · Modelos de n-gramas y perplejidad */
Quiz.registrar('ia-6.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Un modelo de trigramas de letras predice cada letra mirando…',
    opciones: ['Las dos letras anteriores', 'Las tres letras anteriores', 'Solo la letra anterior', 'Todo el texto anterior'], correcta: 0,
    explicacion: 'Un modelo de n-gramas mira los $n-1$ tokens anteriores; con $n=3$, dos letras.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const c = r.int(2, 30), t = r.int(60, 300), V = 35;
      return { enunciado: 'Con suavizado de Laplace ($\\alpha = 1$) y $V = 35$ símbolos, una fila suma ' + t + ' y la casilla del par vale ' + c + '. ¿Qué probabilidad tiene el par?',
        respuesta: (c + 1) / (t + V), explicacion: '$(' + c + ' + 1)/(' + t + ' + 35) = ' + (c + 1) + '/' + (t + V) + ' \\approx ' + ((c + 1) / (t + V)).toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const p = r.pick([0.1, 0.2, 0.25, 0.5]), T = r.int(3, 8);
      return { enunciado: 'Un modelo da probabilidad ' + p + ' a cada uno de los ' + T + ' pasos de una palabra. ¿Cuál es su perplejidad sobre ella?',
        respuesta: 1 / p, explicacion: 'Si todos los pasos tienen probabilidad $p$, $\\text{PPL} = (p^T)^{-1/T} = 1/p = ' + (1 / p) + '$. No depende de $T$.' };
    } },
  { tipo: 'vf', enunciado: 'Una perplejidad más baja sobre datos de prueba indica un modelo que predice mejor.', correcta: true,
    explicacion: 'La perplejidad es el número medio de opciones entre las que «duda» el modelo. Menos duda sobre datos no vistos significa mejor predicción.' },
  { tipo: 'opcion', enunciado: 'Sin suavizado ($\\alpha = 0$), la perplejidad de prueba del bigrama salió <code>inf</code>. ¿Por qué?',
    opciones: ['Algún nombre de prueba tenía un par que nunca apareció al entrenar, con probabilidad 0', 'El conjunto de prueba era demasiado grande', 'NumPy no sabe calcular exponenciales grandes', 'Las filas de la matriz no sumaban 1'], correcta: 0,
    explicacion: 'Un paso con probabilidad 0 da $\\ln 0 = -\\infty$, y con él la NLL y la perplejidad se vuelven infinitas.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto del suavizado de Laplace.',
    opciones: ['Suma un conteo ficticio $\\alpha$ a todas las casillas', 'Cambia más las filas con pocos datos', 'Con $\\alpha$ muy grande todas las probabilidades tienden a $1/V$', 'Siempre mejora la perplejidad de entrenamiento'], correctas: [0, 1, 2],
    explicacion: 'El suavizado empeora un poco la perplejidad de entrenamiento (en el bloque 7 sube de 10.051 a 10.108 con $\\alpha=1$); lo que mejora es la de prueba, porque evita los ceros.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>N.sum(axis=1, keepdims=True)</code> con una matriz <code>N</code> de forma (35, 35)?',
    opciones: ['Suma cada fila y devuelve forma (35, 1)', 'Suma cada columna y devuelve forma (1, 35)', 'Suma todo y devuelve un número', 'Suma cada fila y devuelve forma (35,)'], correcta: 0,
    explicacion: '<code>axis=1</code> suma a lo largo de las columnas, es decir, cada fila. <code>keepdims=True</code> conserva la dimensión: (35, 1), lista para dividir fila a fila.' },
  { tipo: 'numerica', enunciado: 'Con un alfabeto de 35 símbolos, ¿cuántas casillas tiene la tabla de un modelo de 4-gramas (contexto de 3 letras y la siguiente)?', respuesta: 1500625, tolerancia: 0.0001,
    explicacion: '$35^3$ contextos por 35 columnas: $35^4 = 1\\,500\\,625$, como imprime el bloque 10.' },
  { tipo: 'vf', enunciado: 'Un modelo de bigramas es una cadena de Márkov: la siguiente letra depende solo de la actual.', correcta: true,
    explicacion: 'Esa es la propiedad de Márkov. Un trigrama es una cadena de Márkov de orden 2: el estado son las dos últimas letras.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8 los trigramas tienen menos perplejidad de prueba que los bigramas, pero el hueco entre entrenamiento y prueba es mayor. ¿Qué indica ese hueco?',
    opciones: ['Que el modelo empieza a memorizar: hay muchas casillas con pocos datos', 'Que hay un error en el código', 'Que el suavizado es demasiado grande', 'Que los datos de prueba están mal barajados'], correcta: 0,
    explicacion: 'Con más contexto, muchas filas se estiman con uno o dos ejemplos: el modelo encaja muy bien los nombres de entrenamiento y algo peor los nuevos. Es sobreajuste.' },
  { tipo: 'opcion', enunciado: '¿Cuál es el principal límite de los modelos de n-gramas al alargar el contexto?',
    opciones: ['La tabla crece como $V^{n}$ y casi todas sus casillas quedan vacías', 'Se vuelven demasiado lentos para generar', 'No se pueden suavizar', 'Solo funcionan con letras, no con palabras'], correcta: 0,
    explicacion: 'Con $n=6$ la tabla de letras tiene 1 838 millones de casillas y los nombres solo llenan unos 25 600 contextos. Bengio y otros (2003) lo llamaron la maldición de la dimensionalidad.' },
  { tipo: 'numerica', enunciado: 'Calcula la perplejidad de un modelo que da probabilidades 0.1, 0.2 y 0.5 a los tres pasos de una palabra.', respuesta: 4.6416, tolerancia: 0.005,
    explicacion: 'Producto: $0.01$. Elevado a $-1/3$: $100^{1/3} \\approx 4.642$.' }
]);
