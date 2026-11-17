/* Banco de preguntas — 4.3.1 Matriz densidad y estadísticas cuánticas */
Quiz.registrar('4.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas condiciones caracteriza a un estado <strong>puro</strong> descrito por una matriz densidad $\\hat\\rho$?',
    opciones: ['$\\Tr\\hat\\rho^2=1$', '$\\Tr\\hat\\rho=1$', '$\\hat\\rho$ es diagonal', '$\\det\\hat\\rho=1$'],
    correcta: 0,
    explicacion: 'Toda matriz densidad cumple $\\Tr\\hat\\rho=1$. La pureza $\\Tr\\hat\\rho^2=\\sum\\lambda_j^2$ vale 1 solo si un autovalor es 1 y el resto 0, es decir, si $\\hat\\rho=\\ket\\psi\\bra\\psi$. Una matriz diagonal puede ser una mezcla (p. ej. $\\hat1/2$), y $\\det\\hat\\rho$ de un estado puro es 0, no 1.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un espín en la superposición $\\tfrac{1}{\\sqrt2}(\\ket\\uparrow+\\ket\\downarrow)$ y una mezcla al 50 % de $\\ket\\uparrow$ y $\\ket\\downarrow$ tienen la misma matriz densidad.',
    correcta: false,
    explicacion: 'Tienen las mismas poblaciones (1/2, 1/2), pero la superposición tiene coherencias $\\rho_{\\uparrow\\downarrow}=1/2$ y la mezcla no. Se distinguen midiendo $\\hat S_x$: la superposición da siempre $+\\hbar/2$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const x = r.pick([0.5, 1, 1.5, 2.5, 3]);
      const v = 1 / (Math.exp(x) + 1);
      return {
        enunciado: 'Un estado electrónico está a $' + x + '\\,k_BT$ por encima del potencial químico. ¿Cuál es su ocupación media según Fermi-Dirac?',
        respuesta: v,
        explicacion: '$\\bar n=1/(\\e^{' + x + '}+1)=' + v.toFixed(4) + '$. Recuerda que $\\bar n(\\mu)=1/2$ y que la transición de 1 a 0 ocupa unos pocos $k_BT$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const x = r.pick([0.5, 1, 2, 3]);
      const v = 1 / (Math.exp(x) - 1);
      return {
        enunciado: 'Un modo de fotones tiene $\\hbar\\omega=' + x + '\\,k_BT$. ¿Cuál es el número medio de fotones en ese modo?',
        respuesta: v,
        explicacion: 'Los fotones tienen $\\mu=0$, así que $\\bar n=1/(\\e^{\\hbar\\omega/k_BT}-1)=1/(\\e^{' + x + '}-1)=' + v.toFixed(4) + '$ (distribución de Planck).'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const rr = r.pick([0.2, 0.4, 0.6, 0.8, 0.9]);
      const v = (1 + rr * rr) / 2;
      return {
        enunciado: 'Un qubit tiene un vector de Bloch de módulo $r=' + rr + '$. ¿Cuál es su pureza $\\Tr\\hat\\rho^2$?',
        respuesta: v,
        explicacion: 'Los autovalores son $(1\\pm r)/2$, así que $\\Tr\\hat\\rho^2=\\tfrac14[(1+r)^2+(1-r)^2]=\\tfrac12(1+r^2)=' + v.toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas partículas o átomos obedecen la estadística de Bose-Einstein?',
    opciones: ['Fotón', 'Átomo de $^4$He', 'Electrón', 'Átomo de $^3$He', 'Fonón'],
    correctas: [0, 1, 4],
    explicacion: 'Son bosones las partículas de espín entero (fotón, fonón) y los compuestos con un número par de fermiones ($^4$He: 2p+2n+2e = 6). El electrón (espín 1/2) y el $^3$He (5 fermiones) son fermiones.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿En qué condición se puede usar la estadística de Maxwell-Boltzmann para un gas ideal cuántico?',
    opciones: ['$n\\lambda_T^3\\ll1$', '$n\\lambda_T^3\\gg1$', '$k_BT\\ll\\mu$', '$\\lambda_T\\gg n^{-1/3}$'],
    correcta: 0,
    explicacion: 'El límite clásico exige que la longitud de onda térmica sea mucho menor que la distancia entre partículas, $n\\lambda_T^3\\ll1$; entonces $z=\\e^{\\beta\\mu}\\ll1$, $\\mu$ es muy negativo y todas las ocupaciones son pequeñas.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const N = r.pick([2, 3, 4]), g = r.pick([4, 5, 6]);
      let b = 1; for (let i = 1; i <= N; i++) b = b * (N + g - 1 - N + i) / i;
      return {
        enunciado: '¿De cuántas maneras distintas se pueden repartir ' + N + ' bosones idénticos entre ' + g + ' estados de una partícula?',
        respuesta: Math.round(b),
        explicacion: 'Bolas y barras: $W_{\\rm BE}=\\binom{N+g-1}{N}=\\binom{' + (N + g - 1) + '}{' + N + '}=' + Math.round(b) + '$. Solo cuentan los números de ocupación, porque los bosones son indistinguibles.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En un gas ideal de bosones con estado fundamental de energía $\\varepsilon_0=0$, el potencial químico debe ser negativo (o nulo en el límite de condensación).',
    correcta: true,
    explicacion: 'La serie geométrica $\\sum_n\\e^{-\\beta n(\\varepsilon-\\mu)}$ solo converge si $\\mu\\lt\\varepsilon$ para todos los estados, en particular $\\mu\\lt\\varepsilon_0=0$. Si $\\mu\\to0^-$, $\\bar n_0$ diverge: es la condensación de Bose-Einstein.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Para un estado de una partícula con ocupación media $\\bar n$, la varianza de la ocupación de fermiones, bosones y partículas clásicas es, respectivamente:',
    opciones: ['$\\bar n(1-\\bar n)$, $\\bar n(1+\\bar n)$, $\\bar n$', '$\\bar n(1+\\bar n)$, $\\bar n(1-\\bar n)$, $\\bar n$', '$\\bar n$, $\\bar n$, $\\bar n$', '$\\bar n^2$, $\\bar n$, $\\bar n(1-\\bar n)$'],
    correcta: 0,
    explicacion: 'Con $\\langle\\Delta n^2\\rangle=-k_BT\\,\\partial\\bar n/\\partial\\varepsilon$ salen esas tres expresiones: los fermiones fluctúan menos que Poisson (antiagrupamiento), los bosones más (agrupamiento, ruido de ondas).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Un espín con $\\hat H=-\\tfrac{\\Delta}{2}\\sigma_z$ está en equilibrio a temperatura $T$. Escribe la componente $r_z$ de su vector de Bloch en función de $u=\\Delta/k_BT$.',
    respuesta: 'tanh(u/2)', variables: ['u'], dominio: { u: [0.1, 4] },
    explicacion: 'Las poblaciones son $\\e^{\\pm u/2}/Z$ con $Z=2\\cosh(u/2)$, así que $r_z=\\expval{\\sigma_z}=p_+-p_-=\\tanh(u/2)$, donde $p_+$ es la población del autoestado $\\sigma_z=+1$, el de menor energía.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.03,
    generar: function (r) {
      const T = r.pick([1, 2, 4, 10, 20]);
      const h = 6.62607015e-34, kB = 1.380649e-23, m = 4.002602 * 1.66053906660e-27;
      const lam = h / Math.sqrt(2 * Math.PI * m * kB * T);
      return {
        enunciado: 'Calcula la longitud de onda térmica $\\lambda_T=h/\\sqrt{2\\pi mk_BT}$ de un átomo de $^4$He ($m=6.647\\times10^{-27}$ kg) a $T=' + T + '$ K. Da el resultado en nanómetros.',
        respuesta: lam * 1e9,
        explicacion: '$\\lambda_T=' + (lam * 1e9).toFixed(3) + '$ nm. Como $\\lambda_T\\propto T^{-1/2}$, enfriar 100 veces la multiplica por 10. Compárala con la distancia entre átomos del líquido, $\\approx0.36$ nm.'
      };
    }
  }
]);
