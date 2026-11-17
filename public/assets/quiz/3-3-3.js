/* Banco de preguntas — 3.3.3 Radiación dipolar y fórmula de Larmor */
Quiz.registrar('3.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿En qué dirección no radia en absoluto un dipolo eléctrico oscilante $\\mathbf p(t)=p_0\\cos\\omega t\\,\\hat{\\mathbf z}$?',
    opciones: ['A lo largo del eje $z$', 'En el plano $xy$', 'A $45^\\circ$ del eje $z$', 'Radia por igual en todas las direcciones'],
    correcta: 0,
    explicacion: 'El diagrama es $\\dd P/\\dd\\Omega\\propto\\sin^2\\theta$: nulo para $\\theta=0,\\pi$ (eje del dipolo) y máximo en el plano ecuatorial. Solo la componente de la aceleración perpendicular a la visual produce radiación.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.pick([1e15, 5e15, 1e16, 3e16, 1e17, 1e18]);
      const e = 1.602176634e-19, eps = 8.8541878128e-12, c = 299792458;
      const P = e * e * a * a / (6 * Math.PI * eps * c * c * c);
      const m = a / Math.pow(10, Math.floor(Math.log10(a)));
      return {
        enunciado: 'Un electrón (velocidad no relativista) tiene una aceleración $a=' + m + '\\times10^{' + Math.floor(Math.log10(a)) + '}\\ \\mathrm{m/s^2}$. ¿Qué potencia radia? Da el resultado en unidades de $10^{-20}$ W.',
        respuesta: P / 1e-20,
        explicacion: 'Larmor: $P=\\frac{e^2a^2}{6\\pi\\varepsilon_0c^3}=5.71\\times10^{-54}\\,a^2\\ \\mathrm W\\approx' + P.toExponential(3).replace('e', '\\times10^{') + '}$ W.'
      };
    },
    unidad: '×10⁻²⁰ W', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una carga que se mueve con velocidad constante (no nula) radia energía de forma continua.',
    correcta: false,
    explicacion: 'Su campo es el de una carga en reposo visto desde otro sistema inercial: no hay término en $1/r$ y el flujo de energía hacia el infinito es nulo. Solo radian las cargas aceleradas.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const l1 = r.pick([400, 420, 450, 470]), l2 = r.pick([600, 650, 700]);
      const v = Math.pow(l2 / l1, 4);
      return {
        enunciado: 'Según la dispersión de Rayleigh, ¿cuántas veces más se dispersa la luz de ' + l1 + ' nm que la de ' + l2 + ' nm (a igual intensidad incidente)?',
        respuesta: v,
        explicacion: '$\\sigma\\propto\\lambda^{-4}$, así que el cociente es $(' + l2 + '/' + l1 + ')^4\\approx' + v.toFixed(2) + '$. Es el origen del color azul del cielo.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con amplitud $p_0$ fija, la potencia media radiada por un dipolo eléctrico es proporcional a…',
    opciones: ['$\\omega^4$', '$\\omega^2$', '$\\omega$', '$\\omega^6$'],
    correcta: 0,
    explicacion: '$\\langle P\\rangle=\\mu_0p_0^2\\omega^4/12\\pi c$: el campo de radiación es proporcional a $\\ddot p=-\\omega^2p$, y la potencia a su cuadrado.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas propiedades tienen los campos de radiación de un dipolo en la zona lejana ($r\\gg\\lambda$)?',
    opciones: ['$|\\mathbf E|=c|\\mathbf B|$', '$\\mathbf E$, $\\mathbf B$ y $\\hat{\\mathbf r}$ son mutuamente perpendiculares', 'Decaen como $1/r$', 'Tienen una componente radial que decae como $1/r$', 'Están desfasados $90^\\circ$ entre sí'],
    correctas: [0, 1, 2],
    explicacion: 'En la zona de radiación la onda es localmente plana: transversal, con $E=cB$ y en fase, y decae como $1/r$ para que la potencia a través de una esfera sea independiente de $r$. Las componentes radiales decaen como $1/r^2$ o más rápido.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const f = r.pick([50, 88, 100, 144, 433, 900]);
      const L = 299792458 / (f * 1e6) / 2;
      return {
        enunciado: '¿Qué longitud (en metros) debe tener un dipolo de media onda para emitir a ' + f + ' MHz? (Ignora la corrección por el grosor.)',
        respuesta: L,
        explicacion: '$L=\\lambda/2=c/(2f)=2.998\\times10^8/(2\\times' + f + '\\times10^6)\\approx' + L.toFixed(3) + '$ m.'
      };
    },
    unidad: 'm', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const x = r.pick([0.01, 0.02, 0.05, 0.08, 0.1]);
      const R = 2 * Math.PI / 3 * 376.730313668 * x * x;
      return {
        enunciado: 'Un dipolo de Hertz (corriente uniforme) tiene longitud $L=' + x + '\\lambda$. ¿Cuál es su resistencia de radiación en ohmios?',
        respuesta: R,
        explicacion: '$R=\\frac{2\\pi}{3}Z_0(L/\\lambda)^2\\approx789\\times' + x + '^2\\approx' + R.toFixed(3) + '\\ \\Omega$.'
      };
    },
    unidad: 'Ω', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Comparada con la radiación dipolar eléctrica de una fuente de tamaño $d$, la radiación dipolar magnética es típicamente más débil en un factor del orden de…',
    opciones: ['$(d/\\lambda)^2$', '$d/\\lambda$', '$(\\lambda/d)^2$', '$\\alpha=1/137$'],
    correcta: 0,
    explicacion: 'Con $m_0\\sim I_0d^2\\sim q\\omega d^2$ y $p_0\\sim qd$: $P_{\\rm mag}/P_{\\rm el}=(m_0/p_0c)^2\\sim(\\omega d/c)^2\\sim(d/\\lambda)^2$. Es el mismo orden que la cuadrupolar eléctrica.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La sección eficaz de Thomson para la dispersión de luz por un electrón libre no depende de la frecuencia.',
    correcta: true,
    explicacion: 'Para un electrón libre ($\\omega_0=0$), $\\sigma_T=\\frac{8\\pi}{3}r_e^2=6.65\\times10^{-29}\\ \\mathrm{m^2}$ para todas las frecuencias (mientras $\\hbar\\omega\\ll m_ec^2$; a energías mayores entra la dispersión de Compton).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para integrar el diagrama dipolar hace falta $\\int\\sin^3\\theta\\,\\dd\\theta$. Calcula $G(t)=\\int_0^{t}\\sin^3u\\,\\dd u$ en función de $t$.',
    respuesta: '2/3 - cos(t) + cos(t)^3/3', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: 'Con $u=\\cos t$: $\\int\\sin^3t\\,\\dd t=-\\cos t+\\frac{\\cos^3t}{3}+C$. Imponiendo $G(0)=0$: $G=\\frac23-\\cos t+\\frac{\\cos^3t}{3}$. Para $\\theta=\\pi$ da $4/3$, de donde $\\int\\sin^2\\theta\\,\\dd\\Omega=2\\pi\\cdot\\frac43=\\frac{8\\pi}{3}$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Una agrupación lineal de $N$ antenas con separación $d$ y desfase progresivo $\\alpha$ tiene su lóbulo principal en $\\cos\\phi_0=-\\alpha/(kd)$. ¿Qué ocurre si $d=\\lambda$ y $\\alpha=0$?',
    opciones: ['Aparecen lóbulos de red a lo largo de la fila ($\\phi=0$ y $\\pi$), tan intensos como el principal', 'El haz desaparece', 'El haz principal se dirige a lo largo de la fila', 'El diagrama se vuelve isótropo'],
    correcta: 0,
    explicacion: 'Los máximos están donde $\\Psi=kd\\cos\\phi=2\\pi m$. Con $d=\\lambda$: $\\cos\\phi=m$, es decir $\\phi=90^\\circ$ ($m=0$) y también $\\phi=0,\\pi$ ($m=\\pm1$). Para evitar lóbulos de red hay que usar $d\\lt\\lambda$ (y $d\\le\\lambda/2$ si se quiere orientar el haz en todas direcciones).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un dipolo de media onda alimentado con corriente máxima $I_m=2.0$ A ($R_{\\rm rad}=73.1\\ \\Omega$). ¿Qué potencia media radia?',
    respuesta: 146.2, unidad: 'W', tolerancia: 0.005,
    explicacion: '$\\langle P\\rangle=\\frac12R_{\\rm rad}I_m^2=\\frac12\\times73.1\\times4=146$ W. El factor 1/2 es el promedio temporal de $\\cos^2\\omega t$.'
  }
]);
