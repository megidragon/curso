/* Banco de preguntas — 5.1.3 Evolución temporal: Schrödinger, Heisenberg e interacción */
Quiz.registrar('5.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué propiedad de $\\hat H$ garantiza que la evolución temporal conserve la probabilidad total?',
    opciones: ['Que sea hermítico', 'Que sea unitario', 'Que sea independiente del tiempo', 'Que tenga espectro discreto'],
    correcta: 0,
    explicacion: 'Con $\\hat H=\\hat H^\\dagger$, $\\dd\\braket{\\psi|\\psi}/\\dd t=\\frac{1}{\\ii\\hbar}(-\\expval{H}+\\expval{H})=0$. El operador de evolución $\\hat U$ es el que resulta unitario; $\\hat H$ puede depender del tiempo y la norma se sigue conservando.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En un estado estacionario $\\ket{\\psi(t)}=\\e^{-\\ii E_nt/\\hbar}\\ket n$, el valor esperado de cualquier observable sin dependencia explícita del tiempo es constante.',
    correcta: true,
    explicacion: 'La fase global se cancela en $\\mel{\\psi(t)}{\\hat A}{\\psi(t)}=\\mel{n}{\\hat A}{n}$. Solo las superposiciones de energías distintas producen dependencia temporal, a las frecuencias de Bohr.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'MHz', tolerancia: 0.005,
    generar: function (r) {
      const B = r.pick([0.5, 1.0, 1.5, 3.0, 7.0, 9.4]);
      const f = 2.6752218744e8 * B / (2 * Math.PI) / 1e6;
      return {
        enunciado: '¿Cuál es la frecuencia de Larmor $f=\\gamma_pB/2\\pi$ de un protón en un campo de ' + B + ' T? ($\\gamma_p=2.6752\\times10^8\\ \\mathrm{s^{-1}T^{-1}}$)',
        respuesta: f,
        explicacion: '$f=42.577$ MHz/T $\\times\\ ' + B + '$ T $=' + f.toFixed(2) + '$ MHz. Es la frecuencia de la antena de un equipo de resonancia magnética con ese campo.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la imagen de Heisenberg, ¿qué evoluciona en el tiempo?',
    opciones: ['Los operadores, según $\\hat A_H(t)=\\hat U^\\dagger\\hat A\\hat U$; el estado es fijo', 'El estado, según la ecuación de Schrödinger; los operadores son fijos', 'Los estados con $\\hat V$ y los operadores con $\\hat H_0$', 'Nada: solo cambian los valores esperados'],
    correcta: 0,
    explicacion: 'En Heisenberg el estado se queda en $\\ket{\\psi(0)}$ y los observables giran con $\\hat U^\\dagger\\cdots\\hat U$. La tercera opción describe la imagen de interacción.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para un oscilador armónico con $\\omega=2$ (unidades $\\hbar=m=1$), $\\expval x(0)=0$ y $\\expval p(0)=1$. Usando $\\hat x_H(t)=\\hat x\\cos\\omega t+\\frac{\\hat p}{m\\omega}\\sin\\omega t$, escribe $\\expval x(t)$.',
    respuesta: '0.5*sin(2*t)', variables: ['t'], dominio: { t: [0, 4] },
    explicacion: '$\\expval x(t)=0\\cdot\\cos2t+\\frac{1}{1\\cdot2}\\sin2t=\\tfrac12\\sin2t$, exactamente la trayectoria clásica con esas condiciones iniciales.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const k = r.pick([0.5, 1, 1.5, 2, 3]);
      const P = 1 / (1 + k * k);
      return {
        enunciado: 'En el problema de Rabi, la desintonía es $\\Delta=' + k + '\\,\\Omega$. ¿Cuál es la probabilidad máxima de excitación (RWA)?',
        respuesta: P,
        explicacion: '$P_{\\max}=\\Omega^2/(\\Omega^2+\\Delta^2)=1/(1+' + (k * k) + ')=' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'ns', tolerancia: 0.005,
    generar: function (r) {
      const f = r.pick([2, 4, 5, 10, 20, 25]);
      const t = 1 / (2 * f) * 1e3;
      return {
        enunciado: 'Un qubit se excita en resonancia con una frecuencia de Rabi $\\Omega=2\\pi\\times' + f + '$ MHz. ¿Cuánto dura un pulso $\\pi$?',
        respuesta: t,
        explicacion: '$t_\\pi=\\pi/\\Omega=1/(2\\times' + f + '\\ \\mathrm{MHz})=' + t.toFixed(2) + '$ ns.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿En cuáles de estos potenciales $\\expval x(t)$ sigue exactamente la trayectoria clásica $m\\ddot x=-V\'(x)$ para cualquier estado inicial? Marca todos.',
    opciones: ['Partícula libre, $V=0$', 'Campo uniforme, $V=mgx$', 'Oscilador armónico, $V=\\tfrac12m\\omega^2x^2$', 'Pozo cuártico, $V=\\lambda x^4$', 'Pozo de Morse'],
    correctas: [0, 1, 2],
    explicacion: 'Ehrenfest da $m\\ddot{\\expval x}=-\\expval{V\'(x)}$. Si $V$ es como mucho cuadrático, $V\'$ es lineal y $\\expval{V\'(x)}=V\'(\\expval x)$. Con $x^4$ o Morse aparecen correcciones $\\tfrac12V\'\'\'\\,(\\Delta x)^2$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un espín $\\tfrac12$ en $\\mathbf B=B\\hat{\\mathbf z}$ empieza en $\\ket{+x}$. ¿Cómo evoluciona $\\expval{\\hat{\\mathbf S}}$?',
    opciones: ['Gira en el plano $xy$ alrededor de $z$ con frecuencia $|\\gamma|B$', 'Se alinea poco a poco con $\\mathbf B$', 'Oscila entre $+z$ y $-z$ con frecuencia $|\\gamma|B$', 'No cambia, porque $\\ket{+x}$ es estacionario'],
    correcta: 0,
    explicacion: '$\\dd\\hat{\\mathbf S}/\\dd t=\\gamma\\hat{\\mathbf S}\\times\\mathbf B$: precesión alrededor de $\\mathbf B$ sin cambiar el ángulo con él. No hay relajación hacia $\\mathbf B$ sin un entorno (eso es decoherencia, 5.4.3).'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'En la imagen de interacción, si la perturbación es nula ($\\hat V=0$), el vector de estado $\\ket{\\psi_I(t)}$ es constante.',
    correcta: true,
    explicacion: '$\\ii\\hbar\\,\\partial_t\\ket{\\psi_I}=\\hat V_I\\ket{\\psi_I}=0$. Toda la evolución debida a $\\hat H_0$ se ha trasladado a los operadores.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'fs', tolerancia: 0.01,
    generar: function (r) {
      const L = r.pick([0.5, 0.8, 1.0, 1.5, 2.0]);
      const hb = 1.054571817e-34, me = 9.1093837015e-31, h = 6.62607015e-34;
      const E1 = Math.PI * Math.PI * hb * hb / (2 * me * L * L * 1e-18);
      const T = h / (3 * E1) * 1e15;
      return {
        enunciado: 'Un electrón en un pozo infinito de anchura $L=' + L + '$ nm está en $(\\phi_1+\\phi_2)/\\sqrt2$. ¿Cuál es el periodo de oscilación de $\\expval x$?',
        respuesta: T,
        explicacion: '$E_1=\\pi^2\\hbar^2/2m_eL^2=' + (E1 / 1.602176634e-19).toFixed(4) + '$ eV y $E_2-E_1=3E_1$. Periodo: $T=h/(3E_1)=' + T.toFixed(3) + '$ fs.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué se descarta en la aproximación de onda rotante (RWA) del problema de Rabi?',
    opciones: ['Los términos que oscilan a $\\omega+\\omega_0$', 'Los términos que oscilan a $\\omega-\\omega_0$', 'La desintonía $\\Delta$', 'El término $\\hbar\\omega_0\\sigma_z/2$'],
    correcta: 0,
    explicacion: 'Al escribir $\\cos\\omega t$ en exponenciales aparecen términos lentos ($\\e^{\\pm\\ii(\\omega-\\omega_0)t}$) y rápidos ($\\e^{\\pm\\ii(\\omega+\\omega_0)t}$). Los rápidos se promedian a cero si $\\Omega\\ll\\omega_0$; su efecto residual es el desplazamiento de Bloch-Siegert.'
  }
]);
