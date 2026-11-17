/* Banco de preguntas — 0.4.3 Geometría elemental */
Quiz.registrar('0.4.3', [
  {
    tipo: 'numerica', dificultad: 1, unidad: 'cm',
    generar: function (r) {
      const t = r.pick([[3, 4], [5, 12], [8, 15], [6, 8], [9, 12], [7, 24]]);
      const c = Math.hypot(t[0], t[1]);
      return {
        enunciado: 'Los catetos de un triángulo rectángulo miden ' + t[0] + ' cm y ' + t[1] + ' cm. ¿Cuánto mide la hipotenusa?',
        respuesta: c,
        explicacion: '$c=\\sqrt{' + t[0] + '^2+' + t[1] + '^2}=\\sqrt{' + (t[0] * t[0] + t[1] * t[1]) + '}=' + c + '$ cm. No es la suma de los catetos.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: '°',
    generar: function (r) {
      const a = r.int(20, 80), b = r.int(20, 80);
      return {
        enunciado: 'Dos ángulos de un triángulo miden $' + a + '^\\circ$ y $' + b + '^\\circ$. ¿Cuánto mide el tercero?',
        respuesta: 180 - a - b,
        explicacion: 'Los tres ángulos suman $180^\\circ$: $180-' + a + '-' + b + '=' + (180 - a - b) + '^\\circ$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El teorema de Pitágoras $a^2+b^2=c^2$ se cumple en cualquier triángulo.',
    correcta: false,
    explicacion: 'Solo en los triángulos <strong>rectángulos</strong> (con un ángulo de $90^\\circ$), siendo $c$ el lado opuesto al ángulo recto. En un triángulo equilátero de lado 1, por ejemplo, $1^2+1^2=2\\neq1^2$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el área de un círculo de radio $r$?',
    opciones: ['$\\pi r^2$', '$2\\pi r$', '$\\pi d$', '$\\tfrac43\\pi r^3$'],
    correcta: 0,
    explicacion: '$\\pi r^2$ es el área. $2\\pi r=\\pi d$ es la longitud del borde (perímetro), y $\\tfrac43\\pi r^3$ es el volumen de una esfera.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si duplicas todas las medidas de un cubo, su volumen…',
    opciones: ['se multiplica por 8', 'se multiplica por 2', 'se multiplica por 4', 'se multiplica por 6'],
    correcta: 0,
    explicacion: 'El volumen es longitud × longitud × longitud: $2\\cdot2\\cdot2=2^3=8$. El área de cada cara se multiplica por $2^2=4$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm',
    generar: function (r) {
      const palo = r.pick([1, 1.5, 2]), sp = r.pick([0.5, 1, 2, 2.5]), sa = r.int(5, 20);
      const h = sa * palo / sp;
      return {
        enunciado: 'Un palo vertical de ' + palo + ' m da una sombra de ' + sp + ' m. A la misma hora, un edificio da una sombra de ' + sa + ' m. ¿Cuánto mide el edificio?',
        respuesta: h,
        explicacion: 'Triángulos semejantes: $h/' + sa + '=' + palo + '/' + sp + '$, luego $h=' + sa + '\\cdot' + palo + '/' + sp + '=' + (Math.round(h * 1000) / 1000) + '$ m.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula la distancia entre los puntos $(2,-1)$ y $(7,11)$.',
    respuesta: 13, tolerancia: 0.001,
    explicacion: '$\\Delta x=5$, $\\Delta y=12$, $d=\\sqrt{25+144}=\\sqrt{169}=13$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos tríos de longitudes forman un triángulo rectángulo? Marca todos.',
    opciones: ['3, 4, 5', '5, 12, 13', '2, 3, 4', '1, 1, 2', '8, 15, 17'],
    correctas: [0, 1, 4],
    explicacion: 'Comprueba $a^2+b^2=c^2$ con el mayor como $c$: $9+16=25$, $25+144=169$, $64+225=289$. En cambio $4+9=13\\neq16$; y con 1, 1, 2 ni siquiera hay triángulo (1+1 no supera a 2).'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: '$1\\ \\mathrm{m^2}$ equivale a $100\\ \\mathrm{cm^2}$.',
    correcta: false,
    explicacion: 'Un cuadrado de 1 m de lado mide 100 cm × 100 cm, así que $1\\ \\mathrm{m^2}=10\\,000\\ \\mathrm{cm^2}$. Las unidades de área se convierten con el factor al cuadrado.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'cm³',
    enunciado: 'Calcula el volumen de una pelota (esfera) de 10 cm de radio.',
    respuesta: 4188.79, tolerancia: 0.005,
    explicacion: '$V=\\tfrac43\\pi r^3=\\tfrac43\\pi\\cdot1000\\approx4189\\ \\mathrm{cm^3}$, unos 4.2 litros.'
  }
]);
