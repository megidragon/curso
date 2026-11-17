/* Banco de preguntas — 3.3.1 Ondas planas, polarización y dispersión */
Quiz.registrar('3.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En una onda plana en el vacío que se propaga según $+z$ con $\\mathbf E=E_0\\cos(kz-\\omega t)\\,\\hat{\\mathbf x}$, ¿cuál es $\\mathbf B$?',
    opciones: ['$\\frac{E_0}{c}\\cos(kz-\\omega t)\\,\\hat{\\mathbf y}$', '$-\\frac{E_0}{c}\\cos(kz-\\omega t)\\,\\hat{\\mathbf y}$', '$\\frac{E_0}{c}\\sin(kz-\\omega t)\\,\\hat{\\mathbf y}$', '$cE_0\\cos(kz-\\omega t)\\,\\hat{\\mathbf z}$'],
    correcta: 0,
    explicacion: '$\\mathbf B=\\frac1c\\hat{\\mathbf k}\\times\\mathbf E=\\frac{E_0}{c}\\cos(kz-\\omega t)\\,(\\hat{\\mathbf z}\\times\\hat{\\mathbf x})=\\frac{E_0}{c}\\cos(kz-\\omega t)\\,\\hat{\\mathbf y}$. En el vacío $\\mathbf B$ está en fase con $\\mathbf E$ y $\\mathbf E\\times\\mathbf B$ apunta hacia $+z$; la componente según $\\hat{\\mathbf z}$ es imposible por transversalidad.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const I = r.pick([100, 250, 500, 1000, 1361, 2000, 5000]);
      const E0 = Math.sqrt(2 * I / (299792458 * 8.8541878128e-12));
      return {
        enunciado: 'Una onda plana linealmente polarizada tiene intensidad $I=' + I + '\\ \\mathrm{W/m^2}$ en el vacío. ¿Cuál es la amplitud $E_0$ del campo eléctrico?',
        respuesta: E0,
        explicacion: '$E_0=\\sqrt{2I/(c\\varepsilon_0)}=\\sqrt{2\\times' + I + '/(2.998\\times10^8\\times8.854\\times10^{-12})}\\approx' + E0.toFixed(0) + '$ V/m. El factor 2 viene del promedio $\\langle\\cos^2\\rangle=1/2$.'
      };
    },
    unidad: 'V/m', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En una onda plana en el vacío, la densidad de energía del campo eléctrico es igual a la del campo magnético en cada punto e instante.',
    correcta: true,
    explicacion: 'Como $B=E/c$, $\\frac{B^2}{2\\mu_0}=\\frac{E^2}{2\\mu_0c^2}=\\frac{\\varepsilon_0E^2}{2}$. La igualdad es instantánea, no solo en promedio, porque $\\mathbf E$ y $\\mathbf B$ oscilan en fase.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const f = r.pick([50, 60, 1e3, 1e4, 1e5, 1e6, 1e7]);
      const sig = 5.96e7, mu0 = 1.25663706212e-6;
      const d = Math.sqrt(2 / (mu0 * sig * 2 * Math.PI * f)) * 1000;
      return {
        enunciado: 'Calcula la profundidad de penetración en el cobre ($\\sigma=5.96\\times10^7$ S/m, $\\mu=\\mu_0$) a $f=' + (f >= 1e3 ? '10^{' + Math.round(Math.log10(f)) + '}' : f) + '$ Hz. Da el resultado en milímetros.',
        respuesta: d,
        explicacion: '$\\delta=\\sqrt{2/(\\mu_0\\sigma\\omega)}$ con $\\omega=2\\pi f$: $\\delta\\approx' + d.toPrecision(3) + '$ mm. Recuerda que $\\delta\\propto f^{-1/2}$: a 60 Hz son 8.4 mm.'
      };
    },
    unidad: 'mm', tolerancia: 0.02
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con el convenio $\\e^{\\ii(kz-\\omega t)}$, un medio absorbente se describe con un número de onda complejo $k=k_R+\\ii k_I$. ¿Qué signo tiene $k_I$ para una onda que viaja hacia $+z$ y se atenúa?',
    opciones: ['$k_I\\gt0$', '$k_I\\lt0$', '$k_I=0$ siempre', 'Depende de si el medio es metálico o dieléctrico'],
    correcta: 0,
    explicacion: '$\\e^{\\ii kz}=\\e^{\\ii k_Rz}\\e^{-k_Iz}$: la amplitud decrece hacia $+z$ si $k_I\\gt0$. Con el convenio de ingeniería $\\e^{\\jmath\\omega t}$ los signos de las partes imaginarias se invierten; por eso siempre hay que indicar el convenio.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Una onda tiene $\\tilde{\\mathbf E}_0=E_1\\hat{\\mathbf x}+E_2\\e^{\\ii\\delta}\\hat{\\mathbf y}$. ¿Cuáles de estas combinaciones dan polarización <strong>lineal</strong>?',
    opciones: ['$E_1=1,\\ E_2=1,\\ \\delta=0$', '$E_1=2,\\ E_2=1,\\ \\delta=\\pi$', '$E_1=1,\\ E_2=0,\\ \\delta=\\pi/2$', '$E_1=1,\\ E_2=1,\\ \\delta=\\pi/2$', '$E_1=2,\\ E_2=1,\\ \\delta=\\pi/2$'],
    correctas: [0, 1, 2],
    explicacion: 'Es lineal si $\\delta=0$ o $\\pi$ (las dos componentes pasan por cero a la vez) o si una de las amplitudes es nula (entonces $\\delta$ no importa). $E_1=E_2$ con $\\delta=\\pi/2$ es circular, y $E_1\\neq E_2$ con $\\delta=\\pi/2$ es elíptica con ejes según $x$ e $y$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const th = r.int(10, 80);
      const v = Math.pow(Math.cos(th * Math.PI / 180), 2);
      return {
        enunciado: 'Luz linealmente polarizada incide sobre un polarizador ideal cuyo eje forma $' + th + '^\\circ$ con la dirección de $\\mathbf E$. ¿Qué fracción $I/I_0$ de la intensidad se transmite?',
        respuesta: v,
        explicacion: 'Ley de Malus: $I/I_0=\\cos^2\\theta=\\cos^2' + th + '^\\circ\\approx' + v.toFixed(4) + '$. El polarizador transmite la proyección del campo, $E_0\\cos\\theta$, y la intensidad va con el cuadrado.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En un plasma con $\\omega\\gt\\omega_p$, la velocidad de fase es mayor que $c$, lo que contradice la relatividad especial.',
    correcta: false,
    explicacion: 'Es cierto que $v_f=c/\\sqrt{1-\\omega_p^2/\\omega^2}\\gt c$, pero la velocidad de fase no transporta energía ni información. La energía y las señales viajan con $v_g=c\\sqrt{1-\\omega_p^2/\\omega^2}\\lt c$, y $v_fv_g=c^2$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el modelo de Lorentz con una sola resonancia $\\omega_0$ y amortiguamiento pequeño, ¿qué ocurre con el índice de refracción $n(\\omega)$ justo en torno a $\\omega_0$?',
    opciones: ['Disminuye al aumentar $\\omega$ (dispersión anómala) y hay fuerte absorción', 'Crece al aumentar $\\omega$ y el medio es transparente', 'Se hace exactamente cero', 'Es constante e igual a 1'],
    correcta: 0,
    explicacion: 'Lejos de la resonancia $n$ crece con $\\omega$ (dispersión normal). En una franja de anchura $\\sim\\gamma$ alrededor de $\\omega_0$, $n$ cae bruscamente y $\\kappa$ presenta un pico: es la región de dispersión anómala, siempre acompañada de absorción (Kramers-Kronig).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const N = r.pick([2e11, 5e11, 1e12, 2e12, 4e12]);
      const fp = Math.sqrt(N * Math.pow(1.602176634e-19, 2) / (9.1093837015e-31 * 8.8541878128e-12)) / (2 * Math.PI) / 1e6;
      return {
        enunciado: 'Una capa de la ionosfera tiene una densidad electrónica $N=' + (N / 1e11) + '\\times10^{11} \\mathrm{m^{-3}}$. ¿Cuál es su frecuencia de plasma $f_p$ en MHz?',
        respuesta: fp,
        explicacion: '$f_p=\\frac{1}{2\\pi}\\sqrt{\\frac{Ne^2}{m_e\\varepsilon_0}}\\approx8.98\\sqrt{N}\\ \\mathrm{Hz}\\approx' + fp.toFixed(2) + '$ MHz. Las ondas de frecuencia menor que $f_p$ que inciden verticalmente se reflejan.'
      };
    },
    unidad: 'MHz', tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En un buen conductor $k=(1+\\ii)/\\delta$. Escribe la amplitud relativa $|E(z)|/E_0$ dentro del conductor en función de $z$ medido en unidades de $\\delta$ (es decir, usa la variable $x=z/\\delta$).',
    respuesta: 'exp(-x)', variables: ['x'], dominio: { x: [0, 4] },
    explicacion: '$\\e^{\\ii kz}=\\e^{\\ii z/\\delta}\\e^{-z/\\delta}$, así que $|E|/E_0=\\e^{-x}$. La intensidad decae como $\\e^{-2x}$: en una profundidad $\\delta$ queda el 13.5 % de la intensidad.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Dentro de un buen conductor, ¿qué relación de fase hay entre $\\mathbf B$ y $\\mathbf E$ de una onda plana?',
    opciones: ['$\\mathbf B$ va retrasado $45^\\circ$ respecto de $\\mathbf E$', '$\\mathbf B$ y $\\mathbf E$ están en fase', '$\\mathbf B$ va adelantado $90^\\circ$', '$\\mathbf B$ va retrasado $90^\\circ$'],
    correcta: 0,
    explicacion: '$\\tilde{\\mathbf B}=(k/\\omega)\\hat{\\mathbf z}\\times\\tilde{\\mathbf E}$ y en un buen conductor $\\arg k=\\pi/4$. La fase de $\\mathbf B$ es $kz-\\omega t+\\pi/4$: en un punto fijo, $\\mathbf B$ alcanza su máximo $1/8$ de periodo más tarde que $\\mathbf E$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un polarizador lineal ideal transmite la mitad de la intensidad de la luz circularmente polarizada, sea cual sea la orientación de su eje.',
    correcta: true,
    explicacion: 'En luz circular $E_1=E_2$ y $\\delta=\\pm\\pi/2$: la proyección del campo giratorio sobre cualquier eje tiene amplitud $E_1$, y la intensidad transmitida es $S_0/2$ para todo ángulo. Lo mismo ocurre con luz no polarizada; para distinguirlas hace falta una lámina de cuarto de onda.'
  }
]);
