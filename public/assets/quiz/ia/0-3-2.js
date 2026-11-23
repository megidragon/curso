/* Banco de preguntas de la clase ia-0.3.2 · Los datos: la materia prima */
Quiz.registrar('ia-0.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En el conjunto Iris guardado como <code>X</code> de forma (150, 4), ¿qué es cada fila?',
    opciones: ['Un ejemplo: una flor', 'Una característica: una medida', 'Una etiqueta: una especie', 'Una especie entera'], correcta: 0,
    explicacion: 'Las filas son ejemplos (flores) y las columnas son características (medidas). Las etiquetas van aparte, en <code>y</code>.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve la parte de validación?',
    opciones: ['Para elegir entre versiones del modelo sin tocar la prueba', 'Para entrenar el modelo con más datos', 'Para dar la nota final', 'Para normalizar los datos'], correcta: 0,
    explicacion: 'La validación sirve para decidir (por ejemplo, el valor de k). La prueba se mira una sola vez, al final, para dar la nota definitiva.' },
  { tipo: 'vf', enunciado: 'Si un modelo acierta el 100 % de sus datos de entrenamiento, seguro que funciona bien con datos nuevos.', correcta: false,
    explicacion: 'El memorizador de la clase acertaba el 100 % en entrenamiento y solo el 26.7 % en prueba. Lo que importa es generalizar.' },
  { tipo: 'multiple', enunciado: 'Marca las situaciones que son fuga de datos.',
    opciones: ['Calcular la media para normalizar con todas las flores antes de partir', 'Que flores de la prueba estén también en el entrenamiento', 'Elegir el modelo mirando 50 veces el acierto en prueba', 'Calcular la media solo con el entrenamiento y aplicarla a la prueba'], correctas: [0, 1, 2],
    explicacion: 'Las tres primeras dejan que la prueba influya en el modelo o en las decisiones. La cuarta es justo lo correcto.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const mu = r.int(10, 50), s = r.pick([2, 4, 5, 10]), k = r.pick([-2, -1.5, -1, 0.5, 1, 1.5, 2, 3]);
      const x = mu + k * s;
      return { enunciado: 'Una característica tiene media $\\mu = ' + mu + '$ y desviación típica $\\sigma = ' + s + '$ en el entrenamiento. ¿Cuál es el valor normalizado $z$ de $x = ' + x + '$?',
        respuesta: k, explicacion: '$z = (' + x + ' - ' + mu + ')/' + s + ' = ' + k + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.pick([200, 400, 500, 1000]), pos = r.pick([10, 20, 40, 50]), f = r.pick([0.1, 0.2, 0.25]);
      const res = n * f * pos / n;
      return { enunciado: 'Hay ' + n + ' ejemplos, de los que ' + pos + ' son de una clase rara. Se aparta un ' + Math.round(f * 100) + ' % para la prueba de forma estratificada. ¿Cuántos ejemplos de la clase rara habrá en la prueba?',
        respuesta: res, explicacion: 'La prueba tiene $' + n + ' \\times ' + f + ' = ' + (n * f) + '$ ejemplos y conserva la proporción $' + pos + '/' + n + '$: $' + (n * f) + ' \\times ' + pos + '/' + n + ' = ' + res + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Ya tienes <code>escalador = StandardScaler().fit(X_ent)</code>. ¿Cómo normalizas la prueba?',
    opciones: ['<code>escalador.transform(X_pru)</code>', '<code>escalador.fit_transform(X_pru)</code>', '<code>StandardScaler().fit_transform(X_pru)</code>', '<code>X_pru / X_pru.std()</code>'], correcta: 0,
    explicacion: 'La prueba se transforma con la media y la desviación aprendidas del entrenamiento. Volver a hacer <code>fit</code> con la prueba sería una fuga.' },
  { tipo: 'vf', enunciado: 'Si pasas una característica de centímetros a milímetros, sus valores normalizados $z$ no cambian.', correcta: true,
    explicacion: 'Al multiplicar todos los valores por 10, la media y la desviación típica también se multiplican por 10 y el cociente $(x-\\mu)/\\sigma$ queda igual.' },
  { tipo: 'opcion', enunciado: 'Dos características: una en metros (valores como 0.05) y otra en milímetros (valores como 50). Sin normalizar, ¿qué pasa con la distancia entre dos ejemplos?',
    opciones: ['La domina casi por completo la característica en milímetros', 'Las dos pesan igual', 'La domina la característica en metros', 'La distancia no se puede calcular'], correcta: 0,
    explicacion: 'Las diferencias en milímetros son números mucho mayores, así que al elevarlas al cuadrado y sumarlas, apenas queda rastro de la otra.' },
  { tipo: 'opcion', enunciado: '¿Qué imprime <code>print(np.bincount(np.array([0, 2, 2, 0, 0])))</code>?',
    opciones: ['<code>[3 0 2]</code>', '<code>[3 2]</code>', '<code>[0 2 2 0 0]</code>', '<code>[2 3]</code>'], correcta: 0,
    explicacion: 'Cuenta cuántas veces sale cada entero desde 0 hasta el máximo: tres 0, ningún 1 y dos 2.' },
  { tipo: 'vf', enunciado: 'Antes de partir un conjunto de datos que viene ordenado por clases, conviene barajarlo.', correcta: true,
    explicacion: 'Iris viene con las 50 setosas primero; partirlo sin barajar dejaría especies enteras fuera del entrenamiento o de la prueba.' },
  { tipo: 'opcion', enunciado: 'Con 1000 pacientes inventados, de los que solo 10 están enfermos, y una prueba del 10 % partida al azar sin estratificar, ¿qué observamos en la clase?',
    opciones: ['En más de un tercio de las particiones la prueba no tenía ningún enfermo', 'Siempre había exactamente 1 enfermo', 'Siempre había 10 enfermos', 'Nunca había enfermos'], correcta: 0,
    explicacion: 'En 361 de 1000 particiones al azar la prueba se quedó sin enfermos. Estratificando, siempre hay exactamente 1.' }
]);
