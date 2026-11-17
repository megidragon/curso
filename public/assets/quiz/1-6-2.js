/* Banco de preguntas — 1.6.2 Series de Laurent, singularidades y teorema de los residuos */
Quiz.registrar('1.6.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el radio de convergencia de la serie de Taylor de $f(z)=\\dfrac{1}{z^2+9}$ centrada en $z=0$?',
    opciones: ['$3$', '$9$', '$1$', '$\\infty$, porque $f$ es suave en toda la recta real'],
    correcta: 0,
    explicacion: 'El radio es la distancia del centro a la singularidad más próxima. Los polos están en $z=\\pm3\\ii$, a distancia 3. Que $f$ sea suave en la recta real no basta: la serie converge en un disco del plano complejo, que no puede contener un polo.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué tipo de singularidad tiene $f(z)=\\dfrac{\\sin z}{z}$ en $z=0$?',
    opciones: ['Evitable', 'Polo simple', 'Polo doble', 'Esencial'],
    correcta: 0,
    explicacion: '$\\frac{\\sin z}{z}=1-\\frac{z^2}{6}+\\frac{z^4}{120}-\\cdots$ no tiene parte principal: basta definir $f(0)=1$ para que sea analítica. Su residuo es 0.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const a = r.int(1, 5), b = r.int(1, 5), c = r.int(1, 4);
      // Res en z=a de c/((z-a)(z+b)) = c/(a+b)
      const val = c / (a + b);
      return {
        enunciado: 'Calcula el residuo de $f(z)=\\dfrac{' + c + '}{(z-' + a + ')(z+' + b + ')}$ en $z=' + a + '$.',
        respuesta: val,
        explicacion: 'Polo simple: $\\Res_{z=' + a + '}f=\\lim_{z\\to' + a + '}(z-' + a + ')f=\\frac{' + c + '}{' + a + '+' + b + '}\\approx' + val.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const n = r.pick([2, 3, 4, 5]);
      const fact = [1, 1, 2, 6, 24, 120][n - 1];
      const val = 1 / fact;
      return {
        enunciado: 'Calcula el residuo en $z=0$ de $f(z)=\\dfrac{\\e^{z}}{z^{' + n + '}}$.',
        respuesta: val,
        explicacion: 'El coeficiente de $1/z$ en $\\e^z/z^{' + n + '}=\\sum_k z^{k-' + n + '}/k!$ es el de $k=' + (n - 1) + '$: $1/' + (n - 1) + '!=' + val.toFixed(5) + '$. Coincide con la fórmula del polo de orden $m=' + n + '$: $\\frac{1}{(m-1)!}(\\e^z)^{(m-1)}|_0$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si un contorno cerrado no encierra ninguna singularidad de $f$, la integral $\\oint_C f\\,\\dd z$ es cero aunque $f$ tenga singularidades fuera de $C$.',
    correcta: true,
    explicacion: 'Cierto: por Cauchy-Goursat (o por el teorema de los residuos con suma vacía), solo cuentan las singularidades encerradas. Las exteriores no afectan.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([2, 3, 4, 5, 6]), bb = r.int(1, a - 1);
      const val = 2 * Math.PI / Math.sqrt(a * a - bb * bb);
      return {
        enunciado: 'Calcula $\\displaystyle\\int_0^{2\\pi}\\frac{\\dd\\theta}{' + a + '+' + bb + '\\cos\\theta}$.',
        respuesta: val,
        explicacion: 'Con $z=\\e^{\\ii\\theta}$ y un único polo dentro del círculo unidad se obtiene $\\frac{2\\pi}{\\sqrt{a^2-b^2}}=\\frac{2\\pi}{\\sqrt{' + (a * a - bb * bb) + '}}\\approx' + val.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([0.5, 1, 1.5, 2]), k = r.pick([0.5, 1, 2, 3]);
      const val = Math.PI / a * Math.exp(-k * a);
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\cos(' + k + 'x)}{x^2+' + (a * a) + '}\\,\\dd x$.',
        respuesta: val,
        explicacion: 'Cerrando por arriba la integral de $\\e^{\\ii kx}/(x^2+a^2)$ con $a=' + a + '$: residuo en $\\ii a$, $\\frac{\\e^{-ka}}{2\\ii a}$. Resultado $\\frac{\\pi}{a}\\e^{-ka}=\\frac{\\pi}{' + a + '}\\e^{-' + (k * a) + '}\\approx' + val.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para calcular $\\int_{-\\infty}^{\\infty}f(x)\\,\\e^{-\\ii 3x}\\,\\dd x$ con $f$ racional que decae como $1/x^2$, ¿qué afirmaciones son correctas? Marca todas.',
    opciones: ['Hay que cerrar el contorno por el semiplano inferior', 'El contorno cerrado se recorre en sentido horario, y aparece un signo menos: $-2\\pi\\ii\\sum\\Res$', 'Se suman los residuos de los polos del semiplano superior', 'Si se cierra por el semiplano superior, la contribución del arco crece exponencialmente'],
    correctas: [0, 1, 3],
    explicacion: '$|\\e^{-3\\ii z}|=\\e^{3\\operatorname{Im}z}$ decae solo si $\\operatorname{Im}z\\lt0$: se cierra por abajo, en sentido horario, con los polos inferiores y el signo menos. Por arriba el arco crece como $\\e^{3R}$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un polo simple de residuo $r$ situado <em>sobre</em> el eje real de integración contribuye al valor principal de la integral con:',
    opciones: ['$\\pi\\ii\\,r$ (la mitad de un polo interior)', '$2\\pi\\ii\\,r$', '$0$', 'La integral siempre diverge y no tiene sentido'],
    correcta: 0,
    explicacion: 'Al esquivar el polo con una semicircunferencia pequeña, esta da $\\mp\\pi\\ii r$ (media vuelta). El valor principal resulta $2\\pi\\ii\\sum_{\\text{interiores}}\\Res+\\pi\\ii\\sum_{\\text{reales}}\\Res$. Así sale $\\int_{-\\infty}^\\infty\\frac{\\sin x}{x}\\dd x=\\pi$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La función $\\e^{1/z}$ tiene un polo de orden infinito en $z=0$ y su residuo allí es $0$.',
    correcta: false,
    explicacion: 'Falso en las dos partes: $\\e^{1/z}=\\sum_n\\frac{1}{n!z^n}$ tiene infinitos términos negativos, así que es una singularidad <em>esencial</em> (no un polo), y su residuo es el coeficiente de $1/z$, que vale $1$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    enunciado: 'Calcula $\\displaystyle\\int_0^{\\infty}\\frac{\\dd x}{\\sqrt{x}\\,(1+x)}$.',
    respuesta: Math.PI,
    explicacion: 'Es $\\int_0^\\infty\\frac{x^{a-1}}{1+x}\\dd x=\\frac{\\pi}{\\sin\\pi a}$ con $a=\\tfrac12$ (contorno de ojo de cerradura): $\\pi/\\sin(\\pi/2)=\\pi$. También sale con el cambio $x=t^2$: $2\\int_0^\\infty\\frac{\\dd t}{1+t^2}=\\pi$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con el convenio $\\e^{-\\ii\\omega t}$, ¿por qué la susceptibilidad $\\chi(\\omega)$ de un material es analítica en el semiplano superior de $\\omega$?',
    opciones: ['Porque la respuesta es causal: $G(\\tau)=0$ para $\\tau\\lt0$, y $\\e^{\\ii\\omega\\tau}$ decae para $\\tau\\gt0$ si $\\operatorname{Im}\\omega\\gt0$', 'Porque $\\chi$ es real para frecuencias reales', 'Porque el material no absorbe energía', 'Porque $\\chi(\\omega)\\to0$ cuando $\\omega\\to\\infty$'],
    correcta: 0,
    explicacion: '$\\chi(\\omega)=\\int_0^\\infty G(\\tau)\\e^{\\ii\\omega\\tau}\\dd\\tau$ solo integra tiempos positivos; con $\\operatorname{Im}\\omega\\gt0$ el factor $\\e^{-\\operatorname{Im}\\omega\\,\\tau}$ mejora la convergencia. El decaimiento en el infinito es otra condición, necesaria para que el arco grande no contribuya en Kramers-Kronig.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el coeficiente $a_{-n}$ (para $n\\ge1$) de la serie de Laurent de $f(z)=\\dfrac{1}{(z-1)(z-2)}$ en la región $|z|\\gt2$, como función de $n$.',
    respuesta: '2^(n-1)-1', variables: ['n'], dominio: { n: [1, 6] },
    explicacion: 'Para $|z|\\gt2$: $\\frac{1}{z-2}=\\sum_{n\\ge1}2^{n-1}z^{-n}$ y $\\frac{1}{z-1}=\\sum_{n\\ge1}z^{-n}$. Restando, $a_{-n}=2^{n-1}-1$: $0,1,3,7,\\dots$ El coeficiente $a_{-1}=0$ es la suma de los dos residuos ($-1+1$).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const w0 = r.pick([1, 2, 3]), wp = r.pick([1, 2, 3]);
      const val = wp * wp / (w0 * w0);
      return {
        enunciado: 'Un dieléctrico se describe con el modelo de Lorentz $\\chi(\\omega)=\\dfrac{\\omega_p^2}{\\omega_0^2-\\omega^2-\\ii\\gamma\\omega}$ con $\\omega_p=' + wp + '$ y $\\omega_0=' + w0 + '$ (misma unidad). ¿Cuánto vale $\\frac{2}{\\pi}\\int_0^\\infty\\frac{\\chi\'\'(\\omega)}{\\omega}\\dd\\omega$, sea cual sea $\\gamma$?',
        respuesta: val,
        explicacion: 'Por la relación de Kramers-Kronig en $\\omega=0$, esa integral es $\\chi\'(0)=\\omega_p^2/\\omega_0^2=' + (wp * wp) + '/' + (w0 * w0) + '\\approx' + val.toFixed(4) + '$. La anchura $\\gamma$ cambia la forma del pico de absorción, pero no su «área ponderada».'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005, tolAbs: 1e-9,
    generar: function (r) {
      const R = r.pick([0.5, 1.5, 2.5, 3.5]);
      // integral de 1/(z(z-1)(z+2)) sobre |z|=R; residuos 0:-1/2, 1:1/3, -2:1/6
      let s = 0; if (R > 0) s += -0.5; if (R > 1) s += 1 / 3; if (R > 2) s += 1 / 6;
      const val = 2 * Math.PI * s, valr = Math.abs(val) < 1e-12 ? 0 : val;
      return {
        enunciado: 'Sea $f(z)=\\dfrac{1}{z(z-1)(z+2)}$. Si $\\displaystyle\\oint_{|z|=' + R + '}f\\,\\dd z=\\ii X$, ¿cuánto vale $X$?',
        respuesta: valr,
        explicacion: 'Residuos: $-\\tfrac12$ en $0$, $\\tfrac13$ en $1$, $\\tfrac16$ en $-2$. Dentro de $|z|=' + R + '$ la suma es $' + s.toFixed(4) + '$, así que $X=2\\pi\\times(' + s.toFixed(4) + ')\\approx' + valr.toFixed(4) + '$.' + (R > 2 ? ' Con los tres polos dentro la suma es 0: la función decae como $z^{-3}$.' : '')
      };
    }
  }
]);
