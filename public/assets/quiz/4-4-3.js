/* Banco de preguntas — 4.4.3 Respuesta lineal: fluctuación-disipación, Green-Kubo y Onsager */
Quiz.registrar('4.4.3', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const R = r.pick([1, 2, 5, 10, 50, 100]), T = r.pick([4.2, 77, 300]), df = r.pick([1, 10, 100]);
      const v = Math.sqrt(4 * 1.380649e-23 * T * R * 1e3 * df * 1e3) * 1e6;
      return {
        enunciado: 'Calcula la tensión eficaz de ruido de Johnson de una resistencia de ' + R + ' kΩ a ' + T + ' K en un ancho de banda de ' + df + ' kHz. Responde en µV.',
        respuesta: v,
        explicacion: '$V_{\\rm rms}=\\sqrt{4k_BTR\\Delta f}=' + v.toPrecision(4) + '$ µV. El ruido crece como $\\sqrt{TR\\Delta f}$ y no depende del material de la resistencia.'
      };
    },
    unidad: 'µV', tolerancia: 0.02
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const C = r.pick([1, 2, 5, 10, 100]), T = r.pick([77, 300, 350]);
      const v = Math.sqrt(1.380649e-23 * T / (C * 1e-12)) * 1e6;
      return {
        enunciado: 'Un condensador de ' + C + ' pF está en equilibrio térmico a ' + T + ' K conectado a una resistencia cualquiera. ¿Cuál es la tensión eficaz de sus fluctuaciones? Responde en µV.',
        respuesta: v,
        explicacion: 'Por equipartición, $\\frac12C\\langle V^2\\rangle=\\frac12k_BT$, así que $V_{\\rm rms}=\\sqrt{k_BT/C}=' + v.toPrecision(4) + '$ µV, independiente de $R$.'
      };
    },
    unidad: 'µV', tolerancia: 0.02
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según el teorema de fluctuación-disipación clásico, la densidad espectral de las fluctuaciones de una variable es proporcional a…',
    opciones: ['$k_BT\\,\\chi\'\'(\\omega)/\\omega$: la parte disipativa de la susceptibilidad', '$k_BT\\,\\chi\'(\\omega)$: la parte reactiva', '$|\\chi(\\omega)|$ e independiente de $T$', '$\\chi\'\'(\\omega)/(k_BT)$'],
    correcta: 0,
    explicacion: '$S(\\omega)=\\frac{2k_BT}{\\omega}\\chi\'\'(\\omega)$. El sistema fluctúa más a las frecuencias en las que más energía absorbe.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una partícula browniana confinada en una trampa armónica tiene una autocorrelación de velocidades cuya integral de 0 a $\\infty$ vale cero.',
    correcta: true,
    explicacion: 'Por Green-Kubo, esa integral es el coeficiente de difusión, y una partícula confinada no difunde: $\\langle\\Delta x^2\\rangle$ queda acotado. Los lóbulos negativos de $C_v$ (rebotes) cancelan exactamente el área positiva.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const kTm = r.pick([1, 2, 4]), tau = r.pick([0.5, 1, 2, 3]);
      return {
        enunciado: 'La autocorrelación de la velocidad de una partícula es $C_v(t)=' + kTm + '\\,\\e^{-t/' + tau + '}$ (unidades reducidas). Calcula el coeficiente de difusión con la fórmula de Green-Kubo.',
        respuesta: kTm * tau,
        explicacion: '$D=\\int_0^\\infty C_v\\,\\mathrm dt=' + kTm + '\\times' + tau + '=' + (kTm * tau) + '$. Es la relación de Einstein: $D=\\frac{k_BT}{m}\\tau_p=\\frac{k_BT}{\\gamma}$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para una susceptibilidad $\\chi(\\omega)=\\int_0^\\infty\\chi(t)\\e^{\\ii\\omega t}\\mathrm dt$ de un sistema pasivo y estable, ¿qué afirmaciones son ciertas?',
    opciones: ['$\\chi\'$ es par y $\\chi\'\'$ es impar en $\\omega$', 'La potencia media absorbida es $\\frac\\omega2\\chi\'\'F_0^2\\ge0$', '$\\chi\'$ y $\\chi\'\'$ están ligadas por las relaciones de Kramers-Kronig', '$\\chi\'\'$ puede ser negativa para $\\omega\\gt0$ en equilibrio térmico'],
    correctas: [0, 1, 2],
    explicacion: '$\\chi(t)$ real implica $\\chi(-\\omega)=\\chi(\\omega)^*$; la causalidad implica Kramers-Kronig; la pasividad, $\\omega\\chi\'\'\\ge0$. Un $\\chi\'\'\\lt0$ significaría ganancia (un láser, fuera del equilibrio).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Las relaciones recíprocas de Onsager $L_{ij}=L_{ji}$ son consecuencia de…',
    opciones: ['la reversibilidad temporal de la dinámica microscópica', 'la conservación de la energía', 'el segundo principio de la termodinámica', 'la linealidad de las ecuaciones de transporte'],
    correcta: 0,
    explicacion: 'Se deducen de $\\langle J_i(0)J_j(t)\\rangle=\\langle J_j(0)J_i(t)\\rangle$, que se sigue de la invariancia bajo inversión temporal. El segundo principio solo exige que la parte simétrica de $L$ sea definida positiva. Con campo magnético: $L_{ij}(\\mathbf B)=L_{ji}(-\\mathbf B)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const S = r.pick([20, 40, 150, 200, 250]), T = r.pick([280, 300, 350]);
      const P = S * 1e-6 * T * 1e3;
      return {
        enunciado: 'Un material termoeléctrico tiene coeficiente de Seebeck $S=' + S + '$ µV/K a $T=' + T + '$ K. ¿Cuál es su coeficiente Peltier? Responde en mV.',
        respuesta: P,
        explicacion: 'Segunda relación de Kelvin (consecuencia de Onsager): $\\Pi=TS=' + T + '\\times' + S + '\\times10^{-6}$ V $=' + P.toFixed(2) + '$ mV.'
      };
    },
    unidad: 'mV', tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una variable tiene autocorrelación $C(t)=\\e^{-2|t|}$. Con $S(\\omega)=\\int_{-\\infty}^{\\infty}C(t)\\e^{\\ii\\omega t}\\mathrm dt$, escribe su densidad espectral (usa w para $\\omega$).',
    respuesta: '4/(4+w^2)', variables: ['w'], dominio: { w: [-4, 4] },
    explicacion: '$\\int_{-\\infty}^\\infty\\e^{-a|t|}\\e^{\\ii\\omega t}\\mathrm dt=\\frac{2a}{a^2+\\omega^2}$; con $a=2$, $S=\\frac{4}{4+\\omega^2}$, una lorentziana de anchura $a$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Según la hipótesis de regresión de Onsager, si se aplica una pequeña fuerza a un sistema en equilibrio y luego se retira, el valor medio relaja con la misma forma temporal que la autocorrelación de equilibrio de esa variable.',
    correcta: true,
    explicacion: 'Se demuestra con $\\rho(0)\\approx\\rho_{\\rm eq}(1+\\beta F\\delta A)$: $\\delta\\langle A(t)\\rangle=\\beta F\\,C(t)$. Solo vale en el régimen lineal (fuerza pequeña).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La susceptibilidad estática de una variable $A$ (respuesta a una fuerza constante pequeña) vale, según el teorema de fluctuación-disipación,…',
    opciones: ['$\\langle\\delta A^2\\rangle/k_BT$', '$k_BT/\\langle\\delta A^2\\rangle$', '$\\langle\\delta A^2\\rangle\\,k_BT$', '$\\int_0^\\infty C(t)\\,\\mathrm dt$'],
    correcta: 0,
    explicacion: '$\\chi(\\omega=0)=\\beta C(0)$. Ejemplos: un muelle de rigidez $\\kappa$ tiene $\\chi=1/\\kappa$ y $\\langle x^2\\rangle=k_BT/\\kappa$; la susceptibilidad magnética es $\\propto\\langle\\delta M^2\\rangle/k_BT$ (ley de Curie).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: '¿A qué frecuencia $k_BT/h$ empiezan a ser importantes las correcciones cuánticas al ruido de Johnson a temperatura ambiente (300 K)? Responde en THz.',
    respuesta: 6.251, unidad: 'THz', tolerancia: 0.01,
    explicacion: '$k_BT/h=1.380649\\times10^{-23}\\times300/6.62607\\times10^{-34}=6.25\\times10^{12}$ Hz. Por encima, el factor $\\frac{hf/k_BT}{\\e^{hf/k_BT}-1}$ corta el espectro (como en la radiación del cuerpo negro).'
  }
]);
