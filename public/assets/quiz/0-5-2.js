/* Banco de preguntas — 0.5.2 La idea de límite */
Quiz.registrar('0.5.2', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(-3, 4), m = r.int(2, 6), b = r.int(-5, 5);
      return {
        enunciado: 'Calcula $\\displaystyle\\lim_{x\\to' + a + '}\\left(' + m + 'x' + (b < 0 ? '' : '+') + b + '\\right)$.',
        respuesta: m * a + b,
        explicacion: 'Es una recta (continua): basta sustituir, $' + m + '\\cdot(' + a + ')' + (b < 0 ? '' : '+') + b + '=' + (m * a + b) + '$.'
      };
    },
    tolerancia: 0.001, tolAbs: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(2, 9);
      return {
        enunciado: 'Calcula $\\displaystyle\\lim_{x\\to' + a + '}\\frac{x^2-' + (a * a) + '}{x-' + a + '}$.',
        respuesta: 2 * a,
        explicacion: 'Sustituir da $0/0$. Factorizando, $x^2-' + (a * a) + '=(x+' + a + ')(x-' + a + ')$, y para $x\\ne' + a + '$ la expresión vale $x+' + a + '$, que tiende a $' + (2 * a) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Al sustituir en un límite obtienes $\\frac{0}{0}$. ¿Qué significa?',
    opciones: ['Que hay que simplificar la expresión antes de decidir', 'Que el límite vale 0', 'Que el límite vale 1', 'Que el límite no existe'],
    correcta: 0,
    explicacion: '$0/0$ es una <strong>indeterminación</strong>: según la expresión, el límite puede salir cualquier número o no existir. Hay que factorizar, desarrollar o simplificar.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para que exista $\\lim_{x\\to a}f(x)$ es necesario que la función esté definida en $x=a$.',
    correcta: false,
    explicacion: 'El límite mira lo que pasa <em>cerca</em> de $a$, no en $a$. Por ejemplo, $\\frac{x^2-1}{x-1}$ no está definida en 1 y sin embargo su límite allí es 2.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $\\displaystyle\\lim_{x\\to0}\\frac{\\sin x}{x}$ (con $x$ en radianes)?',
    opciones: ['1', '0', 'No existe', '$\\infty$'],
    correcta: 0,
    explicacion: 'Con $x=0.01$ vale $0.99998$. Geométricamente, $\\cos x\\le\\frac{\\sin x}{x}\\le1$, y como $\\cos x\\to1$, el cociente queda encajado y tiende a 1.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const t = r.pick([0.5, 1, 1.5, 2, 2.5, 4]);
      return {
        enunciado: 'Una pelota cae según $x=5t^2$ (m, s). Su velocidad media entre $t$ y $t+h$ es $10t+5h$. ¿Cuál es su velocidad instantánea en $t=' + t + '$ s?',
        respuesta: 10 * t,
        explicacion: '$v=\\lim_{h\\to0}(10t+5h)=10t=10\\cdot' + t + '=' + (10 * t) + '$ m/s.'
      };
    },
    unidad: 'm/s', tolerancia: 0.002
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas funciones son continuas en $x=0$? Marca todas las correctas.',
    opciones: ['$\\cos x$', '$\\e^x$', '$x^2+1$', '$\\frac{1}{x}$', '$\\frac{x^2-x}{x}$'],
    correctas: [0, 1, 2],
    explicacion: '$\\cos x$, $\\e^x$ y los polinomios son continuos en todas partes. $\\frac1x$ y $\\frac{x^2-x}{x}$ no están definidas en $x=0$ (falla la primera condición), aunque la última tenga límite $-1$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula $\\displaystyle\\lim_{x\\to\\infty}\\frac{4x-3}{x}$.',
    respuesta: 4, tolerancia: 0.001,
    explicacion: '$\\frac{4x-3}{x}=4-\\frac3x$, y $\\frac3x\\to0$ cuando $x$ crece sin límite. Queda 4.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si repartimos un 100 % de interés anual en cada vez más pagos, el dinero final crece sin límite.',
    correcta: false,
    explicacion: '$(1+\\frac1n)^n$ crece, pero cada vez menos, y se acerca a $\\e\\approx2.718$. Nunca supera ese valor.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una función vale $2$ para $x\\lt3$ y $5$ para $x\\ge3$. ¿Qué podemos decir de $\\lim_{x\\to3}f(x)$?',
    opciones: ['No existe: los límites laterales son 2 y 5', 'Vale 5, porque $f(3)=5$', 'Vale 3.5, la media', 'Vale 2'],
    correcta: 0,
    explicacion: 'Por la izquierda se acerca a 2 y por la derecha a 5. Como no coinciden, el límite no existe (hay un salto), y la función no es continua en 3.'
  }
]);
