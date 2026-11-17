/* Banco de preguntas — 5.3.2 Suma de momentos angulares y partículas idénticas */
Quiz.registrar('5.3.2', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(1, 6), b = r.int(1, 6);
      const f = function (x) { return x % 2 ? x + '/2' : String(x / 2); };
      return {
        enunciado: 'Se acoplan $j_1=' + f(a) + '$ y $j_2=' + f(b) + '$. ¿Cuántos valores distintos de $j$ total aparecen?',
        respuesta: Math.min(a, b) + 1,
        explicacion: '$j$ va de $|j_1-j_2|$ a $j_1+j_2$ en pasos de 1: son $2\\min(j_1,j_2)+1=' + (Math.min(a, b) + 1) + '$ valores.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(1, 8), b = r.int(1, 8);
      const f = function (x) { return x % 2 ? x + '/2' : String(x / 2); };
      return {
        enunciado: '¿Cuál es la dimensión del espacio de estados de dos momentos angulares con $j_1=' + f(a) + '$ y $j_2=' + f(b) + '$ fijos?',
        respuesta: (a + 1) * (b + 1),
        explicacion: '$(2j_1+1)(2j_2+1)=' + (a + 1) + '\\times' + (b + 1) + '=' + ((a + 1) * (b + 1)) + '$, que coincide con $\\sum_j(2j+1)$ sobre los $j$ permitidos.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el estado singlete de dos espines 1/2 (convenio de Condon-Shortley)?',
    opciones: ['$\\tfrac1{\\sqrt2}(\\ket{\\uparrow\\downarrow}-\\ket{\\downarrow\\uparrow})$', '$\\tfrac1{\\sqrt2}(\\ket{\\uparrow\\downarrow}+\\ket{\\downarrow\\uparrow})$', '$\\tfrac1{\\sqrt2}(\\ket{\\uparrow\\uparrow}-\\ket{\\downarrow\\downarrow})$', '$\\ket{\\uparrow\\downarrow}$'],
    correcta: 0,
    explicacion: 'Es la combinación de $M=0$ ortogonal al triplete $\\ket{1,0}=\\tfrac1{\\sqrt2}(\\ket{\\uparrow\\downarrow}+\\ket{\\downarrow\\uparrow})$, con coeficiente positivo para $m_1=+\\tfrac12$. Es antisimétrica bajo intercambio.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $\\mathbf S_1\\cdot\\mathbf S_2$ en el singlete de dos espines 1/2?',
    opciones: ['$-\\tfrac34\\hbar^2$', '$+\\tfrac14\\hbar^2$', '$0$', '$-\\tfrac14\\hbar^2$'],
    correcta: 0,
    explicacion: '$\\mathbf S_1\\cdot\\mathbf S_2=\\tfrac12(\\mathbf S^2-\\mathbf S_1^2-\\mathbf S_2^2)=\\tfrac{\\hbar^2}2(0-\\tfrac34-\\tfrac34)=-\\tfrac34\\hbar^2$. En el triplete vale $+\\tfrac14\\hbar^2$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const l = r.int(1, 4), ms = []; for (let m = -l + 0.5; m <= l - 0.5 + 1e-9; m++) ms.push(m);
      const m = r.pick(ms), p = (l + m + 0.5) / (2 * l + 1);
      const f = function (x) { return (x < 0 ? '-' : '') + Math.round(Math.abs(2 * x)) + '/2'; };
      return {
        enunciado: 'Un electrón con $\\ell=' + l + '$ está en $\\ket{j=\\ell+\\tfrac12,\\ m_j=' + f(m) + '}$. ¿Probabilidad de medir $S_z=+\\hbar/2$?',
        respuesta: p,
        explicacion: 'Con la fórmula de $j_2=\\tfrac12$: $|\\braket{m-\\frac12;\\uparrow|j\\,m}|^2=\\frac{\\ell+m+\\frac12}{2\\ell+1}=' + p.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Dos electrones pueden ocupar el mismo orbital espacial si sus espines forman un singlete.',
    correcta: true,
    explicacion: 'El singlete es antisimétrico, así que la parte espacial puede ser simétrica, incluso $\\phi_a(\\mathbf r_1)\\phi_a(\\mathbf r_2)$. Lo prohibido es repetir el estado completo (orbital y espín).'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas partículas o núcleos son <strong>bosones</strong>?',
    opciones: ['fotón', '$^4\\mathrm{He}$', 'electrón', '$^3\\mathrm{He}$', 'deuterón ($^2\\mathrm H$)', 'protón'],
    correctas: [0, 1, 4],
    explicacion: 'Espín entero ⇒ bosón. El fotón tiene espín 1; el $^4\\mathrm{He}$ (6 fermiones: 2p, 2n, 2e) y el deuterón (p+n, espín 1) tienen espín entero. Electrón, protón y $^3\\mathrm{He}$ (número impar de fermiones) son fermiones.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el estado $1s2s$ del helio, el triplete de espín queda por debajo del singlete porque los espines paralelos se atraen magnéticamente.',
    correcta: false,
    explicacion: 'La interacción magnética entre espines es del orden de $10^{-4}$ eV. El desdoblamiento ($0.8$ eV) se debe al canje: el triplete exige parte espacial antisimétrica, los electrones se evitan y la repulsión coulombiana media baja en $2K$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const N = r.int(3, 9);
      let E = 0; for (let k = 0; k < N; k++) E += Math.floor(k / 2) + 0.5;
      return {
        enunciado: '$N=' + N + '$ fermiones de espín 1/2 sin interacción están en un oscilador armónico 1D. ¿Energía del estado fundamental en unidades de $\\hbar\\omega$?',
        respuesta: E,
        explicacion: 'Cada nivel $n$ ($E_n=(n+\\frac12)\\hbar\\omega$) admite dos fermiones con espines opuestos. Llenando desde abajo se obtiene $E=' + E + '\\,\\hbar\\omega$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para dos partículas idénticas en estados $\\phi_a$, $\\phi_b$ que se solapan, $\\expval{(x_1-x_2)^2}$ comparado con el de partículas distinguibles es…',
    opciones: ['menor para bosones y mayor para fermiones', 'mayor para bosones y menor para fermiones', 'igual en los tres casos', 'menor en ambos casos'],
    correcta: 0,
    explicacion: '$\\expval{(x_1-x_2)^2}_\\pm=(\\ldots)_{\\text{dist}}\\mp2|x_{ab}|^2$: el término de canje acerca a los bosones y aleja a los fermiones (hueco de canje). No es una fuerza, es la simetría de la función de onda.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Dos espines 1/2 con $H=J\\,\\mathbf S_1\\cdot\\mathbf S_2/\\hbar$ parten de $\\ket{\\uparrow\\downarrow}$. Escribe la probabilidad $P_{\\uparrow\\downarrow}(t)$ (usa <code>J</code> y <code>t</code>).',
    respuesta: 'cos(J*t/2)^2', variables: ['J', 't'], dominio: { J: [0.5, 2], t: [0, 3] },
    explicacion: '$\\ket{\\uparrow\\downarrow}=\\frac1{\\sqrt2}(\\ket{1,0}+\\ket{0,0})$, con energías $J\\hbar/4$ y $-3J\\hbar/4$; la diferencia de fases $Jt$ da $P=\\cos^2(Jt/2)$. En $t=\\pi/J$ los espines se han intercambiado (puerta SWAP).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué afirmación sobre los coeficientes de Clebsch-Gordan es correcta?',
    opciones: ['Con el convenio de Condon-Shortley son reales y forman una matriz ortogonal', 'Son siempre positivos', 'Son no nulos para cualquier $m_1$, $m_2$ y $m$', 'Dependen de la parte radial de la función de onda'],
    correcta: 0,
    explicacion: 'Son reales (convenio de fases) y, al ser una matriz unitaria real, ortogonal. Pueden ser negativos, se anulan si $m\\ne m_1+m_2$ o si no se cumple la regla del triángulo, y son pura geometría: no dependen de la dinámica radial.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Calcula $\\braket{1,0;1,0|2,0}$.',
    respuesta: 0.81649658, tolerancia: 0.003,
    explicacion: 'Bajando $\\ket{2,2}=\\ket{1,1}\\ket{1,1}$ dos veces se obtiene $\\ket{2,0}=\\frac1{\\sqrt6}(\\ket{1,-1}+2\\ket{0,0}+\\ket{-1,1})$, así que el coeficiente es $2/\\sqrt6=\\sqrt{2/3}\\approx0.816$.'
  }
]);
