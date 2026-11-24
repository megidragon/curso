/* Banco de preguntas de la clase ia-2.3.3 · Regularización en redes neuronales */
Quiz.registrar('ia-2.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Una red acierta el 100 % en entrenamiento y el 90 % en validación. ¿Qué indica sobre todo?',
    opciones: ['Sobreajuste: ha memorizado parte de los datos de entrenamiento', 'Que la tasa de aprendizaje es demasiado baja', 'Que la red es demasiado pequeña', 'Que los datos de validación están mal etiquetados'], correcta: 0,
    explicacion: 'La brecha de 10 puntos entre entrenamiento y validación es la señal del sobreajuste: la red se ajusta a detalles que no generalizan.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const p = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8]);
      return { enunciado: 'Con dropout invertido de $p = ' + p + '$, ¿por cuánto se multiplica una neurona que queda encendida?', respuesta: 1 / (1 - p),
        explicacion: 'Se divide entre $1 - p = ' + (1 - p).toFixed(2) + '$, es decir, se multiplica por $' + (1 / (1 - p)).toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Con dropout invertido, en la evaluación se usa la red entera y no se reescala nada.', correcta: true,
    explicacion: 'El reescalado por $1/(1-p)$ se hace al entrenar, así que en evaluación la capa es la identidad (así lo documenta también <code>torch.nn.Dropout</code>).' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.pick([1, 2, 4, 5, 10]), lam = r.pick([0.01, 0.02, 0.05]), lr = r.pick([0.1, 0.5, 1]);
      const n = w - lr * lam * w;
      return { enunciado: 'Un peso vale ' + w + ' y el gradiente de los datos es 0. Con decaimiento $\\lambda = ' + lam + '$ y tasa ' + lr + ', ¿cuánto vale tras un paso?', respuesta: n,
        explicacion: '$w \\leftarrow w - \\eta\\lambda w = ' + w + ' - ' + lr + ' \\cdot ' + lam + ' \\cdot ' + w + ' = ' + n.toFixed(4) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Pérdidas de validación: 0.60, 0.50, 0.45, 0.47, 0.48, 0.46, 0.49. Con paciencia 3, ¿en qué época se para?',
    opciones: ['En la 6', 'En la 3', 'En la 7', 'En la 4'], correcta: 0,
    explicacion: 'La mejor es la 3 (0.45). Las épocas 4, 5 y 6 no bajan de 0.45: a la tercera sin mejora (época 6) se para y se recuperan los pesos de la 3.' },
  { tipo: 'multiple', enunciado: '¿Qué transformaciones son un aumento de datos razonable para dígitos manuscritos?',
    opciones: ['Desplazar uno o dos píxeles', 'Girar unos pocos grados', 'Girar 180 grados', 'Reflejar de izquierda a derecha'], correctas: [0, 1],
    explicacion: 'Desplazar y girar poco conservan el dígito. Girar 180° convierte un 6 en un 9 y reflejar deja dígitos que no existen: cambian la etiqueta.' },
  { tipo: 'opcion', enunciado: 'En la clase, ¿qué técnica subió más el acierto de validación con 1000 imágenes?',
    opciones: ['El aumento de datos (0.949)', 'El dropout (0.913)', 'El decaimiento de pesos (0.910)', 'La parada temprana (0.903)'], correcta: 0,
    explicacion: 'Con tan pocos datos, lo que más ayuda es aportar variedad: el aumento llevó la validación de 0.904 a 0.949.' },
  { tipo: 'vf', enunciado: 'En el bloque 6, la pérdida de validación sube después de la época 9 aunque el acierto de validación se mantiene en torno al 90 %.', correcta: true,
    explicacion: 'La red se vuelve cada vez más segura de sus respuestas, también de las erróneas, y eso dispara la entropía cruzada aunque el número de aciertos casi no cambie.' },
  { tipo: 'opcion', enunciado: '¿Qué línea aplica dropout invertido a las activaciones <code>h</code>?',
    opciones: ['<code>h * (rng.random(h.shape) &gt;= p) / (1 - p)</code>', '<code>h * (rng.random(h.shape) &gt;= p) * (1 - p)</code>', '<code>h * p</code>', '<code>h[rng.random(h.shape) &lt; p] = 1</code>'], correcta: 0,
    explicacion: 'La máscara deja encendidas las neuronas con probabilidad $1-p$ y lo que queda se divide entre $1-p$ para conservar la media.' },
  { tipo: 'numerica', enunciado: 'Con 1000 imágenes y aumento de datos distinto en cada una de 60 épocas, ¿cuántas variantes distintas ve la red en total?', respuesta: 60000, tolerancia: 0.0001,
    explicacion: '$1000 \\times 60 = 60\\,000$ imágenes, todas ligeramente distintas.' }
]);
