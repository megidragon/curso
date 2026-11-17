/* Banco de preguntas — 4.1.4 Teoría cinética de los gases */
Quiz.registrar('4.1.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según la teoría cinética, la temperatura absoluta de un gas ideal es proporcional a…',
    opciones: ['la energía cinética media de traslación de sus moléculas', 'la velocidad media de sus moléculas', 'el número de choques por segundo', 'la masa de sus moléculas'],
    correcta: 0,
    explicacion: '$\\langle\\tfrac12mv^2\\rangle=\\tfrac32k_BT$. La velocidad media es proporcional a $\\sqrt T$, no a $T$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const gas = r.pick([['He', 4.0026], ['N₂', 28.0134], ['O₂', 31.998], ['Ar', 39.948], ['CO₂', 44.0095]]);
      const T = r.pick([200, 250, 300, 400, 500, 800]);
      const v = Math.sqrt(3 * 1.380649e-23 * T / (gas[1] * 1.66053906660e-27));
      return {
        enunciado: 'Calcula la velocidad cuadrática media $v_{\\rm rms}$ de las moléculas de ' + gas[0] + ' ($M=' + gas[1] + '$ g/mol) a ' + T + ' K.',
        respuesta: v,
        explicacion: '$v_{\\rm rms}=\\sqrt{3k_BT/m}=\\sqrt{3RT/M}\\approx' + v.toFixed(0) + '$ m/s. Recuerda pasar $M$ a kg/mol.'
      };
    },
    unidad: 'm/s', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Ordena correctamente las velocidades características de la distribución de Maxwell.',
    opciones: ['$v_p\\lt\\langle v\\rangle\\lt v_{\\rm rms}$', '$\\langle v\\rangle\\lt v_p\\lt v_{\\rm rms}$', '$v_{\\rm rms}\\lt\\langle v\\rangle\\lt v_p$', '$v_p=\\langle v\\rangle=v_{\\rm rms}$'],
    correcta: 0,
    explicacion: 'En unidades de $\\sqrt{k_BT/m}$: $v_p=\\sqrt2=1.414$, $\\langle v\\rangle=\\sqrt{8/\\pi}=1.596$, $v_{\\rm rms}=\\sqrt3=1.732$. La cola de altas velocidades desplaza la media por encima del máximo.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En la teoría cinética elemental, la viscosidad de un gas diluido no depende de su presión.',
    correcta: true,
    explicacion: '$\\eta\\approx\\tfrac13nm\\langle v\\rangle\\lambda$ con $\\lambda=1/(\\sqrt2n\\sigma)$: la densidad se cancela. Lo predijo y comprobó Maxwell. Falla cuando $\\lambda$ se hace comparable al recipiente.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const p = r.pick([1e5, 1e4, 1e3, 100, 1]), T = r.pick([273, 300, 350]), d = 0.37e-9;
      const lam = 1.380649e-23 * T / (Math.SQRT2 * Math.PI * d * d * p);
      return {
        enunciado: 'Calcula el recorrido libre medio del N₂ (diámetro efectivo $d=0.37$ nm) a ' + T + ' K y ' + p + ' Pa.',
        respuesta: lam,
        explicacion: '$\\lambda=k_BT/(\\sqrt2\\pi d^2p)\\approx' + lam.toExponential(3) + '$ m. Es inversamente proporcional a la presión.'
      };
    },
    unidad: 'm', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const par = r.pick([[['H₂', 2.016], ['O₂', 31.998]], [['He', 4.0026], ['Ar', 39.948]], [['N₂', 28.0134], ['CO₂', 44.0095]], [['Ne', 20.180], ['Kr', 83.798]]]);
      const q = Math.sqrt(par[1][1] / par[0][1]);
      return {
        enunciado: 'Dos gases, ' + par[0][0] + ' ($M=' + par[0][1] + '$ g/mol) y ' + par[1][0] + ' ($M=' + par[1][1] + '$ g/mol), a la misma temperatura y densidad numérica efunden por el mismo orificio. ¿Cuál es el cociente de flujos $\\Phi_1/\\Phi_2$ (1 = ' + par[0][0] + ', 2 = ' + par[1][0] + ')?',
        respuesta: q,
        explicacion: '$\\Phi=\\tfrac14n\\langle v\\rangle\\propto1/\\sqrt M$ (ley de Graham): $\\sqrt{' + par[1][1] + '/' + par[0][1] + '}\\approx' + q.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre el recorrido libre medio $\\lambda$ de un gas de esferas duras de diámetro $d$.',
    opciones: ['$\\lambda=1/(\\sqrt2\\,n\\pi d^2)$', 'A temperatura constante, $\\lambda\\propto1/p$', 'El factor $\\sqrt2$ procede de la velocidad relativa media', 'La sección eficaz es $\\pi(d/2)^2$'],
    correctas: [0, 1, 2],
    explicacion: 'Dos esferas chocan si sus centros distan menos de $d$: $\\sigma=\\pi d^2$, cuatro veces la sección geométrica. $\\langle v_r\\rangle=\\sqrt2\\langle v\\rangle$ da el $\\sqrt2$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En unidades con $m/(k_BT)=1$, escribe la distribución de una componente de la velocidad, $\\phi(v_x)$, normalizada en $(-\\infty,\\infty)$.',
    respuesta: 'exp(-x^2/2)/sqrt(2*pi)', variables: ['x'], dominio: { x: [-3, 3] },
    explicacion: '$\\phi(v_x)=\\sqrt{m/2\\pi k_BT}\\,\\e^{-mv_x^2/2k_BT}$; con $m/k_BT=1$, $\\phi=\\e^{-x^2/2}/\\sqrt{2\\pi}$: una gaussiana de varianza $k_BT/m$ (escribe la variable como <code>x</code>).'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'A la misma temperatura, las moléculas de H₂ y de O₂ tienen la misma energía cinética media de traslación.',
    correcta: true,
    explicacion: '$\\langle\\tfrac12mv^2\\rangle=\\tfrac32k_BT$ no depende de la masa. El H₂, 16 veces más ligero, es 4 veces más rápido.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const T = r.pick([250, 273, 300]), gas = r.pick([['N₂', 28.0134], ['O₂', 31.998], ['CO₂', 44.0095]]);
      const H = 1.380649e-23 * T / (gas[1] * 1.66053906660e-27 * 9.81);
      return {
        enunciado: 'Calcula la altura de escala $H=k_BT/(mg)$ de una atmósfera isoterma de ' + gas[0] + ' ($M=' + gas[1] + '$ g/mol) a ' + T + ' K, en metros ($g=9.81$ m/s²).',
        respuesta: H,
        explicacion: '$H=k_BT/(mg)=RT/(Mg)\\approx' + H.toFixed(0) + '$ m. La densidad cae un factor $\\e$ cada $H$.'
      };
    },
    unidad: 'm', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'El flujo de moléculas que atraviesa un orificio pequeño por unidad de área y tiempo es…',
    opciones: ['$\\tfrac14n\\langle v\\rangle$', '$n\\langle v\\rangle$', '$\\tfrac12n\\langle v\\rangle$', '$\\tfrac13n v_{\\rm rms}$'],
    correcta: 0,
    explicacion: 'Integrando $v\\cos\\theta$ sobre el hemisferio con peso $\\sin\\theta\\,\\dd\\theta\\,\\dd\\varphi/4\\pi$ se obtiene el factor $\\tfrac14$: la mitad de las moléculas va hacia la pared y su componente normal media es $\\langle v\\rangle/2$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Con la fórmula de Chapman-Enskog $\\eta=\\frac{5}{16d^2}\\sqrt{mk_BT/\\pi}$, ¿en qué factor cambia la viscosidad de un gas de esferas duras al pasar de 300 K a 1200 K?',
    respuesta: 2, tolerancia: 0.005,
    explicacion: '$\\eta\\propto\\sqrt T$: $\\sqrt{1200/300}=2$. (Los gases reales crecen algo más deprisa, porque su diámetro efectivo disminuye con la temperatura.)'
  }
]);
