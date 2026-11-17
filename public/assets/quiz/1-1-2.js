/* Banco de preguntas — 1.1.2 Geometría analítica en ℝ² y ℝ³: vectores, cónicas y cuádricas */
Quiz.registrar('1.1.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Dos vectores no nulos cumplen $\\vb a\\cdot\\vb b=0$. ¿Qué puedes afirmar?',
    opciones: ['Son perpendiculares', 'Son paralelos', 'Tienen el mismo módulo', 'Su producto vectorial es nulo'],
    correcta: 0,
    explicacion: '$\\vb a\\cdot\\vb b=|\\vb a||\\vb b|\\cos\\theta=0$ con módulos no nulos exige $\\cos\\theta=0$, es decir, $\\theta=90^\\circ$. En ese caso el producto vectorial es <em>máximo</em> ($|\\vb a||\\vb b|$), no nulo. Es nulo cuando los vectores son paralelos.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = [r.int(-4, 4), r.int(-4, 4), r.int(1, 4)], b = [r.int(-4, 4), r.int(1, 4), r.int(-4, 4)];
      const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      return {
        enunciado: 'Calcula el producto escalar de $\\vb a=(' + a.join(',') + ')$ y $\\vb b=(' + b.join(',') + ')$.',
        respuesta: d, tolAbs: 1e-6,
        explicacion: '$\\vb a\\cdot\\vb b=a_xb_x+a_yb_y+a_zb_z=(' + a[0] + ')(' + b[0] + ')+(' + a[1] + ')(' + b[1] + ')+(' + a[2] + ')(' + b[2] + ')=' + d + '$. Si sale negativo, el ángulo entre ellos es obtuso.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = [r.int(1, 4), r.int(-3, 3), 0], b = [r.int(-3, 3), r.int(1, 4), r.int(1, 3)];
      const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const m = Math.hypot(c[0], c[1], c[2]);
      return {
        enunciado: '¿Cuál es el área del paralelogramo de lados $\\vb a=(' + a.join(',') + ')$ m y $\\vb b=(' + b.join(',') + ')$ m?',
        respuesta: m,
        explicacion: '$\\vb a\\times\\vb b=(' + c.join(',') + ')$ m², y el área es su módulo: $\\sqrt{' + (c[0] * c[0] + c[1] * c[1] + c[2] * c[2]) + '}\\approx' + m.toFixed(3) + '$ m². Recuerda que el triángulo con esos lados tiene la mitad de área.'
      };
    },
    unidad: 'm²', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const F = r.pick([50, 80, 120, 150, 200]), d = r.pick([5, 8, 10, 12, 20]), th = r.pick([20, 30, 37, 45, 60]);
      const W = F * d * Math.cos(th * Math.PI / 180);
      return {
        enunciado: 'Se tira de un carro con una fuerza de ' + F + ' N que forma ' + th + '° con la dirección del desplazamiento, y el carro avanza ' + d + ' m en línea recta. ¿Qué trabajo hace esa fuerza?',
        respuesta: W,
        explicacion: '$W=Fd\\cos\\theta=' + F + '\\times' + d + '\\times\\cos' + th + '^\\circ\\approx' + W.toFixed(1) + '$ J. Solo trabaja la componente de la fuerza a lo largo del desplazamiento.'
      };
    },
    unidad: 'J', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualesquiera vectores $\\vb a$ y $\\vb b$ de ℝ³ se cumple $\\vb a\\times\\vb b=\\vb b\\times\\vb a$.',
    correcta: false,
    explicacion: 'El producto vectorial es <strong>anticonmutativo</strong>: $\\vb b\\times\\vb a=-\\vb a\\times\\vb b$. Al invertir el orden se invierte el sentido de giro de la regla de la mano derecha. Solo coinciden si el producto es nulo, es decir, si los vectores son paralelos.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Un campo magnético estático puede cambiar la dirección de la velocidad de una carga, pero no su rapidez.',
    correcta: true,
    explicacion: 'La fuerza magnética $q\\,\\vb v\\times\\vb B$ es siempre perpendicular a $\\vb v$, así que su potencia $\\vb F\\cdot\\vb v$ es nula. No trabaja y la energía cinética se conserva. Por eso una carga en un campo uniforme describe círculos o hélices con rapidez constante.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas magnitudes son vectores <strong>axiales</strong> (pseudovectores), es decir, no cambian de signo al invertir todos los ejes? Marca todas las correctas.',
    opciones: ['Momento angular $\\vb L=\\vb r\\times\\vb p$', 'Momento de una fuerza $\\boldsymbol\\tau=\\vb r\\times\\vb F$', 'Campo magnético $\\vb B$', 'Velocidad $\\vb v$', 'Fuerza eléctrica $q\\vb E$'],
    correctas: [0, 1, 2],
    explicacion: 'Al invertir los ejes, $\\vb r$, $\\vb p$, $\\vb v$, $\\vb F$ y $\\vb E$ cambian de signo (vectores polares). El producto vectorial de dos polares no cambia: $(-\\vb r)\\times(-\\vb p)=\\vb r\\times\\vb p$. $\\vb B$ también es axial, como exige que $q\\,\\vb v\\times\\vb B$ sea una fuerza polar.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'La curva $r(\\theta)=\\dfrac{2}{1+\\cos\\theta}$, en coordenadas polares con origen en el foco, es…',
    opciones: ['una parábola', 'una elipse', 'una hipérbola', 'una circunferencia'],
    correcta: 0,
    explicacion: 'Comparando con $r=p/(1+e\\cos\\theta)$, se lee $e=1$: es una parábola, con $p=2$ y el vértice en $r_{\\min}=p/2=1$. En una órbita, $e=1$ corresponde a energía nula, la velocidad de escape justa.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const q = r.pick([0.3, 0.5, 0.7, 1.0, 1.2]), Q = Math.round((q + r.uniform(0.5, 6)) * 10) / 10;
      const e = (Q - q) / (Q + q);
      return {
        enunciado: 'Un cuerpo describe una órbita elíptica alrededor de una estrella con distancia mínima ' + q + ' UA y distancia máxima ' + Q + ' UA. ¿Cuál es la excentricidad de la órbita?',
        respuesta: e,
        explicacion: 'Con $r_{\\min}=a(1-e)$ y $r_{\\max}=a(1+e)$: $e=\\dfrac{r_{\\max}-r_{\\min}}{r_{\\max}+r_{\\min}}=\\dfrac{' + Q + '-' + q + '}{' + Q + '+' + q + '}\\approx' + e.toFixed(4) + '$. El semieje mayor es la media, $a=' + ((q + Q) / 2).toFixed(2) + '$ UA.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué superficie describe la ecuación $\\dfrac{x^2}{4}+\\dfrac{y^2}{9}-z^2=1$?',
    opciones: ['Hiperboloide de una hoja', 'Hiperboloide de dos hojas', 'Elipsoide', 'Paraboloide hiperbólico'],
    correcta: 0,
    explicacion: 'Dos términos positivos y uno negativo, igualados a $+1$: hiperboloide de una hoja. Cada sección $z=z_0$ es la elipse $x^2/4+y^2/9=1+z_0^2$, que existe para todo $z_0$. Si hubiera dos signos negativos, sería de dos hojas.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La cónica $xy=1$ es…',
    opciones: ['una hipérbola (equilátera, girada $45^\\circ$)', 'una elipse', 'una parábola', 'un par de rectas'],
    correcta: 0,
    explicacion: 'En $Ax^2+Bxy+Cy^2=\\ldots$ tenemos $A=C=0$ y $B=1$, así que $B^2-4AC=1\\gt 0$: es una hipérbola. Girando $45^\\circ$, con $x=(x\'-y\')/\\sqrt2$ y $y=(x\'+y\')/\\sqrt2$, queda $x\'^2-y\'^2=2$, una hipérbola equilátera cuyas asíntotas son los ejes $x$ e $y$. Es la gráfica de la ley de Boyle $pV=$ cte.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = [r.int(1, 3), r.pick([-2, -1, 1, 2]), r.int(1, 3)], d = r.int(2, 9), P = [r.int(-2, 3), r.int(-2, 3), r.int(-2, 3)];
      const nn = Math.hypot(n[0], n[1], n[2]), val = n[0] * P[0] + n[1] * P[1] + n[2] * P[2] - d, dist = Math.abs(val) / nn;
      const pl = n[0] + 'x' + (n[1] < 0 ? '-' : '+') + Math.abs(n[1]) + 'y+' + n[2] + 'z=' + d;
      return {
        enunciado: '¿A qué distancia está el punto $P=(' + P.join(',') + ')$ del plano $' + pl + '$?',
        respuesta: dist,
        explicacion: '$d=\\dfrac{|\\vb n\\cdot\\vb r_P-d|}{|\\vb n|}=\\dfrac{|' + val + '|}{\\sqrt{' + (nn * nn).toFixed(0) + '}}\\approx' + dist.toFixed(4) + '$, con $\\vb n=(' + n.join(',') + ')$, que son los coeficientes del plano.'
      };
    },
    tolerancia: 0.005, tolAbs: 1e-6
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const a = [r.int(1, 3), r.int(0, 2), 0], b = [0, r.int(1, 3), r.int(0, 2)], c = [r.int(0, 2), 0, r.int(1, 3)];
      const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
      return {
        enunciado: 'Calcula el volumen del paralelepípedo de aristas $\\vb a=(' + a.join(',') + ')$, $\\vb b=(' + b.join(',') + ')$ y $\\vb c=(' + c.join(',') + ')$ (en m).',
        respuesta: Math.abs(det), tolAbs: 1e-6,
        explicacion: 'El volumen es el valor absoluto del producto mixto $\\vb a\\cdot(\\vb b\\times\\vb c)=\\det(\\vb a,\\vb b,\\vb c)=' + det + '$, luego $V=' + Math.abs(det) + '$ m³. Si el determinante fuera 0, los tres vectores serían coplanarios.'
      };
    },
    unidad: 'm³', tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const v = r.pick([1e5, 2e5, 5e5, 1e6]), B = r.pick([0.1, 0.2, 0.5, 1.0]), th = r.pick([30, 45, 60, 90]);
      const q = 1.602176634e-19, F = q * v * B * Math.sin(th * Math.PI / 180);
      return {
        enunciado: 'Un protón ($q=1.602\\times10^{-19}$ C) se mueve a $' + (v / 1e5) + '\\times10^{5}$ m/s formando ' + th + '° con un campo magnético de ' + B + ' T. ¿Cuál es el módulo de la fuerza magnética? Da el resultado en unidades de $10^{-15}$ N.',
        respuesta: F / 1e-15,
        explicacion: '$|\\vb F|=|q|\\,|\\vb v\\times\\vb B|=qvB\\sin\\theta\\approx' + (F / 1e-15).toFixed(3) + '\\times10^{-15}$ N. Solo cuenta la componente de la velocidad perpendicular al campo.'
      };
    },
    unidad: '×10⁻¹⁵ N', tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una partícula de masa $m=2$ kg está en $\\vb r=(x,y,0)$ m y se mueve con velocidad $\\vb v=(-3y,\\,3x,\\,0)$ m/s (gira alrededor del eje $z$ con $\\omega=3$ rad/s). Escribe la componente $L_z$ de su momento angular $\\vb L=m\\,\\vb r\\times\\vb v$ en función de $x$ e $y$.',
    respuesta: '6*(x^2+y^2)', variables: ['x', 'y'], dominio: { x: [-2, 2], y: [-2, 2] },
    explicacion: '$L_z=m(xv_y-yv_x)=2\\,(x\\cdot3x-y\\cdot(-3y))=6(x^2+y^2)$ kg·m²/s. Es $m\\omega\\rho^2=I\\omega$, el momento de inercia de una masa puntual por la velocidad angular.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Un cuerpo gira con $\\boldsymbol\\omega=\\omega\\,\\vu z$ y $\\omega=2$ rad/s. Para un punto en $\\vb r=(x,y,z)$, escribe la componente $x$ de la aceleración centrípeta $\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\vb r)$.',
    respuesta: '-4*x', variables: ['x', 'y', 'z'], dominio: { x: [-2, 2], y: [-2, 2], z: [-2, 2] },
    explicacion: 'Con la regla BAC−CAB: $\\boldsymbol\\omega(\\boldsymbol\\omega\\cdot\\vb r)-\\omega^2\\vb r=(0,0,4z)-4(x,y,z)=(-4x,-4y,0)$. La componente $x$ es $-4x$: la aceleración apunta hacia el eje y vale $\\omega^2\\rho$.'
  }
]);
