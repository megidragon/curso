/* Banco de preguntas — 1.5.1 EDO y teoría de Sturm-Liouville */
Quiz.registrar('1.5.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas ecuaciones diferenciales es <strong>lineal</strong>?',
    opciones: ['$y\'\'+t^2y\'+\\e^ty=\\sin t$', '$y\'\'+\\sin y=0$', '$y\'=y^2+t$', '$y\\,y\'\'+y\'=0$'],
    correcta: 0,
    explicacion: 'Una EDO es lineal si $y$ y sus derivadas aparecen a la primera potencia y sin multiplicarse entre sí; los coeficientes pueden depender de $t$ de cualquier forma. $\\sin y$, $y^2$ e $y\\,y\'\'$ rompen la linealidad (el péndulo es el ejemplo físico típico de no linealidad).'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const R = r.pick([1, 2, 4.7, 10, 22]), C = r.pick([10, 47, 100, 220]);
      const tau = R * 1e3 * C * 1e-6;
      return {
        enunciado: 'Un condensador de $C=' + C + '\\ \\mu\\mathrm F$ se carga a través de una resistencia de $R=' + R + '\\ \\mathrm{k\\Omega}$ con una batería. ¿Cuánto tarda en alcanzar el $99\\,\\%$ de su carga final?',
        respuesta: tau * Math.log(100),
        explicacion: '$q=C\\mathcal E(1-\\e^{-t/RC})$; el $99\\,\\%$ se alcanza cuando $\\e^{-t/RC}=0.01$, es decir $t=RC\\ln100=4.61\\,RC$. Con $RC=' + tau.toPrecision(3) + '$ s, $t\\approx' + (tau * Math.log(100)).toPrecision(3) + '$ s.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si $f(t,y)$ y $\\partial f/\\partial y$ son continuas en todo el plano, dos curvas solución distintas de $y\'=f(t,y)$ nunca pueden cortarse.',
    correcta: true,
    explicacion: 'Es el teorema de existencia y unicidad (Picard-Lindelöf): por cada punto pasa una única solución. Si dos curvas se cortaran, desde el punto de corte habría dos soluciones distintas con la misma condición inicial.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Resuelve $\\ddot x+6\\dot x+9x=0$ con $x(0)=1$, $\\dot x(0)=0$. Escribe $x(t)$.',
    respuesta: '(1+3*t)*exp(-3*t)', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: 'La ecuación característica $r^2+6r+9=(r+3)^2=0$ tiene raíz doble $r=-3$ (amortiguamiento crítico, $\\gamma=\\omega_0=3$). Entonces $x=(c_1+c_2t)\\e^{-3t}$; $x(0)=1$ da $c_1=1$ y $\\dot x(0)=c_2-3=0$ da $c_2=3$: $x=(1+3t)\\e^{-3t}$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un oscilador $m\\ddot x+b\\dot x+kx=0$ tiene $m=1$ kg, $k=4$ N/m y $b=5$ N·s/m. ¿En qué régimen está?',
    opciones: ['Sobreamortiguado', 'Subamortiguado', 'Crítico', 'Sin amortiguamiento'],
    correcta: 0,
    explicacion: '$\\omega_0=\\sqrt{k/m}=2$ rad/s y $\\gamma=b/2m=2.5\\ \\mathrm{s^{-1}}\\gt\\omega_0$: raíces reales $r=-2.5\\pm1.5$, es decir $-1$ y $-4$. No oscila. El crítico sería $b=2\\sqrt{km}=4$ N·s/m.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const L = r.pick([1, 2, 5, 10, 20]), C = r.pick([0.1, 0.22, 0.47, 1, 2.2]);
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * 1e-3 * C * 1e-6));
      return {
        enunciado: 'Un circuito RLC serie tiene $L=' + L + '$ mH y $C=' + C + '\\ \\mu\\mathrm F$. ¿Cuál es su frecuencia de resonancia $f_0$ (en Hz)?',
        respuesta: f0,
        explicacion: '$\\omega_0=1/\\sqrt{LC}$ y $f_0=\\omega_0/2\\pi=1/(2\\pi\\sqrt{LC})\\approx' + f0.toPrecision(4) + '$ Hz. La resistencia no cambia $\\omega_0$; solo determina la anchura del pico ($Q=\\sqrt{L/C}/R$).'
      };
    },
    unidad: 'Hz', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const w0 = r.pick([5, 8, 10, 20, 50]), Q = r.pick([5, 10, 25, 50, 100]);
      return {
        enunciado: 'Un oscilador tiene frecuencia natural $\\omega_0=' + w0 + '$ rad/s y factor de calidad $Q=' + Q + '$. ¿Cuál es la anchura total a media altura $\\Delta\\omega$ de su curva de potencia absorbida?',
        respuesta: w0 / Q,
        explicacion: '$\\Delta\\omega=2\\gamma=\\omega_0/Q=' + w0 + '/' + Q + '=' + (w0 / Q) + '$ rad/s. Cuanto mayor es $Q$, más estrecha (más selectiva) es la resonancia.'
      };
    },
    unidad: 'rad/s', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el régimen estacionario de un oscilador forzado débilmente amortiguado, excitado a una frecuencia $\\omega\\gg\\omega_0$, el desplazamiento respecto de la fuerza está…',
    opciones: ['casi en contrafase (desfase $\\approx180^\\circ$)', 'en fase (desfase $\\approx0$)', 'desfasado exactamente $90^\\circ$', 'desfasado $45^\\circ$'],
    correcta: 0,
    explicacion: '$\\tan\\delta=2\\gamma\\omega/(\\omega_0^2-\\omega^2)$: para $\\omega\\gg\\omega_0$ el denominador es negativo y grande, $\\delta\\to\\pi$. Domina la inercia: $A\\approx f_0/\\omega^2$ y la masa se mueve en sentido opuesto a la fuerza. El desfase de $90^\\circ$ ocurre exactamente en $\\omega=\\omega_0$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para el sistema $\\dot{\\mathbf x}=A\\mathbf x$ con $A=\\begin{pmatrix}-1&3\\\\-3&-1\\end{pmatrix}$, ¿qué afirmaciones son ciertas? Marca todas.',
    opciones: ['Los autovalores son $-1\\pm3\\ii$', 'El origen es un foco estable', 'El origen es una silla', 'Las trayectorias giran con frecuencia angular 3', 'El origen es un centro'],
    correctas: [0, 1, 3],
    explicacion: '$\\tau=-2$, $\\Delta=1+9=10$; $\\lambda^2+2\\lambda+10=0\\Rightarrow\\lambda=-1\\pm3\\ii$. Parte real negativa: espiral que entra (foco estable), girando con $\\beta=3$ rad por unidad de tiempo y encogiéndose como $\\e^{-t}$. Es una silla solo si $\\Delta\\lt0$, y un centro solo si $\\tau=0$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En un problema de Sturm-Liouville regular, la autofunción asociada al tercer autovalor $\\lambda_3$ tiene exactamente dos ceros en el interior del intervalo.',
    correcta: true,
    explicacion: 'Teorema de oscilación: $y_n$ tiene $n-1$ ceros interiores. Para la cuerda, $\\sin(3\\pi x/L)$ se anula en $L/3$ y $2L/3$. Por eso, en el método de disparo, contar nodos indica qué autovalor se está buscando.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const L = r.pick([0.5, 1, 2, 3]), n = r.int(1, 4);
      const lam = Math.pow(n * Math.PI / L, 2);
      return {
        enunciado: 'Calcula el autovalor $\\lambda_' + n + '$ del problema $-y\'\'=\\lambda y$ en $[0,' + L + ']$ con $y(0)=y(' + L + ')=0$.',
        respuesta: lam,
        explicacion: 'Las autofunciones son $\\sin(n\\pi x/L)$ y $\\lambda_n=(n\\pi/L)^2$. Con $n=' + n + '$ y $L=' + L + '$: $\\lambda_' + n + '=(' + n + '\\pi/' + L + ')^2\\approx' + lam.toPrecision(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La ecuación de Legendre $(1-x^2)y\'\'-2xy\'+l(l+1)y=0$ escrita en forma de Sturm-Liouville $-(py\')\'+qy=\\lambda wy$ tiene…',
    opciones: ['$p=1-x^2$, $q=0$, $w=1$, $\\lambda=l(l+1)$', '$p=1$, $q=-2x$, $w=1-x^2$, $\\lambda=l$', '$p=1-x^2$, $q=2x$, $w=x$, $\\lambda=l^2$', '$p=\\e^{-x^2}$, $q=0$, $w=\\e^{-x^2}$, $\\lambda=2l$'],
    correcta: 0,
    explicacion: 'Observa que $\\big((1-x^2)y\'\\big)\'=(1-x^2)y\'\'-2xy\'$: la ecuación ya está en forma autoadjunta con $p=1-x^2$, $w=1$. Por eso los polinomios de Legendre son ortogonales en $[-1,1]$ con peso 1. La última opción corresponde a Hermite.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Usa el factor integrante para resolver $y\'+2y=4$ con $y(0)=0$. Escribe $y(t)$.',
    respuesta: '2*(1-exp(-2*t))', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: '$\\mu=\\e^{2t}$, $(\\e^{2t}y)\'=4\\e^{2t}\\Rightarrow\\e^{2t}y=2\\e^{2t}+C$. Con $y(0)=0$, $C=-2$ y $y=2(1-\\e^{-2t})$: relajación hacia el equilibrio $y=2$ con $\\tau=1/2$.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'Los autovalores de un operador de Sturm-Liouville son reales porque el operador es simétrico (autoadjunto) con las condiciones de contorno adecuadas; si se eligen condiciones de contorno que no anulan el término $[p(uv\'-vu\')]_a^b$, esa garantía se pierde.',
    correcta: true,
    explicacion: 'La demostración usa la identidad de Lagrange: $\\int(v\\mathcal Lu-u\\mathcal Lv)=[p(uv\'-vu\')]_a^b$. Las condiciones de Robin separadas (o periódicas con $p(a)=p(b)$) anulan ese término. Sin él, el operador no es simétrico y puede tener autovalores complejos.'
  }
]);
