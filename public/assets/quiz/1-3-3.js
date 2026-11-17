/* Banco de preguntas — 1.3.3 Autovalores, diagonalización y teorema espectral */
Quiz.registrar('1.3.3', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.002,
    generar: function (r) {
      const l1 = r.int(1, 6), l2 = r.int(-4, 0) || -1, b = r.int(1, 3);
      // matriz triangular superior con diagonal l1, l2: los autovalores son la diagonal
      return {
        enunciado: '¿Cuál es el <strong>mayor</strong> autovalor de $\\mathsf A=\\begin{pmatrix}' + l1 + '&' + b + '\\\\0&' + l2 + '\\end{pmatrix}$?',
        respuesta: Math.max(l1, l2),
        explicacion: 'Para una matriz triangular, $\\det(\\mathsf A-\\lambda\\mathsf I)=(' + l1 + '-\\lambda)(' + l2 + '-\\lambda)$: los autovalores son los elementos de la diagonal, $' + l1 + '$ y $' + l2 + '$. El elemento de arriba a la derecha no influye en ellos (sí en los autovectores).'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.002, tolAbs: 1e-9,
    generar: function (r) {
      const a = r.int(-3, 5), d = r.int(-3, 5), b = r.int(-3, 3), c = r.int(-3, 3);
      return {
        enunciado: 'La matriz $\\begin{pmatrix}' + a + '&' + b + '\\\\' + c + '&' + d + '\\end{pmatrix}$ tiene autovalores $\\lambda_1$ y $\\lambda_2$ (quizá complejos). ¿Cuánto vale $\\lambda_1\\lambda_2$?',
        respuesta: a * d - b * c,
        explicacion: 'El producto de los autovalores es el determinante: $\\lambda_1\\lambda_2=\\det\\mathsf A=(' + a + ')(' + d + ')-(' + b + ')(' + c + ')=' + (a * d - b * c) + '$. No hace falta calcularlos.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuáles son los autovalores de la rotación del plano $\\mathsf R(\\theta)$ con $0\\lt\\theta\\lt\\pi$?',
    opciones: ['$\\e^{\\ii\\theta}$ y $\\e^{-\\ii\\theta}$', '$1$ y $-1$', '$\\cos\\theta$ y $\\sin\\theta$', '$1$ (doble)'],
    correcta: 0,
    explicacion: '$\\Tr\\mathsf R=2\\cos\\theta$ y $\\det\\mathsf R=1$, así que $\\lambda^2-2\\cos\\theta\\,\\lambda+1=0$ y $\\lambda=\\cos\\theta\\pm\\ii\\sin\\theta=\\e^{\\pm\\ii\\theta}$. Son complejos porque ninguna dirección real queda fija; tienen módulo 1 porque la matriz es unitaria.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Toda matriz real $2\\times2$ es diagonalizable.',
    correcta: false,
    explicacion: 'Falso. La cizalla $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ tiene el autovalor 1 doble pero un único autovector independiente, $(1,0)$: no hay base de autovectores. (Además, algunas matrices reales solo se diagonalizan sobre $\\C$, como las rotaciones.)'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sea $\\mathsf H$ una matriz hermítica. ¿Qué afirmaciones son siempre ciertas? Marca todas.',
    opciones: ['Sus autovalores son reales', 'Los autovectores de autovalores distintos son ortogonales', 'Es diagonalizable mediante una matriz unitaria', 'Todos sus autovalores son positivos', 'Sus autovalores son distintos entre sí'],
    correctas: [0, 1, 2],
    explicacion: 'Las tres primeras son el contenido del teorema espectral. Los autovalores pueden ser negativos ($\\sigma_z$ tiene $-1$) y puede haber degeneración ($\\mathsf I$ tiene todos sus autovalores iguales); ser positivos es la propiedad adicional de las matrices <em>definidas positivas</em>.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.003,
    generar: function (r) {
      const m = r.pick([0.1, 0.2, 0.5, 1]), k = r.pick([10, 20, 40]), kc = r.pick([2, 5, 10]);
      const w2 = Math.sqrt((k + 2 * kc) / m);
      return {
        enunciado: 'Dos masas iguales $m=' + m + '$ kg están unidas a dos paredes por muelles de $k=' + k + '$ N/m y entre sí por un muelle de $k_c=' + kc + '$ N/m. ¿Cuál es la frecuencia angular del modo en el que las masas oscilan en <strong>contrafase</strong>?',
        respuesta: w2, unidad: 'rad/s',
        explicacion: 'En el modo $(1,-1)$ el muelle central se estira $2x$ y la rigidez efectiva sobre cada masa es $k+2k_c$: $\\omega_2=\\sqrt{(k+2k_c)/m}=\\sqrt{' + (k + 2 * kc) + '/' + m + '}=' + w2.toFixed(3) + '$ rad/s. El modo en fase tiene $\\omega_1=\\sqrt{k/m}=' + Math.sqrt(k / m).toFixed(3) + '$ rad/s.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un sólido gira con velocidad angular $\\boldsymbol\\omega$ alrededor de un eje que <strong>no</strong> es principal. Entonces su momento angular $\\mathbf L=\\mathsf I\\boldsymbol\\omega$…',
    opciones: ['no es paralelo a $\\boldsymbol\\omega$, y hace falta un par para mantener fijo el eje', 'es paralelo a $\\boldsymbol\\omega$ siempre', 'es nulo', 'es perpendicular a $\\boldsymbol\\omega$'],
    correcta: 0,
    explicacion: '$\\mathbf L\\parallel\\boldsymbol\\omega$ solo si $\\boldsymbol\\omega$ es autovector del tensor de inercia. En otro caso $\\mathbf L$ tiene componentes transversales que giran con el cuerpo, y $\\dd\\mathbf L/\\dd t\\neq\\mathbf 0$ exige un par externo (por eso se equilibran dinámicamente las ruedas).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4);
      const n = Math.hypot(a, b), p = Math.pow((a + b) / (Math.SQRT2 * n), 2);
      return {
        enunciado: 'Un espín $\\tfrac12$ está en el estado $\\boldsymbol\\psi\\propto(' + a + ',\\ ' + b + ')$ (sin normalizar, en la base de $\\sigma_z$). Se mide $\\sigma_x$. ¿Cuál es la probabilidad de obtener $+1$?',
        respuesta: p,
        explicacion: 'Normalizado, $\\boldsymbol\\psi=(' + a + ',' + b + ')/\\sqrt{' + (a * a + b * b) + '}$. El autovector de $\\sigma_x$ con autovalor $+1$ es $(1,1)/\\sqrt2$, así que $p_+=\\abs{\\langle\\mathbf e_+,\\boldsymbol\\psi\\rangle}^2=\\frac{(' + a + '+' + b + ')^2}{2\\cdot' + (a * a + b * b) + '}=' + p.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si dos matrices hermíticas conmutan, existe una base ortonormal formada por autovectores comunes a ambas.',
    correcta: true,
    explicacion: 'Si $\\mathsf A\\mathbf v=a\\mathbf v$, entonces $\\mathsf A(\\mathsf B\\mathbf v)=a\\,\\mathsf B\\mathbf v$: $\\mathsf B$ deja invariante cada subespacio propio de $\\mathsf A$, y dentro de él se puede diagonalizar $\\mathsf B$. En cuántica: observables compatibles se pueden medir simultáneamente.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Resuelve $\\dot{\\mathbf x}=\\mathsf A\\mathbf x$ con $\\mathsf A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ y $\\mathbf x(0)=(1,1)$. Escribe la componente $x_1(t)$.',
    respuesta: 'exp(3*t)', variables: ['t'], dominio: { t: [0, 1] },
    explicacion: '$(1,1)$ es autovector con $\\lambda=3$, así que el estado inicial ya es un modo puro: $\\mathbf x(t)=\\e^{3t}(1,1)$ y $x_1=\\e^{3t}$. Si el estado inicial es un autovector, el sistema no sale de esa dirección.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.003,
    generar: function (r) {
      const a = r.pick([2, 3, 5]), c = r.pick([1, 2, 4]), b = r.pick([0.5, 1, 1.5]);
      const tr = a + c, de = a * c - b * b, lmin = tr / 2 - Math.sqrt(tr * tr / 4 - de);
      if (lmin <= 0) return { enunciado: 'La forma cuadrática $Q=x^2+y^2$ define la circunferencia $Q=1$. ¿Cuánto mide su semieje mayor?', respuesta: 1, explicacion: 'Ambos autovalores valen 1 y los semiejes son $1/\\sqrt1=1$.' };
      const s = 1 / Math.sqrt(lmin);
      return {
        enunciado: 'La curva $' + a + 'x^2+' + (2 * b) + 'xy+' + c + 'y^2=1$ es una elipse. ¿Cuánto mide su semieje <strong>mayor</strong>?',
        respuesta: s,
        explicacion: 'La matriz simétrica es $\\begin{pmatrix}' + a + '&' + b + '\\\\' + b + '&' + c + '\\end{pmatrix}$ (el coeficiente del término cruzado se reparte a partes iguales). Su menor autovalor es $\\lambda_{\\min}=' + lmin.toFixed(4) + '$ y el semieje mayor $1/\\sqrt{\\lambda_{\\min}}=' + s.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el método de la potencia con una matriz de autovalores $\\lambda_1=4$, $\\lambda_2=-3.9$, $\\lambda_3=1$, ¿qué ocurre?',
    opciones: ['Converge a la dirección de $\\mathbf v_1$, pero muy despacio (el error se multiplica por $\\approx0.975$ en cada paso)', 'Converge rápidamente a $\\mathbf v_3$', 'No converge nunca porque hay un autovalor negativo', 'Converge en un solo paso'],
    correcta: 0,
    explicacion: 'El ritmo lo fija $\\abs{\\lambda_2/\\lambda_1}=3.9/4=0.975$: hacen falta unas $\\ln10^{-6}/\\ln0.975\\approx550$ iteraciones para reducir el error un millón de veces. Mientras tanto la componente según $\\mathbf v_2$ cambia de signo en cada paso. Si fuera $\\abs{\\lambda_2}=\\abs{\\lambda_1}$, no convergería.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const nu = r.pick([10, 23.87, 50]);
      const t = 1 / (2 * nu * 1e9) * 1e12;
      return {
        enunciado: 'Un sistema de dos niveles con $\\mathsf H=\\begin{pmatrix}E_0&-A\\\\-A&E_0\\end{pmatrix}$ tiene una separación entre niveles que corresponde a $\\nu=2A/h=' + nu + '$ GHz. Si parte de $(1,0)$, ¿cuánto tarda (en picosegundos) en encontrarse con certeza en $(0,1)$ por primera vez?',
        respuesta: t, unidad: 'ps',
        explicacion: '$P_2(t)=\\sin^2(At/\\hbar)$ vale 1 cuando $At/\\hbar=\\pi/2$, es decir, $t=\\pi\\hbar/2A=1/(2\\nu)=' + t.toFixed(2) + '$ ps. Es medio periodo de la oscilación de frecuencia $\\nu$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.002,
    enunciado: 'Una rotación $\\mathsf R\\in SO(3)$ tiene traza $\\Tr\\mathsf R=0$. ¿Qué ángulo gira, en grados (entre 0 y 180)?',
    respuesta: 120, unidad: '°',
    explicacion: 'Sus autovalores son $1$ (el eje) y $\\e^{\\pm\\ii\\theta}$, así que $\\Tr\\mathsf R=1+2\\cos\\theta=0$ y $\\cos\\theta=-\\tfrac12$: $\\theta=120^\\circ$. Ejemplo: la permutación cíclica de los ejes $x\\to y\\to z\\to x$ es un giro de $120^\\circ$ alrededor de $(1,1,1)$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si $\\lambda$ es autovalor de $\\mathsf A$ con autovector $\\mathbf v$, entonces $\\lambda^3$ es autovalor de $\\mathsf A^3$ con el mismo autovector.',
    correcta: true,
    explicacion: '$\\mathsf A^3\\mathbf v=\\mathsf A^2(\\lambda\\mathbf v)=\\lambda\\mathsf A(\\lambda\\mathbf v)=\\lambda^3\\mathbf v$. En general $f(\\mathsf A)\\mathbf v=f(\\lambda)\\mathbf v$ para cualquier función definida por una serie de potencias.'
  }
]);
