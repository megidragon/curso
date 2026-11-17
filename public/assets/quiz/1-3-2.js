/* Banco de preguntas — 1.3.2 Operadores lineales y matrices especiales */
Quiz.registrar('1.3.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un operador lineal del plano envía $\\mathbf e_1=(1,0)$ a $(2,1)$ y $\\mathbf e_2=(0,1)$ a $(-1,3)$. ¿Cuál es su matriz en la base canónica?',
    opciones: ['$\\begin{pmatrix}2&-1\\\\1&3\\end{pmatrix}$', '$\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}$', '$\\begin{pmatrix}1&2\\\\3&-1\\end{pmatrix}$', '$\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix}$'],
    correcta: 0,
    explicacion: 'Las <strong>columnas</strong> de la matriz son las imágenes de los vectores de la base: primera columna $(2,1)$, segunda $(-1,3)$. Colocarlas como filas da la traspuesta, el error más común.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.002, tolAbs: 1e-9,
    generar: function (r) {
      const g = r.pick([30, 45, 60, 90, 120, 150]), x = r.int(1, 5);
      const th = g * Math.PI / 180, vy = x * Math.sin(th);
      return {
        enunciado: 'Se gira el vector $(' + x + ',\\ 0)$ un ángulo de $' + g + '^\\circ$ en sentido antihorario con $\\mathsf R(\\theta)$. ¿Cuánto vale la componente $y$ del vector girado?',
        respuesta: Math.abs(vy) < 1e-12 ? 0 : vy,
        explicacion: '$\\mathsf R(\\theta)(x,0)^{\\mathsf T}=x(\\cos\\theta,\\sin\\theta)$, así que $v\'_y=' + x + '\\sin' + g + '^\\circ=' + vy.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para dos matrices cualesquiera, $(\\mathsf A\\mathsf B)^\\dagger=\\mathsf A^\\dagger\\mathsf B^\\dagger$.',
    correcta: false,
    explicacion: 'Falso: el adjunto invierte el orden, $(\\mathsf A\\mathsf B)^\\dagger=\\mathsf B^\\dagger\\mathsf A^\\dagger$ (igual que la traspuesta y la inversa). Se deduce de $\\langle\\mathbf u,\\mathsf A\\mathsf B\\mathbf v\\rangle=\\langle\\mathsf A^\\dagger\\mathbf u,\\mathsf B\\mathbf v\\rangle=\\langle\\mathsf B^\\dagger\\mathsf A^\\dagger\\mathbf u,\\mathbf v\\rangle$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas matrices son <strong>hermíticas</strong>? Marca todas.',
    opciones: ['$\\begin{pmatrix}2&1-\\ii\\\\1+\\ii&-3\\end{pmatrix}$', '$\\begin{pmatrix}0&-\\ii\\\\ \\ii&0\\end{pmatrix}$', '$\\begin{pmatrix}\\ii&0\\\\0&1\\end{pmatrix}$', '$\\begin{pmatrix}1&2\\\\2&5\\end{pmatrix}$', '$\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$'],
    correctas: [0, 1, 3],
    explicacion: 'Hermítica: $H_{ij}=H_{ji}^*$ y diagonal real. La tercera tiene un $\\ii$ en la diagonal; la quinta es real y antisimétrica, así que es <em>anti</em>hermítica (es una rotación de $90^\\circ$, unitaria). La segunda es $\\sigma_y$ y la cuarta es simétrica real.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué propiedad caracteriza a una matriz unitaria $\\mathsf U$?',
    opciones: ['Conserva el producto interno: $\\langle\\mathsf U\\mathbf u,\\mathsf U\\mathbf v\\rangle=\\langle\\mathbf u,\\mathbf v\\rangle$ para todos los vectores', 'Su determinante vale exactamente 1', 'Es igual a su adjunta', 'Todos sus elementos tienen módulo 1'],
    correcta: 0,
    explicacion: '$\\mathsf U^\\dagger\\mathsf U=\\mathsf I$ equivale a conservar el producto interno (y por tanto normas y ángulos). Su determinante tiene <em>módulo</em> 1, pero puede ser $-1$ o $\\e^{\\ii\\phi}$. Ser igual a su adjunta es ser hermítica. La matriz de Hadamard es unitaria y sus elementos tienen módulo $1/\\sqrt2$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.003,
    generar: function (r) {
      const I0 = r.pick([100, 200, 400, 800]), g = r.pick([15, 20, 30, 40, 50, 60, 70]);
      const I = I0 / 2 * Math.pow(Math.cos(g * Math.PI / 180), 2);
      return {
        enunciado: 'Luz no polarizada de intensidad $I_0=' + I0 + '\\ \\mathrm{W/m^2}$ atraviesa dos polarizadores ideales cuyos ejes forman un ángulo de $' + g + '^\\circ$. ¿Qué intensidad sale?',
        respuesta: I, unidad: 'W/m²',
        explicacion: 'El primero deja $I_0/2=' + (I0 / 2) + '$; el segundo aplica Malus: $I=\\tfrac{I_0}{2}\\cos^2' + g + '^\\circ=' + I.toFixed(2) + '\\ \\mathrm{W/m^2}$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'El conmutador de matrices de Pauli es $\\comm{\\sigma_x}{\\sigma_y}=c\\,\\ii\\,\\sigma_z$. ¿Cuánto vale el número real $c$?',
    respuesta: 2,
    explicacion: '$\\sigma_x\\sigma_y=\\ii\\sigma_z$ y $\\sigma_y\\sigma_x=-\\ii\\sigma_z$, así que $\\comm{\\sigma_x}{\\sigma_y}=2\\ii\\sigma_z$. Con $\\hat S_k=\\frac\\hbar2\\sigma_k$ resulta $\\comm{\\hat S_x}{\\hat S_y}=\\ii\\hbar\\hat S_z$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si $\\mathsf H$ es hermítica, $\\mathsf U(t)=\\e^{-\\ii\\mathsf Ht/\\hbar}$ es unitaria para todo $t$ real.',
    correcta: true,
    explicacion: '$\\mathsf U^\\dagger=\\e^{+\\ii\\mathsf H^\\dagger t/\\hbar}=\\e^{\\ii\\mathsf Ht/\\hbar}$, y como los exponentes conmutan, $\\mathsf U^\\dagger\\mathsf U=\\e^{0}=\\mathsf I$. Por eso la evolución cuántica conserva la probabilidad total.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La cizalla $\\mathsf C=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$…',
    opciones: ['tiene determinante 1 pero no es ortogonal ni normal', 'es ortogonal porque conserva las áreas', 'es normal porque es triangular', 'es un proyector porque $\\mathsf C^2=\\mathsf C$'],
    correcta: 0,
    explicacion: '$\\det\\mathsf C=1$: conserva áreas, pero no longitudes ($\\mathsf C(0,1)=(1,1)$ tiene norma $\\sqrt2$). $\\mathsf C\\mathsf C^{\\mathsf T}=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\mathsf C^{\\mathsf T}\\mathsf C=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$: no es normal. $\\mathsf C^2=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\neq\\mathsf C$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4);
      const tr = 1;
      const p12 = a * b / (a * a + b * b);
      return {
        enunciado: 'Construye el proyector ortogonal $\\mathsf P$ sobre la recta generada por $\\mathbf n=(' + a + ',\\ ' + b + ')$. ¿Cuánto vale su elemento $P_{12}$?',
        respuesta: p12,
        explicacion: '$\\mathsf P=\\mathbf n\\mathbf n^{\\mathsf T}/(\\mathbf n^{\\mathsf T}\\mathbf n)$, así que $P_{12}=n_1n_2/\\norm{\\mathbf n}^2=' + (a * b) + '/' + (a * a + b * b) + '=' + p12.toFixed(4) + '$. Su traza vale ' + tr + ' (la dimensión de la recta) y su determinante 0.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001, tolAbs: 1e-9,
    generar: function (r) {
      const n = r.pick([3, 4, 5]);
      return {
        enunciado: 'El operador derivada $\\dd/\\dd x$ actúa sobre el espacio $\\mathcal P_' + n + '$ de polinomios de grado $\\le' + n + '$. ¿Cuál es su rango (la dimensión de su imagen)?',
        respuesta: n,
        explicacion: '$\\dim\\mathcal P_' + n + '=' + (n + 1) + '$ y el núcleo son las constantes (dimensión 1). Por el teorema del rango, $\\operatorname{rg}=' + (n + 1) + '-1=' + n + '$: la imagen es $\\mathcal P_' + (n - 1) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Luz linealmente polarizada a $45^\\circ$ atraviesa una lámina de cuarto de onda con su eje rápido horizontal. ¿Qué sale?',
    opciones: ['Luz circularmente polarizada con la misma intensidad', 'Luz lineal girada $90^\\circ$ con la misma intensidad', 'Luz lineal horizontal con la mitad de intensidad', 'Luz no polarizada'],
    correcta: 0,
    explicacion: '$\\begin{pmatrix}1&0\\\\0&\\ii\\end{pmatrix}\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\1\\end{pmatrix}=\\frac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ \\ii\\end{pmatrix}$: dos componentes iguales desfasadas $90^\\circ$, es decir, polarización circular. La lámina es unitaria, así que la intensidad no cambia. Una lámina de media onda, en cambio, daría lineal a $-45^\\circ$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Un cúbit evoluciona con $\\mathsf H=\\frac{\\hbar\\Omega}{2}\\sigma_x$ desde el estado $(1,0)$. Escribe la probabilidad $P_2(t)$ de encontrarlo en el estado $(0,1)$ en función de $t$ para $\\Omega=2$ (en las unidades que quieras).',
    respuesta: 'sin(t)^2', variables: ['t'], dominio: { t: [0, 6] },
    explicacion: '$\\e^{-\\ii\\Omega t\\sigma_x/2}=\\cos\\frac{\\Omega t}{2}\\mathsf I-\\ii\\sin\\frac{\\Omega t}{2}\\sigma_x$, luego $\\boldsymbol\\psi(t)=(\\cos\\frac{\\Omega t}{2},-\\ii\\sin\\frac{\\Omega t}{2})$ y $P_2=\\sin^2(\\Omega t/2)=\\sin^2 t$ para $\\Omega=2$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const x = r.pick([0.05, 0.1, 0.2]), n = r.pick([100, 500, 1000]);
      const f = Math.pow(1 + x * x, n / 2);
      return {
        enunciado: 'Se integra $\\ii\\dot{\\boldsymbol\\psi}=\\mathsf H\\boldsymbol\\psi$ ($\\hbar=1$) con Euler explícito partiendo de un autovector normalizado de energía $E$, con $E\\Delta t=' + x + '$. ¿Cuál es la norma del vector tras ' + n + ' pasos?',
        respuesta: f,
        explicacion: 'Cada paso multiplica por $1-\\ii E\\Delta t$, de módulo $\\sqrt{1+' + x + '^2}$. Tras $' + n + '$ pasos: $(1+' + (x * x).toFixed(4) + ')^{' + (n / 2) + '}=' + f.toFixed(4) + '$. Un método unitario (exacto o Crank-Nicolson) daría 1.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La traza y el determinante de la matriz de un operador no dependen de la base en la que se escriba.',
    correcta: true,
    explicacion: 'Al cambiar de base, $\\mathsf A\'=\\mathsf P^{-1}\\mathsf A\\mathsf P$; entonces $\\det\\mathsf A\'=\\det\\mathsf A$ y, por la propiedad cíclica, $\\Tr\\mathsf A\'=\\Tr(\\mathsf A\\mathsf P\\mathsf P^{-1})=\\Tr\\mathsf A$. Son invariantes del operador.'
  }
]);
