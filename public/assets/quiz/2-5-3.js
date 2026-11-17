/* Banco de preguntas — 2.5.3 Grupos de Lorentz y de Poincaré */
Quiz.registrar('2.5.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué condición define a una transformación de Lorentz $\\Lambda$?',
    opciones: ['$\\Lambda^T\\eta\\Lambda=\\eta$', '$\\Lambda^T\\Lambda=\\mathbb 1$', '$\\det\\Lambda=1$', '$\\Lambda=\\Lambda^T$'],
    correcta: 0,
    explicacion: 'Conservar el intervalo $\\eta_{\\mu\\nu}\\Delta x^\\mu\\Delta x^\\nu$ para toda separación equivale a $\\Lambda^T\\eta\\Lambda=\\eta$. $\\Lambda^T\\Lambda=\\mathbb 1$ define las matrices ortogonales (rotaciones euclídeas); los boosts son simétricos pero no todas las $\\Lambda$ lo son, y $\\det\\Lambda=\\pm1$ es consecuencia, no definición.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    enunciado: '¿Cuántos parámetros reales independientes tiene el grupo de Poincaré en el espacio-tiempo de 4 dimensiones?',
    respuesta: 10, tolerancia: 0.001,
    explicacion: '4 traslaciones + 3 rotaciones + 3 boosts = 10. En general, $d(d+1)/2$ en dimensión $d$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El producto de dos boosts en direcciones no paralelas es otro boost puro.',
    correcta: false,
    explicacion: 'Es un boost seguido de una rotación (rotación de Thomas-Wigner). Los boosts no forman un subgrupo, lo que se refleja en el álgebra: $[K_i,K_j]=-\\varepsilon_{ijk}J_k$ es una rotación.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([0.2, 0.3, 0.5, 0.8, 1.0]), b = r.pick([0.4, 0.6, 0.7, 1.1]);
      const v = Math.tanh(a + b);
      return {
        enunciado: 'Se componen dos boosts en la misma dirección con rapideces $\\phi_1=' + a + '$ y $\\phi_2=' + b + '$. ¿Cuál es la velocidad del boost resultante, en unidades de $c$?',
        respuesta: v,
        explicacion: 'Como $\\e^{\\phi_1K}\\e^{\\phi_2K}=\\e^{(\\phi_1+\\phi_2)K}$, la rapidez total es $' + (a + b).toFixed(2) + '$ y $\\beta=\\tanh(' + (a + b).toFixed(2) + ')\\approx' + v.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b1 = r.pick([0.5, 0.6, 0.8, 0.9]), b2 = r.pick([0.5, 0.6, 0.8]);
      const g1 = 1 / Math.sqrt(1 - b1 * b1), g2 = 1 / Math.sqrt(1 - b2 * b2);
      const th = Math.acos((g1 + g2) / (1 + g1 * g2)) * 180 / Math.PI;
      return {
        enunciado: 'Se compone un boost de $\\beta_1=' + b1 + '$ en $x$ con otro de $\\beta_2=' + b2 + '$ en $y$. ¿Cuál es el ángulo de la rotación de Wigner, en grados?',
        respuesta: th,
        explicacion: '$\\gamma_1=' + g1.toFixed(4) + '$, $\\gamma_2=' + g2.toFixed(4) + '$, $\\cos\\theta_W=\\frac{\\gamma_1+\\gamma_2}{1+\\gamma_1\\gamma_2}$, de donde $\\theta_W\\approx' + th.toFixed(2) + '^\\circ$.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b = r.pick([0.3, 0.5, 0.6, 0.7, 0.8]);
      const g = 1 / Math.sqrt(1 - b * b), d = 360 * (g - 1);
      return {
        enunciado: 'Una partícula recorre una órbita circular con $\\beta=' + b + '$. ¿Cuántos grados precesa por vuelta, por efecto Thomas, un giróscopo que transporta?',
        respuesta: d,
        explicacion: 'La precesión por vuelta es $2\\pi(\\gamma-1)$, en sentido retrógrado: $360^\\circ\\times' + (g - 1).toFixed(4) + '\\approx' + d.toFixed(2) + '^\\circ$.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas relaciones de conmutación son correctas con los generadores reales $J_i$ (rotaciones) y $K_i$ (boosts) usados en la clase? Marca todas.',
    opciones: ['$[J_1,J_2]=J_3$', '$[K_1,K_2]=-J_3$', '$[J_1,K_2]=K_3$', '$[K_1,K_2]=K_3$', '$[J_1,J_1]=J_1$'],
    correctas: [0, 1, 2],
    explicacion: 'El álgebra es $[J_i,J_j]=\\varepsilon_{ijk}J_k$, $[J_i,K_j]=\\varepsilon_{ijk}K_k$ y $[K_i,K_j]=-\\varepsilon_{ijk}J_k$. Dos boosts conmutan a una rotación, no a un boost, y todo generador conmuta consigo mismo.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué componente del grupo de Lorentz contiene la paridad $P=\\operatorname{diag}(1,-1,-1,-1)$?',
    opciones: ['$\\det\\Lambda=-1$, $\\Lambda^0{}_0\\ge1$', '$\\det\\Lambda=+1$, $\\Lambda^0{}_0\\ge1$', '$\\det\\Lambda=-1$, $\\Lambda^0{}_0\\le-1$', '$\\det\\Lambda=+1$, $\\Lambda^0{}_0\\le-1$'],
    correcta: 0,
    explicacion: '$\\det P=(+1)(-1)^3=-1$ y $P^0{}_0=1$: es ortócrona e impropia ($L^\\uparrow_-$). La inversión temporal tiene $\\det=-1$ y $\\Lambda^0{}_0=-1$; $PT=-\\mathbb 1$ tiene $\\det=+1$ y $\\Lambda^0{}_0=-1$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el elemento $(0,1)$ de la matriz $\\exp(\\phi K_1)$ en función de <code>f</code> $=\\phi$.',
    respuesta: 'sinh(f)', variables: ['f'], dominio: { f: [-2, 2] },
    explicacion: 'Como $K_1^2=\\Pi$ y $K_1^3=K_1$, la parte impar de la serie es $K_1\\sinh\\phi$, así que el elemento $(0,1)$ es $\\sinh\\phi=\\gamma\\beta$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const E = r.pick([2, 3, 5, 10]), m = r.pick([0.5, 1.0, 1.4, 1.8]);
      const p = Math.sqrt(E * E - m * m);
      return {
        enunciado: 'Una partícula tiene $E=' + E + '$ GeV y $|\\mathbf p|c=' + p.toFixed(4) + '$ GeV. ¿Cuál es su masa, en GeV/$c^2$?',
        respuesta: m,
        explicacion: '$mc^2=\\sqrt{E^2-p^2c^2}=' + m + '$ GeV. La masa es el valor del Casimir $P_\\mu P^\\mu=m^2c^2$, igual en todos los sistemas.'
      };
    },
    unidad: 'GeV/c²', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Por qué un fotón tiene solo dos estados de polarización, aunque su espín sea 1?',
    opciones: ['Porque no tiene masa: sus estados se clasifican por la helicidad, que solo toma los valores $\\pm1$.', 'Porque el estado con proyección 0 se desintegra.', 'Porque la paridad prohíbe el tercer estado.', 'Porque el espín del fotón es en realidad 1/2.'],
    correcta: 0,
    explicacion: 'Para $m=0$ no existe sistema de reposo; el grupo pequeño no es $SO(3)$ y los estados se etiquetan por la helicidad $\\lambda$, con $W^\\mu=\\lambda\\hbar P^\\mu$. Para el fotón, $\\lambda=\\pm1$: dos polarizaciones circulares.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'En $SL(2,\\mathbb C)$, la matriz que representa una rotación de $2\\pi$ es $-\\mathbb 1$, y por eso los espinores cambian de signo al girar una vuelta completa.',
    correcta: true,
    explicacion: 'Una rotación de ángulo $\\theta$ alrededor de $z$ es $A=\\operatorname{diag}(\\e^{-\\ii\\theta/2},\\e^{\\ii\\theta/2})$, que en $\\theta=2\\pi$ vale $-\\mathbb 1$. Como $\\pm A$ dan la misma $\\Lambda$, los cuadrivectores no lo notan, pero los espinores sí (interferometría de neutrones, 1975).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En la representación de matrices $5\\times5$ del grupo de Poincaré, ¿a qué es igual $[K_1,T_0]$, siendo $T_\\mu$ el generador de traslaciones en $x^\\mu$?',
    opciones: ['$T_1$', '$0$', '$T_0$', '$J_1$'],
    correcta: 0,
    explicacion: 'Un boost mezcla la componente temporal con la espacial: $[K_i,T_0]=T_i$ y $[K_i,T_j]=\\delta_{ij}T_0$. Por eso la energía (asociada a $T_0$) no es invariante bajo boosts, aunque sí lo es bajo rotaciones ($[J_i,T_0]=0$).'
  }
]);
