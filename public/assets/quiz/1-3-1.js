/* Banco de preguntas — 1.3.1 Sistemas lineales, determinantes y espacios vectoriales */
Quiz.registrar('1.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un sistema de dos ecuaciones con dos incógnitas tiene $\\det\\mathsf A=0$ y $\\operatorname{rg}\\mathsf A=\\operatorname{rg}(\\mathsf A|\\mathbf b)=1$. ¿Cuántas soluciones tiene?',
    opciones: ['Infinitas (una recta de soluciones)', 'Ninguna', 'Exactamente una', 'Exactamente dos'],
    correcta: 0,
    explicacion: 'Por Rouché-Frobenius, los rangos son iguales (compatible) pero menores que el número de incógnitas (2): hay $2-1=1$ parámetro libre. Geométricamente, las dos rectas coinciden.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001, tolAbs: 1e-9,
    generar: function (r) {
      const a = r.int(-5, 6), b = r.int(-5, 6), c = r.int(-5, 6), d = r.int(-5, 6);
      const det = a * d - b * c;
      return {
        enunciado: 'Calcula el determinante de $\\begin{pmatrix}' + a + '&' + b + '\\\\' + c + '&' + d + '\\end{pmatrix}$.',
        respuesta: det,
        explicacion: '$\\det=ad-bc=(' + a + ')(' + d + ')-(' + b + ')(' + c + ')=' + det + '$. Su valor absoluto es el área del paralelogramo que forman las columnas.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001, tolAbs: 1e-9,
    generar: function (r) {
      const n = r.pick([2, 3, 4]), k = r.pick([2, 3, -1, -2]), d = r.int(-6, 7) || 5;
      const res = Math.pow(k, n) * d;
      return {
        enunciado: 'Una matriz $\\mathsf A$ de tamaño $' + n + '\\times' + n + '$ tiene $\\det\\mathsf A=' + d + '$. ¿Cuánto vale $\\det(' + k + '\\mathsf A)$?',
        respuesta: res,
        explicacion: 'Multiplicar la matriz por $k$ multiplica cada una de sus $n$ filas por $k$, y el determinante es lineal en cada fila: $\\det(k\\mathsf A)=k^n\\det\\mathsf A=(' + k + ')^{' + n + '}\\cdot' + d + '=' + res + '$. El error típico es responder $k\\det\\mathsf A$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para matrices cuadradas cualesquiera del mismo tamaño se cumple $\\det(\\mathsf A+\\mathsf B)=\\det\\mathsf A+\\det\\mathsf B$.',
    correcta: false,
    explicacion: 'Falso. Contraejemplo: con $\\mathsf A=\\mathsf B=\\mathsf I_2$, $\\det\\mathsf A+\\det\\mathsf B=2$, pero $\\det(2\\mathsf I_2)=4$. Lo que sí se cumple es $\\det(\\mathsf A\\mathsf B)=\\det\\mathsf A\\det\\mathsf B$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos conjuntos, con la suma y el producto por escalares habituales, son espacios vectoriales reales? Marca todos los correctos.',
    opciones: ['Los polinomios de grado menor o igual que 3', 'Los polinomios de grado exactamente 3', 'Las soluciones de $y\'\'+4y=0$', 'Las soluciones de $y\'\'+4y=1$', 'Las matrices $2\\times2$ simétricas', 'Los vectores de $\\R^2$ con ambas componentes positivas'],
    correctas: [0, 2, 4],
    explicacion: 'Los de grado exactamente 3 no contienen al cero y no son cerrados (la suma $x^3+(-x^3)$ tiene grado 0). Las soluciones de la ecuación no homogénea no son cerradas bajo la suma (darían $y\'\'+4y=2$). Los vectores con componentes positivas no contienen a $\\mathbf 0$ ni a los opuestos. Los otros tres sí: son el principio de superposición y subespacios de espacios conocidos.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: '¿Cuál es la dimensión del espacio vectorial de las matrices reales $3\\times3$ <strong>simétricas</strong>?',
    respuesta: 6,
    explicacion: 'Una matriz simétrica $3\\times3$ queda determinada por los 3 elementos de la diagonal y los 3 de encima de ella: dimensión $3+3=6$ (en general $n(n+1)/2$). Un ejemplo físico: el tensor de inercia tiene 6 componentes independientes.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001, tolAbs: 1e-9,
    generar: function (r) {
      const u = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], v = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)];
      const p = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      return {
        enunciado: 'Calcula el producto interno estándar de $\\mathbf u=(' + u.join(',') + ')$ y $\\mathbf v=(' + v.join(',') + ')$ en $\\R^3$.',
        respuesta: p,
        explicacion: '$\\langle\\mathbf u,\\mathbf v\\rangle=\\sum_iu_iv_i=' + u.map(function (x, i) { return '(' + x + ')(' + v[i] + ')'; }).join('+') + '=' + p + '$.' + (p === 0 ? ' Son ortogonales.' : '')
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'En $\\C^2$, con el convenio de la física ($\\langle\\mathbf u,\\mathbf v\\rangle=\\sum_i u_i^*v_i$), calcula $\\langle\\mathbf u,\\mathbf v\\rangle$ para $\\mathbf u=(1,\\ \\ii)$ y $\\mathbf v=(2,\\ 3\\ii)$.',
    respuesta: 5,
    explicacion: '$\\langle\\mathbf u,\\mathbf v\\rangle=1^*\\cdot2+\\ii^*\\cdot3\\ii=2+(-\\ii)(3\\ii)=2+3=5$. Si olvidas conjugar obtienes $2+3\\ii^2=-1$: el error típico.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En $[0,1]$ con $\\langle f,g\\rangle=\\int_0^1 fg\\,\\dd x$, aplica un paso de Gram-Schmidt: resta a $g(x)=x$ su proyección sobre la función constante $1$ (que ya tiene norma 1). Escribe la función resultante $w(x)$.',
    respuesta: 'x-1/2', variables: ['x'], dominio: { x: [0, 1] },
    explicacion: '$\\langle1,x\\rangle=\\int_0^1x\\,\\dd x=\\tfrac12$ y $\\norm{1}=1$, así que $w=x-\\tfrac12\\cdot1=x-\\tfrac12$. Comprobación: $\\int_0^1(x-\\tfrac12)\\,\\dd x=0$. Es (salvo factor) el polinomio de Legendre desplazado a $[0,1]$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuándo se cumple la igualdad en la desigualdad de Cauchy-Schwarz $\\abs{\\langle\\mathbf u,\\mathbf v\\rangle}\\le\\norm{\\mathbf u}\\norm{\\mathbf v}$?',
    opciones: ['Cuando $\\mathbf u$ y $\\mathbf v$ son proporcionales (linealmente dependientes)', 'Cuando $\\mathbf u$ y $\\mathbf v$ son ortogonales', 'Cuando $\\norm{\\mathbf u}=\\norm{\\mathbf v}$', 'Nunca: la desigualdad es siempre estricta'],
    correcta: 0,
    explicacion: 'En la demostración, la igualdad exige $\\norm{\\mathbf u-\\lambda\\mathbf v}=0$, es decir, $\\mathbf u=\\lambda\\mathbf v$. Si son ortogonales el lado izquierdo es 0, el mínimo posible, no el máximo.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002, tolAbs: 1e-9,
    generar: function (r) {
      const a = r.int(-6, 6), b = r.int(-6, 6);
      const c1 = (a + b) / 2;
      return {
        enunciado: 'Escribe $\\mathbf v=(' + a + ',\\ ' + b + ')$ en la base $\\mathbf b_1=(1,1)$, $\\mathbf b_2=(1,-1)$, es decir, $\\mathbf v=c_1\\mathbf b_1+c_2\\mathbf b_2$. ¿Cuánto vale $c_1$?',
        respuesta: c1,
        explicacion: 'Sumando las ecuaciones $c_1+c_2=' + a + '$ y $c_1-c_2=' + b + '$ se obtiene $c_1=(' + a + '+(' + b + '))/2=' + c1 + '$. Como la base es ortogonal, también vale $c_1=\\langle\\mathbf b_1,\\mathbf v\\rangle/\\norm{\\mathbf b_1}^2$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un sistema lineal homogéneo $\\mathsf A\\mathbf x=\\mathbf 0$ siempre tiene al menos una solución.',
    correcta: true,
    explicacion: 'Verdadero: $\\mathbf x=\\mathbf 0$ siempre es solución (la trivial). La pregunta interesante es si hay otras, lo que ocurre exactamente cuando $\\ker\\mathsf A\\neq\\{\\mathbf 0\\}$, es decir, cuando $\\operatorname{rg}\\mathsf A\\lt n$ (para $\\mathsf A$ cuadrada, cuando $\\det\\mathsf A=0$).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01, tolAbs: 1e-6,
    enunciado: 'Con $\\langle f,g\\rangle=\\int_0^\\pi f(x)g(x)\\,\\dd x$, calcula $\\langle\\sin x,\\ \\sin 2x\\rangle$.',
    respuesta: 0,
    explicacion: 'Con $\\sin x\\sin2x=\\tfrac12[\\cos x-\\cos3x]$, la integral en $[0,\\pi]$ es $\\tfrac12[\\sin x-\\tfrac13\\sin3x]_0^\\pi=0$. Los senos $\\sin nx$ son mutuamente ortogonales en $[0,\\pi]$: son la base de las series de Fourier en senos.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la regla de Cramer para $\\mathsf A\\mathbf x=\\mathbf b$, la incógnita $x_2$ es…',
    opciones: ['$\\det\\mathsf A_2/\\det\\mathsf A$, con $\\mathsf A_2$ la matriz $\\mathsf A$ con su segunda columna sustituida por $\\mathbf b$', '$\\det\\mathsf A/\\det\\mathsf A_2$', '$\\det\\mathsf A_2/\\det\\mathsf A$, con $\\mathsf A_2$ la matriz $\\mathsf A$ con su segunda fila sustituida por $\\mathbf b$', '$b_2/a_{22}$'],
    correcta: 0,
    explicacion: 'Se sustituye la <em>columna</em> asociada a la incógnita: en la lectura por columnas $\\mathbf b=\\sum_jx_j\\mathbf a_j$, y por la multilinealidad y la alternancia solo sobrevive el término $x_2\\det\\mathsf A$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const n = r.pick([1, 2, 3]);
      // ángulo entre 1 y x^n en [0,1]: <1,x^n>=1/(n+1), ||x^n||=1/sqrt(2n+1)
      const c = Math.sqrt(2 * n + 1) / (n + 1), ang = Math.acos(c) * 180 / Math.PI;
      return {
        enunciado: 'En $[0,1]$ con $\\langle f,g\\rangle=\\int_0^1 fg\\,\\dd x$, ¿qué ángulo (en grados) forman las funciones $f(x)=1$ y $g(x)=x^{' + n + '}$?',
        respuesta: ang, unidad: '°',
        explicacion: '$\\langle1,x^{' + n + '}\\rangle=\\tfrac{1}{' + (n + 1) + '}$, $\\norm{1}=1$ y $\\norm{x^{' + n + '}}=1/\\sqrt{' + (2 * n + 1) + '}$. Entonces $\\cos\\theta=\\sqrt{' + (2 * n + 1) + '}/' + (n + 1) + '=' + c.toFixed(4) + '$ y $\\theta=' + ang.toFixed(2) + '^\\circ$.'
      };
    }
  }
]);
