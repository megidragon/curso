/* Banco de preguntas — 1.7.2 Ley de los grandes números, TCL y caminatas aleatorias */
Quiz.registrar('1.7.2', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const s = r.pick([0.2, 0.3, 0.5, 0.8, 1.2, 2]), N = r.pick([4, 9, 16, 25, 36, 64, 100]);
      return {
        enunciado: 'Cada medida individual de un periodo tiene una dispersión $\\sigma=' + s + '$ ms. ¿Cuál es la desviación típica de la media de $N=' + N + '$ medidas independientes, en ms?',
        respuesta: s / Math.sqrt(N),
        explicacion: '$\\sigma_{\\bar x}=\\sigma/\\sqrt N=' + s + '/\\sqrt{' + N + '}=' + (s / Math.sqrt(N)).toPrecision(3) + '$ ms. Las varianzas de las medidas independientes se suman y la media divide por $N$: $\\operatorname{Var}\\bar x=\\sigma^2/N$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const p = r.pick([10, 5, 2, 1, 0.5, 0.2]);
      const N = Math.pow(100 / p, 2);
      return {
        enunciado: '¿Cuántas cuentas hay que registrar en un experimento de conteo (estadística de Poisson) para que la incertidumbre relativa sea del ' + p + ' %?',
        respuesta: N,
        explicacion: 'La incertidumbre relativa es $1/\\sqrt N$. Con $1/\\sqrt N=' + (p / 100) + '$ se obtiene $N=' + N + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un caminante aleatorio da $N$ pasos de longitud $a$ en direcciones independientes. ¿Cómo crece su distancia cuadrática media al origen, $\\sqrt{\\langle r^2\\rangle}$?',
    opciones: ['$a\\sqrt N$', '$aN$', '$aN^2$', 'No crece: $\\langle\\mathbf r\\rangle=0$'],
    correcta: 0,
    explicacion: '$\\langle r^2\\rangle=\\sum_i\\langle\\mathbf s_i^2\\rangle+\\sum_{i\\neq j}\\langle\\mathbf s_i\\cdot\\mathbf s_j\\rangle=Na^2$, porque los términos cruzados se anulan. Aunque $\\langle\\mathbf r\\rangle=0$, la distancia típica crece como $\\sqrt N$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La media de $N$ valores independientes de una distribución de Cauchy (lorentziana) se concentra cada vez más alrededor del centro de la distribución al aumentar $N$.',
    correcta: false,
    explicacion: 'La lorentziana no tiene media ni varianza, así que no se aplican ni la ley de los grandes números ni el TCL. Su función característica $\\e^{-\\gamma|k|}$ cumple $\\phi(k/N)^N=\\phi(k)$: la media de $N$ valores tiene exactamente la misma distribución que un solo valor.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.02,
    generar: function (r) {
      const n = r.pick([12, 27, 48, 75]), sig = Math.sqrt(n / 12), z = r.pick([1, 1.5, 2]);
      const umbral = n / 2 + z * sig;
      const P = 0.5 * Num.erfc(z / Math.SQRT2);
      return {
        enunciado: 'Se suman $' + n + '$ números aleatorios independientes uniformes en $[0,1]$. Según el teorema central del límite, ¿cuál es la probabilidad aproximada de que la suma supere $' + umbral.toFixed(1) + '$?',
        respuesta: P,
        explicacion: 'La suma tiene media $' + (n / 2) + '$ y $\\sigma=\\sqrt{' + n + '/12}=' + sig.toFixed(3) + '$. El umbral está a $z=' + z + '$ desviaciones típicas, y $P(Z\\gt' + z + ')=\\tfrac12\\operatorname{erfc}(' + z + '/\\sqrt2)\\approx' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas condiciones son hipótesis del enunciado clásico (Lindeberg-Lévy) del teorema central del límite, que garantiza que la suma tipificada tienda a una gaussiana? Marca todas las correctas.',
    opciones: ['Los sumandos son independientes', 'Los sumandos tienen varianza finita', 'Los sumandos tienen la misma distribución', 'Cada sumando es gaussiano', 'Cada sumando tiene distribución simétrica'],
    correctas: [0, 1, 2],
    explicacion: 'El enunciado de Lindeberg-Lévy supone variables i.i.d. con varianza finita. No hace falta que sean gaussianas ni simétricas: la asimetría solo retrasa la convergencia (se reduce como $\\gamma_1/\\sqrt n$). Existen versiones más generales (Lindeberg) que permiten distribuciones distintas.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una distribución inicial $\\delta(x)$ evoluciona según $\\partial_tP=D\\,\\partial_x^2P$ con $D=2$. Escribe $\\langle x^2\\rangle$ en función del tiempo $t$.',
    respuesta: '4*t', variables: ['t'], dominio: { t: [0.1, 5] },
    explicacion: 'El propagador es una gaussiana de varianza $2Dt$, así que $\\langle x^2\\rangle=2Dt=4t$. Se obtiene también multiplicando la ecuación por $x^2$ e integrando por partes dos veces: $\\dv{}{t}\\langle x^2\\rangle=2D$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const a = r.pick([0.5, 1, 2]), tau = r.pick([0.01, 0.02, 0.05]), d = r.pick([1, 2, 3]);
      const D = (a * a) / (2 * d * tau);
      return {
        enunciado: 'Un caminante en una red hipercúbica de dimensión $d=' + d + '$ salta a un vecino a distancia $a=' + a + '$ μm cada $\\tau=' + tau + '$ s. ¿Cuál es su coeficiente de difusión, en μm²/s?',
        respuesta: D,
        explicacion: '$D=a^2/(2d\\tau)=' + (a * a) + '/(2\\cdot' + d + '\\cdot' + tau + ')=' + D.toPrecision(4) + '$ μm²/s. Así $\\langle r^2\\rangle=2dDt=Na^2$, con $N=t/\\tau$ pasos.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Sumas $n$ variables exponenciales independientes (asimetría $\\gamma_1=2$). ¿Cuánto vale aproximadamente la asimetría de la suma?',
    opciones: ['$2/\\sqrt n$', '$2/n$', '$2$', '$2\\sqrt n$'],
    correcta: 0,
    explicacion: 'Los cumulantes se suman: $\\kappa_3(S)=n\\kappa_3$ y $\\kappa_2(S)=n\\kappa_2$, de modo que $\\gamma_1(S)=n\\kappa_3/(n\\kappa_2)^{3/2}=\\gamma_1/\\sqrt n$. La curtosis decrece más deprisa, como $\\gamma_2/n$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si se cuadruplica el tiempo de observación, el desplazamiento cuadrático medio $\\sqrt{\\langle x^2\\rangle}$ de una partícula browniana se duplica.',
    correcta: true,
    explicacion: '$\\langle x^2\\rangle=2Dt$, luego $x_{\\text{rms}}\\propto\\sqrt t$: multiplicar $t$ por 4 multiplica la distancia por $\\sqrt4=2$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.02,
    generar: function (r) {
      const R = r.pick([0.25, 0.5, 1.0]), T = r.pick([293.15, 310.15]);
      const eta = T > 300 ? 0.692e-3 : 1.002e-3;
      const D = Num.CONST.kB * T / (6 * Math.PI * eta * R * 1e-6);
      return {
        enunciado: 'Una esfera de radio $R=' + R + '$ μm se mueve en agua a $T=' + T + '$ K, donde la viscosidad es $\\eta=' + (eta * 1000).toFixed(3) + '\\times10^{-3}$ Pa·s. Con la relación de Stokes-Einstein, ¿cuánto vale su coeficiente de difusión? Exprésalo en unidades de $10^{-13}\\ \\mathrm{m^2/s}$.',
        respuesta: D / 1e-13,
        explicacion: '$D=k_BT/(6\\pi\\eta R)=\\dfrac{1.381\\times10^{-23}\\times' + T + '}{6\\pi\\times' + eta.toExponential(3) + '\\times' + R + '\\times10^{-6}}\\approx' + (D / 1e-13).toFixed(3) + '\\times10^{-13}\\ \\mathrm{m^2/s}$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un caminante en 1D tiene pasos correlacionados con $\\langle s_is_{i+1}\\rangle=c\\,a^2$ (y $\\langle s_is_{i+m}\\rangle=c^m a^2$). Para $N\\gg1$, ¿cuánto vale $\\langle x_N^2\\rangle$?',
    opciones: ['$Na^2\\,\\dfrac{1+c}{1-c}$', '$Na^2$', '$Na^2(1+c)$', '$N^2a^2c$'],
    correcta: 0,
    explicacion: 'Sumando todos los términos cruzados, $\\langle x_N^2\\rangle=a^2\\sum_{i,j}c^{|i-j|}\\approx Na^2\\left(1+2\\sum_{m\\ge1}c^m\\right)=Na^2\\frac{1+c}{1-c}$. La persistencia aumenta el coeficiente de difusión, pero el crecimiento sigue siendo lineal en $N$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la deducción de la ecuación de difusión a partir de la caminata, el coeficiente de difusión en una dimensión es…',
    opciones: ['$D=a^2/(2\\tau)$', '$D=a/\\tau$', '$D=a^2\\tau$', '$D=2a^2/\\tau$'],
    correcta: 0,
    explicacion: 'Al desarrollar la ecuación maestra $P(x,t+\\tau)=\\tfrac12[P(x-a,t)+P(x+a,t)]$ queda $\\tau\\,\\partial_tP=\\tfrac{a^2}{2}\\partial_x^2P$, es decir, $D=a^2/2\\tau$. $a/\\tau$ sería una velocidad, con dimensiones distintas a las de $D$ (m²/s).'
  }
]);
