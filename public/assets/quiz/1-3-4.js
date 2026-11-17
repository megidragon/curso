/* Banco de preguntas — 1.3.4 Espacios de Hilbert y notación de Dirac */
Quiz.registrar('1.3.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué significa que un espacio con producto interno sea <strong>completo</strong>?',
    opciones: ['Que toda sucesión de Cauchy converge a un elemento del propio espacio', 'Que tiene una base finita', 'Que contiene todas las funciones continuas', 'Que el producto interno de cualquier par de vectores es distinto de cero'],
    correcta: 0,
    explicacion: 'Completo = «sin agujeros»: si los términos de una sucesión se acercan entre sí, el límite existe dentro del espacio. $L^2$ es completo (Riesz-Fischer); las funciones continuas con la norma de $L^2$ no lo son (una sucesión de funciones continuas puede tender a un escalón).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La onda plana $\\e^{\\ii kx}$ pertenece al espacio $L^2(-\\infty,\\infty)$.',
    correcta: false,
    explicacion: 'Falso: $\\abs{\\e^{\\ii kx}}^2=1$ y $\\int_{-\\infty}^\\infty1\\,\\dd x$ diverge. Es un autoestado «generalizado» del momento, útil para calcular pero no normalizable; los estados físicos son paquetes de ondas.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.002,
    generar: function (r) {
      const n = r.int(1, 6), L = r.pick([1, 2, 3, Math.PI]);
      const Ltex = L === Math.PI ? '\\pi' : String(L);
      return {
        enunciado: 'Calcula la norma de $f(x)=\\sin(' + n + '\\pi x/' + Ltex + ')$ en $L^2(0,' + Ltex + ')$.',
        respuesta: Math.sqrt(L / 2),
        explicacion: '$\\norm f^2=\\int_0^L\\sin^2(n\\pi x/L)\\,\\dd x=L/2$ para cualquier entero $n\\ge1$ (el coseno de $\\sin^2=\\tfrac12(1-\\cos)$ se integra a cero). Por eso la base normalizada es $\\sqrt{2/L}\\sin(n\\pi x/L)$. Aquí $\\norm f=\\sqrt{' + Ltex + '/2}=' + Math.sqrt(L / 2).toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002, tolAbs: 1e-9,
    generar: function (r) {
      const n = r.int(1, 8);
      const b = 2 * Math.pow(-1, n + 1) / n;
      return {
        enunciado: 'En la serie de senos de $f(x)=x$ en $(-\\pi,\\pi)$, $x=\\sum_nb_n\\sin nx$, ¿cuánto vale $b_{' + n + '}$?',
        respuesta: b,
        explicacion: '$b_n=\\frac1\\pi\\int_{-\\pi}^\\pi x\\sin nx\\,\\dd x=\\frac{2(-1)^{n+1}}{n}$, así que $b_{' + n + '}=' + b.toFixed(4) + '$. El decaimiento $1/n$ delata el salto de la prolongación periódica en $x=\\pm\\pi$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un conjunto ortonormal $\\{e_n\\}$ cumple $\\sum_n\\abs{\\langle e_n,f\\rangle}^2\\lt\\norm f^2$ para cierta función $f\\neq0$. ¿Qué podemos concluir?',
    opciones: ['El conjunto no es completo: le falta alguna dirección', 'Se ha violado la desigualdad de Bessel', 'La función no está en $L^2$', 'La serie $\\sum c_ne_n$ converge a $f$'],
    correcta: 0,
    explicacion: 'Bessel garantiza $\\le$; la igualdad (Parseval) para todas las funciones caracteriza los conjuntos completos. Si es estrictamente menor, el residuo $f-\\sum c_ne_n$ es no nulo y ortogonal a todos los $e_n$: el conjunto no genera todo el espacio.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'En notación de Dirac, con $\\{\\ket n\\}$ una base ortonormal completa, ¿cuáles de estas igualdades son correctas? Marca todas.',
    opciones: ['$\\sum_n\\ket n\\bra n=\\hat 1$', '$\\braket{\\phi|\\psi}^*=\\braket{\\psi|\\phi}$', 'El bra correspondiente a $\\alpha\\ket\\psi$ es $\\alpha\\bra\\psi$', '$\\mel{m}{\\hat A}{n}^*=\\mel{n}{\\hat A^\\dagger}{m}$', '$\\ket a\\bra b$ es un número'],
    correctas: [0, 1, 3],
    explicacion: 'El bra de $\\alpha\\ket\\psi$ es $\\alpha^*\\bra\\psi$ (la correspondencia es antilineal). $\\ket a\\bra b$ es un <em>operador</em> (producto exterior); el número es $\\braket{b|a}$. Las otras tres son la completitud, la simetría hermítica y la definición de adjunto.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    generar: function (r) {
      const a = r.int(1, 3), b = r.int(1, 3), m = r.pick([2, 3, 4]);
      const N = a * a + b * b, E = (a * a + b * b * m * m) / N;
      return {
        enunciado: 'Una partícula en un pozo infinito está en $\\ket\\psi\\propto' + a + '\\ket1+' + b + '\\ket{' + m + '}$ (sin normalizar). ¿Cuál es su energía media en unidades de $E_1$?',
        respuesta: E,
        explicacion: 'Normalizando, $p_1=' + a * a + '/' + N + '$ y $p_{' + m + '}=' + b * b + '/' + N + '$. Con $E_n=n^2E_1$: $\\expval{E}=(' + (a * a) + '\\cdot1+' + (b * b) + '\\cdot' + (m * m) + ')/' + N + '\\,E_1=' + E.toFixed(4) + '\\,E_1$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Existen matrices finitas $\\mathsf X$ y $\\mathsf P$ de tamaño $n\\times n$ tales que $\\mathsf X\\mathsf P-\\mathsf P\\mathsf X=\\ii\\hbar\\,\\mathsf I$.',
    correcta: false,
    explicacion: 'Falso. La traza de un conmutador es nula ($\\Tr(\\mathsf X\\mathsf P)=\\Tr(\\mathsf P\\mathsf X)$), mientras que $\\Tr(\\ii\\hbar\\mathsf I)=\\ii\\hbar n\\neq0$. La relación canónica de conmutación solo se realiza con operadores en dimensión infinita (y no acotados).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para que $\\hat p=-\\ii\\hbar\\,\\dd/\\dd x$ sea hermítico en $L^2(a,b)$ hace falta que…',
    opciones: ['se anule el término de contorno $[\\phi^*\\psi]_a^b$ para las funciones del dominio (por ejemplo, funciones nulas en los extremos o periódicas)', 'las funciones sean reales', 'el intervalo sea infinito', 'se elimine el factor $\\ii$'],
    correcta: 0,
    explicacion: 'Integrando por partes, $\\langle\\phi,\\hat p\\psi\\rangle=\\langle\\hat p\\phi,\\psi\\rangle-\\ii\\hbar[\\phi^*\\psi]_a^b$. El factor $-\\ii$ es imprescindible (sin él, $\\dd/\\dd x$ es antihermítico); lo que decide son las condiciones de contorno.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la autofunción normalizada $\\phi_2(x)=\\braket{x|2}$ del segundo nivel de un pozo infinito de anchura $L=1$ (usa la variable $x$).',
    respuesta: 'sqrt(2)*sin(2*pi*x)', variables: ['x'], dominio: { x: [0, 1] },
    explicacion: '$\\phi_n(x)=\\sqrt{2/L}\\sin(n\\pi x/L)$; con $L=1$ y $n=2$, $\\phi_2=\\sqrt2\\sin(2\\pi x)$. Tiene un nodo en el centro y energía $E_2=4E_1$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.002,
    enunciado: 'La serie de Fourier de la onda cuadrada $\\sgn x$ en $(-\\pi,\\pi)$ es $\\frac4\\pi\\sum_{n\\ \\text{impar}}\\frac{\\sin nx}{n}$. Usando Parseval ($\\frac1\\pi\\int_{-\\pi}^\\pi\\abs f^2\\dd x=\\sum b_n^2$), calcula $\\sum_{n\\ \\text{impar}}1/n^2$.',
    respuesta: Math.PI * Math.PI / 8,
    explicacion: '$\\frac1\\pi\\int_{-\\pi}^\\pi1\\,\\dd x=2=\\frac{16}{\\pi^2}\\sum_{\\text{impar}}\\frac1{n^2}$, de donde la suma vale $\\pi^2/8=1.2337$. Separando pares e impares se deduce $\\sum1/n^2=\\pi^2/6$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const s = r.pick([0.5, 1, 2, 5]);
      const hbar = 1.054571817e-34, me = 9.1093837015e-31;
      const dv = hbar / (2 * s * 1e-9) / me;
      return {
        enunciado: 'Un electrón ($m_e=9.109\\times10^{-31}$ kg) está descrito por un paquete gaussiano de anchura $\\Delta x=' + s + '$ nm con incertidumbre mínima ($\\Delta x\\,\\Delta p=\\hbar/2$). ¿Cuál es la incertidumbre de su velocidad, en m/s?',
        respuesta: dv, unidad: 'm/s',
        explicacion: '$\\Delta p=\\hbar/(2\\Delta x)=' + (hbar / (2 * s * 1e-9)).toExponential(3) + '$ kg·m/s y $\\Delta v=\\Delta p/m_e=' + dv.toExponential(3) + '$ m/s. Los paquetes gaussianos son los únicos estados que saturan la desigualdad (su transformada de Fourier es otra gaussiana).'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La serie de Fourier de una función con un salto converge en $L^2$. Cerca del salto, el máximo de las sumas parciales $S_N$…',
    opciones: ['sobrepasa la función en $\\approx9\\,\\%$ del salto para todo $N$ grande; el pico se estrecha pero no desaparece', 'tiende exactamente al valor de la función', 'diverge al crecer $N$', 'queda siempre por debajo del valor de la función'],
    correcta: 0,
    explicacion: 'Es el fenómeno de Gibbs: la altura del sobrepaso tiende a $\\big(\\tfrac1\\pi\\operatorname{Si}(\\pi)-\\tfrac12\\big)\\approx0.0895$ veces el salto. Como el pico se estrecha, su contribución a $\\norm{f-S_N}^2$ tiende a cero: convergencia en media sin convergencia uniforme.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    enunciado: 'Una partícula en un pozo infinito está en $\\psi(x)=\\sqrt{30/L^5}\\,x(L-x)$, cuyos coeficientes son $c_n=8\\sqrt{15}/(n\\pi)^3$ para $n$ impar. ¿Cuál es la probabilidad de medir la energía del estado fundamental?',
    respuesta: 960 / Math.pow(Math.PI, 6),
    explicacion: '$p_1=\\abs{c_1}^2=\\frac{64\\cdot15}{\\pi^6}=\\frac{960}{\\pi^6}=0.9986$. La parábola se parece mucho a $\\sin(\\pi x/L)$; aun así su energía media, $5\\hbar^2/mL^2$, es un 1.3 % mayor que $E_1$, como exige el principio variacional.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.003,
    generar: function (r) {
      const m = r.pick([1, 2, 3]), n = m + r.pick([1, 3]);
      const x = -8 * m * n / (Math.PI * Math.PI * Math.pow(m * m - n * n, 2));
      return {
        enunciado: 'En la base de autoestados del pozo infinito (anchura $L=1$), el elemento de matriz de la posición entre estados con $m+n$ impar es $x_{mn}=-\\dfrac{8mn}{\\pi^2(m^2-n^2)^2}$. Calcula $\\mel{' + m + '}{\\hat x}{' + n + '}$.',
        respuesta: x,
        explicacion: '$x_{' + m + n + '}=-\\frac{8\\cdot' + m + '\\cdot' + n + '}{\\pi^2(' + (m * m) + '-' + (n * n) + ')^2}=' + x.toFixed(5) + '$. Entre estados de igual paridad ($m+n$ par, $m\\neq n$) es exactamente cero: regla de selección.'
      };
    }
  }
]);
