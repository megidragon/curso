/* Banco de preguntas — 5.2.2 Pozos, barreras y efecto túnel */
Quiz.registrar('5.2.2', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const L = r.pick([0.5, 0.8, 1, 1.5, 2]), n = r.int(1, 3);
      const E = Math.pow(n * Math.PI * 1.054571817e-34 / (L * 1e-9), 2) / (2 * 9.1093837015e-31) / 1.602176634e-19;
      return {
        enunciado: 'Un electrón está en un pozo infinito de anchura $L=' + L + '$ nm. ¿Cuánto vale la energía del nivel $n=' + n + '$, en eV?',
        respuesta: E,
        explicacion: '$E_n=n^2\\pi^2\\hbar^2/(2m_eL^2)$. Con $L=' + L + '$ nm, $E_1=' + (E / (n * n)).toFixed(4) + '$ eV y $E_{' + n + '}=' + n * n + 'E_1\\approx' + E.toFixed(4) + '$ eV.'
      };
    },
    unidad: 'eV', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un pozo de potencial finito unidimensional, por poco profundo o estrecho que sea, tiene siempre al menos un estado ligado.',
    correcta: true,
    explicacion: 'La primera rama par $\\eta=z\\tan z$ empieza en $z=0$, así que corta la circunferencia de radio $z_0$ para cualquier $z_0\\gt0$. En 3D esto ya no es cierto.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué condiciones debe cumplir $\\psi(x)$ en un punto donde el potencial tiene un salto <strong>finito</strong>?',
    opciones: ['$\\psi$ y $\\psi\'$ continuas', 'Solo $\\psi$ continua; $\\psi\'$ puede saltar', '$\\psi=0$ en ese punto', 'Ninguna: puede ser discontinua'],
    correcta: 0,
    explicacion: 'Integrando la ecuación en un intervalo infinitesimal, el salto de $\\psi\'$ es proporcional a $\\int(V-E)\\psi\\,\\dd x\\to0$ si $V$ es finito. Solo con saltos infinitos (pared) o deltas puede saltar $\\psi\'$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const E = r.pick([0.5, 1, 1.5]), V = E + r.pick([0.5, 1, 2]), d = r.pick([0.3, 0.5, 0.8, 1]);
      const kap = Math.sqrt(2 * 9.1093837015e-31 * (V - E) * 1.602176634e-19) / 1.054571817e-34;
      const T = 1 / (1 + V * V * Math.pow(Math.sinh(kap * d * 1e-9), 2) / (4 * E * (V - E)));
      return {
        enunciado: 'Un electrón de energía $E=' + E + '$ eV incide sobre una barrera rectangular de altura $V_0=' + V + '$ eV y espesor $d=' + d + '$ nm. Calcula el coeficiente de transmisión exacto.',
        respuesta: T,
        explicacion: '$\\kappa=\\sqrt{2m_e(V_0-E)}/\\hbar=' + (kap / 1e9).toFixed(3) + '\\ \\mathrm{nm^{-1}}$, $\\kappa d=' + (kap * d * 1e-9).toFixed(3) + '$ y $T=[1+V_0^2\\sinh^2(\\kappa d)/(4E(V_0-E))]^{-1}\\approx' + T.toPrecision(4) + '$.'
      };
    },
    tolerancia: 0.02
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el régimen de barrera gruesa, si se duplica el espesor $d$ de la barrera, el coeficiente de transmisión $T$…',
    opciones: ['aproximadamente se eleva al cuadrado (en orden de magnitud)', 'se divide por 2', 'se divide por 4', 'no cambia'],
    correcta: 0,
    explicacion: '$T\\approx A\\,\\e^{-2\\kappa d}$. Con $2d$, el factor exponencial pasa a $\\e^{-4\\kappa d}=(\\e^{-2\\kappa d})^2$: si $T$ era $10^{-3}$ pasa a ser del orden de $10^{-6}$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos cambios <strong>aumentan</strong> la probabilidad de túnel a través de una barrera rectangular con $E\\lt V_0$? Marca todos.',
    opciones: ['Disminuir el espesor $d$', 'Usar una partícula más ligera', 'Acercar $E$ a $V_0$', 'Aumentar la altura $V_0$', 'Usar una partícula más pesada'],
    correctas: [0, 1, 2],
    explicacion: '$T\\sim\\e^{-2\\kappa d}$ con $\\kappa=\\sqrt{2m(V_0-E)}/\\hbar$: $T$ crece si disminuyen $d$, $m$ o $V_0-E$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Una partícula con energía mayor que la altura de un escalón de potencial se transmite siempre con probabilidad 1, como en mecánica clásica.',
    correcta: false,
    explicacion: '$R=\\left(\\frac{k_1-k_2}{k_1+k_2}\\right)^2\\neq0$ siempre que $k_1\\neq k_2$. La reflexión parcial es un efecto ondulatorio, como la reflexión de la luz en un vidrio.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const q = r.pick([1.5, 2, 3, 4, 5]);
      const k2 = Math.sqrt(1 - 1 / q), R = Math.pow((1 - k2) / (1 + k2), 2);
      return {
        enunciado: 'Partículas de energía $E=' + q + 'V_0$ inciden sobre un escalón de altura $V_0$. ¿Qué fracción se refleja?',
        respuesta: R,
        explicacion: '$k_2/k_1=\\sqrt{(E-V_0)/E}=\\sqrt{1-1/' + q + '}=' + k2.toFixed(4) + '$ y $R=\\left(\\frac{1-k_2/k_1}{1+k_2/k_1}\\right)^2\\approx' + R.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Por encima de una barrera rectangular ($E\\gt V_0$), la transmisión es perfecta ($T=1$) cuando…',
    opciones: ['$k\'d=n\\pi$, con $k\'=\\sqrt{2m(E-V_0)}/\\hbar$', '$E=2V_0$', '$kd=n\\pi$ con $k=\\sqrt{2mE}/\\hbar$', 'nunca: siempre hay reflexión'],
    correcta: 0,
    explicacion: '$T^{-1}=1+V_0^2\\sin^2(k\'d)/[4E(E-V_0)]$ vale 1 cuando $\\sin k\'d=0$: un número entero de semilongitudes de onda internas cabe en la barrera y las reflexiones en ambos bordes interfieren destructivamente.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En unidades con $\\hbar=m=1$, el pozo finito tiene $z_0=a\\sqrt{2V_0}$. Para un pozo de semianchura $a=1$, ¿qué profundidad mínima $V_0$ hace falta para que existan al menos $n$ estados ligados? Escribe $V_0$ en función de <code>n</code>.',
    respuesta: '(n-1)^2*pi^2/8', variables: ['n'], dominio: { n: [1, 6] },
    explicacion: 'El estado número $n$ aparece cuando $z_0=(n-1)\\pi/2$. Con $a=1$: $\\sqrt{2V_0}=(n-1)\\pi/2\\Rightarrow V_0=(n-1)^2\\pi^2/8$. Para $n=1$ basta cualquier $V_0\\gt0$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En un doble pozo simétrico, ¿cómo depende el desdoblamiento $\\Delta$ de los dos niveles más bajos del espesor $d$ de la barrera central (barrera gruesa)?',
    opciones: ['$\\Delta\\propto\\e^{-\\kappa d}$', '$\\Delta\\propto\\e^{-2\\kappa d}$', '$\\Delta\\propto1/d^2$', '$\\Delta$ no depende de $d$'],
    correcta: 0,
    explicacion: '$\\Delta$ es proporcional al solapamiento de las amplitudes de los estados de cada pozo dentro de la barrera, cada una con cola $\\e^{-\\kappa x}$: el producto en el centro da $\\e^{-\\kappa d}$. El factor $\\e^{-2\\kappa d}$ es el de una probabilidad (transmisión).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const nu = r.pick([10, 23.87, 50, 100]);
      return {
        enunciado: 'En un doble pozo, la partícula oscila entre los dos pozos y la frecuencia de la transición entre los dos niveles desdoblados es $\\nu=' + nu + '$ GHz. ¿Cuánto vale el desdoblamiento $\\Delta$, en $\\mu$eV?',
        respuesta: 6.62607015e-34 * nu * 1e9 / 1.602176634e-19 * 1e6,
        explicacion: '$\\Delta=h\\nu=6.626\\times10^{-34}\\times' + nu + '\\times10^9/1.602\\times10^{-19}\\ \\mathrm{eV}\\approx' + (6.62607015e-34 * nu * 1e9 / 1.602176634e-19 * 1e6).toFixed(2) + '\\ \\mu$eV. Para el amoníaco ($23.87$ GHz), unos $99\\ \\mu$eV.'
      };
    },
    unidad: 'μeV', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En un STM con función de trabajo $\\phi\\approx4.5$ eV, ¿aproximadamente en qué factor cambia la corriente cuando la punta se aleja $0.1$ nm?',
    opciones: ['Disminuye un factor $\\sim9$', 'Disminuye un $10\\,\\%$', 'Disminuye un factor $\\sim1000$', 'Se mantiene: el túnel no depende de la distancia'],
    correcta: 0,
    explicacion: '$\\kappa=\\sqrt{2m_e\\phi}/\\hbar\\approx1.09\\times10^{10}\\ \\mathrm{m^{-1}}$ y $\\e^{2\\kappa\\cdot0.1\\,\\mathrm{nm}}\\approx8.8$. Casi un orden de magnitud por ångström: de ahí su enorme resolución vertical.'
  }
]);
