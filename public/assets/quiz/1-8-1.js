/* Banco de preguntas — 1.8.1 Grupos y simetrías discretas */
Quiz.registrar('1.8.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estos conjuntos, con la operación indicada, <strong>no</strong> es un grupo?',
    opciones: ['Los números naturales $\\{0,1,2,\\ldots\\}$ con la suma', 'Los enteros $\\Z$ con la suma', 'Los complejos de módulo 1 con la multiplicación', 'Las matrices $3\\times3$ ortogonales con el producto'],
    correcta: 0,
    explicacion: 'En $\\N$ no existen inversos para la suma: no hay ningún natural $n$ con $3+n=0$. $\\Z$ sí es grupo, $U(1)=\\{\\e^{\\ii\\alpha}\\}$ también (el inverso de $\\e^{\\ii\\alpha}$ es $\\e^{-\\ii\\alpha}$) y $O(3)$ también (la inversa de una ortogonal es su traspuesta, que es ortogonal).'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.int(3, 12);
      return {
        enunciado: '¿Cuántos elementos tiene el grupo diédrico $D_{' + n + '}$, el grupo de simetrías de un polígono regular de ' + n + ' lados en el plano?',
        respuesta: 2 * n,
        explicacion: '$|D_n|=2n$: $n$ rotaciones (incluida la identidad) y $n$ reflexiones. Para $n=' + n + '$ son ' + (2 * n) + ' elementos.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([6, 8, 9, 10, 12, 15]);
      let k = r.int(1, n - 1);
      const gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
      const o = n / gcd(n, k);
      return {
        enunciado: 'En el grupo cíclico $C_{' + n + '}=\\{e,a,a^2,\\ldots,a^{' + (n - 1) + '}\\}$ (con $a^{' + n + '}=e$), ¿cuál es el orden del elemento $a^{' + k + '}$?',
        respuesta: o,
        explicacion: 'El orden de $a^k$ es el menor $m$ con $km$ múltiplo de $n$, es decir $m=n/\\gcd(n,k)=' + n + '/' + gcd(n, k) + '=' + o + '$. Como exige Lagrange, divide a ' + n + '.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En un grupo abeliano, cada clase de conjugación tiene un único elemento.',
    correcta: true,
    explicacion: 'Si el grupo es abeliano, $gag^{-1}=agg^{-1}=a$ para todo $g$: cada elemento solo es conjugado de sí mismo. Por eso un grupo abeliano de orden $n$ tiene $n$ clases (y, como veremos en 1.8.2, $n$ representaciones irreducibles, todas de dimensión 1).'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca todas las magnitudes que son <strong>pseudovectores</strong> (no cambian de signo bajo la paridad $\\mathbf r\\to-\\mathbf r$).',
    opciones: ['Momento angular $\\mathbf L$', 'Campo magnético $\\mathbf B$', 'Velocidad angular $\\boldsymbol\\omega$', 'Momento lineal $\\mathbf p$', 'Campo eléctrico $\\mathbf E$', 'Fuerza $\\mathbf F$'],
    correctas: [0, 1, 2],
    explicacion: '$\\mathbf L=\\mathbf r\\times\\mathbf p$ es producto vectorial de dos vectores polares; $\\mathbf B$ se define por $\\mathbf F=q\\mathbf v\\times\\mathbf B$; $\\boldsymbol\\omega$ por $\\mathbf v=\\boldsymbol\\omega\\times\\mathbf r$. Los tres son axiales. $\\mathbf p$, $\\mathbf E$ y $\\mathbf F$ son vectores polares: cambian de signo.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el grupo puntual de la molécula de amoníaco, $\\mathrm{NH_3}$?',
    opciones: ['$C_{3v}$', '$D_{3h}$', '$C_{2v}$', '$T_d$'],
    correcta: 0,
    explicacion: 'Tiene un eje $C_3$ por el nitrógeno y tres planos verticales (cada uno contiene un enlace N–H), pero no hay $\\sigma_h$ ni ejes $C_2$ perpendiculares, porque la molécula es piramidal. $D_{3h}$ es el grupo del $\\mathrm{BF_3}$ (plano) y $C_{2v}$ el del agua.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(3, 10);
      const c = n % 2 ? (n + 3) / 2 : (n + 6) / 2;
      return {
        enunciado: '¿Cuántas clases de conjugación tiene el grupo diédrico $D_{' + n + '}$?',
        respuesta: c,
        explicacion: (n % 2 ? 'Con $n$ impar: $\\{e\\}$, los $(n-1)/2$ pares $\\{r^k,r^{-k}\\}$ y una sola clase con las $n$ reflexiones: $1+(n-1)/2+1=(n+3)/2=' + c + '$.' : 'Con $n$ par: $\\{e\\}$, $\\{r^{n/2}\\}$, los $(n-2)/2$ pares $\\{r^k,r^{-k}\\}$ y dos clases de reflexiones (por vértices y por lados): $(n+6)/2=' + c + '$.')
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Por el teorema de Lagrange, todo grupo de orden 12 tiene necesariamente un subgrupo de orden 6.',
    correcta: false,
    explicacion: 'Lagrange dice que el orden de un subgrupo <em>divide</em> a $|G|$, pero no garantiza que existan subgrupos de cada divisor. El grupo de rotaciones del tetraedro, $A_4$ (orden 12), no tiene ningún subgrupo de orden 6.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las magnitudes que <strong>cambian de signo</strong> bajo la inversión temporal $T$.',
    opciones: ['Momento lineal $\\mathbf p$', 'Espín $\\mathbf S$', 'Campo magnético $\\mathbf B$', 'Posición $\\mathbf r$', 'Campo eléctrico $\\mathbf E$', 'Energía cinética'],
    correctas: [0, 1, 2],
    explicacion: 'Al pasar la película hacia atrás las velocidades se invierten: $\\mathbf p$, $\\mathbf L$ y $\\mathbf S$ cambian de signo, y también $\\mathbf B$ (las corrientes se invierten). La posición, $\\mathbf E$ (creado por cargas en reposo) y la energía cinética $p^2/2m$ no cambian.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const l = r.int(0, 7), m = r.int(-l, l);
      return {
        enunciado: 'Bajo la paridad, $Y_{' + l + '}^{' + m + '}(\\theta,\\varphi)\\to\\pi\\,Y_{' + l + '}^{' + m + '}(\\theta,\\varphi)$. ¿Cuánto vale el autovalor $\\pi$ (escribe 1 o −1)?',
        respuesta: l % 2 ? -1 : 1,
        explicacion: 'La paridad de un armónico esférico es $(-1)^l$, independiente de $m$: para $l=' + l + '$ vale $' + (l % 2 ? '-1' : '+1') + '$. Viene de $\\theta\\to\\pi-\\theta$, $\\varphi\\to\\varphi+\\pi$, con $P_l^m(-x)=(-1)^{l+m}P_l^m(x)$ y $\\e^{\\ii m\\pi}=(-1)^m$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿En cuál de estos grupos puntuales puede una molécula tener momento dipolar eléctrico permanente?',
    opciones: ['$C_{3v}$', '$D_{3h}$', '$T_d$', '$C_{2h}$'],
    correcta: 0,
    explicacion: 'El dipolo debe quedar invariante bajo todas las operaciones. En $C_{3v}$ puede apuntar a lo largo del eje $C_3$ (que está contenido en todos los planos $\\sigma_v$). En $D_{3h}$ el $\\sigma_h$ y los $C_2$ lo anulan; en $T_d$ hay varios ejes $C_3$; $C_{2h}$ contiene la inversión, que lo invierte.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([2, 3, 4, 6]);
      const t = 1 + 2 * Math.cos(2 * Math.PI / n);
      return {
        enunciado: 'Calcula la traza de la matriz $3\\times3$ de una rotación $C_{' + n + '}$ (ángulo $2\\pi/' + n + '$) alrededor de un eje cualquiera.',
        respuesta: Math.abs(t) < 1e-12 ? 0 : Math.round(t),
        tolAbs: 1e-6,
        explicacion: '$\\Tr R=1+2\\cos(2\\pi/' + n + ')=' + Math.round(t) + '$. La traza no depende del eje ni de la base; que sea un entero es justamente la condición cristalográfica.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En la desintegración beta de núcleos polarizados, los electrones salen con distribución angular $W(\\theta)\\propto1+a\\cos\\theta$ ($\\theta$ medido desde el espín). Calcula el valor medio $\\langle\\cos\\theta\\rangle$ en función de $a$.',
    respuesta: 'a/3', variables: ['a'], dominio: { a: [-1, 1] },
    explicacion: 'Con $u=\\cos\\theta$ y emisión isótropa en $\\varphi$: $\\langle u\\rangle=\\dfrac{\\int_{-1}^1u(1+au)\\,\\dd u}{\\int_{-1}^1(1+au)\\,\\dd u}=\\dfrac{2a/3}{2}=\\dfrac a3$. Es un pseudoescalar ($\\hat{\\mathbf J}\\cdot\\hat{\\mathbf p}$): si fuera distinto de cero en un mundo invariante bajo paridad, su imagen especular daría $-a/3$, contradicción.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En $D_3$, con $r$ la rotación de $120^\\circ$ y $s$ una reflexión, ¿a qué es igual $s\\,r\\,s^{-1}$?',
    opciones: ['$r^2$', '$r$', '$s$', '$e$'],
    correcta: 0,
    explicacion: 'Una rotación vista en el espejo gira en sentido contrario: $srs^{-1}=r^{-1}=r^2$. Por eso $r$ y $r^2$ forman una sola clase de conjugación en $D_3$, mientras que en $C_3$ (sin reflexiones) están en clases distintas.'
  }
]);
