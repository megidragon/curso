/* Banco de preguntas — 3.1.4 Campos en medios dieléctricos y magnéticos */
Quiz.registrar('3.1.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un material tiene polarización $\\mathbf P$ uniforme. ¿Dónde aparecen cargas ligadas?',
    opciones: ['Solo en la superficie, con $\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}$.', 'Solo en el volumen, con $\\rho_b=-\\divg\\mathbf P$.', 'En ningún sitio: un material neutro no tiene cargas ligadas.', 'En el volumen y en la superficie, con la misma densidad.'],
    correcta: 0,
    explicacion: 'Con $\\mathbf P$ uniforme, $\\divg\\mathbf P=0$ y no hay carga ligada volumétrica: los extremos de dipolos vecinos se compensan. En la superficie quedan extremos sin pareja: $\\sigma_b=P\\cos\\theta$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'pF', tolerancia: 0.01,
    generar: function (r) {
      const er = r.pick([2.28, 5.7, 5.9, 11.7, 33]), A = r.pick([1, 4, 10, 25]), d = r.pick([0.1, 0.2, 0.5, 1]);
      const C = 8.8541878128e-12 * er * A * 1e-4 / (d * 1e-3) * 1e12;
      return {
        enunciado: 'Un condensador plano de $' + A + '\\ \\mathrm{cm^2}$ y $' + d + '$ mm de separación se llena con un dieléctrico de $\\varepsilon_r=' + er + '$. ¿Cuál es su capacidad en pF?',
        respuesta: C,
        explicacion: '$C=\\varepsilon_0\\varepsilon_rA/d\\approx' + C.toFixed(2) + '$ pF: el dieléctrico multiplica por $\\varepsilon_r$ la capacidad en vacío.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En la interfaz entre dos dieléctricos sin carga libre, la componente tangencial de $\\mathbf E$ y la componente normal de $\\mathbf D$ son continuas.',
    correcta: true,
    explicacion: 'De $\\rot\\mathbf E=0$ (rectángulo fino) sale $E_{1t}=E_{2t}$; de $\\divg\\mathbf D=\\rho_f$ (caja de pastillas) sale $D_{2n}-D_{1n}=\\sigma_f=0$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const er = r.pick([2, 3, 4, 5, 10, 80.1]);
      return {
        enunciado: 'Una esfera dieléctrica de $\\varepsilon_r=' + er + '$ está en un campo uniforme $E_0$. ¿Cuánto vale $E_{\\text{in}}/E_0$?',
        respuesta: 3 / (er + 2),
        explicacion: '$E_{\\text{in}}=\\frac{3}{\\varepsilon_r+2}E_0\\approx' + (3 / (er + 2)).toFixed(4) + '\\,E_0$. El campo interior es uniforme y menor que el externo por el campo despolarizante de las cargas ligadas.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '°', tolerancia: 0.01,
    generar: function (r) {
      const t1 = r.pick([10, 20, 30, 40, 45]), e2 = r.pick([2, 3, 4, 6]);
      const t2 = Math.atan(e2 * Math.tan(t1 * Math.PI / 180)) * 180 / Math.PI;
      return {
        enunciado: 'Un campo eléctrico en el vacío incide formando ' + t1 + '° con la normal sobre un dieléctrico de $\\varepsilon_r=' + e2 + '$ (sin carga libre en la superficie). ¿Qué ángulo forma con la normal dentro del dieléctrico?',
        respuesta: t2,
        explicacion: '$\\tan\\theta_2=(\\varepsilon_2/\\varepsilon_1)\\tan\\theta_1=' + e2 + '\\tan' + t1 + '°$, luego $\\theta_2\\approx' + t2.toFixed(2) + '°$. Las líneas se alejan de la normal al entrar en el medio de mayor permitividad.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre $\\mathbf H$ son correctas? Marca todas.',
    opciones: ['$\\rot\\mathbf H=\\mathbf J_f$ (corrientes libres).', 'En un solenoide largo con núcleo, $H=nI$ sea cual sea el núcleo.', '$\\mathbf H$ es el campo que aparece en la fuerza de Lorentz.', 'En el vacío, $\\mathbf B=\\mu_0\\mathbf H$.'],
    correctas: [0, 1, 3],
    explicacion: 'La fuerza de Lorentz contiene $\\mathbf B$, no $\\mathbf H$. $\\mathbf H=\\mathbf B/\\mu_0-\\mathbf M$ es útil porque sus fuentes (rotacional) son solo las corrientes libres; en un solenoide largo $H=nI$ y $B=\\mu H$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué tipo de material tiene susceptibilidad magnética negativa?',
    opciones: ['Diamagnético (cobre, agua, bismuto)', 'Paramagnético (aluminio, oxígeno)', 'Ferromagnético (hierro)', 'Ninguno: $\\chi_m$ siempre es positiva'],
    correcta: 0,
    explicacion: 'Los diamagnéticos se magnetizan en sentido opuesto al campo (respuesta orbital inducida, tipo Lenz), con $\\chi_m\\sim-10^{-5}$. Por eso son débilmente repelidos por un imán.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'T', tolerancia: 0.01,
    generar: function (r) {
      const n = r.pick([500, 1000, 2000]), I = r.pick([0.1, 0.2, 0.5, 1]), mu = r.pick([200, 500, 1000, 2000]);
      const B = 1.25663706212e-6 * mu * n * I;
      return {
        enunciado: 'Un solenoide largo con ' + n + ' espiras/m y ' + I + ' A tiene un núcleo de $\\mu_r=' + mu + '$ (supón respuesta lineal). ¿Cuánto vale $B$ en el núcleo?',
        respuesta: B,
        explicacion: '$H=nI=' + (n * I) + '$ A/m y $B=\\mu_0\\mu_rH\\approx' + B.toFixed(4) + '$ T. Si el resultado se acerca a 2 T, el hierro real estaría saturado y la aproximación lineal fallaría.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un condensador aislado con carga libre $\\sigma_f$ se llena con un dieléctrico de permitividad relativa $x$. Escribe $\\sigma_b/\\sigma_f$ en función de $x$.',
    respuesta: '1-1/x', variables: ['x'], dominio: { x: [1, 50] },
    explicacion: '$D=\\sigma_f$, $E=\\sigma_f/(\\varepsilon_0x)$, $P=D-\\varepsilon_0E=\\sigma_f(1-1/x)=\\sigma_b$. Tiende a $\\sigma_f$ para $x\\to\\infty$ (el campo interior se anula, como en un conductor).'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La energía disipada por unidad de volumen en cada ciclo de histéresis de un ferromagneto es igual al área encerrada por el ciclo en el plano $B$–$H$.',
    correcta: true,
    explicacion: 'El trabajo por unidad de volumen para cambiar $B$ es $H\\,\\dd B$; en un ciclo cerrado, $\\oint H\\,\\dd B$ es el área del ciclo. Por eso los núcleos de transformador se fabrican con materiales blandos de ciclo estrecho.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Se introduce parcialmente una lámina dieléctrica en un condensador conectado a una pila. ¿Qué ocurre?',
    opciones: ['La lámina es atraída hacia dentro con una fuerza independiente de cuánto ha entrado.', 'La lámina es expulsada porque la energía del condensador aumenta.', 'No hay fuerza: el campo es perpendicular a la lámina.', 'La fuerza es proporcional a la longitud introducida.'],
    correcta: 0,
    explicacion: '$F=\\frac{V^2}{2}\\frac{\\dd C}{\\dd x}=\\frac{\\varepsilon_0(\\varepsilon_r-1)wV^2}{2d}$, constante. La energía del condensador aumenta y la batería aporta el doble de ese aumento; la diferencia es el trabajo de la fuerza. Su origen físico es el campo de borde no uniforme.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'K', tolerancia: 0.005,
    enunciado: '¿Cuál es la temperatura de Curie del hierro, por encima de la cual deja de ser ferromagnético? (en kelvin)',
    respuesta: 1043,
    explicacion: '$T_C(\\mathrm{Fe})=1043$ K ($770$ °C). El cobalto tiene $1388$ K y el níquel $627$ K. Por encima de $T_C$ el material es paramagnético con $\\chi\\propto1/(T-T_C)$ (ley de Curie-Weiss).'
  }
]);
