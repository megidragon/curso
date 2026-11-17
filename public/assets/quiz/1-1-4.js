/* Banco de preguntas — 1.1.4 Series numéricas y de potencias: Taylor y Maclaurin */
Quiz.registrar('1.1.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la serie de Maclaurin de $\\e^x$, ¿cuál es el coeficiente de $x^n$?',
    opciones: ['$\\dfrac{1}{n!}$', '$\\dfrac{1}{n}$', '$1$', '$\\dfrac{(-1)^n}{n!}$'],
    correcta: 0,
    explicacion: 'Todas las derivadas de $\\e^x$ valen $\\e^0=1$ en el origen, y el coeficiente de Taylor es $f^{(n)}(0)/n!=1/n!$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si los términos de una serie tienden a cero, $a_n\\to0$, entonces la serie $\\sum a_n$ converge.',
    correcta: false,
    explicacion: 'Es necesaria pero no suficiente: la armónica $\\sum 1/n$ tiene $a_n\\to0$ y diverge (como $\\ln N+\\gamma$).'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const den = r.pick([3, 4, 5, 10]), num = r.int(1, den - 1), signo = r() < 0.5 ? -1 : 1, rr = signo * num / den;
      const txt = (signo < 0 ? '-' : '') + '\\tfrac{' + num + '}{' + den + '}';
      return {
        enunciado: 'Calcula la suma de la serie geométrica $\\displaystyle\\sum_{n=0}^{\\infty} r^n$ con $r=' + txt + '$.',
        respuesta: 1 / (1 - rr),
        explicacion: 'Como $\\abs r\\lt1$, $\\sum_{n=0}^\\infty r^n=\\dfrac{1}{1-r}=\\dfrac{1}{1-(' + txt + ')}\\approx' + (1 / (1 - rr)).toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const k = r.pick([2, 3, 4, 5, 6, 7]), p = r.int(1, 3);
      return {
        enunciado: '¿Cuál es el radio de convergencia de la serie de potencias $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^{' + p + '}\\,x^n}{' + k + '^n}$?',
        respuesta: k,
        explicacion: 'Con $c_n=n^{' + p + '}/' + k + '^n$: $\\abs{c_n/c_{n+1}}=' + k + '\\,\\left(\\frac{n}{n+1}\\right)^{' + p + '}\\to' + k + '$: las potencias de $n$ no cambian el radio.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas series <strong>convergen</strong>? Marca todas las correctas.',
    opciones: ['$\\sum_{n\\ge1} \\dfrac{1}{n^2}$', '$\\sum_{n\\ge1} \\dfrac{(-1)^{n}}{n}$', '$\\sum_{n\\ge1} \\dfrac{1}{\\sqrt n}$', '$\\sum_{n\\ge1} \\dfrac{n}{2^n}$', '$\\sum_{n\\ge2} \\dfrac{1}{n\\ln n}$'],
    correctas: [0, 1, 3],
    explicacion: '$\\sum1/n^2$ es una serie $p$ con $p=2\\gt1$ (suma $\\pi^2/6$). $\\sum(-1)^n/n$ converge por Leibniz (a $-\\ln2$). $\\sum1/\\sqrt n$ es una serie $p$ con $p=1/2\\le1$: diverge. $\\sum n/2^n$ converge por el cociente ($L=1/2$; suma 2). $\\sum1/(n\\ln n)$ diverge (integral: $\\ln\\ln x\\to\\infty$).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el polinomio de Maclaurin de grado 2 de $f(x)=\\dfrac{1}{\\sqrt{1-x}}$.',
    respuesta: '1 + x/2 + 3*x^2/8', variables: ['x'], dominio: { x: [-0.8, 0.8] },
    explicacion: 'Serie binomial con $\\alpha=-1/2$ y variable $-x$: $(1-x)^{-1/2}=1+\\left(-\\tfrac12\\right)(-x)+\\dfrac{(-\\tfrac12)(-\\tfrac32)}{2}x^2+\\cdots=1+\\dfrac x2+\\dfrac{3x^2}{8}+\\cdots$'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el polinomio de Taylor de grado 3 de $f(x)=\\ln x$ centrado en $a=1$ (en función de $x$).',
    respuesta: '(x-1) - (x-1)^2/2 + (x-1)^3/3', variables: ['x'], dominio: { x: [0.5, 2] },
    explicacion: '$f(1)=0$, $f\'(1)=1$, $f\'\'(1)=-1$, $f\'\'\'(1)=2$. Dividiendo por $n!$: $P_3=(x-1)-\\dfrac{(x-1)^2}{2}+\\dfrac{(x-1)^3}{3}$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La función $f(x)=1/(1+x^2)$ es infinitamente derivable en toda la recta real. ¿Por qué su serie de Maclaurin solo converge para $\\abs x\\lt 1$?',
    opciones: [
      'Porque, como función de variable compleja, tiene polos en $z=\\pm\\ii$, a distancia 1 del origen',
      'Porque sus derivadas en el origen crecen más deprisa que $n!$ para toda $n$',
      'Porque $f$ no es continua en $x=\\pm1$',
      'Es falso: la serie converge para todo $x$ real'
    ],
    correcta: 0,
    explicacion: 'El radio de convergencia es la distancia del centro a la singularidad más cercana en el plano complejo. $1+z^2=0$ en $z=\\pm\\ii$, luego $R=1$. La serie es geométrica de razón $-x^2$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el teorema de Taylor con resto de Lagrange, el error $f(x)-P_N(x)$ es igual a…',
    opciones: [
      '$\\dfrac{f^{(N+1)}(\\xi)}{(N+1)!}(x-a)^{N+1}$ para algún $\\xi$ entre $a$ y $x$',
      '$\\dfrac{f^{(N+1)}(a)}{(N+1)!}(x-a)^{N+1}$ exactamente',
      '$\\dfrac{f^{(N)}(\\xi)}{N!}(x-a)^{N}$ para algún $\\xi$ entre $a$ y $x$',
      'el primer término despreciado, con su signo, en cualquier serie'
    ],
    correcta: 0,
    explicacion: 'El resto tiene la forma del siguiente término de la serie, pero con la derivada evaluada en un punto intermedio $\\xi$ desconocido.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const d = r.pick([15, 20, 25, 30, 35, 40, 45]), th = d * Math.PI / 180, res = 1 + th * th / 16;
      return {
        enunciado: 'Un péndulo simple oscila con amplitud $\\theta_0=' + d + '^\\circ$. Usando la primera corrección al periodo, $T\\approx T_0\\left(1+\\theta_0^2/16\\right)$, ¿cuánto vale $T/T_0$?',
        respuesta: res,
        explicacion: '$\\theta_0=' + d + '^\\circ=' + th.toFixed(4) + '$ rad, luego $1+\\theta_0^2/16=' + res.toFixed(5) + '$. El valor exacto, $\\tfrac2\\pi K(\\sin\\tfrac{\\theta_0}2)$, es ' + (1 / (function (a, b) { for (let i = 0; i < 40; i++) { const a1 = (a + b) / 2; b = Math.sqrt(a * b); a = a1; } return a; })(1, Math.cos(th / 2))).toFixed(5) + '.'
      };
    },
    tolerancia: 0.0005
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const b = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), g = 1 / Math.sqrt(1 - b * b), res = (g - 1) / (b * b / 2);
      return {
        enunciado: 'Una partícula se mueve a $v=' + b + 'c$. ¿Cuánto vale el cociente exacto entre su energía cinética relativista $(\\gamma-1)mc^2$ y la newtoniana $\\tfrac12mv^2$?',
        respuesta: res,
        explicacion: '$\\gamma=1/\\sqrt{1-' + b + '^2}=' + g.toFixed(5) + '$, y $(\\gamma-1)/(\\beta^2/2)=' + res.toFixed(4) + '$. La serie da $1+\\tfrac34\\beta^2+\\cdots$'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const h = r.pick([10, 20, 50, 100, 200, 300]), R = 6371, res = 200 * h / R;
      return {
        enunciado: 'Con la aproximación lineal $g(h)\\approx g_0(1-2h/R)$ y $R=6371$ km, ¿en qué porcentaje ha disminuido la gravedad a una altura de ' + h + ' km?',
        respuesta: res, unidad: '%',
        explicacion: 'La disminución relativa es $2h/R=2\\times' + h + '/6371=' + (res / 100).toExponential(3) + '$, es decir, un ' + res.toFixed(3) + ' %.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Para el potencial de Lennard-Jones $V(r)=4\\varepsilon[(\\sigma/r)^{12}-(\\sigma/r)^6]$, la constante elástica de las pequeñas oscilaciones alrededor del mínimo es $k=V\'\'(r_0)=C\\,\\varepsilon/\\sigma^2$. ¿Cuánto vale el número $C$?',
    respuesta: 72 / Math.pow(2, 1 / 3), tolerancia: 0.005,
    explicacion: 'Con $r_0=2^{1/6}\\sigma$, $V\'\'(r_0)=72\\varepsilon/r_0^2$, luego $C=72/2^{1/3}\\approx57.15$.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'La función $f(x)=\\e^{-1/x^2}$ (con $f(0)=0$) es infinitamente derivable, pero su serie de Maclaurin no coincide con $f$ en ningún entorno del origen.',
    correcta: true,
    explicacion: 'Todas sus derivadas en 0 son nulas, así que su serie de Maclaurin es idénticamente cero, mientras que $f(x)\\gt0$ para $x\\neq0$. Es una función no analítica.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Se reordenan los términos de la serie armónica alternada $1-\\tfrac12+\\tfrac13-\\tfrac14+\\cdots$ (que suma $\\ln2$). ¿Qué puede ocurrir con la suma?',
    opciones: [
      'Puede dar cualquier número real, o divergir, según el orden elegido',
      'Siempre sigue sumando $\\ln 2$, porque la suma es conmutativa',
      'Solo puede dar $\\ln2$ o $-\\ln2$',
      'Siempre diverge'
    ],
    correcta: 0,
    explicacion: 'Converge solo condicionalmente; por el teorema de Riemann, reordenando se alcanza cualquier valor.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const N = r.pick([10, 20, 50, 100, 200, 500]);
      return {
        enunciado: 'Se aproxima $\\ln 2=\\sum_{n\\ge1}(-1)^{n+1}/n$ con la suma de los primeros $N=' + N + '$ términos. Según el criterio de Leibniz, ¿cuál es la cota superior del error $\\abs{\\ln2-S_N}$?',
        respuesta: 1 / (N + 1),
        explicacion: 'En una serie alternada con términos decrecientes hacia cero, el error es menor que el primer término despreciado: $\\abs{S-S_N}\\le a_{N+1}=1/' + (N + 1) + '\\approx' + (1 / (N + 1)).toExponential(3) + '$.'
      };
    },
    tolerancia: 0.002
  }
]);
