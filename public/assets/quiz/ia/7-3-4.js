/* Banco de preguntas de la clase ia-7.3.4 · Fronteras: hacia dónde va el campo */
Quiz.registrar('ia-7.3.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Según la nota al pie 4 de «Attention Is All You Need», ¿por qué se divide $QK^\\top$ entre $\\sqrt{d_k}$?',
    opciones: ['Porque, con componentes de media 0 y varianza 1, el producto escalar tiene varianza $d_k$ y el softmax se saturaría', 'Para que la atención sea más rápida', 'Para que las claves y las consultas tengan el mismo tamaño', 'Porque así lo exige la máscara causal'], correcta: 0,
    explicacion: 'Dividir entre $\\sqrt{d_k}$ devuelve la desviación típica a 1; el bloque 2 lo mide.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const c = r.pick([[512, 8], [512, 16], [1024, 16], [768, 12], [256, 4], [2048, 32]]);
      return { enunciado: 'Un Transformer usa $d_{\\text{modelo}} = ' + c[0] + '$ y $h = ' + c[1] + '$ cabezas. ¿Cuánto vale $d_k$?',
        respuesta: c[0] / c[1], explicacion: '$d_k = d_{\\text{modelo}}/h = ' + c[0] + '/' + c[1] + ' = ' + (c[0] / c[1]) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const w = r.pick([1000, 2000, 4000, 8000, 16000]);
      const v = Math.pow(512, -0.5) * Math.pow(w, -0.5);
      return { enunciado: 'Con la ecuación 3 del artículo, $d_{\\text{modelo}} = 512$ y ' + w + ' pasos de calentamiento, ¿cuánto vale el ritmo máximo? (Seis decimales.)',
        respuesta: Math.round(v * 1e6) / 1e6, explicacion: 'El máximo está en el paso ' + w + ': $512^{-0.5}\\cdot ' + w + '^{-0.5} \\approx ' + v.toFixed(6) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Según la tabla 1 del artículo, una capa de autoatención es más barata que una recurrente cuando la longitud $n$ es menor que el tamaño $d$.', correcta: true,
    explicacion: 'Su coste es $n^2 d$ frente a $n d^2$: el cociente es $n/d$.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, con $d = 512$ y $n = 4096$, ¿cuántas veces más cara es la atención que la capa recurrente?',
    opciones: ['8', '1', '64', '0.125'], correcta: 0,
    explicacion: '$n/d = 4096/512 = 8$. Por eso los contextos largos son caros.' },
  { tipo: 'multiple', enunciado: 'Marca lo que dice «Attention Is All You Need» (2017).',
    opciones: ['El modelo base usa $d_{\\text{modelo}} = 512$, 8 cabezas y 6 bloques en cada lado', 'Las posiciones aprendidas dieron resultados casi idénticos a los senos y cosenos', 'El modelo grande obtuvo 28.4 de BLEU en inglés-alemán', 'El modelo base se entrenó durante 3.5 días'], correctas: [0, 1, 2],
    explicacion: 'El base se entrenó 100 000 pasos en unas 12 horas; los 3.5 días son del grande.' },
  { tipo: 'opcion', enunciado: 'El suavizado de etiquetas de 0.1, según el artículo…',
    opciones: ['empeora la perplejidad pero mejora el BLEU', 'mejora la perplejidad y el BLEU', 'empeora el BLEU', 'no cambia nada'], correcta: 0,
    explicacion: 'El modelo aprende a estar menos seguro: peor perplejidad, mejor traducción.' },
  { tipo: 'numerica', enunciado: 'Con 4 clases y <code>label_smoothing=0.1</code>, ¿qué probabilidad objetivo recibe la clase correcta?', respuesta: 0.925, tolerancia: 0.001,
    explicacion: '$0.9 + 0.1/4 = 0.925$, como imprime el bloque 10.' },
  { tipo: 'vf', enunciado: 'Nuestro recuento con <code>nn.Transformer</code> da exactamente los 65 millones de parámetros que el artículo atribuye al modelo base.', correcta: false,
    explicacion: 'Da unos 63 millones; la diferencia puede venir del vocabulario exacto o de cómo se cuenta la matriz compartida, que el artículo no detalla.' },
  { tipo: 'opcion', enunciado: 'Schaeffer y otros (2023) mostraron que muchas «capacidades emergentes»…',
    opciones: ['se vuelven graduales al cambiar una métrica de todo o nada por una continua', 'solo aparecen en modelos de más de un billón de parámetros', 'desaparecen al usar más datos', 'son errores de programación de los laboratorios'], correcta: 0,
    explicacion: 'El salto estaba en la forma de medir, no en el modelo.' },
  { tipo: 'opcion', enunciado: 'Según METR (20 de noviembre de 2026), ¿cada cuánto se duplicaba el horizonte temporal de los modelos?',
    opciones: ['Unos 3.6 meses, con un intervalo del 95 % de 2.08 a 4.94', 'Exactamente cada año', 'Cada semana', 'No se duplicaba: se mantenía constante'], correcta: 0,
    explicacion: 'Con intervalos anchos y advertencias sobre la medida; por eso va con fecha y fuente.' },
  { tipo: 'opcion', enunciado: 'Ante un titular sobre un modelo nuevo, ¿cuál de estas preguntas NO ayuda a distinguir un avance real de la publicidad?',
    opciones: ['¿Cuántos seguidores tiene el laboratorio en redes sociales?', '¿Se parece la prueba a la tarea real?', '¿Hay ablación de la pieza nueva?', '¿Con qué margen de error se da la cifra?'], correcta: 0,
    explicacion: 'Las otras tres son las preguntas de las secciones 3.5 y 3.7.' }
]);
