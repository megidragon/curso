/* Banco de preguntas de la clase ia-3.1.4 · Aprendizaje por transferencia */
Quiz.registrar('ia-3.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es el aprendizaje por transferencia?',
    opciones: ['Reutilizar lo aprendido en una tarea para mejorar otra relacionada', 'Copiar los datos de entrenamiento de otra persona', 'Entrenar dos redes a la vez', 'Pasar una red de la CPU a la GPU'], correcta: 0,
    explicacion: 'Por ejemplo, una red que aprendió a ver con ImageNet se reutiliza para distinguir gatos de perros con pocas fotos.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const n = r.pick([2, 3, 5, 10, 37, 100]);
      return { enunciado: 'Cambias la última capa de una ResNet-18 por <code>nn.Linear(512, ' + n + ')</code>. ¿Cuántos parámetros tiene esa capa?', respuesta: 512 * n + n,
        explicacion: '$512\\cdot' + n + ' + ' + n + ' = ' + (512 * n + n) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const canales = [['rojo', 0.485, 0.229], ['verde', 0.456, 0.224], ['azul', 0.406, 0.225]];
      const c = r.pick(canales), x = r.pick([0, 0.1, 0.3, 0.5, 0.8, 1]);
      const v = (x - c[1]) / c[2];
      return { enunciado: 'Un píxel del canal ' + c[0] + ' vale ' + x + ' en $[0, 1]$. ¿Cuánto vale tras la normalización de ImageNet (media ' + c[1] + ', desviación ' + c[2] + ')?',
        respuesta: Math.abs(v) < 1e-12 ? 0 : v,
        explicacion: '$(' + x + ' - ' + c[1] + ')/' + c[2] + ' \\approx ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Tras <code>p.requires_grad = False</code>, el optimizador no cambia el parámetro <code>p</code>.', correcta: true,
    explicacion: '<code>backward()</code> no le calcula gradiente, así que no hay nada con lo que moverlo. Así se congela una red.' },
  { tipo: 'opcion', enunciado: 'Según la guía de CS231n, tienes pocas fotos y se parecen a las de ImageNet. ¿Qué haces?',
    opciones: ['Entrenar un clasificador lineal sobre las características de la red congelada', 'Ajuste fino de toda la red con tasa alta', 'Entrenar desde cero una red grande', 'Usar la red sin cambiar nada'], correcta: 0,
    explicacion: 'Con pocos datos, el ajuste fino probablemente sobreajustaría; las características de la red ya son buenas para fotos parecidas.' },
  { tipo: 'multiple', enunciado: 'Marca lo que dice la documentación de la ResNet-18 preentrenada de <code>torchvision</code>.',
    opciones: ['Tiene 11 689 512 parámetros', 'Su archivo de pesos ocupa 44.7 MB', 'Se normaliza con medias (0.485, 0.456, 0.406)', 'Acierta el 99 % en ImageNet en la primera opción'], correctas: [0, 1, 2],
    explicacion: 'Su acierto en la primera opción es 69.758 %, y 89.078 % entre las cinco primeras.' },
  { tipo: 'opcion', enunciado: 'Error: <code>mat1 and mat2 shapes cannot be multiplied (1x512 and 1000x2)</code> tras cambiar <code>fc</code>. ¿Arreglo?',
    opciones: ['<code>nn.Linear(512, 2)</code>', '<code>nn.Linear(1000, 512)</code>', 'Redimensionar las fotos a 1000×1000', 'Llamar a <code>red.eval()</code>'], correcta: 0,
    explicacion: 'A <code>fc</code> llegan 512 números (<code>red.fc.in_features</code>); 1000 eran sus salidas originales.' },
  { tipo: 'vf', enunciado: 'En el bloque 7, el ajuste fino de toda la red mejoró el acierto respecto a entrenar solo la cabeza.', correcta: false,
    explicacion: 'Bajó de 0.885 a 0.800. Con 200 fotos parecidas a ImageNet, la cabeza sola fue mejor, como anticipa la guía de CS231n.' },
  { tipo: 'opcion', enunciado: '¿Por qué se pueden calcular las características una sola vez y reutilizarlas en todos los pasos?',
    opciones: ['Porque la red está congelada y las fotos no cambian: la salida es siempre la misma', 'Porque PyTorch las guarda solo', 'Porque la cabeza no tiene pesos', 'Porque la red está en modo entrenamiento'], correcta: 0,
    explicacion: 'Si los pesos de la red y las fotos no cambian, sus 512 números tampoco. Con aumento de datos o ajuste fino ya no vale.' },
  { tipo: 'opcion', enunciado: '¿Qué aumento de datos es mala idea para fotos de dígitos escritos a mano?',
    opciones: ['Girar 180 grados', 'Desplazar un píxel', 'Cambiar un poco el brillo', 'Añadir un poco de ruido'], correcta: 0,
    explicacion: 'Un 6 girado 180 grados parece un 9: el aumento cambiaría la etiqueta.' },
  { tipo: 'vf', enunciado: 'Según Yosinski y otros (2014), las primeras capas de las redes entrenadas con fotos naturales aprenden rasgos generales, como filtros de bordes y manchas de color.', correcta: true,
    explicacion: 'Por eso esas capas se pueden reutilizar en casi cualquier problema de imágenes; las últimas son más específicas.' },
  { tipo: 'numerica', enunciado: 'En el bloque 8, la red desde cero acertó 0.885 en entrenamiento y 0.585 en prueba. ¿Cuántos puntos (en tanto por uno) mide la brecha?', respuesta: 0.3, tolerancia: 0.01,
    explicacion: '$0.885 - 0.585 = 0.3$: una brecha de sobreajuste enorme, propia de entrenar muchos parámetros con 200 fotos.' }
]);
