/* Banco de preguntas de la clase ia-6.2.1 · Un modelo de lenguaje con una red neuronal */
Quiz.registrar('ia-6.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿En qué orden trabaja el modelo de Bengio para predecir el siguiente símbolo?',
    opciones: ['Buscar los <em>embeddings</em> del contexto, pegarlos, capa oculta con tanh, salida y softmax', 'Softmax, capa oculta, <em>embeddings</em> y tabla de n-gramas', 'Contar pares de símbolos y normalizar cada fila', 'Capa oculta, <em>embeddings</em>, softmax y pegado'], correcta: 0,
    explicacion: 'Primero la tabla C convierte cada símbolo del contexto en un vector; los vectores se pegan, pasan por la capa $\\tanh$ y la capa de salida da una puntuación por símbolo, que la softmax convierte en probabilidades.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const ec = r.pick([1.2, 1.5, 1.8, 2.1, 2.4, 2.7]);
      return { enunciado: 'Un modelo tiene una entropía cruzada media de ' + ec + ' nats en validación. ¿Cuál es su perplejidad? (Dos decimales.)',
        respuesta: Math.exp(ec), tolerancia: 0.01,
        explicacion: 'Perplejidad $= e^{' + ec + '} \\approx ' + Math.exp(ec).toFixed(2) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const V = r.pick([27, 30, 44, 60]), n = r.pick([2, 3, 4]), m = r.pick([5, 10, 16]), h = r.pick([32, 64, 100]);
      const t = V * m + n * m * h + h + h * V + V;
      return { enunciado: '¿Cuántos parámetros tiene el modelo de Bengio sin conexiones directas con $V = ' + V + '$, ventana $n = ' + n + '$, $m = ' + m + '$ y $h = ' + h + '$?',
        respuesta: t,
        explicacion: 'Tabla: $' + V + '\\cdot ' + m + ' = ' + V * m + '$. Capa oculta: $' + n + '\\cdot ' + m + '\\cdot ' + h + ' + ' + h + ' = ' + (n * m * h + h) + '$. Salida: $' + h + '\\cdot ' + V + ' + ' + V + ' = ' + (h * V + V) + '$. Total: ' + t + '.' };
    } },
  { tipo: 'vf', enunciado: 'En el modelo de Bengio, cada posición de la ventana tiene su propia tabla de <em>embeddings</em>.', correcta: false,
    explicacion: 'La tabla C se comparte entre todas las posiciones del contexto: la misma letra tiene el mismo vector esté donde esté.' },
  { tipo: 'numerica', enunciado: 'Una red recién creada reparte la probabilidad casi por igual entre 44 símbolos. ¿Qué pérdida inicial esperas? (Tres decimales.)', respuesta: 3.784, tolerancia: 0.003,
    explicacion: '$-\\ln(1/44) = \\ln 44 \\approx 3.784$. El bloque 4 dio 3.7603.' },
  { tipo: 'opcion', enunciado: '¿Por qué da la red una probabilidad razonable a un contexto de tres letras que nunca vio?',
    opciones: ['Porque sus letras tienen vectores aprendidos en otros contextos y la red es una función suave de ellos', 'Porque memoriza todos los contextos posibles', 'Porque usa el suavizado de Laplace', 'Porque la softmax da siempre lo mismo'], correcta: 0,
    explicacion: 'Es el argumento del artículo: símbolos parecidos tienen vectores parecidos y un cambio pequeño en los vectores produce un cambio pequeño en la probabilidad.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el tamaño de los modelos al alargar la ventana $n$.',
    opciones: ['La tabla de n-gramas crece como $V^{n+1}$', 'En la red solo crecen los pesos de la capa oculta', 'La tabla C de la red crece con $n$', 'Los parámetros de la red crecen de forma lineal con $n$'], correctas: [0, 1, 3],
    explicacion: 'La red recibe $n\\cdot m$ números, así que solo $H$ crece, y de forma lineal. La tabla C es la misma para cualquier ventana.' },
  { tipo: 'vf', enunciado: 'Si mides la entropía cruzada en bits, la perplejidad es $2$ elevado a ella; si la mides en nats, es $e$ elevado a ella, y las dos dan el mismo número.', correcta: true,
    explicacion: 'Solo cambia la base del logaritmo; $2^{H/\\ln 2} = e^{H}$.' },
  { tipo: 'opcion', enunciado: 'Con ventana 1, la red del bloque 9 tuvo perplejidad 10.35 y el bigrama 10.37. ¿Por qué casi lo mismo?',
    opciones: ['Con una sola letra de contexto los 44 contextos se ven muchas veces: no hay nada nuevo a lo que generalizar', 'Porque la red no se entrenó', 'Porque la red con ventana 1 tiene más parámetros que la tabla', 'Porque el bigrama usa la misma tabla C'], correcta: 0,
    explicacion: 'La ventaja de la red aparece cuando hay más contextos posibles que ejemplos; con 44 contextos, la tabla ya tiene datos de sobra.' },
  { tipo: 'opcion', enunciado: 'Pasas <code>torch.tensor([[0.0, 5.0, 3.0]])</code> a un <code>nn.Embedding</code>. ¿Qué ocurre?',
    opciones: ['Un error: los índices deben ser enteros (<code>Long</code> o <code>Int</code>)', 'Redondea a los enteros más cercanos', 'Devuelve una mezcla de las filas 0, 5 y 3', 'Devuelve ceros'], correcta: 0,
    explicacion: 'Lo viste en el bloque 10: la tabla solo acepta índices enteros.' },
  { tipo: 'opcion', enunciado: '¿Qué pasó con los <em>embeddings</em> de las letras al entrenar con nombres de municipios?',
    opciones: ['Las vocales tendieron a agruparse, aunque nadie le dijo a la red qué es una vocal', 'Quedaron en el orden del alfabeto', 'Todas acabaron en el mismo punto', 'No cambiaron respecto a los valores iniciales'], correcta: 0,
    explicacion: 'La red da vectores parecidos a letras con papeles parecidos; en el bloque 8, «a» tuvo similitud positiva con «e» y «o» y negativa con «t» y «r».' }
]);
