/* Banco de preguntas — 1.7.4 Métodos numéricos para la física */
Quiz.registrar('1.7.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el orden del error de truncamiento de la diferencia centrada $[f(x+h)-f(x-h)]/2h$?',
    opciones: ['$\\order{h^2}$', '$\\order{h}$', '$\\order{h^4}$', '$\\order{1/h}$'],
    correcta: 0,
    explicacion: 'Al restar los desarrollos de Taylor de $f(x+h)$ y $f(x-h)$ se cancelan los términos pares, y queda $f\'(x)+\\frac{h^2}{6}f\'\'\'(x)+\\cdots$. La diferencia hacia delante es de orden $h$; el término $1/h$ corresponde al error de redondeo.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const k = r.pick([10, 20, 50, 100, 250, 1000]);
      return {
        enunciado: 'Integras $\\dot y=-ky$ con $k=' + k + '\\ \\mathrm{s^{-1}}$ usando Euler explícito. ¿Cuál es el máximo paso $h$ (en segundos) para el que la solución numérica no crece?',
        respuesta: 2 / k,
        explicacion: 'Euler da $y_{n+1}=(1-hk)y_n$; es estable si $|1-hk|\\le1$, es decir $h\\le2/k=' + (2 / k) + '$ s.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Al reducir el paso $h$ de una derivada numérica, el error total siempre disminuye.',
    correcta: false,
    explicacion: 'El error de truncamiento baja como $h^p$, pero el de redondeo crece como $\\varepsilon|f|/h$ por la cancelación al restar valores casi iguales. Por debajo de un paso óptimo ($\\sim10^{-8}$ hacia delante, $\\sim10^{-5}$ centrada en doble precisión) el error vuelve a crecer.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const wh = r.pick([0.01, 0.02, 0.05, 0.1]), n = r.pick([100, 500, 1000]);
      const f = Math.pow(1 + wh * wh, n);
      return {
        enunciado: 'Integras un oscilador armónico con Euler explícito y $\\omega h=' + wh + '$. ¿Por qué factor se ha multiplicado la energía tras $' + n + '$ pasos?',
        respuesta: f,
        explicacion: 'Cada paso multiplica la energía por $1+\\omega^2h^2=' + (1 + wh * wh) + '$ (es $|R(\\ii\\omega h)|^2$). Tras $n$ pasos: $(1+\\omega^2h^2)^n=' + f.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Integras una órbita planetaria durante 10⁶ periodos. ¿Qué integrador conserva mejor la energía a tan largo plazo, con un paso razonable?',
    opciones: ['Verlet (velocity Verlet)', 'RK4 con paso fijo', 'Euler explícito', 'RK2 de punto medio'],
    correcta: 0,
    explicacion: 'Verlet es simpléctico: conserva exactamente un hamiltoniano modificado próximo al real, de modo que el error de energía oscila sin deriva. RK4 es más preciso a corto plazo, pero no es simpléctico y su error de energía crece secularmente. Euler explota.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades tiene el método de Verlet $x_{n+1}=2x_n-x_{n-1}+h^2a(x_n)$? Marca todas las correctas.',
    opciones: ['Es reversible en el tiempo', 'Es simpléctico', 'Su error global es de orden $h^2$', 'Es estable para el oscilador con cualquier paso $h$', 'Es un método implícito'],
    correctas: [0, 1, 2],
    explicacion: 'Es simétrico en $n\\pm1$ (reversible), conserva el área en el espacio de fases (simpléctico) y es de segundo orden. Pero es explícito y solo es estable para el oscilador si $\\omega h\\le2$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const s = r.pick([0.01, 0.003, 0.001]);
      const c = 4 * Math.sqrt(Math.PI / 4 * (1 - Math.PI / 4));
      const N = Math.pow(c / s, 2);
      return {
        enunciado: 'Estimas $\\pi$ lanzando dardos uniformes al cuadrado $[0,1]^2$ y contando los que caen en el cuarto de círculo. ¿Cuántos dardos hacen falta para una incertidumbre típica de $' + s + '$?',
        respuesta: N,
        explicacion: '$\\hat\\pi=4\\times$ fracción, con $\\sigma=4\\sqrt{p(1-p)/N}$ y $p=\\pi/4$. $4\\sqrt{p(1-p)}=1.642$, así que $N=(1.642/' + s + ')^2\\approx' + N.toExponential(2) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El error de la integración de Monte Carlo con $N$ puntos decrece como $1/\\sqrt N$ independientemente de la dimensión del espacio de integración.',
    correcta: true,
    explicacion: 'El estimador es una media de $N$ variables independientes, con desviación típica $V\\sigma_f/\\sqrt N$ (ley de la raíz cuadrada de 1.7.2). La dimensión solo entra a través de $\\sigma_f$. Una cuadrícula, en cambio, tiene error $\\sim N^{-p/d}$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el factor de amplificación $R(z)$ del método de Euler <strong>implícito</strong> $y_{n+1}=y_n+h\\lambda y_{n+1}$ aplicado a $y\'=\\lambda y$, como función de $z=h\\lambda$.',
    respuesta: '1/(1-z)', variables: ['z'], dominio: { z: [-3, 0.5] },
    explicacion: 'Despejando, $y_{n+1}(1-h\\lambda)=y_n$, luego $R(z)=1/(1-z)$. Su módulo es menor que 1 en todo el semiplano $\\operatorname{Re}z\\lt0$: el método es A-estable, ideal para problemas rígidos.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([1.5, 2, 2.5, 3]), dE = r.pick([4, 8]);
      const P = Math.exp(-dE / T);
      return {
        enunciado: 'En una simulación de Metropolis del modelo de Ising a $k_BT=' + T + 'J$, se propone girar un espín y el cambio de energía sería $\\Delta E=' + dE + 'J$. ¿Con qué probabilidad se acepta?',
        respuesta: P,
        explicacion: 'Regla de Metropolis: $W=\\min(1,\\e^{-\\Delta E/k_BT})=\\e^{-' + dE + '/' + T + '}\\approx' + P.toFixed(4) + '$. Si $\\Delta E\\le0$ se aceptaría siempre.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En doble precisión ($\\varepsilon\\approx2\\times10^{-16}$), ¿qué paso $h$ da aproximadamente el menor error con la diferencia centrada para una función suave con $f$ y sus derivadas de orden 1?',
    opciones: ['$h\\sim10^{-5}$', '$h\\sim10^{-8}$', '$h\\sim10^{-16}$', '$h\\sim10^{-2}$'],
    correcta: 0,
    explicacion: 'El error es $\\approx h^2|f\'\'\'|/6+\\varepsilon|f|/h$, mínimo en $h^*=(3\\varepsilon|f|/|f\'\'\'|)^{1/3}\\sim\\varepsilon^{1/3}\\approx10^{-5}$. $10^{-8}\\sim\\sqrt\\varepsilon$ es el óptimo de la diferencia hacia delante.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([0.5, 1, 2, 10]);
      return {
        enunciado: 'Un sistema de periodo $T=' + T + '$ s (oscilaciones armónicas) se integra con Verlet. ¿Cuál es el mayor paso estable, en segundos?',
        respuesta: T / Math.PI,
        explicacion: 'Verlet es estable para el oscilador si $\\omega h\\le2$, es decir $h\\le2/\\omega=T/\\pi=' + (T / Math.PI).toFixed(4) + '$ s.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué ocurre al calcular en doble precisión $(1-\\cos x)/x^2$ con $x=10^{-8}$?',
    opciones: ['Se obtiene 0 en lugar de 0.5, por cancelación catastrófica', 'Se obtiene 0.5 con 16 cifras correctas', 'Se produce un desbordamiento a infinito', 'Se obtiene 1'],
    correcta: 0,
    explicacion: '$\\cos(10^{-8})=1-5\\times10^{-17}$, que en doble precisión se redondea a 1 exactamente; la resta da 0. La fórmula equivalente $2\\sin^2(x/2)/x^2$ evita la resta y da 0.5.'
  }
]);
