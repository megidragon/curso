/* Banco de preguntas de la clase ia-7.1.4 · Inferencia eficiente: modelos más ligeros y más rápidos */
Quiz.registrar('ia-7.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué generar texto con un GPT es caro?',
    opciones: ['Porque cada token nuevo exige una pasada del modelo', 'Porque el tokenizador es lento', 'Porque hay que entrenar el modelo cada vez', 'Porque la pérdida se calcula en float32'], correcta: 0,
    explicacion: 'Un texto de $n$ tokens nuevos son $n$ pasadas; sin caché, cada una reprocesa todo el texto anterior.' },
  { tipo: 'vf', enunciado: 'Con la caché KV el texto generado de forma voraz es exactamente el mismo que sin ella.', correcta: true,
    explicacion: 'La caché solo evita repetir cuentas que darían lo mismo. En el bloque 3, «¿idénticos? True».' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const n0 = r.pick([10, 20, 40]), n = r.pick([10, 50, 80]);
      const sin = n * (2 * n0 + n - 1) / 2;
      return { enunciado: 'Sin caché, con un inicio de ' + n0 + ' tokens, ¿cuántas posiciones se procesan en total para generar ' + n + ' tokens?',
        respuesta: sin, explicacion: '$' + n0 + ' + ' + (n0 + 1) + ' + \\dots + ' + (n0 + n - 1) + ' = ' + sin + '$. Con caché serían ' + (n0 + n) + '.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué funciona la caché en un GPT?',
    opciones: ['Por la máscara causal: las claves y valores de los tokens pasados no cambian al añadir tokens', 'Porque los pesos están cuantizados', 'Porque el modelo es pequeño', 'Porque la atención no usa claves'], correcta: 0,
    explicacion: 'Un token no ve los posteriores, así que sus claves y valores son siempre los mismos.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const L = r.pick([24, 32]), h = r.pick([2, 8]), n = r.pick([4096, 8192, 32768]);
      const M = 2 * L * h * 64 * n * 2 / 1e9;
      return { enunciado: 'Un modelo tiene ' + L + ' capas y ' + h + ' cabezas de claves y valores de dimensión 64. ¿Cuántos GB ($10^9$ bytes) ocupa su caché en bfloat16 con ' + n + ' tokens?',
        respuesta: M, explicacion: '$2 \\cdot ' + L + ' \\cdot ' + h + ' \\cdot 64 \\cdot ' + n + ' \\cdot 2 = ' + M.toFixed(4) + '$ GB.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const m = r.pick([1.27, 2.54, 0.635]), w = r.pick([0.3, -0.5, 0.12]);
      const s = m / 127, q = Math.round(w / s);
      return { enunciado: 'Cuantización absmax a 8 bits: el mayor valor absoluto de la fila es ' + m + '. ¿Qué entero se guarda para el peso ' + w + '?',
        respuesta: q, explicacion: '$s = ' + m + '/127 = ' + s.toFixed(4) + '$; $' + w + '/s = ' + (w / s).toFixed(2) + ' \\to ' + q + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'En el bloque 7, ¿qué hizo un solo peso atípico de valor 2.0?',
    opciones: ['Subió la escala unas 38 veces y dejó a los demás pesos con muy pocos enteros', 'Nada: la cuantización por fila lo ignora', 'Bajó el error de los demás', 'Convirtió la fila en ceros'], correcta: 0,
    explicacion: 'La escala pasó de 0.00041 a 0.01575 y el error de los demás se multiplicó por unas 40. LLM.int8() saca esos atípicos a 16 bits.' },
  { tipo: 'vf', enunciado: 'En el bloque 9, nuestro modelo cuantizado a 8 bits a mano generó más deprisa que el original.', correcta: false,
    explicacion: 'Fue más lento: recupera los pesos a float32 en cada pasada. Ahorra memoria, no tiempo, sin núcleos de cálculo con enteros.' },
  { tipo: 'multiple', enunciado: 'Marca lo que ocurrió al cuantizar el GPT propio (bloque 8).',
    opciones: ['Con 8 bits la pérdida de validación no cambió en cuatro decimales', 'Con 4 bits la pérdida empeoró un poco', 'El texto voraz cambió aunque la pérdida casi no cambiara', 'El tamaño bajó exactamente a la cuarta parte con 8 bits'], correctas: [0, 1, 2],
    explicacion: 'Pasó de 3.33 MB a 0.96 MB, no a 0.83: las tablas, sesgos y escalas siguen en 32 bits.' },
  { tipo: 'opcion', enunciado: 'En la destilación de Hinton y otros, ¿para qué se sube la temperatura del softmax?',
    opciones: ['Para que las probabilidades pequeñas del maestro se vean y el alumno aprenda de ellas', 'Para acelerar el entrenamiento del maestro', 'Para que el alumno tenga más parámetros', 'Para cuantizar los pesos'], correcta: 0,
    explicacion: 'A temperatura alta, las segundas y terceras opciones pesan más: es la información extra de los objetivos blandos.' },
  { tipo: 'opcion', enunciado: '¿Por qué se multiplica por $T^2$ la parte blanda de la pérdida de destilación?',
    opciones: ['Porque sus gradientes escalan como $1/T^2$, y así las dos partes mantienen su peso al cambiar $T$', 'Para que la pérdida sea siempre positiva', 'Porque lo exige PyTorch', 'Para que el alumno ignore al maestro'], correcta: 0,
    explicacion: 'Lo explica el artículo de 2015.' },
  { tipo: 'numerica', enunciado: '¿Cuántos GB ocupan los pesos de un modelo de 8 000 millones de parámetros en 4 bits, sin contar escalas?', respuesta: 4, tolerancia: 0.01,
    explicacion: '$8 \\cdot 10^9 \\cdot 0.5$ bytes $= 4$ GB. La documentación de transformers habla de 4–5 GB, contando lo que no se cuantiza.' }
]);
