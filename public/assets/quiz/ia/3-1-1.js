/* Banco de preguntas de la clase ia-3.1.1 · La convolución: un filtro que recorre la imagen */
Quiz.registrar('ia-3.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace un filtro de 3×3 en cada posición de la imagen?',
    opciones: ['Multiplica sus nueve números por los nueve píxeles que tapa y suma los productos', 'Se queda con el píxel más brillante de los nueve', 'Ordena los nueve píxeles de menor a mayor', 'Multiplica la imagen entera por una matriz de 3×3'], correcta: 0,
    explicacion: 'La operación es «multiplicar casilla a casilla y sumar». El resultado es una casilla del mapa de características.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const N = r.pick([7, 10, 28, 32, 64, 100]), F = r.pick([3, 5]), P = r.int(0, 2), S = r.pick([1, 2]);
      const O = Math.floor((N + 2 * P - F) / S) + 1;
      return { enunciado: 'Una imagen de ' + N + '×' + N + ' pasa por un filtro de ' + F + '×' + F + ' con paso ' + S + ' y relleno ' + P + '. ¿Cuál es el lado del mapa?',
        respuesta: O,
        explicacion: '$O = \\lfloor (' + N + ' + 2\\cdot' + P + ' - ' + F + ')/' + S + ' \\rfloor + 1 = ' + O + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const a = r.int(0, 9), b = r.int(0, 9), c = r.int(0, 9);
      const gx = (c - a) * 4;
      return { enunciado: 'Una ventana de 3×3 tiene sus tres columnas con valores constantes: ' + a + ' (izquierda), ' + b + ' (centro) y ' + c + ' (derecha). ¿Qué da Sobel x, con filas (−1, 0, 1), (−2, 0, 2), (−1, 0, 1)?',
        respuesta: gx,
        explicacion: 'La columna central se multiplica por 0. La derecha suma $(1 + 2 + 1)\\cdot ' + c + '$ y la izquierda resta $(1 + 2 + 1)\\cdot ' + a + '$: $4\\cdot(' + c + ' - ' + a + ') = ' + gx + '$.' };
    } },
  { tipo: 'vf', enunciado: 'El número de pesos de un filtro de 3×3 crece con el tamaño de la imagen.', correcta: false,
    explicacion: 'Un filtro de 3×3 tiene 9 pesos y un sesgo, se aplique a una imagen de 10×10 o de 1000×1000: los mismos pesos se comparten en todas las posiciones.' },
  { tipo: 'vf', enunciado: 'Según su documentación, <code>torch.nn.Conv2d</code> calcula una correlación cruzada: no gira el filtro antes de aplicarlo.', correcta: true,
    explicacion: 'La documentación habla de un operador de correlación cruzada. Como el filtro se aprende, girarlo o no da igual: la red aprende el filtro ya orientado.' },
  { tipo: 'opcion', enunciado: '¿Qué relleno necesita un filtro de 5×5 con paso 1 para que la salida tenga el mismo tamaño que la entrada?',
    opciones: ['2', '5', '1', '4'], correcta: 0,
    explicacion: 'Con paso 1, $O = N + 2P - F + 1$. Para que $O = N$ hace falta $P = (F-1)/2 = 2$.' },
  { tipo: 'multiple', enunciado: 'Marca las ventajas de una capa convolucional frente a una capa densa para imágenes.',
    opciones: ['Tiene muchos menos pesos', 'Si la imagen se desplaza, el mapa se desplaza igual', 'Cada salida mira la imagen entera desde la primera capa', 'Su número de pesos no depende del tamaño de la imagen'], correctas: [0, 1, 3],
    explicacion: 'Pesos compartidos: pocos pesos, independientes del tamaño, y equivarianza a la traslación. Lo que <em>no</em> hace es mirar la imagen entera: cada salida solo ve la ventana del filtro.' },
  { tipo: 'opcion', enunciado: 'Quieres pasar una foto en gris <code>x</code> de forma (256, 256) a <code>F.conv2d</code>. ¿Qué forma debe tener?',
    opciones: ['(1, 1, 256, 256)', '(256, 256, 1)', '(65536,)', '(256, 1, 256)'], correcta: 0,
    explicacion: 'PyTorch ordena (lote, canales, alto, ancho). Una sola foto en gris es un lote de 1 con 1 canal.' },
  { tipo: 'opcion', enunciado: '¿Qué hace el filtro $\\frac{1}{9}$ por una matriz de unos de 3×3?',
    opciones: ['Desenfoca: cada píxel pasa a ser la media de sus nueve vecinos', 'Detecta bordes verticales', 'Aumenta el contraste', 'Oscurece la imagen a la novena parte'], correcta: 0,
    explicacion: 'Es el filtro de caja. Sus números suman 1, así que no cambia el brillo medio: solo lo reparte.' },
  { tipo: 'numerica', enunciado: 'Una capa densa conecta un dígito de 28×28 con 128 neuronas. ¿Cuántos números (pesos y sesgos) tiene?', respuesta: 100480, tolerancia: 0.0001,
    explicacion: '$784 \\cdot 128 + 128 = 100\\,480$, lo que imprime el bloque 1.' },
  { tipo: 'vf', enunciado: 'Un filtro cuyos números suman 0, como Sobel, da 0 sobre una zona de brillo uniforme.', correcta: true,
    explicacion: 'Si todos los píxeles valen $c$, la suma es $c$ por la suma de los números del filtro, que es 0. Solo responde a los cambios.' },
  { tipo: 'opcion', enunciado: 'El mapa de bordes de una foto tiene valores absurdos (ningún negativo, saltos enormes). La foto estaba en <code>uint8</code>. ¿Causa más probable?',
    opciones: ['Las restas de Sobel se desbordan en enteros sin signo; hay que pasar a <code>float</code>', 'El filtro es demasiado pequeño', 'Falta relleno', 'El paso es 1'], correcta: 0,
    explicacion: 'Un <code>uint8</code> no admite negativos: 3 − 5 da 254. Conviértela con <code>.astype(float)</code> antes de filtrar.' }
]);
