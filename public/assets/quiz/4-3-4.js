/* Banco de preguntas — 4.3.4 Modelo de Ising y fenómenos críticos */
Quiz.registrar('4.3.4', [
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El modelo de Ising unidimensional con interacciones entre vecinos próximos tiene magnetización espontánea a temperaturas suficientemente bajas pero finitas.',
    correcta: false,
    explicacion: 'La matriz de transferencia da $m\\to0$ cuando $h\\to0$ para todo $T\\gt0$. Una pared de dominio cuesta solo $2J$ pero aporta una entropía $k_B\\ln N$: el orden se destruye a cualquier $T\\gt0$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la temperatura crítica del Ising en la red cuadrada según la teoría de campo medio ($z=4$)?',
    opciones: ['$4J/k_B$', '$2.269J/k_B$', '$2J/k_B$', '$J/k_B$'],
    correcta: 0,
    explicacion: 'Campo medio: $k_BT_c=zJ=4J$. El valor exacto de Onsager es $2.269J/k_B$: el campo medio sobrestima $T_c$ porque desprecia las fluctuaciones.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const J = r.pick([20, 50, 80, 100, 150]);
      const T = J * 2 / Math.log(1 + Math.SQRT2);
      return {
        enunciado: 'Un sistema bidimensional se describe con el Ising de red cuadrada con $J/k_B=' + J + '$ K. ¿Cuál es su temperatura crítica exacta (en K)?',
        respuesta: T,
        explicacion: 'Onsager: $k_BT_c=2J/\\ln(1+\\sqrt2)=2.2692J$, luego $T_c=' + T.toFixed(1) + '$ K.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([1.5, 1.8, 2.0, 2.1, 2.2]);
      const m = Math.pow(1 - Math.pow(Math.sinh(2 / T), -4), 0.125);
      return {
        enunciado: 'Calcula la magnetización espontánea exacta del Ising 2D (red cuadrada) a $T=' + T + '\\,J/k_B$ con $m_0=[1-\\sinh^{-4}(2J/k_BT)]^{1/8}$.',
        respuesta: m,
        explicacion: '$2J/k_BT=' + (2 / T).toFixed(4) + '$ y $m_0=' + m.toFixed(4) + '$. La curva cae como $(T_c-T)^{1/8}$, muy bruscamente cerca de $T_c=2.269$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([1.5, 2.0, 2.269, 3.0]), k = r.pick([2, 4]);
      const p = Math.exp(-2 * k / T);
      return {
        enunciado: 'En una simulación de Metropolis del Ising 2D con $h=0$, $J=k_B=1$ y $T=' + T + '$, se propone invertir un espín cuya suma de vecinos alineados menos antialineados es ' + k + '. ¿Con qué probabilidad se acepta?',
        respuesta: p,
        explicacion: '$\\Delta E=2J\\cdot' + k + '=' + (2 * k) + '$ y se acepta con $\\e^{-\\Delta E/k_BT}=' + p.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿De qué depende la clase de universalidad de una transición de fase continua?',
    opciones: ['De la dimensión espacial', 'De la simetría del parámetro de orden', 'Del alcance de las interacciones', 'Del valor de la temperatura crítica', 'Del tipo de red cristalina'],
    correctas: [0, 1, 2],
    explicacion: 'Los exponentes críticos solo dependen de la dimensión, de la simetría (número de componentes) del parámetro de orden y del alcance de las interacciones. $T_c$ y la red no son universales.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué exponente $\\beta$ (de $m\\sim(T_c-T)^\\beta$) predice la teoría de campo medio?',
    opciones: ['$1/2$', '$1/8$', '$0.326$', '$1$'],
    correcta: 0,
    explicacion: 'Desarrollando $m=\\tanh(m/t)$ se obtiene $m\\approx\\sqrt{3(1-t)}$: $\\beta=1/2$. Los valores $1/8$ y $0.326$ son los del Ising 2D y 3D.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    generar: function (r) {
      const K = r.pick([0.5, 0.8, 1, 1.5, 2]);
      const Kp = 0.5 * Math.log(Math.cosh(2 * K));
      return {
        enunciado: 'Aplica una decimación ($b=2$) a una cadena de Ising con $K=J/k_BT=' + K + '$. ¿Cuánto vale el nuevo acoplamiento $K\'$?',
        respuesta: Kp,
        explicacion: '$K\'=\\tfrac12\\ln\\cosh2K=' + Kp.toFixed(4) + '\\lt K$: el flujo lleva hacia $K=0$ (desorden), lo que refleja la ausencia de transición en 1D.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.001,
    generar: function (r) {
      const par = r.pick([[0.125, 1.75], [0.5, 1], [0.3264, 1.2371]]);
      const d = 1 + par[1] / par[0];
      return {
        enunciado: 'Con los exponentes $\\beta=' + par[0] + '$ y $\\gamma=' + par[1] + '$, ¿qué valor de $\\delta$ da la relación de Widom?',
        respuesta: d,
        explicacion: 'Widom: $\\gamma=\\beta(\\delta-1)\\Rightarrow\\delta=1+\\gamma/\\beta=' + d.toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'En el grupo de renormalización, los exponentes críticos se obtienen de la linealización de la transformación cerca del punto fijo, y por eso no dependen de los detalles microscópicos.',
    correcta: true,
    explicacion: 'Con $\\lambda=R\'(K^*)$, $\\nu=\\ln b/\\ln\\lambda$. Todos los sistemas que fluyen al mismo punto fijo comparten exponentes: es la explicación de la universalidad.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Escribe la longitud de correlación (en espaciados de red) de la cadena de Ising con $h=0$ en función de $K=J/k_BT$.',
    respuesta: '-1/ln(tanh(K))', variables: ['K'], dominio: { K: [0.2, 2] },
    explicacion: '$\\langle s_0s_r\\rangle=(\\tanh K)^r=\\e^{-r/\\xi}$, luego $\\xi=-1/\\ln\\tanh K$, que solo diverge cuando $K\\to\\infty$ ($T\\to0$).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En una simulación de Monte Carlo de una red finita sin campo, ¿por qué se promedia $|m|$ en lugar de $m$?',
    opciones: ['Porque la simetría $m\\to-m$ hace que $\\langle m\\rangle=0$ en un sistema finito', 'Porque $m$ siempre es positivo', 'Porque el algoritmo de Metropolis no conserva el signo', 'Porque $|m|$ tiene menos fluctuaciones térmicas en $T_c$'],
    correcta: 0,
    explicacion: 'En una red finita el sistema acaba invirtiéndose entre los estados $\\pm m_0$ y la media de $m$ es cero; la ruptura de simetría solo es estricta en el límite $N\\to\\infty$.'
  }
]);
