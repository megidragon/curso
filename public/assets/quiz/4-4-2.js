/* Banco de preguntas — 4.4.2 Movimiento browniano: Langevin, Einstein y Fokker-Planck */
Quiz.registrar('4.4.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la ecuación de Langevin $m\\dot v=-\\gamma v+\\xi(t)$, ¿qué intensidad debe tener el ruido, $\\langle\\xi(t)\\xi(t\')\\rangle=\\Gamma\\delta(t-t\')$, para que la partícula alcance la temperatura $T$ del fluido?',
    opciones: ['$\\Gamma=2\\gamma k_BT$', '$\\Gamma=k_BT/\\gamma$', '$\\Gamma=2k_BT/m$', '$\\Gamma=\\gamma^2k_BT$'],
    correcta: 0,
    explicacion: 'De la solución se obtiene $\\langle v^2\\rangle\\to\\Gamma/(2m\\gamma)$; la equipartición exige $k_BT/m$, luego $\\Gamma=2\\gamma k_BT$. Es la forma más simple del teorema de fluctuación-disipación.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.pick([0.1, 0.2, 0.25, 0.5, 1.0]), T = r.pick([288.15, 293.15, 298.15, 310.15]);
      const eta = { 288.15: 1.138e-3, 293.15: 1.0016e-3, 298.15: 0.890e-3, 310.15: 0.692e-3 }[T];
      const D = 1.380649e-23 * T / (6 * Math.PI * eta * a * 1e-6);
      return {
        enunciado: 'Una esfera de radio $a=' + a + '$ µm está en agua a $T=' + T + '$ K ($\\eta=' + eta + '$ Pa·s). Calcula su coeficiente de difusión en unidades de $10^{-12}\\ \\mathrm{m^2/s}$.',
        respuesta: D * 1e12,
        explicacion: 'Stokes-Einstein: $D=k_BT/(6\\pi\\eta a)=' + (D * 1e12).toFixed(3) + '\\times10^{-12}\\ \\mathrm{m^2/s}$.'
      };
    },
    unidad: '×10⁻¹² m²/s', tolerancia: 0.02
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Para tiempos mucho menores que $\\tau_p=m/\\gamma$, el desplazamiento cuadrático medio de una partícula browniana crece como…',
    opciones: ['$t^2$ (régimen balístico)', '$t$ (régimen difusivo)', '$\\sqrt t$', '$\\e^{t/\\tau_p}$'],
    correcta: 0,
    explicacion: '$\\langle x^2\\rangle=2D[t-\\tau_p(1-\\e^{-t/\\tau_p})]\\approx\\frac{k_BT}{m}t^2$ si $t\\ll\\tau_p$: la partícula aún conserva su velocidad térmica. Para $t\\gg\\tau_p$ se vuelve $2Dt$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si se duplica el rozamiento $\\gamma$ de una partícula browniana manteniendo la temperatura, su energía cinética media en equilibrio se reduce a la mitad.',
    correcta: false,
    explicacion: 'En equilibrio $\\frac12m\\langle v^2\\rangle=\\frac12k_BT$ por equipartición, independientemente de $\\gamma$. Al duplicar el rozamiento también se duplica la intensidad del ruido ($2\\gamma k_BT$): solo cambia la rapidez con que termaliza.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const D = r.pick([0.5, 1, 2, 5]), L = r.pick([5, 10, 20, 50]);
      return {
        enunciado: 'Una partícula difunde en un plano (2D) con $D=' + D + '\\ \\mathrm{\\mu m^2/s}$. ¿Cuánto tarda en promedio en que su desplazamiento cuadrático medio alcance $(' + L + '\\ \\mathrm{\\mu m})^2$?',
        respuesta: L * L / (4 * D),
        explicacion: 'En 2D, $\\langle r^2\\rangle=4Dt$, luego $t=r^2/(4D)=' + (L * L) + '/(4\\times' + D + ')=' + (L * L / (4 * D)).toFixed(2) + '$ s.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre la ecuación de Smoluchowski $\\partial_tP=-\\partial_x[(F/\\gamma)P]+D\\partial_x^2P$ son correctas?',
    opciones: ['Su estado estacionario con corriente nula es $P\\propto\\e^{-U/k_BT}$ si y solo si $D=k_BT/\\gamma$', 'Conserva la probabilidad total', 'Con $F=0$ se reduce a la ecuación de difusión', 'Describe correctamente el régimen balístico $t\\ll m/\\gamma$'],
    correctas: [0, 1, 2],
    explicacion: 'Con $J=0$, $P\\propto\\e^{-U/(\\gamma D)}$, que es Boltzmann solo con la relación de Einstein. Es una ecuación de continuidad ($\\partial_tP=-\\partial_xJ$), luego conserva la probabilidad. Es el límite sobreamortiguado: ha perdido la inercia, y para $t\\ll\\tau_p$ hace falta la ecuación de Kramers en $(x,v)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const dU = r.pick([4, 5, 6, 8, 10]), c = r.pick([1, 2, 4]), g = r.pick([1, 2]);
      const k = Math.sqrt(8 * c * 4 * c) / (2 * Math.PI * g) * Math.exp(-dU);
      return {
        enunciado: 'Una partícula sobreamortiguada con $\\gamma=' + g + '$ está en un pozo de curvatura $U_a\'\'=' + (8 * c) + '$ separado por una barrera de curvatura $|U_b\'\'|=' + (4 * c) + '$ y altura $\\Delta U=' + dU + '\\,k_BT$ (unidades reducidas). Calcula la tasa de Kramers $k$.',
        respuesta: k,
        explicacion: '$k=\\frac{\\sqrt{U_a\'\'|U_b\'\'|}}{2\\pi\\gamma}\\e^{-\\Delta U/k_BT}=\\frac{' + Math.sqrt(32 * c * c).toFixed(3) + '}{2\\pi\\cdot' + g + '}\\e^{-' + dU + '}=' + k.toPrecision(4) + '$.'
      };
    },
    tolerancia: 0.02
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una partícula difunde libremente en 1D con $D=1$ partiendo de $x=0$ en $t=0$. Escribe la densidad $P(x,t)$.',
    respuesta: 'exp(-x^2/(4*t))/sqrt(4*pi*t)', variables: ['x', 't'], dominio: { x: [-2, 2], t: [0.5, 3] },
    explicacion: 'La solución fundamental de $\\partial_tP=D\\partial_x^2P$ es $P=\\frac{1}{\\sqrt{4\\pi Dt}}\\e^{-x^2/4Dt}$, una gaussiana de varianza $2Dt$. Se obtiene con la transformada de Fourier: $\\tilde P=\\e^{-Dk^2t}$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el esquema de Euler-Maruyama para $\\dot x=\\sqrt{2D}\\,\\eta(t)$, el incremento aleatorio en cada paso es proporcional a $\\Delta t$.',
    correcta: false,
    explicacion: 'Es proporcional a $\\sqrt{\\Delta t}$: $\\Delta x=\\sqrt{2D\\Delta t}\\,\\zeta$, para que la varianza acumulada en un tiempo $t$, $2D\\Delta t\\times(t/\\Delta t)=2Dt$, no dependa del paso.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const a = r.pick([0.3, 0.4, 0.5, 0.6]), dr = r.pick([20, 50, 100, 200]);
      const T = 293.15, kB = 1.380649e-23;
      const lg = kB * T / (4 / 3 * Math.PI * Math.pow(a * 1e-6, 3) * dr * 9.81);
      return {
        enunciado: 'Esferas de radio $' + a + '$ µm, ' + dr + ' kg/m³ más densas que el agua, están en equilibrio de sedimentación a 20 °C. ¿Cuál es la longitud característica $\\ell_g$ del perfil $n(z)\\propto\\e^{-z/\\ell_g}$? Responde en µm ($g=9.81\\ \\mathrm{m/s^2}$).',
        respuesta: lg * 1e6,
        explicacion: '$\\ell_g=\\frac{k_BT}{\\frac43\\pi a^3\\Delta\\rho\\,g}=' + (lg * 1e6).toFixed(2) + '$ µm. Es el balance entre la deriva gravitatoria y la difusión que Perrin usó para medir $N_A$.'
      };
    },
    unidad: 'µm', tolerancia: 0.02
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La barrera de un proceso activado pasa de $10\\,k_BT$ a $12\\,k_BT$ sin cambiar las curvaturas ni el rozamiento. Según Kramers, la tasa…',
    opciones: ['se divide por $\\e^2\\approx7.4$', 'se divide por 1.2', 'se divide por 2', 'no cambia, porque el prefactor es el mismo'],
    correcta: 0,
    explicacion: 'La tasa es prefactor$\\times\\e^{-\\Delta U/k_BT}$; con prefactor fijo, el cociente es $\\e^{-12}/\\e^{-10}=\\e^{-2}$. La dependencia exponencial domina todo.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La autocorrelación de la velocidad de una partícula de Langevin libre en equilibrio es…',
    opciones: ['$\\frac{k_BT}{m}\\e^{-\\gamma|t|/m}$', '$\\frac{k_BT}{m}\\delta(t)$', '$\\frac{k_BT}{\\gamma}\\e^{-|t|}$', '$\\frac{k_BT}{m}\\cos(\\gamma t/m)$'],
    correcta: 0,
    explicacion: 'Es un proceso de Ornstein-Uhlenbeck: memoria exponencial con tiempo $\\tau_p=m/\\gamma$ y valor inicial $\\langle v^2\\rangle=k_BT/m$. Su integral, $k_BT/\\gamma$, es el coeficiente de difusión (fórmula de Green-Kubo de 4.4.3).'
  }
]);
