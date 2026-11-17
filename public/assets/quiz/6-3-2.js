/* Banco de preguntas — 6.3.2 Teoría electrodébil de Glashow-Weinberg-Salam */
Quiz.registrar('6.3.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué combinación de generadores deja invariante el vacío $\\langle\\Phi\\rangle=(0,v/\\sqrt2)^T$ del Modelo Estándar?',
    opciones: ['$Q=T_3+Y$', '$T_3$', '$Y$', '$T_3-Y$'],
    correcta: 0,
    explicacion: 'La componente inferior tiene $T_3=-\\tfrac12$ e $Y=+\\tfrac12$, de modo que $(T_3+Y)\\langle\\Phi\\rangle=0$. La simetría no rota es la electromagnética, y su bosón gauge (el fotón) queda sin masa.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const s2 = Math.round(r.uniform(0.20, 0.26) * 10000) / 10000;
      const mZ = 91.1879, mW = mZ * Math.sqrt(1 - s2);
      return {
        enunciado: 'A nivel árbol, con $m_Z=91.1879$ GeV y $\\sin^2\\theta_W=' + s2 + '$, ¿cuánto vale $m_W$?',
        respuesta: mW, unidad: 'GeV',
        explicacion: '$m_W=m_Z\\cos\\theta_W=91.1879\\times\\sqrt{1-' + s2 + '}\\approx' + mW.toFixed(3) + '$ GeV.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const g = Math.round(r.uniform(0.5, 0.8) * 1000) / 1000, v = 246.22;
      return {
        enunciado: 'Si el acoplamiento de $SU(2)_L$ fuese $g=' + g + '$ con $v=246.22$ GeV, ¿qué masa tendría el $W$?',
        respuesta: g * v / 2, unidad: 'GeV',
        explicacion: '$m_W=gv/2=' + g + '\\times246.22/2\\approx' + (g * v / 2).toFixed(2) + '$ GeV. El factor $1/2$ es el isospín del doblete de Higgs.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const f = r.pick([['el muón', 0.1056584], ['el tau', 1.77693], ['el quark c', 1.2730], ['el quark b', 4.186], ['el quark t', 172.60]]);
      const y = Math.SQRT2 * f[1] / 246.22;
      return {
        enunciado: 'La masa de ' + f[0] + ' es ' + f[1] + ' GeV. Con $v=246.22$ GeV, ¿cuánto vale su acoplamiento de Yukawa $y_f$?',
        respuesta: y,
        explicacion: '$y_f=\\sqrt2\\,m_f/v=1.4142\\times' + f[1] + '/246.22\\approx' + y.toPrecision(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En el Modelo Estándar, un término de masa de Dirac $m\\bar ee$ puede añadirse directamente al lagrangiano sin romper la invariancia gauge.',
    correcta: false,
    explicacion: '$\\bar ee=\\bar e_Le_R+\\bar e_Re_L$ acopla un componente de doblete de $SU(2)_L$ con un singlete y tiene hipercarga neta no nula. Solo el acoplamiento de Yukawa $\\bar L\\Phi e_R$ es invariante.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La relación entre la constante de Fermi y la teoría electrodébil es…',
    opciones: ['$G_F/\\sqrt2=g^2/(8m_W^2)$', '$G_F=g^2/m_W^2$', '$G_F/\\sqrt2=e^2/(8m_Z^2)$', '$G_F=g/(2m_W)$'],
    correcta: 0,
    explicacion: 'Intercambiando un $W$ con $|q^2|\\ll m_W^2$, el propagador se reduce a $1/m_W^2$ y el vértice aporta $g/\\sqrt2$ dos veces (más un factor de la normalización $V-A$). Con $m_W=gv/2$ se obtiene $v=(\\sqrt2G_F)^{-1/2}$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre el ángulo de Weinberg.',
    opciones: ['$\\tan\\theta_W=g\'/g$', '$e=g\\sin\\theta_W$', '$m_Z=m_W\\cos\\theta_W$', 'El fotón es $A=\\sin\\theta_WW^3+\\cos\\theta_WB$', 'Su valor es el mismo en todos los esquemas de renormalización'],
    correctas: [0, 1, 3],
    explicacion: 'La relación correcta es $m_W=m_Z\\cos\\theta_W$ (el $Z$ es más pesado). $\\sin^2\\theta_W$ depende del esquema: 0.2233 on-shell frente a 0.23122 en $\\overline{\\rm MS}(m_Z)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula el acoplamiento vectorial del electrón al $Z$, $g_V=T_3-2Q\\sin^2\\theta_W$, con $\\sin^2\\theta_W=0.2313$.',
    respuesta: -0.0374, tolerancia: 0.01,
    explicacion: '$T_3=-\\tfrac12$, $Q=-1$: $g_V=-0.5+2(0.2313)=-0.0374$. Es casi nulo porque $\\sin^2\\theta_W\\approx1/4$; por eso las asimetrías leptónicas del $Z$ son tan sensibles a $\\sin^2\\theta_W$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const Ginv = r.pick([497, 499, 501, 664, 830]);
      const Gnu = 0.16588;
      return {
        enunciado: 'Con $\\Gamma(Z\\to\\nu\\bar\\nu)=165.9$ MeV por sabor, ¿cuántas especies de neutrinos ligeros implicaría una anchura invisible medida de ' + Ginv + ' MeV?',
        respuesta: Ginv / 1000 / Gnu,
        explicacion: '$N_\\nu=\\Gamma_{\\rm inv}/\\Gamma_{\\nu\\bar\\nu}=' + Ginv + '/165.9\\approx' + (Ginv / 1000 / Gnu).toFixed(2) + '$. El valor real del LEP, ~499 MeV, da $N_\\nu=3$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Expresa la carga eléctrica $e$ en función de $g$ y $g\'$ (escribe <code>h</code> en lugar de $g\'$).',
    respuesta: 'g*h/sqrt(g^2+h^2)', variables: ['g', 'h'], dominio: { g: [0.3, 1], h: [0.1, 0.6] },
    explicacion: '$e=g\\sin\\theta_W=g\\,\\frac{g\'}{\\sqrt{g^2+g\'^2}}$. Es simétrica en $g$ y $g\'$ y siempre menor que ambas.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La relación $\\rho=m_W^2/(m_Z^2\\cos^2\\theta_W)=1$ a nivel árbol es consecuencia de que el campo de Higgs sea un doblete de $SU(2)$.',
    correcta: true,
    explicacion: 'Con dobletes (y singletes) de Higgs, $\\rho=1$ a nivel árbol gracias a una simetría custodial. Un triplete con VEV daría $\\rho\\neq1$; la medida $\\rho\\approx1$ lo limita fuertemente.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué hipercarga tiene el doblete de quarks levógiros $Q_L=(u_L,d_L)$ con el convenio $Q=T_3+Y$?',
    opciones: ['$+1/6$', '$+2/3$', '$-1/3$', '$+1/3$'],
    correcta: 0,
    explicacion: '$Y=Q-T_3$: para $u_L$, $\\tfrac23-\\tfrac12=\\tfrac16$; para $d_L$, $-\\tfrac13+\\tfrac12=\\tfrac16$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'El valor de $m_W$ calculado a nivel árbol con $\\sin^2\\hat\\theta_W(m_Z)=0.23122$ es unos 400 MeV menor que el medido. ¿Qué lo explica principalmente?',
    opciones: ['Las correcciones radiativas, sobre todo $\\Delta\\rho\\propto G_Fm_t^2$ del quark top.', 'Un error experimental en $m_Z$.', 'La masa de los neutrinos.', 'La interacción gravitatoria.'],
    correcta: 0,
    explicacion: '$\\Delta\\rho=3G_Fm_t^2/(8\\sqrt2\\pi^2)\\approx0.0093$ desplaza $m_W$ unos +0.5 GeV; el lazo del Higgs actúa en sentido opuesto. Así se predijo $m_t$ antes de 1995.'
  }
]);
