/* Banco de preguntas — 1.5.4 Funciones especiales */
Quiz.registrar('1.5.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué en la ecuación de Legendre $(1-x^2)y\'\'-2xy\'+\\lambda y=0$ el parámetro debe valer $\\lambda=l(l+1)$ con $l$ entero?',
    opciones: ['Porque solo así la serie de potencias se corta y la solución es finita en $x=\\pm1$ ($\\theta=0,\\pi$)', 'Porque $\\lambda$ debe ser positivo', 'Porque la ecuación es de segundo orden', 'Porque los polinomios deben ser pares'],
    correcta: 0,
    explicacion: 'La recurrencia $a_{k+2}=\\frac{k(k+1)-\\lambda}{(k+2)(k+1)}a_k$ tiende a $a_{k+2}/a_k\\to1$ y la serie diverge en $x=\\pm1$. Solo si un coeficiente se anula ($\\lambda=l(l+1)$) la serie se corta y queda un polinomio acotado: la regularidad cuantiza.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const l = r.int(0, 9);
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{-1}^{1}P_{' + l + '}(x)^2\\,\\dd x$.',
        respuesta: 2 / (2 * l + 1),
        explicacion: 'La norma de los polinomios de Legendre es $\\int_{-1}^1P_l^2\\,\\dd x=\\frac{2}{2l+1}=\\frac{2}{' + (2 * l + 1) + '}\\approx' + (2 / (2 * l + 1)).toFixed(4) + '$. Se deduce elevando al cuadrado la función generatriz.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const x = r.pick([-0.8, -0.5, -0.3, 0.2, 0.4, 0.5, 0.7, 0.9]);
      const v = 0.5 * (5 * x * x * x - 3 * x);
      return {
        enunciado: 'Calcula $P_3(' + x + ')$, sabiendo que $P_3(x)=\\tfrac12(5x^3-3x)$ (o con la recurrencia de Bonnet).',
        respuesta: Math.abs(v) < 1e-12 ? 0 : v,
        explicacion: '$P_3(' + x + ')=\\tfrac12(5\\cdot(' + x + ')^3-3\\cdot(' + x + '))\\approx' + v.toFixed(5) + '$.'
      };
    },
    tolerancia: 0.003, tolAbs: 0.0005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Las frecuencias de los modos de un tambor circular ideal son múltiplos enteros de la frecuencia fundamental.',
    correcta: false,
    explicacion: 'Son proporcionales a los ceros de las funciones de Bessel: $f_{nk}/f_{01}=j_{nk}/j_{01}=1,\\ 1.593,\\ 2.136,\\ 2.295,\\ldots$, que no son enteros. El tambor es inarmónico; la cuerda (senos) sí es armónica.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(0, 6), hw = r.pick([0.1, 0.2, 0.25, 0.5]);
      return {
        enunciado: 'Un oscilador armónico cuántico tiene $\\hbar\\omega=' + hw + '$ eV. ¿Cuál es la energía del nivel $n=' + n + '$?',
        respuesta: hw * (n + 0.5),
        explicacion: '$E_n=\\hbar\\omega(n+\\tfrac12)=' + hw + '\\times' + (n + 0.5) + '=' + (hw * (n + 0.5)).toFixed(4) + '$ eV. Incluso el fundamental tiene energía $\\hbar\\omega/2$ (energía del punto cero).'
      };
    },
    unidad: 'eV', tolerancia: 0.005
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con la recurrencia $H_{n+1}=2xH_n-2nH_{n-1}$ y $H_2=4x^2-2$, $H_3=8x^3-12x$, calcula $H_4(x)$.',
    respuesta: '16*x^4-48*x^2+12', variables: ['x'], dominio: { x: [-1.5, 1.5] },
    explicacion: '$H_4=2xH_3-6H_2=16x^4-24x^2-24x^2+12=16x^4-48x^2+12$. Es par, como $\\psi_4$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(1, 6);
      return {
        enunciado: '¿Cuál es la energía del nivel $n=' + n + '$ del átomo de hidrógeno (en eV, sin corrección de masa reducida)?',
        respuesta: -13.6057 / (n * n),
        explicacion: '$E_n=-13.606\\ \\mathrm{eV}/n^2=-13.606/' + (n * n) + '\\approx' + (-13.6057 / (n * n)).toFixed(4) + '$ eV. La cuantización sale de exigir que la serie de Laguerre se corte (función radial normalizable).'
      };
    },
    unidad: 'eV', tolerancia: 0.003
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre los armónicos esféricos $Y_l^m(\\theta,\\varphi)$, ¿qué afirmaciones son ciertas? Marca todas.',
    opciones: ['Para cada $l$ hay $2l+1$ valores de $m$', 'Son autofunciones de $\\hat L^2$ con autovalor $\\hbar^2l(l+1)$', 'Su paridad es $(-1)^l$', 'Para cada $l$ hay $l$ valores de $m$', 'Solo dependen de $\\theta$'],
    correctas: [0, 1, 2],
    explicacion: '$m=-l,\\ldots,l$ da $2l+1$ armónicos; $\\hat L^2Y_l^m=\\hbar^2l(l+1)Y_l^m$ y $\\hat L_zY_l^m=\\hbar mY_l^m$; bajo inversión $\\mathbf r\\to-\\mathbf r$ cambian por $(-1)^l$. Dependen de $\\varphi$ a través de $\\e^{\\ii m\\varphi}$ (salvo $m=0$).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El modo $(n,k)=(2,3)$ de un tambor circular tiene…',
    opciones: ['2 diámetros nodales y 2 circunferencias nodales interiores', '3 diámetros nodales y 2 circunferencias nodales', '2 diámetros nodales y 3 circunferencias nodales interiores', '5 líneas nodales radiales'],
    correcta: 0,
    explicacion: '$u=J_2(j_{23}r/a)\\cos2\\varphi$: $\\cos2\\varphi$ se anula en 2 diámetros; $J_2(j_{23}r/a)$ se anula en $r/a=j_{21}/j_{23}$ y $j_{22}/j_{23}$, es decir $k-1=2$ circunferencias interiores (más el borde).'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Los polinomios de Hermite son ortogonales en $(-\\infty,\\infty)$ con peso 1, es decir, $\\int H_nH_m\\,\\dd x=0$ si $n\\neq m$.',
    correcta: false,
    explicacion: 'Sin peso la integral ni siquiera converge. Son ortogonales con peso $\\e^{-x^2}$: $\\int H_nH_m\\e^{-x^2}\\dd x=\\sqrt\\pi\\,2^nn!\\,\\delta_{nm}$. Por eso las funciones de onda $\\psi_n\\propto H_n\\e^{-x^2/2}$ son ortogonales con peso 1.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Una esfera de radio $R$ tiene en su superficie el potencial $V_0\\cos^2\\theta$ y no hay cargas dentro. ¿Cuánto vale el potencial en su centro, en unidades de $V_0$?',
    respuesta: '1/3', tolerancia: 0.003,
    explicacion: '$\\cos^2\\theta=\\tfrac13P_0+\\tfrac23P_2(\\cos\\theta)$. Dentro, $\\phi=V_0[\\tfrac13+\\tfrac23(r/R)^2P_2]$; en el centro solo queda $V_0/3$, que es también la media de $\\cos^2\\theta$ sobre la esfera (valor medio).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el desarrollo $\\frac1{|\\mathbf r-\\mathbf r\'|}=\\sum_l\\frac{r\'^l}{r^{l+1}}P_l(\\cos\\gamma)$ (válido para $r\'\\lt r$), el término $l=1$ corresponde a…',
    opciones: ['un dipolo, que decae como $1/r^2$', 'un monopolo, que decae como $1/r$', 'un cuadrupolo, que decae como $1/r^3$', 'un término constante'],
    correcta: 0,
    explicacion: 'El término $l$ decae como $r^{-(l+1)}$: $l=0$ es el monopolo ($1/r$), $l=1$ el dipolo ($\\cos\\gamma/r^2$), $l=2$ el cuadrupolo ($P_2/r^3$). Es la base del desarrollo multipolar.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'En el estado fundamental del oscilador cuántico, $|\\psi_0|^2\\propto\\e^{-\\xi^2}$. ¿Qué probabilidad hay de encontrar la partícula fuera de la región clásicamente permitida $|\\xi|\\le1$?',
    respuesta: 0.157299, tolerancia: 0.005,
    explicacion: '$P=\\frac{2}{\\sqrt\\pi}\\int_1^\\infty\\e^{-\\xi^2}\\dd\\xi=\\operatorname{erfc}(1)\\approx0.157$. Casi un 16 % de probabilidad de estar en la región prohibida clásicamente: efecto túnel.'
  }
]);
