/* Banco de preguntas — 2.2.1 Ligaduras y principio de d'Alembert */
Quiz.registrar('2.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuántos grados de libertad tiene un sólido rígido (no degenerado) que se mueve libremente en el espacio?',
    opciones: ['6', '3', '9', '$3N-N(N-1)/2$'],
    correcta: 0,
    explicacion: 'Tres coordenadas para situar un punto (por ejemplo, el centro de masas) y tres ángulos para orientar el cuerpo. La fórmula con todas las distancias $N(N-1)/2$ falla porque muchas ligaduras son redundantes.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const N = r.int(2, 6), k = r.int(1, N);
      return {
        enunciado: 'Un sistema plano de ' + N + ' partículas está sometido a ' + k + ' ligaduras holónomas independientes. ¿Cuántos grados de libertad tiene?',
        respuesta: 2 * N - k,
        explicacion: 'En el plano cada partícula aporta 2 coordenadas: $n=2N-k=2\\cdot' + N + '-' + k + '=' + (2 * N - k) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La condición de rodar sin deslizar de un disco vertical sobre un plano (pudiendo cambiar de dirección) es una ligadura holónoma.',
    correcta: false,
    explicacion: 'Es no holónoma: $\\dot x=R\\dot\\phi\\cos\\theta$, $\\dot y=R\\dot\\phi\\sin\\theta$ no se pueden integrar a relaciones entre coordenadas. Con la maniobra de aparcamiento se alcanza cualquier configuración $(x,y,\\theta,\\phi)$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si un disco rueda sin deslizar a lo largo de una línea recta fija, la ligadura de rodadura es holónoma.',
    correcta: true,
    explicacion: 'Con $\\theta$ fijo, $\\dd x=R\\,\\dd\\phi$ se integra a $x-R\\phi=$ cte: una relación entre coordenadas, que elimina un grado de libertad.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué caracteriza a una ligadura <em>ideal</em>?',
    opciones: ['Sus fuerzas no hacen trabajo en ningún desplazamiento virtual', 'Sus fuerzas no hacen nunca trabajo real', 'No depende del tiempo', 'Puede escribirse como $f(\\mathbf r,t)=0$'],
    correcta: 0,
    explicacion: 'La definición es $\\sum\\mathbf f_i\\cdot\\delta\\mathbf r_i=0$. Con ligaduras móviles una fuerza ideal sí puede hacer trabajo real (el suelo de un ascensor que sube). Ser holónoma o esclerónoma son clasificaciones distintas.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Señala los sistemas cuyas ligaduras son <strong>reónomas</strong> (dependen explícitamente del tiempo).',
    opciones: ['Cuenta en un aro que gira con $\\omega$ constante', 'Péndulo cuyo hilo se recoge a ritmo fijo, $\\ell=\\ell_0-ut$', 'Péndulo doble con soporte fijo', 'Partícula que desliza por un plano inclinado fijo'],
    correctas: [0, 1],
    explicacion: 'En las dos primeras la ecuación de ligadura contiene $t$: $x\\sin\\omega t-y\\cos\\omega t=0$ y $x^2+y^2=(\\ell_0-ut)^2$. Las otras dos son esclerónomas.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m1 = r.int(2, 9) * 0.5, m2 = r.int(1, 8) * 0.5;
      const a = 9.81 * (m1 - m2) / (m1 + m2);
      return {
        enunciado: 'Máquina de Atwood simple con $m_1=' + m1 + '$ kg y $m_2=' + m2 + '$ kg ($g=9.81$ m/s²). ¿Cuál es la aceleración de $m_1$ (positiva si baja)?',
        respuesta: Math.abs(a) < 1e-12 ? 0 : a,
        explicacion: 'Con $L=\\frac12(m_1+m_2)\\dot x^2+(m_1-m_2)gx$, la ecuación de Lagrange da $\\ddot x=g\\frac{m_1-m_2}{m_1+m_2}=' + a.toFixed(3) + '$ m/s².'
      };
    },
    unidad: 'm/s²', tolerancia: 0.01, tolAbs: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const R = r.pick([0.15, 0.2, 0.25, 0.3]), w = r.int(9, 16);
      const th = Math.acos(9.81 / (R * w * w)) * 180 / Math.PI;
      return {
        enunciado: 'Una cuenta desliza sin rozamiento por un aro de radio $R=' + R + '$ m que gira a $\\omega=' + w + '$ rad/s alrededor de su diámetro vertical. ¿A qué ángulo $\\theta_0$ (en grados, medido desde el punto más bajo) está el equilibrio estable?',
        respuesta: th,
        explicacion: '$\\cos\\theta_0=g/(R\\omega^2)=9.81/(' + R + '\\cdot' + (w * w) + ')=' + (9.81 / (R * w * w)).toFixed(4) + '$, luego $\\theta_0=' + th.toFixed(1) + '^\\circ$. Existe porque $\\omega\\gt\\sqrt{g/R}=' + Math.sqrt(9.81 / R).toFixed(2) + '$ rad/s.'
      };
    },
    unidad: '°', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un péndulo de longitud $\\ell$ sufre una fuerza horizontal constante $F$. ¿Cuál es la fuerza generalizada $Q_\\theta$ de esa fuerza ($\\theta$ medido desde la vertical)?',
    opciones: ['$F\\ell\\cos\\theta$', '$F\\ell\\sin\\theta$', '$F$', '$-F\\ell\\sin\\theta$'],
    correcta: 0,
    explicacion: '$Q_\\theta=\\mathbf F\\cdot\\partial\\mathbf r/\\partial\\theta$ con $\\mathbf r=\\ell(\\sin\\theta,-\\cos\\theta)$: $\\partial\\mathbf r/\\partial\\theta=\\ell(\\cos\\theta,\\sin\\theta)$, así que $Q_\\theta=F\\ell\\cos\\theta$, el momento de $F$ respecto al soporte.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para la cuenta en el aro giratorio, $T=\\frac12mR^2(\\dot\\theta^2+\\omega^2\\sin^2\\theta)$. Con $m=1$ kg, $R=1$ m y $\\omega=2$ rad/s, calcula $\\partial T/\\partial\\theta$ en función de $\\theta$ (escribe <code>theta</code>).',
    respuesta: '4*sin(theta)*cos(theta)',
    variables: ['theta'], dominio: { theta: [0, 3] },
    explicacion: '$\\partial T/\\partial\\theta=mR^2\\omega^2\\sin\\theta\\cos\\theta=4\\sin\\theta\\cos\\theta=2\\sin2\\theta$. Es el término «centrífugo» de la ecuación de Lagrange.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m1 = r.int(1, 4), m2 = r.int(m1 + 1, 7), a1 = r.pick([30, 40, 45, 50, 60]);
      const a2 = Math.asin(m1 * Math.sin(a1 * Math.PI / 180) / m2) * 180 / Math.PI;
      return {
        enunciado: 'Dos bloques en planos lisos, $m_1=' + m1 + '$ kg en una pendiente de $' + a1 + '^\\circ$ y $m_2=' + m2 + '$ kg en otra de ángulo $\\alpha_2$, están unidos por un hilo que pasa por una polea en la cumbre. Usa el principio de los trabajos virtuales para hallar $\\alpha_2$ (en grados) de equilibrio.',
        respuesta: a2,
        explicacion: '$\\delta W=m_1g\\sin\\alpha_1\\,\\delta s-m_2g\\sin\\alpha_2\\,\\delta s=0\\Rightarrow\\sin\\alpha_2=\\frac{m_1}{m_2}\\sin\\alpha_1$, luego $\\alpha_2=' + a2.toFixed(2) + '^\\circ$.'
      };
    },
    unidad: '°', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el enunciado del principio de d’Alembert?',
    opciones: ['$\\sum_i(\\mathbf F_i-m_i\\ddot{\\mathbf r}_i)\\cdot\\delta\\mathbf r_i=0$ para todo desplazamiento virtual', '$\\sum_i\\mathbf F_i=\\mathbf 0$ en equilibrio', '$\\delta\\int L\\,\\dd t=0$', '$\\sum_i(\\mathbf F_i+\\mathbf f_i)\\cdot\\dd\\mathbf r_i=\\dd T$'],
    correcta: 0,
    explicacion: 'D’Alembert trata $-m_i\\ddot{\\mathbf r}_i$ como fuerza de inercia y aplica los trabajos virtuales; las fuerzas de ligadura ideales desaparecen. La tercera opción es el principio de Hamilton (2.2.2); la última es el teorema trabajo-energía.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la cuenta que desliza sin rozamiento por un aro que gira a $\\omega$ constante, la energía mecánica $E=T+V$ se conserva.',
    correcta: false,
    explicacion: 'La ligadura es reónoma: el motor que mantiene $\\omega$ hace trabajo real sobre la cuenta. Lo que se conserva es la función de Jacobi $h=\\frac12mR^2\\dot\\theta^2-\\frac12mR^2\\omega^2\\sin^2\\theta-mgR\\cos\\theta$, porque $L$ no depende explícitamente de $t$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Una forma diferencial $\\mathbf a\\cdot\\dd\\mathbf q=0$ en tres variables es integrable (equivale a una ligadura holónoma) si y solo si…',
    opciones: ['$\\mathbf a\\cdot(\\nabla\\times\\mathbf a)=0$', '$\\nabla\\times\\mathbf a=\\mathbf 0$', '$\\nabla\\cdot\\mathbf a=0$', '$|\\mathbf a|=1$'],
    correcta: 0,
    explicacion: 'Basta que exista un factor integrante $\\mu$ con $\\mu\\mathbf a=\\nabla f$, y eso equivale a $\\mathbf a\\cdot(\\nabla\\times\\mathbf a)=0$ (Frobenius). La condición $\\nabla\\times\\mathbf a=\\mathbf 0$ es suficiente, pero demasiado exigente.'
  }
]);
