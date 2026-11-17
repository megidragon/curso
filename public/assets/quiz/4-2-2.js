/* Banco de preguntas — 4.2.2 Ensemble canónico y función de partición */
Quiz.registrar('4.2.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el ensemble canónico, la probabilidad de un <strong>microestado</strong> $i$ de energía $E_i$ es proporcional a…',
    opciones: ['$\\e^{-E_i/k_BT}$', '$\\e^{+E_i/k_BT}$', '$1/E_i$', '$g_i$, su degeneración'],
    correcta: 0,
    explicacion: 'Es el factor de Boltzmann: cuanto más energía toma el sistema, menos microestados le quedan al baño, en un factor $\\e^{-E_i/k_BT}$. La degeneración aparece al pasar de microestados a <em>niveles</em>: $P(E)\\propto g(E)\\e^{-\\beta E}$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const de = r.pick([0.01, 0.02, 0.05, 0.1]), T = r.pick([100, 200, 300, 500]);
      const v = Math.exp(-de * 1.602176634e-19 / (1.380649e-23 * T));
      return {
        enunciado: 'Dos niveles no degenerados están separados $\\Delta E=' + de + '\\ \\mathrm{eV}$. ¿Cuál es el cociente de poblaciones $N_2/N_1$ a $T=' + T + '$ K?',
        respuesta: v,
        explicacion: '$N_2/N_1=\\e^{-\\Delta E/k_BT}$ con $k_BT=' + (8.617333e-5 * T).toFixed(4) + '$ eV: $\\e^{-' + (de / (8.617333e-5 * T)).toFixed(3) + '}\\approx' + v.toFixed(4) + '$. El cociente no depende de $Z$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué relación conecta la función de partición con la energía libre de Helmholtz?',
    opciones: ['$F=-k_BT\\ln Z$', '$F=k_BT\\ln Z$', '$F=-\\partial\\ln Z/\\partial\\beta$', '$F=-k_B\\ln Z$'],
    correcta: 0,
    explicacion: 'De $S=k_B\\beta U+k_B\\ln Z$ se obtiene $U-TS=-k_BT\\ln Z$. La opción $-\\partial\\ln Z/\\partial\\beta$ es la energía media $U$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el ensemble canónico, la varianza de la energía es $\\langle E^2\\rangle-\\langle E\\rangle^2=k_BT^2C_V$, de modo que la capacidad calorífica nunca puede ser negativa.',
    correcta: true,
    explicacion: '$\\partial^2\\ln Z/\\partial\\beta^2$ es a la vez la varianza de $E$ (no negativa) y $k_BT^2C_V$. Es un ejemplo de relación de fluctuación-disipación.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const g = r.pick([2, 3, 4, 5]), x = r.pick([0.5, 1, 1.5, 2]);
      const v = g * Math.exp(-x) / (1 + g * Math.exp(-x));
      return {
        enunciado: 'Un sistema tiene un estado fundamental no degenerado y un nivel excitado de degeneración $g=' + g + '$ a una energía $\\varepsilon$ por encima. Si $\\varepsilon/k_BT=' + x + '$, ¿qué fracción de sistemas está en el nivel excitado?',
        respuesta: v,
        explicacion: '$p_1=\\dfrac{g\\e^{-\\beta\\varepsilon}}{1+g\\e^{-\\beta\\varepsilon}}=\\dfrac{' + g + '\\e^{-' + x + '}}{1+' + g + '\\e^{-' + x + '}}\\approx' + v.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre el calor específico de $N$ sistemas de dos niveles (anomalía de Schottky), marca las afirmaciones correctas.',
    opciones: ['Tiende a cero a muy baja temperatura.', 'Tiende a cero a muy alta temperatura.', 'Tiene un máximo cuando $k_BT\\approx0.42\\,\\varepsilon$.', 'Tiende a $Nk_B/2$ a alta temperatura, por equipartición.', 'Es independiente de $\\varepsilon$.'],
    correctas: [0, 1, 2],
    explicacion: 'A baja $T$ el hueco $\\varepsilon$ impide excitar; a alta $T$ los dos niveles están igual de poblados y no cabe más energía. El máximo ($0.439Nk_B$) está en $\\varepsilon/k_BT=2.40$. No hay equipartición: la energía no es cuadrática.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const B = r.pick([1, 2, 3, 5, 7]), T = r.pick([1, 2, 4.2, 10]);
      const y = 9.2740100783e-24 * B / (1.380649e-23 * T), v = Math.tanh(y);
      return {
        enunciado: 'Espines electrónicos libres (espín 1/2, momento $\\mu_B$) están en un campo $B=' + B + '$ T a $T=' + T + '$ K. Calcula la polarización $\\langle\\mu_z\\rangle/\\mu_B$.',
        respuesta: v,
        explicacion: '$\\langle\\mu_z\\rangle/\\mu_B=\\tanh(\\mu_BB/k_BT)$, con $\\mu_BB/k_BT=0.6717\\times' + B + '/' + T + '=' + y.toFixed(4) + '$: $\\tanh=' + v.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para $N$ sistemas de dos niveles ($0$ y $\\varepsilon$), $\\ln Z=N\\ln(1+\\e^{-\\beta\\varepsilon})$. Con $N=1$, $\\varepsilon=1$ y escribiendo <code>b</code> por $\\beta$, calcula $U(b)=-\\partial\\ln Z/\\partial\\beta$.',
    respuesta: '1/(exp(b)+1)', variables: ['b'], dominio: { b: [0.2, 4] },
    explicacion: '$-\\dfrac{\\partial}{\\partial b}\\ln(1+\\e^{-b})=\\dfrac{\\e^{-b}}{1+\\e^{-b}}=\\dfrac{1}{\\e^{b}+1}$, la fracción excitada que ya obtuvimos en el ensemble microcanónico.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué la función de partición de un gas ideal de $N$ partículas idénticas es $Z_N=z^N/N!$ y no $z^N$?',
    opciones: ['Porque permutar partículas idénticas no da un microestado nuevo, y $z^N$ cuenta cada uno $N!$ veces (en el límite de baja ocupación).',
      'Porque las partículas interactúan entre sí.',
      'Porque hay que normalizar las probabilidades.',
      'Porque $z$ depende de $N$.'],
    correcta: 0,
    explicacion: '$z^N$ trata las partículas como etiquetadas. Para idénticas, cada configuración con partículas en estados distintos se cuenta $N!$ veces. La corrección es exacta solo si casi nunca hay dos partículas en el mismo estado ($n\\lambda^3\\ll1$).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const gas = r.pick([['He', 4.002602], ['Ne', 20.1797], ['Ar', 39.948], ['N_2', 28.0134]]), T = r.pick([10, 77, 300, 1000]);
      const lam = 6.62607015e-34 / Math.sqrt(2 * Math.PI * gas[1] * 1.66053906660e-27 * 1.380649e-23 * T);
      return {
        enunciado: 'Calcula la longitud de onda térmica $\\lambda=h/\\sqrt{2\\pi mk_BT}$ del $\\mathrm{' + gas[0] + '}$ ($M=' + gas[1] + '$ g/mol) a $T=' + T + '$ K, en nanómetros.',
        respuesta: lam * 1e9,
        explicacion: 'Con $m=' + (gas[1] * 1.66053906660e-27).toExponential(3) + '$ kg, $\\lambda=' + (lam * 1e9).toFixed(5) + '$ nm. Si $\\lambda$ se acerca a la distancia entre partículas, el límite clásico deja de valer.'
      };
    },
    unidad: 'nm', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si el hamiltoniano es suma de dos partes independientes, $H=H_A+H_B$, entonces $Z=Z_A+Z_B$ y $F=F_AF_B$.',
    correcta: false,
    explicacion: 'Es al revés: $Z=Z_AZ_B$ (la exponencial de una suma es un producto) y $F=-k_BT\\ln Z=F_A+F_B$. La energía libre es aditiva.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En la ley de Curie para un paramagneto ideal, $\\chi\\propto g^2\\mu_B^2J(J+1)/T$. ¿Qué ocurre a campos fuertes o temperaturas muy bajas?',
    opciones: ['La magnetización satura en $M_s=ng\\mu_BJ$ y la ley de Curie deja de valer.', 'La susceptibilidad sigue creciendo como $1/T$ sin límite y $M$ también.', 'La magnetización se anula.', 'La magnetización tiende a $ng\\mu_B\\sqrt{J(J+1)}$.'],
    correcta: 0,
    explicacion: 'Para $y=g\\mu_BJB/k_BT\\gg1$, $B_J(y)\\to1$: todos los momentos están en $m=-J$ (energía mínima) y $M\\to ng\\mu_BJ$. $g\\sqrt{J(J+1)}\\mu_B$ es el momento efectivo que aparece en la constante de Curie, no la saturación.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un oscilador armónico cuántico tiene $z=1/[2\\sinh(\\beta\\hbar\\omega/2)]$. ¿Cuál es su energía media, en unidades de $\\hbar\\omega$, cuando $k_BT=\\hbar\\omega$?',
    respuesta: 1.0819767, tolerancia: 0.003,
    explicacion: '$U=\\hbar\\omega\\left(\\frac12+\\frac{1}{\\e^{\\beta\\hbar\\omega}-1}\\right)=\\hbar\\omega(0.5+0.582)=1.082\\,\\hbar\\omega$. El valor clásico sería $k_BT=1\\,\\hbar\\omega$.'
  }
]);
