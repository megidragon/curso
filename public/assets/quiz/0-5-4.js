/* Banco de preguntas — 0.5.4 La integral como área */
Quiz.registrar('0.5.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En una gráfica velocidad-tiempo, ¿qué representa el área bajo la curva entre dos instantes?',
    opciones: ['El desplazamiento (la distancia recorrida si $v\\ge0$)', 'La aceleración', 'La velocidad media', 'El tiempo transcurrido'],
    correcta: 0,
    explicacion: 'Cada rectángulo fino tiene «área» velocidad × tiempo = distancia. Sumándolos se obtiene $\\Delta x=\\int v\\,\\dd t$. La aceleración sería la <em>pendiente</em> de esa gráfica.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const v = r.int(3, 30), t = r.int(2, 20);
      return {
        enunciado: 'Un objeto se mueve a ' + v + ' m/s constantes durante ' + t + ' s. ¿Qué área hay bajo su gráfica velocidad-tiempo (es decir, qué distancia recorre)?',
        respuesta: v * t,
        explicacion: 'Es un rectángulo: base ' + t + ' s por altura ' + v + ' m/s $=' + (v * t) + '$ m.'
      };
    },
    unidad: 'm', tolerancia: 0.001
  },
  {
    tipo: 'expresion', dificultad: 1,
    enunciado: 'Escribe la primitiva de $f(x)=3x^2$ que vale 0 en $x=0$.',
    respuesta: 'x^3', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: '$\\int3x^2\\,\\dd x=3\\frac{x^3}{3}+C=x^3+C$; con $F(0)=0$, $C=0$. Comprobación: $(x^3)\'=3x^2$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$x^2+7$ es una primitiva de $2x$.',
    correcta: true,
    explicacion: '$(x^2+7)\'=2x+0=2x$. Todas las funciones $x^2+C$ son primitivas de $2x$; por eso la integral indefinida lleva $+C$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $\\int\\sin x\\,\\dd x$?',
    opciones: ['$-\\cos x+C$', '$\\cos x+C$', '$\\sin x+C$', '$-\\sin x+C$'],
    correcta: 0,
    explicacion: 'Buscamos $F$ con $F\'=\\sin x$. Como $(\\cos x)\'=-\\sin x$, hace falta el signo menos: $(-\\cos x)\'=\\sin x$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(0, 2), b = a + r.int(1, 3);
      const val = b * b * b / 3 - a * a * a / 3;
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{' + a + '}^{' + b + '}x^2\\,\\dd x$.',
        respuesta: val,
        explicacion: 'Primitiva $\\frac{x^3}{3}$. Barrow: $\\frac{' + (b * b * b) + '}{3}-\\frac{' + (a * a * a) + '}{3}=' + val.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula $\\displaystyle\\int_1^{\\e}\\frac{1}{x}\\,\\dd x$.',
    respuesta: 1, tolerancia: 0.002,
    explicacion: 'La primitiva de $\\frac1x$ es $\\ln x$: $\\ln\\e-\\ln1=1-0=1$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas primitivas son correctas? Marca todas.',
    opciones: ['$\\int\\cos x\\,\\dd x=\\sin x+C$', '$\\int\\e^x\\,\\dd x=\\e^x+C$', '$\\int x^3\\,\\dd x=3x^2+C$', '$\\int x\\,\\dd x=\\frac{x^2}{2}+C$', '$\\int\\frac1x\\,\\dd x=\\frac{x^0}{0}+C$'],
    correctas: [0, 1, 3],
    explicacion: '$3x^2$ es la <em>derivada</em> de $x^3$; su primitiva es $\\frac{x^4}{4}$. La regla de la potencia no vale para $n=-1$: $\\int\\frac{\\dd x}{x}=\\ln x+C$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const t = r.int(2, 6);
      return {
        enunciado: 'Una piedra cae desde el reposo con $v=10t$ (m/s). Integrando, ¿cuántos metros cae en ' + t + ' s?',
        respuesta: 5 * t * t,
        explicacion: '$\\int_0^{' + t + '}10t\\,\\dd t=\\big[5t^2\\big]_0^{' + t + '}=' + (5 * t * t) + '$ m. Es el área del triángulo de base ' + t + ' y altura ' + (10 * t) + '.'
      };
    },
    unidad: 'm', tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: '$\\displaystyle\\int_0^{2\\pi}\\sin x\\,\\dd x=0$.',
    correcta: true,
    explicacion: '$\\big[-\\cos x\\big]_0^{2\\pi}=-1-(-1)=0$. El arco positivo y el negativo tienen la misma área y se cancelan: la integral cuenta el área con signo.'
  }
]);
