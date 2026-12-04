/* Banco de preguntas de la clase ia-6.3.1 · Atención con varias cabezas y máscara causal */
Quiz.registrar('ia-6.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace la máscara causal en la autoatención?',
    opciones: ['Impide que cada posición atienda a las posiciones siguientes', 'Impide que cada posición atienda a sí misma', 'Borra los tokens poco frecuentes', 'Reparte las dimensiones entre las cabezas'], correcta: 0,
    explicacion: 'Pone $-\\infty$ en las puntuaciones de las columnas $j \\gt i$; tras la softmax su peso es 0. La diagonal (mirarse a sí mismo) sí está permitida.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const T = r.int(3, 40);
      return { enunciado: 'Una secuencia tiene ' + T + ' tokens. ¿Cuántas puntuaciones pone a $-\\infty$ la máscara causal?',
        respuesta: T * (T - 1) / 2,
        explicacion: 'Es el triángulo estrictamente superior de una tabla de $' + T + '\\times' + T + '$: $' + T + '\\cdot' + (T - 1) + '/2 = ' + (T * (T - 1) / 2) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([64, 128, 256, 384, 512, 768, 1024]), h = r.pick([2, 4, 8, 16]);
      return { enunciado: 'Un modelo usa $d = ' + d + '$ y ' + h + ' cabezas. ¿Cuántos números tiene cada cabeza ($d_k$)?',
        respuesta: d / h,
        explicacion: '$d_k = d/h = ' + d + '/' + h + ' = ' + (d / h) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([16, 32, 48, 64, 96, 128]);
      return { enunciado: '¿Cuántos parámetros tiene el módulo <code>AtencionMulticabeza(d=' + d + ', h=4, T_max=64)</code> de la clase (capas <code>qkv</code> y <code>proy</code> con sesgos)?',
        respuesta: 4 * d * d + 4 * d,
        explicacion: '<code>qkv</code>: $' + d + '\\cdot' + (3 * d) + ' + ' + (3 * d) + '$; <code>proy</code>: $' + d + '\\cdot' + d + ' + ' + d + '$. En total $4d^2 + 4d = ' + (4 * d * d + 4 * d) + '$. La máscara es un <em>buffer</em> y no cuenta.' };
    } },
  { tipo: 'vf', enunciado: 'Con $d$ fijo, pasar de 4 a 8 cabezas duplica el número de parámetros de la atención.', correcta: false,
    explicacion: 'Los parámetros son $4d^2 + 4d$ sea cual sea $h$: las cabezas se reparten el mismo vector, no añaden matrices.' },
  { tipo: 'vf', enunciado: 'Con la máscara causal, la salida de la última posición es la misma que sin máscara.', correcta: true,
    explicacion: 'La última fila de la máscara lo permite todo, así que su softmax no cambia. En el bloque 2, la fila 3 coincide con la del bloque 1.' },
  { tipo: 'opcion', enunciado: 'En el bloque 6 se cambia el token de la posición 4 de una secuencia de 6. ¿Qué salidas cambian?',
    opciones: ['Solo las de las posiciones 4 y 5', 'Todas', 'Solo la de la posición 4', 'Solo las de las posiciones 0 a 3'], correcta: 0,
    explicacion: 'Las posiciones 0 a 3 no pueden mirar a la 4. La 4 es el propio token cambiado y la 5 lo ve.' },
  { tipo: 'opcion', enunciado: 'Un tensor de consultas tiene forma (B, T, d). ¿Qué forma tiene tras <code>.view(B, T, h, d // h).transpose(1, 2)</code>?',
    opciones: ['(B, h, T, d // h)', '(B, T, h, d // h)', '(h, B, T, d // h)', '(B, d // h, T, h)'], correcta: 0,
    explicacion: '<code>view</code> corta el último eje en $h$ trozos: (B, T, h, d//h). <code>transpose(1, 2)</code> intercambia T y h.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre la atención multicabeza.',
    opciones: ['Cada cabeza tiene sus propias consultas, claves y valores', 'Las salidas de las cabezas se pegan y se mezclan con una matriz $W^O$', 'Cada cabeza trabaja con todos los $d$ números del token', '$d$ tiene que ser múltiplo de $h$'], correctas: [0, 1, 3],
    explicacion: 'Cada cabeza recibe un trozo de $d_k = d/h$ números, no el vector entero; por eso $d$ debe ser divisible entre $h$.' },
  { tipo: 'opcion', enunciado: '¿Por qué se pone $-\\infty$ (y no 0) en las puntuaciones prohibidas?',
    opciones: ['Porque $e^{-\\infty} = 0$: tras la softmax el peso es exactamente cero', 'Porque 0 daría un error de división', 'Porque $-\\infty$ acelera el cálculo', 'Porque la softmax ignora los ceros'], correcta: 0,
    explicacion: 'Una puntuación 0 aún da $e^0 = 1$, un peso positivo. Solo $-\\infty$ anula el peso.' },
  { tipo: 'numerica', enunciado: 'Fila de la posición 1 con puntuaciones $(1, 2, 0.5)$ y máscara causal. ¿Qué peso recibe la posición 0? (Cuatro decimales.)', respuesta: 0.2689, tolerancia: 0.002,
    explicacion: 'El 0.5 está en el futuro y desaparece. $e^1/(e^1 + e^2) = 0.2689$.' },
  { tipo: 'opcion', enunciado: 'Un modelo con la máscara al revés (<code>torch.triu</code>) entrena con pérdida casi cero. ¿Qué esperas al generar texto?',
    opciones: ['Basura: aprendió a copiar el token siguiente, que al generar no existe', 'Texto excelente, porque la pérdida es baja', 'Un error de formas', 'El mismo texto que con <code>tril</code>'], correcta: 0,
    explicacion: 'Con <code>triu</code> cada posición ve el futuro, incluida la respuesta. La pérdida baja engaña.' },
  { tipo: 'opcion', enunciado: '¿Qué ventaja da la máscara causal al entrenar?',
    opciones: ['Una pasada de $T$ tokens entrena $T$ predicciones a la vez', 'Reduce el número de parámetros', 'Hace innecesaria la softmax', 'Permite usar secuencias infinitas'], correcta: 0,
    explicacion: 'Cada posición es una predicción honrada del token siguiente, así que todas cuentan en la pérdida de la misma pasada.' }
]);
