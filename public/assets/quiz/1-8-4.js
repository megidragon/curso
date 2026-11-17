/* Banco de preguntas — 1.8.4 SU(3) y simetrías internas */
Quiz.registrar('1.8.4', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const Q = { u: 2 / 3, d: -1 / 3, s: -1 / 3 };
      const qs = [r.pick(['u', 'd', 's']), r.pick(['u', 'd', 's']), r.pick(['u', 'd', 's'])].sort(function (a, b) { return 'uds'.indexOf(a) - 'uds'.indexOf(b); });
      const q = Math.round(3 * (Q[qs[0]] + Q[qs[1]] + Q[qs[2]])) / 3;
      return {
        enunciado: '¿Qué carga eléctrica (en unidades de $e$) tiene un barión formado por los quarks $' + qs.join('') + '$?',
        respuesta: Math.abs(q) < 1e-12 ? 0 : q, tolAbs: 1e-6,
        explicacion: 'Con $Q_u=+\\tfrac23$ y $Q_d=Q_s=-\\tfrac13$: $Q=' + qs.map(function (x) { return x === 'u' ? '\\tfrac23' : '(-\\tfrac13)'; }).join('+') + '=' + Math.round(q) + '$. Los bariones siempre tienen carga entera.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const I3 = r.pick([-1.5, -1, -0.5, 0, 0.5, 1, 1.5]), Y = r.pick([-2, -1, 0, 1]);
      const q = I3 + Y / 2;
      return {
        enunciado: 'Un hadrón tiene $I_3=' + I3 + '$ e hipercarga $Y=' + Y + '$. Según la relación de Gell-Mann–Nishijima, ¿cuál es su carga?',
        respuesta: Math.abs(q) < 1e-12 ? 0 : q, tolAbs: 1e-6,
        explicacion: '$Q=I_3+Y/2=' + I3 + '+(' + Y + ')/2=' + q + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const p = r.int(0, 4), q = r.int(0, 3);
      const d = (p + 1) * (q + 1) * (p + q + 2) / 2;
      return {
        enunciado: '¿Cuál es la dimensión de la representación irreducible $(p,q)=(' + p + ',' + q + ')$ de $SU(3)$?',
        respuesta: d,
        explicacion: '$\\dim(p,q)=\\frac{(p+1)(q+1)(p+q+2)}2=\\frac{' + (p + 1) + '\\cdot' + (q + 1) + '\\cdot' + (p + q + 2) + '}2=' + d + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿En qué se descompone el producto de un quark y un antiquark de sabor, $\\mathbf3\\otimes\\bar{\\mathbf3}$?',
    opciones: ['$\\mathbf8\\oplus\\mathbf1$', '$\\mathbf6\\oplus\\bar{\\mathbf3}$', '$\\mathbf{10}\\oplus\\mathbf8\\oplus\\mathbf8\\oplus\\mathbf1$', '$\\mathbf9$ (irreducible)'],
    correcta: 0,
    explicacion: 'Los 9 estados $q\\bar q$ forman un octeto (los mesones $\\pi$, $K$, $\\eta_8$) y un singlete ($\\eta_1\\propto u\\bar u+d\\bar d+s\\bar s$). $\\mathbf6\\oplus\\bar{\\mathbf3}$ es $\\mathbf3\\otimes\\mathbf3$ y la tercera opción es $\\mathbf3\\otimes\\mathbf3\\otimes\\mathbf3$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La simetría $SU(3)$ de sabor ($u,d,s$) es una simetría exacta de la naturaleza, igual que la $SU(3)$ de color.',
    correcta: false,
    explicacion: 'La de sabor es aproximada: el quark $s$ es bastante más pesado que $u$ y $d$, y por eso las masas dentro de un multiplete difieren en cientos de MeV. La de color es exacta y es la simetría gauge de la QCD.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula la constante de estructura $f_{458}$ de $SU(3)$ (normalización $\\Tr(\\lambda_a\\lambda_b)=2\\delta_{ab}$).',
    respuesta: 'sqrt(3)/2', tolerancia: 0.002,
    explicacion: '$[\\lambda_4,\\lambda_5]=2\\ii\\operatorname{diag}(1,0,-1)=2\\ii(\\tfrac12\\lambda_3+\\tfrac{\\sqrt3}2\\lambda_8)$, de donde $f_{458}=\\sqrt3/2\\approx0.866$ (y $f_{453}=\\tfrac12$).'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca los multipletes que aparecen en la descomposición de tres quarks, $\\mathbf3\\otimes\\mathbf3\\otimes\\mathbf3$.',
    opciones: ['$\\mathbf{10}$', '$\\mathbf8$ (dos veces)', '$\\mathbf1$', '$\\mathbf{27}$', '$\\bar{\\mathbf3}$'],
    correctas: [0, 1, 2],
    explicacion: '$\\mathbf3\\otimes\\mathbf3\\otimes\\mathbf3=(\\mathbf6\\oplus\\bar{\\mathbf3})\\otimes\\mathbf3=\\mathbf{10}\\oplus\\mathbf8\\oplus\\mathbf8\\oplus\\mathbf1$, con $27=10+8+8+1$. Los bariones ligeros ocupan el $\\mathbf{10}$ (espín $\\tfrac32$) y un $\\mathbf8$ (espín $\\tfrac12$).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué la $\\Omega^-$ ($sss$, 1672 MeV) solo se desintegra por interacción débil?',
    opciones: ['Porque el estado más ligero con extrañeza $-3$ y número bariónico 1 ($\\Xi+\\bar K$, unos 1810 MeV) es más pesado que ella', 'Porque tiene carga negativa', 'Porque su espín es $\\tfrac32$', 'Porque la interacción fuerte no actúa sobre el quark $s$'],
    correcta: 0,
    explicacion: 'La interacción fuerte conserva la extrañeza. Un estado final con $S=-3$ y $B=1$ necesita al menos un $\\Xi$ ($S=-2$) y un $\\bar K$ ($S=-1$): $1314.9+493.7\\approx1809$ MeV $\\gt1672$ MeV. Solo queda la débil ($\\Delta S=1$), por ejemplo $\\Omega^-\\to\\Lambda K^-$, con vida media $\\approx8.2\\times10^{-11}$ s.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const p = r.pick([[1, 0], [1, 1], [2, 0], [3, 0], [2, 1], [2, 2]]);
      const c = (p[0] * p[0] + p[1] * p[1] + p[0] * p[1] + 3 * p[0] + 3 * p[1]) / 3;
      return {
        enunciado: 'Calcula el Casimir cuadrático $C_2(p,q)=\\frac{p^2+q^2+pq+3p+3q}3$ de la irrep $(' + p[0] + ',' + p[1] + ')$ de $SU(3)$.',
        respuesta: c,
        explicacion: '$C_2=\\frac{' + (p[0] * p[0]) + '+' + (p[1] * p[1]) + '+' + (p[0] * p[1]) + '+' + (3 * p[0]) + '+' + (3 * p[1]) + '}3=' + c.toFixed(4) + '$. Valores de referencia: $\\tfrac43$ para el $\\mathbf3$, 3 para el $\\mathbf8$, 6 para el $\\mathbf{10}$.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué desplazamiento produce el operador $V_+$ (que cambia un quark $s$ por un $u$) en el plano $(I_3,Y)$?',
    opciones: ['$(+\\tfrac12,\\,+1)$', '$(+1,\\,0)$', '$(-\\tfrac12,\\,+1)$', '$(+\\tfrac12,\\,-1)$'],
    correcta: 0,
    explicacion: 'El peso cambia en $w(u)-w(s)=(\\tfrac12,\\tfrac13)-(0,-\\tfrac23)=(\\tfrac12,1)$. $T_+$ ($d\\to u$) desplaza $(1,0)$ y $U_+$ ($s\\to d$) desplaza $(-\\tfrac12,1)$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const MN = Math.round(r.uniform(930, 950) * 10) / 10, MX = Math.round(r.uniform(1310, 1330) * 10) / 10, MS = Math.round(r.uniform(1185, 1200) * 10) / 10;
      const ML = (2 * (MN + MX) - MS) / 3;
      return {
        enunciado: 'En un universo hipotético las masas del octeto bariónico son $M_N=' + MN + '$, $M_\\Sigma=' + MS + '$ y $M_\\Xi=' + MX + '$ MeV. ¿Qué masa de la $\\Lambda$ predice la fórmula de Gell-Mann–Okubo $\\tfrac12(M_N+M_\\Xi)=\\tfrac14(3M_\\Lambda+M_\\Sigma)$?',
        respuesta: ML, unidad: 'MeV',
        explicacion: '$M_\\Lambda=\\frac{2(M_N+M_\\Xi)-M_\\Sigma}3=\\frac{2(' + MN + '+' + MX + ')-' + MS + '}3\\approx' + ML.toFixed(1) + '$ MeV.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la resonancia $\\Delta(1232)$ (isospín $\\tfrac32$), la sección eficaz total $\\pi^+p$ es aproximadamente tres veces la $\\pi^-p$.',
    correcta: true,
    explicacion: '$\\ket{\\pi^+p}=\\ket{\\tfrac32,\\tfrac32}$ es puro $I=\\tfrac32$, mientras que $\\ket{\\pi^-p}$ solo tiene una componente $\\sqrt{1/3}$ de $I=\\tfrac32$. Sumando los canales elástico ($\\tfrac19$) y de intercambio de carga ($\\tfrac29$): cociente $1/(\\tfrac13)=3$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para el decuplete, la fórmula de masas es $M=M_0+aY+b[I(I+1)-Y^2/4]$ con $I=1+Y/2$. Escribe el corchete $I(I+1)-Y^2/4$ como función de $Y$ (usa la variable <code>Y</code>).',
    respuesta: '2+3*Y/2', variables: ['Y'], dominio: { Y: [-2, 1] },
    explicacion: '$(1+\\tfrac Y2)(2+\\tfrac Y2)-\\tfrac{Y^2}4=2+\\tfrac32Y$: lineal en $Y$. Por eso la masa del decuplete es lineal en la hipercarga y los cuatro niveles están igualmente espaciados, lo que permitió predecir la $\\Omega^-$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué problema resolvió la introducción del número cuántico de <strong>color</strong>?',
    opciones: ['La función de onda de la $\\Delta^{++}$ ($uuu$, espines paralelos) era simétrica, en contra del principio de Pauli', 'La carga fraccionaria de los quarks', 'La diferencia de masa entre el protón y el neutrón', 'La existencia de la $\\Omega^-$'],
    correcta: 0,
    explicacion: 'En el estado fundamental de la $\\Delta^{++}$, las partes de sabor, espín y espacio son simétricas. Con tres colores y la parte de color totalmente antisimétrica ($\\epsilon_{abc}$), la función total es antisimétrica, como exige Pauli. El color es la carga de la interacción fuerte (QCD).'
  }
]);
