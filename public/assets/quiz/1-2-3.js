/* Banco de preguntas — 1.2.3 Cálculo diferencial multivariable */
Quiz.registrar('1.2.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Para $f(x,y)=x^3y^2$, ¿cuánto vale $\\partial f/\\partial y$?',
    opciones: ['$2x^3y$', '$3x^2y^2$', '$6x^2y$', '$x^3y^2\\ln y$'],
    correcta: 0,
    explicacion: 'Se deriva respecto de $y$ tratando $x$ como una constante: $\\partial_y(x^3y^2)=x^3\\cdot2y$. La opción $3x^2y^2$ es $\\partial f/\\partial x$ y $6x^2y$ es la derivada cruzada $f_{xy}$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4), x = r.int(-3, 3) || 1, y = r.int(-3, 3) || 2;
      const gx = 2 * a * x, gy = 2 * b * y;
      return {
        enunciado: 'Calcula el módulo del gradiente de $f(x,y)=' + (a === 1 ? '' : a) + 'x^2+' + (b === 1 ? '' : b) + 'y^2$ en el punto $(' + x + ',\\,' + y + ')$.',
        respuesta: Math.hypot(gx, gy),
        explicacion: '$\\nabla f=(2\\cdot' + a + 'x,\\ 2\\cdot' + b + 'y)=(' + gx + ',\\ ' + gy + ')$, de modo que $\\lVert\\nabla f\\rVert=\\sqrt{' + (gx * gx) + '+' + (gy * gy) + '}\\approx' + Math.hypot(gx, gy).toFixed(3) + '$. Es la pendiente máxima de $f$ en ese punto.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const x = r.int(1, 3), y = r.int(1, 3), ang = r.pick([0, 30, 45, 60, 90, 120, 135, 180]);
      const th = ang * Math.PI / 180, gx = 2 * x * y, gy = x * x;
      let D = gx * Math.cos(th) + gy * Math.sin(th);
      if (Math.abs(D) < 1e-9) D = 0; // p. ej. (2,1) a 135°: evita un residuo de 4e-16 que rechazaría «0»
      return {
        enunciado: 'Sea $f(x,y)=x^2y$. Calcula la derivada direccional de $f$ en el punto $(' + x + ',\\,' + y + ')$ en la dirección del vector unitario que forma un ángulo de $' + ang + '^\\circ$ con el eje $+x$.',
        respuesta: D,
        explicacion: '$\\nabla f=(2xy,\\ x^2)=(' + gx + ',\\ ' + gy + ')$ y $\\hat{\\mathbf u}=(\\cos' + ang + '^\\circ,\\ \\sin' + ang + '^\\circ)$. Entonces $D_{\\hat{\\mathbf u}}f=\\nabla f\\cdot\\hat{\\mathbf u}=' + gx + '\\cos' + ang + '^\\circ+' + gy + '\\sin' + ang + '^\\circ\\approx' + D.toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si en un punto existen las dos derivadas parciales $f_x$ y $f_y$, entonces $f$ es diferenciable (y, en particular, continua) en ese punto.',
    correcta: false,
    explicacion: 'Falso. $f=xy/(x^2+y^2)$ con $f(0,0)=0$ tiene $f_x(0,0)=f_y(0,0)=0$, pero vale $1/2$ sobre la diagonal $y=x$: ni siquiera es continua en el origen. Lo que sí garantiza la diferenciabilidad es que las parciales existan y sean <em>continuas</em> en un entorno.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En cada punto donde $\\nabla f\\neq\\mathbf 0$, el gradiente es perpendicular a la curva de nivel de $f$ que pasa por ese punto.',
    correcta: true,
    explicacion: 'Si $\\mathbf r(t)$ recorre la curva de nivel, $f(\\mathbf r(t))=c$ y, por la regla de la cadena, $\\nabla f\\cdot\\dot{\\mathbf r}=0$. Por eso las líneas de campo eléctrico ($\\mathbf E=-\\nabla V$) cortan en ángulo recto a las equipotenciales.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Sea $f(x,y)=xy$ con $x=t^2$, $y=\\sin t$. Usa la regla de la cadena para calcular $\\dd f/\\dd t$ en función de $t$.',
    respuesta: '2*t*sin(t) + t^2*cos(t)', variables: ['t'], dominio: { t: [-3, 3] },
    explicacion: '$\\dv{f}{t}=f_x\\dot x+f_y\\dot y=y\\cdot2t+x\\cos t=2t\\sin t+t^2\\cos t$. Coincide con derivar directamente $t^2\\sin t$ con la regla del producto.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas formas diferenciales son <strong>exactas</strong> (en todo el plano)? Marca todas las correctas.',
    opciones: ['$y\\,\\dd x+x\\,\\dd y$', '$x\\,\\dd y$', '$2xy^3\\,\\dd x+3x^2y^2\\,\\dd y$', '$\\cos y\\,\\dd x-x\\sin y\\,\\dd y$', '$-y\\,\\dd x+x\\,\\dd y$'],
    correctas: [0, 2, 3],
    explicacion: 'Criterio $M_y=N_x$. $y\\,\\dd x+x\\,\\dd y=\\dd(xy)$: $1=1$ ✓. $x\\,\\dd y$: $M_y=0\\neq N_x=1$ ✗. $2xy^3\\,\\dd x+3x^2y^2\\,\\dd y=\\dd(x^2y^3)$: $6xy^2=6xy^2$ ✓. $\\cos y\\,\\dd x-x\\sin y\\,\\dd y=\\dd(x\\cos y)$: $-\\sin y=-\\sin y$ ✓. $-y\\,\\dd x+x\\,\\dd y$: $-1\\neq1$ ✗ (su integral sobre una curva cerrada es el doble del área encerrada).'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'Pa', tolerancia: 0.01,
    generar: function (r) {
      const R = 8.314, T = r.pick([280, 300, 320, 350]), V = r.pick([10, 20, 25, 40]) / 1000;
      const dT = r.pick([1, 2, 3, 5]), dVL = r.pick([0.05, 0.1, 0.2]);
      const dP = R / V * dT + R * T / (V * V) * (dVL / 1000);
      return {
        enunciado: 'Un mol de gas ideal a $T=' + T + '$ K ocupa $V=' + (V * 1000) + '$ L. Se calienta $' + dT + '$ K y a la vez se comprime $' + dVL + '$ L. Estima con la diferencial total el aumento de presión $\\dd P$ (usa $R=8.314$ J/(mol·K)).',
        respuesta: dP,
        explicacion: '$\\dd P=\\frac{nR}{V}\\dd T-\\frac{nRT}{V^2}\\dd V$ con $\\dd V=-' + (dVL / 1000) + '\\ \\mathrm{m^3}$: $\\frac{8.314}{' + V + '}\\cdot' + dT + '+\\frac{8.314\\cdot' + T + '}{' + V + '^2}\\cdot' + (dVL / 1000) + '\\approx' + dP.toFixed(1) + '$ Pa. Ambos efectos suben la presión.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '%', tolerancia: 0.02,
    generar: function (r) {
      const ex = r.pick([[1, -2, 'g=4\\pi^2L/T^2', 'L', 'T'], [1, -3, '\\rho=3m/(4\\pi r^3)', 'm', 'r'], [2, 1, 'E=\\tfrac12 mv^2\\ (\\text{con }x=v,\\ y=m)', 'v', 'm'], [1, 2, 'P=I^2R\\ (\\text{con }x=R,\\ y=I)', 'R', 'I']]);
      const ex1 = r.pick([0.5, 1, 2]), ex2 = r.pick([0.5, 1, 1.5]);
      const rel = Math.hypot(ex[0] * ex1, ex[1] * ex2);
      return {
        enunciado: 'Se calcula $' + ex[2] + '$. La incertidumbre relativa de $' + ex[3] + '$ es del ' + ex1 + ' % y la de $' + ex[4] + '$ del ' + ex2 + ' % (independientes). ¿Cuál es la incertidumbre relativa del resultado, en %?',
        respuesta: rel,
        explicacion: 'Para un producto de potencias, $(\\sigma_f/f)^2=\\sum(a_i\\,\\sigma_i/x_i)^2$. Aquí los exponentes son ' + ex[0] + ' y ' + ex[1] + ': $\\sqrt{(' + ex[0] + '\\cdot' + ex1 + ')^2+(' + ex[1] + '\\cdot' + ex2 + ')^2}\\approx' + rel.toFixed(2) + '\\,\\%$. El signo del exponente no importa (va al cuadrado), pero su tamaño sí.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para cualquier sustancia con ecuación de estado $F(P,V,T)=0$, ¿cuánto vale el producto $\\left(\\frac{\\partial P}{\\partial V}\\right)_T\\left(\\frac{\\partial V}{\\partial T}\\right)_P\\left(\\frac{\\partial T}{\\partial P}\\right)_V$?',
    opciones: ['$-1$', '$+1$', '$0$', 'Depende de la sustancia'],
    correcta: 0, mezclar: false,
    explicacion: 'Es la relación cíclica: cada factor es $-F_a/F_b$ (derivación implícita) y al multiplicarlos las derivadas de $F$ se cancelan dejando $(-1)^3=-1$. «Simplificar» los $\\partial$ como fracciones daría el $+1$ erróneo, porque cada derivada mantiene constante una variable distinta.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([1, 2, 3]), c = r.int(2, 12);
      // máx de xy con a x + y = c: x = c/(2a), y = c/2 → f = c^2/(4a)
      const f = c * c / (4 * a);
      return {
        enunciado: 'Con multiplicadores de Lagrange, halla el valor máximo de $f(x,y)=xy$ sobre la recta $' + (a === 1 ? '' : a) + 'x+y=' + c + '$.',
        respuesta: f,
        explicacion: '$\\nabla f=(y,x)=\\lambda(' + a + ',1)$ da $y=' + a + '\\lambda$, $x=\\lambda$. En la ligadura: $' + a + '\\lambda+' + a + '\\lambda=' + c + '$, así que $\\lambda=' + (c / (2 * a)).toFixed(3) + '$, $x=' + (c / (2 * a)).toFixed(3) + '$, $y=' + (c / 2) + '$ y $f^*=c^2/(4\\cdot' + a + ')=' + f.toFixed(3) + '$. Comprueba que $\\dd f^*/\\dd c=c/(2\\cdot' + a + ')=\\lambda$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En un punto crítico de $f(x,y)$ se tiene $f_{xx}=2$, $f_{yy}=-3$ y $f_{xy}=1$. El punto es…',
    opciones: ['un punto de silla', 'un mínimo local', 'un máximo local', 'imposible de clasificar con la hessiana'],
    correcta: 0,
    explicacion: '$D=f_{xx}f_{yy}-f_{xy}^2=2\\cdot(-3)-1=-7\\lt0$: punto de silla. La función crece en unas direcciones y decrece en otras (los autovalores de la hessiana tienen signos opuestos).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'La ecuación $x^2y+y^3=5$ define $y$ como función de $x$ cerca de cualquier punto con $y\\gt0$. Calcula $\\dd y/\\dd x$ por derivación implícita (escribe el resultado en función de $x$ e $y$).',
    respuesta: '-2*x*y/(x^2+3*y^2)', variables: ['x', 'y'], dominio: { x: [0.5, 2], y: [0.5, 2] },
    explicacion: 'Con $F=x^2y+y^3-5$: $F_x=2xy$ y $F_y=x^2+3y^2$, así que $\\dv{y}{x}=-\\frac{F_x}{F_y}=-\\frac{2xy}{x^2+3y^2}$. No hace falta despejar $y$ (aquí, una cúbica).'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'bar/K', tolerancia: 0.02,
    generar: function (r) {
      const m = r.pick([['agua a 20 °C', 2.07e-4, 4.59e-10], ['etanol', 1.1e-3, 1.1e-9], ['mercurio', 1.81e-4, 4.0e-11]]);
      const res = m[1] / m[2] / 1e5;
      return {
        enunciado: 'Para el ' + m[0] + ', $\\alpha=' + m[1].toExponential(2).replace('e-', '\\times10^{-') + '}\\ \\mathrm{K^{-1}}$ y $\\kappa_T=' + m[2].toExponential(2).replace('e-', '\\times10^{-') + '}\\ \\mathrm{Pa^{-1}}$. ¿Cuánto sube la presión por kelvin si se calienta encerrado en un recipiente rígido? Da $(\\partial P/\\partial T)_V$ en bar/K.',
        respuesta: res,
        explicacion: 'Por la relación cíclica, $(\\partial P/\\partial T)_V=-(\\partial V/\\partial T)_P/(\\partial V/\\partial P)_T=\\alpha/\\kappa_T\\approx' + (m[1] / m[2]).toExponential(2).replace('e+', '\\times10^{') + '}$ Pa/K $\\approx' + res.toFixed(1) + '$ bar/K (1 bar $=10^5$ Pa).'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Al maximizar $f$ sujeta a $g=c$ se obtiene el multiplicador $\\lambda=3$ en el óptimo. Si la ligadura pasa a ser $g=c+0.01$, el valor óptimo $f^*$…',
    opciones: ['aumenta aproximadamente $0.03$', 'aumenta aproximadamente $3$', 'disminuye aproximadamente $0.03$', 'no cambia, porque el punto óptimo es estacionario'],
    correcta: 0,
    explicacion: 'El multiplicador es la sensibilidad del óptimo: $\\dd f^*/\\dd c=\\lambda$, así que $\\Delta f^*\\approx\\lambda\\,\\Delta c=3\\times0.01=0.03$. Lo que es estacionario es $f$ a lo largo de la ligadura, no el óptimo frente a cambios de la ligadura.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Para un gas ideal, $\\delta Q=C_V\\,\\dd T+\\frac{nRT}{V}\\,\\dd V$ es una diferencial exacta, de modo que existe una función de estado $Q(T,V)$.',
    correcta: false,
    explicacion: 'Falso: $\\partial C_V/\\partial V=0$ pero $\\partial(nRT/V)/\\partial T=nR/V$. El calor depende del camino. En cambio, $\\delta Q/T=\\frac{C_V}{T}\\dd T+\\frac{nR}{V}\\dd V$ sí es exacta: es $\\dd S$, la diferencial de la entropía.'
  }
]);
