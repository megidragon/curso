/* Banco de preguntas — 7.2.4 Magnetismo y superconductividad */
Quiz.registrar('7.2.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué tipo de magnetismo tiene una susceptibilidad negativa, pequeña e independiente de la temperatura?',
    opciones: ['Diamagnetismo', 'Paramagnetismo de Curie', 'Ferromagnetismo', 'Antiferromagnetismo'],
    correcta: 0,
    explicacion: 'El campo induce corrientes orbitales que se le oponen (precesión de Larmor): $\\chi=-\\mu_0nZe^2\\langle r^2\\rangle/6m\\sim-10^{-5}$, sin dependencia térmica.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const chi = Math.round(r.uniform(1, 9) * 10) / 10, T1 = r.pick([300, 200, 77]), T2 = r.pick([4.2, 10, 20, 50]);
      return {
        enunciado: 'Un paramagneto ideal tiene $\\chi=' + chi + '\\times10^{-4}$ a ' + T1 + ' K. ¿Cuánto vale $\\chi$ a ' + T2 + ' K? (Da el número, por ejemplo <code>0.0021</code>.)',
        respuesta: chi * 1e-4 * T1 / T2,
        explicacion: 'Ley de Curie, $\\chi\\propto1/T$: $\\chi=' + chi + '\\times10^{-4}\\times' + T1 + '/' + T2 + '=' + (chi * 1e-4 * T1 / T2).toExponential(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const opc = r.pick([[0.5, 2, 'S = 1/2, L = 0'], [2.5, 2, 'S = 5/2, L = 0 (Mn²⁺, Fe³⁺)'], [3.5, 2, 'S = 7/2, L = 0 (Gd³⁺)'], [1.5, 2, 'S = 3/2, L = 0']]);
      const p = opc[1] * Math.sqrt(opc[0] * (opc[0] + 1));
      return {
        enunciado: 'Calcula el número efectivo de magnetones $p_{\\rm ef}=g_J\\sqrt{J(J+1)}$ de un ion con ' + opc[2] + ', es decir $J=' + opc[0] + '$ y $g_J=2$.',
        respuesta: p,
        explicacion: '$p_{\\rm ef}=2\\sqrt{' + opc[0] + '\\times' + (opc[0] + 1) + '}=' + p.toFixed(3) + '$. Con $L=0$ el momento es de espín puro.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El paramagnetismo de Pauli de los electrones de conducción sigue la ley de Curie, $\\chi\\propto1/T$.',
    correcta: false,
    explicacion: 'Por el principio de exclusión, solo los electrones cerca de $E_F$ pueden invertir su espín: $\\chi_P=\\mu_0\\mu_B^2g(E_F)$, casi independiente de $T$ y del orden de $k_BT/E_F$ veces menor que la de Curie.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Por encima de su temperatura de Curie, la susceptibilidad de un ferromagneto en campo medio es…',
    opciones: ['$\\chi=C/(T-T_c)$', '$\\chi=C/T$', '$\\chi=C/(T+T_c)$', '$\\chi=-1$'],
    correcta: 0,
    explicacion: 'Linealizando $M=\\frac{C}{\\mu_0T}(B+\\lambda M)$ se obtiene la ley de Curie-Weiss $\\chi=C/(T-T_c)$, con $T_c=C\\lambda/\\mu_0$. Diverge al acercarse a $T_c$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const t = r.pick([0.3, 0.5, 0.7, 0.8, 0.9, 0.95]);
      let lo = 1e-6, hi = 1;
      for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (m - Math.tanh(m / t) > 0) hi = m; else lo = m; }
      const m = (lo + hi) / 2;
      return {
        enunciado: 'En campo medio ($J=1/2$, sin campo), resuelve $m=\\tanh(m/t)$ para $t=T/T_c=' + t + '$.',
        respuesta: m,
        explicacion: 'La solución no trivial (por ejemplo por bisección) es $m=' + m.toFixed(4) + '$. Cerca de $T_c$, $m\\approx\\sqrt3\\,t\\sqrt{1-t}$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas propiedades caracterizan a un superconductor (tipo I) por debajo de $T_c$ y de $B_c$?',
    opciones: ['Resistencia eléctrica nula en corriente continua', 'Expulsión del campo magnético del interior (efecto Meissner)', 'Susceptibilidad $\\chi=+1$', 'Un gap de energía en el espectro de excitaciones electrónicas'],
    correctas: [0, 1, 3],
    explicacion: 'El superconductor es un diamagneto perfecto ($\\chi=-1$, no $+1$): $\\mathbf B=0$ en su interior. Además tiene resistencia nula y un gap $2\\Delta$ para romper pares.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El efecto Meissner se deduce simplemente de que la resistencia sea nula.',
    correcta: false,
    explicacion: 'Un conductor perfecto cumpliría $\\dot{\\mathbf B}=0$: conservaría el flujo que tuviera al enfriarse. El superconductor expulsa el campo aunque estuviera dentro antes: es un estado termodinámico con $\\mathbf B=0$, lo que London incorporan imponiendo $\\rot\\mathbf J_s=-(n_se^2/m)\\mathbf B$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const lam = r.pick([16, 34, 37, 39, 50]), x = r.int(10, 120);
      return {
        enunciado: 'Un superconductor grueso tiene $\\lambda_L=' + lam + '$ nm. ¿Qué fracción $B/B_0$ del campo exterior queda a ' + x + ' nm de la superficie?',
        respuesta: Math.exp(-x / lam),
        explicacion: '$B=B_0\\e^{-x/\\lambda_L}=\\e^{-' + x + '/' + lam + '}=' + Math.exp(-x / lam).toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Escribe la longitud de penetración de London $\\lambda_L$ en función de $m$, $n$ (densidad superconductora), $e$ y $\\mu_0$ (variables <code>m</code>, <code>n</code>, <code>e</code>, <code>mu</code>).',
    respuesta: 'sqrt(m/(mu*n*e^2))', variables: ['m', 'n', 'e', 'mu'], dominio: { m: [0.5, 2], n: [0.5, 2], e: [0.5, 2], mu: [0.5, 2] },
    explicacion: 'De $\\nabla^2\\mathbf B=\\mu_0n_se^2\\mathbf B/m$ se lee $\\lambda_L^2=m/(\\mu_0n_se^2)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Tc = r.pick([1.175, 3.722, 7.193, 9.25, 4.154]);
      const D = 1.764 * 8.617333e-5 * Tc * 1000;
      return {
        enunciado: 'Según la teoría BCS, ¿cuánto vale $\\Delta(0)$ (en meV) de un superconductor con $T_c=' + Tc + '$ K? ($k_B=8.617\\times10^{-5}$ eV/K)',
        respuesta: D,
        explicacion: '$\\Delta(0)=1.764\\,k_BT_c=' + D.toFixed(4) + '$ meV. Equivale a $2\\Delta(0)=3.53\\,k_BT_c$.'
      };
    },
    unidad: 'meV', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué observación experimental indicó que los fonones intervienen en la superconductividad convencional?',
    opciones: ['El efecto isotópico: $T_c\\propto M^{-1/2}$ al cambiar la masa de los isótopos', 'La cuantización del flujo en unidades de $h/e$', 'Que los mejores conductores (Cu, Ag) son los mejores superconductores', 'Que $T_c$ aumenta con el campo magnético'],
    correcta: 0,
    explicacion: 'Como $\\omega_D\\propto M^{-1/2}$ y $k_BT_c\\approx1.13\\hbar\\omega_De^{-1/N(0)V}$, $T_c$ depende de la masa iónica. El cuanto de flujo es $h/2e$ (pares); Cu y Ag no son superconductores precisamente porque su acoplamiento electrón-fonón es débil.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    enunciado: 'Calcula el cuanto de flujo superconductor $\\Phi_0=h/2e$ en unidades de $10^{-15}$ Wb ($h=6.62607015\\times10^{-34}$ J s, $e=1.602176634\\times10^{-19}$ C).',
    respuesta: 2.067833848, unidad: '×10⁻¹⁵ Wb', tolerancia: 0.002,
    explicacion: '$\\Phi_0=h/2e=2.068\\times10^{-15}$ Wb. El factor 2 revela que los portadores de la supercorriente son pares de electrones.'
  }
]);
