/* Banco de preguntas — 1.6.4 Delta de Dirac y funciones de Green */
Quiz.registrar('1.6.4', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([1, 2, 3, -1, -2]), n = r.pick([2, 3, 4]);
      const val = Math.pow(a, n);
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{-\\infty}^{\\infty}\\delta(x' + (a < 0 ? '+' + (-a) : '-' + a) + ')\\,x^{' + n + '}\\,\\dd x$.',
        respuesta: val,
        explicacion: 'Propiedad de filtrado: la delta «elige» el valor del integrando en $x=' + a + '$: $(' + a + ')^{' + n + '}=' + val + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué unidades tiene $\\delta(t)$ si $t$ es un tiempo medido en segundos?',
    opciones: ['$\\mathrm{s^{-1}}$', 'Es adimensional', '$\\mathrm{s}$', 'Depende de la sucesión con que se construya'],
    correcta: 0,
    explicacion: 'Como $\\int\\delta(t)\\,\\dd t=1$ es adimensional y $\\dd t$ se mide en segundos, $\\delta(t)$ se mide en $\\mathrm{s^{-1}}$. Por eso $F(t)=J\\,\\delta(t)$ tiene unidades de fuerza si $J$ es un impulso (N·s).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([2, 3, 4, 5]), b = r.pick([1, 2]);
      const val = Math.cos(b * 1 / a) / a; // ∫δ(a x − 1) cos(b x) dx = cos(b/a)/a
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{-\\infty}^{\\infty}\\delta(' + a + 'x-1)\\cos(' + b + 'x)\\,\\dd x$.',
        respuesta: val,
        explicacion: '$\\delta(' + a + 'x-1)=\\frac1{' + a + '}\\delta(x-\\frac1{' + a + '})$, así que el resultado es $\\frac{1}{' + a + '}\\cos\\frac{' + b + '}{' + a + '}\\approx' + val.toFixed(4) + '$. Olvidar el factor $1/|a|$ es el error típico.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La derivada (en sentido de distribuciones) del escalón de Heaviside $H(x)$ es la delta de Dirac $\\delta(x)$.',
    correcta: true,
    explicacion: 'Cierto: $\\langle H\',\\varphi\\rangle=-\\langle H,\\varphi\'\\rangle=-\\int_0^\\infty\\varphi\'\\,\\dd x=\\varphi(0)$. En general, un salto de altura $s$ produce un término $s\\,\\delta$ en la derivada.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([1, 2, 3]);
      const val = Math.cosh(a) / a; // ∫δ(x²−a²) e^x dx = (e^a+e^{-a})/(2a)
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{-\\infty}^{\\infty}\\delta(x^2-' + (a * a) + ')\\,\\e^{x}\\,\\dd x$.',
        respuesta: val,
        explicacion: 'Ceros $x=\\pm' + a + '$ con $|g\'|=2\\cdot' + a + '$: $\\delta(x^2-' + (a * a) + ')=\\frac{\\delta(x-' + a + ')+\\delta(x+' + a + ')}{' + (2 * a) + '}$. Resultado $\\frac{\\e^{' + a + '}+\\e^{-' + a + '}}{' + (2 * a) + '}=\\frac{\\cosh ' + a + '}{' + a + '}\\approx' + val.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $\\displaystyle\\int_{-\\infty}^{\\infty}\\delta\'(x)\\,\\varphi(x)\\,\\dd x$ para una función de prueba $\\varphi$?',
    opciones: ['$-\\varphi\'(0)$', '$\\varphi\'(0)$', '$\\varphi(0)$', '$0$'],
    correcta: 0,
    explicacion: 'Por definición de derivada de una distribución (integración por partes sin términos de borde): $\\int\\delta\'\\varphi=-\\int\\delta\\varphi\'=-\\varphi\'(0)$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Con el convenio del curso, ¿cuál es la transformada de Fourier de $\\delta(x-a)$?',
    opciones: ['$\\e^{-\\ii ka}$', '$1$', '$2\\pi\\,\\delta(k-a)$', '$\\e^{\\ii ka}/2\\pi$'],
    correcta: 0,
    explicacion: '$\\int\\delta(x-a)\\e^{-\\ii kx}\\dd x=\\e^{-\\ii ka}$: módulo 1 en todas las frecuencias (espectro plano) con una fase lineal. Solo para $a=0$ vale exactamente 1.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué afirmaciones sobre la función de Green $G(t)$ del oscilador amortiguado $\\ddot x+\\gamma\\dot x+\\omega_0^2x=F/m$ son correctas? Marca todas.',
    opciones: ['Es la respuesta a un impulso unitario $\\delta(t)$ con el oscilador en reposo', '$G(t)=0$ para $t\\lt0$ (causalidad)', 'En $t=0^+$ cumple $G=0$ y $\\dot G=1$', 'La respuesta a una fuerza cualquiera es $x(t)=\\int G(t-t\')F(t\')/m\\,\\dd t\'$', 'Con el convenio del curso sus polos en $\\omega$ están en el semiplano inferior'],
    correctas: [0, 1, 2, 3],
    explicacion: 'Con $\\tilde G=1/(\\omega_0^2-\\omega^2+\\ii\\gamma\\omega)$ los polos son $\\frac{\\ii\\gamma}2\\pm\\omega_d$, en el semiplano <em>superior</em>; por eso al cerrar por abajo para $t\\lt0$ se obtiene $G=0$. Con el convenio de la óptica estarían abajo.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la función de Green $G(t)$ (para $t\\gt0$) de $\\ddot x+4x=\\delta(t)$ con el oscilador en reposo antes del golpe.',
    respuesta: 'sin(2*t)/2', variables: ['t'], dominio: { t: [0, 4] },
    explicacion: 'Sin amortiguamiento, $\\omega_0=2$: $G=\\frac{\\sin\\omega_0t}{\\omega_0}=\\frac{\\sin2t}{2}$, que cumple $G(0^+)=0$ y $\\dot G(0^+)=1$ (el golpe da velocidad unidad).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const T = r.pick([50, 100, 200]), F = r.pick([1, 2, 5]), xp = r.pick([0.2, 0.25, 0.4, 0.5]);
      const val = F * xp * (1 - xp) / T * 1000;
      return {
        enunciado: 'Una cuerda de $L=1.0$ m con tensión $T=' + T + '$ N, fija en los extremos, soporta una fuerza puntual $F=' + F + '$ N en $x\'=' + xp + '$ m. ¿Cuánto desciende la cuerda bajo la carga, en mm?',
        respuesta: val, unidad: 'mm',
        explicacion: 'Con $G=\\frac{x_\\lt(L-x_\\gt)}{TL}$: $u(x\')=\\frac{F\\,x\'(L-x\')}{TL}=\\frac{' + F + '\\cdot' + xp + '\\cdot' + (1 - xp).toFixed(2) + '}{' + T + '}$ m $\\approx' + val.toFixed(3) + '$ mm.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Para una carga $q$ frente a una esfera conductora a tierra, la carga inducida total en la esfera es siempre $-q$, igual que con un plano infinito.',
    correcta: false,
    explicacion: 'Falso: la carga inducida es la de la imagen, $q\'=-qR/d$, de módulo menor que $q$. Parte de las líneas de campo de $q$ escapan al infinito sin terminar en la esfera. Solo con el plano infinito (o $d\\to R$) se induce $-q$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const qn = r.pick([1, 2, 5]), dcm = r.pick([5, 10, 20]);
      const k = 8.9875517923e9, d = dcm / 100, q = qn * 1e-9, F = k * q * q / (4 * d * d);
      return {
        enunciado: 'Una carga $q=' + qn + '$ nC está a $d=' + dcm + '$ cm de un plano conductor muy grande a tierra. ¿Qué fuerza atractiva sufre? Da el resultado en $\\mu$N.',
        respuesta: F * 1e6, unidad: 'µN',
        explicacion: 'Es la fuerza de Coulomb con la imagen $-q$, situada a $2d$: $F=\\frac{q^2}{4\\pi\\varepsilon_0(2d)^2}=8.99\\times10^9\\frac{(' + qn + '\\times10^{-9})^2}{(' + (2 * d).toFixed(2) + ')^2}\\approx' + (F * 1e6).toFixed(4) + '\\ \\mu$N. No es $q^2/(4\\pi\\varepsilon_0d^2)$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es la función de Green $G$ de $-\\nabla^2G=\\delta^3(\\mathbf r-\\mathbf r\')$ en todo el espacio con $G\\to0$ en el infinito?',
    opciones: ['$\\dfrac{1}{4\\pi|\\mathbf r-\\mathbf r\'|}$', '$\\dfrac{1}{|\\mathbf r-\\mathbf r\'|}$', '$-\\dfrac{1}{2\\pi}\\ln|\\mathbf r-\\mathbf r\'|$', '$\\dfrac{\\e^{-|\\mathbf r-\\mathbf r\'|}}{4\\pi|\\mathbf r-\\mathbf r\'|}$'],
    correcta: 0,
    explicacion: 'De $\\nabla^2\\frac1r=-4\\pi\\delta^3$ se sigue $G=\\frac{1}{4\\pi r}$, que da la ley de Coulomb $\\Phi=\\frac{1}{4\\pi\\varepsilon_0}\\int\\frac{\\rho\\,\\dd^3r\'}{|\\mathbf r-\\mathbf r\'|}$. El logaritmo es la Green en 2D y la exponencial la de $-\\nabla^2+1$ (Yukawa).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const F0 = r.pick([5, 10, 20]), k = r.pick([200, 400, 500, 1000]);
      const val = 2 * F0 / k;
      return {
        enunciado: 'Sobre un oscilador sin amortiguamiento en reposo ($k=' + k + '$ N/m) se aplica de golpe en $t=0$ una fuerza constante $F_0=' + F0 + '$ N. ¿Cuál es su desplazamiento máximo?',
        respuesta: val, unidad: 'm',
        explicacion: 'Con $G=\\sin(\\omega_0t)/\\omega_0$: $x=\\frac{F_0}{k}(1-\\cos\\omega_0t)$, cuyo máximo es $2F_0/k=' + val.toFixed(4) + '$ m, el doble de la deflexión estática.'
      };
    }
  }
]);
