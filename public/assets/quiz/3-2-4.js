/* Banco de preguntas — 3.2.4 Formulación covariante del electromagnetismo (signatura +,−,−,−) */
Quiz.registrar('3.2.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con $x^\\mu=(ct,\\mathbf x)$, ¿cuál es la cuadricorriente?',
    opciones: ['$J^\\mu=(c\\rho,\\mathbf J)$', '$J^\\mu=(\\rho,\\mathbf J)$', '$J^\\mu=(\\rho/c,\\mathbf J)$', '$J^\\mu=(c\\rho,-\\mathbf J)$'],
    correcta: 0,
    explicacion: '$J^\\mu=\\rho_0u^\\mu=\\gamma\\rho_0(c,\\mathbf v)=(c\\rho,\\mathbf J)$. Así $\\partial_\\mu J^\\mu=\\partial_t\\rho+\\nabla\\cdot\\mathbf J$, la ecuación de continuidad. La última opción es la versión covariante $J_\\mu$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con $F^{\\mu\\nu}=\\partial^\\mu A^\\nu-\\partial^\\nu A^\\mu$, $A^\\mu=(\\phi/c,\\mathbf A)$ y signatura $(+,-,-,-)$, ¿cuánto vale $F^{0i}$?',
    opciones: ['$-E^i/c$', '$+E^i/c$', '$-B^i$', '$E^i$'],
    correcta: 0,
    explicacion: '$F^{0i}=\\frac1c\\partial_tA^i+\\partial_i\\frac{\\phi}{c}=-\\frac1c\\left(-\\partial_i\\phi-\\partial_tA^i\\right)=-E^i/c$. Con la signatura $(-,+,+,+)$ (Griffiths) el signo es el opuesto.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas cantidades son invariantes bajo transformaciones de Lorentz? Marca todas.',
    opciones: ['$E^2-c^2B^2$', '$\\mathbf E\\cdot\\mathbf B$', '$E^2+c^2B^2$', '$|\\mathbf E|$'],
    correctas: [0, 1],
    explicacion: 'Son, salvo factores, $F_{\\mu\\nu}F^{\\mu\\nu}=2(B^2-E^2/c^2)$ y $F_{\\mu\\nu}G^{\\mu\\nu}=-4\\mathbf E\\cdot\\mathbf B/c$. $E^2+c^2B^2$ es proporcional a la densidad de energía, que es la componente $T^{00}$ de un tensor y cambia con el sistema.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'V/m', tolerancia: 0.01,
    generar: function (r) {
      const B = r.pick([0.2, 0.5, 1, 2]), b = r.pick([0.3, 0.5, 0.6, 0.8]);
      const g = 1 / Math.sqrt(1 - b * b), E = g * b * 299792458 * B;
      return {
        enunciado: 'En el laboratorio solo hay un campo magnético uniforme $B=' + B + '$ T en $\\hat{\\mathbf z}$. ¿Qué módulo tiene el campo eléctrico que mide un observador que se mueve a $' + b + 'c$ en la dirección $x$?',
        respuesta: E,
        explicacion: '$E\'_y=\\gamma(E_y-vB_z)=-\\gamma vB$, con $\\gamma=' + g.toFixed(4) + '$: $|E\'|=' + E.toExponential(3) + '$ V/m.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si en un sistema de referencia el campo es puramente eléctrico, existe otro sistema inercial en el que es puramente magnético.',
    correcta: false,
    explicacion: 'Falso. $E^2-c^2B^2$ es invariante: si vale $E^2\\gt0$ en un sistema, no puede valer $-c^2B\'^2\\lt0$ en otro. Un boost puede añadir campo magnético, pero nunca eliminar el eléctrico.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const b = r.pick([0.5, 0.6, 0.8, 0.9, 0.95]);
      const g = 1 / Math.sqrt(1 - b * b);
      return {
        enunciado: 'Una carga se mueve con $\\beta=' + b + '$. A la misma distancia de su posición actual, ¿cuál es el cociente entre su campo eléctrico en la dirección perpendicular al movimiento y en la dirección del movimiento?',
        respuesta: g * g * g,
        explicacion: 'El factor angular es $(1-\\beta^2)/(1-\\beta^2\\sin^2\\psi)^{3/2}$: vale $\\gamma$ en $\\psi=\\pi/2$ y $1/\\gamma^2$ en $\\psi=0$. El cociente es $\\gamma^3=' + (g * g * g).toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué ecuaciones de Maxwell contiene $\\partial_\\mu F^{\\mu\\nu}=\\mu_0J^\\nu$?',
    opciones: ['La ley de Gauss y la de Ampère-Maxwell', 'La ley de Faraday y $\\nabla\\cdot\\mathbf B=0$', 'Las cuatro', 'Solo la ecuación de continuidad'],
    correcta: 0,
    explicacion: 'Con $\\nu=0$ sale $\\nabla\\cdot\\mathbf E=\\rho/\\varepsilon_0$ y con $\\nu=i$ la ley de Ampère-Maxwell. Las homogéneas están en $\\partial_\\mu G^{\\mu\\nu}=0$ (o en la identidad de Bianchi), que se cumple automáticamente si $F=\\partial A-\\partial A$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula $F_{\\mu\\nu}F^{\\mu\\nu}$ para un campo magnético puro de módulo $B$ (sin campo eléctrico). Escribe el resultado en función de <code>B</code>.',
    respuesta: '2*B^2', variables: ['B'], dominio: { B: [0.5, 3] },
    explicacion: 'Solo contribuyen las componentes espaciales, $F_{ij}F^{ij}=\\sum_{i\\neq j}(\\varepsilon^{ijk}B^k)^2=2B^2$. En general $F_{\\mu\\nu}F^{\\mu\\nu}=2(B^2-E^2/c^2)$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La fuerza de Lorentz covariante $\\dd p^\\mu/\\dd\\tau=qF^{\\mu\\nu}u_\\nu$ conserva automáticamente $u_\\mu u^\\mu=c^2$ gracias a la antisimetría de $F^{\\mu\\nu}$.',
    correcta: true,
    explicacion: '$\\frac{\\dd}{\\dd\\tau}(u_\\mu u^\\mu)=2u_\\mu\\dot u^\\mu=\\frac{2q}{m}F^{\\mu\\nu}u_\\mu u_\\nu=0$, porque se contrae un tensor antisimétrico con uno simétrico.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'A/m²', tolerancia: 0.01,
    generar: function (r) {
      const rho0 = r.pick([0.5, 1, 2, 5]), b = r.pick([0.3, 0.6, 0.8]);
      const g = 1 / Math.sqrt(1 - b * b), J = g * rho0 * 1e-6 * b * 299792458;
      return {
        enunciado: 'Una nube de carga con densidad propia $\\rho_0=' + rho0 + '\\ \\mu\\mathrm{C/m^3}$ se mueve a $' + b + 'c$. ¿Qué densidad de corriente $J$ mide el laboratorio?',
        respuesta: J,
        explicacion: '$J=\\gamma\\rho_0v$, con $\\gamma=' + g.toFixed(4) + '$: $J=' + J.toPrecision(4) + '$ A/m². El factor $\\gamma$ viene de la contracción del volumen.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Del lagrangiano $\\mathcal L=-\\frac{1}{4\\mu_0}F_{\\mu\\nu}F^{\\mu\\nu}-J_\\mu A^\\mu$, ¿cuánto vale $\\partial\\mathcal L/\\partial(\\partial_\\mu A_\\nu)$?',
    opciones: ['$-F^{\\mu\\nu}/\\mu_0$', '$-F^{\\mu\\nu}/(4\\mu_0)$', '$-J^\\nu$', '$+F^{\\nu\\mu}/(2\\mu_0)$'],
    correcta: 0,
    explicacion: '$\\delta(F_{\\alpha\\beta}F^{\\alpha\\beta})=4F^{\\alpha\\beta}\\partial_\\alpha\\delta A_\\beta$, así que la derivada es $-\\frac{4}{4\\mu_0}F^{\\mu\\nu}$. Con $\\partial\\mathcal L/\\partial A_\\nu=-J^\\nu$, Euler-Lagrange da $\\partial_\\mu F^{\\mu\\nu}=\\mu_0J^\\nu$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La acción $\\int\\left(-\\frac{1}{4\\mu_0}F^2-J_\\mu A^\\mu\\right)\\dd^4x$ es invariante bajo $A_\\mu\\to A_\\mu-\\partial_\\mu\\lambda$ si y solo si…',
    opciones: ['la carga se conserva: $\\partial_\\mu J^\\mu=0$', 'se está en el calibre de Lorenz', '$\\lambda$ cumple $\\Box\\lambda=0$', 'no hay cargas'],
    correcta: 0,
    explicacion: 'El cambio es $\\int J^\\mu\\partial_\\mu\\lambda=\\int\\partial_\\mu(J^\\mu\\lambda)-\\int\\lambda\\,\\partial_\\mu J^\\mu$. El primer término es de superficie; el segundo se anula para todo $\\lambda$ solo si $\\partial_\\mu J^\\mu=0$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const E = 1, B = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]);
      return {
        enunciado: 'En unidades con $c=1$, en el sistema S hay $\\mathbf E=1\\,\\hat{\\mathbf y}$ y $\\mathbf B=' + B + '\\,\\hat{\\mathbf z}$. ¿Qué módulo tiene el campo eléctrico en el sistema donde $\\mathbf B\'=0$?',
        respuesta: Math.sqrt(E * E - B * B),
        explicacion: 'Por el invariante $E^2-B^2=E\'^2-0$: $E\'=\\sqrt{1-' + B + '^2}=' + Math.sqrt(1 - B * B).toFixed(4) + '$. El sistema se mueve con $v=B/E=' + B + '$ en la dirección $\\mathbf E\\times\\mathbf B$.'
      };
    }
  }
]);
