/* Banco de preguntas de la clase ia-2.3.4 · Normalización y calendario de la tasa de aprendizaje */
Quiz.registrar('ia-2.3.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Sobre qué calcula la media la normalización por lotes?',
    opciones: ['Sobre los ejemplos del lote, para cada neurona por separado', 'Sobre las neuronas de un solo ejemplo', 'Sobre todos los pesos de la red', 'Sobre todas las épocas'], correcta: 0,
    explicacion: 'En la tabla «ejemplos × neuronas», la normalización por lotes trabaja por columnas: cada neurona con sus valores en el lote. La de capas trabaja por filas.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const a = r.int(1, 6), d = r.int(1, 4) * 2, b = a + d;
      return { enunciado: 'Un lote de dos ejemplos da a una neurona los valores ' + a + ' y ' + b + '. ¿Cuánto vale el primero tras normalizar (ignora $\\varepsilon$, varianza dividiendo entre 2)?', respuesta: -1,
        explicacion: 'Media $' + (a + b) / 2 + '$, diferencias $\\pm' + d / 2 + '$, varianza $' + (d / 2) * (d / 2) + '$ y desviación $' + d / 2 + '$: el primero queda en $-1$. Con dos valores distintos siempre salen $-1$ y $1$.' };
    } },
  { tipo: 'vf', enunciado: 'En modo evaluación, la normalización por lotes usa medias y varianzas guardadas durante el entrenamiento, no las del lote que evalúa.', correcta: true,
    explicacion: 'Así la salida depende solo de la entrada. Las estadísticas se guardan como medias móviles exponenciales.' },
  { tipo: 'vf', enunciado: 'La normalización por capas da resultados distintos si el lote tiene 1 o 100 ejemplos.', correcta: false,
    explicacion: 'Normaliza cada ejemplo sobre sus propias neuronas, así que no depende del tamaño del lote; hace la misma cuenta al entrenar y al evaluar.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const max = r.pick([0.1, 0.2, 0.4, 0.5]), cal = r.pick([10, 20, 50, 100]), s = r.int(0, cal - 1);
      const v = max * (s + 1) / cal;
      return { enunciado: 'Calentamiento lineal de ' + cal + ' pasos hasta $\\eta_{\\max} = ' + max + '$, con la regla $\\eta_{\\max}(s+1)/S_c$. ¿Qué tasa hay en el paso $s = ' + s + '$?', respuesta: v,
        explicacion: '$' + max + ' \\cdot ' + (s + 1) + '/' + cal + ' = ' + v.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Decaimiento en coseno de $\\eta_{\\max} = 0.4$ a $\\eta_{\\min} = 0$. ¿Qué tasa hay a mitad de la bajada ($t = 0.5$)?', respuesta: 0.2, tolerancia: 0.001,
    explicacion: '$\\cos(\\pi/2) = 0$, así que $\\tfrac{1}{2} \\cdot 0.4 \\cdot (1 + 0) = 0.2$.' },
  { tipo: 'opcion', enunciado: 'Al predecir una sola imagen, una capa con normalización por lotes devuelve todo ceros. ¿Por qué?',
    opciones: ['Está en modo entrenamiento: con un solo ejemplo, el valor es igual a la media del lote', 'Los pesos están a cero', 'La tasa de aprendizaje es demasiado alta', 'Falta el término $\\varepsilon$'], correcta: 0,
    explicacion: 'Con lote de tamaño 1, $x - \\mu_B = 0$. Hay que evaluar en modo evaluación, con las medias guardadas.' },
  { tipo: 'multiple', enunciado: 'En el bloque 5, marca lo que se observó.',
    opciones: ['Con tasa 2.0 y sin normalización, la pérdida acabó en nan', 'Con tasa 0.5, la normalización mantuvo el acierto en torno a 0.92', 'La normalización empeoró el acierto con tasa 0.05', 'Con normalización, la tasa 2.0 aún dio un acierto cercano a 0.9'], correctas: [0, 1, 3],
    explicacion: 'Sin normalizar: 0.888, 0.787 y nan (0.098). Con normalización: 0.927, 0.925 y 0.892. Ayudó con las tres tasas.' },
  { tipo: 'opcion', enunciado: 'En un barrido de tasas, la pérdida apenas baja con tasas diminutas, cae con fuerza entre 0.01 y 0.7 y se dispara por encima de 1.3. ¿Qué tasa inicial eliges?',
    opciones: ['Una del tramo de bajada, claramente por debajo de 0.7, como 0.1–0.3', 'La mayor probada, 10', '1.3, justo donde se dispara', '0.0001, la más segura'], correcta: 0,
    explicacion: 'El tramo de bajada es donde el entrenamiento responde bien; en el borde de la explosión se arriesga a diverger y con tasas diminutas apenas se avanza.' },
  { tipo: 'opcion', enunciado: '¿Qué línea normaliza por capas una matriz <code>x</code> de forma (ejemplos, neuronas)?',
    opciones: ['<code>(x - x.mean(axis=1, keepdims=True)) / np.sqrt(x.var(axis=1, keepdims=True) + eps)</code>', '<code>(x - x.mean(axis=0)) / np.sqrt(x.var(axis=0) + eps)</code>', '<code>x / x.sum()</code>', '<code>(x - x.min()) / (x.max() - x.min())</code>'], correcta: 0,
    explicacion: 'Por capas se promedia sobre las neuronas de cada ejemplo: <code>axis=1</code>, con <code>keepdims=True</code> para restar fila a fila. Con <code>axis=0</code> sería por lotes.' }
]);
