/* Banco de preguntas — 4.2.3 Ensemble gran canónico, potencial químico y fluctuaciones */
Quiz.registrar('4.2.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el ensemble gran canónico, la probabilidad de un microestado con energía $E_i$ y $N_i$ partículas es proporcional a…',
    opciones: ['$\\e^{-\\beta(E_i-\\mu N_i)}$', '$\\e^{-\\beta(E_i+\\mu N_i)}$', '$\\e^{-\\beta E_i}$', '$\\e^{\\beta\\mu E_i}$'],
    correcta: 0,
    explicacion: 'Al desarrollar la entropía del reservorio, $\\partial S_R/\\partial N=-\\mu/T$ da el término $+\\beta\\mu N_i$. Un $\\mu$ mayor favorece estados con más partículas.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Fuera del equilibrio difusivo, las partículas fluyen del sistema de mayor potencial químico al de menor potencial químico.',
    correcta: true,
    explicacion: '$\\dd S_{\\text{tot}}=(\\mu_A-\\mu_B)\\,\\dd N_B/T\\gt0$ exige $\\dd N_B\\gt0$ si $\\mu_A\\gt\\mu_B$. El flujo cesa cuando los potenciales químicos se igualan.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([25, 100, 400, 2500, 10000, 1e6]);
      return {
        enunciado: 'Un subvolumen abierto de un gas ideal contiene en promedio $\\langle N\\rangle=' + m + '$ moléculas. ¿Cuál es la fluctuación relativa $\\sigma_N/\\langle N\\rangle$?',
        respuesta: 1 / Math.sqrt(m),
        explicacion: 'Distribución de Poisson: $\\sigma_N=\\sqrt{\\langle N\\rangle}$, luego $\\sigma_N/\\langle N\\rangle=1/\\sqrt{' + m + '}=' + (1 / Math.sqrt(m)).toPrecision(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const p0 = r.pick([20, 50, 100, 250, 800]), p = r.pick([10, 100, 300, 1000, 5000]);
      return {
        enunciado: 'Una superficie sigue la isoterma de Langmuir con $p_0=' + p0 + '$ Pa. ¿Qué fracción de sitios está ocupada cuando la presión del gas es $p=' + p + '$ Pa?',
        respuesta: p / (p + p0),
        explicacion: '$\\theta=p/(p+p_0)=' + p + '/' + (p + p0) + '\\approx' + (p / (p + p0)).toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué relación cumple el gran potencial $\\Phi=-k_BT\\ln\\Xi$ para un sistema homogéneo?',
    opciones: ['$\\Phi=-pV$', '$\\Phi=\\mu N$', '$\\Phi=F$', '$\\Phi=-TS$'],
    correcta: 0,
    explicacion: '$\\Phi(T,V,\\mu)$ es extensiva y su única variable extensiva es $V$, así que $\\Phi=V\\phi(T,\\mu)$ y $p=-\\partial\\Phi/\\partial V=-\\phi$. Por eso $pV/k_BT=\\ln\\Xi$. $\\mu N$ es la energía libre de Gibbs $G$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const mu = r.pick([-0.1, -0.2, -0.3, -0.4, -0.5]), T = r.pick([200, 300, 500, 1000]);
      const z = Math.exp(mu * 1.602176634e-19 / (1.380649e-23 * T));
      return {
        enunciado: '¿Cuál es la fugacidad $z=\\e^{\\beta\\mu}$ de un gas con $\\mu=' + mu + '$ eV a $T=' + T + '$ K?',
        respuesta: z,
        explicacion: '$\\beta\\mu=' + mu + '/(8.617\\times10^{-5}\\times' + T + ')=' + (mu / (8.617333e-5 * T)).toFixed(3) + '$, así que $z\\approx' + z.toExponential(3) + '$. Si $z\\ll1$, el gas es clásico ($z=n\\lambda^3$).'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre las fluctuaciones del número de partículas, $\\sigma_N^2/\\langle N\\rangle=nk_BT\\kappa_T$, marca las afirmaciones correctas.',
    opciones: ['Para un gas ideal dan $\\sigma_N^2=\\langle N\\rangle$.', 'Divergen en el punto crítico porque $\\kappa_T\\to\\infty$.', 'En un líquido poco compresible son menores que las poissonianas.', 'La fluctuación relativa crece con el tamaño del sistema.', 'Son siempre nulas en el ensemble gran canónico.'],
    correctas: [0, 1, 2],
    explicacion: 'Gas ideal: $\\kappa_T=1/(nk_BT)$, Poisson. Líquido: $\\kappa_T$ pequeña, fluctuaciones sub-poissonianas. Punto crítico: opalescencia. La fluctuación relativa decrece como $1/\\sqrt{\\langle N\\rangle}$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para el gas ideal clásico, $\\ln\\Xi=zV/\\lambda^3$. Escribe $\\langle N\\rangle=z\\,\\partial\\ln\\Xi/\\partial z$ en función de <code>z</code>, tomando $V/\\lambda^3=50$.',
    respuesta: '50*z', variables: ['z'], dominio: { z: [0.001, 0.1] },
    explicacion: '$\\langle N\\rangle=z\\cdot V/\\lambda^3=50z$. Despejando, $z=n\\lambda^3$ y $\\mu=k_BT\\ln(n\\lambda^3)$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const f = r.pick([2, 3, 5, 10]), T = r.pick([273.15, 298.15, 350]);
      const v = 8.314462618 * T * Math.log(f);
      return {
        enunciado: 'Un gas ideal a $T=' + T + '$ K se comprime isotérmicamente hasta multiplicar su presión por ' + f + '. ¿Cuánto aumenta su potencial químico molar?',
        respuesta: v,
        explicacion: '$\\mu=k_BT\\ln(n\\lambda^3)$ y $n\\propto p$: $\\Delta\\mu_m=RT\\ln' + f + '\\approx' + v.toFixed(1) + '$ J/mol.'
      };
    },
    unidad: 'J/mol', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En la adsorción de Langmuir, ¿por qué la ocupación de un sitio tiene la forma $1/(\\e^{-\\beta(\\varepsilon_0+\\mu)}+1)$, igual que la distribución de Fermi-Dirac?',
    opciones: ['Porque cada sitio admite como máximo una molécula, igual que un estado fermiónico admite como máximo una partícula.', 'Porque las moléculas adsorbidas son fermiones.', 'Porque la energía de enlace es negativa.', 'Por casualidad: no hay relación.'],
    correcta: 0,
    explicacion: 'La gran función de partición de un sitio es $1+\\e^{\\beta(\\varepsilon_0+\\mu)}$ (vacío u ocupado), la misma estructura que la de un orbital fermiónico. La estadística la decide el número máximo de ocupación, no la naturaleza de las moléculas.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El potencial químico de un gas ideal clásico a temperatura ambiente y presión atmosférica es positivo, porque cada partícula tiene energía cinética positiva.',
    correcta: false,
    explicacion: '$\\mu=k_BT\\ln(n\\lambda^3)$ con $n\\lambda^3\\sim10^{-7}$: $\\mu\\approx-16\\,k_BT$. El término entrópico domina: añadir una partícula a un gas diluido aumenta mucho el número de microestados.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un gas ideal está en una atmósfera isoterma con altura de escala $H=k_BT/mg=8.0$ km. ¿En qué factor se reduce su densidad a 12 km de altura respecto del suelo?',
    respuesta: 0.22313016, tolerancia: 0.005,
    explicacion: 'La igualdad de $\\mu=k_BT\\ln(n\\lambda^3)+mgh$ con la altura da $n(h)=n_0\\e^{-h/H}=\\e^{-1.5}=0.223$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un subvolumen abierto de un gas ideal monoatómico tiene $\\langle N\\rangle$ partículas. En el ensemble gran canónico, ¿cuánto vale $\\langle\\Delta E^2\\rangle/[\\langle N\\rangle(k_BT)^2]$?',
    respuesta: 3.75, tolerancia: 0.005,
    explicacion: '$\\langle\\Delta E^2\\rangle_{\\text{gc}}=k_BT^2C_V+(\\partial U/\\partial N)^2\\sigma_N^2=\\frac32\\langle N\\rangle(k_BT)^2+\\left(\\frac32k_BT\\right)^2\\langle N\\rangle=\\frac{15}{4}\\langle N\\rangle(k_BT)^2$. El canónico daría solo $1.5$: la energía que entra y sale con las partículas más que duplica la varianza.'
  }
]);
