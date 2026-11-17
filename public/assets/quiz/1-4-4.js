/* Banco de preguntas — 1.4.4 Introducción a los tensores */
Quiz.registrar('1.4.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con el convenio de Einstein, ¿qué significa la expresión $A_{ij}x_j$ en tres dimensiones?',
    opciones: ['$\\sum_{j=1}^3A_{ij}x_j$, una magnitud con un índice libre $i$ (un vector)', '$A_{ij}x_j$ para un valor fijo de $j$, sin sumar', '$\\sum_{i=1}^3\\sum_{j=1}^3A_{ij}x_j$, un escalar', 'Una expresión mal formada, porque $i$ aparece una sola vez'],
    correcta: 0,
    explicacion: 'El índice repetido $j$ es mudo y se suma; el índice $i$, que aparece una vez, es libre: la expresión tiene tres componentes, una por cada valor de $i$. Es el producto de la matriz $A$ por el vector $\\mathbf x$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)], b = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)];
      const c = a[0] * b[1] - a[1] * b[0];
      return {
        enunciado: 'Sean $\\mathbf a=(' + a.join(',\\,') + ')$ y $\\mathbf b=(' + b.join(',\\,') + ')$. Calcula $\\varepsilon_{3jk}a_jb_k$.',
        respuesta: c, tolAbs: 1e-9,
        explicacion: 'Es la componente $z$ del producto vectorial: solo sobreviven $(j,k)=(1,2)$ con $+1$ y $(2,1)$ con $-1$, así que $\\varepsilon_{3jk}a_jb_k=a_1b_2-a_2b_1=' + c + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La traza $T_{ii}$ de un tensor cartesiano de rango 2 tiene el mismo valor en todos los sistemas de ejes obtenidos por rotación.',
    correcta: true,
    explicacion: '$T\'_{ii}=R_{ik}R_{il}T_{kl}=\\delta_{kl}T_{kl}=T_{kk}$, usando la ortogonalidad $R_{ik}R_{il}=\\delta_{kl}$. La traza es un escalar (un invariante), igual que el determinante y los autovalores.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const xx = r.int(1, 6), yy = r.int(-3, 3), xy = r.int(-3, 3), deg = r.pick([30, 45, 60, 90]);
      const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      let v = xx * c * c + 2 * xy * s * c + yy * s * s; if (Math.abs(v) < 1e-12) v = 0;
      return {
        enunciado: 'Un tensor simétrico 2D tiene componentes $T_{xx}=' + xx + '$, $T_{yy}=' + yy + '$, $T_{xy}=' + xy + '$. Calcula $T\'_{11}$ en unos ejes girados $' + deg + '^\\circ$ en sentido antihorario.',
        respuesta: v, tolAbs: 1e-6,
        explicacion: '$T\'_{11}=\\hat{\\mathbf e}\'_1\\cdot T\\hat{\\mathbf e}\'_1$ con $\\hat{\\mathbf e}\'_1=(\\cos' + deg + '^\\circ,\\sin' + deg + '^\\circ)$: $T\'_{11}=T_{xx}\\cos^2\\alpha+2T_{xy}\\sin\\alpha\\cos\\alpha+T_{yy}\\sin^2\\alpha\\approx' + v.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La identidad $\\varepsilon_{ijk}\\varepsilon_{klm}$ es igual a…',
    opciones: ['$\\delta_{il}\\delta_{jm}-\\delta_{im}\\delta_{jl}$', '$\\delta_{il}\\delta_{jm}+\\delta_{im}\\delta_{jl}$', '$\\delta_{ij}\\delta_{lm}-\\delta_{il}\\delta_{jm}$', '$2\\delta_{il}\\delta_{jm}$'],
    correcta: 0,
    explicacion: 'Es antisimétrica en $(i,j)$ y en $(l,m)$, como $\\varepsilon_{ijk}$ y $\\varepsilon_{klm}$; vale $+1$ si $(l,m)=(i,j)$ con $i\\neq j$ y $-1$ si $(l,m)=(j,i)$. Es la base de la regla «BAC-CAB».'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas magnitudes son tensores de rango 2 simétricos? Marca todas.',
    opciones: ['El tensor de inercia $I_{ij}$', 'El tensor de tensiones $\\sigma_{ij}$ (sin pares de volumen)', 'La delta de Kronecker $\\delta_{ij}$', 'El tensor $A_{ij}=\\varepsilon_{ijk}\\omega_k$', 'La métrica $g_{ij}$'],
    correctas: [0, 1, 2, 4],
    explicacion: '$I_{ij}=\\int\\rho(r^2\\delta_{ij}-x_ix_j)\\dd V$ es simétrico; $\\sigma_{ij}$ lo es por el balance de momento angular; $\\delta_{ij}$ y $g_{ij}=\\mathbf e_i\\cdot\\mathbf e_j$ también. $\\varepsilon_{ijk}\\omega_k$ es antisimétrico: es el tensor asociado a un vector axial (como la matriz del producto vectorial $\\boldsymbol\\omega\\times$).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m = r.pick([0.5, 1, 2]), d = r.pick([0.5, 1, 1.5]);
      // dos masas m en (d, d, 0) y (−d, −d, 0): I_xy = −2 m d²
      const v = -2 * m * d * d;
      return {
        enunciado: 'Dos masas de $' + m + '$ kg están en $(' + d + ',\\,' + d + ',\\,0)$ m y $(-' + d + ',\\,-' + d + ',\\,0)$ m. Calcula el producto de inercia $I_{xy}=-\\sum m\\,x\\,y$.',
        respuesta: v, unidad: 'kg·m²',
        explicacion: 'Cada masa contribuye $-m\\,xy=-' + m + '\\cdot' + (d * d) + '$, y ambas igual (el signo de $x$ y de $y$ cambia a la vez). $I_{xy}=' + v + '$ kg·m². Un producto de inercia no nulo indica que $x$ e $y$ no son ejes principales.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const s0 = r.pick([50, 80, 100, 120, 200]), deg = r.pick([0, 30, 45, 60]);
      const a = deg * Math.PI / 180;
      let tau = s0 * Math.cos(a) * Math.sin(a); if (Math.abs(tau) < 1e-9) tau = 0;
      return {
        enunciado: 'Una barra está sometida a tracción uniaxial $\\sigma=\\operatorname{diag}(' + s0 + ',0,0)$ MPa. Calcula la tensión cortante $\\tau$ sobre un plano cuya normal forma un ángulo de $' + deg + '^\\circ$ con el eje de la barra (el eje $x$).',
        respuesta: tau, unidad: 'MPa', tolAbs: 1e-6,
        explicacion: 'Con $\\hat{\\mathbf n}=(\\cos\\alpha,\\sin\\alpha,0)$: $\\mathbf t=(\\sigma_0\\cos\\alpha,0,0)$, $\\sigma_n=\\sigma_0\\cos^2\\alpha$ y $\\tau=\\sqrt{\\abs{\\mathbf t}^2-\\sigma_n^2}=\\sigma_0\\abs{\\cos\\alpha\\sin\\alpha}\\approx' + tau.toFixed(2) + '$ MPa. Es máxima, $\\sigma_0/2$, a $45^\\circ$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En una base no ortonormal, las componentes contravariantes $a^i$ y las covariantes $a_i$ de un vector coinciden siempre.',
    correcta: false,
    explicacion: 'Falso. $a_i=g_{ij}a^j$, y solo coinciden si $g_{ij}=\\delta_{ij}$ (base ortonormal). Por ejemplo, con $\\mathbf e_1=(1,0)$, $\\mathbf e_2=(1,1)$ y $\\mathbf a=(2,3)$: $a^i=(-1,3)$ y $a_i=(2,5)$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Bajo un cambio general de coordenadas $x\'^i(x)$, ¿cómo transforman las componentes del gradiente de un escalar, $\\partial_if$?',
    opciones: ['Como un vector covariante: $\\partial\'_if=\\frac{\\partial x^j}{\\partial x\'^i}\\partial_jf$', 'Como un vector contravariante: $\\partial\'_if=\\frac{\\partial x\'^i}{\\partial x^j}\\partial_jf$', 'No cambian', 'Como un tensor de rango 2'],
    correcta: 0,
    explicacion: 'Por la regla de la cadena aparece la matriz $\\partial x^j/\\partial x\'^i$, la inversa de la que transforma los desplazamientos. Por eso el gradiente es el prototipo de vector covariante (índice abajo) y $\\dd f=\\partial_if\\,\\dd x^i$ es invariante.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const ct = r.int(4, 10), x = r.int(0, 3), y = r.int(0, 3), z = r.int(0, 2);
      const s2 = ct * ct - x * x - y * y - z * z;
      return {
        enunciado: 'Con la métrica de Minkowski $\\eta_{\\mu\\nu}=\\operatorname{diag}(1,-1,-1,-1)$, calcula el intervalo $s^2=\\eta_{\\mu\\nu}x^\\mu x^\\nu$ para $x^\\mu=(' + ct + ',\\,' + x + ',\\,' + y + ',\\,' + z + ')$ m.',
        respuesta: s2, unidad: 'm²', tolAbs: 1e-9,
        explicacion: '$s^2=(ct)^2-x^2-y^2-z^2=' + (ct * ct) + '-' + (x * x) + '-' + (y * y) + '-' + (z * z) + '=' + s2 + '$ m². ' + (s2 > 0 ? 'Positivo: separación temporal.' : (s2 < 0 ? 'Negativo: separación espacial.' : 'Nulo: los sucesos están sobre el cono de luz.'))
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En coordenadas polares la métrica es $g=\\operatorname{diag}(1,r^2)$. Una partícula de masa $m$ tiene velocidad contravariante $(\\dot r,\\dot\\varphi)$. Escribe la componente covariante $m\\,v_\\varphi=m\\,g_{\\varphi\\varphi}\\dot\\varphi$ en función de <code>m</code>, <code>r</code> y <code>w</code> (donde <code>w</code> $=\\dot\\varphi$).',
    respuesta: 'm*r^2*w', variables: ['m', 'r', 'w'], dominio: { m: [0.5, 3], r: [0.5, 3], w: [0.5, 3] },
    explicacion: '$v_\\varphi=g_{\\varphi\\varphi}v^\\varphi=r^2\\dot\\varphi$, así que $m\\,v_\\varphi=mr^2\\dot\\varphi$: es el momento angular. Los momentos conjugados de la mecánica analítica son componentes covariantes.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un sólido gira con $\\boldsymbol\\omega$ fija en el espacio. ¿Cuándo es $\\mathbf L$ paralelo a $\\boldsymbol\\omega$?',
    opciones: ['Cuando $\\boldsymbol\\omega$ apunta a lo largo de un eje principal del tensor de inercia', 'Siempre, porque $\\mathbf L=I\\boldsymbol\\omega$', 'Solo si el cuerpo es una esfera', 'Nunca, salvo que $\\boldsymbol\\omega=\\mathbf 0$'],
    correcta: 0,
    explicacion: '$\\mathbf L=I\\boldsymbol\\omega$ es paralelo a $\\boldsymbol\\omega$ exactamente cuando $\\boldsymbol\\omega$ es autovector de $I$. Para una esfera (o un cubo homogéneo respecto a su centro) todo eje es principal; en general solo tres direcciones ortogonales lo son.'
  }
]);
