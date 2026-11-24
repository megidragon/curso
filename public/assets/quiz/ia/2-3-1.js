/* Banco de preguntas de la clase ia-2.3.1 · Optimizadores: de SGD a Adam */
Quiz.registrar('ia-2.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué problema resuelve sobre todo el momento en un valle largo y estrecho?',
    opciones: ['El zigzag de pared a pared y el avance lento por el fondo', 'Que el gradiente no se pueda calcular', 'Que la red tenga demasiados pesos', 'Que los datos no estén normalizados'], correcta: 0,
    explicacion: 'Los gradientes que cambian de signo (las paredes) se compensan en la velocidad acumulada y los que mantienen el signo (el fondo) se suman: menos rebote y más avance.' },
  { tipo: 'vf', enunciado: 'En el primer paso, el descenso con momento ($v_1 = g_1$) da exactamente el mismo paso que el descenso simple con la misma tasa.', correcta: true,
    explicacion: 'Como $v_0 = 0$, $v_1 = \\beta \\cdot 0 + g_1 = g_1$ y el paso es $\\eta g_1$, igual que en SGD. La diferencia aparece a partir del segundo paso.' },
  { tipo: 'numerica', enunciado: 'Media móvil exponencial con $\\beta = 0.9$ y $m_0 = 0$: los datos son 10 y 12. ¿Cuánto vale $m_2$ sin corregir?', respuesta: 2.1, tolerancia: 0.001,
    explicacion: '$m_1 = 0.1 \\cdot 10 = 1$; $m_2 = 0.9 \\cdot 1 + 0.1 \\cdot 12 = 2.1$. Sin corregir queda muy por debajo de los datos porque arrastra el cero inicial.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const b = r.pick([0.5, 0.8, 0.9]), a = r.int(2, 9), c = r.int(2, 9);
      const m1 = (1 - b) * a, m2 = b * m1 + (1 - b) * c, h = m2 / (1 - b * b);
      return { enunciado: 'Con $\\beta = ' + b + '$, $m_0 = 0$ y los datos ' + a + ' y ' + c + ', calcula la media móvil exponencial <strong>corregida</strong> $\\hat m_2 = m_2/(1-\\beta^2)$.', respuesta: h,
        explicacion: '$m_1 = ' + (1 - b).toFixed(1) + ' \\cdot ' + a + ' = ' + m1.toFixed(3) + '$; $m_2 = ' + b + ' \\cdot ' + m1.toFixed(3) + ' + ' + (1 - b).toFixed(1) + ' \\cdot ' + c + ' = ' + m2.toFixed(3) + '$; dividiendo entre $1 - ' + b + '^2 = ' + (1 - b * b).toFixed(2) + '$ sale $' + h.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const lr = r.pick([0.001, 0.01, 0.1]), g = r.pick([-300, -2, 0.05, 7, 1000]);
      const paso = lr * (g > 0 ? 1 : -1);
      return { enunciado: 'En el <strong>primer</strong> paso de Adam, un peso tiene gradiente $g_1 = ' + g + '$ y la tasa es $\\eta = ' + lr + '$. ¿Cuánto vale el cambio $\\eta\\,\\hat m_1/(\\sqrt{\\hat v_1}+\\varepsilon)$ que se resta al peso? ($\\varepsilon$ despreciable; respeta el signo.)', respuesta: paso,
        explicacion: 'En el paso 1, $\\hat m_1 = g_1$ y $\\hat v_1 = g_1^2$, así que $\\hat m_1/\\sqrt{\\hat v_1} = g_1/|g_1| = ' + (g > 0 ? '1' : '-1') + '$. El cambio es $' + paso + '$, sin importar el tamaño del gradiente.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué hace RMSProp con el gradiente de cada peso?',
    opciones: ['Lo divide entre la raíz de la media reciente de sus cuadrados', 'Lo multiplica por la velocidad acumulada', 'Lo recorta si supera un umbral', 'Lo sustituye por su signo y nada más'], correcta: 0,
    explicacion: 'RMSProp guarda $s$, media móvil de $g^2$, y da el paso $\\eta\\, g/(\\sqrt{s}+\\varepsilon)$: un tamaño de paso a medida para cada peso.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre Adam.',
    opciones: ['Combina una media móvil de los gradientes con otra de sus cuadrados', 'Corrige el sesgo de esas medias dividiendo entre $1-\\beta^t$', 'Su artículo propone $\\beta_1 = 0.9$ y $\\beta_2 = 0.999$ por defecto', 'Necesita que el contador de pasos empiece en $t = 0$'], correctas: [0, 1, 2],
    explicacion: 'Adam usa $m$ (gradientes) y $v$ (cuadrados), los corrige con $1-\\beta^t$ y el artículo de Kingma y Ba recomienda 0.9 y 0.999. El contador empieza en 1: con $t = 0$ se dividiría entre cero.' },
  { tipo: 'numerica', enunciado: 'Con 20 000 imágenes y minilotes de 64, ¿cuántos pasos de optimización hay en una época, contando el último lote incompleto?', respuesta: 313, tolerancia: 0.0001,
    explicacion: '$20\\,000/64 = 312.5$: 312 lotes completos y uno de 32 imágenes, 313 pasos.' },
  { tipo: 'opcion', enunciado: 'En el bloque 6, ¿por qué RMSProp termina a 0.179 del mínimo aunque llega pronto cerca de él?',
    opciones: ['Sus pasos tienen un tamaño parecido a $\\eta$ aunque el gradiente sea pequeño, así que tiembla alrededor del mínimo', 'Porque diverge', 'Porque el gradiente en el mínimo no existe', 'Porque olvida corregir el sesgo'], correcta: 0,
    explicacion: 'Al dividir entre la raíz de la media de $g^2$, cerca del mínimo el cociente $g/\\sqrt{s}$ no se hace pequeño y el paso sigue siendo del orden de $\\eta$. Por eso conviene bajar la tasa al final.' },
  { tipo: 'numerica', enunciado: 'Con momento $\\beta = 0.9$, si el gradiente de un peso vale siempre 2, ¿hacia qué valor tiende la velocidad $v$ (con $v_t = \\beta v_{t-1} + g$)?', respuesta: 20, tolerancia: 0.001,
    explicacion: 'En equilibrio $v = 0.9 v + 2$, así que $0.1 v = 2$ y $v = 20$: diez veces el gradiente.' }
]);
