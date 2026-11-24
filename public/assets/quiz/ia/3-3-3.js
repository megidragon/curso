/* Banco de preguntas de ia-3.3.3 · El autocodificador variacional (VAE) */
Quiz.registrar('ia-3.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué devuelve el codificador de un VAE para cada imagen?',
    opciones: ['Una media y una varianza (en la práctica, su logaritmo) por cada dimensión latente', 'Un único punto, como un autocodificador normal', 'La etiqueta del dígito', 'Una imagen reconstruida'], correcta: 0,
    explicacion: 'Cada imagen se codifica como una nube normal: su centro $\\mu$ y su anchura $\\sigma^2$ (la red da $\\log\\sigma^2$).' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const mu = r.pick([-1.5, -1, -0.5, 0.5, 1, 1.5, 2]), s = r.pick([0.5, 1, 2]), e = r.pick([-2, -1, -0.5, 0.5, 1, 2]);
      const z = mu + s * e;
      return { enunciado: 'Con $\\mu = ' + mu + '$, $\\sigma = ' + s + '$ y $\\varepsilon = ' + e + '$, ¿cuánto vale $z = \\mu + \\sigma\\varepsilon$?',
        respuesta: Math.abs(z) < 1e-12 ? 0 : z, tolAbs: 0.001, explicacion: '$' + mu + ' + ' + s + '\\cdot(' + e + ') = ' + z + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const mu = r.pick([0, 0.5, 1, 1.5, 2, -1]), s = r.pick([0.5, 1, 2]);
      const kl = 0.5 * (s * s + mu * mu - 1 - Math.log(s * s));
      return { enunciado: 'Calcula la divergencia KL de $\\mathcal{N}(' + mu + ', ' + s + '^2)$ frente a $\\mathcal{N}(0, 1)$, con $\\tfrac{1}{2}(\\sigma^2 + \\mu^2 - 1 - \\ln\\sigma^2)$.',
        respuesta: Math.abs(kl) < 1e-12 ? 0 : kl, tolAbs: 0.002, explicacion: '$\\tfrac{1}{2}(' + s * s + ' + ' + mu * mu + ' - 1 - \\ln ' + s * s + ') \\approx ' + (Math.round(kl * 10000) / 10000) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Para qué sirve el truco de la reparametrización?',
    opciones: ['Para que el gradiente pueda llegar a $\\mu$ y $\\sigma$ aunque el código se saque al azar', 'Para que el entrenamiento sea más rápido', 'Para que el espacio latente tenga 2 dimensiones', 'Para eliminar el término KL'], correcta: 0,
    explicacion: 'Muestrear no es derivable. Con $z = \\mu + \\sigma\\varepsilon$ el azar entra como un dato y $z$ es una suma y un producto que sí se pueden derivar.' },
  { tipo: 'vf', enunciado: 'La divergencia de Kullback-Leibler es simétrica: $D_{KL}(P\\|Q) = D_{KL}(Q\\|P)$ siempre.', correcta: false,
    explicacion: 'No lo es. Por ejemplo, entre una moneda justa y una trucada (0.9, 0.1) da unos 0.511 en un sentido y 0.368 en el otro.' },
  { tipo: 'vf', enunciado: 'La divergencia KL entre dos distribuciones nunca es negativa, y vale 0 solo si son iguales.', correcta: true,
    explicacion: 'Es una de sus propiedades básicas.' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace el término KL en la pérdida del VAE.',
    opciones: ['Empuja el centro de cada nube hacia el origen', 'Impide que las nubes se encojan a un punto', 'Mejora siempre la reconstrucción', 'Hace que el espacio latente se parezca a la normal estándar, de la que luego se muestrea'], correctas: [0, 1, 3],
    explicacion: 'El término $\\mu^2$ castiga alejarse; $-\\ln\\sigma^2$ castiga encogerse. A cambio, la reconstrucción empeora un poco (bloque 8).' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, ¿qué pasó al entrenar con $\\beta = 0$?',
    opciones: ['Reconstruyó algo mejor, pero la KL subió mucho y los códigos se alejaron del origen', 'No aprendió nada', 'Los códigos se apretaron todos en el origen', 'La reconstrucción empeoró mucho'], correcta: 0,
    explicacion: 'Sin KL se comporta como un autocodificador normal: reconstrucción 158.4, KL 39.87 y códigos hasta 17.7.' },
  { tipo: 'opcion', enunciado: '¿Cómo se generan dígitos nuevos con un VAE ya entrenado?',
    opciones: ['Se muestrea $\\mathbf{z}$ de la normal estándar y se pasa por el decodificador', 'Se pasa ruido por el codificador', 'Se interpolan dos imágenes de entrenamiento píxel a píxel', 'Se entrena de nuevo con otra semilla'], correcta: 0,
    explicacion: 'El codificador solo hace falta para entrenar. Para generar basta el decodificador y puntos de $\\mathcal{N}(\\mathbf{0}, \\mathbf{I})$.' },
  { tipo: 'numerica', enunciado: 'La red da <code>log_var</code> $= -2$. ¿Cuánto vale $\\sigma$?', respuesta: Math.exp(-1), tolerancia: 0.002,
    explicacion: '$\\sigma = e^{-2/2} = e^{-1} \\approx 0.3679$.' },
  { tipo: 'opcion', enunciado: '¿Por qué la red da $\\log\\sigma^2$ en lugar de $\\sigma^2$?',
    opciones: ['Porque una capa lineal puede dar cualquier número, y la varianza tiene que ser positiva', 'Porque el logaritmo hace la red más pequeña', 'Porque PyTorch no admite varianzas', 'Porque la KL no se puede calcular con $\\sigma^2$'], correcta: 0,
    explicacion: 'Cualquier número real es el logaritmo de algún número positivo: $e^{\\log\\sigma^2}$ siempre es positivo.' },
  { tipo: 'opcion', enunciado: '<code>binary_cross_entropy</code> lanza <code>all elements of input should be between 0 and 1</code>. ¿Qué falta probablemente?',
    opciones: ['Una sigmoide al final del decodificador', 'El término KL', 'Dividir el código entre 255', 'Llamar a <code>backward()</code>'], correcta: 0,
    explicacion: 'La entropía cruzada binaria espera probabilidades; la sigmoide lleva la salida al intervalo de 0 a 1.' }
]);
