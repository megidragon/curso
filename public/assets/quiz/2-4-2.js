/* Banco de preguntas — 2.4.2 Cinemática y dinámica del cuerpo rígido */
Quiz.registrar('2.4.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la expresión correcta de los elementos del tensor de inercia de un sistema de partículas?',
    opciones: ['$I_{ij}=\\sum_a m_a\\,(r_a^2\\delta_{ij}-x_{a,i}x_{a,j})$', '$I_{ij}=\\sum_a m_a\\,x_{a,i}x_{a,j}$', '$I_{ij}=\\sum_a m_a\\,(r_a^2\\delta_{ij}+x_{a,i}x_{a,j})$', '$I_{ij}=\\sum_a m_a\\,r_a^2$ para todo $i,j$'],
    correcta: 0,
    explicacion: 'Sale de $\\mathbf L=\\sum m\\,\\mathbf r\\times(\\boldsymbol\\omega\\times\\mathbf r)=\\sum m\\,[r^2\\boldsymbol\\omega-(\\mathbf r\\cdot\\boldsymbol\\omega)\\mathbf r]$. La diagonal da $I_{xx}=\\sum m(y^2+z^2)$; los productos de inercia llevan signo menos.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para un sólido que gira libremente, el momento angular $\\mathbf L$ es siempre paralelo a la velocidad angular $\\boldsymbol\\omega$.',
    correcta: false,
    explicacion: '$\\mathbf L=\\mathsf I\\boldsymbol\\omega$ y $\\mathsf I$ no es en general múltiplo de la identidad. Solo cuando $\\boldsymbol\\omega$ está a lo largo de un eje principal (o el cuerpo es un trompo esférico) son paralelos.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'kg·m²', tolerancia: 0.01,
    generar: function (r) {
      const M = r.pick([0.5, 1, 1.5, 2, 3]), L = r.pick([0.4, 0.6, 0.8, 1.0, 1.2]), x = r.pick([0.1, 0.2, 0.25, 0.3]);
      const d = Math.round(Math.min(x, L / 2) * 100) / 100, I = M * L * L / 12 + M * d * d;
      return {
        enunciado: 'Una barra delgada de masa $' + M + '$ kg y longitud $' + L + '$ m gira alrededor de un eje perpendicular situado a $' + d + '$ m de su centro. ¿Cuál es su momento de inercia respecto de ese eje?',
        respuesta: I,
        explicacion: 'Steiner: $I=\\tfrac{1}{12}ML^2+Md^2=\\tfrac{1}{12}(' + M + ')(' + L + ')^2+(' + M + ')(' + d + ')^2\\approx' + I.toFixed(4) + '\\ \\mathrm{kg\\,m^2}$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un sólido con $I_1\\lt I_2\\lt I_3$ gira libremente. ¿Alrededor de qué ejes principales es estable la rotación (sin disipación)?',
    opciones: ['Alrededor de los ejes 1 y 3; el eje 2 es inestable', 'Solo alrededor del eje 3', 'Alrededor de los tres por igual', 'Solo alrededor del eje 2'],
    correcta: 0,
    explicacion: 'La linealización da $\\ddot\\omega_\\perp=-k^2\\omega_\\perp$ para los ejes extremos y $\\ddot\\omega_\\perp=+\\lambda^2\\omega_\\perp$ para el intermedio (teorema de la raqueta). Con disipación interna solo sobrevive la rotación alrededor del eje de momento máximo.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 's⁻¹', tolerancia: 0.01,
    generar: function (r) {
      const I1 = r.pick([1, 2]), I2 = I1 + r.pick([1, 2, 3]), I3 = I2 + r.pick([1, 2]), w = r.pick([2, 4, 5, 10]);
      const lam = w * Math.sqrt((I3 - I2) * (I2 - I1) / (I1 * I3));
      return {
        enunciado: 'Un sólido tiene momentos principales $I_1=' + I1 + '$, $I_2=' + I2 + '$, $I_3=' + I3 + '$ (en $\\mathrm{kg\\,m^2}$) y gira a $\\omega_0=' + w + '$ rad/s alrededor del eje 2. Calcula la tasa de crecimiento $\\lambda$ de una pequeña perturbación.',
        respuesta: lam,
        explicacion: '$\\lambda=\\omega_0\\sqrt{(I_3-I_2)(I_2-I_1)/(I_1I_3)}=' + w + '\\sqrt{(' + (I3 - I2) + ')(' + (I2 - I1) + ')/(' + I1 + '\\cdot' + I3 + ')}\\approx' + lam.toFixed(3) + '\\ \\mathrm{s^{-1}}$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para un sólido libre (sin pares externos), ¿qué cantidades se conservan?',
    opciones: ['El vector $\\mathbf L$ en el sistema del espacio', 'La energía cinética de rotación $T$', 'El módulo $|\\mathbf L|$', 'Cada componente $\\omega_i$ en los ejes del cuerpo'],
    correctas: [0, 1, 2],
    explicacion: 'Sin par, $\\dd\\mathbf L/\\dd t=0$ en el espacio, luego también $|\\mathbf L|$; y las ecuaciones de Euler conservan $T$. Las componentes de $\\boldsymbol\\omega$ en el cuerpo cambian en general (precesión de $\\boldsymbol\\omega$, voltereta de la raqueta); solo $\\omega_3$ se conserva si el cuerpo es simétrico.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'días', tolerancia: 0.01,
    enunciado: 'Si la Tierra fuese rígida con $(C-A)/A=0.003284$, ¿cuál sería el periodo del bamboleo libre de su eje de rotación (en días solares, con 1 día sideral $=0.99727$ días)?',
    respuesta: 303.7,
    explicacion: '$T=\\dfrac{A}{C-A}\\cdot T_{\\rm sid}=0.99727/0.003284\\approx304$ días. El observado (bamboleo de Chandler) es de unos 433 días: la Tierra no es rígida.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un trompo simétrico libre gira con $\\omega_3$ y tiene momentos $I_1=I_2=$ <code>I1</code> e $I_3=$ <code>I3</code>. Escribe la velocidad angular $\\Omega$ con que $\\boldsymbol\\omega$ precesa alrededor del eje de simetría vista desde el cuerpo, en función de <code>I1</code>, <code>I3</code> y <code>w</code> $=\\omega_3$.',
    respuesta: '(I3-I1)/I1*w', variables: ['I1', 'I3', 'w'], dominio: { I1: [1, 3], I3: [0.5, 4], w: [1, 10] },
    explicacion: 'De $I_1\\dot\\omega_1=(I_1-I_3)\\omega_2\\omega_3$ y $I_1\\dot\\omega_2=(I_3-I_1)\\omega_3\\omega_1$ se obtiene $\\ddot\\omega_1=-\\Omega^2\\omega_1$ con $\\Omega=(I_3-I_1)\\omega_3/I_1$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'rad/s', tolerancia: 0.01,
    generar: function (r) {
      const M = r.pick([0.1, 0.2, 0.25, 0.3]), l = r.pick([0.03, 0.04, 0.05, 0.06]), I3 = r.pick([1e-4, 2e-4, 3e-4]), f = r.pick([20, 25, 30, 40]);
      const w = 2 * Math.PI * f, Om = M * 9.81 * l / (I3 * w);
      return {
        enunciado: 'Un giróscopo con rotor de $I_3=' + (I3 * 1e4).toFixed(1) + '\\times10^{-4}\\ \\mathrm{kg\\,m^2}$ gira a ' + f + ' vueltas/s. Su masa total es $' + M + '$ kg y el CM está a $' + l + '$ m del apoyo. ¿Con qué velocidad angular precesa ($g=9.81\\ \\mathrm{m/s^2}$)?',
        respuesta: Om,
        explicacion: '$\\Omega=Mgl/(I_3\\omega_3)$ con $\\omega_3=2\\pi\\cdot' + f + '=' + w.toFixed(1) + '$ rad/s: $\\Omega\\approx' + Om.toFixed(3) + '$ rad/s. Válido porque $\\Omega\\ll\\omega_3$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el trompo pesado de Lagrange, $\\varphi$ y $\\psi$ son coordenadas cíclicas, por lo que $p_\\varphi$ y $p_\\psi$ se conservan.',
    correcta: true,
    explicacion: 'El lagrangiano depende de $\\theta$, $\\dot\\theta$, $\\dot\\varphi$ y $\\dot\\psi$, pero no de $\\varphi$ ni de $\\psi$. Sus momentos conjugados son las proyecciones de $\\mathbf L$ sobre la vertical y sobre el eje del trompo, ejes respecto de los cuales la gravedad no ejerce par.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Se suelta un trompo pesado rápido, inclinado y con $\\dot\\theta=\\dot\\varphi=0$. ¿Qué forma tiene la traza del extremo de su eje?',
    opciones: ['Cúspides en el punto más alto: allí $\\dot\\varphi=0$ y el eje se detiene momentáneamente', 'Un círculo perfecto (precesión uniforme)', 'Bucles cerrados en el punto más alto', 'Una línea recta hacia abajo: el trompo cae'],
    correcta: 0,
    explicacion: 'Con esas condiciones $p_\\varphi=p_\\psi\\cos\\theta_0$, así que $\\dot\\varphi\\propto\\cos\\theta_0-\\cos\\theta$ se anula en $\\theta_0$, que es el ángulo mínimo de la nutación. El eje cae un poco, gana velocidad de precesión, y vuelve a $\\theta_0$ con $\\dot\\varphi=0$: cúspides.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    enunciado: 'Un cubo homogéneo de masa $M$ y arista $a$: ¿cuánto vale su momento de inercia respecto de una de sus diagonales principales (de vértice a vértice opuesto), en unidades de $Ma^2$?',
    respuesta: 1 / 6,
    explicacion: 'Respecto del centro, el cubo es un trompo esférico: $I=\\tfrac16Ma^2$ para cualquier eje que pase por el centro, incluida la diagonal. Desde un vértice, la diagonal sigue dando $\\tfrac16Ma^2$, y los ejes perpendiculares $\\tfrac{11}{12}Ma^2$.'
  }
]);
