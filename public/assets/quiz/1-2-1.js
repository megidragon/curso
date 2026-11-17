/* Banco de preguntas — 1.2.1 Límites, continuidad y derivación en una variable */
Quiz.registrar('1.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas expresiones es la definición de la derivada $f\'(a)$?',
    opciones: [
      '$\\displaystyle\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}$',
      '$\\displaystyle\\frac{f(a+h)-f(a)}{h}$ con $h=1$',
      '$\\displaystyle\\lim_{h\\to0}\\big(f(a+h)-f(a)\\big)$',
      '$\\displaystyle\\lim_{h\\to0}\\frac{f(a)}{h}$'
    ],
    correcta: 0,
    explicacion: 'La derivada es el límite del cociente incremental (la pendiente de la secante) cuando $h\\to0$. Sin dividir por $h$, el límite vale 0 para cualquier función continua; con $h$ fijo se obtiene solo una velocidad media.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(2, 9), b = r.int(2, 9);
      return {
        enunciado: 'Calcula $\\displaystyle\\lim_{x\\to0}\\frac{\\sin(' + a + 'x)}{' + b + 'x}$.',
        respuesta: a / b,
        explicacion: 'Escribe $\\frac{\\sin(' + a + 'x)}{' + b + 'x}=\\frac{' + a + '}{' + b + '}\\cdot\\frac{\\sin(' + a + 'x)}{' + a + 'x}$. El segundo factor tiende a 1, así que el límite es $' + a + '/' + b + '\\approx' + (a / b).toFixed(4) + '$.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Toda función continua en un punto es derivable en ese punto.',
    correcta: false,
    explicacion: 'Falso. $|x|$ es continua en 0 pero sus derivadas laterales valen $-1$ y $+1$ (hay un pico), y $\\sqrt[3]{x}$ es continua en 0 con tangente vertical. Lo cierto es lo contrario: derivable implica continua.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si $f$ es derivable en $a$, entonces $f$ es continua en $a$.',
    correcta: true,
    explicacion: 'Verdadero: $f(a+h)-f(a)=\\frac{f(a+h)-f(a)}{h}\\cdot h\\to f\'(a)\\cdot0=0$ cuando $h\\to0$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(1, 5), b = r.int(1, 9), t0 = r.pick([1, 1.5, 2, 2.5, 3]);
      const v = 3 * a * t0 * t0 + b;
      return {
        enunciado: 'Una partícula se mueve según $x(t)=' + a + 't^3+' + b + 't$ (m, s). ¿Cuál es su velocidad instantánea en $t=' + t0 + '$ s?',
        respuesta: v,
        explicacion: '$v=\\dot x=' + 3 * a + 't^2+' + b + '$; en $t=' + t0 + '$ s, $v=' + 3 * a + '\\times' + t0 * t0 + '+' + b + '=' + v + '$ m/s.'
      };
    },
    unidad: 'm/s', tolerancia: 0.005
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Deriva $f(x)=\\sqrt{1+x^2}$. Escribe $f\'(x)$.',
    respuesta: 'x/sqrt(1+x^2)',
    variables: ['x'], dominio: { x: [-3, 3] },
    explicacion: 'Regla de la cadena con $u=1+x^2$: $f\'=\\frac{1}{2\\sqrt u}\\cdot u\'=\\frac{2x}{2\\sqrt{1+x^2}}=\\frac{x}{\\sqrt{1+x^2}}$. Es la forma de $\\dot s=x\\dot x/s$ en el ejemplo del radar.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Deriva $x(t)=t^2\\,\\e^{-t}$ respecto a $t$ (usa <code>exp(-t)</code>).',
    respuesta: '(2*t-t^2)*exp(-t)',
    variables: ['t'], dominio: { t: [0, 4] },
    explicacion: 'Regla del producto: $\\dot x=2t\\,\\e^{-t}+t^2(-\\e^{-t})=(2t-t^2)\\e^{-t}$. Se anula en $t=0$ y $t=2$: el máximo de $x(t)$ está en $t=2$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Derivando implícitamente la circunferencia $x^2+y^2=25$, halla $\\dv{y}{x}$ en función de $x$ e $y$.',
    respuesta: '-x/y',
    variables: ['x', 'y'], dominio: { x: [-3, 3], y: [1, 4] },
    explicacion: 'Derivando respecto a $x$ con $y=y(x)$: $2x+2y\\,y\'=0$, luego $y\'=-x/y$. La tangente es perpendicular al radio $(x,y)$, como debe ser en una circunferencia.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const v = r.pick([8, 10, 12, 15, 18, 20, 25]);
      return {
        enunciado: 'Un proyectil se lanza desde el suelo con rapidez $v=' + v + '$ m/s, sin rozamiento ($g=9.81$ m/s²). ¿Cuál es el alcance máximo posible?',
        respuesta: v * v / 9.81,
        explicacion: '$R(\\theta)=v^2\\sin2\\theta/g$ es máximo cuando $\\sin2\\theta=1$, es decir $\\theta=45^\\circ$: $R_{\\max}=v^2/g=' + v * v + '/9.81\\approx' + (v * v / 9.81).toFixed(2) + '$ m.'
      };
    },
    unidad: 'm', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n2 = r.pick([1.33, 1.46, 1.5, 1.52, 1.6, 2.42]), th = r.pick([20, 30, 40, 45, 50, 60, 70]);
      const t2 = Math.asin(Math.sin(th * Math.PI / 180) / n2) * 180 / Math.PI;
      return {
        enunciado: 'Un rayo pasa del aire ($n_1=1.000$) a un medio de índice $n_2=' + n2 + '$ con ángulo de incidencia $' + th + '^\\circ$ respecto a la normal. ¿Cuál es el ángulo de refracción, en grados?',
        respuesta: t2,
        explicacion: 'Snell: $\\sin\\theta_2=\\frac{n_1}{n_2}\\sin\\theta_1=\\frac{\\sin' + th + '^\\circ}{' + n2 + '}$, luego $\\theta_2\\approx' + t2.toFixed(2) + '^\\circ$. El rayo se acerca a la normal porque el segundo medio es más lento.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el principio de Fermat, en el cruce entre dos medios donde la luz viaja a velocidades $v_1$ y $v_2$, el camino de tiempo mínimo cumple:',
    opciones: [
      '$\\dfrac{\\sin\\theta_1}{v_1}=\\dfrac{\\sin\\theta_2}{v_2}$',
      '$v_1\\sin\\theta_1=v_2\\sin\\theta_2$',
      '$\\theta_1=\\theta_2$',
      '$\\dfrac{\\cos\\theta_1}{v_1}=\\dfrac{\\cos\\theta_2}{v_2}$'
    ],
    correcta: 0,
    explicacion: 'De $T\'(x)=0$ sale $\\frac{\\sin\\theta_1}{v_1}=\\frac{\\sin\\theta_2}{v_2}$; como $v=c/n$, es $n_1\\sin\\theta_1=n_2\\sin\\theta_2$. Los ángulos se miden desde la normal. La opción $v_1\\sin\\theta_1=v_2\\sin\\theta_2$ es el error clásico de la explicación de Descartes.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas funciones <strong>no</strong> son derivables en $x=0$? Marca todas.',
    opciones: ['$|x|$', '$\\sqrt[3]{x}$', '$x\\,|x|$', '$\\sin x$', '$\\sqrt{|x|}$'],
    correctas: [0, 1, 4],
    explicacion: '$|x|$ tiene un pico; $\\sqrt[3]{x}$ y $\\sqrt{|x|}$ tienen cocientes incrementales que no están acotados ($h^{-2/3}$ y $\\pm|h|^{-1/2}$). En cambio, $x|x|$ tiene cociente $|h|\\to0$: es derivable con $f\'(0)=0$. Y $\\sin x$ es derivable en todas partes.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Si $f\'(c)=0$ y $f\'\'(c)\\gt0$, el punto $c$ es…',
    opciones: ['un mínimo local', 'un máximo local', 'un punto de inflexión', 'no se puede saber'],
    correcta: 0,
    explicacion: 'Cerca de $c$, $f(c+h)\\approx f(c)+\\tfrac12f\'\'(c)h^2\\gt f(c)$: la función es una parábola hacia arriba, luego $c$ es un mínimo local. En física: si $U\'(x_0)=0$ y $U\'\'(x_0)\\gt0$, el equilibrio es estable.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula $\\displaystyle\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}$.',
    respuesta: 0.5, tolerancia: 0.001,
    explicacion: 'Multiplicando por $1+\\cos x$: $\\frac{\\sin^2x}{x^2(1+\\cos x)}\\to\\frac{1}{2}$. Equivale a la aproximación $\\cos x\\approx1-x^2/2$ para ángulos pequeños.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un coche recorre 120 km en exactamente una hora por una autopista. ¿Qué garantiza el teorema del valor medio?',
    opciones: [
      'Que en algún instante su velocímetro marcó exactamente 120 km/h.',
      'Que fue todo el tiempo a 120 km/h.',
      'Que nunca superó los 120 km/h.',
      'Nada: el teorema solo vale para funciones polinómicas.'
    ],
    correcta: 0,
    explicacion: 'Si la posición es continua y derivable, existe un instante $c$ con $x\'(c)=\\frac{\\Delta x}{\\Delta t}=120$ km/h. El teorema no dice nada sobre el resto de instantes (pudo ir más rápido o más lento).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const L = r.pick([4, 5, 6, 7, 8]), x = r.pick([1.5, 2, 2.5, 3]), v = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
      const y = Math.sqrt(L * L - x * x), s = x * v / y;
      return {
        enunciado: 'Una escalera de ' + L + ' m está apoyada en una pared. Su base se aleja de la pared a ' + v + ' m/s. ¿Con qué rapidez (módulo) baja el extremo superior cuando la base está a ' + x + ' m de la pared?',
        respuesta: s,
        explicacion: 'De $x^2+y^2=L^2$: $\\dot y=-x\\dot x/y$. Con $y=\\sqrt{' + L * L + '-' + x * x + '}\\approx' + y.toFixed(3) + '$ m, $|\\dot y|=' + x + '\\times' + v + '/' + y.toFixed(3) + '\\approx' + s.toFixed(4) + '$ m/s.'
      };
    },
    unidad: 'm/s', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Q = r.pick([50, 80, 100, 150, 200, 250]), R = r.pick([5, 8, 10, 12, 15, 20]);
      const v = Q / (4 * Math.PI * R * R);
      return {
        enunciado: 'Se introduce aire en un globo esférico a razón de ' + Q + ' cm³/s. ¿A qué ritmo crece el radio cuando $r=' + R + '$ cm?',
        respuesta: v,
        explicacion: '$V=\\tfrac43\\pi r^3\\Rightarrow\\dot V=4\\pi r^2\\dot r$, luego $\\dot r=\\frac{' + Q + '}{4\\pi\\cdot' + R * R + '}\\approx' + v.toFixed(4) + '$ cm/s.'
      };
    },
    unidad: 'cm/s', tolerancia: 0.01
  }
]);
