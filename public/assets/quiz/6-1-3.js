/* Banco de preguntas — 6.1.3 Ecuaciones de campo de Einstein */
Quiz.registrar('6.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué la ecuación de campo no puede ser $R_{\\mu\\nu}=\\kappa T_{\\mu\\nu}$?',
    opciones: [
      'Porque $\\nabla^\\mu R_{\\mu\\nu}=\\tfrac12\\nabla_\\nu R\\neq0$ en general, y con $\\nabla^\\mu T_{\\mu\\nu}=0$ obligaría a que la traza $T$ fuese constante en todo el universo.',
      'Porque $R_{\\mu\\nu}$ no es simétrico.',
      'Porque $R_{\\mu\\nu}$ contiene derivadas terceras de la métrica.',
      'Porque en el vacío daría $R_{\\mu\\nu}\\neq0$.'
    ],
    correcta: 0,
    explicacion: 'La identidad de Bianchi contraída da $\\nabla^\\mu R_{\\mu\\nu}=\\tfrac12\\nabla_\\nu R$. Con $R_{\\mu\\nu}=\\kappa T_{\\mu\\nu}$ y $\\nabla T=0$ saldría $\\nabla_\\nu T=0$. La combinación $G_{\\mu\\nu}=R_{\\mu\\nu}-\\tfrac12Rg_{\\mu\\nu}$ tiene divergencia nula idénticamente.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'La constante de acoplamiento de las ecuaciones de Einstein $G_{\\mu\\nu}=\\kappa T_{\\mu\\nu}$ vale…',
    opciones: ['$8\\pi G/c^4$', '$4\\pi G/c^2$', '$8\\pi G/c^2$', '$G/c^4$'],
    correcta: 0,
    explicacion: 'Del límite newtoniano, $R_{00}=\\nabla^2\\Phi/c^2=\\tfrac12\\kappa\\rho c^2$; para recuperar $\\nabla^2\\Phi=4\\pi G\\rho$ hace falta $\\kappa=8\\pi G/c^4\\approx2.08\\times10^{-43}\\ \\mathrm{s^2/(kg\\,m)}$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En el vacío ($T_{\\mu\\nu}=0$, $\\Lambda=0$) las ecuaciones de Einstein implican que el tensor de Riemann es cero.',
    correcta: false,
    explicacion: 'Implican $R_{\\mu\\nu}=0$, pero la parte de Weyl del Riemann puede ser no nula: fuera del Sol hay fuerzas de marea, y las ondas gravitacionales se propagan por el vacío.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: '″', tolerancia: 0.01,
    generar: function (r) {
      const k = r.pick([1, 1.5, 2, 3, 4, 5, 10]);
      const a = 1.7512 / k;
      return {
        enunciado: 'La luz de una estrella pasa a $b=' + k + 'R_\\odot$ del centro del Sol. Sabiendo que para el rayo rasante la desviación es $1.751\'\'$, ¿cuál es la desviación en segundos de arco?',
        respuesta: a,
        explicacion: '$\\alpha=4GM/(bc^2)\\propto1/b$: $1.751\'\'/' + k + '=' + a.toFixed(3) + '\'\'$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca los fluidos perfectos cuyo tensor energía-momento tiene traza nula o es igual en todos los sistemas inerciales.',
    opciones: ['Radiación ($p=\\rho c^2/3$): traza nula', 'Vacío ($p=-\\rho c^2$): igual en todos los sistemas', 'Polvo ($p=0$): traza nula', 'Fluido rígido ($p=\\rho c^2$): igual en todos los sistemas'],
    correctas: [0, 1],
    explicacion: 'La traza es $\\rho c^2-3p$: se anula para la radiación. Para el vacío $T^{\\mu\\nu}=\\rho c^2g^{\\mu\\nu}$, invariante Lorentz. El polvo tiene traza $\\rho c^2$ y el fluido rígido sí depende del sistema.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un fluido perfecto con $w=p/(\\rho c^2)$ se mueve con $\\beta=b$. Escribe $T^{00}/(\\rho c^2)$ en función de $b$ y $w$.',
    respuesta: '(1+w)/(1-b^2)-w', variables: ['b', 'w'], dominio: { b: [0, 0.9], w: [-0.9, 1] },
    explicacion: '$T^{00}=(\\rho+p/c^2)(u^0)^2-p\\,g^{00}=(\\rho c^2+p)\\gamma^2-p$. Dividiendo por $\\rho c^2$: $(1+w)\\gamma^2-w$. Para $w=-1$ (vacío) no depende de $b$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'M☉', tolerancia: 0.01,
    generar: function (r) {
      const R = r.pick([8, 9, 10, 11, 12, 13, 15]);
      const M = 4 * R / (9 * 1.4766);
      return {
        enunciado: 'Según el límite de Buchdahl, ¿cuál es la masa máxima de una estrella estática de radio $R=' + R + '$ km? ($GM_\\odot/c^2=1.4766$ km)',
        respuesta: M,
        explicacion: '$2GM/(Rc^2)\\lt8/9\\Rightarrow M\\lt\\frac{4R}{9}\\frac{c^2}{G}=\\frac{4\\times' + R + '}{9\\times1.4766}M_\\odot=' + M.toFixed(2) + 'M_\\odot$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la métrica de campo débil $\\dd s^2=(1+2\\Phi/c^2)c^2\\dd t^2-(1-2\\Phi/c^2)\\dd\\mathbf{x}^2$, ¿qué parte determina el movimiento de los cuerpos lentos y cuál la desviación de la luz?',
    opciones: ['Los lentos solo $g_{00}$; la luz, $g_{00}$ y $g_{ij}$ a partes iguales', 'Ambos solo $g_{00}$', 'Los lentos $g_{ij}$; la luz $g_{00}$', 'Ambos solo $g_{ij}$'],
    correcta: 0,
    explicacion: 'Para $v\\ll c$ el término $g_{ij}\\dot x^i\\dot x^j$ es de orden $v^2/c^2$ respecto a $g_{00}$. Para la luz ambos términos son comparables y cada uno aporta la mitad de $4GM/(bc^2)$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En relatividad general, la presión de un fluido contribuye a la atracción gravitatoria (la fuente efectiva de $R_{00}$ es proporcional a $\\rho c^2+3p$).',
    correcta: true,
    explicacion: 'De la forma con traza invertida, $R_{00}=\\kappa(T_{00}-\\tfrac12Tg_{00})=\\tfrac\\kappa2(\\rho c^2+3p)$. Por eso las estrellas compactas tienen masa máxima y el vacío con $p=-\\rho c^2$ produce repulsión.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const C = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]);
      const s = Math.sqrt(1 - C), v = (1 - s) / (3 * s - 1);
      return {
        enunciado: 'Para una estrella de densidad uniforme con compacidad $r_s/R=' + C + '$, calcula $p_c/(\\rho c^2)$ según la solución de Schwarzschild interior.',
        respuesta: v,
        explicacion: '$p_c/(\\rho c^2)=\\frac{1-\\sqrt{1-r_s/R}}{3\\sqrt{1-r_s/R}-1}$ con $\\sqrt{1-' + C + '}=' + s.toFixed(4) + '$: resultado $' + v.toFixed(4) + '$. La newtoniana sería $r_s/(4R)=' + (C / 4).toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Al variar la acción de Einstein-Hilbert, ¿qué ocurre con el término $\\sqrt{-g}\\,g^{\\mu\\nu}\\delta R_{\\mu\\nu}$?',
    opciones: ['Es una divergencia total (identidad de Palatini) y no contribuye a las ecuaciones', 'Da el término $-\\tfrac12Rg_{\\mu\\nu}$', 'Da la constante cosmológica', 'Da el tensor energía-momento'],
    correcta: 0,
    explicacion: '$g^{\\mu\\nu}\\delta R_{\\mu\\nu}=\\nabla_\\sigma(g^{\\mu\\nu}\\delta\\Gamma^\\sigma_{\\ \\mu\\nu}-g^{\\mu\\sigma}\\delta\\Gamma^\\lambda_{\\ \\lambda\\mu})$. El término $-\\tfrac12Rg_{\\mu\\nu}$ viene de $\\delta\\sqrt{-g}=-\\tfrac12\\sqrt{-g}g_{\\mu\\nu}\\delta g^{\\mu\\nu}$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la traza $T^\\mu_{\\ \\mu}$ del tensor de un fluido perfecto dividida por $\\rho c^2$, en función de $w=p/(\\rho c^2)$.',
    respuesta: '1-3*w', variables: ['w'], dominio: { w: [-1, 1] },
    explicacion: '$T=(\\rho+p/c^2)\\,u_\\mu u^\\mu-p\\,\\delta^\\mu_\\mu=\\rho c^2+p-4p=\\rho c^2-3p$, es decir $1-3w$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'rad', tolerancia: 0.01,
    generar: function (r) {
      const M = r.pick([0.6, 1.0, 1.4, 2.0]), R = r.pick([3000, 6000, 10000]);
      const a = 4 * M * 1476.6 / (R * 1000);
      return {
        enunciado: '¿Qué ángulo (en radianes) desvía la luz rasante a una enana blanca de $' + M + 'M_\\odot$ y radio $' + R + '$ km? ($GM_\\odot/c^2=1476.6$ m)',
        respuesta: a,
        explicacion: '$\\alpha=4GM/(Rc^2)=4\\times' + M + '\\times1476.6/(' + R + '\\times10^3)=' + a.toExponential(3) + '$ rad.'
      };
    }
  }
]);
