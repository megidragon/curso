/* Banco de preguntas de la clase ia-2.2.4 · Proyecto: una red hecha desde cero que reconoce dígitos */
Quiz.registrar('ia-2.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Un lote de 64 imágenes de MNIST aplanadas es una matriz de forma…',
    opciones: ['(64, 784)', '(784, 64)', '(64, 28)', '(28, 28)'], correcta: 0,
    explicacion: 'Una fila por imagen y una columna por píxel: $28 \\cdot 28 = 784$.' },
  { tipo: 'opcion', enunciado: 'En la red 784-128-10 con imágenes en filas, ¿qué forma tiene $W_1$?',
    opciones: ['(784, 128)', '(128, 784)', '(128, 10)', '(64, 128)'], correcta: 0,
    explicacion: 'Para que $XW_1$ encaje, $W_1$ debe tener 784 filas (una por píxel) y 128 columnas (una por neurona oculta).' },
  { tipo: 'vf', enunciado: 'El gradiente de una matriz de pesos tiene siempre la misma forma que esa matriz.', correcta: true,
    explicacion: 'Hay un número de gradiente por cada peso. Por eso $\\nabla W_1 = X^{\\mathsf T}D_1$ es $(784, 128)$, como $W_1$, sea cual sea el lote.' },
  { tipo: 'vf', enunciado: 'Para calcular el error de la capa oculta se multiplica el error de salida por $W_2$ sin trasponer.', correcta: false,
    explicacion: 'Se usa la traspuesta: $D_2 W_2^{\\mathsf T}$, de forma $(m, 10)\\cdot(10, 128)$. El error recorre los pesos en sentido contrario.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const n = r.pick([16, 32, 64, 100, 200, 256]);
      const res = 784 * n + n + n * 10 + 10;
      return { enunciado: '¿Cuántos parámetros tiene una red 784-' + n + '-10?', respuesta: res,
        explicacion: '$784\\cdot ' + n + ' + ' + n + ' + ' + n + '\\cdot 10 + 10 = ' + res + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const p = r.pick([[0.6, 0.3, 0.1], [0.5, 0.25, 0.25], [0.2, 0.7, 0.1], [0.1, 0.1, 0.8]]), c = r.int(0, 2), k = r.int(0, 2);
      const res = p[k] - (k === c ? 1 : 0);
      return { enunciado: 'La red da probabilidades $(' + p.join(',\\ ') + ')$ para tres clases y la correcta es la clase ' + c + ' (contando desde 0). ¿Cuánto vale el componente ' + k + ' del gradiente $p - y$?',
        respuesta: Math.abs(res) < 1e-12 ? 0 : res,
        explicacion: '$y$ tiene un 1 solo en la posición ' + c + '. Componente ' + k + ': $' + p[k] + ' - ' + (k === c ? 1 : 0) + ' = ' + (Math.round(res * 1000) / 1000) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Antes de entrenar, la red da probabilidad 0.1 a cada uno de los 10 dígitos. ¿Cuánto vale la entropía cruzada de una imagen? (Usa el logaritmo neperiano.)', respuesta: 2.3026, tolerancia: 0.001,
    explicacion: '$-\\ln 0.1 = \\ln 10 \\approx 2.3026$. La pérdida inicial real fue 2.4205, cerca de este valor.' },
  { tipo: 'opcion', enunciado: '¿Por qué se resta a cada fila de $Z_2$ su máximo antes de la softmax?',
    opciones: ['Para que <code>np.exp</code> no desborde; la softmax no cambia', 'Para que la red aprenda más rápido', 'Para que las probabilidades sumen 1', 'Para que la clase correcta tenga probabilidad máxima'], correcta: 0,
    explicacion: 'La softmax solo depende de las diferencias entre puntuaciones, así que restar la misma cantidad a toda la fila no la cambia, y evita exponenciales enormes.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el descenso de gradiente estocástico por minilotes.',
    opciones: ['Cada paso usa el gradiente de un lote pequeño de ejemplos', 'Se suelen barajar los datos en cada época', 'Da más pasos por época que el descenso de gradiente con todos los datos', 'Su gradiente es exactamente el de todos los datos'], correctas: [0, 1, 2],
    explicacion: 'El gradiente de un lote es una estimación, con ruido, del gradiente de todos los datos; a cambio, cada paso es mucho más barato y hay muchos por época.' },
  { tipo: 'opcion', enunciado: '¿Qué línea calcula el error de la capa oculta con activación ReLU?',
    opciones: ['<code>D1 = (D2 @ W2.T) * (Z1 &gt; 0)</code>', '<code>D1 = (D2 @ W2) * (Z1 &gt; 0)</code>', '<code>D1 = D2 @ W2.T</code>', '<code>D1 = X.T @ D2</code>'], correcta: 0,
    explicacion: 'El error vuelve por $W_2^{\\mathsf T}$ y se multiplica por la derivada de ReLU, que es 1 donde $Z_1 &gt; 0$ y 0 donde no.' },
  { tipo: 'vf', enunciado: 'En la clase, la red de NumPy y <code>MLPClassifier</code> configurado igual obtienen aciertos en prueba muy parecidos (95.35 % y 95.55 %).', correcta: true,
    explicacion: 'Son el mismo modelo con la misma receta; la diferencia viene de otra inicialización aleatoria y otro orden de los lotes.' }
]);
