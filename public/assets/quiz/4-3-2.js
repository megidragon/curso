/* Banco de preguntas — 4.3.2 Gas ideal de Fermi */
Quiz.registrar('4.3.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cómo depende la energía de Fermi de un gas de fermiones no relativista de su densidad $n$?',
    opciones: ['$\\varepsilon_F\\propto n^{2/3}$', '$\\varepsilon_F\\propto n^{1/3}$', '$\\varepsilon_F\\propto n$', '$\\varepsilon_F\\propto n^{4/3}$'],
    correcta: 0,
    explicacion: '$k_F=(3\\pi^2n)^{1/3}$ y $\\varepsilon_F=\\hbar^2k_F^2/2m\\propto n^{2/3}$. En el límite ultrarrelativista, $\\varepsilon_F\\approx p_Fc\\propto n^{1/3}$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const n = r.pick([1.4, 2.65, 5.86, 8.47, 18.1]);
      const hbar = 1.054571817e-34, me = 9.1093837015e-31, eV = 1.602176634e-19;
      const e = hbar * hbar * Math.pow(3 * Math.PI * Math.PI * n * 1e28, 2 / 3) / (2 * me) / eV;
      return {
        enunciado: 'Un metal tiene $n=' + n + '\\times10^{28}$ electrones de conducción por m³. Calcula su energía de Fermi en el modelo de electrones libres (en eV).',
        respuesta: e,
        explicacion: '$\\varepsilon_F=\\frac{\\hbar^2}{2m_e}(3\\pi^2n)^{2/3}=' + e.toFixed(2) + '$ eV. Los metales tienen energías de Fermi de unos pocos eV, es decir, $T_F\\sim10^4$–$10^5$ K.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'A $T=0$ un gas ideal de fermiones ejerce presión, aunque sus partículas no interactúen.',
    correcta: true,
    explicacion: 'Es la presión de degeneración, $P_0=\\tfrac25n\\varepsilon_F$: comprimir el gas obliga a ocupar estados de momento mayor (principio de Pauli), lo que aumenta la energía.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const t = r.pick([0.005, 0.01, 0.02, 0.05]);
      const v = Math.PI * Math.PI * t / 2;
      return {
        enunciado: 'Un gas de electrones está a $T=' + t + '\\,T_F$. ¿Cuánto vale su calor específico $C_V/(Nk_B)$ según Sommerfeld?',
        respuesta: v,
        explicacion: '$C_V/Nk_B=\\frac{\\pi^2}{2}\\frac{T}{T_F}=4.935\\times' + t + '=' + v.toFixed(4) + '$, muy por debajo del valor clásico 1.5.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué el calor específico electrónico de un metal a temperatura ambiente es mucho menor que $\\tfrac32Nk_B$?',
    opciones: ['Porque solo los electrones a menos de $\\sim k_BT$ de la superficie de Fermi pueden excitarse', 'Porque los electrones están ligados a los iones', 'Porque la interacción de Coulomb congela su movimiento', 'Porque la energía de Fermi es menor que $k_BT$'],
    correcta: 0,
    explicacion: 'Los electrones profundos no pueden ganar una energía $\\sim k_BT$: los estados de destino ya están ocupados (Pauli). Solo una fracción $\\sim T/T_F\\approx0.005$ participa.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Señala las afirmaciones correctas sobre el potencial químico de un gas de Fermi ideal tridimensional no relativista.',
    opciones: ['A $T=0$ coincide con $\\varepsilon_F$', 'Disminuye ligeramente al aumentar $T$ cuando $T\\ll T_F$', 'Es negativo a temperaturas $T\\gg T_F$', 'Aumenta como $T^2$ a baja temperatura'],
    correctas: [0, 1, 2],
    explicacion: 'Sommerfeld: $\\mu=\\varepsilon_F[1-\\frac{\\pi^2}{12}(T/T_F)^2]$, que baja porque $g(\\varepsilon)$ crece con $\\varepsilon$. A alta $T$ el gas es clásico y $\\mu=k_BT\\ln(n\\lambda_T^3/2)\\lt0$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.02,
    generar: function (r) {
      const g = r.pick([0.695, 1.35, 1.38, 2.08]), th = r.pick([100, 200, 343, 428]);
      const b = 12 * Math.pow(Math.PI, 4) / 5 * 8.314462618 / Math.pow(th, 3) * 1e3;
      const T = Math.sqrt(g / b);
      return {
        enunciado: 'Un metal tiene $\\gamma=' + g + '\\ \\mathrm{mJ\\,mol^{-1}K^{-2}}$ y temperatura de Debye $\\Theta_D=' + th + '$ K. ¿A qué temperatura son iguales las contribuciones electrónica ($\\gamma T$) y de red ($\\beta T^3$, con $\\beta=\\frac{12\\pi^4}{5}R/\\Theta_D^3$)?',
        respuesta: T,
        explicacion: '$\\beta=' + b.toFixed(4) + '\\ \\mathrm{mJ\\,mol^{-1}K^{-4}}$ y $T^*=\\sqrt{\\gamma/\\beta}=' + T.toFixed(2) + '$ K. Por debajo de $T^*$ domina el término lineal de los electrones.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Según la teoría de electrones degenerados no relativistas, una enana blanca más masiva tiene un radio mayor.',
    correcta: false,
    explicacion: 'Minimizando $E=aM^{5/3}/R^2-bM^2/R$ se obtiene $R\\propto M^{-1/3}$: más masa, menor radio. Al aumentar la masa los electrones se vuelven relativistas y $R\\to0$ en el límite de Chandrasekhar.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué propiedad de la ecuación de estado ultrarrelativista, $P\\propto n^{4/3}$, causa la existencia de una masa máxima de las enanas blancas?',
    opciones: ['La energía cinética y la gravitatoria escalan ambas como $1/R$, y no hay radio de equilibrio estable', 'La presión se anula a densidades grandes', 'La velocidad de los electrones supera a la de la luz', 'Los electrones dejan de ser fermiones'],
    correcta: 0,
    explicacion: 'Con $E_c\\propto M^{4/3}/R$ y $E_g\\propto-M^2/R$, la energía total es $(c\'M^{4/3}-bM^2)/R$: si $M$ supera $(c\'/b)^{3/2}$, la energía disminuye sin límite al comprimir y la estrella colapsa.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const mue = r.pick([2, 2.1538, 2.5, 1.5]);
      const v = 5.825 / (mue * mue);
      return {
        enunciado: 'Con $M_{\\rm Ch}=5.825\\,M_\\odot/\\mu_e^2$, calcula la masa límite (en masas solares) de una enana blanca con $\\mu_e=' + mue + '$ nucleones por electrón.',
        respuesta: v,
        explicacion: '$M_{\\rm Ch}=5.825/' + mue + '^2=' + v.toFixed(3) + '\\,M_\\odot$. La masa límite depende solo de constantes fundamentales y de la composición, a través de $\\mu_e$.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para un gas de Fermi tridimensional degenerado, escribe la energía interna por partícula $U/(N\\varepsilon_F)$ en función de $t=T/T_F$ a orden $t^2$ (desarrollo de Sommerfeld).',
    respuesta: '3/5 + pi^2*t^2/4', variables: ['t'], dominio: { t: [0, 0.2] },
    explicacion: '$U=\\tfrac35N\\varepsilon_F\\left[1+\\tfrac{5\\pi^2}{12}t^2\\right]$, luego $U/(N\\varepsilon_F)=\\tfrac35+\\tfrac{\\pi^2}{4}t^2$. El término $\\tfrac35$ es la energía del estado fundamental ($\\int_0^1u^{3/2}\\dd u/\\int_0^1u^{1/2}\\dd u$) y el término en $t^2$ da $C_V=\\tfrac{\\pi^2}{2}Nk_Bt$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la representación $C/T$ frente a $T^2$ de las medidas de calor específico de un metal a baja temperatura, ¿qué da la ordenada en el origen?',
    opciones: ['El coeficiente electrónico $\\gamma$', 'La temperatura de Debye', 'El coeficiente fonónico $\\beta$', 'La energía de Fermi directamente'],
    correcta: 0,
    explicacion: '$C/T=\\gamma+\\beta T^2$ es una recta en la variable $T^2$: ordenada $\\gamma$ (electrones) y pendiente $\\beta$ (fonones, de donde sale $\\Theta_D$).'
  }
]);
