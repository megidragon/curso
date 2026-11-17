/* Banco de preguntas — 3.1.5 Potencial vector, libertad gauge y energía magnetostática */
Quiz.registrar('3.1.5', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué propiedad de $\\mathbf B$ garantiza que puede escribirse como $\\mathbf B=\\rot\\mathbf A$?',
    opciones: ['$\\divg\\mathbf B=0$', '$\\rot\\mathbf B=\\mu_0\\mathbf J$', '$\\mathbf B$ decae como $1/r^2$', '$\\mathbf B$ es perpendicular a la velocidad'],
    correcta: 0,
    explicacion: 'Un campo sin divergencia es (en todo el espacio) el rotacional de otro: es la contrapartida de «sin rotacional ⇒ gradiente». La ley de Ampère se usa después para obtener la ecuación de $\\mathbf A$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si $\\mathbf A\'=\\mathbf A+\\grad\\lambda$ para cualquier función $\\lambda$, ambos potenciales describen el mismo campo magnético.',
    correcta: true,
    explicacion: '$\\rot(\\grad\\lambda)=0$ para cualquier $\\lambda$, así que $\\rot\\mathbf A\'=\\rot\\mathbf A$. Es la libertad gauge.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'mH', tolerancia: 0.01,
    generar: function (r) {
      const N = r.pick([200, 500, 1000]), l = r.pick([0.2, 0.25, 0.5]), Rc = r.pick([1, 1.5, 2, 3]);
      const L = 1.25663706212e-6 * N * N * Math.PI * Math.pow(Rc * 1e-2, 2) / l * 1e3;
      return {
        enunciado: 'Calcula la autoinductancia (en mH) de un solenoide largo de ' + N + ' espiras, ' + l + ' m de longitud y ' + Rc + ' cm de radio.',
        respuesta: L,
        explicacion: '$L=\\mu_0N^2\\pi R^2/l\\approx' + L.toFixed(4) + '$ mH. Crece con $N^2$: duplicar las espiras cuadruplica $L$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'J/m³', tolerancia: 0.01,
    generar: function (r) {
      const B = r.pick([0.1, 0.5, 1, 1.5, 3, 8.3]);
      const u = B * B / (2 * 1.25663706212e-6);
      return {
        enunciado: '¿Qué densidad de energía (en J/m³) almacena un campo magnético de ' + B + ' T en el vacío?',
        respuesta: u,
        explicacion: '$u=B^2/2\\mu_0\\approx' + u.toExponential(3) + '$ J/m³.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Fuera de un solenoide ideal infinito, ¿qué ocurre con $\\mathbf B$ y con $\\mathbf A$ (gauge de Coulomb)?',
    opciones: ['$\\mathbf B=0$ pero $\\mathbf A=\\frac{\\Phi}{2\\pi s}\\hat{\\boldsymbol\\varphi}\\neq0$.', 'Ambos son nulos.', '$\\mathbf B\\neq0$ y $\\mathbf A=0$.', 'Ambos decaen como $1/s^2$.'],
    correcta: 0,
    explicacion: 'La circulación de $\\mathbf A$ alrededor del solenoide es el flujo encerrado, $\\Phi$, aunque $\\mathbf B$ sea nulo sobre la curva. Es la base del efecto Aharonov-Bohm.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'nH/m', tolerancia: 0.01,
    generar: function (r) {
      const ba = r.pick([2, 3, 3.5, 4, 5, 10]);
      const L = 2e-7 * 1.000000000550 * Math.log(ba) * 1e9;
      return {
        enunciado: 'Un cable coaxial tiene $b/a=' + ba + '$. ¿Cuál es su inductancia por unidad de longitud en nH/m (corriente superficial en el conductor interior)?',
        respuesta: L,
        explicacion: '$L/l=\\frac{\\mu_0}{2\\pi}\\ln(b/a)=2\\times10^{-7}\\ln' + ba + '\\approx' + L.toFixed(2) + '$ nH/m.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas expresiones de la energía magnetostática son correctas para corrientes estacionarias localizadas? Marca todas.',
    opciones: ['$W=\\frac12LI^2$ (un circuito)', '$W=\\frac12\\int\\mathbf A\\cdot\\mathbf J\\,\\dd^3r$', '$W=\\frac1{2\\mu_0}\\int B^2\\,\\dd^3r$', '$W=\\int\\mathbf A\\cdot\\mathbf J\\,\\dd^3r$ (sin el 1/2)', '$W=\\frac{\\mu_0}{2}\\int B^2\\,\\dd^3r$'],
    correctas: [0, 1, 2],
    explicacion: 'Las tres primeras son equivalentes (el término de superficie se anula en el infinito). Falta el factor 1/2 en la cuarta, y la quinta tiene $\\mu_0$ en el lugar equivocado: $u=B^2/2\\mu_0$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para un campo uniforme $B=1$ en la dirección $z$, en el gauge simétrico, escribe la componente $A_y(x,y)$.',
    respuesta: 'x/2', variables: ['x', 'y'], dominio: { x: [-2, 2], y: [-2, 2] },
    explicacion: '$\\mathbf A=\\frac12\\mathbf B\\times\\mathbf r=\\frac12(-By,\\,Bx,\\,0)$; con $B=1$, $A_y=x/2$. Comprueba: $\\partial_xA_y-\\partial_yA_x=\\frac12+\\frac12=1$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'N/m', tolerancia: 0.01,
    generar: function (r) {
      const I1 = r.pick([1, 2, 5, 10]), I2 = r.pick([1, 3, 5]), d = r.pick([0.01, 0.05, 0.1, 1]);
      const F = 1.25663706212e-6 * I1 * I2 / (2 * Math.PI * d);
      return {
        enunciado: 'Dos hilos paralelos muy largos separados ' + d + ' m llevan ' + I1 + ' A y ' + I2 + ' A en el mismo sentido. ¿Qué fuerza por unidad de longitud se ejercen?',
        respuesta: F,
        explicacion: '$F/l=\\mu_0I_1I_2/(2\\pi d)\\approx' + F.toExponential(3) + '$ N/m, atractiva. Con 1 A y 1 m es $2\\times10^{-7}$ N/m: la antigua definición del amperio.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La inductancia mutua cumple $M_{12}=M_{21}$ aunque las dos espiras tengan formas y tamaños muy distintos.',
    correcta: true,
    explicacion: 'La fórmula de Neumann $M=\\frac{\\mu_0}{4\\pi}\\oint\\oint\\frac{\\dd\\mathbf l_1\\cdot\\dd\\mathbf l_2}{|\\mathbf r_1-\\mathbf r_2|}$ es simétrica en los dos circuitos. Esto permite calcular el flujo «fácil» en lugar del difícil.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Se parte de un potencial $\\mathbf A_0$ con $\\divg\\mathbf A_0=f\\neq0$. ¿Qué ecuación debe cumplir $\\lambda$ para que $\\mathbf A_0+\\grad\\lambda$ esté en el gauge de Coulomb?',
    opciones: ['$\\nabla^2\\lambda=-f$', '$\\grad\\lambda=-\\mathbf A_0$', '$\\rot\\lambda=f$', '$\\nabla^2\\lambda=f$'],
    correcta: 0,
    explicacion: '$\\divg(\\mathbf A_0+\\grad\\lambda)=f+\\nabla^2\\lambda=0$: una ecuación de Poisson, que siempre tiene solución. Por eso el gauge de Coulomb siempre es alcanzable.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'nH', tolerancia: 0.01,
    generar: function (r) {
      const rr = r.pick([0.5, 1, 2]), R = r.pick([20, 30, 50]);
      const M = 1.25663706212e-6 * Math.PI * Math.pow(rr * 1e-2, 2) / (2 * R * 1e-2) * 1e9;
      return {
        enunciado: 'Una espira de ' + rr + ' cm de radio está en el centro y en el plano de otra de ' + R + ' cm de radio. Estima su inductancia mutua en nH.',
        respuesta: M,
        explicacion: 'El campo en el centro de la grande es $\\mu_0I/2R$, casi uniforme sobre la pequeña: $M\\approx\\mu_0\\pi r^2/(2R)\\approx' + M.toFixed(4) + '$ nH (usando $M_{12}=M_{21}$).'
      };
    }
  }
]);
