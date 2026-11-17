/* Banco de preguntas — 3.3.4 Potenciales de Liénard-Wiechert */
Quiz.registrar('3.3.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué define el tiempo retardado $t_r$ para un observador en $\\mathbf r$ en el instante $t$?',
    opciones: ['$c(t-t_r)=|\\mathbf r-\\mathbf w(t_r)|$', '$t_r=t-|\\mathbf r-\\mathbf w(t)|/c$', '$t_r=\\gamma t$', '$c(t_r-t)=|\\mathbf r-\\mathbf w(t)|$'],
    correcta: 0,
    explicacion: 'La señal que llega en $t$ salió de la carga cuando estaba en $\\mathbf w(t_r)$, y recorrió esa distancia a velocidad $c$. La segunda opción usa la posición actual, que es un error típico.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para una carga que se mueve siempre más despacio que la luz, cada suceso de observación tiene un único tiempo retardado.',
    correcta: true,
    explicacion: 'La función $g(t\')=c(t-t\')-R(t\')$ es estrictamente decreciente porque $g\'=-c+\\hat{\\mathbf n}\\cdot\\mathbf v\\lt0$, así que solo se anula una vez: la línea de universo corta una sola vez el cono de luz pasado.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const E = r.pick([1.5, 2, 2.5, 3, 6, 8]);
      const v = 0.51099895 / (E * 1000) * 1e6;
      return {
        enunciado: 'Electrones de ' + E + ' GeV emiten radiación de sincrotrón. ¿Cuál es la semiapertura $1/\\gamma$ del cono, en microrradianes? ($m_ec^2=0.511$ MeV)',
        respuesta: v,
        explicacion: '$\\gamma=E/m_ec^2=' + (E * 1000 / 0.51099895).toFixed(0) + '$, luego $1/\\gamma\\approx' + v.toFixed(1) + '\\ \\mathrm{\\mu rad}$.'
      };
    },
    unidad: 'µrad', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const E = r.pick([1.5, 2, 3, 6]), rho = r.pick([5, 7, 10, 25]);
      const U = 88.46 * Math.pow(E, 4) / rho;
      return {
        enunciado: 'Un anillo de electrones de ' + E + ' GeV tiene imanes de radio de curvatura $\\rho=' + rho + '$ m. ¿Cuánta energía pierde cada electrón por vuelta, en keV?',
        respuesta: U,
        explicacion: '$U_0\\approx88.46\\ \\mathrm{keV}\\times E^4/\\rho=88.46\\times' + E + '^4/' + rho + '\\approx' + U.toFixed(1) + '$ keV.'
      };
    },
    unidad: 'keV', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b = r.pick([0.3, 0.5, 0.6, 0.8, 0.9, 0.95]);
      const g = 1 / Math.sqrt(1 - b * b);
      return {
        enunciado: 'Una carga se mueve uniformemente con $\\beta=' + b + '$. ¿Por qué factor se multiplica el campo eléctrico en el plano transversal (respecto a la posición actual) frente al de Coulomb a la misma distancia?',
        respuesta: g,
        explicacion: 'Con $\\psi=90^\\circ$, la fórmula de Heaviside da $(1-\\beta^2)/(1-\\beta^2)^{3/2}=\\gamma\\approx' + g.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El campo eléctrico de una carga que se mueve con velocidad constante apunta, en cada punto…',
    opciones: ['desde la posición actual de la carga', 'desde la posición retardada', 'en la dirección de la velocidad', 'perpendicular a la velocidad'],
    correcta: 0,
    explicacion: 'Como $\\mathbf w(t)-\\mathbf w(t_r)=R\\boldsymbol\\beta$, el numerador $R(\\hat{\\mathbf n}-\\boldsymbol\\beta)$ es el vector desde la posición actual. Es una «coincidencia» del movimiento uniforme; con aceleración ya no ocurre.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre la descomposición del campo de Liénard-Wiechert, ¿qué afirmaciones son correctas?',
    opciones: ['El campo de velocidad decae como $1/R^2$', 'El campo de aceleración decae como $1/R$ y transporta energía al infinito', '$\\mathbf B=\\hat{\\mathbf n}\\times\\mathbf E/c$ con $\\hat{\\mathbf n}$ retardado', 'El campo de aceleración es paralelo a $\\hat{\\mathbf n}$', 'El campo de velocidad depende de la aceleración'],
    correctas: [0, 1, 2],
    explicacion: 'El campo de aceleración es perpendicular a $\\hat{\\mathbf n}$ (es el doble producto vectorial $\\hat{\\mathbf n}\\times(\\ldots)$), y el de velocidad solo depende de $\\boldsymbol\\beta$ en el tiempo retardado.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un protón y un electrón de la misma energía (ultrarrelativista) recorren el mismo anillo. ¿En qué razón están sus pérdidas por radiación de sincrotrón?',
    opciones: ['$P_p/P_e=(m_e/m_p)^4\\approx10^{-13}$', '$P_p/P_e=m_e/m_p$', '$P_p/P_e=(m_e/m_p)^2$', 'Son iguales'],
    correcta: 0,
    explicacion: '$U_0\\propto\\gamma^4=(E/mc^2)^4$: a igual energía, la razón es $(m_e/m_p)^4=1/1836^4\\approx8.8\\times10^{-14}$. Por eso el LHC acelera protones.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const b = r.pick([0.2, 0.4, 0.5, 0.7, 0.8, 0.9]);
      const th = Math.acos((Math.sqrt(1 + 15 * b * b) - 1) / (3 * b)) * 180 / Math.PI;
      return {
        enunciado: 'Una carga con $\\beta=' + b + '$ tiene aceleración paralela a su velocidad. ¿En qué ángulo (en grados, respecto a la velocidad) es máxima $\\dd P/\\dd\\Omega$?',
        respuesta: th,
        explicacion: '$\\cos\\theta_{\\max}=(\\sqrt{1+15\\beta^2}-1)/(3\\beta)$, que da $\\theta_{\\max}\\approx' + th.toFixed(2) + '^\\circ$. Para $\\beta\\to0$ tiende a $90^\\circ$ (dipolo) y para $\\beta\\to1$ a $1/2\\gamma$.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En un acelerador lineal, la pérdida de energía por radiación de un electrón ultrarrelativista es despreciable aunque la fórmula de Liénard contenga un factor $\\gamma^6$.',
    correcta: true,
    explicacion: 'Para aceleración paralela $F=\\gamma^3ma$, así que $P_\\parallel=q^2\\gamma^6a^2/(6\\pi\\varepsilon_0c^3)=q^2F^2/(6\\pi\\varepsilon_0m^2c^3)$, independiente de $\\gamma$ y diminuta para los campos habituales.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En la radiación de sincrotrón, el pulso recibido dura $\\Delta t\\approx\\kappa\\,\\Delta t_r$ con $\\kappa\\approx1/(2\\gamma^2)$ y $\\Delta t_r\\approx2\\rho/(\\gamma c)$. Escribe $\\Delta t$ en unidades de $\\rho/c$ en función de $g=\\gamma$.',
    respuesta: '1/g^3', variables: ['g'], dominio: { g: [2, 50] },
    explicacion: '$\\Delta t\\approx\\frac{1}{2\\gamma^2}\\cdot\\frac{2\\rho}{\\gamma c}=\\frac{\\rho}{\\gamma^3c}$: de ahí la frecuencia crítica $\\omega_c\\sim\\gamma^3c/\\rho$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿De dónde procede el factor $1/(1-\\hat{\\mathbf n}\\cdot\\boldsymbol\\beta)$ de los potenciales de Liénard-Wiechert?',
    opciones: ['Del jacobiano $|\\dd h/\\dd t\'|$ al integrar la delta de retardo: una fuente que se acerca «contribuye» durante más tiempo', 'De la contracción de Lorentz de la carga', 'De la dilatación temporal del reloj propio de la carga', 'Es un error de redondeo de la aproximación dipolar'],
    correcta: 0,
    explicacion: '$\\delta(h(t\'))=\\delta(t\'-t_r)/|h\'(t_r)|$ con $h\'=1-\\hat{\\mathbf n}\\cdot\\boldsymbol\\beta$. Es un efecto geométrico de la propagación finita, también presente a velocidades no relativistas.'
  }
]);
