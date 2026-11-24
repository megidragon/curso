/* Banco de preguntas de ia-3.4.1 · Redes generativas antagónicas (GAN) */
Quiz.registrar('ia-3.4.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué recibe y qué devuelve el generador de una GAN?',
    opciones: ['Recibe ruido aleatorio y devuelve un dato falso', 'Recibe un dato y devuelve la probabilidad de que sea real', 'Recibe un dato real y devuelve su etiqueta', 'Recibe dos datos y devuelve su distancia'], correcta: 0,
    explicacion: 'El generador es el falsificador: convierte un vector de ruido $z$ en un dato $G(z)$. Lo de devolver una probabilidad es el trabajo del discriminador.' },
  { tipo: 'vf', enunciado: 'El generador ve directamente los datos reales durante el entrenamiento.', correcta: false,
    explicacion: 'Solo los ve el discriminador. El generador aprende únicamente a través del gradiente que le llega cruzando el discriminador.' },
  { tipo: 'numerica', enunciado: 'El discriminador óptimo para un generador fijo vale $D^* = p_\\text{datos}/(p_\\text{datos} + p_g)$. Si en un punto $p_\\text{datos} = 0.3$ y $p_g = 0.1$, ¿cuánto vale $D^*$?', respuesta: 0.75, tolerancia: 0.01,
    explicacion: '$0.3/(0.3 + 0.1) = 0.75$.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const a = r.pick([0.6, 0.7, 0.8, 0.9]), b = r.pick([0.1, 0.2, 0.3, 0.4]);
      const v = Math.log(a) + Math.log(1 - b);
      return { enunciado: 'El discriminador da ' + a + ' a un dato real y ' + b + ' a uno falso. Calcula $V = \\log D(x) + \\log(1 - D(G(z)))$ (logaritmo natural).', respuesta: v,
        explicacion: '$\\log ' + a + ' + \\log ' + (Math.round((1 - b) * 10) / 10) + ' = ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const d = r.pick([0.05, 0.1, 0.2, 0.25, 0.4]);
      return { enunciado: 'Si $D(G(z)) = ' + d + '$, ¿cuántas veces mayor (en valor absoluto) es la derivada respecto al logit de la pérdida $-\\log D$ que la de $\\log(1 - D)$?', respuesta: (1 - d) / d,
        explicacion: 'Las derivadas son $-(1 - D)$ y $-D$. El cociente es $(1 - ' + d + ')/' + d + ' = ' + ((1 - d) / d).toFixed(2) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué en el turno del discriminador se escribe <code>D(G(z).detach())</code>?',
    opciones: ['Para que el paso del discriminador no deje gradientes en los pesos del generador', 'Para que el generador vaya más rápido', 'Porque <code>D</code> no acepta tensores con gradiente', 'Para convertir el tensor en un array de NumPy'], correcta: 0,
    explicacion: '<code>.detach()</code> desconecta los falsos del grafo: la retropropagación se detiene ahí y solo aprende el discriminador.' },
  { tipo: 'multiple', enunciado: 'Marca los síntomas o causas que corresponden al colapso de modos.',
    opciones: ['El generador produce muy poca variedad', 'Entrenar el generador muchos pasos sin actualizar el discriminador lo favorece', 'Es imposible si la pérdida del discriminador está cerca de 1.386', 'En el bloque 7, con 10 pasos de G por paso de D, solo 1 de 8 grupos recibió puntos'], correctas: [0, 1, 3],
    explicacion: 'El colapso es falta de variedad y lo favorece un discriminador rezagado. Las pérdidas no lo descartan: pueden parecer normales mientras el generador se queda en un solo modo.' },
  { tipo: 'vf', enunciado: 'En una GAN, que la pérdida del generador no baje durante el entrenamiento significa que no está aprendiendo.', correcta: false,
    explicacion: 'La pérdida mide quién gana el juego, no la calidad. En el bloque 5 se queda cerca de $\\log 2$ mientras los falsos forman un anillo casi perfecto.' },
  { tipo: 'opcion', enunciado: 'Según las pautas DCGAN, ¿qué activación usa la capa de salida del generador de imágenes?',
    opciones: ['Tangente hiperbólica', 'Sigmoide', 'LeakyReLU', 'Softmax'], correcta: 0,
    explicacion: 'La tangente hiperbólica devuelve valores en $[-1, 1]$, el rango al que se escalan los píxeles. LeakyReLU es para el discriminador.' },
  { tipo: 'opcion', enunciado: '¿Por qué el generador minimiza $-\\log D(G(z))$ en lugar de $\\log(1 - D(G(z)))$?',
    opciones: ['Porque al principio, con $D(G(z))$ cerca de 0, la original casi no tiene pendiente y la alternativa sí', 'Porque la alternativa tiene otro punto de equilibrio mejor', 'Porque $\\log(1 - D)$ no se puede derivar', 'Porque así el discriminador aprende más rápido'], correcta: 0,
    explicacion: 'El artículo original lo explica: la original se satura al principio; la alternativa lleva al mismo punto fijo pero con gradientes más fuertes.' }
]);
