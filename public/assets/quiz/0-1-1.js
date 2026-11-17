/* Banco de preguntas — 0.1.1 Números y operaciones */
Quiz.registrar('0.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estos números es el <strong>menor</strong>?',
    opciones: ['$-9$', '$-2$', '$0$', '$3$'],
    correcta: 0,
    explicacion: 'En la recta numérica el menor es el que está más a la izquierda. $-9$ está más a la izquierda que $-2$: hace más frío a $-9$ °C que a $-2$ °C.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = -r.int(3, 12), b = r.int(5, 20);
      const res = a + b;
      return {
        enunciado: 'Calcula $' + a + '+' + b + '$.',
        respuesta: res,
        explicacion: 'Signos distintos: se restan los valores absolutos ($' + b + '-' + (-a) + '$) y se pone el signo del de mayor valor absoluto. Resultado: $' + res + '$. En la recta: desde $' + a + '$ saltas ' + b + ' a la derecha.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 9), b = r.int(2, 9);
      const sa = r.pick([1, -1]), sb = r.pick([1, -1]);
      const x = sa * a, y = sb * b, res = x * y;
      const p = function (n) { return n < 0 ? '(' + n + ')' : String(n); };
      return {
        enunciado: 'Calcula $' + p(x) + '\\times' + p(y) + '$.',
        respuesta: res,
        explicacion: (sa === sb ? 'Signos iguales: el producto es positivo. ' : 'Signos distintos: el producto es negativo. ') + '$' + a + '\\times' + b + '=' + (a * b) + '$, así que el resultado es $' + res + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$(-3)+(-4)=7$, porque «menos por menos da más».',
    correcta: false,
    explicacion: 'Falso. La ley de los signos es para multiplicar y dividir, no para sumar. Sumar dos negativos son dos saltos a la izquierda: $(-3)+(-4)=-7$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $-3^2$?',
    opciones: ['$-9$', '$9$', '$-6$', '$6$'],
    correcta: 0,
    explicacion: 'La potencia va antes que el signo menos: $3^2=9$ y después el opuesto, $-9$. Solo $(-3)^2$ vale $9$. Las opciones $\\pm6$ confunden la potencia con multiplicar por 2.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'Calcula $3+4\\times2-10\\div5$.',
    respuesta: 9,
    explicacion: 'Primero multiplicaciones y divisiones: $4\\times2=8$ y $10\\div5=2$. Después, de izquierda a derecha: $3+8-2=9$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'Calcula $7-(-5)$.',
    respuesta: 12,
    explicacion: 'Restar un número es sumar su opuesto: $7-(-5)=7+5=12$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca <strong>todas</strong> las igualdades correctas.',
    opciones: ['$\\abs{-8}=8$', '$12\\div3\\times2=8$', '$(-2)\\times(-1)\\times(-5)=10$', '$0\\div4=0$'],
    correctas: [0, 1, 3],
    explicacion: '$\\abs{-8}=8$ (distancia al cero). $12\\div3\\times2$ se hace de izquierda a derecha: $4\\times2=8$. Con tres factores negativos el producto es negativo: $-10$, no $10$. $0\\div4=0$ es correcto (lo que no existe es dividir <em>entre</em> cero).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$5\\div0=0$.',
    correcta: false,
    explicacion: 'Falso: dividir por cero no está definido. Si $5\\div0$ valiera algún número $c$, tendría que cumplirse $c\\times0=5$, pero todo número por cero da cero.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.001,
    generar: function (r) {
      const x1 = -r.int(10, 60), x2 = r.int(10, 90);
      return {
        enunciado: 'Un coche pasa de la posición $x_1=' + x1 + '$ m a la posición $x_2=' + x2 + '$ m. ¿Cuál es su desplazamiento $x_2-x_1$ (en metros)?',
        respuesta: x2 - x1,
        unidad: 'm',
        explicacion: '$x_2-x_1=' + x2 + '-(' + x1 + ')=' + x2 + '+' + (-x1) + '=' + (x2 - x1) + '$ m. Es positivo porque el coche se movió hacia la derecha (hacia valores mayores).'
      };
    }
  }
]);
