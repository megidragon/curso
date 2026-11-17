/* Banco de preguntas — 5.2.1 Partícula libre y paquetes de onda */
Quiz.registrar('5.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la relación de dispersión de una partícula libre no relativista de masa $m$?',
    opciones: ['$\\omega=\\hbar k^2/2m$', '$\\omega=ck$', '$\\omega=\\hbar k/m$', '$\\omega=\\sqrt{gk}$'],
    correcta: 0,
    explicacion: 'Sustituyendo $\\e^{\\ii(kx-\\omega t)}$ en $\\ii\\hbar\\partial_t\\psi=-\\frac{\\hbar^2}{2m}\\partial_x^2\\psi$ se obtiene $\\hbar\\omega=\\hbar^2k^2/2m$, que es $E=p^2/2m$. $\\hbar k/m$ es la velocidad de grupo, no la frecuencia.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una onda plana $A\\e^{\\ii(kx-\\omega t)}$ con $A\\neq0$ puede normalizarse a 1 en toda la recta real si se elige bien $A$.',
    correcta: false,
    explicacion: '$|\\psi|^2=|A|^2$ es constante, así que $\\int|\\psi|^2\\dd x$ diverge para cualquier $A\\neq0$. Las ondas planas se normalizan «a delta», $\\braket{p\'|p}=\\delta(p-p\')$, y sirven como base, no como estados físicos.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const k = r.pick([0.5, 1, 1.5, 2, 3, 4]);
      const v = 1.054571817e-34 * k * 1e10 / 9.1093837015e-31;
      return {
        enunciado: 'Un paquete de un electrón está centrado en $k_0=' + k + '\\times10^{10}\\ \\mathrm{m^{-1}}$. ¿Con qué velocidad se mueve su envolvente? (en m/s)',
        respuesta: v,
        explicacion: '$v_g=\\hbar k_0/m_e=1.0546\\times10^{-34}\\times' + k + '\\times10^{10}/9.109\\times10^{-31}\\approx' + (v / 1e6).toFixed(3) + '\\times10^6$ m/s. Las crestas van a la mitad de esa velocidad.'
      };
    },
    unidad: 'm/s', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Para una partícula libre no relativista, ¿qué relación hay entre la velocidad de fase $v_f$ y la de grupo $v_g$?',
    opciones: ['$v_g=2v_f$', '$v_g=v_f$', '$v_g=v_f/2$', '$v_gv_f=c^2$'],
    correcta: 0,
    explicacion: '$v_f=\\omega/k=\\hbar k/2m$ y $v_g=\\dd\\omega/\\dd k=\\hbar k/m$. La relación $v_gv_f=c^2$ es la de una partícula relativista (Klein-Gordon) y $v_g=v_f/2$ la de las ondas en aguas profundas.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const s0 = r.pick([1, 2, 3, 4]), tt = r.pick([2, 4, 5, 8, 10]);
      const tau = 2 * s0 * s0, sig = s0 * Math.sqrt(1 + (tt / tau) * (tt / tau));
      return {
        enunciado: 'En unidades con $\\hbar=m=1$, un paquete gaussiano libre tiene anchura inicial $\\sigma_0=' + s0 + '$. ¿Cuánto vale su anchura $\\sigma$ en $t=' + tt + '$?',
        respuesta: sig,
        explicacion: '$\\tau=2m\\sigma_0^2/\\hbar=' + tau + '$, así que $\\sigma=\\sigma_0\\sqrt{1+(t/\\tau)^2}=' + s0 + '\\sqrt{1+(' + tt + '/' + tau + ')^2}\\approx' + sig.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Un paquete de ondas evoluciona libremente. ¿Qué magnitudes permanecen <strong>constantes</strong> en el tiempo? Marca todas.',
    opciones: ['$\\expval{p}$', '$\\Delta p$', 'la norma $\\int|\\psi|^2\\dd x$', '$\\Delta x$', '$\\expval{x}$'],
    correctas: [0, 1, 2],
    explicacion: 'En el espacio de momentos cada componente solo adquiere una fase, así que $|\\phi(p,t)|^2$ no cambia: $\\expval{p}$ y $\\Delta p$ son constantes. La norma se conserva por unitariedad. $\\expval{x}$ avanza con $\\expval{p}/m$ y $\\Delta x$ crece (ensanchamiento).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si se reduce a la mitad la anchura inicial $\\sigma_0$ de un paquete gaussiano libre, su tiempo de ensanchamiento $\\tau$…',
    opciones: ['se divide por 4', 'se divide por 2', 'no cambia', 'se multiplica por 2'],
    correcta: 0,
    explicacion: '$\\tau=2m\\sigma_0^2/\\hbar\\propto\\sigma_0^2$. Además $\\Delta p=\\hbar/2\\sigma_0$ se duplica: un paquete más localizado se deslocaliza antes.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con $\\hbar=m=1$, calcula la corriente de probabilidad $j$ de la onda plana $\\psi=A\\,\\e^{\\ii kx}$ con $A$ real. Escribe $j$ en función de <code>A</code> y <code>k</code>.',
    respuesta: 'k*A^2', variables: ['A', 'k'], dominio: { A: [0.2, 2], k: [-3, 3] },
    explicacion: '$\\psi^*\\psi\'=A\\e^{-\\ii kx}\\cdot\\ii kA\\e^{\\ii kx}=\\ii kA^2$, cuya parte imaginaria es $kA^2$. En SI, $j=\\frac{\\hbar k}{m}|A|^2=v\\rho$: densidad por velocidad.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La función de onda $\\psi=\\e^{\\ii kx}+\\e^{-\\ii kx}=2\\cos kx$ tiene corriente de probabilidad nula aunque su densidad presente franjas.',
    correcta: true,
    explicacion: '$j=\\frac{\\hbar k}{m}(|A|^2-|B|^2)=0$ con $A=B=1$. Una función real (salvo fase global) nunca transporta probabilidad; los términos cruzados producen franjas en $\\rho$ pero no corriente.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const k = r.pick([1, 1.5, 2, 2.5, 3, 4]);
      return {
        enunciado: 'Dos paquetes con números de onda $k_1=+' + k + '\\times10^{10}\\ \\mathrm{m^{-1}}$ y $k_2=-' + k + '\\times10^{10}\\ \\mathrm{m^{-1}}$ se solapan. ¿Qué periodo espacial tienen las franjas de interferencia? (en nm)',
        respuesta: 2 * Math.PI / (2 * k * 1e10) * 1e9,
        explicacion: '$\\Lambda=2\\pi/|k_1-k_2|=2\\pi/(' + (2 * k) + '\\times10^{10})\\approx' + (2 * Math.PI / (2 * k * 1e10) * 1e9).toFixed(4) + '$ nm, media longitud de onda de de Broglie.'
      };
    },
    unidad: 'nm', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En un paquete gaussiano libre que ya se ha ensanchado mucho ($t\\gg\\tau$), ¿cómo es la longitud de onda local de $\\mathrm{Re}\\,\\psi$?',
    opciones: ['Más corta en la parte delantera del paquete que en la trasera', 'Igual en todo el paquete', 'Más larga en la parte delantera', 'No está definida porque $\\psi$ es real'],
    correcta: 0,
    explicacion: 'Las componentes de mayor $k$ (más rápidas) se adelantan y las de menor $k$ se rezagan: la fase adquiere un término cuadrático en $x$ («chirp») y el número de onda local $\\partial_x S/\\hbar$ crece hacia delante.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: '¿En qué instante, medido en unidades de $\\tau=2m\\sigma_0^2/\\hbar$, se ha triplicado la anchura de un paquete gaussiano libre?',
    respuesta: Math.sqrt(8), tolerancia: 0.005,
    explicacion: '$\\sqrt{1+(t/\\tau)^2}=3\\Rightarrow(t/\\tau)^2=8\\Rightarrow t=2\\sqrt2\\,\\tau\\approx2.83\\,\\tau$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Si se suma una constante $V_0$ al hamiltoniano de la partícula libre, ¿qué cambia?',
    opciones: ['La velocidad de fase, pero no la de grupo ni ninguna probabilidad', 'La velocidad de grupo', 'La densidad $|\\psi(x,t)|^2$', 'Nada en absoluto, ni siquiera las fases'],
    correcta: 0,
    explicacion: 'Todas las frecuencias se desplazan en $V_0/\\hbar$: $\\psi\\to\\psi\\,\\e^{-\\ii V_0t/\\hbar}$, una fase global. $v_f=\\omega/k$ cambia, pero $v_g=\\dd\\omega/\\dd k$ y $|\\psi|^2$ no. Por eso $v_f$ no es observable.'
  }
]);
