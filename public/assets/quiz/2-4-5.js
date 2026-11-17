/* Banco de preguntas — 2.4.5 Del sistema discreto al continuo: campos clásicos */
Quiz.registrar('2.4.5', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el límite continuo de una cadena de masas $m$ separadas $a$ con tensión $T$, ¿qué magnitudes se mantienen fijas para obtener la cuerda?',
    opciones: ['La densidad lineal $\\mu=m/a$ y la tensión $T$', 'La masa $m$ de cada partícula y el número $N$', 'La constante $T/a$ y la masa $m$', 'La frecuencia máxima $2\\omega_0$'],
    correcta: 0,
    explicacion: 'Con $a\\to0$ y $N\\to\\infty$, la masa total $\\mu L$ y la tensión deben quedar finitas. Entonces $\\omega_0a=\\sqrt{T/\\mu}=c$ es finito, mientras que $\\omega_0$ y la frecuencia máxima $2\\omega_0$ divergen: la cuerda continua no tiene frecuencia de corte.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'Hz', tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([40, 60, 80, 100, 120]), mu = r.pick([0.002, 0.004, 0.005, 0.008]), L = r.pick([0.5, 0.6, 0.65, 0.8]);
      const f = Math.sqrt(T / mu) / (2 * L);
      return {
        enunciado: 'Una cuerda de longitud $L=' + L + '$ m, densidad lineal $\\mu=' + mu + '$ kg/m y tensión $T=' + T + '$ N tiene los extremos fijos. ¿Cuál es su frecuencia fundamental?',
        respuesta: f,
        explicacion: '$f_1=\\dfrac{1}{2L}\\sqrt{T/\\mu}=\\dfrac{1}{' + (2 * L) + '}\\sqrt{' + (T / mu).toFixed(0) + '}\\approx' + f.toFixed(1) + '$ Hz.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para una onda viajera $y=f(x-ct)$ en una cuerda, la energía cinética y la energía elástica por unidad de longitud son iguales en cada punto.',
    correcta: true,
    explicacion: 'Con $\\dot y=-cf\'$ e $y\'=f\'$: $\\tfrac12\\mu\\dot y^2=\\tfrac12\\mu c^2f\'^2=\\tfrac12Tf\'^2=\\tfrac12Ty\'^2$. Por eso $\\mathcal H=Tf\'^2$ y $S=c\\mathcal H$. En una onda estacionaria, en cambio, la energía oscila entre las dos formas.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Aplica las ecuaciones de Euler-Lagrange a $\\mathcal L=\\frac{\\mu}{2}\\dot y^2-\\frac{T}{2}y\'^2-\\frac{\\kappa}{2}y^2$ y busca soluciones $\\e^{\\ii(kx-\\omega t)}$. Escribe $\\omega$ en función de <code>T</code>, <code>mu</code>, <code>kappa</code> y <code>k</code>.',
    respuesta: 'sqrt((T*k^2+kappa)/mu)', variables: ['T', 'mu', 'kappa', 'k'], dominio: { T: [1, 100], mu: [0.01, 2], kappa: [0, 50], k: [0.1, 10] },
    explicacion: 'La ecuación es $\\mu\\ddot y=Ty\'\'-\\kappa y$; con la onda plana, $\\mu\\omega^2=Tk^2+\\kappa$, es decir $\\omega^2=c^2k^2+\\omega_0^2$ con $c^2=T/\\mu$ y $\\omega_0^2=\\kappa/\\mu$ (dispersión de Klein-Gordon).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const q = r.pick([0.25, 4, 9, 16, 1 / 9]);
      const Z = Math.sqrt(q), R = Math.pow((1 - Z) / (1 + Z), 2);
      const txt = q === 0.25 ? '1/4' : (Math.abs(q - 1 / 9) < 1e-9 ? '1/9' : String(q));
      return {
        enunciado: 'Dos cuerdas con la misma tensión se unen; la segunda tiene densidad $\\mu_2=' + txt + '\\,\\mu_1$. ¿Qué fracción de la energía de un pulso incidente desde la primera se refleja?',
        respuesta: R,
        explicacion: '$Z_2/Z_1=\\sqrt{\\mu_2/\\mu_1}=' + Z.toFixed(3) + '$, $r=(1-Z_2/Z_1)/(1+Z_2/Z_1)=' + ((1 - Z) / (1 + Z)).toFixed(3) + '$ y $\\mathcal R=r^2\\approx' + R.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un pulso llega a un extremo de la cuerda que está atado a una pared rígida. ¿Cómo vuelve?',
    opciones: ['Invertido y con la misma amplitud ($r=-1$)', 'Derecho y con la misma amplitud ($r=+1$)', 'Invertido y con amplitud mitad', 'No vuelve: la pared absorbe la energía'],
    correcta: 0,
    explicacion: 'Una pared rígida equivale a $Z_2\\to\\infty$: $r=(Z_1-Z_2)/(Z_1+Z_2)\\to-1$. La condición $y=0$ en el extremo se cumple superponiendo una imagen invertida. Con un extremo libre (anilla sin masa en una barra lisa), $Z_2\\to0$ y $r=+1$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para ondas en una cuerda sobre base elástica ($\\omega^2=c^2k^2+\\omega_0^2$), marca las afirmaciones correctas.',
    opciones: ['La velocidad de grupo es menor que $c$', 'La velocidad de fase es mayor que $c$', 'Una excitación con $\\omega\\lt\\omega_0$ decae exponencialmente con la distancia', 'Un paquete de ondas viaja sin deformarse'],
    correctas: [0, 1, 2],
    explicacion: '$v_g=c^2k/\\omega\\lt c$ y $v_f=\\omega/k\\gt c$, con $v_fv_g=c^2$. Bajo el corte, $k$ es imaginario y la onda es evanescente. Como el medio es dispersivo, los paquetes se ensanchan.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'W', tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([50, 80, 100]), mu = r.pick([0.005, 0.01, 0.02]), f = r.pick([50, 100, 200]), A = r.pick([1, 2, 3]);
      const Z = Math.sqrt(T * mu), w = 2 * Math.PI * f, P = 0.5 * Z * w * w * Math.pow(A * 1e-3, 2);
      return {
        enunciado: 'Por una cuerda larga con $T=' + T + '$ N y $\\mu=' + mu + '$ kg/m viaja una onda sinusoidal de ' + f + ' Hz y amplitud ' + A + ' mm. ¿Qué potencia media transporta?',
        respuesta: P,
        explicacion: '$Z=\\sqrt{T\\mu}=' + Z.toFixed(4) + '$ kg/s y $\\langle P\\rangle=\\tfrac12Z\\omega^2A^2=\\tfrac12(' + Z.toFixed(4) + ')(' + w.toFixed(1) + ')^2(' + (A * 1e-3) + ')^2\\approx' + P.toFixed(4) + '$ W.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué ley de conservación expresa la componente $\\nu=0$ de $\\partial_\\mu T^\\mu{}_\\nu=0$ para la cuerda?',
    opciones: ['La conservación local de la energía: $\\partial_t\\mathcal H+\\partial_xS=0$', 'La conservación de la masa de la cuerda', 'La conservación del momento angular', 'La conservación del número de nodos'],
    correcta: 0,
    explicacion: 'La invariancia frente a traslaciones temporales da, vía Noether, la energía; en un campo, en forma local: densidad $T^0{}_0=\\mathcal H$ y flujo $cT^1{}_0=S=-Ty\'\\dot y$. La componente $\\nu=1$ da la conservación del momento del campo.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La relación de dispersión de una cadena de masas, $\\omega=2\\omega_0|\\sin(ka/2)|$, coincide con la de la cuerda continua para longitudes de onda mucho mayores que la separación $a$.',
    correcta: true,
    explicacion: 'Para $ka\\ll1$, $\\sin(ka/2)\\approx ka/2$ y $\\omega\\approx\\omega_0ak=ck$. La corrección relativa es $-(ka)^2/24$: solo importa cuando $\\lambda$ se acerca a la escala de la red.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    enunciado: 'Una cuerda de extremos fijos se pulsa exactamente en su centro y se suelta desde el reposo. ¿Qué fracción de la energía total está en el modo fundamental?',
    respuesta: 8 / (Math.PI * Math.PI),
    explicacion: 'El perfil triangular tiene $A_n\\propto\\sin(n\\pi/2)/n^2$; la energía de cada modo es $\\propto\\omega_n^2A_n^2\\propto1/n^2$ ($n$ impar). Como $\\sum_{\\rm impar}1/n^2=\\pi^2/8$, $E_1/E=8/\\pi^2\\approx0.81$.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'm/s', tolerancia: 0.005,
    generar: function (r) {
      const c = r.pick([50, 100, 200]), w0 = r.pick([100, 200, 300]), w = w0 * r.pick([1.25, 1.5, 2, 3]);
      const vg = c * Math.sqrt(1 - w0 * w0 / (w * w));
      return {
        enunciado: 'En una cuerda sobre base elástica con $c=' + c + '$ m/s y frecuencia de corte $\\omega_0=' + w0 + '$ rad/s se propaga una onda de $\\omega=' + w + '$ rad/s. ¿Cuál es su velocidad de grupo?',
        respuesta: vg,
        explicacion: '$v_g=c^2k/\\omega$ con $k=\\sqrt{\\omega^2-\\omega_0^2}/c$, es decir $v_g=c\\sqrt{1-\\omega_0^2/\\omega^2}\\approx' + vg.toFixed(2) + '$ m/s.'
      };
    }
  }
]);
