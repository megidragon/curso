/* Banco de preguntas — 4.3.3 Gas de Bose, cuerpo negro y condensación */
Quiz.registrar('4.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué el potencial químico del gas de fotones en una cavidad es cero?',
    opciones: ['Porque su número no se conserva y se ajusta para minimizar $F$', 'Porque los fotones no tienen masa', 'Porque los fotones son fermiones', 'Porque la energía de punto cero es nula'],
    correcta: 0,
    explicacion: 'Las paredes emiten y absorben fotones: $N$ se ajusta libremente, y el mínimo de $F$ a $T,V$ fijos exige $(\\partial F/\\partial N)_{T,V}=\\mu=0$. La masa nula no es la razón (los fonones tampoco conservan su número).'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([3000, 4500, 5772, 7500, 10000, 20000]);
      const l = 2.897771955e-3 / T * 1e9;
      return {
        enunciado: 'Un cuerpo negro está a $T=' + T + '$ K. ¿En qué longitud de onda (en nm) es máxima su exitancia espectral por unidad de longitud de onda?',
        respuesta: l,
        explicacion: 'Ley de Wien: $\\lambda_{\\max}=b/T=2.898\\times10^{-3}/' + T + '=' + l.toFixed(1) + '$ nm.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const f = r.pick([1.5, 2, 3, 0.5]);
      const v = Math.pow(f, 4);
      return {
        enunciado: 'Si la temperatura absoluta de un cuerpo negro se multiplica por ' + f + ', ¿por qué factor se multiplica la potencia total que emite?',
        respuesta: v,
        explicacion: 'Stefan-Boltzmann: $M=\\sigma T^4$, así que el factor es $' + f + '^4=' + v + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La ley de Rayleigh-Jeans coincide con la de Planck en el límite $h\\nu\\ll k_BT$.',
    correcta: true,
    explicacion: 'Si $h\\nu\\ll k_BT$, $\\e^{h\\nu/k_BT}-1\\approx h\\nu/k_BT$ y cada modo tiene energía $k_BT$ (equipartición). La teoría clásica falla solo a altas frecuencias.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cómo se comporta el calor específico de la red de un sólido aislante a muy baja temperatura según el modelo de Debye?',
    opciones: ['$C_V\\propto T^3$', '$C_V\\propto T$', '$C_V\\propto\\e^{-\\Theta/T}$', '$C_V=3Nk_B$'],
    correcta: 0,
    explicacion: 'A baja $T$ solo se excitan los fonones acústicos de baja frecuencia, con $g(\\omega)\\propto\\omega^2$; resulta $C_V=\\frac{12\\pi^4}{5}Nk_B(T/\\Theta_D)^3$. La caída exponencial es la predicción (errónea) del modelo de Einstein.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const th = r.pick([105, 225, 343, 428]), T = r.pick([2, 4, 5, 8]);
      const c = 12 * Math.pow(Math.PI, 4) / 5 * 8.314462618 * Math.pow(T / th, 3) * 1e3;
      return {
        enunciado: 'Un sólido tiene $\\Theta_D=' + th + '$ K. Con la ley $T^3$ de Debye, ¿cuál es su calor específico molar de red a $T=' + T + '$ K? Da el resultado en mJ mol⁻¹ K⁻¹.',
        respuesta: c,
        explicacion: '$C=\\frac{12\\pi^4}{5}R\\,(T/\\Theta_D)^3=1943.8\\times(' + T + '/' + th + ')^3$ J mol⁻¹ K⁻¹ $=' + c.toFixed(3) + '$ mJ mol⁻¹ K⁻¹.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const t = r.pick([0.3, 0.5, 0.7, 0.8, 0.9]);
      const v = 1 - Math.pow(t, 1.5);
      return {
        enunciado: 'Un gas ideal de bosones en una caja está a $T=' + t + '\\,T_c$. ¿Qué fracción de las partículas está en el estado fundamental?',
        respuesta: v,
        explicacion: 'Los estados excitados están saturados y contienen $N(T/T_c)^{3/2}$; el resto está condensado: $N_0/N=1-' + t + '^{3/2}=' + v.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Señala las afirmaciones correctas sobre la condensación de Bose-Einstein de un gas ideal en una caja tridimensional.',
    opciones: ['Ocurre cuando $n\\lambda_T^3=\\zeta(3/2)\\approx2.612$', 'Por debajo de $T_c$ la presión no depende de la densidad', 'Requiere una interacción atractiva entre los bosones', 'También ocurre en una caja bidimensional a $T\\gt0$'],
    correctas: [0, 1],
    explicacion: 'La condensación es puramente estadística (no requiere interacciones). Bajo $T_c$, $P=k_BT\\zeta(5/2)/\\lambda_T^3$ no depende de $n$. En una caja 2D, $g(\\varepsilon)$ es constante y los estados excitados nunca se saturan: no hay condensación a $T\\gt0$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En una trampa armónica, a la misma $T/T_c$, la fracción condensada es mayor que en una caja.',
    correcta: true,
    explicacion: 'Trampa: $1-(T/T_c)^3$; caja: $1-(T/T_c)^{3/2}$. Para $T/T_c\\lt1$, $t^3\\lt t^{3/2}$, así que la trampa tiene más átomos condensados (la densidad de estados $\\propto\\varepsilon^2$ satura antes).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.02,
    generar: function (r) {
      const N = r.pick([1e5, 1e6, 1e7]), f = r.pick([50, 100, 200]);
      const hbar = 1.054571817e-34, kB = 1.380649e-23;
      const T = hbar * 2 * Math.PI * f * Math.cbrt(N / 1.2020569031595942) / kB * 1e9;
      return {
        enunciado: 'Se atrapan $N=' + N.toExponential(0).replace('e+', '\\times10^{') + '}$ bosones en una trampa armónica con $\\bar\\omega=2\\pi\\times' + f + '$ Hz. Calcula la temperatura crítica en nanokelvin.',
        respuesta: T,
        explicacion: '$k_BT_c=\\hbar\\bar\\omega(N/\\zeta(3))^{1/3}$, con $\\zeta(3)=1.202$: $T_c=' + T.toFixed(0) + '$ nK.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Con $x=h\\nu/k_BT$, la densidad espectral de Planck es proporcional a $f(x)=x^3/(\\e^x-1)$. Escribe la versión de Rayleigh-Jeans (límite $x\\ll1$) de $f(x)$.',
    respuesta: 'x^2', variables: ['x'], dominio: { x: [0.01, 2] },
    explicacion: 'Para $x\\ll1$, $\\e^x-1\\approx x$ y $f\\approx x^2$: la ley clásica $u\\propto\\nu^2T$, cuya integral diverge (catástrofe ultravioleta).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Según el modelo de gas ideal de Bose con la densidad del helio líquido, $T_c\\approx3.1$ K, pero la transición superfluida ocurre a 2.17 K. ¿Cuál es la mejor explicación?',
    opciones: ['Las interacciones fuertes entre átomos del líquido modifican la transición', 'El $^4$He es un fermión', 'La fórmula del gas ideal solo vale en 2D', 'La temperatura crítica no depende de la densidad'],
    correcta: 0,
    explicacion: 'El $^4$He es un bosón y la transición λ es esencialmente una condensación de Bose, pero el líquido tiene interacciones fuertes: el gas ideal da el orden de magnitud, no el valor exacto.'
  }
]);
