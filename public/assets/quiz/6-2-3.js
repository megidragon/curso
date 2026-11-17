/* Banco de preguntas — 6.2.3 Campos en interacción y diagramas de Feynman */
Quiz.registrar('6.2.3', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const rs = r.pick([3, 5, 7, 10, 12, 20, 34, 58]);
      const sig = 4 * Math.PI / (3 * 137.035999 * 137.035999 * rs * rs) * 0.3893794e6;
      return {
        enunciado: 'Calcula $\\sigma(e^+e^-\\to\\mu^+\\mu^-)=4\\pi\\alpha^2/3s$ a $\\sqrt s=' + rs + '$ GeV, en nanobarnios. ($\\alpha=1/137.036$, $(\\hbar c)^2=0.38938\\ \\mathrm{GeV^2\\,mb}$)',
        respuesta: sig,
        explicacion: '$\\sigma=86.85\\ \\mathrm{nb}/s$ con $s=' + (rs * rs) + '\\ \\mathrm{GeV^2}$: $\\sigma\\approx' + sig.toPrecision(4) + '$ nb.'
      };
    },
    unidad: 'nb', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Z = r.pick([13, 29, 47, 79, 82]), Ek = r.pick([2, 4, 5, 6, 8]);
      const d0 = Z * 2 * 1.440 / Ek;
      return {
        enunciado: 'Partículas α de $E_k=' + Ek + '$ MeV inciden sobre un núcleo de $Z=' + Z + '$. ¿Cuál es la distancia de máximo acercamiento en un choque frontal? ($e^2/4\\pi\\varepsilon_0=1.440$ MeV fm)',
        respuesta: d0,
        explicacion: 'Toda la energía cinética se convierte en potencial: $d_0=ZZ\'e^2/(4\\pi\\varepsilon_0E_k)=' + Z + '\\cdot2\\cdot1.440/' + Ek + '\\approx' + d0.toFixed(2) + '$ fm.'
      };
    },
    unidad: 'fm', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([20, 30, 45, 60, 90, 120]), b = r.pick([10, 15]);
      const s4 = function (g) { return Math.pow(Math.sin(g * Math.PI / 360), 4); };
      const rat = s4(a) / s4(b);
      return {
        enunciado: 'Según la fórmula de Rutherford, ¿cuál es el cociente $\\frac{\\dd\\sigma/\\dd\\Omega(' + b + '^\\circ)}{\\dd\\sigma/\\dd\\Omega(' + a + '^\\circ)}$?',
        respuesta: rat,
        explicacion: '$\\dd\\sigma/\\dd\\Omega\\propto1/\\sin^4(\\theta/2)$, así que el cociente es $\\sin^4(' + (a / 2) + '^\\circ)/\\sin^4(' + (b / 2) + '^\\circ)\\approx' + rat.toPrecision(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(2, 6);
      let v = 1; for (let k = 2 * n - 1; k > 1; k -= 2) v *= k;
      return {
        enunciado: '¿Cuántos emparejamientos completos de Wick tiene el producto ordenado de ' + (2 * n) + ' campos escalares en puntos distintos?',
        respuesta: v,
        explicacion: 'El primer campo tiene ' + (2 * n - 1) + ' compañeros posibles, el siguiente libre ' + (2 * n - 3) + ', etc.: $(' + (2 * n - 1) + ')!!=' + v + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué distribución angular predice la QED a orden más bajo para $e^+e^-\\to\\mu^+\\mu^-$ a alta energía?',
    opciones: ['$1+\\cos^2\\theta$', 'Isótropa', '$1/\\sin^4(\\theta/2)$', '$\\sin^2\\theta$'],
    correcta: 0,
    explicacion: '$\\frac14\\sum|\\mathcal M|^2=2e^4(t^2+u^2)/s^2=e^4(1+\\cos^2\\theta)$. La forma $1/\\sin^4(\\theta/2)$ es la de los canales $t$ (Rutherford, Bhabha hacia delante).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para partículas sin masa, las variables de Mandelstam cumplen $s+t+u=0$.',
    correcta: true,
    explicacion: 'En general $s+t+u=\\sum m_i^2$. Con masas nulas la suma es cero; por ejemplo, $t=-\\frac s2(1-\\cos\\theta)$ y $u=-\\frac s2(1+\\cos\\theta)$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El cociente $R=\\sigma(e^+e^-\\to\\text{hadrones})/\\sigma(e^+e^-\\to\\mu^+\\mu^-)$ medido a $\\sqrt s\\approx10$ GeV es $\\approx3.9$. ¿Qué indica?',
    opciones: ['Que cada quark existe en 3 colores', 'Que hay 3 generaciones de quarks', 'Que los quarks tienen carga entera', 'Que la sección eficaz hadrónica no depende de $s$'],
    correcta: 0,
    explicacion: '$R\\approx N_c\\sum Q_q^2=N_c\\cdot11/9$. Con $N_c=3$ sale 3.67 (3.87 con la corrección $1+\\alpha_s/\\pi$); con $N_c=1$, solo 1.22.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos elementos son factores correctos de las reglas de Feynman de la QED (gauge de Feynman)?',
    opciones: ['Propagador del fotón $-\\ii\\eta_{\\mu\\nu}/q^2$', 'Positrón entrante: $\\bar v(p)$', 'Propagador del electrón $\\ii(\\slashed p+m)/(p^2-m^2)$', 'Vértice $-\\ii\\lambda$', 'Electrón saliente: $u(p)$'],
    correctas: [0, 1, 2],
    explicacion: 'El vértice de QED es $-\\ii Qe\\gamma^\\mu$ ($-\\ii\\lambda$ es el de $\\phi^4$). Un electrón saliente aporta $\\bar u(p)$, no $u(p)$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué expresa el factor $1-\\beta^2\\sin^2(\\theta/2)$ de la fórmula de Mott?',
    opciones: ['El efecto del espín 1/2: la retrodispersión de un electrón ultrarrelativista exigiría invertir su helicidad', 'El tamaño finito del núcleo', 'El retroceso del núcleo', 'El apantallamiento por los electrones atómicos'],
    correcta: 0,
    explicacion: 'Con $\\beta\\to1$ y $\\theta\\to\\pi$ el factor se anula: la interacción vectorial conserva la helicidad. El tamaño del núcleo entra con un factor de forma $|F(q^2)|^2$ adicional.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La serie de Dyson se escribe $T\\exp(-\\ii\\int H_I\\,\\dd t)$ en lugar de $\\exp(-\\ii\\int H_I\\,\\dd t)$ porque $H_I$ a tiempos distintos no conmuta en general.',
    correcta: true,
    explicacion: 'Al iterar la ecuación $\\ii\\dot U=H_IU$ aparecen productos con tiempos ordenados; el operador $T$ y el $1/n!$ permiten escribirlo como exponencial ordenada.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para dispersión sin masas en el CM con $s=2$ (unidades naturales), escribe $t$ en función de $x=\\cos\\theta$.',
    respuesta: '-(1-x)', variables: ['x'], dominio: { x: [-1, 1] },
    explicacion: '$t=-\\frac s2(1-\\cos\\theta)=-(1-x)$. Hacia delante ($x\\to1$) $t\\to0$: el fotón intercambiado en el canal $t$ está casi en su capa de masas y $1/t^2$ diverge.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el CM, para $2\\to2$ con todas las masas iguales, $\\dd\\sigma/\\dd\\Omega$ es…',
    opciones: ['$|\\mathcal M|^2/(64\\pi^2s)$', '$|\\mathcal M|^2/(16\\pi s)$', '$|\\mathcal M|^2/(8\\pi\\sqrt s)$', '$|\\mathcal M|^2/(64\\pi^2s^2)$'],
    correcta: 0,
    explicacion: 'El espacio de fases de dos cuerpos da $p_f/(16\\pi^2\\sqrt s)\\,\\dd\\Omega$ y el flujo $4p_i\\sqrt s$. Con $p_f=p_i$ queda $|\\mathcal M|^2/(64\\pi^2s)$; integrando una amplitud constante, $\\sigma=|\\mathcal M|^2/(16\\pi s)$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: '¿Qué fracción de los pares $\\mu^+\\mu^-$ (QED, sin masas) sale en el hemisferio con $\\cos\\theta\\gt0.8$?',
    respuesta: 0.1360, tolerancia: 0.01,
    explicacion: '$\\int_{0.8}^1(1+x^2)\\dd x=0.2+(1-0.512)/3=0.36267$; dividido por $\\int_{-1}^1(1+x^2)\\dd x=8/3$ da $0.36267\\times3/8\\approx0.136$, frente a 0.1 para una distribución isótropa.'
  }
]);
