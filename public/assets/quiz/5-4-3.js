/* Banco de preguntas — 5.4.3 Sistemas cuánticos abiertos: decoherencia, Lindblad y medida */
Quiz.registrar('5.4.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un qubit en $(\\ket0+\\ket1)/\\sqrt2$ se entrelaza con el entorno: $\\to(\\ket0\\ket{E_0}+\\ket1\\ket{E_1})/\\sqrt2$. ¿Qué elementos de la matriz densidad reducida del qubit cambian?',
    opciones: ['Solo los no diagonales, que se multiplican por el solapamiento de los estados del entorno', 'Solo los diagonales (poblaciones)', 'Todos por igual', 'Ninguno: la evolución global es unitaria'],
    correcta: 0,
    explicacion: '$\\rho_S=\\tfrac12\\begin{pmatrix}1&\\braket{E_1|E_0}\\\\\\braket{E_0|E_1}&1\\end{pmatrix}$. Las poblaciones siguen siendo $1/2$; las coherencias se reducen. Si $\\braket{E_0|E_1}=0$, el qubit está en la mezcla $I/2$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const T1 = r.pick([20, 40, 50, 80, 100, 150]), Tp = r.pick([30, 60, 90, 120, 200, 500]);
      const T2 = 1 / (1 / (2 * T1) + 1 / Tp);
      return {
        enunciado: 'Un qubit tiene $T_1=' + T1 + '\\ \\mathrm{\\mu s}$ y tiempo de desfase puro $T_\\phi=' + Tp + '\\ \\mathrm{\\mu s}$. ¿Cuánto vale $T_2$?',
        respuesta: T2,
        explicacion: '$1/T_2=1/(2T_1)+1/T_\\phi=1/' + (2 * T1) + '+1/' + Tp + '$, de donde $T_2\\approx' + T2.toFixed(2) + '\\ \\mathrm{\\mu s}$, que cumple $T_2\\le2T_1=' + (2 * T1) + '\\ \\mathrm{\\mu s}$.'
      };
    },
    unidad: 'μs'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualquier qubit se cumple $T_2\\le2T_1$.',
    correcta: true,
    explicacion: 'La relajación de energía (amortiguamiento de amplitud) destruye también la coherencia, a ritmo $1/2T_1$. El desfase puro solo puede añadir: $1/T_2=1/2T_1+1/T_\\phi\\ge1/2T_1$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const L = r.pick([0.2, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
      return {
        enunciado: 'El vector de Bloch de un qubit tiene longitud $|\\mathbf r|=' + L + '$. ¿Cuál es la pureza $\\mathrm{Tr}\\,\\rho^2$?',
        respuesta: (1 + L * L) / 2,
        explicacion: 'Con $\\rho=\\tfrac12(I+\\mathbf r\\cdot\\boldsymbol\\sigma)$ y $\\mathrm{Tr}(\\sigma_i\\sigma_j)=2\\delta_{ij}$: $\\mathrm{Tr}\\rho^2=\\tfrac12(1+|\\mathbf r|^2)=' + ((1 + L * L) / 2).toFixed(3) + '$. Vale 1 en la superficie y 1/2 en el centro.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades garantiza la forma de Lindblad (GKSL) de la ecuación maestra? Marca todas.',
    opciones: ['Conserva la traza de $\\rho$', 'Conserva la hermiticidad de $\\rho$', 'Conserva la positividad (completa) de $\\rho$', 'Conserva la pureza $\\mathrm{Tr}\\rho^2$', 'Es reversible en el tiempo'],
    correctas: [0, 1, 2],
    explicacion: 'Genera en cada intervalo un canal cuántico: lineal, hermítico, de traza 1 y completamente positivo. La pureza en general cambia (es el objetivo: describir decoherencia) y la evolución es irreversible.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const O = r.pick([0.5, 1, 1.5, 2, 3]), D = r.pick([0, 0.5, 1, 2]);
      const p = (O * O / 4) / (D * D + 0.25 + O * O / 2);
      return {
        enunciado: 'Un átomo de dos niveles sin desfase puro se ilumina con $\\Omega=' + O + '\\,\\Gamma$ y desintonía $\\Delta=' + D + '\\,\\Gamma$. ¿Cuál es la población estacionaria del estado excitado?',
        respuesta: p,
        explicacion: '$\\rho_{ee}=\\dfrac{\\Omega^2/4}{\\Delta^2+\\Gamma^2/4+\\Omega^2/2}=\\dfrac{' + (O * O / 4) + '}{' + (D * D) + '+0.25+' + (O * O / 2) + '}\\approx' + p.toFixed(4) + '$. Nunca supera $1/2$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el modelo de un qubit acoplado a $N$ espines con acoplamientos aleatorios de tamaño típico $g$, ¿cómo escala el tiempo de decoherencia con $N$?',
    opciones: ['$\\tau_D\\propto1/\\sqrt N$', '$\\tau_D\\propto1/N$', '$\\tau_D\\propto\\e^{-N}$', 'No depende de $N$'],
    correcta: 0,
    explicacion: 'Para tiempos cortos $r(t)\\approx\\exp(-2t^2\\sum_kg_k^2)$ y $\\sum_kg_k^2\\propto N$, así que $\\tau_D=(2\\sum g_k^2)^{-1/2}\\propto N^{-1/2}$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const N = r.int(2, 40), p = Math.pow(Math.cos(Math.PI / (2 * N)), 2 * N);
      return {
        enunciado: 'Un pulso $\\pi$ que llevaría $\\ket0\\to\\ket1$ se interrumpe con $N=' + N + '$ medidas proyectivas equiespaciadas en la base $\\{\\ket0,\\ket1\\}$. ¿Qué probabilidad hay de encontrar el sistema en $\\ket0$ al final?',
        respuesta: p,
        explicacion: 'Entre medidas el estado gira $\\pi/N$ en la esfera; cada medida lo devuelve a $\\ket0$ con probabilidad $\\cos^2(\\pi/2N)$. Total: $\\cos^{2N}(\\pi/2N)\\approx' + p.toFixed(4) + '$ (efecto Zeno).'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La decoherencia resuelve completamente el problema de la medida: explica por qué en cada experimento se obtiene un resultado concreto.',
    correcta: false,
    explicacion: 'La decoherencia explica la ausencia de interferencias entre resultados macroscópicos y la selección de la base de puntero, pero el estado global sigue conteniendo todas las ramas. Por qué se observa una sola (y con la regla de Born) depende de la interpretación.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un qubit empieza en $\\ket1$ (excitado) y solo sufre amortiguamiento de amplitud. Escribe la componente $r_z$ de su vector de Bloch en función de $x=t/T_1$ (con $\\ket0$ en el polo norte).',
    respuesta: '1-2*exp(-x)', variables: ['x'], dominio: { x: [0, 5] },
    explicacion: '$r_z(t)=1-(1-r_z(0))\\e^{-t/T_1}$ con $r_z(0)=-1$: $r_z=1-2\\e^{-x}$. Pasa por el centro de la bola en $x=\\ln2$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué operador de salto describe el desfase puro con tasa $\\gamma_\\phi$ de las coherencias de un qubit?',
    opciones: ['$\\sqrt{\\gamma_\\phi/2}\\,\\sigma_z$', '$\\sqrt{\\gamma_\\phi}\\,\\sigma_-$', '$\\sqrt{\\gamma_\\phi}\\,\\sigma_x$', '$\\gamma_\\phi\\,I$'],
    correcta: 0,
    explicacion: '$\\mathcal D[\\sqrt\\kappa\\sigma_z]\\rho=\\kappa(\\sigma_z\\rho\\sigma_z-\\rho)$ deja las poblaciones y hace decaer las coherencias como $\\dot\\rho_{01}=-2\\kappa\\rho_{01}$: con $\\kappa=\\gamma_\\phi/2$ la tasa es $\\gamma_\\phi$. $\\sigma_-$ produce emisión espontánea; $\\sigma_x$, inversiones aleatorias; $I$ no hace nada.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre el experimento de Brune, Haroche y colaboradores (ENS, 1996), ¿qué afirmaciones son correctas?',
    opciones: ['Prepararon una superposición de dos estados de fase de un campo de microondas de pocos fotones en una cavidad', 'Observaron que la coherencia se perdía más deprisa cuanto más separadas estaban las dos componentes', 'Usaron átomos de Rydberg que atravesaban la cavidad uno a uno', 'Pusieron en superposición un gato real'],
    correctas: [0, 1, 2],
    explicacion: 'Fue un «gato de Schrödinger» de luz en una cavidad superconductora, sondeado con átomos de Rydberg. La dependencia con la separación de las componentes es la firma de la decoherencia predicha por la teoría.'
  }
]);
