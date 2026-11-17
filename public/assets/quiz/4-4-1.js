/* Banco de preguntas — 4.4.1 Ecuación de Boltzmann y teorema H */
Quiz.registrar('4.4.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué hipótesis introduce la asimetría temporal en la deducción del término de colisiones de Boltzmann?',
    opciones: ['El caos molecular: las velocidades de dos moléculas que van a chocar no están correlacionadas', 'La conservación de la energía en cada choque', 'El teorema de Liouville para el flujo libre', 'Que la sección eficaz sea isótropa'],
    correcta: 0,
    explicacion: 'La factorización $f_2\\approx f\\,f_1$ se aplica a los pares <em>antes</em> del choque, no después (tras chocar sí están correlacionados). Esa asimetría antes/después es la que permite deducir $\\dot H\\le0$ a partir de una dinámica reversible.'
  },
  {
    tipo: 'multiple', dificultad: 1,
    enunciado: '¿Cuáles de estas funciones de la velocidad son invariantes colisionales en choques elásticos binarios entre moléculas idénticas? Marca todas las correctas.',
    opciones: ['$\\psi=1$', '$\\psi=m v_x$', '$\\psi=\\tfrac12 m v^2$', '$\\psi=|\\mathbf v|$', '$\\psi=v_x^2$'],
    correctas: [0, 1, 2],
    explicacion: 'Se conservan el número de moléculas, el momento (cada componente) y la energía cinética. La rapidez individual y $v_x^2$ cambian en un choque: precisamente por eso la distribución relaja.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Según el teorema H, en un gas homogéneo descrito por la ecuación de Boltzmann la cantidad $H=\\int f\\ln f\\,\\mathrm d^3v$ nunca aumenta.',
    correcta: true,
    explicacion: '$\\dot H=-\\tfrac14\\int g\\sigma\\,(f\'f_1\'-ff_1)\\ln\\frac{f\'f_1\'}{ff_1}\\le0$, porque $(a-b)\\ln(a/b)\\ge0$. La entropía $S=-k_BH$ crece.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La entropía de Gibbs de la distribución completa de $N$ partículas, $-k_B\\int\\rho_N\\ln\\rho_N$, crece con el tiempo en un gas aislado.',
    correcta: false,
    explicacion: 'Por el teorema de Liouville, $\\rho_N$ se conserva a lo largo de las trayectorias y esa entropía es constante. Lo que crece es la entropía de la distribución reducida $f$, que desprecia las correlaciones creadas por los choques.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La condición $f(\\mathbf v\')f(\\mathbf v_1\')=f(\\mathbf v)f(\\mathbf v_1)$ para todo choque implica que $\\ln f$ es…',
    opciones: ['una combinación lineal de $1$, $\\mathbf v$ y $v^2$: $f$ es maxwelliana', 'una constante: $f$ es uniforme', 'proporcional a $|\\mathbf v|$: $f$ es exponencial en la rapidez', 'cualquier función par de $\\mathbf v$'],
    correcta: 0,
    explicacion: 'Tomando logaritmos, $\\ln f$ es un invariante colisional; los únicos son combinaciones de $1$, $m\\mathbf v$ y $\\tfrac12mv^2$. Completando el cuadrado se obtiene $f\\propto\\e^{-m|\\mathbf v-\\mathbf u|^2/2k_BT}$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.pick([1, 2, 3]) * Math.round(r.uniform(4, 9) * 10) / 10, s = Math.round(r.uniform(1, 6) * 10) / 10;
      const tau = 9.1093837e-31 * s * 1e7 / (n * 1e28 * Math.pow(1.602176634e-19, 2));
      return {
        enunciado: 'Un metal tiene $n=' + n.toFixed(1) + '\\times10^{28}\\ \\mathrm{m^{-3}}$ electrones de conducción y conductividad $\\sigma=' + s.toFixed(1) + '\\times10^{7}$ S/m. ¿Cuál es el tiempo de relajación de Drude? Responde en femtosegundos ($10^{-15}$ s).',
        respuesta: tau * 1e15,
        explicacion: '$\\tau=m_e\\sigma/(ne^2)=' + (tau * 1e15).toFixed(2) + '$ fs. Sale de $\\sigma=ne^2\\tau/m_e$, obtenida linealizando la ecuación de Boltzmann en la aproximación de relajación.'
      };
    },
    unidad: 'fs', tolerancia: 0.02
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const x = r.pick([0.5, 1, 1.5, 2, 2.5, 4]);
      return {
        enunciado: 'En el modelo BGK homogéneo, ¿qué fracción de la desviación inicial $f-f_{\\rm eq}$ queda al cabo de $t=' + x + '\\,\\tau$?',
        respuesta: Math.exp(-x),
        explicacion: 'La solución es $f=f_{\\rm eq}+(f_0-f_{\\rm eq})\\e^{-t/\\tau}$, así que queda $\\e^{-' + x + '}=' + Math.exp(-x).toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const mu = r.pick([0.05, 0.1, 0.15, 0.2, 0.25]), t = r.int(3, 12);
      const d = Math.pow(1 - 2 * mu, t);
      return {
        enunciado: 'En el anillo de Kac con una fracción $\\mu=' + mu + '$ de aristas marcadas y todas las bolas inicialmente del mismo color, ¿qué valor de $\\delta=(N_B-N_W)/N$ predice la hipótesis de caos molecular tras $t=' + t + '$ pasos?',
        respuesta: d,
        explicacion: 'Cada paso, una fracción $\\mu$ de las bolas cambia de color al azar (por hipótesis), así que $\\delta(t+1)=(1-2\\mu)\\delta(t)$ y $\\delta(t)=(1-2\\mu)^t=' + d.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el modelo BGK, la viscosidad de un gas diluido es $\\eta=p\\tau$. Si a temperatura constante se duplica la presión, la viscosidad…',
    opciones: ['no cambia, porque $\\tau\\propto1/n$ se reduce a la mitad', 'se duplica', 'se reduce a la mitad', 'se multiplica por $\\sqrt2$'],
    correcta: 0,
    explicacion: 'Con más densidad, cada molécula transporta momento una distancia más corta ($\\ell\\propto1/n$), pero hay más moléculas transportándolo. Los dos efectos se compensan: es el resultado de Maxwell de 1860.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En un gas homogéneo con relajación BGK ($\\tau=2$), un momento de la distribución vale $A_0=5$ al principio y $A_{\\rm eq}=3$ en equilibrio. Escribe $A(t)$.',
    respuesta: '3+2*exp(-t/2)', variables: ['t'], dominio: { t: [0, 6] },
    explicacion: 'Todo momento de $f=f_{\\rm eq}+(f_0-f_{\\rm eq})\\e^{-t/\\tau}$ relaja igual: $A(t)=A_{\\rm eq}+(A_0-A_{\\rm eq})\\e^{-t/\\tau}=3+2\\e^{-t/2}$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un gas 1D pasa de una distribución de velocidades uniforme a la maxwelliana con la misma energía. ¿Cuánto aumenta la entropía por partícula, en unidades de $k_B$?',
    respuesta: 0.17648, tolerancia: 0.01,
    explicacion: '$H_0=-\\ln(2a)$ y $H_{\\rm eq}=-\\tfrac12\\ln(2\\pi\\e\\,a^2/3)$, así que $\\Delta S/k_B=\\tfrac12\\ln(2\\pi\\e/3)-\\ln2\\approx0.1765$, independiente de $a$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un gas tiene recorrido libre medio $\\ell=70$ nm y fluye por un canal de anchura $L=50$ nm. ¿Qué descripción es adecuada?',
    opciones: ['Cinética (ecuación de Boltzmann, DSMC): $\\mathrm{Kn}\\approx1.4$', 'Navier-Stokes, porque $\\mathrm{Kn}\\ll1$', 'Euler ideal sin viscosidad', 'Ecuación de difusión pura'],
    correcta: 0,
    explicacion: '$\\mathrm{Kn}=\\ell/L=1.4$: las moléculas chocan más con las paredes que entre sí y no hay equilibrio local. Las ecuaciones hidrodinámicas requieren $\\mathrm{Kn}\\ll1$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Cerca del equilibrio, en el modelo BGK, $H-H_{\\rm eq}$ decae con el mismo tiempo característico $\\tau$ que $f-f_{\\rm eq}$.',
    correcta: false,
    explicacion: '$H-H_{\\rm eq}\\approx\\tfrac12\\int f_{\\rm eq}\\phi^2$ es cuadrática en la desviación $\\phi\\propto\\e^{-t/\\tau}$, luego decae como $\\e^{-2t/\\tau}$: con tiempo característico $\\tau/2$.'
  }
]);
