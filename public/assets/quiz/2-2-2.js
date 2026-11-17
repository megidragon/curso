/* Banco de preguntas — 2.2.2 Cálculo de variaciones y principio de Hamilton */
Quiz.registrar('2.2.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué ecuación cumple la función $y(x)$ que hace estacionario $J[y]=\\int F(y,y\',x)\\,\\dd x$ con extremos fijos?',
    opciones: ['$\\dfrac{\\dd}{\\dd x}\\dfrac{\\partial F}{\\partial y\'}-\\dfrac{\\partial F}{\\partial y}=0$', '$\\dfrac{\\partial F}{\\partial y}=0$', '$\\dfrac{\\dd F}{\\dd x}=0$', '$\\dfrac{\\partial F}{\\partial y\'}+\\dfrac{\\partial F}{\\partial y}=0$'],
    correcta: 0,
    explicacion: 'Es la ecuación de Euler-Lagrange, que se obtiene integrando por partes el término $\\frac{\\partial F}{\\partial y\'}\\eta\'$ y aplicando el lema fundamental. $\\partial F/\\partial y=0$ ignora la dependencia en $y\'$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué curva es la braquistócrona (descenso más rápido sin rozamiento entre dos puntos)?',
    opciones: ['Un arco de cicloide', 'La recta que une los puntos', 'Un arco de circunferencia', 'Un arco de parábola'],
    correcta: 0,
    explicacion: 'La identidad de Beltrami da $y(1+y\'^2)=2R$, cuya solución es la cicloide $x=R(\\theta-\\sin\\theta)$, $y=R(1-\\cos\\theta)$. La recta es el camino más corto, no el más rápido; el arco circular (Galileo) se acerca, pero no es óptimo.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El principio de Hamilton afirma que la trayectoria real es siempre un mínimo de la acción $S=\\int(T-V)\\,\\dd t$.',
    correcta: false,
    explicacion: 'La trayectoria real hace la acción <em>estacionaria</em>. Para el oscilador con $T\\gt\\pi/\\omega$ es un punto de silla: hay variaciones que disminuyen la acción. Solo para intervalos cortos (antes del primer punto conjugado) es un mínimo.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const R = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]);
      const t = Math.PI * Math.sqrt(R / 9.81);
      return {
        enunciado: 'Una cuenta se suelta desde el reposo en el punto más alto de una cicloide invertida generada por una rueda de radio $R=' + R + '$ m. ¿Cuánto tarda en llegar al fondo? ($g=9.81$ m/s²)',
        respuesta: t,
        explicacion: 'Sobre la cicloide $\\dd t=\\sqrt{R/g}\\,\\dd\\theta$; hasta el fondo $\\theta=\\pi$: $t=\\pi\\sqrt{R/g}=' + t.toFixed(3) + '$ s. Por la propiedad tautócrona, sería el mismo tiempo desde cualquier punto de partida.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const R = r.int(2, 12);
      return {
        enunciado: 'Una película de jabón une dos anillos coaxiales de radio $R=' + R + '$ cm. ¿A qué separación máxima (en cm) existe todavía un catenoide?',
        respuesta: 1.32549 * R,
        explicacion: 'Con $R=a\\cosh(h/2a)$ y $u=h/2a$: $h/R=2u/\\cosh u$, máxima cuando $u\\tanh u=1$ ($u=1.1997$), donde vale $1.3255$. Luego $h_{\\max}=1.3255\\cdot' + R + '=' + (1.32549 * R).toFixed(2) + '$ cm.'
      };
    },
    unidad: 'cm', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La identidad de Beltrami $F-y\'\\,\\partial F/\\partial y\'=C$ es una primera integral de la ecuación de Euler-Lagrange cuando…',
    opciones: ['$F$ no depende explícitamente de $x$', '$F$ no depende de $y$', '$F$ no depende de $y\'$', '$F$ es cuadrática en $y\'$'],
    correcta: 0,
    explicacion: 'Se demuestra que $\\frac{\\dd}{\\dd x}(F-y\'F_{y\'})=\\partial F/\\partial x$. Si $F$ no depende de $y$, la primera integral es otra: $\\partial F/\\partial y\'=C$. En mecánica, Beltrami es la conservación de la energía.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Halla la función que hace estacionario $J=\\int_0^{\\pi/2}(y\'^2-y^2)\\,\\dd x$ con $y(0)=0$ e $y(\\pi/2)=1$.',
    respuesta: 'sin(x)',
    variables: ['x'], dominio: { x: [0, 1.5] },
    explicacion: 'Euler-Lagrange: $\\frac{\\dd}{\\dd x}(2y\')-(-2y)=0\\Rightarrow y\'\'+y=0$. Con $y=A\\cos x+B\\sin x$: $y(0)=0\\Rightarrow A=0$ y $y(\\pi/2)=1\\Rightarrow B=1$. Es la acción de un oscilador con $\\omega=1$ y $x$ en el papel del tiempo.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m = r.pick([0.2, 0.5, 1, 2]), T = r.pick([1, 1.5, 2, 3]), e = r.pick([0.1, 0.2, 0.3, 0.5]);
      const dS = m * e * e * Math.PI * Math.PI / (4 * T);
      return {
        enunciado: 'Una pelota de ' + m + ' kg se lanza hacia arriba y vuelve en $T=' + T + '$ s. Se compara la trayectoria real con la de prueba $z_{\\text{real}}+\\varepsilon\\sin(\\pi t/T)$, $\\varepsilon=' + e + '$ m. ¿Cuánto vale $\\Delta S=S_{\\text{prueba}}-S_{\\text{real}}$ (en J·s)?',
        respuesta: dS,
        explicacion: 'Como la real es estacionaria y la acción es cuadrática, $\\Delta S=\\frac m2\\varepsilon^2\\int_0^T\\dot\\eta^2\\dd t=\\frac{m\\varepsilon^2\\pi^2}{4T}=' + dS.toFixed(4) + '$ J·s. Es positivo: la trayectoria real es un mínimo.'
      };
    },
    unidad: 'J·s', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿En cuáles de estos problemas la solución es una curva de tipo $y=a\\cosh\\frac{x-x_0}{a}+b$?',
    opciones: ['Cadena colgante de longitud fija', 'Superficie de revolución de área mínima entre dos anillos', 'Braquistócrona', 'Camino más corto en el plano'],
    correctas: [0, 1],
    explicacion: 'Ambos tienen $F\\propto y\\sqrt{1+y\'^2}$ (en la cadena, $y+\\lambda$). La braquistócrona da una cicloide y el camino más corto, una recta.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const dl = r.int(20, 160);
      const d = 6371 * dl * Math.PI / 180;
      return {
        enunciado: 'Dos ciudades están sobre el ecuador, separadas ' + dl + '° de longitud. ¿Cuál es la distancia geodésica entre ellas (en km), con $R_T=6371$ km?',
        respuesta: d,
        explicacion: 'El ecuador es un círculo máximo, así que es geodésica: $d=R\\,\\Delta\\lambda=6371\\cdot' + (dl * Math.PI / 180).toFixed(4) + '=' + d.toFixed(0) + '$ km. Para dos puntos a la misma latitud no nula, en cambio, el paralelo no es geodésica.'
      };
    },
    unidad: 'km', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Quién planteó en 1696, en <em>Acta Eruditorum</em>, el problema de la braquistócrona?',
    opciones: ['Johann Bernoulli', 'Isaac Newton', 'Leonhard Euler', 'William R. Hamilton'],
    correcta: 0,
    explicacion: 'Johann Bernoulli lo propuso en junio de 1696. Newton fue uno de los que lo resolvieron (anónimamente, en 1697). Euler sistematizó el cálculo de variaciones en 1744, y Hamilton formuló su principio en 1834–1835.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En una catenaria $y=a\\cosh(x/a)$ de densidad lineal $\\mu$, el parámetro $a$ es la tensión en el punto más bajo dividida por $\\mu g$.',
    correcta: true,
    explicacion: 'La componente horizontal de la tensión, $T_0$, es la misma en toda la cadena, y la vertical soporta el peso $\\mu g s$ del tramo: $y\'=\\mu g s/T_0$. Como $y\'=\\sinh(x/a)=s/a$, resulta $a=T_0/(\\mu g)$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Para un oscilador de frecuencia $\\omega$, ¿a partir de qué duración $T$ la trayectoria real deja de ser un mínimo de la acción entre extremos fijos?',
    opciones: ['$T=\\pi/\\omega$', '$T=2\\pi/\\omega$', '$T=\\pi/(2\\omega)$', 'Nunca: siempre es mínimo'],
    correcta: 0,
    explicacion: 'Con $\\eta=\\sin(\\pi t/T)$, $\\Delta S=\\frac{m\\varepsilon^2}{2}\\frac T2\\left[(\\pi/T)^2-\\omega^2\\right]$, negativo si $T\\gt\\pi/\\omega$. En $T=\\pi/\\omega$ (medio periodo) aparece el primer punto conjugado.'
  }
]);
