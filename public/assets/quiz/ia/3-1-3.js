/* Banco de preguntas de la clase ia-3.1.3 · Redes muy profundas: VGG, ResNet y las conexiones residuales */
Quiz.registrar('ia-3.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué calcula un bloque residual?',
    opciones: ['$y = F(x) + x$', '$y = F(x) \\cdot x$', '$y = F(x)$', '$y = x - F(x)$'], correcta: 0,
    explicacion: 'La salida es la entrada más la corrección que calculan las capas del bloque.' },
  { tipo: 'vf', enunciado: 'Si una red de 56 capas tiene más error de entrenamiento que una de 20, el problema es el sobreajuste.', correcta: false,
    explicacion: 'El sobreajuste da poco error de entrenamiento. Más error de entrenamiento con más capas es la degradación: la red profunda se optimiza peor.' },
  { tipo: 'numerica', tolerancia: 0.02,
    generar: function (r) {
      const d = r.pick([0.3, 0.5, 0.6, 0.8]), L = r.pick([5, 10, 15, 20]);
      const v = Math.pow(d, L);
      return { enunciado: 'En un modelo de una variable, ' + L + ' capas planas tienen cada una derivada ' + d + '. ¿Qué factor multiplica al gradiente que llega a la primera? (Basta con tres cifras significativas.)',
        respuesta: v,
        explicacion: 'La regla de la cadena multiplica las derivadas: $' + d + '^{' + L + '} \\approx ' + v.toPrecision(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const c = r.pick([8, 16, 32, 64]), c2 = 2 * c;
      return { enunciado: 'Un bloque residual recibe ' + c + ' canales y devuelve ' + c2 + ' con paso 2. ¿Cuántos parámetros tiene su atajo <code>nn.Conv2d(' + c + ', ' + c2 + ', 1, stride=2)</code>?',
        respuesta: c2 * (c + 1),
        explicacion: '$C\'(Ck^2 + 1) = ' + c2 + '\\cdot(' + c + '\\cdot 1 + 1) = ' + (c2 * (c + 1)) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué el atajo deja pasar el gradiente?',
    opciones: ['La derivada de $F(x) + x$ es $F\'(x) + 1$: queda el 1 aunque $F\'$ sea diminuta', 'Porque el atajo tiene muchos pesos', 'Porque elimina la ReLU', 'Porque duplica la tasa de aprendizaje'], correcta: 0,
    explicacion: 'Al derivar la suma aparece el término 1, que transporta el gradiente de arriba sin multiplicarlo por números pequeños.' },
  { tipo: 'opcion', enunciado: '¿Qué red ganó ILSVRC en 2012?',
    opciones: ['AlexNet', 'VGG-16', 'ResNet', 'LeNet-5'], correcta: 0,
    explicacion: 'AlexNet, de Krizhevsky, Sutskever y Hinton, con un 15.3 % de error top-5. VGG compitió en 2014 y ResNet ganó en 2015.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de VGG según su artículo.',
    opciones: ['Usa solo filtros de 3×3', 'Tiene 16 o 19 capas con pesos', 'VGG-16 tiene unos 138 millones de parámetros', 'Usa conexiones residuales'], correctas: [0, 1, 2],
    explicacion: 'VGG es una red plana: las conexiones residuales llegaron con ResNet en 2015.' },
  { tipo: 'numerica', enunciado: 'En el bloque 6, la red plana sin normalización se queda con una pérdida de 2.303. ¿Cuántas clases tiene el problema si esa pérdida es $\\ln K$?', respuesta: 10, tolerancia: 0.001,
    explicacion: '$\\ln 10 \\approx 2.3026$: es la entropía cruzada de una red que da probabilidad $1/10$ a cada una de las 10 clases de CIFAR-10.' },
  { tipo: 'vf', enunciado: 'Si las capas de un bloque residual dan $F(x) = 0$, el bloque copia su entrada.', correcta: true,
    explicacion: '$y = 0 + x = x$. Por eso añadir bloques residuales no debería empeorar una red: en el peor caso, copian.' },
  { tipo: 'opcion', enunciado: 'Error: <code>The size of tensor a (16) must match the size of tensor b (32) at non-singleton dimension 3</code> dentro de un bloque residual. ¿Arreglo?',
    opciones: ['Usar como atajo una convolución de 1×1 con el paso y los canales de salida del bloque', 'Quitar la normalización por lotes', 'Cambiar la ReLU por una sigmoide', 'Bajar la tasa de aprendizaje'], correcta: 0,
    explicacion: 'La suma exige formas iguales. Si el bloque reduce el lado o cambia los canales, el atajo debe hacer lo mismo con una convolución de 1×1.' },
  { tipo: 'vf', enunciado: 'Según Wikipedia, todas las arquitecturas Transformer incluyen conexiones residuales.', correcta: true,
    explicacion: 'La idea de ResNet reaparece en los Transformers que estudiarás en la Fase 6.' },
  { tipo: 'opcion', enunciado: 'En el bloque 4, ¿qué diferencia hay entre la red plana y la residual?',
    opciones: ['Solo la suma del atajo; profundidad, parámetros, datos y semilla son los mismos', 'La residual tiene el doble de capas', 'La residual se entrena el doble de épocas', 'La plana no tiene normalización por lotes'], correcta: 0,
    explicacion: 'Las dos tienen 20 capas con pesos y 69 082 parámetros, y se entrenan igual: así la comparación es justa.' }
]);
