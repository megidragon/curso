/* Banco de preguntas de la clase ia-7.1.3 · Entrenar a gran escala */
Quiz.registrar('ia-7.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Para qué sirve acumular gradientes?',
    opciones: ['Para usar un lote efectivo grande cuando solo cabe en memoria un lote pequeño', 'Para entrenar más deprisa', 'Para gastar menos operaciones por token', 'Para no tener que guardar el optimizador'], correcta: 0,
    explicacion: 'Se suman los gradientes de varios microlotes y se da un solo paso. No acelera: solo ahorra memoria.' },
  { tipo: 'vf', enunciado: 'Si acumulas 4 microlotes sin dividir cada pérdida entre 4, el gradiente sale 4 veces mayor que el del lote entero.', correcta: true,
    explicacion: 'Es lo que mide el bloque 3: 4.00 veces. Equivale a multiplicar por 4 el paso de aprendizaje.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const micro = r.pick([2, 4, 8, 16]), K = r.pick([4, 8, 16]);
      return { enunciado: 'Con microlotes de ' + micro + ' y ' + K + ' pasos de acumulación, ¿cuál es el lote efectivo?',
        respuesta: micro * K, explicacion: '$' + micro + ' \\cdot ' + K + ' = ' + (micro * K) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué distingue a <code>bfloat16</code> de <code>float16</code>?',
    opciones: ['Tiene 8 bits de exponente, como <code>float32</code>: mucho más rango y menos precisión', 'Tiene más bits de mantisa: más precisión', 'Ocupa 32 bits', 'Solo guarda enteros'], correcta: 0,
    explicacion: '<code>bfloat16</code>: 1 + 8 + 7 bits, máximo $3.39 \\cdot 10^{38}$. <code>float16</code>: 1 + 5 + 10 bits, máximo 65 504.' },
  { tipo: 'opcion', enunciado: '¿Qué valor da 70 000 guardado en <code>float16</code>?',
    opciones: ['inf', '70 000', '70 144', '0'], correcta: 0,
    explicacion: 'El máximo de <code>float16</code> es 65 504. En <code>bfloat16</code> sería 70 144.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const p = r.pick([7, 10, 23]);
      const nombre = { 7: 'bfloat16', 10: 'float16', 23: 'float32' }[p];
      return { enunciado: '<code>' + nombre + '</code> tiene ' + p + ' bits de mantisa. ¿Cuánto vale su épsilon $2^{-p}$? (Hasta 7 cifras significativas; puedes escribirlo como 1e-3, por ejemplo.)',
        respuesta: Math.pow(2, -p), explicacion: '$2^{-' + p + '} = ' + Math.pow(2, -p).toExponential(3) + '$.' };
    } },
  { tipo: 'multiple', enunciado: 'Marca las precauciones de la precisión mixta según Micikevicius y otros (2017) y la documentación de PyTorch.',
    opciones: ['Una copia maestra de los pesos en 32 bits', 'Escalar la pérdida para que los gradientes pequeños no se hagan cero en <code>float16</code>', 'Dejar las reducciones y la pérdida en <code>float32</code>', 'Guardar los pesos en 8 bits'], correctas: [0, 1, 2],
    explicacion: 'Los 8 bits son cuantización para usar el modelo (ia-7.1.4), no parte de la precisión mixta.' },
  { tipo: 'vf', enunciado: 'En el ordenador donde se preparó la página, <code>torch.autocast</code> con <code>bfloat16</code> hizo el paso de entrenamiento en CPU más rápido.', correcta: false,
    explicacion: 'Fue muchas veces más lento: esa CPU no tiene unidades para <code>bfloat16</code>. En una GPU con Tensor Cores, o en una CPU con AMX, lo normal es que acelere.' },
  { tipo: 'opcion', enunciado: '¿Qué hay que guardar en un punto de control para reanudar con exactamente los mismos pesos?',
    opciones: ['Pesos, estado del optimizador, número de paso y estado del generador de azar', 'Solo los pesos', 'Solo el optimizador', 'La pérdida de cada paso'], correcta: 0,
    explicacion: 'Sin el optimizador, AdamW perdería sus medias; sin el generador, los lotes serían otros. En el bloque 8 los pesos salieron idénticos.' },
  { tipo: 'opcion', enunciado: 'En el paralelismo de datos, ¿qué se intercambian las máquinas en cada paso?',
    opciones: ['Sus gradientes, para promediarlos (all-reduce)', 'Sus lotes de datos', 'Nada', 'La pérdida de validación'], correcta: 0,
    explicacion: 'Cada copia calcula el gradiente de su parte del lote; el promedio es el gradiente del lote entero (bloque 9).' },
  { tipo: 'numerica', tolerancia: 0.02,
    generar: function (r) {
      const n = r.pick([500, 1000, 2000, 4000]);
      const dias = 6 * 174.6e9 * 300e9 / (n * 39e12) / 86400;
      return { enunciado: 'GPT-3 necesitó $C = 6 \\cdot 1.746 \\cdot 10^{11} \\cdot 3 \\cdot 10^{11}$ operaciones. ¿Cuántos días tardaría con ' + n + ' GPU a $3.9 \\cdot 10^{13}$ operaciones por segundo cada una, con reparto perfecto? (Un decimal.)',
        respuesta: dias, explicacion: '$C/(' + n + ' \\cdot 3.9 \\cdot 10^{13})/86\\,400 = ' + dias.toFixed(1) + '$ días.' };
    } },
  { tipo: 'opcion', enunciado: 'Según el artículo de GPT-3, ¿cuánto ocupaba el texto de Common Crawl antes y después de filtrarlo?',
    opciones: ['45 TB comprimidos antes y 570 GB después', '570 GB antes y 45 TB después', '1 TB antes y 1 TB después', '15 billones de tokens antes y después'], correcta: 0,
    explicacion: 'Filtraron por calidad con un clasificador y eliminaron documentos casi repetidos.' },
  { tipo: 'numerica', enunciado: 'Con 16 bytes por parámetro (precisión mixta y Adam, según ZeRO), ¿cuántos GB hacen falta para entrenar un modelo de 7 000 millones de parámetros, sin activaciones?', respuesta: 112, tolerancia: 0.01,
    explicacion: '$7 \\cdot 10^{9} \\cdot 16 = 1.12 \\cdot 10^{11}$ bytes.' }
]);
