/* Banco de preguntas — 2.4.3 Introducción al caos determinista */
Quiz.registrar('2.4.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la dimensión mínima del espacio fase de un flujo autónomo $\\dot{\\mathbf x}=\\mathbf F(\\mathbf x)$ para que pueda ser caótico?',
    opciones: ['3', '1', '2', '4'],
    correcta: 0, mezclar: false,
    explicacion: 'En el plano, el teorema de Poincaré-Bendixson garantiza que las trayectorias acotadas tienden a puntos fijos o ciclos límite: no cabe el caos. Con tres dimensiones las trayectorias pueden «cruzarse por encima» y plegarse (Lorenz, péndulo forzado). Los mapas, en cambio, pueden ser caóticos ya en una dimensión.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.002,
    generar: function (r) {
      const rr = r.pick([1.5, 1.8, 2.2, 2.5, 2.75, 2.9]);
      return {
        enunciado: 'Para el mapa logístico $x_{n+1}=rx_n(1-x_n)$ con $r=' + rr + '$, ¿en qué valor se estabiliza la población?',
        respuesta: 1 - 1 / rr,
        explicacion: 'El punto fijo no trivial es $x^*=1-1/r=' + (1 - 1 / rr).toFixed(4) + '$, estable porque $|f\'(x^*)|=|2-r|=' + Math.abs(2 - rr).toFixed(2) + '\\lt1$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un sistema caótico determinista no tiene solución única para unas condiciones iniciales dadas; por eso no se puede predecir.',
    correcta: false,
    explicacion: 'La solución existe y es única (las ecuaciones son suaves). Lo que impide la predicción es que cualquier incertidumbre inicial crece exponencialmente, $|\\delta|\\sim|\\delta_0|\\e^{\\lambda t}$, y en la práctica las condiciones iniciales nunca se conocen con precisión infinita.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'La órbita de periodo 2 del mapa logístico se desestabiliza (y nace la de periodo 4) en $r_2$. Calcula $r_2$.',
    respuesta: 1 + Math.sqrt(6),
    explicacion: 'El multiplicador de la órbita de periodo 2 es $\\mu_2=-r^2+2r+4$; vale $-1$ cuando $r^2-2r-5=0$, es decir, $r_2=1+\\sqrt6\\approx3.4495$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué afirma la universalidad de Feigenbaum?',
    opciones: ['Que el cociente entre intervalos sucesivos de duplicación de periodo tiende a $\\delta=4.6692\\ldots$ para toda una clase de mapas con máximo cuadrático, no solo el logístico', 'Que todos los sistemas caóticos tienen el mismo exponente de Lyapunov', 'Que el caos aparece siempre en $r=3.5699$', 'Que la dimensión de todo atractor extraño es 2.06'],
    correcta: 0,
    explicacion: '$\\delta$ y $\\alpha$ dependen solo del orden del máximo del mapa (cuadrático), no de su forma concreta, y se han medido en experimentos de convección, circuitos y láseres. El valor $r_\\infty=3.5699$ sí es propio del mapa logístico.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const lam = r.pick([0.5, 0.9, 1.2, 2.0]), e0 = r.pick([6, 8, 9, 10, 12]);
      const t = e0 * Math.LN10 / lam;
      return {
        enunciado: 'Un sistema caótico tiene exponente de Lyapunov $\\lambda=' + lam + '$ por unidad de tiempo. Si el error inicial es $10^{-' + e0 + '}$ y la predicción deja de servir cuando el error llega a 1, ¿cuánto dura el horizonte de predicción?',
        respuesta: t,
        explicacion: '$t=\\lambda^{-1}\\ln(\\Delta/\\delta_0)=\\ln(10^{' + e0 + '})/' + lam + '=' + e0 + '\\cdot2.3026/' + lam + '\\approx' + t.toFixed(2) + '$ unidades de tiempo. Depende solo logarítmicamente de la precisión inicial.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre el sistema de Lorenz con $\\sigma=10$, $\\beta=8/3$, $\\rho=28$.',
    opciones: ['La divergencia del flujo es $-(\\sigma+1+\\beta)$, negativa y constante', 'Los puntos fijos $C_\\pm$ son inestables (están por encima de $\\rho_H\\approx24.74$)', 'La suma de sus exponentes de Lyapunov es cero, porque conserva el volumen', 'Su atractor tiene dimensión fraccionaria, algo mayor que 2'],
    correctas: [0, 1, 3],
    explicacion: 'Es disipativo: $\\nabla\\cdot\\mathbf F=-41/3$, y la suma de los exponentes ($0.906+0-14.572$) es precisamente $-13.67$, no cero. $C_\\pm$ se desestabilizan en la bifurcación de Hopf en $\\rho_H=24.74$. La dimensión de Kaplan-Yorke es $\\approx2.06$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Un sistema hamiltoniano no puede tener atractores, pero sí puede ser caótico.',
    correcta: true,
    explicacion: 'El teorema de Liouville (volumen del espacio fase conservado) impide que un conjunto de condiciones iniciales se concentre en un atractor. Pero puede estirarse y plegarse conservando el volumen: el péndulo doble y el problema de tres cuerpos son caóticos.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la sección estroboscópica de Poincaré de un péndulo forzado aparecen exactamente 4 puntos que se repiten. ¿Qué tipo de movimiento es?',
    opciones: ['Periódico, con periodo 4 veces el de la fuerza', 'Cuasiperiódico', 'Caótico', 'Periódico, con el mismo periodo que la fuerza'],
    correcta: 0,
    explicacion: 'Cada punto es el estado en $t=nT_F$; si se repite cada 4 fotografías, el movimiento tiene periodo $4T_F$. Una curva cerrada indicaría cuasiperiodicidad, y una nube fractal, caos.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el multiplicador $\\mu_2=(f\\circ f)\'(x_+)$ de la órbita de periodo 2 del mapa logístico en función de <code>r</code>.',
    respuesta: '-r^2+2*r+4', variables: ['r'], dominio: { r: [3, 3.6] },
    explicacion: '$\\mu_2=f\'(x_+)f\'(x_-)=r^2(1-2x_+)(1-2x_-)$, y usando $x_++x_-=(r+1)/r$, $x_+x_-=(r+1)/r^2$ se obtiene $-r^2+2r+4$. Vale $1$ en $r=3$ y $-1$ en $r=1+\\sqrt6$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.002,
    enunciado: '¿Cuánto vale exactamente el exponente de Lyapunov del mapa logístico con $r=4$?',
    respuesta: Math.LN2,
    explicacion: 'Con $x=\\sin^2(\\pi\\theta/2)$ el mapa se convierte en el mapa tienda, de pendiente $\\pm2$: $\\lambda=\\ln2\\approx0.693$ (un bit de información perdido por iteración).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.002,
    generar: function (r) {
      const sg = r.pick([10, 12, 16]), bt = r.pick([8 / 3, 2, 3]), rh = r.pick([28, 30, 35, 45]);
      const c = Math.sqrt(bt * (rh - 1));
      const btxt = Math.abs(bt - 8 / 3) < 1e-9 ? '8/3' : String(bt);
      return {
        enunciado: 'En el sistema de Lorenz con $\\sigma=' + sg + '$, $\\beta=' + btxt + '$, $\\rho=' + rh + '$, ¿cuánto vale la coordenada $x$ del punto fijo $C_+$?',
        respuesta: c,
        explicacion: 'De $\\dot y=0$ con $y=x$: $z=\\rho-1$; de $\\dot z=0$: $x^2=\\beta z=\\beta(\\rho-1)$. Luego $x=\\sqrt{' + btxt + '\\cdot' + (rh - 1) + '}\\approx' + c.toFixed(3) + '$ (no depende de $\\sigma$).'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.002,
    enunciado: 'Un atractor de un flujo tridimensional tiene exponentes de Lyapunov $0.4$, $0$ y $-2.0$. Calcula su dimensión de Kaplan-Yorke.',
    respuesta: 2.2,
    explicacion: '$D_{KY}=2+(\\lambda_1+\\lambda_2)/|\\lambda_3|=2+0.4/2.0=2.2$. Un atractor periódico tendría $D=1$ y uno de punto fijo $D=0$.'
  }
]);
