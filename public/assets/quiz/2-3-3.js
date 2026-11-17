/* Banco de preguntas — 2.3.3 Corchetes de Poisson */
Quiz.registrar('2.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con el convenio $\\{f,g\\}=\\sum_i(\\partial_{q_i}f\\,\\partial_{p_i}g-\\partial_{p_i}f\\,\\partial_{q_i}g)$, ¿cuánto vale $\\{q_i,p_j\\}$?',
    opciones: ['$\\delta_{ij}$', '$-\\delta_{ij}$', '$0$', '$1$ para todo $i,j$'],
    correcta: 0,
    explicacion: '$\\{q_i,p_j\\}=\\sum_k\\partial_{q_k}q_i\\,\\partial_{p_k}p_j=\\sum_k\\delta_{ik}\\delta_{jk}=\\delta_{ij}$. Su versión cuántica es $[\\hat q_i,\\hat p_j]=\\ii\\hbar\\delta_{ij}$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(2, 4), b = r.int(1, 3), q = r.pick([0.5, 1, 1.5, 2]), p = r.pick([0.5, 1, 2]);
      const v = a * Math.pow(q, a - 1) * b * Math.pow(p, b - 1);
      return {
        enunciado: 'Calcula el valor de $\\{q^{' + a + '},\\,p^{' + b + '}\\}$ en el punto $q=' + q + '$, $p=' + p + '$.',
        respuesta: v,
        explicacion: '$\\{q^a,p^b\\}=\\partial_q(q^a)\\,\\partial_p(p^b)=a\\,b\\,q^{a-1}p^{b-1}=' + a + '\\cdot' + b + '\\cdot' + q + '^{' + (a - 1) + '}\\cdot' + p + '^{' + (b - 1) + '}=' + v.toPrecision(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una función $f(q,p)$ sin dependencia explícita del tiempo es una constante del movimiento si y solo si $\\{f,H\\}=0$.',
    correcta: true,
    explicacion: 'Porque $\\dot f=\\{f,H\\}+\\partial_tf=\\{f,H\\}$. Leído al revés, $\\{H,f\\}=0$ dice que $H$ es invariante bajo la transformación generada por $f$: es el teorema de Noether.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $\\{L_y,L_z\\}$?',
    opciones: ['$L_x$', '$-L_x$', '$L_y L_z$', '$0$'],
    correcta: 0,
    explicacion: '$\\{L_i,L_j\\}=\\epsilon_{ijk}L_k$ y $\\epsilon_{yzx}=+1$ (permutación cíclica de $xyz$). En cuántica: $[\\hat L_y,\\hat L_z]=\\ii\\hbar\\hat L_x$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades cumple el corchete de Poisson (y también el conmutador de matrices)?',
    opciones: ['Antisimetría', 'Identidad de Jacobi', 'Regla de Leibniz', 'Conmutatividad: $\\{f,g\\}=\\{g,f\\}$'],
    correctas: [0, 1, 2],
    explicacion: 'Ambos son álgebras de Lie: bilineales, antisimétricos y con identidad de Jacobi; además cumplen Leibniz ($[AB,C]=A[B,C]+[A,C]B$). Al ser antisimétrico no puede ser conmutativo, salvo que sea nulo.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para $H=\\dfrac{p^2}{2}+\\dfrac{q^4}{4}$, calcula $\\{\\{q,H\\},H\\}$ como función de $q$ y $p$.',
    respuesta: '-q^3',
    variables: ['q', 'p'], dominio: { q: [-2, 2], p: [-2, 2] },
    explicacion: '$\\{q,H\\}=\\partial_pH=p$ y $\\{p,H\\}=-\\partial_qH=-q^3$. Es $\\ddot q$: la ley de Newton para la fuerza $-q^3$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const q0 = r.pick([5, 10, 20]), v0 = r.pick([2, 3, 4, 6]), t = r.pick([0.5, 1, 1.5, 2]);
      const q = q0 + v0 * t - 0.5 * 9.81 * t * t;
      return {
        enunciado: 'Con $H=p^2/2m+mgq$ ($g=9.81$ m/s²), los corchetes anidados dan $\\mathcal Lq=p/m$, $\\mathcal L^2q=-g$ y $\\mathcal L^3q=0$. Una piedra parte de $q_0=' + q0 + '$ m con $p_0/m=' + v0 + '$ m/s. Calcula $q$ en $t=' + t + '$ s.',
        respuesta: q,
        explicacion: 'La serie de Lie se corta: $q=q_0+(p_0/m)t-\\tfrac12gt^2=' + q0 + '+' + (v0 * t) + '-' + (0.5 * 9.81 * t * t).toFixed(3) + '=' + q.toFixed(3) + '$ m.'
      };
    },
    unidad: 'm', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([2, 4, 6, 8]);
      return {
        enunciado: 'Una partícula se mueve de forma acotada en el potencial $V=c\\,q^{' + n + '}$ con $c\\gt0$. Usando $\\{qp,H\\}=2T-qV\'$, calcula $\\expval T/\\expval V$.',
        respuesta: n / 2,
        explicacion: 'El promedio de $\\dd(qp)/\\dd t$ es cero en un movimiento acotado, así que $2\\expval T=\\expval{qV\'}=n\\expval V$ y $\\expval T/\\expval V=n/2=' + (n / 2) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué transformación genera $G=p_x$ mediante $\\delta f=\\varepsilon\\{f,G\\}$?',
    opciones: ['Una traslación $x\\to x+\\varepsilon$', 'Una rotación alrededor de $z$', 'Un cambio de $p_x$ en $\\varepsilon$', 'La evolución temporal'],
    correcta: 0,
    explicacion: '$\\delta x=\\varepsilon\\{x,p_x\\}=\\varepsilon$ y $\\delta p_x=\\varepsilon\\{p_x,p_x\\}=0$. Por eso, si $H$ es invariante bajo traslaciones, $\\{p_x,H\\}=0$ y el momento se conserva.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'La regla de Dirac $\\{f,g\\}\\to[\\hat f,\\hat g]/\\ii\\hbar$ puede aplicarse de forma consistente a todos los polinomios en $q$ y $p$.',
    correcta: false,
    explicacion: 'El teorema de Groenewold-van Hove prueba que no existe tal asignación para todos los polinomios a la vez (funciona hasta grado 2). Además hay ambigüedades de orden, como $qp\\to\\hat q\\hat p$ o $\\tfrac12(\\hat q\\hat p+\\hat p\\hat q)$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Calcula $\\{L_z,\\,x^2+y^2\\}$ con $L_z=xp_y-yp_x$. Escribe el resultado en función de $x$ e $y$.',
    respuesta: '0',
    variables: ['x', 'y'], dominio: { x: [-2, 2], y: [-2, 2] },
    explicacion: '$\\{L_z,x\\}=y$ y $\\{L_z,y\\}=-x$, así que $\\{L_z,x^2+y^2\\}=2x\\,y+2y(-x)=0$. Los escalares rotacionales tienen corchete nulo con $\\mathbf L$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el problema de Kepler, $\\{A_i,A_j\\}=-2mH\\epsilon_{ijk}L_k$. ¿Qué álgebra forman $\\mathbf L$ y $\\mathbf D=\\mathbf A/\\sqrt{-2mE}$ en órbitas ligadas?',
    opciones: ['$\\mathfrak{so}(4)$, la de las rotaciones en cuatro dimensiones', '$\\mathfrak{so}(3)$ solamente', 'Un álgebra conmutativa', '$\\mathfrak{so}(3,1)$, la de Lorentz'],
    correcta: 0,
    explicacion: 'Con $E\\lt0$: $\\{L_i,L_j\\}=\\epsilon_{ijk}L_k$, $\\{L_i,D_j\\}=\\epsilon_{ijk}D_k$, $\\{D_i,D_j\\}=\\epsilon_{ijk}L_k$: es $\\mathfrak{so}(4)$. Para $E\\gt0$ el signo cambia y sale $\\mathfrak{so}(3,1)$. Pauli usó esta simetría para resolver el átomo de hidrógeno.'
  }
]);
