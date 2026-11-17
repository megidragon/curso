/* Banco de preguntas — 7.3.4 Fenomenología del Modelo Estándar y más allá */
Quiz.registrar('7.3.4', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const L = r.pick([295, 735, 810, 1300]), dm = 2.5e-3, s22 = 1;
      const E = 1.267 * dm * L / (Math.PI / 2);
      return {
        enunciado: 'Con $\\Delta m^2=2.5\\times10^{-3}$ eV² y $L=' + L + '$ km, ¿a qué energía (en GeV) está el primer máximo de oscilación, $1.267\\,\\Delta m^2L/E=\\pi/2$?',
        respuesta: E,
        explicacion: '$E=1.267\\times2.5\\times10^{-3}\\times' + L + '/1.5708=' + E.toFixed(3) + '$ GeV. Es decir, $L/E\\approx496$ km/GeV para la escala atmosférica.'
      };
    },
    unidad: 'GeV', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const th = r.pick([20, 30, 35, 40, 45]), x = r.pick([0.5, 1, 1.2, 1.5]);
      const s22 = Math.pow(Math.sin(2 * th * Math.PI / 180), 2), P = s22 * Math.pow(Math.sin(x), 2);
      return {
        enunciado: 'En el modelo de dos sabores con $\\theta=' + th + '^\\circ$, ¿cuánto vale $P(\\nu_\\mu\\to\\nu_\\tau)$ cuando $1.267\\,\\Delta m^2L/E=' + x + '$ rad?',
        respuesta: P,
        explicacion: '$P=\\sin^2(2\\theta)\\sin^2(' + x + ')=' + s22.toFixed(4) + '\\times' + Math.pow(Math.sin(x), 2).toFixed(4) + '=' + P.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La observación de oscilaciones de neutrinos implica que al menos dos neutrinos tienen masa distinta de cero.',
    correcta: true,
    explicacion: 'La probabilidad depende de $\\Delta m^2$; si todas las masas fueran iguales (en particular, nulas), no habría oscilación.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cómo determinó LEP que hay tres neutrinos ligeros?',
    opciones: ['Midiendo la anchura total del $Z^0$ y restándole las anchuras visibles', 'Detectando directamente los tres tipos de neutrinos', 'Midiendo la masa del $W$', 'Con oscilaciones de neutrinos solares'],
    correcta: 0,
    explicacion: '$\\Gamma_{\\rm inv}=\\Gamma_Z-\\Gamma_{\\rm had}-3\\Gamma_{\\ell\\ell}=499$ MeV, y cada neutrino aporta 167.2 MeV: $N_\\nu=2.984\\pm0.008$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const v = r.pick([150, 200, 220, 250]), R = r.pick([5, 10, 15, 20]);
      const M = v * v * R / 4.30091e-6;
      return {
        enunciado: 'Una galaxia tiene curva de rotación plana con $v=' + v + '$ km/s. Con $G=4.301\\times10^{-6}$ kpc (km/s)²/M☉, ¿qué masa (en M☉) hay dentro de $r=' + R + '$ kpc?',
        respuesta: M,
        explicacion: '$M=v^2r/G=' + (v * v) + '\\times' + R + '/4.301\\times10^{-6}=' + M.toExponential(2) + '$ M☉. Como $v$ es constante, $M$ crece linealmente con $r$.'
      };
    },
    unidad: 'M☉', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una curva de rotación plana a grandes radios implica que la densidad del halo decrece como…',
    opciones: ['$1/r^2$', '$1/r^3$', '$1/r$', 'es constante'],
    correcta: 0,
    explicacion: '$M\\propto r$ y $\\dd M/\\dd r=4\\pi r^2\\rho$ dan $\\rho=v_0^2/(4\\pi Gr^2)$: esfera isoterma.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b = r.pick([25, 100, 400, 900]), s = r.pick([10, 20, 40, 60]);
      const Z = Math.sqrt(2 * ((s + b) * Math.log(1 + s / b) - s));
      return {
        enunciado: 'Se esperan $b=' + b + '$ sucesos de fondo y hay un exceso de $s=' + s + '$. Calcula la significancia con $Z=\\sqrt{2[(s+b)\\ln(1+s/b)-s]}$.',
        respuesta: Z,
        explicacion: '$Z=' + Z.toFixed(3) + '$; compárala con $s/\\sqrt b=' + (s / Math.sqrt(b)).toFixed(3) + '$, que sobrestima un poco cuando $s/b$ no es pequeño.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si un análisis da $Z=2.5\\sigma$ con cierta luminosidad, ¿cuánta luminosidad total hace falta (con el mismo exceso relativo) para llegar a $5\\sigma$?',
    opciones: ['El cuádruple', 'El doble', 'La misma', 'Ocho veces más'],
    correcta: 0,
    explicacion: '$s$ y $b$ crecen proporcionalmente a $\\mathcal L$, así que $Z\\approx s/\\sqrt b\\propto\\sqrt{\\mathcal L}$. Doblar $Z$ exige cuadruplicar los datos.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos hechos NO explica el Modelo Estándar en su forma mínima? Marca todos.',
    opciones: ['Las masas de los neutrinos', 'La materia oscura', 'La asimetría materia-antimateria del universo', 'La existencia del bosón $Z^0$', 'La desintegración $\\beta$'],
    correctas: [0, 1, 2],
    explicacion: 'El $Z$ y la desintegración $\\beta$ son predicciones centrales del Modelo Estándar. Las masas de neutrinos, la materia oscura y la bariogénesis requieren física nueva (o, al menos, extensiones).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para $s\\ll b$, desarrolla $Z^2=2[(s+b)\\ln(1+s/b)-s]$ hasta el orden más bajo no nulo. Escribe $Z^2$ en función de <code>s</code> y <code>b</code>.',
    respuesta: 's^2/b', variables: ['s', 'b'], dominio: { s: [1, 3], b: [1, 3] },
    explicacion: 'Con $\\ln(1+x)\\approx x-x^2/2$: $(s+b)(s/b-s^2/2b^2)-s\\approx s^2/2b$, de modo que $Z^2\\approx s^2/b$ y $Z\\approx s/\\sqrt b$.'
  }
]);
