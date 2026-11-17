/* Banco de preguntas — 2.4.4 Mecánica de fluidos */
Quiz.registrar('2.4.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué expresa la ecuación de continuidad $\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)=0$?',
    opciones: ['La conservación local de la masa', 'La conservación de la energía a lo largo de una línea de corriente', 'La segunda ley de Newton para un elemento de fluido', 'Que el flujo es irrotacional'],
    correcta: 0,
    explicacion: 'Es el balance de masa en un volumen fijo: lo que aumenta la densidad es lo que entra neto por la superficie. La segunda ley de Newton da la ecuación de Euler (o Navier-Stokes) y la energía, Bernoulli.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'm/s', tolerancia: 0.01,
    generar: function (r) {
      const d1 = r.pick([2, 2.5, 3, 4]), d2 = r.pick([0.5, 0.8, 1, 1.2]), v1 = r.pick([0.5, 1, 1.5, 2]);
      const v2 = v1 * (d1 / d2) * (d1 / d2);
      return {
        enunciado: 'Un tubo de ' + d1 + ' cm de diámetro lleva agua a ' + v1 + ' m/s y se estrecha a ' + d2 + ' cm. ¿Qué velocidad tiene el agua en el estrechamiento?',
        respuesta: v2,
        explicacion: 'Continuidad incompresible: $v_2=v_1(d_1/d_2)^2=' + v1 + '\\cdot(' + d1 + '/' + d2 + ')^2\\approx' + v2.toFixed(2) + '$ m/s.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El término $(\\mathbf v\\cdot\\nabla)\\mathbf v$ de la ecuación de Euler se anula siempre que el flujo es estacionario.',
    correcta: false,
    explicacion: 'Estacionario significa $\\partial_t\\mathbf v=0$ en cada punto fijo. Pero una partícula que entra en un estrechamiento se acelera porque se desplaza a un punto con más velocidad: la aceleración convectiva $(\\mathbf v\\cdot\\nabla)\\mathbf v$ no es nula.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'm/s', tolerancia: 0.01,
    generar: function (r) {
      const h = r.pick([0.5, 0.8, 1.2, 2, 2.5, 4, 5]);
      return {
        enunciado: 'Un depósito abierto tiene un pequeño orificio ' + h + ' m por debajo de la superficie del agua. ¿Con qué velocidad sale el chorro ($g=9.81\\ \\mathrm{m/s^2}$)?',
        respuesta: Math.sqrt(2 * 9.81 * h),
        explicacion: 'Torricelli: $v=\\sqrt{2gh}=\\sqrt{2\\cdot9.81\\cdot' + h + '}\\approx' + Math.sqrt(2 * 9.81 * h).toFixed(2) + '$ m/s.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué hipótesis son necesarias para aplicar $p+\\tfrac12\\rho v^2+\\rho gz=$ cte a lo largo de una línea de corriente?',
    opciones: ['Flujo estacionario', 'Fluido incompresible (densidad constante)', 'Viscosidad despreciable', 'Flujo laminar con Re mayor que 2300'],
    correctas: [0, 1, 2],
    explicacion: 'Bernoulli procede de la ecuación de Euler (sin viscosidad) con $\\partial_t\\mathbf v=0$ y $\\rho$ constante. Si además el flujo es irrotacional, la constante es la misma en todo el fluido. El número de Reynolds no interviene como tal.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el flujo potencial ideal, ¿qué fuerza neta sufre un cilindro sin circulación en una corriente uniforme?',
    opciones: ['Ninguna (paradoja de d\'Alembert)', 'Un arrastre $\\tfrac12\\rho U^2$ por unidad de área frontal', 'Una sustentación $\\rho U^2a$', 'Una fuerza que depende del signo de $U$'],
    correcta: 0,
    explicacion: 'La presión $C_p=1-4\\sin^2\\theta$ es simétrica delante-detrás y arriba-abajo, así que su integral se anula. El arrastre real se debe a la viscosidad (capa límite y estela), y la sustentación exige circulación.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'N/m', tolerancia: 0.01,
    generar: function (r) {
      const U = r.pick([5, 10, 15, 20]), G = r.pick([0.5, 1, 2, 3]), rho = 1.2;
      return {
        enunciado: 'Un perfil bidimensional se mueve en aire ($\\rho=1.2\\ \\mathrm{kg/m^3}$) a $' + U + '$ m/s con una circulación $\\Gamma=' + G + '\\ \\mathrm{m^2/s}$. ¿Cuál es la sustentación por metro de envergadura?',
        respuesta: rho * U * G,
        explicacion: 'Kutta-Joukowski: $F/\\ell=\\rho U\\Gamma=1.2\\cdot' + U + '\\cdot' + G + '=' + (rho * U * G).toFixed(2) + '$ N/m.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el caudal de Hagen-Poiseuille $Q$ en función de <code>R</code>, <code>dp</code> (diferencia de presión), <code>mu</code> y <code>L</code>.',
    respuesta: 'pi*R^4*dp/(8*mu*L)', variables: ['R', 'dp', 'mu', 'L'], dominio: { R: [0.001, 0.01], dp: [100, 10000], mu: [0.001, 1], L: [0.1, 2] },
    explicacion: 'Integrando el perfil parabólico $v=\\frac{\\Delta p}{4\\mu L}(R^2-r^2)$ sobre la sección: $Q=\\int_0^R v\\,2\\pi r\\,\\dd r=\\pi R^4\\Delta p/(8\\mu L)$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    enunciado: 'Si el radio de un tubo se reduce a la mitad, manteniendo la diferencia de presión, ¿por qué factor se divide el caudal laminar?',
    respuesta: 16,
    explicacion: '$Q\\propto R^4$: $(1/2)^4=1/16$. Esta sensibilidad extrema explica la eficacia de la vasoconstricción y la gravedad de las estenosis.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En un fluido incompresible e irrotacional, el potencial de velocidades satisface la ecuación de Laplace $\\nabla^2\\phi=0$.',
    correcta: true,
    explicacion: 'Irrotacional: $\\mathbf v=\\nabla\\phi$. Incompresible: $\\nabla\\cdot\\mathbf v=0$. Juntas: $\\nabla^2\\phi=0$, la misma ecuación del potencial electrostático sin cargas.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.02,
    generar: function (r) {
      const v = r.pick([0.5, 1, 2, 5]), D = r.pick([0.01, 0.02, 0.05]), fl = r.pick([['agua', 998, 1.0e-3], ['aire', 1.2, 1.8e-5]]);
      const Re = fl[1] * v * D / fl[2];
      return {
        enunciado: 'Calcula el número de Reynolds para ' + fl[0] + ' ($\\rho=' + fl[1] + '\\ \\mathrm{kg/m^3}$, $\\mu=' + fl[2] + '$ Pa·s) que fluye a ' + v + ' m/s por un tubo de ' + D + ' m de diámetro.',
        respuesta: Re,
        explicacion: '$\\mathrm{Re}=\\rho vD/\\mu\\approx' + Math.round(Re) + '$. ' + (Re > 2300 ? 'Supera 2300: probablemente turbulento.' : 'Por debajo de 2300: laminar.')
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué condición de contorno exige la ecuación de Navier-Stokes en una pared sólida fija que no imponía la de Euler?',
    opciones: ['No deslizamiento: también la velocidad tangencial es nula en la pared', 'Que la presión sea nula en la pared', 'Que la vorticidad sea nula en la pared', 'Ninguna: ambas usan solo $\\mathbf v\\cdot\\hat{\\mathbf n}=0$'],
    correcta: 0,
    explicacion: 'Euler es de primer orden en el espacio y solo admite la condición de impenetrabilidad $\\mathbf v\\cdot\\hat{\\mathbf n}=0$. El término viscoso $\\nu\\nabla^2\\mathbf v$ eleva el orden y exige además $\\mathbf v_{\\rm tangencial}=0$: el fluido se pega a la pared, lo que genera la capa límite y su vorticidad.'
  }
]);
