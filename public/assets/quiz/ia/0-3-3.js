/* Banco de preguntas de la clase ia-0.3.3 · Los k vecinos más cercanos */
Quiz.registrar('ia-0.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cómo clasifica el método de los k vecinos más cercanos un punto nuevo?',
    opciones: ['Con la etiqueta más votada entre sus k ejemplos de entrenamiento más cercanos', 'Con la etiqueta del ejemplo más lejano', 'Con una fórmula que aprende durante el entrenamiento', 'Al azar entre las k clases'], correcta: 0,
    explicacion: 'Se buscan los k ejemplos de entrenamiento más próximos y gana la etiqueta que más se repite entre ellos.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(0, 5), b = r.int(0, 5), dx = r.pick([3, 6, 5, 8]), dy = { 3: 4, 6: 8, 5: 12, 8: 6 }[dx];
      return { enunciado: 'Calcula la distancia euclídea entre $(' + a + ', ' + b + ')$ y $(' + (a + dx) + ', ' + (b + dy) + ')$.',
        respuesta: Math.sqrt(dx * dx + dy * dy), explicacion: 'Diferencias: $' + dx + '$ y $' + dy + '$. $d = \\sqrt{' + (dx * dx) + ' + ' + (dy * dy) + '} = ' + Math.sqrt(dx * dx + dy * dy) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const et = []; for (let i = 0; i < 5; i++) et.push(r.int(0, 2));
      const v = [0, 0, 0]; et.forEach(function (e) { v[e]++; });
      let m = 0; for (let c = 1; c < 3; c++) if (v[c] > v[m]) m = c;
      return { enunciado: 'Las etiquetas de los 5 vecinos más cercanos de un punto son $[' + et.join(', ') + ']$. Con $k = 5$ y, en caso de empate, ganando la clase de número más bajo, ¿qué clase (0, 1 o 2) se predice?',
        respuesta: m, explicacion: 'Votos: ' + v[0] + ' para la 0, ' + v[1] + ' para la 1 y ' + v[2] + ' para la 2. Gana la ' + m + '.' };
    } },
  { tipo: 'vf', enunciado: 'Con $k = 1$, si no hay dos ejemplos idénticos, el modelo acierta todos los ejemplos de entrenamiento.', correcta: true,
    explicacion: 'El vecino más cercano de cada ejemplo de entrenamiento es él mismo, a distancia 0. Por eso ese acierto no dice nada sobre datos nuevos.' },
  { tipo: 'opcion', enunciado: '¿Qué pasa con la frontera de decisión al aumentar mucho k?',
    opciones: ['Se suaviza y, en el extremo, la clase más numerosa ocupa todo el plano', 'Se vuelve más irregular, con más islas', 'No cambia', 'Desaparece la clase más numerosa'], correcta: 0,
    explicacion: 'Cada decisión promedia más vecinos, así que la frontera se suaviza. Con k igual a todos los ejemplos, la respuesta es siempre la clase mayoritaria.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>np.argsort(dist)</code>?',
    opciones: ['Las posiciones que ordenan <code>dist</code> de menor a mayor', 'Las distancias ordenadas de menor a mayor', 'La distancia más pequeña', 'El número de distancias'], correcta: 0,
    explicacion: '<code>argsort</code> devuelve índices, no valores. Así sabemos qué flores son las más cercanas, que es lo que necesitamos para mirar sus etiquetas.' },
  { tipo: 'opcion', enunciado: 'En <code>np.sum((X_ent - x) ** 2, axis=1)</code>, con <code>X_ent</code> de forma (112, 2), ¿qué forma tiene el resultado?',
    opciones: ['(112,)', '(2,)', '(112, 2)', 'un solo número'], correcta: 0,
    explicacion: '<code>axis=1</code> suma a lo largo de las columnas: queda un número por fila, es decir, una suma por flor.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre <code>KNeighborsClassifier</code> con sus valores por defecto.',
    opciones: ['Usa 5 vecinos', 'Usa la distancia euclídea', 'Todos los vecinos votan con el mismo peso', 'Normaliza los datos automáticamente'], correctas: [0, 1, 2],
    explicacion: 'Por defecto: <code>n_neighbors=5</code>, métrica de Minkowski con <code>p=2</code> (euclídea) y <code>weights=\'uniform\'</code>. No normaliza: eso lo haces tú con <code>StandardScaler</code>.' },
  { tipo: 'vf', enunciado: 'En un k-NN, «entrenar» consiste solo en guardar los ejemplos de entrenamiento; el cálculo de distancias se hace al predecir.', correcta: true,
    explicacion: 'El <code>fit</code> del k-NN apenas hace nada más que guardar los datos. Todo el trabajo llega con cada predicción.' },
  { tipo: 'opcion', enunciado: 'Un conjunto tiene 60 ejemplos de la clase A y 40 de la B. Con $k = 100$, ¿qué predice el modelo para cualquier punto?',
    opciones: ['Siempre A', 'Siempre B', 'Depende del punto', 'Un empate'], correcta: 0,
    explicacion: 'Votan los 100 ejemplos y gana siempre A, por 60 a 40, esté donde esté el punto.' },
  { tipo: 'opcion', enunciado: 'En la clase, la flor de pétalo 4.8 × 1.6 cm, con $k = 5$, recibió los votos 0, 4 y 1. ¿Qué especie se predijo?',
    opciones: ['versicolor', 'setosa', 'virginica', 'ninguna: hubo empate'], correcta: 0,
    explicacion: 'Cuatro de los cinco vecinos eran versicolor (clase 1) y uno virginica.' },
  { tipo: 'vf', enunciado: 'Si una característica está en milímetros y otra en metros, el k-NN funciona igual de bien sin normalizar.', correcta: false,
    explicacion: 'La distancia quedaría dominada por la característica en milímetros. Hay que normalizar antes (ia-0.3.2).' }
]);
