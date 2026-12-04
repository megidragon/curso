/* Banco de preguntas de la clase ia-6.2.4 · Autoatención: consultas, claves y valores */
Quiz.registrar('ia-6.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En la analogía de la biblioteca, ¿qué papel hace la clave?',
    opciones: ['La etiqueta del lomo con la que se decide si un libro interesa', 'La pregunta que lleva el lector', 'El contenido que se lleva el lector', 'El número de libros de la biblioteca'], correcta: 0,
    explicacion: 'La consulta es la pregunta, la clave la etiqueta que se compara con ella y el valor el contenido que se entrega.' },
  { tipo: 'opcion', enunciado: '¿Qué diferencia la autoatención de la atención del traductor de fechas?',
    opciones: ['En la autoatención consultas, claves y valores salen de la misma secuencia', 'La autoatención no usa softmax', 'La autoatención solo funciona con letras', 'La autoatención necesita un estado recurrente'], correcta: 0,
    explicacion: 'En ia-6.2.3 el decodificador miraba la entrada; aquí cada token mira a los de su propia secuencia.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([4, 16, 25, 64, 100, 256]);
      return { enunciado: '¿Por qué número se dividen las puntuaciones $QK^{\\mathsf T}$ si $d_k = ' + d + '$?', respuesta: Math.sqrt(d),
        explicacion: 'Por $\\sqrt{d_k} = \\sqrt{' + d + '} = ' + Math.sqrt(d) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const T = r.int(3, 30);
      return { enunciado: 'Una frase de ' + T + ' tokens pasa por una capa de autoatención. ¿Cuántos números tiene su matriz de pesos?', respuesta: T * T,
        explicacion: 'Cada token con cada token: $' + T + '^2 = ' + T * T + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Con $x_1 = (1, 0)$, $x_2 = (0, 1)$, $x_3 = (1, 1)$ y $Q = K = V = X$, ¿qué peso da el token 1 al token 2? (Tres decimales.)', respuesta: 0.198, tolerancia: 0.002,
    explicacion: 'Puntuaciones $(1, 0, 1)/\\sqrt 2$; la softmax da $(0.401, 0.198, 0.401)$.' },
  { tipo: 'vf', enunciado: 'Si los números de consultas y claves tienen varianza 1, la varianza del producto escalar crece con $d_k$.', correcta: true,
    explicacion: 'Es la nota al pie de «Attention Is All You Need»: media 0 y varianza $d_k$. El bloque 4 dio 4.0, 64.0 y 503.4.' },
  { tipo: 'opcion', enunciado: '¿Qué pasa si no se divide por $\\sqrt{d_k}$ con $d_k$ grande?',
    opciones: ['La softmax se satura: casi todo el peso a una clave y gradientes muy pequeños', 'Los pesos dejan de sumar 1', 'La salida cambia de forma', 'No pasa nada'], correcta: 0,
    explicacion: 'Sin escalar, con $d_k = 512$ la clave favorita se llevó de media 0.957 del peso en el bloque 4.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de una capa de autoatención.',
    opciones: ['Devuelve un vector por token', 'Su número de parámetros no depende de la longitud de la frase', 'Si barajas los tokens, la salida sale barajada igual', 'Necesita procesar los tokens uno detrás de otro'], correctas: [0, 1, 2],
    explicacion: 'Son productos de matrices sobre todos los tokens a la vez; no ve el orden, y sus matrices $W$ son de tamaño fijo.' },
  { tipo: 'opcion', enunciado: '<code>Q</code> y <code>K</code> tienen forma (6, 8). ¿Qué da <code>Q @ K</code>?',
    opciones: ['Un error: (6, 8) por (6, 8) no encajan', 'La matriz de puntuaciones (6, 6)', 'Una matriz (8, 8)', 'Un número'], correcta: 0,
    explicacion: 'Falta trasponer: <code>Q @ K.T</code> da (6, 6).' },
  { tipo: 'vf', enunciado: '<code>F.scaled_dot_product_attention(Q, K, V)</code> calcula también las proyecciones $XW_Q$, $XW_K$ y $XW_V$.', correcta: false,
    explicacion: 'Recibe $Q$, $K$ y $V$ ya calculadas; solo hace la softmax escalada y el producto por $V$.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, ¿por qué el vector de «banco» cambia de una frase a otra?',
    opciones: ['Porque su salida mezcla los valores de las palabras a las que mira, y esas palabras son distintas', 'Porque su embedding de entrada es distinto en cada frase', 'Porque las matrices $W$ cambian entre frases', 'Por el azar de la softmax'], correcta: 0,
    explicacion: 'La entrada de «banco» es la misma; en una frase mira a «parque» y en la otra a «préstamo».' }
]);
