/* Banco de preguntas — 7.1.4 Interacción radiación-materia y láser */
Quiz.registrar('7.1.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué proceso tuvo que añadir Einstein para que el equilibrio entre átomos y radiación reprodujera la ley de Planck?',
    opciones: ['La emisión estimulada', 'La emisión espontánea', 'La absorción de dos fotones', 'El efecto Compton'],
    correcta: 0,
    explicacion: 'Con solo absorción y emisión espontánea se obtiene la ley de Wien. La emisión estimulada, con $g_1B_{12}=g_2B_{21}$, produce el «$-1$» del denominador de Planck.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const tau = r.pick([1.6, 5.0, 16.2, 26.2, 100]);
      const g = 1 / (2 * Math.PI * tau * 1e-9) / 1e6;
      return {
        enunciado: 'Un nivel excitado tiene una vida media radiativa $\\tau=' + tau + '$ ns (y el nivel inferior es estable). ¿Cuál es la anchura natural (FWHM) de la línea, en MHz?',
        respuesta: g,
        explicacion: '$\\Gamma=\\frac{1}{2\\pi\\tau}=\\frac{1}{2\\pi\\times' + tau + '\\times10^{-9}\\ \\mathrm s}=' + g.toFixed(2) + '$ MHz.'
      };
    },
    unidad: 'MHz', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Bombeando ópticamente un sistema de solo dos niveles con radiación suficientemente intensa se puede conseguir inversión de población.',
    correcta: false,
    explicacion: 'En el estado estacionario $N_2/N_1=B\\rho/(B\\rho+A)\\lt1$: como mucho se satura ($N_2\\to N_1$). El mismo bombeo baja átomos por emisión estimulada. Hacen falta tres o cuatro niveles.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas transiciones del hidrógeno están permitidas por dipolo eléctrico?',
    opciones: ['$3p\\to1s$', '$2s\\to1s$', '$3d\\to2p$', '$3d\\to1s$', '$4f\\to3d$'],
    correctas: [0, 2, 4],
    explicacion: 'La regla es $\\Delta l=\\pm1$ (con cambio de paridad). $2s\\to1s$ ($\\Delta l=0$) y $3d\\to1s$ ($\\Delta l=-2$) están prohibidas: el $2s$ es metaestable y decae por dos fotones.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const c = r.pick([['Na (589.0 nm)', 588.995, 22.99], ['H-α (656.3 nm)', 656.28, 1.008], ['Ne (632.8 nm)', 632.816, 20.18], ['Hg (546.1 nm)', 546.07, 200.59]]);
      const T = r.pick([300, 500, 1000, 3000]);
      const nu0 = 299792458 / (c[1] * 1e-9), d = nu0 * Math.sqrt(8 * 1.380649e-23 * T * Math.LN2 / (c[2] * 1.66053907e-27 * 299792458 * 299792458)) / 1e9;
      return {
        enunciado: 'Calcula la anchura Doppler (FWHM, en GHz) de la línea del ' + c[0] + ' en un gas a $T=' + T + '$ K (masa atómica ' + c[2] + ' u).',
        respuesta: d,
        explicacion: '$\\Delta\\nu_D=\\nu_0\\sqrt{8k_BT\\ln2/mc^2}$ con $\\nu_0=' + (nu0 / 1e14).toFixed(3) + '\\times10^{14}$ Hz: $' + d.toFixed(3) + '$ GHz. Crece como $\\sqrt{T/m}$.'
      };
    },
    unidad: 'GHz', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cómo depende el coeficiente de emisión espontánea $A_{21}$ de la frecuencia, para un elemento de matriz dipolar fijo?',
    opciones: ['$A\\propto\\nu^3$', '$A\\propto\\nu$', '$A\\propto\\nu^4$', 'No depende de $\\nu$'],
    correcta: 0,
    explicacion: '$A_{21}=\\omega^3|\\mathbf d_{21}|^2/(3\\pi\\varepsilon_0\\hbar c^3)$. (La potencia de Larmor va como $\\omega^4$, pero se divide por la energía $\\hbar\\omega$ de cada fotón.) Por eso es tan difícil invertir poblaciones en rayos X.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const L = r.pick([0.15, 0.2, 0.3, 0.5, 1.0]), fsr = 299792458 / (2 * L) / 1e6;
      return {
        enunciado: '¿Cuál es la separación en frecuencia entre modos longitudinales consecutivos de una cavidad láser de longitud $L=' + L + '$ m (en MHz)?',
        respuesta: fsr,
        explicacion: '$\\Delta\\nu=c/2L=2.998\\times10^8/(2\\times' + L + ')=' + fsr.toFixed(1) + '$ MHz: la onda estacionaria debe tener un número entero de semilongitudes de onda entre los espejos.'
      };
    },
    unidad: 'MHz', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const R2 = r.pick([0.9, 0.95, 0.98, 0.99]), L = r.pick([0.1, 0.2, 0.5]);
      const g = -Math.log(R2) / (2 * L);
      return {
        enunciado: 'Un láser tiene un espejo con $R_1=1$ y otro con $R_2=' + R2 + '$, separados $L=' + L + '$ m, sin pérdidas internas. ¿Cuál es la ganancia umbral $\\gamma_{\\text{th}}$ en $\\mathrm{m^{-1}}$?',
        respuesta: g,
        explicacion: 'Tras una vuelta completa, $R_1R_2\\e^{2\\gamma L}=1$, luego $\\gamma_{\\text{th}}=-\\ln(R_1R_2)/2L=' + g.toFixed(4) + '\\ \\mathrm{m^{-1}}$.'
      };
    },
    unidad: 'm⁻¹', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué un láser de cuatro niveles tiene un umbral mucho más bajo que uno de tres?',
    opciones: ['Porque el nivel inferior de la transición láser está casi vacío, así que cualquier población del nivel superior ya es inversión', 'Porque su nivel superior tiene una vida más corta', 'Porque emite a mayor frecuencia', 'Porque no necesita resonador'],
    correcta: 0,
    explicacion: 'En el de tres niveles el nivel inferior es el fundamental: hay que excitar más de la mitad de los átomos. En el de cuatro, el nivel inferior se vacía rápidamente al fundamental.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El ensanchamiento Doppler es inhomogéneo y produce un perfil gaussiano, mientras que el natural es homogéneo y lorentziano.',
    correcta: true,
    explicacion: 'Cada átomo tiene su línea natural (lorentziana) desplazada según su velocidad; la distribución de Maxwell de las velocidades da la envolvente gaussiana. La convolución de ambos es el perfil de Voigt.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En radiación de cuerpo negro, el cociente entre emisión estimulada y espontánea es $\\bar n(x)$ con $x=h\\nu/k_BT$. Escribe $\\bar n(x)$.',
    respuesta: '1/(exp(x)-1)', variables: ['x'], dominio: { x: [0.1, 6] },
    explicacion: '$B_{21}\\rho/A_{21}=\\rho\\,c^3/(8\\pi h\\nu^3)=1/(\\e^{x}-1)$: el número medio de fotones por modo de Bose-Einstein.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Con $|\\langle1s|z|2p_0\\rangle|=0.7449\\,a_0$ y $\\hbar\\omega=10.20$ eV, la teoría da $A(2p\\to1s)=6.27\\times10^8\\ \\mathrm{s^{-1}}$. ¿Cuál es la vida media del nivel $2p$, en ns?',
    respuesta: 1.595, unidad: 'ns', tolerancia: 0.01,
    explicacion: '$\\tau=1/A=1/6.27\\times10^8\\ \\mathrm{s^{-1}}=1.60$ ns. Es el único canal dipolar desde el $2p$.'
  }
]);
