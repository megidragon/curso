/* Banco de preguntas de ia-1.2.4 · Árboles, bosques y máquinas de vectores de soporte */
Quiz.registrar('ia-1.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué pregunta elige un árbol de decisión en cada nodo, con el criterio de la ganancia de información?',
    opciones: ['La que más reduce la entropía media ponderada de los grupos resultantes', 'La que tiene más respuestas posibles', 'La primera columna de la tabla', 'Una al azar'], correcta: 0,
    explicacion: 'La ganancia es la entropía antes menos la media ponderada de las entropías después; el árbol elige la mayor.' },
  { tipo: 'numerica', enunciado: '¿Cuál es la entropía, en bits, de un grupo con 5 ejemplos de una clase y 5 de otra?', respuesta: 1, tolerancia: 0.001,
    explicacion: 'Mitad y mitad: $-(0.5\\log_2 0.5 + 0.5\\log_2 0.5) = 1$ bit, el máximo con dos clases.' },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const a = r.int(1, 7), b = r.int(1, 7), n = a + b, p = a / n, q = b / n;
      const h = -(p * Math.log2(p) + q * Math.log2(q));
      return { enunciado: 'Un grupo tiene ' + a + ' ejemplos «sí» y ' + b + ' «no». ¿Cuál es su entropía en bits?', respuesta: h,
        explicacion: '$p = (' + a + '/' + n + ', ' + b + '/' + n + ')$, y $H = -(p_1\\log_2 p_1 + p_2\\log_2 p_2) \\approx ' + h.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const a = r.int(0, 8), b = r.int(1, 8), n = a + b, p = a / n, q = b / n, g = 1 - p * p - q * q;
      return { enunciado: 'Un grupo tiene ' + a + ' ejemplos de la clase A y ' + b + ' de la clase B. ¿Cuál es su impureza de Gini?', respuesta: g,
        explicacion: '$1 - ((' + a + '/' + n + ')^2 + (' + b + '/' + n + ')^2) \\approx ' + g.toFixed(4) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Un árbol de decisión sin límite de profundidad suele acertar el 100 % del entrenamiento y menos en la prueba.', correcta: true,
    explicacion: 'Puede seguir partiendo hasta que cada hoja sea pura, memorizando el ruido: es sobreajuste. En el bloque 7: 1.0 en entrenamiento y 0.902 en prueba.' },
  { tipo: 'multiple', enunciado: 'Marca las fuentes de azar que usa un bosque aleatorio para que sus árboles sean distintos.',
    opciones: ['Cada árbol se entrena con una muestra con reemplazo de los datos', 'En cada nodo solo se puede elegir entre un subconjunto al azar de las características', 'Cada árbol usa una medida de impureza elegida al azar', 'Las etiquetas se cambian al azar'], correctas: [0, 1],
    explicacion: 'Bagging (muestras bootstrap) y selección aleatoria de características en cada nodo. Las etiquetas no se tocan, y todos los árboles usan el mismo criterio.' },
  { tipo: 'numerica', enunciado: 'Un bosque de 3 árboles da a «maligno» las probabilidades 1.0, 0.2 y 0.6. ¿Qué probabilidad media le da el bosque?', respuesta: 0.6, tolerancia: 0.001,
    explicacion: '$(1.0 + 0.2 + 0.6)/3 = 0.6$; como es mayor que 0.5, el bosque predice «maligno».' },
  { tipo: 'opcion', enunciado: '¿Qué son los vectores de soporte de una SVM?',
    opciones: ['Los puntos de entrenamiento que tocan los bordes del margen y fijan la frontera', 'Todos los puntos de entrenamiento', 'Los pesos $\\vb w$ del modelo', 'Los puntos mal clasificados de la prueba'], correcta: 0,
    explicacion: 'Son los puntos más cercanos a la frontera. Si quitas cualquier otro punto, la recta de margen máximo no cambia.' },
  { tipo: 'numerica', enunciado: 'Una SVM lineal tiene $\\vb w = (3, 4)$. ¿Cuánto mide su margen, $2/\\norm{\\vb w}$?', respuesta: 0.4, tolerancia: 0.001,
    explicacion: '$\\norm{\\vb w} = \\sqrt{9 + 16} = 5$, así que el margen es $2/5 = 0.4$.' },
  { tipo: 'opcion', enunciado: 'Con los tumores, la SVM acierta 0.916 sin escalar y 0.958 escalando. ¿Por qué?',
    opciones: ['Porque mide distancias, y las características con números grandes (áreas) dominan si no se escalan', 'Porque escalar añade más ejemplos', 'Porque sin escalar la SVM se convierte en un árbol', 'Por azar: no tiene que ver con el escalado'], correcta: 0,
    explicacion: 'El núcleo gaussiano depende de distancias. Sin normalizar, una característica de cientos de unidades aplasta a las que valen décimas.' },
  { tipo: 'vf', enunciado: 'La ganancia de información favorece las preguntas con muchas respuestas posibles, como un identificador de cada fila.', correcta: true,
    explicacion: 'Un identificador parte los datos en grupos de un ejemplo, todos puros, con ganancia máxima, pero no sirve para predecir casos nuevos (ejemplo 3).' },
  { tipo: 'opcion', enunciado: 'Necesitas un modelo cuyas decisiones un médico pueda seguir pregunta a pregunta. ¿Cuál eliges?',
    opciones: ['Un árbol de decisión de poca profundidad', 'Un bosque de 500 árboles', 'Una SVM con núcleo gaussiano', 'Cualquiera: todos se explican igual'], correcta: 0,
    explicacion: 'Un árbol pequeño se dibuja y se lee entero. Un bosque o una SVM con núcleo suelen acertar algo más, pero no se pueden leer como una sola cadena de preguntas.' }
]);
