/* Banco de preguntas — 6.2.2 Cuantización canónica de campos libres */
Quiz.registrar('6.2.2', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.int(2, 6);
      let f = 1; for (let k = 2; k <= n; k++) f *= k;
      return {
        enunciado: '¿Cuánto vale la norma al cuadrado $\\bra0 a^{' + n + '}(a^\\dagger)^{' + n + '}\\ket0$ para un modo con $[a,a^\\dagger]=1$?',
        respuesta: f,
        explicacion: 'Cada $a^\\dagger$ aporta un factor $\\sqrt{k}$: $(a^\\dagger)^{' + n + '}\\ket0=\\sqrt{' + n + '!}\\ket{' + n + '}$, y la norma al cuadrado es $' + n + '!=' + f + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const dnm = r.pick([50, 100, 150, 200, 300, 500]);
      const P = Math.PI * Math.PI * 1.054571817e-34 * 299792458 / (240 * Math.pow(dnm * 1e-9, 4));
      return {
        enunciado: 'Calcula la presión de Casimir (en Pa) entre dos placas conductoras ideales separadas $d=' + dnm + '$ nm. ($\\hbar c=3.1615\\times10^{-26}$ J m)',
        respuesta: P,
        explicacion: '$P=\\pi^2\\hbar c/(240d^4)=1.3001\\times10^{-27}\\ \\mathrm{J\\,m}/(' + dnm + '\\times10^{-9}\\ \\mathrm m)^4\\approx' + P.toPrecision(4) + '$ Pa. La dependencia $d^{-4}$ hace la fuerza muy sensible a la distancia.'
      };
    },
    unidad: 'Pa', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a2 = r.pick([1, 2, 3, 4, 6, 9]), n = r.int(0, 4);
      let f = 1; for (let k = 2; k <= n; k++) f *= k;
      const P = Math.exp(-a2) * Math.pow(a2, n) / f;
      return {
        enunciado: 'Un modo del campo está en un estado coherente con $|\\alpha|^2=' + a2 + '$. ¿Cuál es la probabilidad de encontrar exactamente $n=' + n + '$ cuantos?',
        respuesta: P,
        explicacion: 'La distribución es de Poisson: $P(n)=\\e^{-|\\alpha|^2}|\\alpha|^{2n}/n!=\\e^{-' + a2 + '}\\,' + a2 + '^{' + n + '}/' + n + '!\\approx' + P.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m = r.pick([0.5, 1, 2]), p1 = r.pick([1, 2, 3]), p2 = -r.pick([0, 1, 2]);
      const E = Math.sqrt(p1 * p1 + m * m) + Math.sqrt(p2 * p2 + m * m), P = p1 + p2;
      const M = Math.sqrt(E * E - P * P);
      return {
        enunciado: 'En 1D y unidades naturales, el estado $a^\\dagger_{p_1}a^\\dagger_{p_2}\\ket0$ tiene $p_1=' + p1 + '$, $p_2=' + p2 + '$ y masa de las partículas $m=' + m + '$. ¿Cuál es su masa invariante $M=\\sqrt{E^2-P^2}$?',
        respuesta: M,
        explicacion: '$E=\\omega_{p_1}+\\omega_{p_2}=' + E.toFixed(4) + '$, $P=' + P + '$, luego $M=' + M.toFixed(4) + '\\ge2m=' + (2 * m) + '$. Los estados de dos partículas forman un continuo por encima del umbral $2m$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la teoría cuántica del campo de Klein-Gordon, ¿qué papel tiene el término $a^\\dagger_{\\mathbf p}\\e^{+\\ii p\\cdot x}$ que en la teoría de una partícula era una «solución de energía negativa»?',
    opciones: ['Crea una partícula de energía positiva $\\omega_{\\mathbf p}$', 'Destruye una partícula de energía $-\\omega_{\\mathbf p}$', 'Es nulo por el orden normal', 'Crea un estado de energía negativa del mar de Dirac'],
    correcta: 0,
    explicacion: 'Como $[H,a^\\dagger_{\\mathbf p}]=\\omega_{\\mathbf p}a^\\dagger_{\\mathbf p}$, $a^\\dagger$ sube la energía en $+\\omega_{\\mathbf p}$. El hamiltoniano del campo es $\\ge0$ y no hay estados de energía negativa.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un estado con un número bien definido $n\\ge1$ de cuantos en un modo tiene valor medio del campo $\\langle\\phi\\rangle$ distinto de cero.',
    correcta: false,
    explicacion: '$\\bra n(a+a^\\dagger)\\ket n=0$ porque $a$ y $a^\\dagger$ cambian $n$ en una unidad. El estado más parecido a una onda clásica es el coherente, con número de cuantos indefinido.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué ocurriría si se cuantizara el campo de Dirac con conmutadores en lugar de anticonmutadores?',
    opciones: ['El hamiltoniano no estaría acotado inferiormente: crear antipartículas bajaría la energía', 'Los electrones tendrían espín entero', 'La carga eléctrica no se conservaría', 'No cambiaría nada observable'],
    correcta: 0,
    explicacion: 'Con conmutadores, $H=\\int\\omega(b^\\dagger b-d^\\dagger d)$. Los anticonmutadores cambian el signo al ordenar $dd^\\dagger$ y dan $H\\ge0$. Es el contenido del teorema espín-estadística.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre el espacio de Fock del campo escalar real libre son correctas?',
    opciones: ['El vacío cumple $a_{\\mathbf p}\\ket0=0$ para todo $\\mathbf p$', 'Los estados multipartícula son automáticamente simétricos bajo intercambio', 'El número de partículas se conserva en la teoría libre', 'Un estado de una partícula puede tener cualquier energía para un momento dado'],
    correctas: [0, 1, 2],
    explicacion: 'La simetría viene de $[a^\\dagger_{\\mathbf p},a^\\dagger_{\\mathbf q}]=0$, y $N$ conmuta con $H$ libre. Pero un estado de una partícula tiene $E=\\sqrt{\\mathbf p^2+m^2}$ fija: la relación de dispersión.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El conmutador $[\\phi(x),\\phi(y)]$ del campo escalar libre se anula cuando $x-y$ es de tipo espacio. ¿Qué garantiza esto?',
    opciones: ['Que medidas en puntos separados espacialmente no se influyen (causalidad)', 'Que la partícula no puede propagarse fuera del cono de luz: $\\langle0|\\phi(x)\\phi(y)|0\\rangle=0$', 'Que el vacío tiene energía nula', 'Que el campo es real'],
    correcta: 0,
    explicacion: 'La amplitud $D(x-y)$ no es cero fuera del cono de luz (decae como $\\e^{-mr}$), pero el conmutador sí lo es: la propagación de partícula y la de antipartícula se cancelan.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la regularización del efecto Casimir 1D, el resultado finito $-\\pi\\hbar c/(24d)$ no depende de la forma concreta del corte.',
    correcta: true,
    explicacion: 'El término que depende del corte es proporcional a $d$ (una densidad de energía uniforme que se cancela con el exterior) o se anula al quitar el corte. La parte $-\\pi/24d$ es universal (equivale a $\\zeta(-1)=-1/12$).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una cadena periódica con muelles entre vecinos de constante $K=1$, masas unidad, separación $a=1$ y un muelle local $\\kappa=m^2=1$ tiene modos de frecuencia $\\omega(k)$. Escríbela (para $0\\lt k\\lt\\pi$).',
    respuesta: 'sqrt(1+4*sin(k/2)^2)', variables: ['k'], dominio: { k: [0.1, 3] },
    explicacion: '$\\omega^2=\\kappa+4K\\sin^2(k/2)=1+4\\sin^2(k/2)$. Para $k\\to0$, $\\omega\\approx\\sqrt{1+k^2}$: la relación de Klein-Gordon con $m=1$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Para el campo complejo, la carga conservada (con orden normal) es…',
    opciones: ['$Q=N_a-N_b$ (partículas menos antipartículas)', '$Q=N_a+N_b$', '$Q=\\int|\\phi|^2\\dd^3x$, siempre positiva', '$Q=0$ porque el campo es complejo'],
    correcta: 0,
    explicacion: 'La corriente de Noether de la simetría $U(1)$ da $Q=\\int(a^\\dagger a-b^\\dagger b)$. Es la reinterpretación de la «densidad de probabilidad» de Klein-Gordon como densidad de carga.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un modo de fonones de $\\nu=2.0$ THz está en equilibrio a $T=77$ K. ¿Cuál es su ocupación media $\\langle n\\rangle=1/(\\e^{h\\nu/k_BT}-1)$? ($h=6.626\\times10^{-34}$ J s, $k_B=1.381\\times10^{-23}$ J/K)',
    respuesta: 0.4035, tolerancia: 0.01,
    explicacion: '$h\\nu/k_BT=6.626\\times10^{-34}\\cdot2\\times10^{12}/(1.381\\times10^{-23}\\cdot77)=1.2462$, luego $\\langle n\\rangle=1/(\\e^{1.2462}-1)\\approx0.403$: menos de un cuanto de media.'
  }
]);
