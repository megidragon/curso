/* Banco de preguntas — 5.3.3 Perturbaciones estacionarias, método variacional y WKB */
Quiz.registrar('5.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la corrección de primer orden a la energía de un nivel no degenerado $\\ket{n^{(0)}}$?',
    opciones: ['$\\mel{n^{(0)}}{H\'}{n^{(0)}}$', '$\\sum_{m\\ne n}|H\'_{mn}|^2/(E_n-E_m)$', '$\\mel{n^{(0)}}{H_0}{n^{(0)}}$', '$|H\'_{nn}|^2$'],
    correcta: 0,
    explicacion: 'Proyectando la ecuación de orden 1 sobre $\\bra{n^{(0)}}$ se obtiene $E_n^{(1)}=H\'_{nn}$: el valor medio de la perturbación en el estado sin perturbar. La suma es la corrección de segundo orden.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La corrección de segundo orden a la energía del estado fundamental nunca es positiva.',
    correcta: true,
    explicacion: 'Todos los denominadores $E_0^{(0)}-E_m^{(0)}$ son negativos y los numeradores $|H\'_{m0}|^2\\ge0$. Los niveles conectados se repelen y el más bajo solo puede bajar.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const l = r.pick([0.01, 0.02, 0.03, 0.05, 0.08]);
      const v = 0.5 + 0.75 * l - 21 / 8 * l * l;
      return {
        enunciado: 'Para $H=\\tfrac12p^2+\\tfrac12x^2+\\lambda x^4$ ($\\hbar=m=\\omega=1$) con $\\lambda=' + l + '$, calcula $E_0$ a segundo orden: $E_0\\approx\\tfrac12+\\tfrac34\\lambda-\\tfrac{21}8\\lambda^2$.',
        respuesta: v,
        explicacion: '$E_0=0.5+' + (0.75 * l).toFixed(4) + '-' + (21 / 8 * l * l).toFixed(5) + '=' + v.toFixed(5) + '$.'
      };
    },
    tolerancia: 0.0005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const F = r.int(10, 300);
      const d = 3 * 5.29177210903e-11 * F * 1e5 * 1e3;
      return {
        enunciado: 'Un átomo de hidrógeno en $n=2$ está en un campo de $' + F + '\\ \\mathrm{kV/cm}$. ¿Cuánto se desplaza (en valor absoluto) el nivel más afectado? ($a_0=5.292\\times10^{-11}$ m)',
        respuesta: d,
        explicacion: '$3ea_0F=3\\times5.292\\times10^{-11}\\ \\mathrm m\\times' + F + '\\times10^5\\ \\mathrm{V/m}\\times e=' + d.toFixed(3) + '\\ \\mathrm{meV}$.'
      };
    },
    unidad: 'meV', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'En el efecto Stark lineal del nivel $n=2$ del hidrógeno, ¿qué afirmaciones son ciertas?',
    opciones: ['Los estados $\\ket{21,\\pm1}$ no se desplazan a primer orden', 'Los estados buenos son combinaciones de $2s$ y $2p_0$', 'El estado $1s$ también tiene efecto Stark lineal', 'El único elemento de matriz no nulo es $\\mel{200}{z}{210}=-3a_0$'],
    correctas: [0, 1, 3],
    explicacion: 'Por paridad y simetría axial solo $\\mel{200}{z}{210}$ es no nulo. El $1s$ no es degenerado y $\\mel{100}{z}{100}=0$: su efecto Stark es cuadrático.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'El principio variacional garantiza que, para cualquier función de prueba normalizada $\\psi$…',
    opciones: ['$\\expval{H}_\\psi\\ge E_0$', '$\\expval{H}_\\psi\\le E_0$', '$\\expval{H}_\\psi=E_0$ si $\\psi$ es real', '$\\expval{H}_\\psi\\ge E_1$'],
    correcta: 0,
    explicacion: 'Desarrollando $\\psi=\\sum c_n\\ket n$: $\\expval H=\\sum|c_n|^2E_n\\ge E_0$. Es una cota superior del fundamental.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const k = r.pick([0.5, 1, 2, 3, 4]);
      // E(b) = b/2 + k*3/(16 b^2) para V = k x^4
      const b = Math.pow(0.75 * k, 1 / 3), E = b / 2 + 3 * k / (16 * b * b);
      return {
        enunciado: 'Con la gaussiana $\\e^{-bx^2}$ y $\\hbar=m=1$, $E(b)=\\tfrac b2+\\tfrac{3k}{16b^2}$ para $V=kx^4$ con $k=' + k + '$. ¿Cuánto vale el mínimo de $E(b)$?',
        respuesta: E,
        explicacion: '$E\'(b)=\\tfrac12-\\tfrac{3k}{8b^3}=0\\Rightarrow b=(3k/4)^{1/3}=' + b.toFixed(4) + '$, y $E_{\\min}=' + E.toFixed(4) + '$, una cota superior del valor exacto ($\\approx2\\,\\%$ por debajo).'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si la función de prueba tiene un error de orden $\\epsilon$ respecto al fundamental, el error en la energía variacional es de orden…',
    opciones: ['$\\epsilon^2$', '$\\epsilon$', '$\\sqrt\\epsilon$', '$\\epsilon^0$ (no se reduce)'],
    correcta: 0,
    explicacion: 'Con $\\psi=\\ket0+\\epsilon\\ket\\chi$, $\\expval H-E_0\\propto\\epsilon^2$: la energía es estacionaria en el fundamental. Por eso funciones mediocres dan energías buenas.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(0, 6), w = r.pick([1, 2, 0.5]);
      return {
        enunciado: 'Aplica Bohr-Sommerfeld $\\oint p\\,\\dd x=2\\pi\\hbar(n+\\tfrac12)$ al oscilador armónico con $\\hbar=1$ y $\\omega=' + w + '$. ¿Energía del nivel $n=' + n + '$?',
        respuesta: w * (n + 0.5),
        explicacion: 'La órbita es una elipse de área $2\\pi E/\\omega$; igualando a $2\\pi(n+\\frac12)$ sale $E=(n+\\frac12)\\omega=' + (w * (n + 0.5)) + '$, exacto en este caso.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La aproximación WKB es más precisa para los niveles más bajos de un pozo que para los altos.',
    correcta: false,
    explicacion: 'Es al revés: WKB es el límite semiclásico, válido cuando la longitud de onda local varía poco en una longitud de onda, lo que mejora al crecer $n$. Para $V=|x|$ el error es $9.5\\,\\%$ en $n=0$ y $0.03\\,\\%$ en $n=10$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const U = r.pick([0.5, 1, 2, 3]), a = r.pick([0.5, 0.8, 1, 1.5]);
      const k = Math.sqrt(2 * 9.1093837015e-31 * U * 1.602176634e-19) / 1.054571817e-34;
      const T = Math.exp(-2 * k * a * 1e-9);
      return {
        enunciado: 'Estima con WKB la transmisión de un electrón por una barrera rectangular de anchura $' + a + '\\ \\mathrm{nm}$ cuya altura supera su energía en $' + U + '\\ \\mathrm{eV}$.',
        respuesta: T,
        explicacion: '$\\kappa=\\sqrt{2m_e\\,' + U + '\\ \\mathrm{eV}}/\\hbar=' + (k / 1e9).toFixed(3) + '\\ \\mathrm{nm^{-1}}$, $T\\approx\\e^{-2\\kappa a}=' + T.toExponential(3) + '$.'
      };
    },
    tolerancia: 0.02
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Aplica Bohr-Sommerfeld al potencial $V=\\alpha|x|$ con $\\hbar=m=\\alpha=1$. Escribe $E_n$ en función de <code>n</code>.',
    respuesta: '(3*pi*(n+1/2)/(4*sqrt(2)))^(2/3)', variables: ['n'], dominio: { n: [0, 5] },
    explicacion: '$\\oint p\\,\\dd x=\\tfrac{8\\sqrt2}{3}E^{3/2}=2\\pi(n+\\tfrac12)\\Rightarrow E_n=\\big[\\tfrac{3\\pi}{4\\sqrt2}(n+\\tfrac12)\\big]^{2/3}$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Por qué la serie perturbativa de $E_0(\\lambda)$ para el oscilador cuártico tiene radio de convergencia cero?',
    opciones: ['Porque para $\\lambda\\lt0$ el potencial no está acotado inferiormente y $E(\\lambda)$ no puede ser analítica en $\\lambda=0$', 'Porque el nivel fundamental es degenerado', 'Porque $\\mel{0}{x^4}{0}=0$', 'Porque la base del oscilador no es completa'],
    correcta: 0,
    explicacion: 'Un $\\lambda$ negativo, por pequeño que sea, destruye los estados ligados (túnel hacia $|x|\\to\\infty$). Una función analítica en un disco alrededor de $0$ no podría cambiar así de naturaleza; la serie es asintótica (Bender y Wu, 1969).'
  }
]);
