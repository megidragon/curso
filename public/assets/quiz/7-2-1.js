/* Banco de preguntas — 7.2.1 Redes cristalinas, red recíproca y difracción */
Quiz.registrar('7.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas simetrías de rotación es <strong>incompatible</strong> con una red periódica?',
    opciones: ['Eje de orden 5', 'Eje de orden 6', 'Eje de orden 4', 'Eje de orden 3'],
    correcta: 0,
    explicacion: 'En la base de vectores primitivos la rotación tiene matriz entera, así que su traza $1+2\\cos\\phi$ es entera: solo $\\phi=2\\pi/n$ con $n=1,2,3,4,6$. Para $n=5$, $1+2\\cos72^\\circ=1.618$ no es entero.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La red de panal de abeja del grafeno es una red de Bravais.',
    correcta: false,
    explicacion: 'Los dos átomos de la celda ven su entorno girado 180° uno respecto del otro, así que la red no «se ve igual» desde todos sus puntos. Es una red hexagonal con una base de dos átomos.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = Math.round(r.uniform(3.0, 6.0) * 1000) / 1000;
      const hkl = r.pick([[1, 1, 1], [2, 0, 0], [2, 2, 0], [3, 1, 1], [2, 2, 2]]);
      const N = hkl[0] * hkl[0] + hkl[1] * hkl[1] + hkl[2] * hkl[2];
      const d = a / Math.sqrt(N);
      return {
        enunciado: 'Un cristal cúbico tiene constante de red $a=' + a + '$ Å. ¿Cuánto vale el espaciado interplanar $d_{' + hkl.join('') + '}$ (en Å)?',
        respuesta: d,
        explicacion: '$d_{hkl}=a/\\sqrt{h^2+k^2+l^2}=' + a + '/\\sqrt{' + N + '}=' + d.toFixed(4) + '$ Å.'
      };
    },
    unidad: 'Å', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const d = Math.round(r.uniform(1.6, 3.4) * 1000) / 1000;
      const lam = r.pick([1.5406, 0.7107, 1.7890]);
      const th = Math.asin(lam / (2 * d)) * 180 / Math.PI;
      return {
        enunciado: 'Con rayos X de $\\lambda=' + lam + '$ Å, ¿a qué ángulo $2\\theta$ (en grados) aparece la reflexión de primer orden de unos planos con $d=' + d + '$ Å?',
        respuesta: 2 * th,
        explicacion: 'Bragg: $\\sin\\theta=\\lambda/2d=' + (lam / (2 * d)).toFixed(4) + '$, $\\theta=' + th.toFixed(2) + '^\\circ$ y el detector está a $2\\theta=' + (2 * th).toFixed(2) + '^\\circ$ del haz directo.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La red recíproca de una red cúbica centrada en las caras (fcc) de lado $a$ es…',
    opciones: ['una red bcc de lado $4\\pi/a$', 'una red fcc de lado $2\\pi/a$', 'una red cúbica simple de lado $2\\pi/a$', 'una red bcc de lado $2\\pi/a$'],
    correcta: 0,
    explicacion: 'Con $\\mathbf a_1=\\frac a2(0,1,1)$ etc. se obtiene $\\mathbf b_1=\\frac{2\\pi}a(-1,1,1)$ etc., que son los vectores primitivos de una bcc de lado $4\\pi/a$. Y la recíproca de bcc es fcc.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas reflexiones están <strong>permitidas</strong> en una red fcc monoatómica? Marca todas.',
    opciones: ['(111)', '(200)', '(110)', '(220)', '(210)'],
    correctas: [0, 1, 3],
    explicacion: 'En fcc, $S=4f$ si $h,k,l$ son todos pares o todos impares, y $S=0$ si son mezclados. (110) y (210) son mezclados: se extinguen.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el silicio (estructura diamante) la reflexión (200) está extinguida, aunque esté permitida en la red fcc subyacente.',
    correcta: true,
    explicacion: '$S=S_{\\rm fcc}[1+\\e^{-\\ii\\pi(h+k+l)/2}]$; con $h+k+l=2$ el corchete es $1+\\e^{-\\ii\\pi}=0$. Los átomos de la segunda subred reflejan con fase opuesta.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = Math.round(r.uniform(2.5, 6.5) * 100) / 100;
      const V = Math.pow(a, 3) / 4, Vs = Math.pow(2 * Math.PI, 3) / V;
      return {
        enunciado: 'Un metal fcc tiene $a=' + a + '$ Å. ¿Qué volumen tiene su primera zona de Brillouin (en Å$^{-3}$)?',
        respuesta: Vs,
        explicacion: 'La celda primitiva fcc tiene $V_c=a^3/4=' + V.toFixed(3) + '$ Å³ y la zona de Brillouin $(2\\pi)^3/V_c=' + Vs.toFixed(3) + '$ Å⁻³.'
      };
    },
    unidad: 'Å⁻³', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La condición de Laue para la difracción elástica es…',
    opciones: ['$\\mathbf k\'-\\mathbf k=\\mathbf G$, con $\\mathbf G$ de la red recíproca', '$\\mathbf k\'-\\mathbf k=\\mathbf R$, con $\\mathbf R$ de la red directa', '$\\mathbf k\'\\cdot\\mathbf k=0$', '$|\\mathbf k\'|=|\\mathbf k|+|\\mathbf G|$'],
    correcta: 0,
    explicacion: 'La amplitud dispersada es la transformada de Fourier de la densidad en $\\Delta\\mathbf k$, y para una función periódica solo es no nula en los vectores de la red recíproca. Junto con $|\\mathbf k\'|=|\\mathbf k|$ equivale a la ley de Bragg.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    enunciado: 'El cobre es fcc con $a=3.615$ Å y masa molar 63.546 g/mol. Calcula su densidad en g/cm³.',
    respuesta: 8.9345, unidad: 'g/cm³', tolerancia: 0.005,
    explicacion: '$\\rho=4M/(N_Aa^3)=4\\times63.546/(6.022\\times10^{23}\\times4.724\\times10^{-23})=8.93$ g/cm³ (medido: 8.96).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En un difractograma de polvo cúbico, escribe $\\sin^2\\theta$ en función de $N=h^2+k^2+l^2$ para $\\lambda=1.5$ Å y $a=3$ Å (usa la variable <code>N</code>).',
    respuesta: 'N/16', variables: ['N'], dominio: { N: [1, 12] },
    explicacion: 'De $2d\\sin\\theta=\\lambda$ con $d=a/\\sqrt N$: $\\sin^2\\theta=\\frac{\\lambda^2}{4a^2}N=\\frac{2.25}{36}N=N/16$. Las razones de $\\sin^2\\theta$ dan los enteros $N$ y con ellos la red.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'El difractograma del KCl (estructura NaCl) parece el de una red cúbica simple de lado $a/2$. ¿Por qué?',
    opciones: ['Porque K⁺ y Cl⁻ tienen ambos 18 electrones y sus factores de forma casi coinciden, así que las reflexiones con índices todos impares ($\\propto f_{\\rm K}-f_{\\rm Cl}$) casi se anulan', 'Porque el KCl es en realidad cúbico simple', 'Porque los rayos X no ven los iones potasio', 'Porque la constante de red del KCl es la mitad que la del NaCl'],
    correcta: 0,
    explicacion: 'En la estructura NaCl, $S\\propto f_+ + f_-$ para índices todos pares y $\\propto f_+ - f_-$ para todos impares. Con iones isoelectrónicos, las impares desaparecen y solo quedan reflexiones con $N$ par, como en una sc de lado $a/2$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const lam = Math.round(r.uniform(1.0, 2.5) * 100) / 100;
      const mn = 1.67492749804e-27, h = 6.62607015e-34, e = 1.602176634e-19;
      const E = h * h / (2 * mn * Math.pow(lam * 1e-10, 2)) / e * 1000;
      return {
        enunciado: '¿Qué energía cinética (en meV) tiene un neutrón de longitud de onda $\\lambda=' + lam + '$ Å? ($m_n=1.6749\\times10^{-27}$ kg)',
        respuesta: E,
        explicacion: '$E=h^2/(2m_n\\lambda^2)=' + E.toFixed(2) + '$ meV. Los neutrones térmicos tienen energías del orden de $k_BT\\approx25$ meV, comparables a las de los fonones.'
      };
    },
    unidad: 'meV', tolerancia: 0.01
  }
]);
