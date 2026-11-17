/* Banco de preguntas — 1.8.2 Representaciones de grupos */
Quiz.registrar('1.8.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según el lema de Schur, si una matriz $A$ conmuta con todas las matrices $D(g)$ de una representación <strong>irreducible</strong> compleja, entonces…',
    opciones: ['$A$ es un múltiplo de la identidad', '$A$ es necesariamente nula', '$A$ es diagonal pero con entradas arbitrarias', '$A$ es una de las matrices $D(g)$'],
    correcta: 0,
    explicacion: 'Cualquier autoespacio de $A$ es invariante bajo todas las $D(g)$; por irreducibilidad es todo el espacio, así que $A=\\lambda I$. Físicamente: un hamiltoniano simétrico es constante (degenerado) dentro de cada irrep. La matriz nula es el caso de la segunda parte del lema (dos irreps no equivalentes).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(0, 3), b = r.int(0, 3), c = r.int(1, 3);
      const chi = [a + b + 2 * c, a + b - c, a - b];
      const pide = r.pick(['A_1', 'A_2', 'E']);
      const resp = pide === 'A_1' ? a : pide === 'A_2' ? b : c;
      return {
        enunciado: 'Una representación de $C_{3v}$ tiene carácter $\\chi=(' + chi.join(',\\ ') + ')$ en las clases $(E,\\ 2C_3,\\ 3\\sigma_v)$. ¿Cuántas veces contiene a la irrep $' + pide + '$? (Tabla: $A_1=(1,1,1)$, $A_2=(1,1,-1)$, $E=(2,-1,0)$.)',
        respuesta: resp,
        explicacion: '$a_\\mu=\\frac16\\sum_C|C|\\chi^{(\\mu)}(C)\\chi(C)$ con $|C|=1,2,3$. Resultado: $' + a + 'A_1+' + b + 'A_2+' + c + 'E$; comprobación de dimensión: $' + a + '+' + b + '+2\\cdot' + c + '=' + chi[0] + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const casos = [
        { g: 'D_4', o: 8, d: [1, 1, 1, 1], f: 2 },
        { g: 'T_d', o: 24, d: [1, 1, 2, 3], f: 3 },
        { g: 'C_{3v}', o: 6, d: [1, 1], f: 2 },
        { g: 'D_6', o: 12, d: [1, 1, 1, 1, 2], f: 2 },
        { g: 'O', o: 24, d: [1, 1, 2, 3], f: 3 }
      ];
      const c = r.pick(casos);
      return {
        enunciado: 'El grupo $' + c.g + '$ tiene orden ' + c.o + ' y ' + (c.d.length + 1) + ' clases de conjugación. Las dimensiones de todas sus irreps salvo una son ' + c.d.join(', ') + '. ¿Qué dimensión tiene la que falta?',
        respuesta: c.f,
        explicacion: 'Hay tantas irreps como clases y $\\sum_\\mu d_\\mu^2=|G|$: $' + c.d.map(function (x) { return x + '^2'; }).join('+') + '+d^2=' + c.o + '$, de donde $d=' + c.f + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El número de representaciones irreducibles no equivalentes de un grupo finito es igual a su número de clases de conjugación.',
    correcta: true,
    explicacion: 'Es una consecuencia de la ortogonalidad: los caracteres irreducibles forman una base ortonormal del espacio de funciones de clase, cuya dimensión es el número de clases.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El carácter de una representación depende de la base del espacio vectorial que se elija.',
    correcta: false,
    explicacion: 'Un cambio de base transforma $D(g)\\to SD(g)S^{-1}$, y la traza es invariante: $\\Tr(SDS^{-1})=\\Tr D$. Precisamente por eso el carácter es la «huella» de una representación salvo equivalencia.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué dimensión tienen todas las representaciones irreducibles (complejas) de un grupo abeliano?',
    opciones: ['1', '2', 'Igual al orden del grupo', 'Depende del grupo'],
    correcta: 0,
    explicacion: 'En un grupo abeliano cada $D(h)$ conmuta con todas las $D(g)$; por Schur $D(h)=\\lambda_hI$ en una irrep, y entonces cualquier recta es invariante: la irrep tiene dimensión 1. Por eso las traslaciones de una red solo dan «etiquetas» (el vector de Bloch), no degeneraciones.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'En el grupo $C_{2v}$ ($A_1$: $z$; $A_2$: $R_z$, $xy$; $B_1$: $x$, $R_y$; $B_2$: $y$, $R_x$), ¿qué modos de vibración fundamentales son <strong>activos en infrarrojo</strong>?',
    opciones: ['Los de simetría $A_1$', 'Los de simetría $B_1$', 'Los de simetría $B_2$', 'Los de simetría $A_2$'],
    correctas: [0, 1, 2],
    explicacion: 'Un modo es activo en IR si su irrep coincide con la de $x$, $y$ o $z$: $A_1$ ($z$), $B_1$ ($x$) y $B_2$ ($y$). Los modos $A_2$ son inactivos en IR (aunque sí activos en Raman, porque $xy$ es $A_2$).'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const N = r.int(3, 14);
      return {
        enunciado: '¿Cuántos modos normales de vibración tiene una molécula <strong>no lineal</strong> de ' + N + ' átomos?',
        respuesta: 3 * N - 6,
        explicacion: '$3N$ grados de libertad menos 3 traslaciones y 3 rotaciones: $3\\cdot' + N + '-6=' + (3 * N - 6) + '$. Para una molécula lineal serían $3N-5$ (solo hay 2 rotaciones).'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const cA = r.pick([[2, -1, 0], [1, 1, -1], [3, 0, 1], [2, -1, 0]]), cB = r.pick([[2, -1, 0], [1, 1, -1], [3, 0, 1]]);
      const k = r.int(0, 2), nombres = ['E', 'C_3', '\\sigma_v'];
      const p = cA[k] * cB[k];
      return {
        enunciado: 'En $C_{3v}$, una representación tiene carácter $(' + cA.join(',') + ')$ y otra $(' + cB.join(',') + ')$ en las clases $(E,2C_3,3\\sigma_v)$. ¿Cuánto vale el carácter de su producto tensorial en la clase de $' + nombres[k] + '$?',
        respuesta: p,
        tolAbs: 1e-9,
        explicacion: 'El carácter del producto tensorial es el producto de caracteres: $\\chi_{a\\otimes b}(g)=\\chi_a(g)\\chi_b(g)=' + cA[k] + '\\cdot(' + cB[k] + ')=' + p + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Las rotaciones de ángulo $\\theta$ en el plano actúan sobre $(x,y)$ con la matriz $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{pmatrix}$. Escribe el carácter $\\chi(\\theta)$ de esta representación (usa <code>theta</code> o θ).',
    respuesta: '2*cos(theta)', variables: ['theta'], dominio: { theta: [0, 6] },
    explicacion: '$\\chi(\\theta)=\\Tr R(\\theta)=2\\cos\\theta$. Para $C_{3v}$, con $\\theta=120^\\circ$, da $-1$: la entrada de la irrep $E$ en la clase $2C_3$. Para una reflexión la traza es 0.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es la clasificación de los modos de vibración del agua ($C_{2v}$, molécula en el plano $yz$)?',
    opciones: ['$2A_1+B_2$', '$3A_1$', '$A_1+A_2+B_1$', '$2A_1+A_2$'],
    correcta: 0,
    explicacion: '$\\chi_{3N}=(9,-1,1,3)$ da $\\Gamma_{3N}=3A_1+A_2+2B_1+3B_2$; quitando traslaciones $(A_1+B_1+B_2)$ y rotaciones $(A_2+B_1+B_2)$ queda $2A_1+B_2$: tensión simétrica y flexión ($A_1$) y tensión antisimétrica ($B_2$; muchos textos, con la molécula en el plano $xz$, la llaman $B_1$).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const a = [r.int(0, 3), r.int(0, 2), r.int(0, 2), r.int(0, 3)];
      if (a[0] + a[1] + a[2] + a[3] === 0) a[0] = 1;
      const T = [[1, 1, 1, 1], [1, 1, -1, -1], [1, -1, 1, -1], [1, -1, -1, 1]];
      const chi = [0, 1, 2, 3].map(function (k) { return a[0] * T[0][k] + a[1] * T[1][k] + a[2] * T[2][k] + a[3] * T[3][k]; });
      const n2 = a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3];
      return {
        enunciado: 'Una representación de $C_{2v}$ (orden 4, cuatro clases de un elemento) tiene carácter $\\chi=(' + chi.join(',') + ')$. Calcula $\\langle\\chi,\\chi\\rangle=\\frac14\\sum_g\\chi(g)^2$.',
        respuesta: n2,
        explicacion: '$\\frac14(' + chi.map(function (x) { return x + '^2'; }).join('+') + ')=' + n2 + '$. Coincide con $\\sum_\\mu a_\\mu^2$ ($a=(' + a.join(',') + ')$ para $A_1,A_2,B_1,B_2$). Solo vale 1 si la representación es irreducible.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En $C_{3v}$ el operador dipolar se transforma como $A_1(z)\\oplus E(x,y)$. Partiendo de un estado $A_1$, ¿a qué estado está <strong>prohibida</strong> una transición dipolar eléctrica?',
    opciones: ['A un estado $A_2$', 'A un estado $A_1$', 'A un estado $E$', 'No hay ninguna prohibida'],
    correcta: 0,
    explicacion: '$\\Gamma_{xyz}\\otimes A_1=A_1\\oplus E$, que no contiene a $A_2$. Las transiciones $A_1\\to A_1$ (luz polarizada en $z$) y $A_1\\to E$ (polarización en el plano $xy$) están permitidas.'
  },
  {
    tipo: 'multiple', dificultad: 3,
    enunciado: 'Para la irrep $E$ de $C_{3v}$, $E\\otimes E=A_1\\oplus A_2\\oplus E$. Marca las afirmaciones correctas.',
    opciones: ['La parte simétrica es $A_1\\oplus E$', 'La parte antisimétrica es $A_2$', 'La parte antisimétrica es $A_1$', 'La dimensión de la parte simétrica es 1'],
    correctas: [0, 1],
    explicacion: 'Con $\\chi_{\\mathrm{sim/anti}}(g)=\\frac12[\\chi(g)^2\\pm\\chi(g^2)]$: $\\chi_{\\mathrm{sim}}=(3,0,1)=A_1\\oplus E$ (dimensión 3) y $\\chi_{\\mathrm{anti}}=(1,1,-1)=A_2$ (dimensión 1).'
  }
]);
