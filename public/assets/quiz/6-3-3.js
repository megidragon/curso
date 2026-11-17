/* Banco de preguntas — 6.3.3 Renormalización, acoplamientos móviles y libertad asintótica */
Quiz.registrar('6.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué $\\alpha$ de QED aumenta con la energía (de $1/137$ a $\\approx1/128$ en $m_Z$)?',
    opciones: [
      'Los pares virtuales del vacío apantallan la carga; a distancias cortas se ve más carga.',
      'Los gluones antiapantallan la carga eléctrica.',
      'La carga del electrón cambia con el tiempo.',
      'Es un efecto de la relatividad general.'
    ],
    correcta: 0,
    explicacion: 'La polarización del vacío actúa como un dieléctrico: a baja energía (gran distancia) la carga efectiva está reducida. Al aumentar $Q$ se penetra la nube y $\\alpha(Q)$ crece logarítmicamente.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const nf = r.int(0, 6);
      return {
        enunciado: '¿Cuánto vale el coeficiente $b_0=11-\\tfrac23n_f$ de la función beta de QCD con $n_f=' + nf + '$ sabores activos?',
        respuesta: 11 - 2 * nf / 3, tolerancia: 0.001,
        explicacion: '$b_0=11-\\tfrac23\\times' + nf + '=' + (11 - 2 * nf / 3).toFixed(3) + '$. Mientras $b_0\\gt0$ ($n_f\\le16$) la teoría tiene libertad asintótica.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Q = r.pick([20, 50, 200, 500, 1000, 3000]), as0 = 0.118, b0 = 23 / 3;
      const as = 1 / (1 / as0 + b0 / (2 * Math.PI) * Math.log(Q / 91.1879));
      return {
        enunciado: 'A un lazo con $n_f=5$ (sin umbrales), partiendo de $\\alpha_s(m_Z)=0.118$ con $m_Z=91.1879$ GeV, ¿cuánto vale $\\alpha_s$ a $Q=' + Q + '$ GeV?',
        respuesta: as,
        explicacion: '$1/\\alpha_s(Q)=1/0.118+\\frac{23/3}{2\\pi}\\ln(' + Q + '/91.19)$, de donde $\\alpha_s\\approx' + as.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const E = r.pick([2, 4, 6, 8]);
      return {
        enunciado: 'En $\\lambda\\phi^4$ en 4 dimensiones, ¿cuál es el grado superficial de divergencia de una función con $E=' + E + '$ patas externas?',
        respuesta: 4 - E, tolerancia: 0.001, tolAbs: 0.001,
        explicacion: 'Usando $L=I-V+1$ y $4V=E+2I$: $D=4L-2I=4-E=' + (4 - E) + '$. Solo divergen las funciones de 2 y 4 puntos.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La teoría de Fermi de la interacción débil, con $[G_F]=-2$, es renormalizable.',
    correcta: false,
    explicacion: 'Un acoplamiento de dimensión negativa hace que $D$ crezca con el número de vértices: hacen falta infinitos contratérminos. La teoría electrodébil, con el $W$, sí es renormalizable.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos métodos son regularizaciones?',
    opciones: ['Corte en el momento euclídeo $|k_E|\\lt\\Lambda$', 'Regularización dimensional ($d=4-\\epsilon$)', 'Pauli-Villars', 'Red espacio-temporal (lattice)', 'Rotación de Wick'],
    correctas: [0, 1, 2, 3],
    explicacion: 'Los cuatro primeros hacen finitas las integrales con un parámetro que se lleva al límite. La rotación de Wick solo cambia el contorno de integración de $k^0$; no elimina divergencias.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La función beta de $\\lambda\\phi^4$ a un lazo es $\\beta(\\lambda)=3\\lambda^2/16\\pi^2$. ¿Qué implica?',
    opciones: ['$\\lambda$ crece con la energía y tiene un polo de Landau.', '$\\lambda$ decrece con la energía (libertad asintótica).', '$\\lambda$ no depende de la escala.', '$\\lambda$ tiene un punto fijo infrarrojo no trivial.'],
    correcta: 0,
    explicacion: '$\\beta\\gt0$: $1/\\lambda(\\mu)=1/\\lambda_0-\\frac{3}{16\\pi^2}\\ln(\\mu/\\mu_0)$, que se anula en $\\mu_L=\\mu_0\\e^{16\\pi^2/3\\lambda_0}$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'A un lazo, $\\alpha_s(Q)=4\\pi/[b_0\\ln(Q^2/\\Lambda^2)]$. Escribe $\\alpha_s$ en función de $x=\\ln(Q/\\Lambda)$ para $n_f=5$ (usa la variable <code>x</code>).',
    respuesta: '6*pi/(23*x)', variables: ['x'], dominio: { x: [2, 10] },
    explicacion: '$\\ln(Q^2/\\Lambda^2)=2x$ y $b_0=23/3$: $\\alpha_s=4\\pi/(\\tfrac{23}{3}\\cdot2x)=6\\pi/(23x)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Con $\\alpha_s(m_Z)=0.1180$, $m_Z=91.19$ GeV y $n_f=5$, calcula $\\Lambda$ a un lazo, en MeV.',
    respuesta: 87.83, unidad: 'MeV', tolerancia: 0.02,
    explicacion: '$\\Lambda=m_Z\\exp[-2\\pi/(b_0\\alpha_s)]=91.19\\,\\e^{-6.945}\\approx0.088$ GeV. A cuatro lazos en $\\overline{\\rm MS}$ el valor es ~210 MeV: $\\Lambda$ depende del orden y del esquema.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la regularización dimensional, el polo $2/\\epsilon$ desempeña el mismo papel que $\\ln\\Lambda^2$ en la regularización con corte, y las diferencias físicas coinciden en ambos esquemas.',
    correcta: true,
    explicacion: 'Ambas dan $I(\\Delta_1)-I(\\Delta_2)=\\frac{1}{16\\pi^2}\\ln(\\Delta_2/\\Delta_1)$. Los observables expresados en términos de cantidades medidas no dependen del regulador.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué origen tiene el signo negativo de la función beta de QCD?',
    opciones: ['Los lazos de gluones (autointeracción no abeliana) antiapantallan y dominan sobre los quarks.', 'Los quarks tienen carga fraccionaria.', 'Los gluones tienen masa.', 'El confinamiento impide medir $\\alpha_s$.'],
    correcta: 0,
    explicacion: 'El término $\\frac{11}{3}C_A$ viene de los gluones y tiene signo opuesto al de los fermiones ($-\\frac43T_Fn_f$). Con $C_A=3$, gana mientras $n_f\\le16$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const nf = r.pick([15, 16]);
      const b0 = 11 - 2 * nf / 3, b1 = 102 - 38 * nf / 3, as = -4 * Math.PI * b0 / b1;
      return {
        enunciado: 'A dos lazos, $\\mu^2\\dd\\alpha/\\dd\\mu^2=-\\frac{b_0}{4\\pi}\\alpha^2-\\frac{b_1}{16\\pi^2}\\alpha^3$ con $b_1=102-\\frac{38}{3}n_f$. Para $n_f=' + nf + '$, calcula el punto fijo $\\alpha_*$.',
        respuesta: as,
        explicacion: '$b_0=' + b0.toFixed(4) + '$, $b_1=' + b1.toFixed(3) + '$, $\\alpha_*=-4\\pi b_0/b_1\\approx' + as.toFixed(4) + '$ (punto de Banks-Zaks).'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la extrapolación a un lazo del Modelo Estándar sin supersimetría, los tres acoplamientos gauge…',
    opciones: ['casi se cortan, pero forman un pequeño triángulo entre $10^{13}$ y $10^{17}$ GeV.', 'se cortan exactamente a $2\\times10^{16}$ GeV.', 'divergen todos antes de 1 TeV.', 'nunca se acercan entre sí.'],
    correcta: 0,
    explicacion: 'Con $b_i=(41/10,-19/6,-7)$ los cortes dos a dos están en $\\sim10^{13}$, $10^{14.4}$ y $10^{17}$ GeV. En el MSSM (partículas supersimétricas desde $\\sim m_Z$), $b_i=(33/5,1,-3)$ y el corte es casi exacto hacia $10^{16.3}$ GeV.'
  }
]);
