/* Banco de preguntas — 5.3.1 Momento angular, espín y acoplamiento espín-órbita */
Quiz.registrar('5.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el resultado de $[J_y,J_z]$ con el convenio $[J_i,J_j]=\\ii\\hbar\\epsilon_{ijk}J_k$?',
    opciones: ['$\\ii\\hbar J_x$', '$-\\ii\\hbar J_x$', '$\\ii\\hbar J_y$', '$0$'],
    correcta: 0,
    explicacion: '$(y,z,x)$ es una permutación cíclica de $(x,y,z)$, así que $\\epsilon_{yzx}=+1$ y $[J_y,J_z]=\\ii\\hbar J_x$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const dosj = r.int(1, 9), j = dosj / 2;
      return {
        enunciado: 'Un estado tiene momento angular $j=' + (dosj % 2 ? dosj + '/2' : j) + '$. ¿Cuánto vale $\\mathbf J^2$ en unidades de $\\hbar^2$?',
        respuesta: j * (j + 1),
        explicacion: '$\\mathbf J^2=j(j+1)\\hbar^2=' + j + '\\times' + (j + 1) + '\\,\\hbar^2=' + (j * (j + 1)) + '\\,\\hbar^2$. No es $j^2$: la diferencia $j\\hbar^2$ procede de las fluctuaciones de $J_x$ y $J_y$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const j = r.pick([1, 1.5, 2, 2.5, 3]);
      const ms = []; for (let m = -j; m < j - 1e-9; m++) ms.push(m);
      const m = r.pick(ms), v = Math.sqrt(j * (j + 1) - m * (m + 1));
      const f = function (x) { return Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : (x < 0 ? '-' : '') + Math.round(Math.abs(2 * x)) + '/2'; };
      return {
        enunciado: 'Calcula $\\mel{j,m+1}{J_+}{j,m}$ en unidades de $\\hbar$ para $j=' + f(j) + '$, $m=' + f(m) + '$.',
        respuesta: v,
        explicacion: '$\\sqrt{j(j+1)-m(m+1)}=\\sqrt{' + (j * (j + 1)) + '-(' + (m * (m + 1)) + ')}=' + v.toFixed(4) + '$ (fase positiva de Condon-Shortley).'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En el estado $\\ket{j,m=j}$ el vector momento angular apunta exactamente según el eje $z$.',
    correcta: false,
    explicacion: 'El módulo es $\\sqrt{j(j+1)}\\,\\hbar\\gt j\\hbar$ y $\\expval{J_x^2}=\\expval{J_y^2}=j\\hbar^2/2\\neq0$. Las componentes no conmutan, así que no pueden estar todas definidas.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const g = r.int(10, 170);
      const p = Math.cos(g * Math.PI / 360) ** 2;
      return {
        enunciado: 'Un átomo sale de un Stern-Gerlach en el estado «$+$» según $\\hat{\\mathbf n}$. Un segundo aparato mide el espín según un eje que forma ' + g + '° con $\\hat{\\mathbf n}$. ¿Probabilidad de obtener «$+$»?',
        respuesta: p,
        explicacion: '$P_+=\\cos^2(\\gamma/2)=\\tfrac12(1+\\cos\\gamma)=' + p.toFixed(4) + '$. Los ángulos de la esfera de Bloch son el doble de los del espinor.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades cumplen las matrices de Pauli? Marca todas las correctas.',
    opciones: ['$\\sigma_i^2=I$', '$\\sigma_x\\sigma_y=\\ii\\sigma_z$', '$\\sigma_x\\sigma_y=\\sigma_y\\sigma_x$', '$\\operatorname{Tr}\\sigma_i=0$', '$\\det\\sigma_i=+1$'],
    correctas: [0, 1, 3],
    explicacion: 'De $\\sigma_i\\sigma_j=\\delta_{ij}+\\ii\\epsilon_{ijk}\\sigma_k$: $\\sigma_i^2=I$ y $\\sigma_x\\sigma_y=\\ii\\sigma_z=-\\sigma_y\\sigma_x$ (anticonmutan). Tienen autovalores $\\pm1$: traza $0$ y determinante $-1$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un espín 1/2 se gira un ángulo $2\\pi$ alrededor de cualquier eje. El espinor resultante es…',
    opciones: ['$-\\chi$', '$\\chi$', '$\\ii\\chi$', 'depende del eje'],
    correcta: 0,
    explicacion: '$U(2\\pi)=\\cos\\pi\\,I-\\ii\\sin\\pi\\,\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma=-I$. El vector de Bloch vuelve a su sitio, pero el espinor cambia de signo; hace falta $4\\pi$ para la identidad. Se ha observado en interferometría de neutrones.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const B = Math.round(r.uniform(0.05, 1.5) * 100) / 100;
      const f = 2.00231930436 * 9.2740100783e-24 * B / 6.62607015e-34 / 1e9;
      return {
        enunciado: 'Calcula la frecuencia de precesión de Larmor $f_L$ de un electrón libre en $B=' + B + '\\ \\mathrm T$ ($g_s=2.0023$).',
        respuesta: f,
        explicacion: '$f_L=g_s\\mu_BB/h=28.02\\ \\mathrm{GHz/T}\\times' + B + '\\ \\mathrm T=' + f.toFixed(3) + '\\ \\mathrm{GHz}$.'
      };
    },
    unidad: 'GHz', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el experimento de Stern-Gerlach con átomos de plata se observaron dos manchas. ¿A qué se debe?',
    opciones: ['Al espín $s=1/2$ del electrón de valencia ($\\ell=0$)', 'Al momento orbital $\\ell=1$ del electrón de valencia', 'Al espín del núcleo de plata', 'A la carga neta de los átomos'],
    correcta: 0,
    explicacion: 'La plata tiene un electrón $5s$ ($\\ell=0$) fuera de capas cerradas; su espín da $2s+1=2$ componentes. Un $\\ell=1$ daría tres manchas. El momento nuclear es unas 2000 veces menor.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const l = r.int(1, 4);
      return {
        enunciado: 'Un electrón con $\\ell=' + l + '$ tiene $H_{SO}=\\zeta\\,\\mathbf L\\cdot\\mathbf S/\\hbar^2$. ¿Cuánto vale la separación $E_{j=\\ell+1/2}-E_{j=\\ell-1/2}$ en unidades de $\\zeta$?',
        respuesta: l + 0.5,
        explicacion: '$\\expval{\\mathbf L\\cdot\\mathbf S}/\\hbar^2=\\ell/2$ para $j=\\ell+\\frac12$ y $-(\\ell+1)/2$ para $j=\\ell-\\frac12$; la diferencia es $\\ell+\\frac12=' + (l + 0.5) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Con acoplamiento espín-órbita, $L_z$ y $S_z$ siguen siendo constantes del movimiento por separado.',
    correcta: false,
    explicacion: '$\\mathbf L\\cdot\\mathbf S$ no conmuta con $L_z$ ni con $S_z$ (por ejemplo $[L_xS_x,L_z]=-\\ii\\hbar L_yS_x$), pero sí con $J_z=L_z+S_z$ y con $\\mathbf J^2$. Por eso los niveles se etiquetan con $j$ y $m_j$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Un espín parte de $\\ket{+x}$ en un campo $\\mathbf B\\parallel\\hat{\\mathbf z}$ ($H=\\omega S_z$). Escribe $\\expval{S_y}(t)$ en unidades de $\\hbar$ (usa <code>w</code> para $\\omega$ y <code>t</code>).',
    respuesta: 'sin(w*t)/2', variables: ['w', 't'], dominio: { w: [0.5, 2], t: [0, 3] },
    explicacion: '$\\chi(t)=\\frac1{\\sqrt2}(\\e^{-\\ii\\omega t/2},\\e^{\\ii\\omega t/2})$, $a^*b=\\frac12\\e^{\\ii\\omega t}$, así que $\\expval{S_y}=\\frac\\hbar2\\cdot2\\operatorname{Im}(a^*b)=\\frac\\hbar2\\sin\\omega t$: precesión antihoraria vista desde $+z$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Por qué el momento angular <em>orbital</em> no puede tener $\\ell$ semientero?',
    opciones: ['Porque $L_z=-\\ii\\hbar\\partial_\\varphi$ exige $\\e^{\\ii m\\varphi}$ univaluada al girar $2\\pi$, luego $m$ entero', 'Porque el álgebra $[L_i,L_j]=\\ii\\hbar\\epsilon_{ijk}L_k$ lo prohíbe', 'Porque $\\mathbf L^2$ no sería hermítico', 'Porque violaría el principio de incertidumbre'],
    correcta: 0,
    explicacion: 'El álgebra admite $j$ semientero (el espín lo usa). Lo que excluye los semienteros en $\\mathbf L$ es que la función de onda en el espacio ha de ser univaluada: $\\e^{\\ii m(\\varphi+2\\pi)}=\\e^{\\ii m\\varphi}$.'
  }
]);
