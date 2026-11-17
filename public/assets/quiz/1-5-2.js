/* Banco de preguntas — 1.5.2 Ecuaciones en derivadas parciales */
Quiz.registrar('1.5.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas EDP es <strong>parabólica</strong>?',
    opciones: ['$u_t=D\\,u_{xx}$', '$u_{tt}=c^2u_{xx}$', '$u_{xx}+u_{yy}=0$', '$u_{xx}+u_{yy}=-\\rho/\\varepsilon_0$'],
    correcta: 0,
    explicacion: 'Con $(x,t)$ como variables, la ecuación del calor tiene $A=-D$, $B=0$, $C=0$: $B^2-AC=0$, parabólica. La de ondas es hiperbólica ($B^2-AC=c^2\\gt0$) y las de Laplace y Poisson, elípticas.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const T = r.pick([40, 60, 80, 100, 150]), mu = r.pick([1, 2, 3, 5, 8]);
      const c = Math.sqrt(T / (mu * 1e-3));
      return {
        enunciado: 'Una cuerda de densidad lineal $\\mu=' + mu + '$ g/m se tensa con $T=' + T + '$ N. ¿Con qué velocidad se propagan las ondas transversales?',
        respuesta: c,
        explicacion: '$c=\\sqrt{T/\\mu}=\\sqrt{' + T + '/' + (mu * 1e-3) + '}\\approx' + c.toPrecision(4) + '$ m/s. Cuidado con pasar $\\mu$ a kg/m.'
      };
    },
    unidad: 'm/s', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En una cuerda con un extremo fijo, un pulso que llega al extremo se refleja invertido.',
    correcta: true,
    explicacion: 'Con $u(0,t)=0$, la solución de d\'Alembert equivale a extender la forma inicial de manera impar: llega un pulso imagen de signo opuesto que, sumado al real, mantiene el extremo quieto. En un extremo libre la extensión es par y el pulso vuelve sin invertirse.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const D = r.pick([1.11e-4, 9.7e-5, 1.17e-5]), nombre = D === 1.11e-4 ? 'cobre' : D === 9.7e-5 ? 'aluminio' : 'acero';
      const dx = r.pick([0.5, 1, 2, 5]);
      const dt = Math.pow(dx * 1e-3, 2) / (2 * D);
      return {
        enunciado: 'Simulas la conducción del calor en una barra de ' + nombre + ' ($D=' + D.toExponential(3).replace('e-', '\\times10^{-') + '}\\ \\mathrm{m^2/s}$) con el esquema explícito FTCS y $\\Delta x=' + dx + '$ mm. ¿Cuál es el paso de tiempo máximo estable?',
        respuesta: dt,
        explicacion: 'Von Neumann: $r=D\\Delta t/\\Delta x^2\\le1/2$, luego $\\Delta t\\le\\Delta x^2/(2D)\\approx' + dt.toPrecision(3) + '$ s.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si se duplica la distancia, ¿cuánto aumenta el tiempo característico que tarda el calor en difundirse esa distancia?',
    opciones: ['Se multiplica por 4', 'Se multiplica por 2', 'Se multiplica por $\\sqrt2$', 'No cambia'],
    correcta: 0,
    explicacion: 'El único tiempo que se forma con $L$ y $D$ es $t\\sim L^2/D$ (equivalentemente $\\langle x^2\\rangle=2Dt$). La difusión avanza como $\\sqrt t$: el doble de distancia cuesta el cuádruple de tiempo.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const c = r.pick([1, 2]), x = r.pick([0, 0.5, 1, 1.5]), t = r.pick([0.5, 1, 1.5]);
      const v = 0.5 * (Math.exp(-Math.pow(x - c * t, 2)) + Math.exp(-Math.pow(x + c * t, 2)));
      return {
        enunciado: 'Una cuerda infinita con $c=' + c + '$ parte del reposo con $u(x,0)=\\e^{-x^2}$. Calcula $u(' + x + ',\\,' + t + ')$.',
        respuesta: v,
        explicacion: 'd\'Alembert con velocidad inicial nula: $u=\\tfrac12[f(x-ct)+f(x+ct)]=\\tfrac12[\\e^{-(' + x + '-' + (c * t) + ')^2}+\\e^{-(' + x + '+' + (c * t) + ')^2}]\\approx' + v.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades tiene una función armónica ($\\nabla^2\\phi=0$) en una región sin cargas? Marca todas las correctas.',
    opciones: ['Su valor en cada punto es la media sobre cualquier esfera centrada en él (dentro de la región)', 'No tiene máximos ni mínimos locales en el interior', 'Queda determinada de forma única por sus valores en el borde', 'Su valor máximo se alcanza siempre en el centro de la región', 'Crece necesariamente con la distancia al borde'],
    correctas: [0, 1, 2],
    explicacion: 'Valor medio, principio del máximo (los extremos están en el borde) y unicidad del problema de Dirichlet. De ahí el teorema de Earnshaw: no hay equilibrio electrostático estable en el vacío.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el esquema de salto de rana para la ecuación de ondas, usar un paso de tiempo más grande que $\\Delta x/c$ produce resultados más rápidos y algo menos precisos, pero estables.',
    correcta: false,
    explicacion: 'Es falso: si $C=c\\Delta t/\\Delta x\\gt1$ se viola la condición CFL y el esquema es inestable; el modo en zigzag crece exponencialmente. Físicamente, la información viajaría más de una celda por paso y el esquema no podría «verla».'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El factor de amplificación del esquema FTCS para la difusión es $g=1-4r\\sin^2(k\\Delta x/2)$. ¿Qué modo es el primero en volverse inestable al aumentar $r$?',
    opciones: ['El de longitud de onda más corta, $k\\Delta x=\\pi$ (zigzag)', 'El modo fundamental, de longitud de onda más larga', 'Todos a la vez', 'Ninguno: el esquema es incondicionalmente estable'],
    correcta: 0,
    explicacion: '$g$ es mínimo cuando $\\sin^2(k\\Delta x/2)=1$, es decir para la alternancia $+,-,+,-$. Exigir $g\\ge-1$ en ese modo da $r\\le1/2$. Los modos largos tienen $g\\approx1-Dk^2\\Delta t$, cercano a 1.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(0, 50), b = r.int(0, 50), c = r.int(0, 50), d = r.int(0, 50);
      return {
        enunciado: 'Las cuatro paredes de una caja cuadrada (problema 2D), aisladas entre sí, están a ' + a + ' V, ' + b + ' V, ' + c + ' V y ' + d + ' V. ¿Cuál es el potencial en el centro?',
        respuesta: (a + b + c + d) / 4,
        explicacion: 'Por superposición y simetría, cada pared contribuye con un cuarto de su potencial: $(' + a + '+' + b + '+' + c + '+' + d + ')/4=' + ((a + b + c + d) / 4) + '$ V.'
      };
    },
    unidad: 'V', tolerancia: 0.001, tolAbs: 0.01
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Comprueba que $G(x,t)=\\dfrac{1}{\\sqrt{4\\pi t}}\\e^{-x^2/4t}$ (con $D=1$) satisface $G_t=G_{xx}$. Escribe $G_t/G$ en función de $x$ y $t$.',
    respuesta: 'x^2/(4*t^2)-1/(2*t)', variables: ['x', 't'], dominio: { x: [-2, 2], t: [0.5, 3] },
    explicacion: '$\\ln G=-\\tfrac12\\ln t-x^2/(4t)+\\cte$, luego $G_t/G=-\\frac1{2t}+\\frac{x^2}{4t^2}$. Y $G_x/G=-x/(2t)$, $G_{xx}/G=x^2/(4t^2)-1/(2t)$: coinciden.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'La ecuación de Poisson de la electrostática, $\\nabla^2\\phi=-\\rho/\\varepsilon_0$, se obtiene combinando…',
    opciones: ['la ley de Gauss $\\divg\\mathbf E=\\rho/\\varepsilon_0$ y $\\mathbf E=-\\grad\\phi$', 'la ley de Ohm y la de Joule', 'la ley de Faraday y la de Ampère', 'la conservación de la carga y la ley de Fourier'],
    correcta: 0,
    explicacion: 'Sustituyendo $\\mathbf E=-\\grad\\phi$ (válido en electrostática porque $\\rot\\mathbf E=0$) en la ley de Gauss: $\\divg(-\\grad\\phi)=-\\nabla^2\\phi=\\rho/\\varepsilon_0$.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'La ecuación del calor resuelta hacia atrás en el tiempo (reconstruir la temperatura pasada a partir de la actual) es un problema mal planteado.',
    correcta: true,
    explicacion: 'Cada modo de número de onda $k$ decae como $\\e^{-Dk^2t}$; hacia atrás crece como $\\e^{+Dk^2t}$. Un error minúsculo en los modos cortos se amplifica sin límite: la solución no depende continuamente de los datos (criterio de Hadamard).'
  }
]);
