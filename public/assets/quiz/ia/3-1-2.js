/* Banco de preguntas de la clase ia-3.1.2 · Construir una red convolucional */
Quiz.registrar('ia-3.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Una capa <code>nn.Conv2d(3, 8, 3)</code> recibe una foto en color. ¿Cuántos mapas produce?',
    opciones: ['8', '3', '24', '9'], correcta: 0,
    explicacion: 'Cada uno de los 8 filtros mira los 3 canales a la vez y produce un único mapa: 8 canales de salida.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const c = r.pick([1, 3, 8, 16]), c2 = r.pick([4, 8, 16, 32, 64]), k = r.pick([3, 5]);
      const n = c2 * (c * k * k + 1);
      return { enunciado: '¿Cuántos parámetros tiene <code>nn.Conv2d(' + c + ', ' + c2 + ', ' + k + ')</code>?', respuesta: n,
        explicacion: '$C\'(Ck^2 + 1) = ' + c2 + '\\cdot(' + c + '\\cdot' + (k * k) + ' + 1) = ' + n + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const lado = r.pick([16, 28, 32, 64, 96]), canales = r.pick([8, 16, 32]), nbloques = r.int(1, 3);
      let l = lado; for (let i = 0; i < nbloques; i++) l = Math.floor(l / 2);
      return { enunciado: 'Una imagen de ' + lado + '×' + lado + ' pasa por ' + nbloques + ' bloque(s) de <code>Conv2d(…, padding=1)</code> + <code>MaxPool2d(2)</code>; la última convolución tiene ' + canales + ' filtros. ¿Cuántos números salen de <code>Flatten</code>?',
        respuesta: canales * l * l,
        explicacion: 'Las convoluciones con relleno 1 conservan el lado y cada reducción lo divide entre 2: queda ' + l + '×' + l + '. Con ' + canales + ' canales: $' + canales + '\\cdot' + l + '^2 = ' + (canales * l * l) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'La capa <code>nn.MaxPool2d(2)</code> tiene parámetros que se aprenden.', correcta: false,
    explicacion: 'Solo calcula máximos: no tiene ningún número que aprender.' },
  { tipo: 'opcion', enunciado: '¿Cuál es el resultado de reducir por máximo (2×2) el bloque con valores 1, 7, 3 y 2?',
    opciones: ['7', '13', '3.25', '1'], correcta: 0,
    explicacion: 'La reducción por máximo se queda con el mayor: 7. (3.25 sería la reducción por media.)' },
  { tipo: 'numerica', enunciado: 'Una pila de capas: convolución 3×3, reducción 2×2, convolución 3×3. ¿Cuál es el campo receptivo, en píxeles de lado?', respuesta: 8, tolerancia: 0.0001,
    explicacion: '$r$: 1 → 3 (conv, $d = 1$) → 4 (reducción, $d$ pasa a 2) → $4 + 2\\cdot 2 = 8$.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de la red del bloque 6 frente al perceptrón 784-128-10.',
    opciones: ['Tiene unas cuatro veces menos parámetros', 'Acierta más en prueba', 'La mayoría de sus parámetros están en las capas convolucionales', 'Sigue bajando de acierto si los dígitos se desplazan 3 píxeles'], correctas: [0, 1, 3],
    explicacion: '26 698 frente a 101 770 parámetros y 0.953 frente a 0.939. La mayor parte de sus parámetros (25 120) están en la primera capa densa, no en las convoluciones. Con los dígitos desplazados, las dos redes empeoran.' },
  { tipo: 'opcion', enunciado: 'Las fotos de CIFAR-10 se cargan con forma (5000, 32, 32, 3). ¿Qué hace falta antes de pasarlas a <code>nn.Conv2d(3, 16, 3)</code>?',
    opciones: ['<code>x.permute(0, 3, 1, 2)</code>', '<code>x.unsqueeze(1)</code>', '<code>x.reshape(5000, 3072)</code>', 'Nada, PyTorch detecta el canal solo'], correcta: 0,
    explicacion: 'PyTorch quiere (lote, canales, alto, ancho). <code>permute</code> lleva el eje 3 (canales) a la posición 1.' },
  { tipo: 'vf', enunciado: 'Según Zeiler y Fergus (2013), las capas profundas de una red convolucional responden a partes de objetos y a objetos enteros, y las primeras, a bordes y esquinas.', correcta: true,
    explicacion: 'Su visualización muestra la jerarquía: esquinas y combinaciones de borde y color en la capa 2, texturas en la 3, partes en la 4 y objetos enteros en la 5.' },
  { tipo: 'opcion', enunciado: '¿Qué orden de capas sigue la receta LeNet?',
    opciones: ['Convolución y reducción, varias veces, y capas densas al final', 'Capas densas primero y convoluciones al final', 'Solo reducciones', 'Una convolución gigante del tamaño de la imagen'], correcta: 0,
    explicacion: 'LeNet-5: C1, S2, C3, S4 (convolución y submuestreo dos veces), C5 y capas densas hasta las 10 salidas.' },
  { tipo: 'opcion', enunciado: 'Error: <code>mat1 and mat2 shapes cannot be multiplied (64x3136 and 784x32)</code>. ¿Qué pasa?',
    opciones: ['El vector aplanado mide 3136 y la primera Linear espera 784', 'El lote tiene 64 imágenes y debería tener 32', 'Faltan canales en la entrada', 'La tasa de aprendizaje es muy alta'], correcta: 0,
    explicacion: 'La primera dimensión (64) es el lote; la segunda, la longitud del vector aplanado. 3136 = 16·14·14: probablemente falta una reducción.' },
  { tipo: 'vf', enunciado: 'Si un valor alto se mueve una casilla sin salir de su bloque de 2×2, la reducción por máximo da el mismo resultado.', correcta: true,
    explicacion: 'El máximo del bloque no depende de en qué casilla del bloque esté. Si cruza a otro bloque, sí cambia.' }
]);
