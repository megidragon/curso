/* Banco de preguntas de ia-3.4.3 · Entrenar un modelo de difusión pequeño */
Quiz.registrar('ia-3.4.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué aprende a predecir la red de un modelo de difusión como DDPM?',
    opciones: ['El ruido que se añadió a $x_0$ para obtener $x_t$', 'Si el dato es real o falso', 'El número de paso $t$', 'La etiqueta de la clase'], correcta: 0,
    explicacion: 'La red recibe $x_t$ y $t$ y devuelve su estimación de $\\varepsilon$. La pérdida es el error cuadrático medio con el ruido verdadero.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const e = [r.pick([1, 0.5, -0.5]), r.pick([0, -1, 0.5])], q = [r.pick([0.6, 0.2, -0.2]), r.pick([0.3, -0.5, 0])];
      const L = (Math.pow(e[0] - q[0], 2) + Math.pow(e[1] - q[1], 2)) / 2;
      return { enunciado: 'El ruido verdadero es $(' + e.join(', ') + ')$ y la red predice $(' + q.join(', ') + ')$. ¿Cuánto vale la pérdida (media de los cuadrados de las diferencias)?', respuesta: L,
        explicacion: 'Diferencias $' + (e[0] - q[0]).toFixed(1) + '$ y $' + (e[1] - q[1]).toFixed(1) + '$; media de sus cuadrados: $' + L.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const ab = r.pick([0.25, 0.36, 0.64]), x = r.pick([1, 1.2, 0.8]), e = r.pick([0.5, -0.5, 1]);
      const x0 = (x - Math.sqrt(1 - ab) * e) / Math.sqrt(ab);
      return { enunciado: 'Con $\\bar\\alpha_t = ' + ab + '$, $x_t = ' + x + '$ y $\\varepsilon_\\theta = ' + e + '$, despeja $\\hat x_0 = (x_t - \\sqrt{1-\\bar\\alpha_t}\\,\\varepsilon_\\theta)/\\sqrt{\\bar\\alpha_t}$.', respuesta: x0,
        explicacion: '$\\sqrt{' + ab + '} = ' + Math.sqrt(ab).toFixed(2) + '$ y $\\sqrt{' + (Math.round((1 - ab) * 100) / 100) + '} = ' + Math.sqrt(1 - ab).toFixed(2) + '$: $\\hat x_0 = ' + x0.toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué se le da a la red el paso $t$ codificado con senos y cosenos?',
    opciones: ['Para que sepa cuánto ruido hay que quitar, con un vector en el que pasos cercanos se parecen', 'Para añadir más ruido a la entrada', 'Porque PyTorch no acepta enteros', 'Para que la red sea más pequeña'], correcta: 0,
    explicacion: 'La misma red sirve para todos los pasos; necesita saber en cuál está. La codificación da valores entre −1 y 1 a varias frecuencias.' },
  { tipo: 'opcion', enunciado: '¿Qué caracteriza a una red en U?',
    opciones: ['Un camino que reduce la imagen, otro que la devuelve a su tamaño y atajos que concatenan ambos', 'Solo capas lineales', 'Una salida con una única probabilidad', 'Dos redes que compiten'], correcta: 0,
    explicacion: 'Bajada, subida simétrica y atajos. Su salida tiene el tamaño de la entrada, como necesita un predictor de ruido.' },
  { tipo: 'opcion', enunciado: 'En el paso de muestreo de DDPM, ¿qué se hace en el último paso ($t = 1$)?',
    opciones: ['Se resta el ruido previsto y no se añade ruido nuevo', 'Se añade el doble de ruido', 'Se vuelve a empezar desde $x_T$', 'Se aplica la fórmula de salto hacia delante'], correcta: 0,
    explicacion: 'En $t = 1$ se toma $z = 0$: el resultado es $x_0$ y no quedan pasos para quitar ruido nuevo.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de DDIM.',
    opciones: ['Usa la misma red entrenada que DDPM', 'Permite generar con muchos menos pasos', 'Con 2 pasos dio un resultado inservible en el bloque 7', 'Necesita un entrenamiento distinto'], correctas: [0, 1, 2],
    explicacion: 'Solo cambia el bucle de generación. Con pocos pasos, dividir por un $\\sqrt{\\bar\\alpha}$ diminuto amplifica los errores.' },
  { tipo: 'numerica', enunciado: 'Una red en U con dos niveles de bajada (cada uno divide el lado por 2, redondeando hacia abajo) recibe una imagen de 10×10. ¿De qué lado es el mapa más pequeño?', respuesta: 2, tolerancia: 0.001,
    explicacion: '10 → 5 → 2. Al subir, 2 → 4, que no encaja con el atajo de 5: habría error de tamaños.' },
  { tipo: 'opcion', enunciado: 'En el bloque 7, ¿cuál fue la distancia media al punto real más cercano con 10 pasos de DDIM?',
    opciones: ['0.095', '3.191', '0.009', '0.397'], correcta: 0,
    explicacion: '3.191 es con 2 pasos, 0.009 son puntos reales nuevos y 0.397 el ruido de partida.' },
  { tipo: 'vf', enunciado: 'Un predictor de ruido perfecto entrenado con 60 puntos generaría puntos nuevos entre ellos.', correcta: false,
    explicacion: 'El lab 1 lo muestra: el predictor ideal solo sabe llevar el ruido hasta los datos de entrenamiento. Las redes reales, al ser imperfectas, generalizan.' }
]);
