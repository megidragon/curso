/* Banco de preguntas — 0.5.3 La derivada */
Quiz.registrar('0.5.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué representa geométricamente la derivada $f\'(a)$?',
    opciones: ['La pendiente de la recta tangente a la gráfica en $x=a$', 'La altura de la gráfica en $x=a$', 'El área bajo la gráfica hasta $x=a$', 'El punto donde la gráfica corta al eje $x$'],
    correcta: 0,
    explicacion: '$f\'(a)$ es el límite de las pendientes de las secantes cuando el segundo punto se acerca a $a$: la pendiente de la tangente. La altura es $f(a)$; el área es la integral (0.5.4).'
  },
  {
    tipo: 'expresion', dificultad: 1,
    generar: function (r) {
      const a = r.int(2, 6), n = r.int(2, 5), b = r.int(1, 9);
      return {
        enunciado: 'Deriva $f(x)=' + a + 'x^{' + n + '}-' + b + 'x$.',
        respuesta: (a * n) + '*x^' + (n - 1) + '-' + b,
        explicacion: 'Regla de la potencia: $(' + a + 'x^{' + n + '})\'=' + a + '\\cdot' + n + 'x^{' + (n - 1) + '}=' + (a * n) + 'x^{' + (n - 1) + '}$, y $(' + b + 'x)\'=' + b + '$. Resultado: $' + (a * n) + 'x^{' + (n - 1) + '}-' + b + '$.'
      };
    },
    variables: ['x'], dominio: { x: [-2, 2] }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la derivada de $\\cos x$?',
    opciones: ['$-\\sin x$', '$\\sin x$', '$-\\cos x$', '$\\cos x$'],
    correcta: 0,
    explicacion: '$(\\cos x)\'=-\\sin x$. Comprueba el signo: justo después de $x=0$ el coseno empieza a bajar, así que su pendiente es negativa, y $-\\sin x\\lt0$ para $x$ pequeño positivo.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La función $\\e^x$ es igual a su propia derivada.',
    correcta: true,
    explicacion: '$(\\e^x)\'=\\e^x\\cdot\\lim_{h\\to0}\\frac{\\e^h-1}{h}=\\e^x\\cdot1$. En cada punto, la pendiente de $\\e^x$ es igual a su altura.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La derivada de un producto es el producto de las derivadas: $(fg)\'=f\'g\'$.',
    correcta: false,
    explicacion: 'La regla correcta es $(fg)\'=f\'g+fg\'$. Contraejemplo: $(x\\cdot x)\'=2x$, mientras que $f\'g\'=1\\cdot1=1$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    generar: function (r) {
      const k = r.pick([2, 3, 4, 5, -2, -3]);
      return {
        enunciado: 'Deriva $f(x)=\\sin(' + k + 'x)$.',
        respuesta: k + '*cos(' + k + '*x)',
        explicacion: 'Regla de la cadena: la de fuera es $\\sin u$ (derivada $\\cos u$) y la de dentro $u=' + k + 'x$ (derivada ' + k + '). Resultado: $' + k + '\\cos(' + k + 'x)$.'
      };
    },
    variables: ['x'], dominio: { x: [-2, 2] }
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([1, 2, 3]), b = r.int(1, 6), t = r.int(1, 4);
      const v = 3 * a * t * t + b;
      return {
        enunciado: 'Una partícula se mueve según $x(t)=' + a + 't^3+' + b + 't$ (metros, segundos). ¿Cuál es su velocidad en $t=' + t + '$ s?',
        respuesta: v,
        explicacion: '$v=\\dot x=' + (3 * a) + 't^2+' + b + '$. En $t=' + t + '$: $' + (3 * a) + '\\cdot' + (t * t) + '+' + b + '=' + v + '$ m/s.'
      };
    },
    unidad: 'm/s', tolerancia: 0.002
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Deriva $f(x)=\\e^{-2x}$.',
    respuesta: '-2*exp(-2*x)', variables: ['x'], dominio: { x: [-1, 1] },
    explicacion: '$(\\e^{kx})\'=k\\e^{kx}$ con $k=-2$: $f\'(x)=-2\\e^{-2x}$. El signo menos indica que la función decrece.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas derivadas son correctas? Marca todas.',
    opciones: ['$(\\ln x)\'=\\frac1x$', '$(x^3)\'=3x^2$', '$(\\sin x)\'=-\\cos x$', '$(7)\'=7$', '$\\left(\\frac1x\\right)\'=-\\frac1{x^2}$'],
    correctas: [0, 1, 4],
    explicacion: '$(\\sin x)\'=\\cos x$ (sin signo menos) y la derivada de una constante es 0. Las demás son correctas; $\\frac1x=x^{-1}$ da $-x^{-2}$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un coche se mueve según $x(t)=3t^2-0.2t^3$ (m, s). ¿Cuál es su aceleración en $t=2$ s?',
    respuesta: 3.6, unidad: 'm/s²', tolerancia: 0.002,
    explicacion: '$v=6t-0.6t^2$ y $a=\\dot v=6-1.2t$. En $t=2$: $a=6-2.4=3.6\\ \\mathrm{m/s^2}$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Deriva $f(x)=x\\,\\ln x$ (para $x\\gt0$).',
    respuesta: 'ln(x)+1', variables: ['x'], dominio: { x: [0.5, 3] },
    explicacion: 'Producto: $(x)\'\\ln x+x\\,(\\ln x)\'=\\ln x+x\\cdot\\frac1x=\\ln x+1$.'
  }
]);
