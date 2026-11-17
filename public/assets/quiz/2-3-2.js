/* Banco de preguntas — 2.3.2 Ecuaciones de Hamilton, flujo en el espacio fase y teorema de Liouville */
Quiz.registrar('2.3.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuáles son las ecuaciones canónicas de Hamilton?',
    opciones: ['$\\dot q=\\partial H/\\partial p,\\ \\ \\dot p=-\\partial H/\\partial q$', '$\\dot q=-\\partial H/\\partial p,\\ \\ \\dot p=\\partial H/\\partial q$', '$\\dot q=\\partial H/\\partial q,\\ \\ \\dot p=\\partial H/\\partial p$', '$\\dot p=\\partial H/\\partial q,\\ \\ \\dot q=\\partial H/\\partial p$'],
    correcta: 0,
    explicacion: 'Con $H=p^2/2m+V$: $\\dot q=p/m$ (relación velocidad-momento) y $\\dot p=-V\'(q)=F$ (segunda ley de Newton). El signo menos va en la ecuación del momento.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El teorema de Liouville afirma que, en un sistema hamiltoniano, una región del espacio fase conserva su forma con el tiempo.',
    correcta: false,
    explicacion: 'Solo conserva su volumen (área, con un grado de libertad). La forma puede deformarse muchísimo: en el péndulo una mancha se estira en filamentos porque el periodo depende de la energía.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([0.2, 0.5, 1, 2]), b = r.pick([0.05, 0.1, 0.2, 0.3]);
      let t = r.pick([2, 5, 10, 20]);
      while (b * t / m > 6) t = t / 2; // fracciones legibles (no menores que e^-6)
      const f = Math.exp(-b / m * t);
      return {
        enunciado: 'Un oscilador de masa $m=' + m + '$ kg con rozamiento viscoso $F=-b\\dot q$, $b=' + b + '$ kg/s. ¿Qué fracción del área inicial ocupa una mancha de estados tras $t=' + t + '$ s?',
        respuesta: f,
        explicacion: 'La divergencia del flujo es $-b/m=-' + (b / m).toFixed(3) + '\\ \\mathrm{s^{-1}}$, así que $A/A_0=\\e^{-bt/m}=' + f.toPrecision(4) + '$. No depende de la constante del muelle ni de la forma de la mancha.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones son consecuencias del teorema de Liouville para sistemas hamiltonianos?',
    opciones: ['No pueden existir atractores (puntos o ciclos límite que atraigan una región de volumen positivo).', 'Una densidad $\\rho(H)$ que solo depende de la energía es estacionaria.', 'La entropía de grano grueso no puede crecer.', 'Todas las trayectorias son periódicas.'],
    correctas: [0, 1],
    explicacion: 'Un atractor contraería volúmenes, prohibido. $\\partial_t\\rho=-\\{\\rho,H\\}=-\\rho\'(H)\\{H,H\\}=0$. Lo que es constante es la entropía fina; la de grano grueso sí crece por filamentación. Y con más de un grado de libertad hay trayectorias no periódicas (cuasiperiódicas o caóticas).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const w = r.pick([1, 2, 3]), h = r.pick([0.01, 0.02, 0.05]), N = r.pick([100, 200, 500]);
      const f = Math.pow(1 + h * h * w * w, N);
      return {
        enunciado: 'Integras un oscilador de frecuencia $\\omega=' + w + '$ rad/s con Euler explícito y paso $h=' + h + '$ s. ¿Por qué factor se multiplica la energía tras $N=' + N + '$ pasos?',
        respuesta: f,
        explicacion: 'El jacobiano de un paso es $1+h^2\\omega^2=' + (1 + h * h * w * w).toFixed(4) + '$; el área de la elipse (proporcional a la energía) se multiplica por él en cada paso: $(1+h^2\\omega^2)^N=' + f.toPrecision(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un punto fijo de un sistema hamiltoniano de un grado de libertad está en un máximo del potencial. ¿Qué tipo de punto es?',
    opciones: ['Una silla, con autovalores reales $\\pm\\kappa$.', 'Un centro, con autovalores $\\pm\\ii\\omega$.', 'Un nodo estable, con dos autovalores negativos.', 'Un foco inestable.'],
    correcta: 0,
    explicacion: 'Con $V\'\'\\lt0$, la linealización da $\\lambda^2=-V\'\'/m\\gt0$: $\\lambda=\\pm\\kappa$. Los autovalores hamiltonianos vienen en pares $\\pm\\lambda$ (traza nula), así que nodos y focos estables o inestables son imposibles.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para $H=\\dfrac{p^2}{2}+\\dfrac{q^4}{4}-q$, escribe $\\dot p$ como función de $q$.',
    respuesta: '1-q^3',
    variables: ['q'], dominio: { q: [-2, 2] },
    explicacion: '$\\dot p=-\\partial H/\\partial q=-(q^3-1)=1-q^3$. El equilibrio está en $q=1$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El método RK4 conserva exactamente el área del espacio fase al integrar un oscilador armónico.',
    correcta: false,
    explicacion: 'Para el oscilador, el determinante de un paso de RK4 es $1-(h\\omega)^6/72+(h\\omega)^8/576\\lt1$: contrae ligeramente el área y la energía decae de forma sistemática. Euler simpléctico y Verlet sí tienen determinante 1.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m = r.pick([0.1, 0.2, 0.5, 1]), w = r.pick([2, 4, 5, 10]), E = r.pick([0.05, 0.1, 0.2, 0.5]);
      return {
        enunciado: 'Calcula el área encerrada en el espacio fase por la órbita de energía $E=' + E + '$ J de un oscilador armónico de masa $m=' + m + '$ kg y $\\omega=' + w + '$ rad/s.',
        respuesta: 2 * Math.PI * E / w,
        explicacion: 'La órbita es una elipse de semiejes $\\sqrt{2E/m\\omega^2}$ y $\\sqrt{2mE}$; su área es $\\pi\\times$producto $=2\\pi E/\\omega=' + (2 * Math.PI * E / w).toPrecision(4) + '$ J·s. No depende de $m$.'
      };
    },
    unidad: 'J·s', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué forma tiene la ecuación de Liouville para la densidad $\\rho(q,p,t)$ de un ensemble?',
    opciones: ['$\\partial_t\\rho+\\{\\rho,H\\}=0$', '$\\partial_t\\rho=\\{\\rho,H\\}$', '$\\partial_t\\rho+\\nabla^2\\rho=0$', '$\\partial_t\\rho=0$ siempre'],
    correcta: 0,
    explicacion: 'De la continuidad $\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)=0$ y $\\nabla\\cdot\\mathbf v=0$ queda $\\partial_t\\rho+\\mathbf v\\cdot\\nabla\\rho=0$, es decir $\\partial_t\\rho+\\{\\rho,H\\}=0$: la derivada total $\\dd\\rho/\\dd t$ es nula. Su análogo cuántico es la ecuación de von Neumann.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Un sistema no hamiltoniano obedece $\\dot q=p-q^3$, $\\dot p=-q$. Calcula la divergencia de su campo de velocidades, $\\nabla\\cdot\\mathbf v$, como función de $q$ y $p$.',
    respuesta: '-3*q^2',
    variables: ['q', 'p'], dominio: { q: [-2, 2], p: [-2, 2] },
    explicacion: '$\\partial_q(p-q^3)+\\partial_p(-q)=-3q^2$. Las áreas se contraen a una tasa local $3q^2$, salvo sobre la recta $q=0$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Para una partícula en un potencial central, el volumen $\\dd r\\,\\dd\\theta\\,\\dd\\dot r\\,\\dd\\dot\\theta$ ocupado por un conjunto de estados se conserva con el tiempo, igual que el volumen canónico $\\dd r\\,\\dd\\theta\\,\\dd p_r\\,\\dd p_\\theta$.',
    correcta: false,
    explicacion: 'Liouville se refiere a variables canónicas. Como $p_\\theta=mr^2\\dot\\theta$, $\\dd p_r\\,\\dd p_\\theta=m^2r^2\\,\\dd\\dot r\\,\\dd\\dot\\theta$: el volumen en velocidades es el canónico dividido por $m^2r^2$, y cambia cuando cambia $r$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con $H=(\\mathbf p-q\\mathbf A)^2/2m+q\\phi$, ¿qué da la ecuación de Hamilton $\\dot{\\mathbf r}=\\partial H/\\partial\\mathbf p$?',
    opciones: ['$\\dot{\\mathbf r}=(\\mathbf p-q\\mathbf A)/m$', '$\\dot{\\mathbf r}=\\mathbf p/m$', '$\\dot{\\mathbf r}=(\\mathbf p+q\\mathbf A)/m$', '$\\dot{\\mathbf r}=q\\mathbf A/m$'],
    correcta: 0,
    explicacion: 'Derivando el cuadrado, $\\partial H/\\partial\\mathbf p=(\\mathbf p-q\\mathbf A)/m$: la velocidad corresponde al momento cinético $m\\mathbf v=\\mathbf p-q\\mathbf A$, no al canónico. La otra ecuación, combinada con esta, da la fuerza de Lorentz $q(\\mathbf E+\\mathbf v\\times\\mathbf B)$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el principio de Hamilton en el espacio fase, $\\delta\\int(p\\dot q-H)\\,\\dd t=0$, ¿por qué no hace falta fijar $p$ en los extremos?',
    opciones: ['Porque el integrando no contiene $\\dot p$, así que al integrar por partes no aparecen términos de borde en $\\delta p$.', 'Porque $p$ se conserva siempre.', 'Porque $p$ es función de $q$.', 'Sí hay que fijarlo; si no, no se obtienen las ecuaciones de Hamilton.'],
    correcta: 0,
    explicacion: 'Solo se integra por partes el término $p\\,\\delta\\dot q$, que da el borde $[p\\,\\delta q]$, nulo si $\\delta q=0$ en los extremos. Los $\\delta p$ aparecen sin derivar y basta con que su coeficiente $\\dot q-\\partial H/\\partial p$ se anule.'
  }
]);
