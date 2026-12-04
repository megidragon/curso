/* Banco de preguntas de la clase ia-7.1.1 · Datos, parámetros y cómputo */
Quiz.registrar('ia-7.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué distingue a un LLM del GPT que entrenaste en ia-6.3.5?',
    opciones: ['Sobre todo la escala: muchos más parámetros, datos y cómputo, con la misma receta', 'Que no usa atención', 'Que no predice el siguiente token', 'Que no tiene embeddings'], correcta: 0,
    explicacion: 'La arquitectura es esencialmente la misma (embeddings, bloques de atención y MLP, predecir el siguiente token). Cambian $N$, $D$ y $C$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.pick([1, 3, 7, 13, 70]), f = r.pick([['float32', 4], ['bfloat16', 2], ['8 bits', 1], ['4 bits', 0.5]]);
      return { enunciado: '¿Cuántos GB (1 GB = $10^9$ bytes) ocupan los pesos de un modelo de ' + n + ' mil millones de parámetros en ' + f[0] + '?',
        respuesta: n * f[1], explicacion: '$' + n + '\\cdot 10^9 \\cdot ' + f[1] + '$ bytes $= ' + (n * f[1]) + '$ GB.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const N = r.pick([1, 2, 7, 70]), D = r.pick([20, 100, 300, 1400]);
      const C = 6 * N * 1e9 * D * 1e9;
      return { enunciado: 'Con $C \\approx 6ND$, ¿cuántas operaciones cuesta entrenar un modelo de ' + N + ' mil millones de parámetros con ' + D + ' mil millones de tokens? (Escribe el número, por ejemplo <code>1.2e20</code>.)',
        respuesta: C, explicacion: '$6 \\cdot ' + N + '\\cdot 10^9 \\cdot ' + D + '\\cdot 10^9 = ' + C.toExponential(2) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Según el artículo de ZeRO, entrenar con Adam en precisión mixta necesita unos 16 bytes por parámetro, sin contar las activaciones.', correcta: true,
    explicacion: '2 bytes de pesos en 16 bits, 2 de gradientes y 12 del optimizador (copia en 32 bits, momento y varianza).' },
  { tipo: 'opcion', enunciado: '¿Qué concluyó el trabajo de Chinchilla (Hoffmann y otros, 2022) sobre cómo repartir un cómputo fijo?',
    opciones: ['Parámetros y tokens deben crecer a la par: si duplicas uno, duplica el otro', 'Casi todo el cómputo debe ir a hacer el modelo más grande', 'Casi todo debe ir a leer más datos con el mismo modelo', 'Da igual cómo se reparta'], correcta: 0,
    explicacion: 'Encontraron que los modelos de entonces estaban poco entrenados; Chinchilla (70B, 1.4 billones de tokens) superó a Gopher (280B) con el mismo cómputo.' },
  { tipo: 'numerica', enunciado: 'Con la ley de Kaplan $L(N) = (N_c/N)^{0.076}$, ¿por cuánto se multiplica la pérdida al multiplicar $N$ por 10? (Tres decimales.)', respuesta: 0.839, tolerancia: 0.002,
    explicacion: '$10^{-0.076} = 0.839$: un 16 % menos de pérdida por cada factor 10.' },
  { tipo: 'opcion', enunciado: 'Qwen2.5-0.5B tiene 494 millones de parámetros y su archivo de pesos ocupa 988 MB. ¿Qué formato usan sus pesos?',
    opciones: ['16 bits (2 bytes por parámetro)', '32 bits', '8 bits', '4 bits'], correcta: 0,
    explicacion: '$494 \\cdot 10^6 \\cdot 2 = 988 \\cdot 10^6$ bytes. Su config.json dice <code>bfloat16</code>.' },
  { tipo: 'multiple', enunciado: 'Marca las diferencias de Qwen2.5-0.5B con nuestro GPT que cambian la cuenta de parámetros.',
    opciones: ['La cabeza final comparte pesos con la tabla de embeddings', 'Claves y valores compartidos entre grupos de cabezas (14 Q, 2 KV)', 'Un MLP de tres matrices sin sesgos', 'Usa la mitad de capas que nuestro GPT'], correctas: [0, 1, 2],
    explicacion: 'Tiene 24 capas, más que nuestras 4. Las otras tres diferencias sí cambian la cuenta (y las posiciones RoPE no tienen parámetros).' },
  { tipo: 'vf', enunciado: 'Duplicar la ventana de contexto duplica exactamente el coste por token del paso hacia delante.', correcta: false,
    explicacion: 'Según Kaplan, el coste es $2N + 2Ln_{\\text{ctx}}d$: solo el segundo término se duplica.' },
  { tipo: 'opcion', enunciado: 'Schaeffer y otros (2023) argumentan que muchas «capacidades emergentes»…',
    opciones: ['dependen de que la métrica sea de todo o nada; con métricas continuas la mejora parece suave', 'son imposibles de medir', 'solo aparecen en modelos de visión', 'demuestran que las leyes de escala son falsas'], correcta: 0,
    explicacion: 'Por ejemplo, acertar 10 caracteres seguidos pasa de 0.001 a 0.35 cuando la probabilidad por carácter sube suavemente de 0.5 a 0.9.' },
  { tipo: 'numerica', enunciado: 'Con la fórmula de Chinchilla ($E = 1.69$, $A = 406.4$, $B = 410.7$, $\\alpha = 0.34$, $\\beta = 0.28$), ¿qué pérdida predice para $N = 7 \\cdot 10^{10}$ y $D = 1.4 \\cdot 10^{12}$? (Tres decimales.)', respuesta: 1.937, tolerancia: 0.002,
    explicacion: '$1.69 + 406.4/(7\\cdot 10^{10})^{0.34} + 410.7/(1.4\\cdot 10^{12})^{0.28} = 1.937$, como imprime el bloque 9.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, ¿por qué no hay que tomarse en serio el exponente 0.048 que sale?',
    opciones: ['Solo hay tres puntos y ningún modelo terminó de entrenar', 'Porque PyTorch cuenta mal los parámetros', 'Porque la pérdida de validación no sirve', 'Porque el exponente debe ser negativo'], correcta: 0,
    explicacion: 'Una ley de escala seria se mide con muchos modelos entrenados como corresponde a su tamaño. Aun así, sale del mismo orden que el 0.076 de Kaplan.' }
]);
