/* Banco de preguntas — 1.8.3 Grupos y álgebras de Lie: SO(2), SO(3), SU(2) */
Quiz.registrar('1.8.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con el convenio del curso, $R(\\theta,\\hat{\\mathbf n})=\\e^{-\\ii\\theta\\,\\hat{\\mathbf n}\\cdot\\mathbf J}$. ¿Qué relaciones de conmutación cumplen los generadores de $SO(3)$?',
    opciones: ['$[J_i,J_j]=\\ii\\epsilon_{ijk}J_k$', '$[J_i,J_j]=0$', '$[J_i,J_j]=\\epsilon_{ijk}J_k$ sin factor $\\ii$, con $J_k$ hermíticas', '$[J_i,J_j]=\\delta_{ij}I$'],
    correcta: 0,
    explicacion: 'Con $(J_k)_{ij}=-\\ii\\epsilon_{kij}$ (hermíticas) se obtiene $[J_i,J_j]=\\ii\\epsilon_{ijk}J_k$. Sin el factor $\\ii$ el conmutador de dos matrices hermíticas sería antihermítico y no podría ser hermítico: la tercera opción es incoherente. La versión $[X_i,X_j]=\\epsilon_{ijk}X_k$ vale para generadores antihermíticos $X=-\\ii J$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const j2 = r.int(0, 9), j = j2 / 2;
      return {
        enunciado: '¿Cuál es la dimensión de la representación irreducible de $SU(2)$ de espín $j=' + (j2 % 2 ? j2 + '/2' : j) + '$?',
        respuesta: j2 + 1,
        explicacion: 'La irrep de espín $j$ tiene los estados $m=-j,-j+1,\\ldots,j$: en total $2j+1=' + (j2 + 1) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const j2 = r.int(1, 8), j = j2 / 2;
      const m2 = -j2 + 2 * r.int(0, j2 - 1), m = m2 / 2;
      const v = Math.sqrt((j - m) * (j + m + 1));
      const fr = function (x2) { return x2 % 2 ? (x2 < 0 ? '-' : '') + Math.abs(x2) + '/2' : String(x2 / 2); };
      return {
        enunciado: 'Calcula el elemento de matriz $\\langle j,m+1|J_+|j,m\\rangle$ para $j=' + fr(j2) + '$ y $m=' + fr(m2) + '$.',
        respuesta: v,
        explicacion: '$\\sqrt{(j-m)(j+m+1)}=\\sqrt{(' + fr(j2) + '-(' + fr(m2) + '))(' + fr(j2) + '+(' + fr(m2) + ')+1)}=' + v.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una rotación de $2\\pi$ alrededor de cualquier eje actúa sobre un espinor de espín $\\tfrac12$ como la identidad.',
    correcta: false,
    explicacion: '$U(2\\pi)=\\cos\\pi\\,I-\\ii\\sin\\pi\\,\\hat{\\mathbf n}\\cdot\\boldsymbol\\sigma=-I$: el espinor cambia de signo. Hace falta $4\\pi$ para volver a la identidad. El signo se observa en interferometría de neutrones.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.int(2, 6);
      return {
        enunciado: '¿Cuántos generadores (dimensión del álgebra de Lie) tiene el grupo $SU(' + n + ')$?',
        respuesta: n * n - 1,
        explicacion: 'Una matriz $n\\times n$ hermítica tiene $n^2$ parámetros reales; la condición de traza nula (por $\\det U=1$) quita uno: $n^2-1=' + (n * n - 1) + '$. Para $SU(2)$, 3 (las matrices de Pauli); para $SU(3)$, 8 (las de Gell-Mann).'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = Math.round(r.uniform(0.02, 0.09) * 1000) / 1000, b = Math.round(r.uniform(0.02, 0.09) * 1000) / 1000;
      return {
        enunciado: 'Con la aproximación de segundo orden del álgebra de Lie, ¿qué ángulo (en rad) tiene el conmutador de grupo $R_x(\\alpha)R_y(\\beta)R_x(-\\alpha)R_y(-\\beta)$ para $\\alpha=' + a + '$ rad y $\\beta=' + b + '$ rad?',
        respuesta: a * b,
        explicacion: '$\\e^A\\e^B\\e^{-A}\\e^{-B}\\approx I+[A,B]$ con $A=-\\ii\\alpha J_x$, $B=-\\ii\\beta J_y$: $[A,B]=-\\ii\\alpha\\beta J_z$, una rotación de ángulo $\\alpha\\beta=' + (a * b).toFixed(6) + '$ rad alrededor de $z$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es el núcleo del homomorfismo $SU(2)\\to SO(3)$, $U\\mapsto R(U)$ con $R_{ij}=\\tfrac12\\Tr(\\sigma_iU\\sigma_jU^\\dagger)$?',
    opciones: ['$\\{I,-I\\}$', '$\\{I\\}$', 'Todo $U(1)$', 'Las matrices diagonales de $SU(2)$'],
    correcta: 0,
    explicacion: '$R(U)=I$ exige que $U$ conmute con todas las $\\sigma_i$, luego $U=\\lambda I$ (Schur), y $\\det U=1$ da $\\lambda=\\pm1$. Por eso $SO(3)\\cong SU(2)/\\{\\pm I\\}$: cada rotación corresponde a dos elementos de $SU(2)$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre $SU(2)$ y $SO(3)$.',
    opciones: ['Tienen la misma álgebra de Lie', '$SU(2)$ es topológicamente la esfera $S^3$', 'Los espines semienteros son representaciones de $SO(3)$', 'Un lazo de rotaciones de $2\\pi$ en $SO(3)$ no se puede contraer a un punto'],
    correctas: [0, 1, 3],
    explicacion: 'Ambos tienen $[J_i,J_j]=\\ii\\epsilon_{ijk}J_k$. $SU(2)=\\{q_0^2+q_1^2+q_2^2+q_3^2=1\\}=S^3$. Los $j$ semienteros cumplen $D(2\\pi)=-I$, así que no son representaciones (univaluadas) de $SO(3)$. El lazo de $2\\pi$ es no contraíble ($\\pi_1(SO(3))=\\Z_2$); el de $4\\pi$ sí lo es.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const j = r.pick([0.5, 1, 1.5, 2]);
      const th = r.pick([Math.PI / 3, Math.PI / 2, 2 * Math.PI / 3, Math.PI]);
      const ths = { [Math.PI / 3]: '\\pi/3', [Math.PI / 2]: '\\pi/2', [2 * Math.PI / 3]: '2\\pi/3', [Math.PI]: '\\pi' }[th];
      let v = Math.sin((j + 0.5) * th) / Math.sin(th / 2);
      if (Math.abs(v) < 1e-12) v = 0;
      return {
        enunciado: 'Calcula el carácter $\\chi_j(\\theta)=\\dfrac{\\sin((j+\\frac12)\\theta)}{\\sin(\\theta/2)}$ para $j=' + (j % 1 ? (2 * j) + '/2' : j) + '$ y $\\theta=' + ths + '$.',
        respuesta: v,
        tolAbs: 1e-6,
        explicacion: 'Sustituyendo, $\\chi=' + v.toFixed(4) + '$. Equivale a sumar $\\e^{-\\ii m\\theta}$ para $m=-j,\\ldots,j$. Comprobación con $j=1$: $1+2\\cos\\theta$.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para $U(\\theta)=\\e^{-\\ii\\theta\\sigma_z/2}$, escribe $\\operatorname{Re}\\,U_{11}(\\theta)$ en función de $\\theta$ (usa <code>theta</code> o θ).',
    respuesta: 'cos(theta/2)', variables: ['theta'], dominio: { theta: [0, 12] },
    explicacion: '$U=\\operatorname{diag}(\\e^{-\\ii\\theta/2},\\e^{\\ii\\theta/2})$, así que $U_{11}=\\cos(\\theta/2)-\\ii\\sin(\\theta/2)$ y su parte real es $\\cos(\\theta/2)$: periodo $4\\pi$, no $2\\pi$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cómo se descompone el producto de dos espines $\\tfrac12$?',
    opciones: ['$0\\oplus1$ (singlete y triplete)', '$\\tfrac12\\oplus\\tfrac12$', '$1\\oplus1$', '$0\\oplus\\tfrac12\\oplus1$'],
    correcta: 0,
    explicacion: 'Serie de Clebsch-Gordan: $J$ va de $|j_1-j_2|=0$ a $j_1+j_2=1$. Dimensiones: $2\\times2=1+3$. El singlete es antisimétrico y el triplete simétrico bajo el intercambio de los dos espines.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const j1 = r.pick([0.5, 1, 1.5, 2, 2.5]), j2 = r.pick([0.5, 1, 1.5, 2]);
      const n = Math.round(2 * Math.min(j1, j2)) + 1;
      const fr = function (x) { return x % 1 ? (2 * x) + '/2' : String(x); };
      return {
        enunciado: '¿Cuántos multipletes irreducibles aparecen en el producto $' + fr(j1) + '\\otimes' + fr(j2) + '$ de representaciones de $SU(2)$?',
        respuesta: n,
        explicacion: '$J$ toma los valores $|j_1-j_2|,\\ldots,j_1+j_2$ en pasos de 1: son $2\\min(j_1,j_2)+1=' + n + '$ multipletes.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si el hamiltoniano de un sistema es invariante bajo todas las rotaciones, el momento angular total se conserva y cada nivel de energía tiene una degeneración $2j+1$ (salvo degeneraciones accidentales adicionales).',
    correcta: true,
    explicacion: 'Invariancia bajo rotaciones significa $[H,\\mathbf J]=0$: $\\mathbf J$ se conserva (Noether) y, por el lema de Schur, $H$ es constante en cada irrep, que tiene $2j+1$ estados. En el hidrógeno hay degeneración adicional por una simetría oculta, $SO(4)$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un neutrón de $v=2200$ m/s cruza una región de $L=2.0$ cm con un campo $B$ perpendicular a su espín ($|\\gamma_n|=1.832\\times10^8\\ \\mathrm{s^{-1}T^{-1}}$). ¿Qué campo (en mT) hace que el espín precese exactamente $4\\pi$?',
    respuesta: 7.545, unidad: 'mT', tolerancia: 0.01,
    explicacion: '$\\theta=\\gamma_nBL/v=4\\pi\\Rightarrow B=4\\pi v/(\\gamma_nL)=4\\pi\\cdot2200/(1.832\\times10^8\\cdot0.020)=7.54\\times10^{-3}$ T. Con la mitad de ese campo ($2\\pi$), el espinor cambia de signo y la figura de interferencia se invierte.'
  }
]);
