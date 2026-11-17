/* Banco de preguntas — 5.3.4 Perturbaciones dependientes del tiempo, regla de oro y dispersión */
Quiz.registrar('5.3.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'A primer orden, la amplitud de transición $c_f(t)$ es proporcional a…',
    opciones: ['la transformada de Fourier de $H\'_{fi}(t)$ evaluada en la frecuencia de Bohr $\\omega_{fi}$', 'el valor medio $\\mel{i}{H\'}{i}$', 'la diferencia de energías $E_f-E_i$', 'la integral de $|H\'_{fi}|^2$'],
    correcta: 0,
    explicacion: '$c_f=-\\frac\\ii\\hbar\\int_0^tH\'_{fi}(t\')\\e^{\\ii\\omega_{fi}t\'}\\dd t\'$: solo las componentes de frecuencia $\\omega_{fi}$ de la perturbación provocan la transición $i\\to f$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const t = r.pick([0.2, 0.5, 1, 2, 5, 10]);
      return {
        enunciado: 'Una perturbación constante actúa durante $t=' + t + '\\ \\mu\\mathrm s$. ¿A qué desintonía $\\Delta/2\\pi$ (en MHz) se anula por primera vez la probabilidad de transición a primer orden?',
        respuesta: 1 / t,
        explicacion: '$P\\propto\\sin^2(\\Delta t/2)/\\Delta^2$ se anula en $\\Delta t=2\\pi$, es decir $\\Delta/2\\pi=1/t=' + (1 / t) + '\\ \\mathrm{MHz}$.'
      };
    },
    unidad: 'MHz', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Según la regla de oro de Fermi, la probabilidad total de transición hacia un continuo crece linealmente con el tiempo (mientras sea pequeña).',
    correcta: true,
    explicacion: 'El pico de $\\sin^2(\\Delta t/2)/(\\Delta/2)^2$ crece como $t^2$ y se estrecha como $1/t$: su área crece como $2\\pi t$, lo que da un ritmo constante $\\Gamma=\\frac{2\\pi}{\\hbar}|V_{fi}|^2\\rho$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const V = r.pick([1, 2, 5, 10]), rho = r.pick([1, 2, 5]);
      // V en μeV, rho en estados/μeV → Γ en s^-1
      const hbar = 6.582119569e-16; // eV s
      const G = 2 * Math.PI / hbar * Math.pow(V * 1e-6, 2) * rho * 1e6;
      return {
        enunciado: 'Un nivel se acopla con elemento de matriz $|V_{fi}|=' + V + '\\ \\mu\\mathrm{eV}$ a un continuo de densidad $\\rho=' + rho + '$ estados por $\\mu\\mathrm{eV}$. Calcula el ritmo de transición $\\Gamma$ en $\\mathrm{s^{-1}}$ ($\\hbar=6.582\\times10^{-16}\\ \\mathrm{eV\\,s}$).',
        respuesta: G,
        explicacion: '$\\Gamma=\\frac{2\\pi}{\\hbar}|V|^2\\rho=\\frac{2\\pi}{6.582\\times10^{-16}}\\times(' + V + '\\times10^{-6})^2\\times' + rho + '\\times10^{6}=' + G.toExponential(3) + '\\ \\mathrm{s^{-1}}$.'
      };
    },
    unidad: 's⁻¹', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la aproximación de Born, la amplitud de dispersión de un potencial $V(\\mathbf r)$ es proporcional a…',
    opciones: ['$\\tilde V(\\mathbf q)$, la transformada de Fourier del potencial en la transferencia de momento', '$V$ evaluado en el parámetro de impacto', '$|\\tilde V(\\mathbf q)|^2$', 'la integral de $V$ a lo largo de la trayectoria clásica'],
    correcta: 0,
    explicacion: '$f_B=-\\frac{m}{2\\pi\\hbar^2}\\int\\e^{-\\ii\\mathbf q\\cdot\\mathbf r}V\\,\\dd^3r$; la sección eficaz es $|f_B|^2\\propto|\\tilde V|^2$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const E = r.pick([4, 5, 6, 7.7]), Z = r.pick([79, 47, 29]), th = r.pick([60, 90, 120, 150]);
      const D = 2 * Z * 1.44 / (4 * E), s = D * D / Math.pow(Math.sin(th * Math.PI / 360), 4) / 100;
      return {
        enunciado: 'Partículas alfa de $' + E + '\\ \\mathrm{MeV}$ inciden sobre núcleos con $Z=' + Z + '$. Calcula $\\dd\\sigma/\\dd\\Omega$ a $' + th + '^\\circ$ en b/sr ($e^2/4\\pi\\varepsilon_0=1.44\\ \\mathrm{MeV\\,fm}$, $1\\ \\mathrm b=100\\ \\mathrm{fm^2}$).',
        respuesta: s,
        explicacion: '$\\frac{2Ze^2}{4\\pi\\varepsilon_0\\,4E}=' + D.toFixed(3) + '\\ \\mathrm{fm}$ y $\\frac{\\dd\\sigma}{\\dd\\Omega}=\\frac{(' + D.toFixed(3) + ')^2}{\\sin^4(' + (th / 2) + '^\\circ)}\\ \\mathrm{fm^2}=' + s.toFixed(3) + '\\ \\mathrm{b/sr}$.'
      };
    },
    unidad: 'b/sr', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre el desarrollo en ondas parciales son correctas?',
    opciones: ['$\\sigma=\\frac{4\\pi}{k^2}\\sum(2\\ell+1)\\sin^2\\delta_\\ell$', 'La contribución de cada onda está acotada por $4\\pi(2\\ell+1)/k^2$', 'A baja energía dominan las ondas con $\\ell$ grande', 'El teorema óptico relaciona $\\sigma$ con $\\operatorname{Im}f(0)$'],
    correctas: [0, 1, 3],
    explicacion: 'A baja energía ($ka\\ll1$) solo la onda $s$ se dispersa: la barrera centrífuga aleja las demás del potencial. El resto son resultados del apartado 2.5.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([0.5, 1, 1.5, 2, 3]);
      return {
        enunciado: 'Partículas muy lentas ($ka\\to0$) se dispersan en una esfera dura de radio $a=' + a + '\\ \\mathrm{fm}$. ¿Sección eficaz total en $\\mathrm{fm^2}$?',
        respuesta: 4 * Math.PI * a * a,
        explicacion: '$\\delta_0=-ka$, $a_s=a$, $\\sigma=4\\pi a^2=' + (4 * Math.PI * a * a).toFixed(3) + '\\ \\mathrm{fm^2}$: cuatro veces la sección geométrica.'
      };
    },
    unidad: 'fm²', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la aproximación de Born, un potencial atractivo y otro repulsivo de la misma forma y misma intensidad dan la misma sección eficaz diferencial.',
    correcta: true,
    explicacion: '$f_B$ es lineal en $V$, así que cambiar $V\\to-V$ solo cambia el signo de $f_B$ y $|f_B|^2$ no cambia. La solución exacta (con los desfases) sí los distingue.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Con $\\hbar=m=1$, la amplitud de Born del potencial de Yukawa $V=\\beta\\e^{-\\mu r}/r$ con $\\beta=1$ es $f_B=-2/(\\mu^2+q^2)$. Escribe la sección eficaz diferencial para $\\mu=1$ en función de $q$.',
    respuesta: '4/(1+q^2)^2', variables: ['q'], dominio: { q: [0, 3] },
    explicacion: '$\\frac{\\dd\\sigma}{\\dd\\Omega}=|f_B|^2=\\frac{4}{(1+q^2)^2}$, con $q=2k\\sin(\\theta/2)$. Para $q\\gg\\mu$ se reduce a $4/q^4$, la forma de Rutherford.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const x = r.pick([0.8, 1.0, 1.2, 1.4, 1.8, 2.0]);
      const as = 1 - Math.tan(x) / x;
      return {
        enunciado: 'Un pozo esférico tiene $K_0a=' + x + '$. Calcula la longitud de dispersión $a_s/a=1-\\tan(K_0a)/(K_0a)$.',
        respuesta: as,
        explicacion: '$a_s/a=1-\\tan(' + x + ')/' + x + '=' + as.toFixed(4) + '$. ' + (x < Math.PI / 2 ? 'Antes de que aparezca el primer estado ligado ($K_0a\\lt\\pi/2$) es negativa.' : 'Pasado $K_0a=\\pi/2$ ya hay un estado ligado y $a_s$ es positiva.')
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un nivel discreto se acopla a un conjunto de niveles <em>equiespaciados</em> $\\delta$ (un cuasicontinuo). ¿Qué ocurre en $t\\approx2\\pi\\hbar/\\delta$?',
    opciones: ['La población inicial reaparece parcialmente (recurrencia): el continuo era discreto', 'La desintegración se acelera bruscamente', 'Se alcanza el equilibrio térmico', 'Nada: la exponencial sigue indefinidamente'],
    correcta: 0,
    explicacion: 'Todas las fases $E_kt/\\hbar$ de niveles equiespaciados vuelven a alinearse cuando $\\delta t/\\hbar=2\\pi$. La regla de oro requiere tiempos mucho menores que este tiempo de recurrencia (Lab 2).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'En resonancia, un sistema de dos niveles con frecuencia de Rabi $\\Omega$ tiene $P(t)=\\sin^2(\\Omega t/2)$. ¿Qué probabilidad predice la teoría de primer orden para $\\Omega t=1$?',
    respuesta: 0.25, tolerancia: 0.002,
    explicacion: 'Primer orden: $(\\Omega t/2)^2=0.25$, frente al exacto $\\sin^2(0.5)=0.2298$ (error del $9\\,\\%$).'
  }
]);
