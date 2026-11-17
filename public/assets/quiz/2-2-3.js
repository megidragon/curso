/* Banco de preguntas — 2.2.3 Ecuaciones de Euler-Lagrange y multiplicadores */
Quiz.registrar('2.2.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Para $L=\\frac12m(\\dot r^2+r^2\\dot\\theta^2)-V(r)$, ¿qué ecuación da la coordenada $r$?',
    opciones: ['$m\\ddot r=mr\\dot\\theta^2-V\'(r)$', '$m\\ddot r=-V\'(r)$', '$m\\ddot r=-mr\\dot\\theta^2-V\'(r)$', '$\\frac{\\dd}{\\dd t}(mr^2\\dot\\theta)=0$'],
    correcta: 0,
    explicacion: '$\\partial L/\\partial\\dot r=m\\dot r$ y $\\partial L/\\partial r=mr\\dot\\theta^2-V\'(r)$. El término $mr\\dot\\theta^2$ es el centrípeto, que aparece solo. La última opción es la ecuación de $\\theta$ (conservación del momento angular).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si a un lagrangiano $L(q,\\dot q,t)$ se le suma la derivada total $\\frac{\\dd F(q,t)}{\\dd t}$ de una función arbitraria, las ecuaciones de movimiento no cambian.',
    correcta: true,
    explicacion: 'La contribución de $\\dot F$ a la ecuación de Euler-Lagrange es idénticamente nula (igualdad de derivadas cruzadas). En la acción, $\\int\\dot F\\,\\dd t$ solo depende de los extremos, que están fijos.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es el momento canónico $\\mathbf p=\\partial L/\\partial\\mathbf v$ de una carga $q$ con $L=\\frac12mv^2-q\\phi+q\\mathbf v\\cdot\\mathbf A$?',
    opciones: ['$m\\mathbf v+q\\mathbf A$', '$m\\mathbf v$', '$m\\mathbf v-q\\mathbf A$', '$m\\mathbf v+q\\phi\\,\\mathbf v$'],
    correcta: 0,
    explicacion: 'Derivando, $\\mathbf p=m\\mathbf v+q\\mathbf A$. No coincide con el momento cinético $m\\mathbf v$, y depende del gauge. Es el que se conserva cuando hay simetría (2.2.4) y el que se cuantiza en mecánica cuántica.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const t0 = r.int(0, 35);
      const td = Math.acos(2 * Math.cos(t0 * Math.PI / 180) / 3) * 180 / Math.PI;
      return {
        enunciado: 'Una partícula se suelta desde el reposo sobre una esfera lisa, a ' + t0 + '° de la cima. ¿A qué ángulo desde la cima (en grados) se despega?',
        respuesta: td,
        explicacion: 'El multiplicador (la normal) es $N=mg(3\\cos\\theta-2\\cos\\theta_0)$; se anula en $\\cos\\theta_d=\\frac23\\cos\\theta_0=' + (2 * Math.cos(t0 * Math.PI / 180) / 3).toFixed(4) + '$, es decir, $\\theta_d=' + td.toFixed(2) + '^\\circ$.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En las ecuaciones de Lagrange con multiplicadores, $\\frac{\\dd}{\\dd t}\\frac{\\partial L}{\\partial\\dot q_j}-\\frac{\\partial L}{\\partial q_j}=\\lambda\\frac{\\partial f}{\\partial q_j}$, ¿qué representa el miembro derecho?',
    opciones: ['La fuerza generalizada de ligadura', 'La fuerza de rozamiento', 'La fuerza generalizada de las fuerzas activas', 'Un término que siempre es nulo'],
    correcta: 0,
    explicacion: 'Comparando con $\\frac{\\dd}{\\dd t}\\frac{\\partial T}{\\partial\\dot q_j}-\\frac{\\partial T}{\\partial q_j}=Q_j$, el término $\\lambda\\,\\partial f/\\partial q_j$ es la fuerza de ligadura generalizada, proporcional al gradiente de la ligadura (perpendicular a la superficie $f=0$).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const th = r.pick([10, 20, 30, 40, 50, 60]), l = r.pick([0.5, 1, 1.5, 2]);
      const w = Math.sqrt(9.81 / (l * Math.cos(th * Math.PI / 180)));
      return {
        enunciado: 'Un péndulo esférico de longitud $\\ell=' + l + '$ m gira como péndulo cónico formando ' + th + '° con la vertical. ¿Cuál es su velocidad angular $\\dot\\varphi$? ($g=9.81$ m/s²)',
        respuesta: w,
        explicacion: '$\\ddot\\theta=0$ en $\\ddot\\theta=\\sin\\theta\\cos\\theta\\,\\dot\\varphi^2-\\frac g\\ell\\sin\\theta$ da $\\dot\\varphi=\\sqrt{g/(\\ell\\cos\\theta)}=' + w.toFixed(3) + '$ rad/s.'
      };
    },
    unidad: 'rad/s', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si $L$ no depende explícitamente del tiempo, la función $h=\\sum_j\\dot q_j\\,\\partial L/\\partial\\dot q_j-L$ se conserva, pero solo coincide con $T+V$ si $T$ es cuadrática homogénea en las velocidades.',
    correcta: true,
    explicacion: '$\\dot h=-\\partial L/\\partial t$. Con $T$ homogénea de grado 2, el teorema de Euler da $\\sum\\dot q_j\\partial T/\\partial\\dot q_j=2T$ y $h=T+V$. Con ligaduras móviles (cuenta en un aro giratorio) $h\\neq E$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una cuenta desliza por una varilla horizontal que gira con $\\omega=3$ rad/s, partiendo del reposo relativo a $r_0=0.2$ m del eje. Escribe $r(t)$ (usa <code>t</code>).',
    respuesta: '0.2*cosh(3*t)',
    variables: ['t'], dominio: { t: [0, 1.5] },
    explicacion: 'Con $L=\\frac12m(\\dot r^2+\\omega^2r^2)$, la ecuación es $\\ddot r=\\omega^2r$; con $\\dot r(0)=0$: $r=r_0\\cosh\\omega t=0.2\\cosh3t$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const m = r.pick([0.2, 0.5, 1, 2]), b = r.pick([0.1, 0.2, 0.5]), v = r.pick([1, 2, 3, 4]);
      const P = -b * v * v;
      return {
        enunciado: 'Un oscilador con función de disipación de Rayleigh $\\mathcal F=\\frac12b\\dot x^2$ ($b=' + b + '$ kg/s, masa ' + m + ' kg) pasa por el equilibrio con rapidez ' + v + ' m/s. ¿Cuánto vale $\\dd E/\\dd t$ en ese instante (en W)?',
        respuesta: P,
        explicacion: '$\\dot E=-2\\mathcal F=-b\\dot x^2=-' + b + '\\cdot' + (v * v) + '=' + P.toFixed(3) + '$ W. La masa no interviene.'
      };
    },
    unidad: 'W', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para el péndulo esférico $L=\\frac12m\\ell^2(\\dot\\theta^2+\\sin^2\\theta\\,\\dot\\varphi^2)+mg\\ell\\cos\\theta$, señala las cantidades conservadas.',
    opciones: ['$m\\ell^2\\sin^2\\theta\\,\\dot\\varphi$ (componente vertical del momento angular)', 'La energía $T+V$', '$m\\ell^2\\dot\\theta$', 'La componente horizontal del momento angular'],
    correctas: [0, 1],
    explicacion: '$\\varphi$ es cíclica ($p_\\varphi=L_z$ conservado) y $L$ no depende de $t$ con $T$ cuadrática homogénea ($E$ conservada). $\\theta$ aparece en $L$, así que $p_\\theta$ no se conserva; el momento horizontal no se conserva porque la gravedad ejerce un momento horizontal.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const l = r.pick([0.5, 0.8, 1, 1.5, 2]);
      const T = 2 * Math.PI / Math.sqrt((2 - Math.SQRT2) * 9.81 / l);
      return {
        enunciado: 'Un péndulo doble tiene masas iguales y varillas iguales de $' + l + '$ m. ¿Cuál es el periodo del modo normal lento (en s)? ($g=9.81$ m/s²)',
        respuesta: T,
        explicacion: '$\\omega_-^2=(2-\\sqrt2)g/\\ell$, así que $T_-=2\\pi/\\omega_-=' + T.toFixed(3) + '$ s. En este modo las masas oscilan en fase, con $\\theta_2=\\sqrt2\\,\\theta_1$.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el péndulo elástico, ¿qué ocurre cuando la frecuencia del muelle es el doble de la pendular ($\\omega_s=2\\omega_p$)?',
    opciones: ['La energía pasa periódicamente de la oscilación vertical al balanceo y vuelve (resonancia paramétrica)', 'El movimiento se vuelve periódico con frecuencia $3\\omega_p$', 'La energía deja de conservarse', 'El balanceo se amortigua hasta pararse'],
    correcta: 0,
    explicacion: 'Con la resonancia 2:1, el estiramiento modula la longitud del péndulo justo al doble de su frecuencia, y una oscilación vertical casi pura se convierte en balanceo y vuelve. La energía total sigue conservándose: solo se reparte.'
  }
]);
