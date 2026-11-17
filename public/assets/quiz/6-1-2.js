/* Banco de preguntas — 6.1.2 Derivada covariante y curvatura */
Quiz.registrar('6.1.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué $\\partial_\\mu V^\\nu$ no es, en general, un tensor?',
    opciones: [
      'Porque al transformar aparece un término con segundas derivadas $\\partial^2x\'/\\partial x\\partial x$, que solo se anula en cambios de coordenadas lineales.',
      'Porque $V^\\nu$ no es un vector.',
      'Porque las derivadas parciales no conmutan.',
      'Porque la métrica no es constante.'
    ],
    correcta: 0,
    explicacion: 'La regla del producto produce $\\frac{\\partial x^\\sigma}{\\partial x\'^\\mu}\\frac{\\partial^2x\'^\\nu}{\\partial x^\\sigma\\partial x^\\lambda}V^\\lambda$. Geométricamente, $\\partial V$ compara vectores de espacios tangentes distintos. La conexión $\\Gamma$ corrige exactamente ese término.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la derivada covariante de un covector $\\omega_\\nu$?',
    opciones: ['$\\partial_\\mu\\omega_\\nu-\\Gamma^\\lambda_{\\ \\mu\\nu}\\omega_\\lambda$', '$\\partial_\\mu\\omega_\\nu+\\Gamma^\\lambda_{\\ \\mu\\nu}\\omega_\\lambda$', '$\\partial_\\mu\\omega_\\nu+\\Gamma^\\nu_{\\ \\mu\\lambda}\\omega_\\lambda$', '$\\partial_\\mu\\omega_\\nu$'],
    correcta: 0,
    explicacion: 'Se obtiene exigiendo Leibniz y que sobre el escalar $\\omega_\\nu V^\\nu$ la derivada sea la ordinaria: el término de conexión cambia de signo respecto al de los vectores.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Los símbolos de Christoffel forman un tensor de tipo (1,2).',
    correcta: false,
    explicacion: 'Su ley de transformación tiene un término inhomogéneo con segundas derivadas. Prueba: en el plano son cero en cartesianas y no nulos en polares. Sí es un tensor la diferencia de dos conexiones (por ejemplo, la torsión).'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const n = r.pick([2, 3, 4, 5, 6]);
      return {
        enunciado: '¿Cuántas componentes independientes tiene el tensor de Riemann en dimensión $n=' + n + '$?',
        respuesta: n * n * (n * n - 1) / 12,
        explicacion: '$N=n^2(n^2-1)/12=' + (n * n) + '\\times' + (n * n - 1) + '/12=' + (n * n * (n * n - 1) / 12) + '$. En 2D es 1 (la curvatura de Gauss) y en 4D, 20.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '°', tolerancia: 0.005,
    generar: function (r) {
      const th = r.pick([20, 30, 40, 45, 50, 70]);
      const a = 360 * (1 - Math.cos(th * Math.PI / 180));
      return {
        enunciado: 'Se transporta paralelamente un vector a lo largo del paralelo de colatitud $\\theta_0=' + th + '^\\circ$ de una esfera. ¿Cuántos grados (entre 0 y 360) ha girado al completar la vuelta?',
        respuesta: a,
        explicacion: 'El giro es el área del casquete sobre $R^2$: $2\\pi(1-\\cos\\theta_0)$, es decir $360^\\circ\\times(1-\\cos' + th + '^\\circ)=' + a.toFixed(2) + '^\\circ$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las simetrías que cumple el tensor de Riemann $R_{\\rho\\sigma\\mu\\nu}$ de la conexión de Levi-Civita.',
    opciones: [
      '$R_{\\rho\\sigma\\mu\\nu}=-R_{\\sigma\\rho\\mu\\nu}$',
      '$R_{\\rho\\sigma\\mu\\nu}=-R_{\\rho\\sigma\\nu\\mu}$',
      '$R_{\\rho\\sigma\\mu\\nu}=R_{\\mu\\nu\\rho\\sigma}$',
      '$R_{\\rho\\sigma\\mu\\nu}=R_{\\sigma\\rho\\mu\\nu}$',
      '$R_{\\rho\\sigma\\mu\\nu}+R_{\\rho\\mu\\nu\\sigma}+R_{\\rho\\nu\\sigma\\mu}=0$'
    ],
    correctas: [0, 1, 2, 4],
    explicacion: 'Es antisimétrico en cada par, simétrico bajo el intercambio de pares y cumple la identidad cíclica (primera de Bianchi). La cuarta opción contradice la primera.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para la métrica $\\dd l^2=\\dd r^2+f(r)\\,\\dd\\varphi^2$ con $f(r)=r^4$, escribe $\\Gamma^\\varphi_{\\ r\\varphi}$ en función de $r$.',
    respuesta: '2/r', variables: ['r'], dominio: { r: [0.5, 3] },
    explicacion: '$\\Gamma^\\varphi_{\\ r\\varphi}=\\tfrac12g^{\\varphi\\varphi}\\partial_rg_{\\varphi\\varphi}=\\frac{f\'}{2f}=\\frac{4r^3}{2r^4}=\\frac2r$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Dos partículas en reposo, una encima de la otra, caen libremente hacia la Tierra. Según la ecuación de desviación geodésica, su separación…',
    opciones: ['aumenta (estiramiento radial, $\\ddot\\xi=+2GM\\xi/r^3$)', 'disminuye (compresión, $\\ddot\\xi=-GM\\xi/r^3$)', 'no cambia, porque caen con la misma aceleración', 'oscila'],
    correcta: 0,
    explicacion: 'La de abajo está más cerca y acelera más: la separación radial crece. En la dirección transversal, en cambio, ambas caen hacia el mismo centro y se acercan ($-GM/r^3$).'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm/s²', tolerancia: 0.02,
    generar: function (r) {
      const M = r.pick([5, 10, 20, 30]), d = r.pick([500, 1000, 2000, 5000]);
      const v = 2 * M * 1.32712e20 * 2 / Math.pow(d * 1e3, 3);
      return {
        enunciado: 'Una sonda de $2$ m de largo cae radialmente hacia un agujero negro de $' + M + 'M_\\odot$. ¿Cuál es la diferencia de aceleración entre sus extremos a $r=' + d + '$ km? ($GM_\\odot=1.327\\times10^{20}\\ \\mathrm{m^3/s^2}$)',
        respuesta: v,
        explicacion: '$\\Delta a=2GMh/r^3=2\\times' + M + '\\times1.327\\times10^{20}\\times2/(' + d + '\\times10^3)^3\\approx' + v.toPrecision(3) + '\\ \\mathrm{m/s^2}$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si algún símbolo de Christoffel es distinto de cero en unas coordenadas, el espacio es necesariamente curvo.',
    correcta: false,
    explicacion: 'Los $\\Gamma$ dependen de las coordenadas: el plano en polares tiene $\\Gamma\\neq0$ y es plano. El criterio intrínseco es el tensor de Riemann: $R^\\rho_{\\ \\sigma\\mu\\nu}=0$ en una región si y solo si es plana.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué afirma la identidad de Bianchi contraída?',
    opciones: ['$\\nabla^\\mu\\left(R_{\\mu\\nu}-\\tfrac12Rg_{\\mu\\nu}\\right)=0$', '$\\nabla^\\mu R_{\\mu\\nu}=0$', '$R_{\\mu\\nu}=0$ en el vacío', '$\\nabla_\\mu R=0$'],
    correcta: 0,
    explicacion: 'De $\\nabla_{[\\lambda}R_{\\rho\\sigma]\\mu\\nu}=0$, contrayendo dos veces, $\\nabla^\\mu R_{\\mu\\nu}=\\tfrac12\\nabla_\\nu R$, es decir $\\nabla^\\mu G_{\\mu\\nu}=0$. Es lo que hace compatible $G_{\\mu\\nu}\\propto T_{\\mu\\nu}$ con la conservación de la energía.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para $\\dd l^2=\\dd u^2+G(u)\\dd v^2$ la curvatura es $K=-(\\sqrt G)\'\'/\\sqrt G$. Calcula $K(u)$ para $\\sqrt G=u^2$ (con $u\\gt0$).',
    respuesta: '-2/u^2', variables: ['u'], dominio: { u: [0.5, 3] },
    explicacion: '$(\\sqrt G)\'\'=(u^2)\'\'=2$, luego $K=-2/u^2$: curvatura negativa que crece hacia $u\\to0$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Para una esfera de radio $a$, el escalar de curvatura $R$ vale…',
    opciones: ['$2/a^2$', '$1/a^2$', '$4\\pi a^2$', '$0$'],
    correcta: 0,
    explicacion: 'En 2D, $R=2K$ y $K=1/a^2$. Explícitamente $R_{ab}=g_{ab}/a^2$ y $R=g^{ab}R_{ab}=2/a^2$.'
  }
]);
