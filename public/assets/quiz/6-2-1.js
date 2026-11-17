/* Banco de preguntas — 6.2.1 Ecuaciones de Klein-Gordon y de Dirac */
Quiz.registrar('6.2.1', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([0.5, 1, 1.5, 2, 3]), p = r.pick([1, 2, 2.5, 4]);
      const E = Math.sqrt(m * m + p * p);
      return {
        enunciado: 'Una onda plana $\\e^{-\\ii(Et-\\mathbf p\\cdot\\mathbf x)}$ resuelve la ecuación de Klein-Gordon con $m=' + m + '$ GeV y $|\\mathbf p|=' + p + '$ GeV (unidades naturales). ¿Cuánto vale la energía positiva $E$?',
        respuesta: E,
        explicacion: 'Sustituyendo, $(-E^2+\\mathbf p^2+m^2)=0$, luego $E=\\sqrt{' + p + '^2+' + m + '^2}\\approx' + E.toFixed(4) + '$ GeV. La raíz negativa también es solución de la ecuación.'
      };
    },
    unidad: 'GeV', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([105.66, 134.98, 139.57, 493.68, 547.86, 775.3]);
      const R = 197.327 / m;
      return {
        enunciado: 'Un campo escalar de masa $mc^2=' + m + '$ MeV produce un potencial de Yukawa $\\propto\\e^{-r/R}/r$. ¿Cuál es su alcance $R=\\hbar/(mc)$ en femtómetros? ($\\hbar c=197.327$ MeV fm)',
        respuesta: R,
        explicacion: '$R=\\hbar c/(mc^2)=197.327/' + m + '\\approx' + R.toFixed(4) + '$ fm. Cuanto más pesado el mediador, más corto el alcance.'
      };
    },
    unidad: 'fm', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Z = r.int(20, 92), a = 7.2973525693e-3, za = Z * a;
      const B = 510.99895 * (1 - Math.sqrt(1 - za * za));
      return {
        enunciado: 'Calcula con la ecuación de Dirac la energía de ligadura del estado $1s_{1/2}$ de un ion hidrogenoide con $Z=' + Z + '$ (núcleo puntual, $m_ec^2=511.0$ keV, $\\alpha=1/137.036$). Da el resultado en keV.',
        respuesta: B,
        explicacion: 'Para $n=1$, $j=1/2$: $E=mc^2\\sqrt{1-(Z\\alpha)^2}$. Con $Z\\alpha=' + za.toFixed(4) + '$, la ligadura es $B=mc^2(1-\\sqrt{1-(Z\\alpha)^2})\\approx' + B.toFixed(2) + '$ keV, algo mayor que la de Bohr, $mc^2(Z\\alpha)^2/2=' + (510.99895 * za * za / 2).toFixed(2) + '$ keV.'
      };
    },
    unidad: 'keV', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([2, 3, 4]), a = 7.2973525693e-3, me = 0.51099895e6;
      const j1 = n - 0.5;
      const dE = me * Math.pow(a, 4) / (2 * n * n * n) * (1 - 1 / n); // j=1/2 frente a j=n-1/2
      const GHz = dE / 4.135667696e-15 / 1e9;
      return {
        enunciado: 'Con el desarrollo de la fórmula de Dirac a orden $\\alpha^4$, ¿cuál es la separación, en GHz, entre el nivel de mayor $j$ ($j=' + (2 * j1) + '/2$) y el de $j=1/2$ para $n=' + n + '$ en el hidrógeno? ($m_ec^2\\alpha^4=1.4491\\times10^{-3}$ eV, $h=4.1357\\times10^{-15}$ eV s)',
        respuesta: GHz,
        explicacion: 'La parte dependiente de $j$ es $-\\frac{mc^2\\alpha^4}{2n^3(j+1/2)}$; la diferencia es $\\frac{mc^2\\alpha^4}{2n^3}\\left(1-\\frac1n\\right)=' + dE.toExponential(3) + '$ eV, es decir ' + GHz.toFixed(3) + ' GHz.'
      };
    },
    unidad: 'GHz', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué la densidad $\\rho=\\ii(\\phi^*\\dot\\phi-\\phi\\dot\\phi^*)$ de Klein-Gordon no puede interpretarse como densidad de probabilidad?',
    opciones: ['Porque puede ser negativa: la ecuación es de segundo orden en el tiempo y $\\phi$, $\\dot\\phi$ son datos iniciales independientes', 'Porque no se conserva', 'Porque no es invariante gauge', 'Porque es compleja'],
    correcta: 0,
    explicacion: 'La corriente $j^\\mu$ sí se conserva y es real, pero $j^0$ no es definida positiva (vale $2E|N|^2$, negativa para $E\\lt0$). Pauli y Weisskopf la reinterpretaron como densidad de carga.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En la ecuación de Dirac, las matrices $\\gamma^\\mu$ deben ser al menos de dimensión $4\\times4$.',
    correcta: true,
    explicacion: 'Se necesitan cuatro matrices hermíticas que anticonmuten, de cuadrado unidad y traza nula. En dimensión 2 solo hay tres (Pauli); la dimensión debe ser par, luego la mínima es 4.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades se deducen de la ecuación de Dirac (sin añadirlas a mano)? Marca todas las correctas.',
    opciones: ['El espín $1/2$ del electrón', 'El factor giromagnético $g=2$', 'El acoplamiento espín-órbita con el factor de Thomas', 'El desplazamiento de Lamb $2S_{1/2}-2P_{1/2}$', 'El momento anómalo $a_e=\\alpha/2\\pi$'],
    correctas: [0, 1, 2],
    explicacion: 'Espín, $g=2$ y espín-órbita salen de la ecuación. El desplazamiento de Lamb y el momento anómalo son correcciones radiativas de la QED: Dirac predice $2S_{1/2}$ y $2P_{1/2}$ degenerados y $g=2$ exacto.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con signatura $(+,-,-,-)$, ¿cuánto vale $(\\gamma^2)^2$?',
    opciones: ['$-\\mathbb 1$', '$+\\mathbb 1$', '$0$', '$2\\mathbb 1$'],
    correcta: 0,
    explicacion: 'De $\\{\\gamma^\\mu,\\gamma^\\nu\\}=2\\eta^{\\mu\\nu}$ con $\\mu=\\nu=2$: $2(\\gamma^2)^2=2\\eta^{22}=-2$. Las matrices espaciales son antihermíticas, $(\\gamma^i)^\\dagger=-\\gamma^i$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la teoría de Dirac (sin QED), ¿qué niveles del hidrógeno con $n=2$ son degenerados?',
    opciones: ['$2S_{1/2}$ y $2P_{1/2}$', '$2P_{1/2}$ y $2P_{3/2}$', '$2S_{1/2}$ y $2P_{3/2}$', 'Los tres por igual'],
    correcta: 0,
    explicacion: 'La energía de Dirac depende solo de $n$ y $j$. $2S_{1/2}$ y $2P_{1/2}$ tienen $j=1/2$; su separación real (1058 MHz, desplazamiento de Lamb) es un efecto de QED.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Un paquete de ondas de Dirac formado solo por soluciones de energía positiva presenta Zitterbewegung.',
    correcta: false,
    explicacion: 'El Zitterbewegung es la interferencia entre componentes de energía $+E$ y $-E$ (frecuencia $2E$). Sin componentes negativas, $\\langle\\mathbf x\\rangle$ se mueve uniformemente con $\\mathbf p/E$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para la relación de dispersión de Klein-Gordon $\\omega(k)=\\sqrt{k^2+m^2}$ con $m=2$, escribe la velocidad de fase $v_f(k)=\\omega/k$ (con $k\\gt0$).',
    respuesta: 'sqrt(k^2+4)/k', variables: ['k'], dominio: { k: [0.5, 4] },
    explicacion: '$v_f=\\sqrt{k^2+4}/k\\gt1$. No viola la causalidad: la información viaja con $v_g=k/\\sqrt{k^2+4}\\lt1$, y $v_fv_g=1$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el límite no relativista de Dirac aparece $(\\boldsymbol\\sigma\\cdot\\boldsymbol\\pi)^2$ con $\\boldsymbol\\pi=\\mathbf p-q\\mathbf A$. ¿A qué es igual?',
    opciones: ['$\\boldsymbol\\pi^2-\\hbar q\\,\\boldsymbol\\sigma\\cdot\\mathbf B$', '$\\boldsymbol\\pi^2$', '$\\boldsymbol\\pi^2+\\ii\\hbar q\\,\\boldsymbol\\sigma\\cdot\\mathbf E$', '$\\boldsymbol\\pi^2-\\tfrac12\\hbar q\\,\\boldsymbol\\sigma\\cdot\\mathbf B$'],
    correcta: 0,
    explicacion: 'Con $(\\boldsymbol\\sigma\\cdot\\mathbf a)(\\boldsymbol\\sigma\\cdot\\mathbf b)=\\mathbf a\\cdot\\mathbf b+\\ii\\boldsymbol\\sigma\\cdot(\\mathbf a\\times\\mathbf b)$ y $\\boldsymbol\\pi\\times\\boldsymbol\\pi=\\ii\\hbar q\\mathbf B$. Dividiendo por $2m$ resulta un momento magnético con $g=2$ exacto.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Un electrón tiene $|\\mathbf p|=1.000$ MeV. En la representación de Dirac, ¿cuánto vale el cociente $|\\chi|/|\\varphi|$ entre componentes inferiores y superiores de $u(p)$? ($m_ec^2=0.511$ MeV)',
    respuesta: 0.6120, tolerancia: 0.005,
    explicacion: '$\\chi=\\frac{\\boldsymbol\\sigma\\cdot\\mathbf p}{E+m}\\varphi$ y $|\\chi|/|\\varphi|=p/(E+m)=1/(1.1230+0.511)=0.612$. En reposo es 0; en el límite ultrarrelativista tiende a 1.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué valor tiene $\\hbar c$ en las unidades usadas en física de partículas?',
    opciones: ['$197.327$ MeV fm', '$0.511$ MeV fm', '$137.036$ MeV fm', '$1.973\\times10^{-7}$ MeV fm'],
    correcta: 0,
    explicacion: '$\\hbar c=197.327$ MeV fm es la conversión fundamental entre energías y longitudes en unidades naturales. Por ejemplo, $1/m_e=386$ fm.'
  }
]);
