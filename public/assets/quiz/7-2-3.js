/* Banco de preguntas — 7.2.3 Vibraciones de la red: fonones y calor específico */
Quiz.registrar('7.2.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'La relación de dispersión de una cadena monoatómica (masa $M$, constante $K$, periodo $a$) es…',
    opciones: ['$\\omega=2\\sqrt{K/M}\\,|\\sin(ka/2)|$', '$\\omega=\\sqrt{K/M}\\,ka$ para todo $k$', '$\\omega=2\\sqrt{K/M}\\,|\\cos(ka/2)|$', '$\\omega=\\sqrt{2K/M}$, independiente de $k$'],
    correcta: 0,
    explicacion: 'De $M\\ddot u_n=K(u_{n+1}+u_{n-1}-2u_n)$ con $u_n\\propto\\e^{\\ii(kna-\\omega t)}$ se obtiene $M\\omega^2=4K\\sin^2(ka/2)$. Es lineal solo para $ka\\ll1$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En una cadena monoatómica, una onda con $k=\\pi/a+2\\pi/a$ produce un movimiento de los átomos distinto del de $k=\\pi/a$.',
    correcta: false,
    explicacion: '$\\e^{\\ii(k+2\\pi/a)na}=\\e^{\\ii kna}$: los átomos solo muestrean la onda en $x=na$ y ambos $k$ dan desplazamientos idénticos. Por eso basta la primera zona de Brillouin.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const K = r.int(5, 40), Mu = r.pick([12, 24, 40, 56, 63.5, 107.9]), u = 1.66053906660e-27;
      const w = 2 * Math.sqrt(K / (Mu * u));
      return {
        enunciado: 'Una cadena monoatómica tiene $K=' + K + '$ N/m y átomos de ' + Mu + ' u. ¿Cuál es su frecuencia angular máxima (en rad/s)?',
        respuesta: w,
        explicacion: '$\\omega_{\\max}=2\\sqrt{K/M}=2\\sqrt{' + K + '/(' + Mu + '\\times1.6605\\times10^{-27})}=' + w.toExponential(3) + '$ rad/s, en la frontera de zona $k=\\pi/a$.'
      };
    },
    unidad: 'rad/s', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'En la cadena diatómica ($M_1\\gt M_2$), marca las afirmaciones correctas.',
    opciones: ['En $k\\to0$, la rama acústica mueve los dos átomos de la celda en fase', 'En $k\\to0$, la rama óptica deja quieto el centro de masas de la celda', 'Hay un gap de frecuencias entre $\\sqrt{2K/M_1}$ y $\\sqrt{2K/M_2}$', 'La rama óptica tiene frecuencia nula en $k=0$'],
    correctas: [0, 1, 2],
    explicacion: 'Acústica: $u=v$ (traslación de la celda, $\\omega\\to0$). Óptica: $M_1u+M_2v=0$ y $\\omega_+(0)=\\sqrt{2K(1/M_1+1/M_2)}\\neq0$. En el borde de zona las ramas valen $\\sqrt{2K/M_1}$ y $\\sqrt{2K/M_2}$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const th = r.int(100, 600), T = r.int(3, 15);
      const C = 1943.770 * Math.pow(T / th, 3);
      return {
        enunciado: 'Con la ley $T^3$ de Debye, calcula el calor específico molar de la red de un sólido con $\\Theta_D=' + th + '$ K a $T=' + T + '$ K (en J mol⁻¹ K⁻¹).',
        respuesta: C,
        explicacion: '$C=\\frac{12\\pi^4}{5}R\\,(T/\\Theta_D)^3=1944\\times(' + T + '/' + th + ')^3=' + C.toExponential(3) + '$ J mol⁻¹ K⁻¹.'
      };
    },
    unidad: 'J/(mol·K)', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const x = Math.round(r.uniform(0.5, 4) * 100) / 100;
      const f = x * x * Math.exp(x) / Math.pow(Math.exp(x) - 1, 2);
      return {
        enunciado: 'En el modelo de Einstein, ¿qué fracción de $3Nk_B$ vale $C_V$ cuando $\\Theta_E/T=' + x + '$?',
        respuesta: f,
        explicacion: '$C_V/3Nk_B=x^2\\e^x/(\\e^x-1)^2$ con $x=' + x + '$: ' + f.toFixed(4) + '.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué el modelo de Einstein falla a muy baja temperatura?',
    opciones: ['Porque asigna a todos los modos una misma frecuencia alta e ignora los modos acústicos de baja frecuencia, que siguen excitados', 'Porque usa estadística de Bose-Einstein en lugar de Boltzmann', 'Porque no conserva el número de modos $3N$', 'Porque ignora la energía de punto cero'],
    correcta: 0,
    explicacion: 'Con una sola frecuencia $\\omega_E$, para $k_BT\\ll\\hbar\\omega_E$ todo se congela y $C$ cae como $\\e^{-\\Theta_E/T}$. Los modos sonoros con $\\hbar\\omega\\lesssim k_BT$ existen a cualquier temperatura y dan $C\\propto T^3$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Los fonones son bosones y su número no se conserva (potencial químico nulo).',
    correcta: true,
    explicacion: 'Cada modo es un oscilador armónico: el número de cuantos puede ser cualquier entero y cambia libremente con la temperatura, como el de los fotones. Su ocupación media es $1/(\\e^{\\hbar\\omega/k_BT}-1)$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para la aproximación de Debye en 3D con $N$ átomos, escribe $k_D$ en función de la densidad $n=N/V$ (variable <code>n</code>).',
    respuesta: '(6*pi^2*n)^(1/3)', variables: ['n'], dominio: { n: [0.5, 5] },
    explicacion: 'La esfera de Debye debe contener $N$ modos por rama: $\\frac43\\pi k_D^3\\cdot\\frac V{(2\\pi)^3}=N$ ⇒ $k_D=(6\\pi^2n)^{1/3}$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Un cristal tiene 2 átomos por celda primitiva. ¿Cuántas ramas ópticas tiene su espectro de fonones en 3D?',
    respuesta: 3, tolerancia: 0.001,
    explicacion: 'Hay $3p=6$ ramas en total, de las cuales 3 son acústicas (LA y 2 TA) y $3p-3=3$ ópticas.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué representación de los datos de calor específico de un metal a baja temperatura da una recta, y qué se obtiene de ella?',
    opciones: ['$C/T$ frente a $T^2$: la ordenada en el origen es $\\gamma$ (electrones) y la pendiente da $\\Theta_D$', '$C$ frente a $T$: la pendiente es $\\Theta_D$', '$\\ln C$ frente a $1/T$: la pendiente es el gap', '$C$ frente a $T^3$: la ordenada es $3R$'],
    correcta: 0,
    explicacion: '$C=\\gamma T+AT^3$ ⇒ $C/T=\\gamma+AT^2$, con $A=12\\pi^4R/(5\\Theta_D^3)$. Así se separan la contribución electrónica y la de la red.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const v = r.int(2000, 6000), nn = r.pick([2.65e28, 6.0e28, 8.47e28, 1.81e29]);
      const hb = 1.054571817e-34, kB = 1.380649e-23, kD = Math.cbrt(6 * Math.PI * Math.PI * nn), Th = hb * v * kD / kB;
      return {
        enunciado: 'Un sólido tiene $n=' + nn.toExponential(2).replace('e+', '\\times10^{') + '}$ átomos/m³ y velocidad del sonido (promedio de Debye) $v_D=' + v + '$ m/s. Calcula $\\Theta_D$ (en K).',
        respuesta: Th,
        explicacion: '$k_D=(6\\pi^2n)^{1/3}=' + kD.toExponential(3) + '$ m⁻¹ y $\\Theta_D=\\hbar v_Dk_D/k_B=' + Th.toFixed(1) + '$ K.'
      };
    },
    unidad: 'K', tolerancia: 0.01
  }
]);
