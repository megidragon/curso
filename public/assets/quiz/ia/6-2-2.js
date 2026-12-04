/* Banco de preguntas de la clase ia-6.2.2 · Modelos de lenguaje recurrentes */
Quiz.registrar('ia-6.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Un trozo de entrada es «quijote». ¿Cuál es su objetivo?',
    opciones: ['«uijote» seguido de la letra que venga después en el texto', '«quijote» otra vez', '«etojiuq»', 'Solo la letra que sigue a «quijote»'], correcta: 0,
    explicacion: 'El objetivo es la misma secuencia desplazada una letra: para cada posición, la letra que viene después.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const N = r.pick([50000, 100000, 200000, 300000]), L = r.pick([50, 100, 200]);
      const n = Math.floor((N - 1) / L);
      return { enunciado: 'Un texto de ' + N + ' caracteres se corta en trozos de ' + L + ' sin solaparse (cada trozo necesita una letra más para su último objetivo). ¿Cuántos trozos salen?',
        respuesta: n, explicacion: '$(' + N + ' - 1)/' + L + ' = ' + ((N - 1) / L).toFixed(2) + '$; parte entera: ' + n + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const T = r.pick([0.5, 2, 0.25, 4]);
      const e = [2 / T, 1 / T, 0].map(Math.exp), s = e[0] + e[1] + e[2];
      return { enunciado: 'Con logits $(2, 1, 0)$ y temperatura $T = ' + T + '$, ¿qué probabilidad recibe la primera opción? (Tres decimales.)',
        respuesta: e[0] / s, explicacion: 'Se dividen los logits entre ' + T + ' y se aplica la softmax: $p_1 = ' + (e[0] / s).toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Al generar con la LSTM, en cada paso hay que volver a darle todo el texto escrito hasta ese momento.', correcta: false,
    explicacion: 'Basta con la letra nueva y el estado que devolvió el paso anterior: el estado resume todo lo leído.' },
  { tipo: 'opcion', enunciado: '¿Qué efecto tiene bajar mucho la temperatura (por ejemplo, 0.2)?',
    opciones: ['Casi siempre sale la letra más probable: texto correcto pero repetitivo', 'Salen letras al azar uniforme', 'Cambia el orden de las letras más probables', 'El modelo se reentrena'], correcta: 0,
    explicacion: 'Dividir entre un número pequeño separa los logits; la softmax concentra la probabilidad en el mayor. En el bloque 9, con 0.2, todas las palabras existían pero el texto daba vueltas.' },
  { tipo: 'multiple', enunciado: 'Marca lo que observaste al entrenar la LSTM con el fragmento del <em>Quijote</em>.',
    opciones: ['Tras una pasada ya ponía espacios y minúsculas, pero casi no escribía palabras', 'Tras diez pasadas escribía palabras reales mezcladas con inventadas', 'Tras cincuenta pasadas mantenía un tema coherente durante un párrafo', 'La pérdida de validación casi dejó de bajar al final'], correctas: [0, 1, 3],
    explicacion: 'Primero la ortografía, luego las palabras; la coherencia a larga distancia no llegó, y la validación se estancó cerca de 1.495.' },
  { tipo: 'opcion', enunciado: '¿Por qué es difícil paralelizar una red recurrente a lo largo de un texto?',
    opciones: ['Porque el estado de cada posición se calcula a partir del de la anterior', 'Porque tiene demasiados parámetros', 'Porque usa la softmax', 'Porque solo funciona con caracteres'], correcta: 0,
    explicacion: 'Es el argumento de «Attention Is All You Need»: la naturaleza secuencial impide paralelizar dentro de cada ejemplo.' },
  { tipo: 'opcion', enunciado: 'Arrastras el estado de un trozo al siguiente y obtienes <code>Trying to backward through the graph a second time</code>. ¿Qué falta?',
    opciones: ['Cortar el estado con <code>detach()</code>', 'Llamar a <code>zero_grad()</code> dos veces', 'Subir la tasa de aprendizaje', 'Usar <code>batch_first=False</code>'], correcta: 0,
    explicacion: 'El estado arrastra el grafo del trozo anterior, ya liberado. <code>detach()</code> conserva los números y corta el grafo.' },
  { tipo: 'numerica', enunciado: 'La pérdida de validación del modelo es 1.495 nats. ¿Cuál es su perplejidad? (Dos decimales.)', respuesta: 4.459, tolerancia: 0.01,
    explicacion: '$e^{1.495} \\approx 4.46$: duda entre unas cuatro letras y media.' },
  { tipo: 'vf', enunciado: 'Dividir los logits entre una temperatura puede cambiar cuál es la letra más probable.', correcta: false,
    explicacion: 'Dividir entre un número positivo conserva el orden de los logits, y la softmax conserva el orden: la favorita sigue siéndolo.' },
  { tipo: 'opcion', enunciado: 'Con <code>batch_first=True</code>, ¿qué forma tiene la salida <code>z</code> de <code>nn.LSTM(32, 192)</code> para una entrada de forma (8, 100, 32)?',
    opciones: ['(8, 100, 192)', '(100, 8, 192)', '(1, 8, 192)', '(8, 192)'], correcta: 0,
    explicacion: 'La salida da el estado en cada posición: (lote, pasos, tamaño del estado). El (1, 8, 192) es <code>h_n</code>, el estado final, que se devuelve aparte.' }
]);
