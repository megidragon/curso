/* Banco de preguntas de la clase ia-6.3.2 · La posición: cómo sabe el modelo en qué orden van las palabras */
Quiz.registrar('ia-6.3.2', [
  { tipo: 'vf', dificultad: 1, enunciado: 'Sin codificación posicional (y sin máscara), la autoatención da la misma salida para «perro» en «el perro muerde al hombre» y en «el hombre muerde al perro».', correcta: true,
    explicacion: 'Las consultas, claves y valores dependen solo de la palabra. Barajar la entrada solo baraja la salida: el bloque 2 da <code>True</code>.' },
  { tipo: 'opcion', enunciado: '¿Cómo se combina normalmente la codificación posicional sinusoidal con el vector de la palabra?',
    opciones: ['Se suman', 'Se multiplican componente a componente', 'Se concatenan siempre', 'Se sustituye el vector de la palabra'], correcta: 0,
    explicacion: 'El sello tiene el mismo tamaño $d$ que el vector de la palabra y se suma a él.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const pos = r.int(1, 9);
      return { enunciado: 'Con la codificación sinusoidal, ¿cuánto vale la componente 0 ($\\sin(pos)$) para la posición ' + pos + '? (Tres decimales.)',
        respuesta: Math.sin(pos), explicacion: 'La componente 0 tiene velocidad 1: $\\sin(' + pos + ') = ' + Math.sin(pos).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const T = r.pick([128, 256, 512, 1024, 2048]), d = r.pick([64, 128, 256, 512, 768]);
      return { enunciado: '¿Cuántos parámetros tiene una tabla de posiciones aprendidas con contexto ' + T + ' y $d = ' + d + '$?',
        respuesta: T * d, explicacion: 'Una fila de $d$ números por posición: $' + T + '\\cdot' + d + ' = ' + (T * d) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([8, 16, 32, 64, 128, 512]);
      return { enunciado: 'Con $d = ' + d + '$, ¿cuánto vale el producto escalar del sello sinusoidal de una posición consigo mismo?',
        respuesta: d / 2, explicacion: 'Cada pareja aporta $\\sin^2 + \\cos^2 = 1$ y hay $d/2 = ' + (d / 2) + '$ parejas.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué pasa si a una tabla <code>nn.Embedding(8, 16)</code> de posiciones le pides la posición 9?',
    opciones: ['<code>IndexError: index out of range in self</code>', 'Devuelve la fila 8 repetida', 'Calcula un seno nuevo', 'Devuelve ceros'], correcta: 0,
    explicacion: 'La tabla solo tiene filas 0 a 7. Es la limitación de las posiciones aprendidas: fijan el contexto máximo.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de la codificación sinusoidal del Transformer.',
    opciones: ['No tiene parámetros entrenables', 'Se puede calcular para cualquier posición', 'Cada pareja de componentes gira a una velocidad distinta', 'Los valores pueden ser mayores que 1'], correctas: [0, 1, 2],
    explicacion: 'Son senos y cosenos: valores entre −1 y 1, calculables para cualquier entero, con $d/2$ velocidades de $1$ a $1/10000^{(d-2)/d}$.' },
  { tipo: 'opcion', enunciado: 'Con RoPE, una consulta en la posición 4 y una clave en la 9 dan una puntuación $s$. ¿Qué puntuación dan los mismos vectores en las posiciones 20 y 25?',
    opciones: ['La misma $s$', 'Cinco veces $s$', 'Cero', 'Depende de la posición absoluta'], correcta: 0,
    explicacion: 'Con RoPE la puntuación depende solo de la distancia $n - m$, que es 5 en los dos casos.' },
  { tipo: 'opcion', enunciado: '¿A qué vectores se aplica la rotación en RoPE?',
    opciones: ['A las consultas y las claves', 'Solo a los valores', 'A la salida de la atención', 'Al vector de la palabra antes de la atención'], correcta: 0,
    explicacion: 'Se giran $q$ y $k$ dentro de cada atención; los valores no se giran.' },
  { tipo: 'vf', enunciado: 'El artículo del Transformer encontró que las posiciones aprendidas daban resultados mucho peores que las sinusoidales.', correcta: false,
    explicacion: 'Dio resultados casi idénticos. Prefirieron los senos porque podrían permitir extrapolar a secuencias más largas.' },
  { tipo: 'numerica', enunciado: 'Con $d = 8$, ¿qué velocidad (radianes por posición) tiene la segunda pareja ($i = 1$) de la codificación sinusoidal?', respuesta: 0.1, tolerancia: 0.001,
    explicacion: '$1/10000^{2/8} = 1/10 = 0.1$.' },
  { tipo: 'opcion', enunciado: '¿Por qué la codificación sinusoidal usa muchas velocidades y no una sola aguja?',
    opciones: ['Con una sola aguja, posiciones separadas por casi una vuelta tendrían sellos casi iguales', 'Para tener más parámetros que entrenar', 'Porque el seno solo funciona con números pequeños', 'Para que todos los sellos sean iguales'], correcta: 0,
    explicacion: 'Una aguja de velocidad 1 vuelve a su sitio cada $2\\pi$ posiciones (la 0 y la 44 casi coinciden). Las agujas lentas lo evitan.' }
]);
