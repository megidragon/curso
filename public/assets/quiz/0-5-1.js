/* Banco de preguntas — 0.5.1 Rectas, pendiente y tasa de cambio */
Quiz.registrar('0.5.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Una recta baja de izquierda a derecha. ¿Qué podemos decir de su pendiente $m$?',
    opciones: ['$m\\lt 0$', '$m\\gt 0$', '$m=0$', 'No tiene pendiente'],
    correcta: 0,
    explicacion: 'Si al avanzar hacia la derecha ($\\Delta x\\gt0$) la recta baja ($\\Delta y\\lt0$), el cociente $\\Delta y/\\Delta x$ es negativo. Pendiente 0 sería horizontal; sin pendiente, vertical.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const x1 = r.int(-4, 2), y1 = r.int(-5, 5), dx = r.int(1, 5), m = r.pick([-3, -2, -1, 1, 2, 3, 4]);
      const x2 = x1 + dx, y2 = y1 + m * dx;
      return {
        enunciado: 'Calcula la pendiente de la recta que pasa por $(' + x1 + ',' + y1 + ')$ y $(' + x2 + ',' + y2 + ')$.',
        respuesta: m,
        explicacion: '$m=\\dfrac{' + y2 + '-(' + y1 + ')}{' + x2 + '-(' + x1 + ')}=\\dfrac{' + (y2 - y1) + '}{' + dx + '}=' + m + '$. Resta en el mismo orden arriba y abajo.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una recta vertical tiene pendiente 0.',
    correcta: false,
    explicacion: 'En una recta vertical $\\Delta x=0$, y no se puede dividir por cero: la pendiente <strong>no está definida</strong>. Pendiente 0 la tienen las rectas horizontales ($\\Delta y=0$).'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const d = r.int(20, 90) * 10, t = r.pick([2, 4, 5, 8, 10, 20, 25]);
      return {
        enunciado: 'Un corredor recorre ' + d + ' m en ' + t + ' s. ¿Cuál es su velocidad media?',
        respuesta: d / t,
        explicacion: '$v_{\\text{media}}=\\Delta x/\\Delta t=' + d + '/' + t + '=' + (d / t) + '$ m/s.'
      };
    },
    unidad: 'm/s', tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas rectas tienen pendiente 2? Marca todas las correctas.',
    opciones: ['$y=2x-7$', '$2y=4x+1$', '$y=7+2x$', '$y=2+7x$', '$2y=2x+4$'],
    correctas: [0, 1, 2],
    explicacion: 'La pendiente es el número que multiplica a $x$ <strong>cuando $y$ está despejada</strong>. $2y=4x+1$ da $y=2x+0.5$ (pendiente 2); $2y=2x+4$ da $y=x+2$ (pendiente 1). En $y=2+7x$ la pendiente es 7.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la ecuación de la recta que pasa por $(0,1)$ y $(2,7)$. Escribe la expresión de $y$ en función de <code>x</code>.',
    respuesta: '3*x+1', variables: ['x'], dominio: { x: [-3, 3] },
    explicacion: '$m=(7-1)/(2-0)=3$. Como pasa por $(0,1)$, $b=1$. Recta: $y=3x+1$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En una gráfica con el volumen de agua (en litros) en el eje vertical y el tiempo (en minutos) en el horizontal, ¿qué unidades tiene la pendiente?',
    opciones: ['L/min', 'min/L', 'L·min', 'No tiene unidades'],
    correcta: 0,
    explicacion: 'La pendiente es $\\Delta V/\\Delta t$: unidades del eje vertical divididas por las del horizontal, L/min. Es el caudal.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la recta $2y=6x+4$, la ordenada en el origen $b$ vale 4.',
    correcta: false,
    explicacion: 'Primero se despeja $y$: $y=3x+2$. Por tanto $b=2$ (y $m=3$). Con $x=0$: $2y=4$, $y=2$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m = r.pick([-3, -2, 2, 3, 4]), x1 = r.int(1, 5), y1 = r.int(-6, 6);
      const b = y1 - m * x1;
      return {
        enunciado: 'Una recta tiene pendiente $m=' + m + '$ y pasa por $(' + x1 + ',' + y1 + ')$. ¿Cuánto vale su ordenada en el origen $b$?',
        respuesta: b,
        explicacion: '$b=y_1-m\\,x_1=' + y1 + '-(' + m + ')\\cdot' + x1 + '=' + b + '$. La recta es $y=' + m + 'x' + (b < 0 ? '' : '+') + b + '$.'
      };
    },
    tolerancia: 0.001, tolAbs: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una pelota cae según $x=5t^2$ (metros, segundos). ¿Cuál es su velocidad media entre $t=2$ s y $t=3$ s?',
    opciones: ['25 m/s', '45 m/s', '5 m/s', '15 m/s'],
    correcta: 0,
    explicacion: '$x(3)=45$ m y $x(2)=20$ m. $v_{\\text{media}}=(45-20)/(3-2)=25$ m/s. 45 m/s sería confundir la posición con la velocidad.'
  }
]);
