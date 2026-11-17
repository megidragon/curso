/* Banco de preguntas — 7.3.3 Partículas elementales y simetrías */
Quiz.registrar('7.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué ley de conservación prohíbe la desintegración $p\\to e^+\\pi^0$?',
    opciones: ['La del número bariónico (y la del número leptónico electrónico)', 'La de la carga eléctrica', 'La de la energía', 'La de la extrañeza'],
    correcta: 0,
    explicacion: 'La carga se conserva ($+1\\to+1+0$) y hay energía de sobra (938 MeV frente a 135.5 MeV). Pero $B$ pasa de 1 a 0 y $L_e$ de 0 a $-1$. Por eso el protón es estable: $\\tau_p\\gt10^{34}$ años.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas reacciones están permitidas? Marca todas.',
    opciones: ['$\\pi^-+p\\to K^0+\\Lambda$', '$\\pi^-+p\\to K^-+\\Sigma^+$', '$\\mu^-\\to e^-+\\bar\\nu_e+\\nu_\\mu$', '$\\mu^-\\to e^-+\\gamma$', '$\\bar\\nu_e+p\\to e^++n$'],
    correctas: [0, 2, 4],
    explicacion: '$\\pi^-p\\to K^0\\Lambda$ conserva $S$ ($0\\to+1-1$): fuerte. $\\pi^-p\\to K^-\\Sigma^+$ tiene $\\Delta S=-2$: prohibida. $\\mu^-\\to e^-\\bar\\nu_e\\nu_\\mu$ conserva $L_e$ y $L_\\mu$: débil. $\\mu\\to e\\gamma$ viola $L_e$ y $L_\\mu$. $\\bar\\nu_ep\\to e^+n$ es la beta inversa de Cowan y Reines.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const d = r.pick([['\\Delta(1232)', 117], ['\\rho(770)', 149.1], ['\\omega(782)', 8.68], ['\\phi(1020)', 4.249], ['K^{*\\pm}(892)', 50.8]]);
      const tau = 658.2119569 / d[1];
      return {
        enunciado: 'La resonancia $' + d[0] + '$ tiene anchura $\\Gamma=' + d[1] + '$ MeV. ¿Cuál es su vida media, en unidades de $10^{-24}$ s? ($\\hbar=6.582\\times10^{-22}$ MeV·s)',
        respuesta: tau,
        explicacion: '$\\tau=\\hbar/\\Gamma=6.582\\times10^{-22}/' + d[1] + '=' + tau.toFixed(1) + '\\times10^{-24}$ s. Son tiempos típicos de la interacción fuerte.'
      };
    },
    unidad: '×10⁻²⁴ s', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const d = r.pick([['\\Sigma^+', 1, -1], ['\\Xi^0', 0.5, -2], ['K^0', -0.5, 1, 0], ['\\Omega^-', 0, -3], ['\\Sigma^-', -1, -1]]);
      const B = d.length === 4 ? 0 : 1, Q = d[1] + (B + d[2]) / 2;
      return {
        enunciado: 'Una partícula tiene $I_3=' + d[1] + '$, extrañeza $S=' + d[2] + '$ y número bariónico $B=' + B + '$. Usa $Q=I_3+(B+S)/2$ para calcular su carga.',
        respuesta: Q,
        explicacion: '$Q=' + d[1] + '+(' + B + (d[2] < 0 ? '' : '+') + d[2] + ')/2=' + Q + '$: es el $' + d[0] + '$.'
      };
    },
    tolerancia: 0.001, tolAbs: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La interacción fuerte conserva la extrañeza, mientras que la débil puede cambiarla en una unidad.',
    correcta: true,
    explicacion: 'Por eso las partículas extrañas se producen en pares por la fuerte (rápido) y se desintegran una a una por la débil (lento, $\\sim10^{-10}$ s).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué valores de $J^{PC}$ tiene un mesón $q\\bar q$ con $L=0$ y $S=1$ (como el $\\rho^0$ o el $J/\\psi$)?',
    opciones: ['$1^{--}$', '$0^{-+}$', '$1^{++}$', '$1^{+-}$'],
    correcta: 0,
    explicacion: '$P=(-1)^{L+1}=-1$ y $C=(-1)^{L+S}=-1$. Tienen los mismos números cuánticos que el fotón, y por eso se producen directamente en $e^+e^-\\to\\gamma^*\\to V$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el experimento de Wu, ¿qué observación demostró la violación de la paridad?',
    opciones: ['Los electrones salían preferentemente en sentido opuesto al espín de los núcleos de $^{60}$Co', 'El espectro de los electrones era continuo', 'Los núcleos de $^{60}$Co se alineaban con el campo magnético', 'La asimetría no cambiaba al invertir el campo'],
    correcta: 0,
    explicacion: 'En la imagen especular el espín (vector axial) no cambia, pero el momento del electrón (vector polar) sí. Si $P$ se conservara, la emisión sería simétrica respecto al plano perpendicular al espín. La asimetría observada, que se invertía con el campo, prueba la violación.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const P = r.pick([0.3, 0.4, 0.5, 0.6]), b = r.pick([0.5, 0.6, 0.7, 0.8]);
      const A = -P * b;
      return {
        enunciado: 'Con $W(\\theta)\\propto1+aP\\beta\\cos\\theta$, $a=-1$, $P=' + P + '$ y $\\beta=' + b + '$, ¿cuánto vale el cociente $W(0)/W(\\pi)$ entre la emisión a favor y en contra del espín?',
        respuesta: (1 + A) / (1 - A),
        explicacion: '$W(0)/W(\\pi)=(1-P\\beta)/(1+P\\beta)=' + (1 + A).toFixed(3) + '/' + (1 - A).toFixed(3) + '=' + ((1 + A) / (1 - A)).toFixed(3) + '$. Menos de 1: salen menos electrones a favor del espín.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Con $N_c=3$ colores, ¿cuánto vale $R=\\sigma(e^+e^-\\to\\text{hadrones})/\\sigma(e^+e^-\\to\\mu^+\\mu^-)$ por encima del umbral del quark $b$ (quarks $u,d,s,c,b$), sin correcciones de QCD?',
    respuesta: 11 / 3, tolerancia: 0.002,
    explicacion: '$R=3\\left(\\tfrac49+\\tfrac19+\\tfrac19+\\tfrac49+\\tfrac19\\right)=3\\times\\tfrac{11}{9}=\\tfrac{11}{3}\\approx3.67$. Sin color saldría 1.22, incompatible con los datos.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para la reacción $p+p\\to p+p+X$ con blanco fijo, escribe la energía cinética umbral del protón incidente en función de la masa <code>m</code> de $X$ y de la masa del protón <code>M</code> (unidades $c=1$).',
    respuesta: '((2*M+m)^2-4*M^2)/(2*M)', variables: ['m', 'M'], dominio: { m: [0.1, 2], M: [0.8, 1.2] },
    explicacion: '$T=\\frac{(2M+m)^2-(2M)^2}{2M}=2m+\\frac{m^2}{2M}$. Para $X=\\pi^0$, 279.7 MeV; para $X=p\\bar p$ ($m=2M$), $6M$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El teorema CPT implica que una partícula y su antipartícula tienen exactamente la misma masa y la misma vida media.',
    correcta: true,
    explicacion: 'Es una consecuencia directa de la invariancia CPT de toda teoría cuántica de campos local e invariante Lorentz. Se ha comprobado, por ejemplo, con $K^0$ y $\\bar K^0$ a $10^{-18}$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Por qué el $K_L$ se desintegra casi siempre en tres piones y vive unas 570 veces más que el $K_S$?',
    opciones: ['Porque es (casi) el autoestado $CP=-1$, y dos piones con $J=0$ tienen $CP=+1$', 'Porque tiene extrañeza distinta del $K_S$', 'Porque es más ligero que tres piones', 'Porque se desintegra por la interacción fuerte'],
    correcta: 0,
    explicacion: 'Si $CP$ se conservara, el $K_2$ ($CP=-1$) no podría ir a $\\pi\\pi$ ($CP=+1$) y solo le quedaría $3\\pi$, con muy poco espacio de fases. La pequeña fracción $K_L\\to\\pi\\pi$ ($\\sim2\\times10^{-3}$) es la violación de $CP$ descubierta en 1964.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el contenido en quarks del $\\Omega^-$?',
    opciones: ['$sss$', '$uds$', '$dds$', '$s\\bar s$'],
    correcta: 0,
    explicacion: '$S=-3$ exige tres quarks $s$; la carga $3\\times(-\\tfrac13)=-1$ ✓. Su predicción por Gell-Mann (1962) y descubrimiento (1964) confirmaron el modelo $SU(3)$.'
  }
]);
