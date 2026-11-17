/* Banco de preguntas — 0.4.4 Trigonometría básica */
Quiz.registrar('0.4.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En un triángulo rectángulo, ¿qué es $\\cos\\theta$?',
    opciones: ['cateto contiguo / hipotenusa', 'cateto opuesto / hipotenusa', 'cateto opuesto / cateto contiguo', 'hipotenusa / cateto contiguo'],
    correcta: 0,
    explicacion: 'SOH-CAH-TOA: el Coseno es el cateto Adyacente (contiguo) entre la Hipotenusa. Opuesto/hipotenusa es el seno y opuesto/contiguo la tangente.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'rad',
    generar: function (r) {
      const g = r.pick([30, 60, 90, 120, 135, 180, 270]);
      return {
        enunciado: 'Expresa $' + g + '^\\circ$ en radianes.',
        respuesta: g * Math.PI / 180,
        explicacion: 'Multiplica por $\\pi/180$: $' + g + '\\cdot\\pi/180\\approx' + (g * Math.PI / 180).toFixed(4) + '$ rad.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualquier ángulo $\\theta$ se cumple $\\sin^2\\theta+\\cos^2\\theta=1$.',
    correcta: true,
    explicacion: 'El punto $(\\cos\\theta,\\sin\\theta)$ está sobre la circunferencia de radio 1, y por Pitágoras su distancia al origen cumple $\\cos^2\\theta+\\sin^2\\theta=1^2$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$\\sin(2\\theta)=2\\sin\\theta$ para todo $\\theta$.',
    correcta: false,
    explicacion: 'Falso: el seno no es una multiplicación. Con $\\theta=30^\\circ$: $\\sin60^\\circ\\approx0.866$, pero $2\\sin30^\\circ=1$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm',
    generar: function (r) {
      const L = r.pick([4, 5, 8, 10, 12]), g = r.pick([20, 25, 30, 35, 40]);
      const h = L * Math.sin(g * Math.PI / 180);
      return {
        enunciado: 'Una rampa de ' + L + ' m de largo forma $' + g + '^\\circ$ con el suelo. ¿Qué altura salva?',
        respuesta: h,
        explicacion: 'La altura es el cateto opuesto: $' + L + '\\sin' + g + '^\\circ\\approx' + h.toFixed(3) + '$ m.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm',
    generar: function (r) {
      const R = r.pick([0.3, 0.35, 0.5, 2]), th = r.pick([1, 2, 3, 0.5]);
      return {
        enunciado: 'Una rueda de radio ' + R + ' m gira ' + th + ' rad sin patinar. ¿Cuánto avanza?',
        respuesta: R * th,
        explicacion: 'Con radianes, el arco es $s=r\\theta=' + R + '\\cdot' + th + '=' + (Math.round(R * th * 1000) / 1000) + '$ m.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un punto de la circunferencia unidad ha girado $\\theta=\\pi$ rad desde $(1,0)$. ¿Dónde está?',
    opciones: ['$(-1,0)$', '$(0,1)$', '$(0,-1)$', '$(1,0)$'],
    correcta: 0,
    explicacion: '$\\pi$ rad son $180^\\circ$, media vuelta: el punto está en el lado opuesto, $(\\cos\\pi,\\sin\\pi)=(-1,0)$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos valores son correctos? Marca todos.',
    opciones: ['$\\sin30^\\circ=\\tfrac12$', '$\\cos60^\\circ=\\tfrac12$', '$\\sin90^\\circ=0$', '$\\cos0^\\circ=1$', '$\\tan45^\\circ=\\sqrt2$'],
    correctas: [0, 1, 3],
    explicacion: '$\\sin90^\\circ=1$ (el punto está arriba) y $\\tan45^\\circ=1$ (catetos iguales). Los demás son correctos.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: '¿Cuál es el periodo (en radianes) de $y=\\sin(4\\theta)$?',
    respuesta: Math.PI / 2, tolerancia: 0.002,
    explicacion: 'El periodo de $\\sin(k\\theta)$ es $2\\pi/k=2\\pi/4=\\pi/2\\approx1.571$: la onda se repite cuatro veces más deprisa.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si $\\theta$ está en el segundo cuadrante (entre $90^\\circ$ y $180^\\circ$), entonces…',
    opciones: ['$\\cos\\theta\\lt0$ y $\\sin\\theta\\gt0$', '$\\cos\\theta\\gt0$ y $\\sin\\theta\\gt0$', '$\\cos\\theta\\lt0$ y $\\sin\\theta\\lt0$', '$\\cos\\theta\\gt0$ y $\\sin\\theta\\lt0$'],
    correcta: 0,
    explicacion: 'En el segundo cuadrante el punto está arriba a la izquierda: coordenada horizontal negativa (coseno) y vertical positiva (seno). Ejemplo: $\\cos150^\\circ\\approx-0.866$, $\\sin150^\\circ=0.5$.'
  }
]);
