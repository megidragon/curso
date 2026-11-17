/* Banco de preguntas — 5.2.5 Partícula cargada en un campo electromagnético */
Quiz.registrar('5.2.5', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el hamiltoniano de una partícula de carga $q$ en un campo electromagnético descrito por los potenciales $(\\phi,\\mathbf A)$?',
    opciones: ['$\\dfrac{(\\mathbf p-q\\mathbf A)^2}{2m}+q\\phi$', '$\\dfrac{\\mathbf p^2}{2m}+q\\phi+q\\mathbf v\\cdot\\mathbf B$', '$\\dfrac{(\\mathbf p+q\\mathbf B)^2}{2m}+q\\phi$', '$\\dfrac{\\mathbf p^2}{2m}-q\\mathbf A\\cdot\\mathbf p$'],
    correcta: 0,
    explicacion: 'De $L=\\frac12mv^2-q\\phi+q\\mathbf v\\cdot\\mathbf A$ se obtiene $\\mathbf p=m\\mathbf v+q\\mathbf A$ y, por Legendre, $H=(\\mathbf p-q\\mathbf A)^2/2m+q\\phi$ (acoplamiento mínimo).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En presencia de un campo magnético, el momento canónico $\\mathbf p=-\\ii\\hbar\\nabla$ coincide con $m\\mathbf v$.',
    correcta: false,
    explicacion: '$\\mathbf p=m\\mathbf v+q\\mathbf A$. El momento cinético es $\\boldsymbol\\Pi=\\mathbf p-q\\mathbf A$, invariante gauge; $\\mathbf p$ depende del gauge elegido.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Si se cambian los potenciales por $\\mathbf A\\to\\mathbf A+\\nabla\\chi$, $\\phi\\to\\phi-\\partial_t\\chi$, ¿cómo debe cambiar la función de onda para que la ecuación de Schrödinger siga cumpliéndose?',
    opciones: ['$\\psi\\to\\e^{\\ii q\\chi/\\hbar}\\psi$', '$\\psi\\to\\psi+\\chi$', '$\\psi\\to\\e^{q\\chi/\\hbar}\\psi$', 'No cambia'],
    correcta: 0,
    explicacion: 'La derivada de la fase local produce un término $q\\nabla\\chi\\,\\psi$ que cancela el que añade $\\mathbf A$. Una fase real $\\e^{q\\chi/\\hbar}$ cambiaría $|\\psi|^2$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const B = r.pick([0.5, 1, 2, 3, 5, 7, 9]);
      const f = 1.602176634e-19 * B / (2 * Math.PI * 9.1093837015e-31) / 1e9;
      return {
        enunciado: '¿Cuál es la frecuencia ciclotrón $f_c$ de un electrón libre en un campo de $' + B + '$ T? (en GHz)',
        respuesta: f,
        explicacion: '$f_c=eB/(2\\pi m_e)=27.99\\ \\mathrm{GHz/T}\\times' + B + '\\approx' + f.toFixed(2) + '$ GHz.'
      };
    },
    unidad: 'GHz', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const B = r.pick([1, 2, 4, 5, 8, 10]);
      const l = Math.sqrt(1.054571817e-34 / (1.602176634e-19 * B)) * 1e9;
      return {
        enunciado: 'Calcula la longitud magnética $\\ell_B=\\sqrt{\\hbar/eB}$ para $B=' + B + '$ T, en nm.',
        respuesta: l,
        explicacion: '$\\ell_B=25.66\\ \\mathrm{nm}/\\sqrt{B/\\mathrm T}=25.66/\\sqrt{' + B + '}\\approx' + l.toFixed(2) + '$ nm. Es independiente de la masa.'
      };
    },
    unidad: 'nm', tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué afirmaciones sobre los niveles de Landau de un electrón en un campo uniforme $B$ son correctas? Marca todas.',
    opciones: ['Están equiespaciados con separación $\\hbar eB/m$', 'Cada nivel tiene un estado por cada cuanto de flujo $h/e$ que atraviesa la muestra', 'La energía depende de la posición del centro de la órbita', 'La degeneración por unidad de área crece proporcionalmente a $B$', 'Su separación es independiente de la masa'],
    correctas: [0, 1, 3],
    explicacion: '$E_n=\\hbar\\omega_c(n+\\frac12)$ con $\\omega_c=eB/m$ (depende de la masa); $N_\\Phi=BA/\\Phi_0$, lineal en $B$. La energía no depende del centro $X_k$: de ahí la degeneración.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const ne = r.pick([1, 2, 3, 4, 5]), B = r.pick([2, 3, 4, 6, 8, 10]);
      const nu = ne * 1e15 * 4.135667696e-15 / B;
      return {
        enunciado: 'Un gas bidimensional de electrones tiene densidad $n_e=' + ne + '\\times10^{11}\\ \\mathrm{cm^{-2}}$. ¿Cuál es el factor de llenado $\\nu$ a $B=' + B + '$ T?',
        respuesta: nu,
        explicacion: '$\\nu=n_eh/(eB)=' + ne + '\\times10^{15}\\ \\mathrm{m^{-2}}\\times4.1357\\times10^{-15}\\ \\mathrm{Wb}/' + B + '\\ \\mathrm T\\approx' + nu.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En el anillo de Aharonov-Bohm, $E_m=E_0\\,(m-f)^2$ con $f=\\Phi/\\Phi_0$. Calcula la corriente persistente $I=-\\partial E_m/\\partial\\Phi$ en unidades de $E_0/\\Phi_0$; escríbela en función de <code>m</code> y <code>f</code>.',
    respuesta: '2*(m-f)', variables: ['m', 'f'], dominio: { m: [-2, 2], f: [-1, 1] },
    explicacion: '$\\partial E_m/\\partial f=-2E_0(m-f)$ y $\\partial f/\\partial\\Phi=1/\\Phi_0$, así que $I=2(m-f)\\,E_0/\\Phi_0$. Se anula cuando $f=m$ y cambia de signo con $f$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En un experimento de Aharonov-Bohm con electrones, ¿qué flujo encerrado devuelve el patrón de interferencia exactamente a su forma inicial?',
    opciones: ['$\\Phi=h/e$', '$\\Phi=h/2e$', '$\\Phi=\\hbar/e$', 'Cualquier flujo: el patrón no cambia porque $\\mathbf B=0$ en los caminos'],
    correcta: 0,
    explicacion: '$\\Delta\\varphi=e\\Phi/\\hbar=2\\pi\\Phi/(h/e)$. Un desfase de $2\\pi$ requiere $\\Phi=h/e$. Con $h/2e$ el desfase es $\\pi$: el máximo central pasa a mínimo.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El desfase de Aharonov-Bohm depende de la forma concreta de los dos caminos, no solo del flujo que encierran.',
    correcta: false,
    explicacion: 'El desfase es $\\frac q\\hbar\\oint\\mathbf A\\cdot\\dd\\mathbf l=q\\Phi/\\hbar$ (teorema de Stokes): solo depende del flujo encerrado. Por eso es una magnitud topológica e invariante gauge.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el experimento de Tonomura et al. (1986), el campo del imán toroidal quedaba blindado por niobio superconductor. ¿Por qué los desfases medidos fueron solo $0$ o $\\pi$?',
    opciones: ['Porque el flujo atrapado en un superconductor está cuantizado en múltiplos de $h/2e$', 'Porque el niobio refleja la mitad de los electrones', 'Porque el campo de fuga es exactamente nulo', 'Porque los electrones del haz forman pares de Cooper'],
    correcta: 0,
    explicacion: 'En el superconductor los portadores son pares de carga $2e$, y el flujo atrapado vale $N\\,h/2e$. Para los electrones del haz (carga $e$) eso da $\\Delta\\varphi=e\\Phi/\\hbar=N\\pi$: $0$ o $\\pi$ módulo $2\\pi$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: '¿Cuánto vale la resistencia Hall (en ohmios) en la meseta $\\nu=3$ del efecto Hall cuántico entero?',
    respuesta: 25812.80745 / 3, tolerancia: 0.0005,
    explicacion: '$R_{xy}=h/(\\nu e^2)=R_K/3=25\\,812.807/3\\approx8604.27\\ \\Omega$. Desde 2019, con $h$ y $e$ exactos, $R_K$ es exacto.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Cuánto vale el conmutador $[\\hat\\Pi_x,\\hat\\Pi_y]$ de las componentes del momento cinético en un campo $\\mathbf B=B\\hat{\\mathbf z}$?',
    opciones: ['$\\ii\\hbar qB$', '$0$', '$-\\ii\\hbar qB/m$', '$\\ii\\hbar$'],
    correcta: 0,
    explicacion: '$[\\hat p_x-qA_x,\\hat p_y-qA_y]=\\ii\\hbar q(\\partial_xA_y-\\partial_yA_x)=\\ii\\hbar qB_z$. Las dos componentes de la velocidad son conjugadas: de ahí el espectro de oscilador.'
  }
]);
