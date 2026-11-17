/* Banco de preguntas — 1.7.1 Probabilidad y variables aleatorias */
Quiz.registrar('1.7.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un detector registra, de media, $\\lambda$ cuentas por intervalo, y las cuentas siguen una distribución de Poisson. ¿Cuál es la desviación típica del número de cuentas?',
    opciones: ['$\\sqrt{\\lambda}$', '$\\lambda$', '$\\lambda^2$', '$1/\\sqrt{\\lambda}$'],
    correcta: 0,
    explicacion: 'En la distribución de Poisson la varianza es igual a la media, $\\operatorname{Var}k=\\lambda$, así que $\\sigma=\\sqrt\\lambda$. Lo que vale $1/\\sqrt\\lambda$ es la fluctuación <em>relativa</em> $\\sigma/\\lambda$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const l = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), k = r.int(0, 5);
      let f = 1; for (let i = 2; i <= k; i++) f *= i;
      const P = Math.pow(l, k) * Math.exp(-l) / f;
      return {
        enunciado: 'Un contador registra en media $\\lambda=' + l + '$ cuentas por segundo (proceso de Poisson). ¿Cuál es la probabilidad de registrar exactamente $k=' + k + '$ cuentas en un segundo?',
        respuesta: P,
        explicacion: '$P(k)=\\lambda^k\\e^{-\\lambda}/k!=' + l + '^{' + k + '}\\,\\e^{-' + l + '}/' + k + '!\\approx' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const n = r.int(5, 12), p = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), k = r.int(1, n - 1);
      const c = Num.binom(n, k), P = c * Math.pow(p, k) * Math.pow(1 - p, n - k);
      return {
        enunciado: 'Cada una de las $n=' + n + '$ capas de un detector registra el paso de una partícula con probabilidad $p=' + p + '$, de forma independiente. ¿Qué probabilidad hay de que la registren exactamente $' + k + '$ capas?',
        respuesta: P,
        explicacion: 'Binomial: $P(k)=\\binom{n}{k}p^k(1-p)^{n-k}=' + c + '\\cdot ' + p + '^{' + k + '}\\cdot ' + (Math.round((1 - p) * 10) / 10) + '^{' + (n - k) + '}\\approx' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para dos variables aleatorias cualesquiera se cumple siempre $\\operatorname{Var}(X+Y)=\\operatorname{Var}X+\\operatorname{Var}Y$.',
    correcta: false,
    explicacion: 'En general $\\operatorname{Var}(X+Y)=\\operatorname{Var}X+\\operatorname{Var}Y+2\\operatorname{Cov}(X,Y)$. Las varianzas solo se suman si las variables están incorreladas (en particular, si son independientes). Lo que sí se cumple siempre es $\\langle X+Y\\rangle=\\langle X\\rangle+\\langle Y\\rangle$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const z = r.pick([0.5, 1, 1.5, 2, 2.5, 3]);
      const P = Num.erf(z / Math.SQRT2);
      return {
        enunciado: 'Una magnitud tiene distribución gaussiana. ¿Qué probabilidad hay de que un valor caiga a menos de $' + z + '\\sigma$ de la media? (Da un número entre 0 y 1.)',
        respuesta: P,
        explicacion: '$P(|X-\\mu|\\lt z\\sigma)=\\operatorname{erf}(z/\\sqrt2)=\\operatorname{erf}(' + (z / Math.SQRT2).toFixed(4) + ')\\approx' + P.toFixed(4) + '$. Recuerda los valores de referencia: 0.683 (1σ), 0.954 (2σ) y 0.997 (3σ).'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas propiedades cumple <strong>toda</strong> función característica $\\phi(k)=\\langle\\e^{\\ii kX}\\rangle$? Marca todas las correctas.',
    opciones: ['$\\phi(0)=1$', '$|\\phi(k)|\\le 1$ para todo $k$', '$\\phi(-k)=\\phi(k)^*$', 'Si $X$ e $Y$ son independientes, $\\phi_{X+Y}=\\phi_X\\,\\phi_Y$', '$\\phi(k)$ es siempre real'],
    correctas: [0, 1, 2, 3],
    explicacion: '$\\phi(0)=\\langle1\\rangle=1$; $|\\langle\\e^{\\ii kX}\\rangle|\\le\\langle|\\e^{\\ii kX}|\\rangle=1$; conjugar cambia $\\ii\\to-\\ii$; y la independencia factoriza el valor esperado. $\\phi$ solo es real si la distribución es simétrica respecto de cero (la exponencial, por ejemplo, tiene $\\phi=r/(r-\\ii k)$, compleja).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Los tiempos de espera entre desintegraciones de una fuente con ritmo $r=2\\ \\mathrm{s^{-1}}$ son exponenciales. Escribe la función de distribución $F(t)=P(T\\le t)$ para $t\\ge0$ (en segundos).',
    respuesta: '1-exp(-2*t)', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: 'La probabilidad de no tener ningún suceso en $[0,t]$ es $\\e^{-rt}$, y ese es justo $P(T\\gt t)$. Por tanto $F(t)=1-\\e^{-2t}$; su derivada $2\\e^{-2t}$ es la densidad.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    enunciado: 'Un disparador acepta el 90 % de los sucesos de señal y el 2 % de los de fondo. Si el 1 % de todos los sucesos son señal, ¿qué fracción de los sucesos aceptados es señal?',
    respuesta: 0.009 / (0.009 + 0.02 * 0.99),
    explicacion: 'Bayes: $P(S\\mid D)=\\dfrac{0.90\\times0.01}{0.90\\times0.01+0.02\\times0.99}=\\dfrac{0.0090}{0.0288}\\approx0.3125$. Aunque el disparador «acierta» el 90 % de las veces, la mayoría de lo aceptado es fondo, porque el fondo es 99 veces más abundante.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En un proceso de Poisson de ritmo constante $r$, ¿qué distribución siguen los tiempos de espera entre sucesos consecutivos?',
    opciones: ['Exponencial, con densidad $r\\e^{-rt}$', 'Gaussiana centrada en $1/r$', 'Uniforme entre 0 y $2/r$', 'Poisson de media $r$'],
    correcta: 0,
    explicacion: '$P(T\\gt t)$ es la probabilidad de cero sucesos en $[0,t]$, $\\e^{-rt}$; derivando $1-\\e^{-rt}$ se obtiene la densidad $r\\e^{-rt}$. La exponencial es la única distribución continua sin memoria, coherente con sucesos independientes.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const tau = r.pick([2, 5, 8, 10, 20]), x = r.pick([0.5, 1, 1.5, 2, 3]);
      const t = Math.round(tau * x * 10) / 10, P = Math.exp(-t / tau);
      return {
        enunciado: 'Un estado excitado tiene vida media $\\tau=' + tau + '$ ns. ¿Qué probabilidad hay de que siga excitado al cabo de $t=' + t + '$ ns?',
        respuesta: P,
        explicacion: '$P(T\\gt t)=\\e^{-t/\\tau}=\\e^{-' + t + '/' + tau + '}\\approx' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La distribución binomial $B(n,p)$ tiende a una distribución de Poisson de media $\\lambda$ cuando $n\\to\\infty$ y $p\\to0$ manteniendo fijo $np=\\lambda$.',
    correcta: true,
    explicacion: 'Con $p=\\lambda/n$, $\\binom nk p^k(1-p)^{n-k}\\to\\frac{\\lambda^k}{k!}\\e^{-\\lambda}$, porque $n(n-1)\\cdots(n-k+1)/n^k\\to1$ y $(1-\\lambda/n)^n\\to\\e^{-\\lambda}$. Es el límite de sucesos raros: muchos núcleos, cada uno con probabilidad diminuta de desintegrarse.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale la asimetría $\\gamma_1=\\mu_3/\\sigma^3$ de una distribución de Poisson de media $\\lambda$?',
    opciones: ['$1/\\sqrt\\lambda$', '$0$', '$\\sqrt\\lambda$', '$1/\\lambda$'],
    correcta: 0,
    explicacion: 'Todos los cumulantes de la Poisson valen $\\lambda$ (porque $\\ln\\phi=\\lambda(\\e^{\\ii k}-1)$). Entonces $\\gamma_1=\\kappa_3/\\kappa_2^{3/2}=\\lambda/\\lambda^{3/2}=1/\\sqrt\\lambda$: la distribución se vuelve simétrica al crecer $\\lambda$. ($1/\\lambda$ es la curtosis en exceso.)'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const a = r.pick([0.1, 0.2, 0.5, 1, 2, 5]);
      return {
        enunciado: 'Un instrumento digital redondea a la unidad de resolución $a=' + a + '$ mV, de modo que el error de lectura es uniforme en un intervalo de anchura $a$. ¿Cuál es la desviación típica de ese error, en mV?',
        respuesta: a / Math.sqrt(12),
        explicacion: 'Para una uniforme de anchura $a$, $\\operatorname{Var}=a^2/12$, así que $\\sigma=a/\\sqrt{12}=' + a + '/3.464\\approx' + (a / Math.sqrt(12)).toFixed(4) + '$ mV. Es la «incertidumbre de tipo B» de un instrumento digital (1.7.3).'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Una fuente produce $\\lambda_1=3$ cuentas de media por minuto y el fondo ambiental $\\lambda_2=1$, ambos poissonianos e independientes. ¿Qué distribución tiene el número total de cuentas en un minuto?',
    opciones: ['Poisson de media 4', 'Poisson de media 3, desplazada en 1', 'Binomial con $n=4$ y $p=3/4$', 'Gaussiana de media 4 y varianza 2'],
    correcta: 0,
    explicacion: 'Las funciones características se multiplican: $\\e^{3(\\e^{\\ii k}-1)}\\e^{1\\cdot(\\e^{\\ii k}-1)}=\\e^{4(\\e^{\\ii k}-1)}$, que es la de una Poisson de media 4 (y varianza 4, no 2).'
  }
]);
