/* Banco de preguntas — 4.2.1 Ensemble microcanónico y entropía de Boltzmann */
Quiz.registrar('4.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué afirma el postulado de equiprobabilidad a priori?',
    opciones: ['Un sistema aislado en equilibrio está con igual probabilidad en cada uno de sus microestados accesibles.',
      'Todos los macroestados de un sistema aislado son igualmente probables.',
      'Todos los niveles de energía están igualmente poblados a cualquier temperatura.',
      'La energía se reparte por igual entre todas las partículas.'],
    correcta: 0,
    explicacion: 'La equiprobabilidad se refiere a los <em>microestados</em> compatibles con $E$, $V$, $N$. Precisamente porque los macroestados agrupan números muy distintos de microestados, sus probabilidades son muy distintas: $P(\\text{macro})\\propto\\Omega$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const N = r.int(3, 6), q = r.int(2, 6);
      let w = 1; for (let i = 1; i <= q; i++) w = w * (q + N - 1 - q + i) / i;
      w = Math.round(w);
      return {
        enunciado: '¿Cuántos microestados tiene un sólido de Einstein con $N=' + N + '$ osciladores y $q=' + q + '$ cuantos de energía?',
        respuesta: w,
        explicacion: '$\\Omega=\\binom{q+N-1}{q}=\\binom{' + (q + N - 1) + '}{' + q + '}=' + w + '$ (recuento de «bolas y separadores»: $q$ cuantos y $N-1$ separadores).'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si dos sistemas independientes tienen multiplicidades $\\Omega_A$ y $\\Omega_B$, la entropía del conjunto es $k_B\\ln(\\Omega_A+\\Omega_B)$.',
    correcta: false,
    explicacion: 'Cada microestado del conjunto es un par (microestado de A, microestado de B): $\\Omega=\\Omega_A\\Omega_B$ y, gracias al logaritmo, $S=S_A+S_B$. Por eso la entropía es aditiva.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Dos sistemas A y B en contacto térmico intercambian energía. El sistema combinado alcanza el reparto más probable cuando…',
    opciones: ['$\\partial S_A/\\partial E_A=\\partial S_B/\\partial E_B$', '$E_A=E_B$', '$S_A=S_B$', '$E_A/N_A=E_B/N_B$ siempre'],
    correcta: 0,
    explicacion: 'Maximizando $\\ln\\Omega_A(E_A)+\\ln\\Omega_B(E-E_A)$ se obtiene la igualdad de $\\partial S/\\partial E=1/T$: se igualan las temperaturas, no las energías ni las entropías. La energía por partícula solo se iguala si los sistemas son de la misma naturaleza.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const e = r.pick([0.005, 0.01, 0.02, 0.05]), x = r.pick([0.1, 0.2, 0.3, 0.4]);
      const T = e * 1.602176634e-19 / (1.380649e-23 * Math.log((1 - x) / x));
      return {
        enunciado: 'Un sistema de dos niveles separados $\\varepsilon=' + e + '\\ \\mathrm{eV}$ tiene una fracción $x=' + x + '$ de partículas en el nivel superior. ¿Cuál es su temperatura?',
        respuesta: T,
        explicacion: '$T=\\dfrac{\\varepsilon}{k_B\\ln[(1-x)/x]}=\\dfrac{' + e + '\\times1.602\\times10^{-19}}{1.381\\times10^{-23}\\,\\ln(' + ((1 - x) / x).toFixed(3) + ')}\\approx' + T.toFixed(1) + '$ K.'
      };
    },
    unidad: 'K', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre las temperaturas negativas son correctas? Marca todas.',
    opciones: ['Solo son posibles en sistemas con un espectro de energía acotado superiormente.',
      'Corresponden a una inversión de población (más partículas en el nivel alto).',
      'Un sistema a $T\\lt0$ cede energía a cualquier sistema a $T\\gt0$.',
      'Un sistema a $T\\lt0$ está más frío que el cero absoluto.',
      'Un gas ideal puede alcanzar temperaturas negativas si se enfría lo suficiente.'],
    correctas: [0, 1, 2],
    explicacion: 'Con $T\\lt0$, $\\partial S/\\partial E\\lt0$: hace falta una energía máxima. En la escala de $\\beta=1/k_BT$, $T\\lt0$ está «por encima» de $T=+\\infty$: es más caliente que cualquier temperatura positiva. Un gas tiene energía cinética no acotada y siempre $T\\gt0$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const x = r.pick([0.5, 1, 2, 3, 4]);
      const nb = 1 / (Math.exp(x) - 1);
      return {
        enunciado: 'En un sólido de Einstein con $\\Theta_E/T=' + x + '$, ¿cuál es el número medio de cuantos por oscilador $\\bar n$?',
        respuesta: nb,
        explicacion: '$\\bar n=1/(\\e^{\\Theta_E/T}-1)=1/(\\e^{' + x + '}-1)\\approx' + nb.toFixed(4) + '$. Se obtiene de $1/k_BT=(1/\\varepsilon)\\ln[(q+N)/q]$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el límite $T\\gg\\Theta_E$, la capacidad calorífica molar de un sólido de Einstein tiende a…',
    opciones: ['$3R\\approx24.9\\ \\mathrm{J\\,mol^{-1}K^{-1}}$ (Dulong-Petit)', '$0$', '$\\tfrac32R$', '$\\infty$'],
    correcta: 0,
    explicacion: 'Con $x=\\Theta_E/T\\to0$, $x^2\\e^x/(\\e^x-1)^2\\to1$: cada uno de los $3N_A$ osciladores aporta $k_B$. A baja temperatura, en cambio, $C\\to0$ exponencialmente.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La distribución microcanónica, uniforme sobre la capa de energía, es estacionaria bajo la evolución hamiltoniana como consecuencia del teorema de Liouville.',
    correcta: true,
    explicacion: 'Cualquier $\\rho=f(H)$ cumple $\\{\\rho,H\\}=f\'(H)\\{H,H\\}=0$, y la ecuación de Liouville da $\\partial\\rho/\\partial t=0$. Liouville no garantiza que se alcance el equilibrio, pero sí que la distribución uniforme se mantiene.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const N = r.pick([1e16, 1e18, 1e20, 1e22]);
      const v = 1 / Math.sqrt(2 * N);
      return {
        enunciado: 'Dos sólidos idénticos a alta temperatura ($C=Nk_B$ cada uno) con $N=' + N.toExponential(0).replace('e+', '\\times10^{') + '}$ osciladores están en equilibrio. Usando $\\sigma^2=k_BT^2C/2$, calcula la fluctuación relativa $\\sigma/\\langle E_A\\rangle$.',
        respuesta: v,
        explicacion: 'Con $\\langle E_A\\rangle=Nk_BT$: $\\sigma/\\langle E_A\\rangle=\\sqrt{k_BT^2Nk_B/2}/(Nk_BT)=1/\\sqrt{2N}\\approx' + v.toExponential(2) + '$. Las fluctuaciones relativas escalan como $1/\\sqrt N$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En la ecuación de Sackur-Tetrode, $S=Nk_B[\\ln(V/N\\lambda^3)+5/2]$, ¿qué ocurre si se omite el factor $1/N!$ en el recuento de estados?',
    opciones: ['$S$ deja de ser extensiva: aparece $Nk_B\\ln V$ en lugar de $Nk_B\\ln(V/N)$.',
      'Cambia la ecuación de estado $pV=Nk_BT$.',
      'Cambia la energía $E=\\tfrac32Nk_BT$.',
      'No cambia nada, porque es una constante.'],
    correcta: 0,
    explicacion: '$\\ln N!\\approx N\\ln N-N$ depende de $N$: sin él, duplicar el sistema no duplica $S$. $p$ y $E$ se obtienen derivando respecto de $V$ y $E$ a $N$ fijo, así que no cambian. Es la paradoja de Gibbs (4.2.4).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Un sistema tiene $S(E)=Nk_B\\ln E+\\text{cte}$. Con $Nk_B=1$, escribe $E$ en función de $T$.',
    respuesta: 'T', variables: ['T'], dominio: { T: [0.5, 5] },
    explicacion: '$1/T=\\partial S/\\partial E=Nk_B/E$, luego $E=Nk_BT=T$. Corresponde a $2N$ términos cuadráticos (por ejemplo, $N$ osciladores clásicos unidimensionales), cada uno con $k_BT/2$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    enunciado: 'El número de microestados de un sistema se multiplica por $10^{6}$. ¿Cuánto aumenta su entropía en unidades de $k_B$ (es decir, $\\Delta S/k_B$)?',
    respuesta: 13.81551, tolerancia: 0.002,
    explicacion: '$\\Delta S/k_B=\\ln(10^6)=6\\ln10\\approx13.82$. El logaritmo comprime números de microestados enormes en entropías manejables.'
  }
]);
