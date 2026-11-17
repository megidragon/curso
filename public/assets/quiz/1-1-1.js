/* Banco de preguntas — 1.1.1 Funciones trascendentes y trigonometría analítica */
Quiz.registrar('1.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué función cumple $f\'(x)=f(x)$ para todo $x$ y además $f(0)=1$?',
    opciones: ['$\\e^{x}$', '$\\cosh x$', '$x\\,\\e^{x}$', '$\\ln(1+x)$'],
    correcta: 0,
    explicacion: 'La exponencial es la única solución de $f\'=f$ con $f(0)=1$. $\\cosh x$ vale 1 en 0, pero su derivada es $\\sinh x\\neq\\cosh x$; $x\\e^x$ vale 0 en el origen y su derivada es $(1+x)\\e^x$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const l = Math.round(r.uniform(0.02, 0.5) * 1000) / 1000;
      return {
        enunciado: 'Un isótopo tiene constante de desintegración $\\lambda=' + l + '\\ \\mathrm{s^{-1}}$. ¿Cuál es su periodo de semidesintegración $t_{1/2}$?',
        respuesta: Math.LN2 / l,
        explicacion: '$t_{1/2}=\\ln 2/\\lambda=0.6931/' + l + '\\approx ' + (Math.LN2 / l).toFixed(2) + '$ s. Se obtiene imponiendo $\\e^{-\\lambda t_{1/2}}=1/2$.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La identidad $\\cosh^2x-\\sinh^2x=1$ se cumple para todo número real $x$.',
    correcta: true,
    explicacion: 'Desarrollando: $\\cosh^2x-\\sinh^2x=\\frac{(\\e^{2x}+2+\\e^{-2x})-(\\e^{2x}-2+\\e^{-2x})}{4}=1$. Por eso $(\\cosh t,\\sinh t)$ recorre la hipérbola $x^2-y^2=1$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const T = r.pick([0.25, 0.4, 0.5, 0.8, 1.25, 2, 2.5]);
      return {
        enunciado: 'Una oscilación armónica tiene periodo $T=' + T + '$ s. ¿Cuál es su frecuencia angular $\\omega$?',
        respuesta: 2 * Math.PI / T,
        explicacion: '$\\omega=2\\pi f=2\\pi/T=2\\pi/' + T + '\\approx' + (2 * Math.PI / T).toFixed(3) + '$ rad/s. No confundas $\\omega$ (rad/s) con $f=1/T$ (Hz).'
      };
    },
    unidad: 'rad/s', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const f1 = r.int(250, 520), d = r.int(1, 7) * (r() < 0.5 ? -1 : 1), f2 = f1 + d;
      return {
        enunciado: 'Dos diapasones de ' + f1 + ' Hz y ' + f2 + ' Hz suenan a la vez. ¿Cuántos batidos por segundo se oyen?',
        respuesta: Math.abs(d),
        explicacion: '$f_{\\text{batido}}=|f_1-f_2|=' + Math.abs(d) + '$ Hz. El tono percibido tiene la frecuencia media, ' + ((f1 + f2) / 2) + ' Hz, y su intensidad sube y baja ' + Math.abs(d) + ' veces por segundo.'
      };
    },
    unidad: 'Hz', tolerancia: 0.001
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la derivada de $f(x)=\\e^{-2x}\\sin(3x)$. Escribe $f\'(x)$ (por ejemplo, usa <code>exp(-2*x)</code>, <code>sin(3*x)</code>…).',
    respuesta: 'exp(-2*x)*(3*cos(3*x)-2*sin(3*x))',
    variables: ['x'], dominio: { x: [-1, 1] },
    explicacion: 'Regla del producto: $f\'=(-2\\e^{-2x})\\sin3x+\\e^{-2x}(3\\cos3x)=\\e^{-2x}(3\\cos3x-2\\sin3x)$. Es la forma típica de la velocidad de un oscilador amortiguado.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La onda $y(x,t)=A\\sin(kx+\\omega t)$, con $k,\\omega\\gt0$, se propaga…',
    opciones: ['hacia $-x$ con velocidad $\\omega/k$', 'hacia $+x$ con velocidad $\\omega/k$', 'hacia $-x$ con velocidad $k/\\omega$', 'no se propaga: es estacionaria'],
    correcta: 0,
    explicacion: 'Un punto de fase constante cumple $kx+\\omega t=\\text{cte}$, es decir $x=\\text{cte}-(\\omega/k)t$: se desplaza hacia $-x$ con rapidez $\\omega/k$. Con $kx-\\omega t$ viajaría hacia $+x$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas funciones son <strong>impares</strong>, es decir, cumplen $f(-x)=-f(x)$? Marca todas las correctas.',
    opciones: ['$\\sinh x$', '$\\cosh x$', '$\\tanh x$', '$\\cos x$', '$x^2\\sin x$'],
    correctas: [0, 2, 4],
    explicacion: '$\\sinh$ y $\\tanh$ son impares; $\\cosh$ y $\\cos$ son pares. $x^2\\sin x$ es el producto de una función par por una impar, luego es impar.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(1, 9), b = r.int(1, 9);
      return {
        enunciado: 'Si $' + a + '\\cos\\omega t+' + b + '\\sin\\omega t=R\\cos(\\omega t-\\delta)$ con $R\\gt0$, ¿cuánto vale $R$?',
        respuesta: Math.hypot(a, b),
        explicacion: '$R=\\sqrt{a^2+b^2}=\\sqrt{' + (a * a) + '+' + (b * b) + '}\\approx' + Math.hypot(a, b).toFixed(3) + '$. La amplitud de la suma no es $a+b$ porque las dos oscilaciones están desfasadas un cuarto de periodo.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 1,
    enunciado: 'Si la intensidad de un sonido se multiplica por 100, ¿cuántos decibelios aumenta su nivel de intensidad?',
    respuesta: 20, unidad: 'dB', tolerancia: 0.001,
    explicacion: '$\\Delta L=10\\log_{10}(100)=10\\times2=20$ dB. Cada factor 10 en intensidad suma 10 dB.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Al representar unos datos en un gráfico log-log ($\\ln y$ frente a $\\ln x$) se obtiene una recta de pendiente $3/2$. ¿Qué ley siguen los datos?',
    opciones: ['$y\\propto x^{3/2}$', '$y\\propto \\e^{3x/2}$', '$y\\propto \\ln x$', '$y=\\tfrac32x+C$'],
    correcta: 0,
    explicacion: 'Si $y=Cx^n$, entonces $\\ln y=\\ln C+n\\ln x$: recta de pendiente $n$ en log-log. Es lo que ocurre con la tercera ley de Kepler, $T\\propto a^{3/2}$. Una exponencial daría una recta en un gráfico semilog.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Con $N(t)=N_0\\e^{-\\lambda t}$, se tarda lo mismo en pasar de $N_0$ a $N_0/2$ que de $N_0/2$ a $N_0/4$.',
    correcta: true,
    explicacion: 'La exponencial «no tiene memoria»: el cociente $N(t+\\Delta t)/N(t)=\\e^{-\\lambda\\Delta t}$ no depende de $t$. Cada periodo de semidesintegración divide por dos la cantidad que haya.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la onda estacionaria $y=2A\\sin(kx)\\cos(\\omega t)$, ¿qué distancia separa dos nodos consecutivos?',
    opciones: ['$\\lambda/2$', '$\\lambda$', '$\\lambda/4$', '$2\\lambda$'],
    correcta: 0,
    explicacion: 'Los nodos cumplen $\\sin kx=0$, es decir $kx=n\\pi$, o sea $x=n\\pi/k=n\\lambda/2$. Entre un nodo y el siguiente hay media longitud de onda.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un oscilador con $\\omega=2$ rad/s parte de $x(0)=1$ con velocidad nula. Escribe $x(t)$.',
    respuesta: 'cos(2*t)', variables: ['t'], dominio: { t: [0, 5] },
    explicacion: 'Con $x_0=1$ y $v_0=0$: $A=\\sqrt{x_0^2+(v_0/\\omega)^2}=1$ y $\\varphi=0$, luego $x(t)=\\cos(2t)$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Calcula $\\operatorname{arsinh}(1)$ usando $\\operatorname{arsinh}x=\\ln\\left(x+\\sqrt{x^2+1}\\right)$.',
    respuesta: 0.881373587, tolerancia: 0.002,
    explicacion: '$\\operatorname{arsinh}1=\\ln(1+\\sqrt2)=\\ln 2.4142\\approx0.8814$. Comprobación: $\\sinh(0.8814)=(2.4142-0.4142)/2=1$.'
  }
]);
