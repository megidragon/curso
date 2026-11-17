/* Banco de preguntas — 2.3.4 Transformaciones canónicas, funciones generatrices y Hamilton-Jacobi */
Quiz.registrar('2.3.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con un grado de libertad, ¿qué condición caracteriza a una transformación canónica $(q,p)\\to(Q,P)$ independiente del tiempo?',
    opciones: ['$\\{Q,P\\}=1$, es decir, conserva el área y la orientación', '$Q=q$', '$\\{Q,P\\}=0$', 'Que conserve la energía'],
    correcta: 0,
    explicacion: 'Con $n=1$ la condición simpléctica $MJM^{\\mathsf T}=J$ se reduce a $\\det M=\\{Q,P\\}=1$. La energía no tiene por qué conservarse en forma: lo que se conserva es la estructura de las ecuaciones de Hamilton.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El intercambio $Q=p$, $P=-q$ es una transformación canónica.',
    correcta: true,
    explicacion: '$\\{Q,P\\}=\\{p,-q\\}=-\\{p,q\\}=\\{q,p\\}=1$. Lo genera $F_1=qQ$. En mecánica hamiltoniana «coordenada» y «momento» son etiquetas intercambiables.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([0.2, 0.5, 1, 2]), k = r.pick([8, 18, 50, 200]), E = r.pick([0.1, 0.25, 0.5, 1]);
      const w = Math.sqrt(k / m);
      return {
        enunciado: 'Un oscilador de masa $m=' + m + '$ kg y constante $k=' + k + '$ N/m tiene energía $E=' + E + '$ J. ¿Cuánto vale su variable de acción $J$?',
        respuesta: E / w,
        explicacion: '$\\omega=\\sqrt{k/m}=' + w.toFixed(4) + '$ rad/s y $J=E/\\omega=' + (E / w).toPrecision(4) + '$ J·s, porque $H=\\omega J$ en variables acción-ángulo.'
      };
    },
    unidad: 'J·s', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para una generatriz de tipo 2, $F_2(q,P,t)$, ¿cuáles son las relaciones de la transformación?',
    opciones: ['$p=\\partial F_2/\\partial q$, $Q=\\partial F_2/\\partial P$, $K=H+\\partial F_2/\\partial t$', '$p=-\\partial F_2/\\partial q$, $Q=\\partial F_2/\\partial P$, $K=H$', '$P=\\partial F_2/\\partial q$, $q=\\partial F_2/\\partial P$, $K=H-\\partial F_2/\\partial t$', '$p=\\partial F_2/\\partial P$, $Q=\\partial F_2/\\partial q$, $K=H$'],
    correcta: 0,
    explicacion: 'Salen de $p\\dot q-H=P\\dot Q-K+\\dd F/\\dd t$ con $F=F_2-QP$. Comprobación: $F_2=qP$ debe dar la identidad: $p=P$, $Q=q$. ✓'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con $Q=q^3$, ¿qué factor $f(q)$ en $P=f(q)\\,p$ hace canónica la transformación ($q\\gt0$)?',
    respuesta: '1/(3*q^2)',
    variables: ['q'], dominio: { q: [0.5, 3] },
    explicacion: '$\\{Q,P\\}=3q^2f(q)=1\\Rightarrow f=1/(3q^2)$. Es la transformación puntual de $F_2=q^3P$: $p=3q^2P$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const th = r.pick([3, 4, 5, 6]), l0 = r.pick([1, 1.5, 2]), l1 = r.pick([0.25, 0.4, 0.5, 0.8]);
      const res = th * Math.pow(l0 / l1, 0.75);
      return {
        enunciado: 'Un péndulo de longitud $' + l0 + '$ m oscila con amplitud $' + th + '^\\circ$. Su longitud se reduce muy lentamente hasta $' + l1 + '$ m. ¿Cuál es la nueva amplitud (en grados)?',
        respuesta: res,
        explicacion: 'La acción $J=E/\\omega\\propto\\ell^{3/2}\\theta_0^2$ es un invariante adiabático, así que $\\theta_1=\\theta_0(\\ell_0/\\ell_1)^{3/4}=' + th + '\\times(' + l0 + '/' + l1 + ')^{0.75}=' + res.toFixed(2) + '^\\circ$.'
      };
    },
    unidad: '°', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const v = r.pick([1, 2, 3, 5]), L0 = r.pick([1, 2, 3]), f = r.pick([2, 3, 4, 5]);
      return {
        enunciado: 'Una partícula rebota entre dos paredes separadas $L_0=' + L0 + '$ m con rapidez $' + v + '$ m/s. Las paredes se acercan muy lentamente hasta $L_0/' + f + '$. ¿Cuál es la rapidez final?',
        respuesta: v * f,
        explicacion: 'La acción $J=\\frac1{2\\pi}\\oint p\\,\\dd q=mvL/\\pi$ es un invariante adiabático: $vL=\\text{cte}$, así que $v_f=' + v + '\\times' + f + '=' + (v * f) + '$ m/s. La energía se multiplica por $' + (f * f) + '$.'
      };
    },
    unidad: 'm/s', tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué afirmaciones sobre la ecuación de Hamilton-Jacobi son correctas?',
    opciones: ['Se obtiene buscando una generatriz que haga nulo el nuevo hamiltoniano.', 'Su solución $S$ cumple $\\dd S/\\dd t=L$ a lo largo de las trayectorias.', 'Las trayectorias son perpendiculares a las superficies $W=\\text{cte}$ (con $\\mathbf p=\\nabla W$).', 'Es una ecuación diferencial ordinaria de segundo orden.'],
    correctas: [0, 1, 2],
    explicacion: 'Es una EDP de primer orden, $H(q,\\partial_qS,t)+\\partial_tS=0$. Con $K=0$ las nuevas variables son constantes; $S$ es la acción; y $\\mathbf p=\\nabla W$ hace a los «rayos» perpendiculares a los «frentes de onda».'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Si en $\\ii\\hbar\\partial_t\\psi=-\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi$ se escribe $\\psi=A\\e^{\\ii S/\\hbar}$ y se toma el límite $\\hbar\\to0$, ¿qué ecuación cumple $S$?',
    opciones: ['$\\partial_tS+\\abs{\\nabla S}^2/2m+V=0$ (Hamilton-Jacobi)', '$\\partial_tS=0$', '$\\nabla^2S=0$', 'La ecuación de Liouville'],
    correcta: 0,
    explicacion: 'La parte real da $\\partial_tS+\\abs{\\nabla S}^2/2m+V=\\frac{\\hbar^2}{2m}\\nabla^2A/A$, y el miembro derecho desaparece cuando $\\hbar\\to0$. La fase de la onda es la acción clásica: base de la aproximación WKB.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'En variables acción-ángulo, la filamentación de una mancha de condiciones iniciales del péndulo se reduce a una cizalla lineal $\\theta\\to\\theta+\\omega(J)\\,t$.',
    correcta: true,
    explicacion: 'Como $J$ es constante y $\\dot\\theta=\\omega(J)$, cada punto se desplaza horizontalmente con una velocidad que depende solo de su $J$. Si $\\omega$ varía con $J$ (péndulo), la mancha se inclina cada vez más, que en $(q,p)$ se ve como una espiral.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para la partícula libre de masa $m=2$, la solución completa de Hamilton-Jacobi es $S=\\alpha q-\\alpha^2t/(2m)$. Con $\\alpha=6$, ¿cuál es $q(t)$ si $\\beta=\\partial S/\\partial\\alpha=-1$? Escríbelo en función de $t$.',
    respuesta: '3*t-1',
    variables: ['t'], dominio: { t: [0, 3] },
    explicacion: '$\\partial S/\\partial\\alpha=q-\\alpha t/m=q-3t=-1$, así que $q=3t-1$: movimiento uniforme con velocidad $\\alpha/m=3$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Según la regla de Bohr-Sommerfeld $\\oint p\\,\\dd q=2\\pi n\\hbar$ (sin corrección de Maslov), ¿cuáles son los niveles de energía de un oscilador armónico?',
    opciones: ['$E_n=n\\hbar\\omega$', '$E_n=n^2\\hbar\\omega$', '$E_n=\\hbar\\omega/n$', '$E_n=(n+\\tfrac12)\\hbar\\omega$ exactamente con esta regla'],
    correcta: 0,
    explicacion: '$\\oint p\\,\\dd q=2\\pi J=2\\pi E/\\omega=2\\pi n\\hbar\\Rightarrow E_n=n\\hbar\\omega$. La mecánica cuántica da $(n+\\frac12)\\hbar\\omega$: el $\\frac12$ es la corrección de Maslov, que aparece en la aproximación WKB por los dos puntos de retorno.'
  }
]);
