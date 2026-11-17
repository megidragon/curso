/* Banco de preguntas — 5.1.2 Observables compatibles, conmutadores e incertidumbre */
Quiz.registrar('5.1.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Dos observables $\\hat A$ y $\\hat B$ cumplen $[\\hat A,\\hat B]=0$. ¿Qué puedes asegurar?',
    opciones: ['Existe una base de autovectores comunes de ambos', 'Todo autovector de $\\hat A$ es autovector de $\\hat B$, aunque haya degeneración', 'Tienen los mismos autovalores', '$\\hat A=\\hat B$'],
    correcta: 0,
    explicacion: 'Si conmutan, existe una base propia común. Pero con degeneración, un autovector cualquiera de $\\hat A$ (una combinación dentro de un subespacio degenerado) no tiene por qué serlo de $\\hat B$: hay que diagonalizar $\\hat B$ dentro de cada subespacio.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con $[\\hat x,\\hat p]=\\ii\\hbar$, se cumple $[\\hat p,\\hat x^2]=-\\ii\\hbar\\,g(\\hat x)$. Escribe $g(x)$.',
    respuesta: '2*x', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: '$[\\hat p,\\hat x^2]=[\\hat p,\\hat x]\\hat x+\\hat x[\\hat p,\\hat x]=-2\\ii\\hbar\\hat x$. En general $[\\hat p,g(\\hat x)]=-\\ii\\hbar g\'(\\hat x)$: con $g=x^2$, $g\'=2x$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'm/s', tolerancia: 0.01,
    generar: function (r) {
      const dx = r.pick([0.05, 0.1, 0.2, 0.5, 1.0]);
      const v = 1.054571817e-34 / (2 * dx * 1e-9 * 9.1093837015e-31);
      return {
        enunciado: 'Un electrón está localizado con $\\Delta x=' + dx + '$ nm. ¿Cuál es la incertidumbre mínima de su velocidad?',
        respuesta: v,
        explicacion: '$\\Delta v\\ge\\hbar/(2m_e\\Delta x)=1.055\\times10^{-34}/(2\\times9.109\\times10^{-31}\\times' + dx + '\\times10^{-9})\\approx' + (v / 1e5).toFixed(3) + '\\times10^5$ m/s.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Para cualquier estado de un espín $\\tfrac12$ se cumple $\\Delta S_x\\,\\Delta S_y\\ge\\hbar^2/4$.',
    correcta: false,
    explicacion: 'Falso. La cota de Robertson es $\\tfrac\\hbar2|\\expval{S_z}|$, que depende del estado. Para un estado del ecuador de la esfera de Bloch, por ejemplo $\\ket{+x}$, vale 0, y en efecto $\\Delta S_x=0$. Solo para $\\ket{\\uparrow}$ o $\\ket{\\downarrow}$ la cota es $\\hbar^2/4$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const g = r.pick([30, 45, 60, 90, 120, 135, 150]);
      const P = Math.pow(Math.cos(g * Math.PI / 360), 2);
      return {
        enunciado: 'Un espín $\\tfrac12$ preparado en $\\ket{+\\mathbf n}$ se mide según una dirección $\\mathbf m$ que forma ' + g + '° con $\\mathbf n$. ¿Qué probabilidad hay de obtener $+\\hbar/2$?',
        respuesta: P,
        explicacion: '$P=(1+\\cos\\gamma)/2=\\cos^2(\\gamma/2)=\\cos^2(' + (g / 2) + '^\\circ)=' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos pares de observables son compatibles? Marca todos.',
    opciones: ['$\\hat L_z$ y $\\hat{\\mathbf L}^2$', '$\\hat x$ y $\\hat p_y$', '$\\hat L_x$ y $\\hat L_y$', '$\\hat x$ y $\\hat p_x$', '$\\hat H$ y $\\hat p$ para una partícula libre'],
    correctas: [0, 1, 4],
    explicacion: '$[\\hat L_z,\\hat{\\mathbf L}^2]=0$; $[\\hat x,\\hat p_y]=0$ (componentes distintas); para la partícula libre $\\hat H=\\hat p^2/2m$ conmuta con $\\hat p$. En cambio $[\\hat L_x,\\hat L_y]=\\ii\\hbar\\hat L_z$ y $[\\hat x,\\hat p_x]=\\ii\\hbar$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un haz de átomos con $S_z=+\\hbar/2$ atraviesa un Stern-Gerlach orientado según $x$ (se conservan ambos haces sin recombinarlos) y luego otro según $z$. ¿Qué fracción sale con $S_z=-\\hbar/2$?',
    opciones: ['1/2', '0', '1/4', '1'],
    correcta: 0,
    explicacion: 'La medida de $S_x$ deja cada átomo en $\\ket{+x}$ o $\\ket{-x}$, y en ambos $P(\\downarrow)=1/2$. Total: $\\tfrac12\\cdot\\tfrac12+\\tfrac12\\cdot\\tfrac12=\\tfrac12$. Sin la medida intermedia sería 0.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const n = r.int(0, 6);
      return {
        enunciado: 'Calcula $\\Delta x\\,\\Delta p/\\hbar$ para el estado $n=' + n + '$ del oscilador armónico cuántico.',
        respuesta: n + 0.5,
        explicacion: 'En el estado $n$, $\\expval{x^2}=(n+\\tfrac12)\\hbar/m\\omega$, $\\expval{p^2}=(n+\\tfrac12)\\hbar m\\omega$ y los valores medios son nulos, así que $\\Delta x\\Delta p=(n+\\tfrac12)\\hbar=' + (n + 0.5) + '\\,\\hbar$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué condición deben cumplir $\\ket f=\\delta\\hat x\\ket\\psi$ y $\\ket g=\\delta\\hat p\\ket\\psi$ para que $\\Delta x\\Delta p=\\hbar/2$?',
    opciones: ['$\\ket g=\\ii a\\ket f$ con $a$ real positivo', '$\\ket g=a\\ket f$ con $a$ real', '$\\braket{f|g}=0$', '$\\ket f$ y $\\ket g$ normalizados'],
    correcta: 0,
    explicacion: 'Igualdad en Cauchy-Schwarz exige $\\ket g\\propto\\ket f$; covarianza nula exige que la constante sea imaginaria pura. Con $a\\gt0$ la solución es normalizable: la gaussiana.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si un paquete gaussiano tiene una fase cuadrática (chirp) $\\e^{\\ii cx^2}$, su densidad $|\\psi(x)|^2$ es la misma que sin chirp pero $\\Delta x\\Delta p\\gt\\hbar/2$.',
    correcta: true,
    explicacion: 'La fase no altera $|\\psi|^2$, así que $\\Delta x$ no cambia. Pero $(\\Delta p)^2=\\hbar^2(1/4\\sigma^2+4c^2\\sigma^2)$ crece. La relación de Schrödinger, con la covarianza $2\\hbar c\\sigma^2$, sigue saturada.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'MHz', tolerancia: 0.01,
    generar: function (r) {
      const tau = r.pick([1.6, 5, 16, 26, 100]);
      const dnu = 1 / (2 * Math.PI * tau * 1e-9) / 1e6;
      return {
        enunciado: 'Un nivel atómico excitado tiene una vida media $\\tau=' + tau + '$ ns. ¿Cuál es la anchura natural de la línea emitida, $\\Delta\\nu=\\Gamma/h$?',
        respuesta: dnu,
        explicacion: '$\\Gamma=\\hbar/\\tau$, así que $\\Delta\\nu=1/(2\\pi\\tau)=' + dnu.toFixed(2) + '$ MHz.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la relación $\\Delta x\\Delta p\\ge\\hbar/2$, ¿qué representan $\\Delta x$ y $\\Delta p$?',
    opciones: ['Las desviaciones típicas de los resultados de medir $x$ (en unas copias) y $p$ (en otras) sobre sistemas preparados igual', 'El error instrumental de un detector de posición y de uno de momento', 'La perturbación que la medida de $x$ causa en $p$', 'La anchura del aparato y la resolución del detector'],
    correcta: 0,
    explicacion: 'Son dispersiones estadísticas del estado, definidas por $(\\Delta A)^2=\\expval{A^2}-\\expval{A}^2$. El principio no habla de la calidad de los aparatos.'
  }
]);
