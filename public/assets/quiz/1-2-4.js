/* Banco de preguntas — 1.2.4 Integrales múltiples y jacobianos */
Quiz.registrar('1.2.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con el convenio físico (ISO 80000-2: $\\theta$ ángulo polar medido desde $+z$, $\\varphi$ azimutal), ¿cuál es el elemento de volumen en coordenadas esféricas?',
    opciones: ['$r^2\\sin\\theta\\,\\dd r\\,\\dd\\theta\\,\\dd\\varphi$', '$r\\sin\\theta\\,\\dd r\\,\\dd\\theta\\,\\dd\\varphi$', '$r^2\\cos\\theta\\,\\dd r\\,\\dd\\theta\\,\\dd\\varphi$', '$r\\,\\dd r\\,\\dd\\theta\\,\\dd\\varphi$'],
    correcta: 0,
    explicacion: 'Las tres aristas de la celda esférica miden $\\dd r$, $r\\,\\dd\\theta$ y $r\\sin\\theta\\,\\dd\\varphi$ (el radio del paralelo es $r\\sin\\theta$). Su producto es el jacobiano $r^2\\sin\\theta$. El $\\cos\\theta$ aparece si se mide el ángulo desde el plano $xy$ (latitud), no desde el eje $z$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualquier función integrable sobre un disco $D$ se cumple $\\iint_D f\\,\\dd x\\,\\dd y=\\iint f(r\\cos\\varphi,r\\sin\\varphi)\\,\\dd r\\,\\dd\\varphi$, con los límites correspondientes en $r$ y $\\varphi$.',
    correcta: false,
    explicacion: 'Falta el jacobiano: $\\dd x\\,\\dd y=r\\,\\dd r\\,\\dd\\varphi$. Una celda $\\Delta r\\times\\Delta\\varphi$ del plano $(r,\\varphi)$ se transforma en un trozo de corona de área $\\approx r\\,\\Delta r\\,\\Delta\\varphi$, más grande cuanto más lejos del origen. Sin ese factor, el área del disco unidad saldría $2\\pi$ en lugar de $\\pi$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'cm²', tolerancia: 0.005,
    generar: function (r) {
      const a = r.int(2, 9), b = r.int(1, a - 1);
      return {
        enunciado: 'Una placa elíptica tiene semiejes $a=' + a + '$ cm y $b=' + b + '$ cm. Calcula su área usando el cambio $x=ar\\cos\\varphi$, $y=br\\sin\\varphi$.',
        respuesta: Math.PI * a * b,
        explicacion: 'El jacobiano del cambio es $J=abr$, así que $A=\\int_0^{2\\pi}\\!\\int_0^1 ab\\,r\\,\\dd r\\,\\dd\\varphi=\\pi ab=\\pi\\cdot' + a + '\\cdot' + b + '\\approx' + (Math.PI * a * b).toFixed(2) + '$ cm². El cambio «estira» el disco unidad un factor $a$ en $x$ y $b$ en $y$: el área se multiplica por $ab$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'kg', tolerancia: 0.01,
    generar: function (r) {
      const s0 = r.int(1, 6), R = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
      const M = 2 * Math.PI * s0 * R * R / 3;
      return {
        enunciado: 'Un disco delgado de radio $R=' + R + '$ m tiene densidad superficial $\\sigma(r)=\\sigma_0\\,r/R$ con $\\sigma_0=' + s0 + '\\ \\mathrm{kg/m^2}$ (nula en el centro, máxima en el borde). ¿Cuál es su masa?',
        respuesta: M,
        explicacion: '$M=\\int_0^{2\\pi}\\!\\int_0^R\\sigma_0\\frac rR\\,r\\,\\dd r\\,\\dd\\varphi=\\frac{2\\pi\\sigma_0}{R}\\frac{R^3}{3}=\\frac{2\\pi\\sigma_0R^2}{3}\\approx' + M.toFixed(4) + '$ kg. Control: es $2/3$ de la masa que tendría con densidad uniforme $\\sigma_0$ ($\\pi\\sigma_0R^2$), porque la densidad es menor hacia el centro.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'kg·m²', tolerancia: 0.01,
    generar: function (r) {
      const M = r.pick([0.5, 1.2, 2.0, 3.5, 5.0, 7.3]), R = r.pick([0.05, 0.08, 0.10, 0.15, 0.20]);
      const I = 7 / 5 * M * R * R;
      return {
        enunciado: 'Una esfera maciza y homogénea de masa $M=' + M + '$ kg y radio $R=' + R + '$ m gira alrededor de un eje <strong>tangente</strong> a su superficie. ¿Cuál es su momento de inercia respecto a ese eje?',
        respuesta: I,
        explicacion: 'Respecto a un diámetro $I_{\\rm CM}=\\tfrac25MR^2$. El eje tangente es paralelo a un diámetro y está a distancia $R$, así que por el teorema de Steiner $I=\\tfrac25MR^2+MR^2=\\tfrac75MR^2\\approx' + I.toPrecision(3) + '\\ \\mathrm{kg\\,m^2}$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La región de la integral $\\int_0^1\\!\\int_{x^2}^{1} f(x,y)\\,\\dd y\\,\\dd x$ se describe también integrando primero en $x$. ¿Cuál es la expresión equivalente?',
    opciones: ['$\\int_0^1\\!\\int_0^{\\sqrt y} f\\,\\dd x\\,\\dd y$', '$\\int_0^1\\!\\int_{\\sqrt y}^{1} f\\,\\dd x\\,\\dd y$', '$\\int_0^1\\!\\int_{y^2}^{1} f\\,\\dd x\\,\\dd y$', '$\\int_{x^2}^1\\!\\int_0^1 f\\,\\dd x\\,\\dd y$'],
    correcta: 0,
    explicacion: 'La región es $\\{0\\le x\\le1,\\ x^2\\le y\\le1\\}$: está por encima de la parábola. Para un $y$ fijo entre 0 y 1, $x$ va desde 0 hasta la parábola, $x=\\sqrt y$. La última opción es absurda: los límites exteriores nunca pueden depender de una variable ya integrada.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    enunciado: 'Calcula $\\displaystyle\\iint_{\\mathbb R^2}\\e^{-(x^2+y^2)}\\,\\dd x\\,\\dd y$.',
    respuesta: Math.PI,
    explicacion: 'En polares: $\\int_0^{2\\pi}\\!\\int_0^\\infty \\e^{-r^2}r\\,\\dd r\\,\\dd\\varphi=2\\pi\\cdot\\tfrac12=\\pi\\approx3.1416$. Es el cuadrado de la integral gaussiana $\\int\\e^{-x^2}\\dd x=\\sqrt\\pi$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula el jacobiano $J=\\dfrac{\\partial(x,y)}{\\partial(u,v)}$ de la transformación $x=\\e^u\\cos v$, $y=\\e^u\\sin v$ (coordenadas «log-polares»). Escribe $J(u,v)$.',
    respuesta: 'exp(2*u)', variables: ['u', 'v'], dominio: { u: [-1, 1], v: [0, 3] },
    explicacion: '$J=\\begin{vmatrix}\\e^u\\cos v&-\\e^u\\sin v\\\\ \\e^u\\sin v&\\e^u\\cos v\\end{vmatrix}=\\e^{2u}(\\cos^2v+\\sin^2v)=\\e^{2u}$. Es el caso polar con $r=\\e^u$: $r\\,\\dd r=\\e^{u}\\cdot\\e^u\\dd u$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para sólidos homogéneos de masa $M$, ¿cuáles de estas afirmaciones son correctas? Marca todas.',
    opciones: [
      'Teorema de Steiner: $I=I_{\\rm CM}+Md^2$ para un eje paralelo al que pasa por el CM, a distancia $d$.',
      'El momento de inercia de un cilindro macizo respecto a su eje no depende de su altura si $M$ y $R$ están fijos.',
      'El centro de masa de un cono macizo está a $h/3$ de la base.',
      'Una capa esférica delgada tiene $I=\\tfrac23MR^2$ respecto a un diámetro.',
      'Un cubo de arista $a$ tiene $I=Ma^2/12$ respecto a un eje por su centro paralelo a una arista.'
    ],
    correctas: [0, 1, 3],
    explicacion: 'El cilindro: $I=\\tfrac12MR^2$, sin $h$ (cada rodaja contribuye igual). El cono tiene su CM a $h/4$ de la base ($h/3$ es el del triángulo o el de la superficie lateral del cono). La capa: $\\langle x^2+y^2\\rangle=\\tfrac23R^2$. El cubo: $I=M(a^2+a^2)/12=Ma^2/6$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El centro de masa de un cono macizo homogéneo de altura $h$ está a una distancia $h/4$ de su base.',
    correcta: true,
    explicacion: 'Con el vértice en el origen, el área de la sección es $\\propto z^2$, así que $\\bar z=\\int_0^h z\\cdot z^2\\dd z/\\int_0^h z^2\\dd z=\\tfrac34h$ desde el vértice, es decir, $h/4$ desde la base. La masa se acumula cerca de la base.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '%', tolerancia: 0.02,
    generar: function (r) {
      const e0 = r.pick([0.8, 1.2, 1.5, 2.0, 2.4, 3.0]), k = r.pick([2, 4, 5, 10]);
      return {
        enunciado: 'Un cálculo de Monte Carlo del volumen de un sólido con $N=10^4$ puntos tiene un error relativo típico del ' + e0 + ' %. ¿Qué error relativo típico esperas con ' + (k * k) + ' veces más puntos?',
        respuesta: e0 / k,
        explicacion: 'El error de Monte Carlo decrece como $1/\\sqrt N$. Multiplicar $N$ por ' + (k * k) + ' divide el error por $\\sqrt{' + (k * k) + '}=' + k + '$: ' + e0 + ' % / ' + k + ' $\\approx$ ' + (e0 / k).toFixed(3) + ' %. Ganar una cifra decimal cuesta 100 veces más puntos, en cualquier dimensión.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el momento de inercia de un cilindro macizo homogéneo de masa $M$ y radio $R$ respecto a su eje de simetría?',
    opciones: ['$\\tfrac12MR^2$', '$MR^2$', '$\\tfrac25MR^2$', '$\\tfrac13MR^2$'],
    correcta: 0,
    explicacion: '$I=\\int s^2\\,\\dd m=\\rho h\\int_0^{2\\pi}\\!\\int_0^R s^2\\,s\\,\\dd s\\,\\dd\\varphi=\\rho h\\,2\\pi R^4/4$ y $M=\\rho\\pi R^2h$, luego $I=\\tfrac12MR^2$. $MR^2$ es el de un aro (toda la masa en el borde); $\\tfrac25MR^2$, el de la esfera maciza.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const w = r.pick([0.8, 1.0, 1.5, 2.0, 2.5]), a = r.pick([0.5, 0.75, 1.0, 1.2, 1.5]);
      const f = 1 - Math.exp(-2 * a * a / (w * w));
      return {
        enunciado: 'Un haz láser gaussiano tiene intensidad $I(r)=I_0\\,\\e^{-2r^2/w^2}$ con $w=' + w + '$ mm. ¿Qué <strong>fracción</strong> de la potencia total atraviesa un diafragma circular centrado de radio $a=' + a + '$ mm? (Responde un número entre 0 y 1.)',
        respuesta: f,
        explicacion: '$P(a)=\\int_0^{2\\pi}\\!\\int_0^a I_0\\e^{-2r^2/w^2}r\\,\\dd r\\,\\dd\\varphi=\\frac{\\pi w^2I_0}{2}\\left(1-\\e^{-2a^2/w^2}\\right)$, y la potencia total es el límite $a\\to\\infty$. La fracción es $1-\\e^{-2a^2/w^2}\\approx' + f.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la integral interior $g(x)=\\displaystyle\\int_0^{x}(x+y)\\,\\dd y$ (con $x$ fijo) y escríbela en función de $x$.',
    respuesta: '3*x^2/2', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: 'Con $x$ constante: $\\int_0^x(x+y)\\dd y=\\left[xy+\\tfrac{y^2}{2}\\right]_0^x=x^2+\\tfrac{x^2}{2}=\\tfrac32x^2$. Es el primer paso de una integral iterada sobre el triángulo $0\\le y\\le x$: la variable exterior actúa como una constante.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.003,
    enunciado: 'Usando $V_d(R)=\\dfrac{\\pi^{d/2}}{\\Gamma(d/2+1)}R^d$, calcula el volumen (hipervolumen) de la bola unidad en $d=4$ dimensiones.',
    respuesta: Math.PI * Math.PI / 2,
    explicacion: '$\\Gamma(3)=2!=2$, así que $V_4=\\pi^2/2\\approx4.935$. Compara con el hipercubo $[-1,1]^4$ de volumen $16$: la bola ocupa solo el $31\\,\\%$, y la fracción cae en picado al subir la dimensión (lo verás en el laboratorio de Monte Carlo).'
  }
]);
