/* Banco de preguntas — 6.1.1 Principio de equivalencia y geometría riemanniana */
Quiz.registrar('6.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué afirma el principio de equivalencia débil?',
    opciones: [
      'Que la trayectoria de un cuerpo en caída libre no depende de su masa ni de su composición ($m_g=m_i$).',
      'Que la gravedad y el electromagnetismo tienen la misma intensidad.',
      'Que todos los sistemas de referencia son equivalentes, también los acelerados, para cualquier experimento global.',
      'Que la masa gravitatoria es proporcional a la carga eléctrica.'
    ],
    correcta: 0,
    explicacion: 'La forma débil es la universalidad de la caída libre: $m_g/m_i$ es igual para todos los cuerpos (verificado hasta $\\sim10^{-15}$ por MICROSCOPE). La equivalencia con sistemas acelerados es solo <em>local</em>: globalmente las fuerzas de marea delatan la gravedad.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: '×10⁻¹⁵', tolerancia: 0.01,
    generar: function (r) {
      const h = r.pick([10, 15, 22.5, 30, 45, 60, 100, 120]);
      const z = 9.81 * h / (299792458 * 299792458) * 1e15;
      return {
        enunciado: 'Un fotón baja $h=' + h + '$ m cerca de la superficie terrestre ($g=9.81\\ \\mathrm{m/s^2}$). ¿Cuánto vale $\\Delta\\nu/\\nu$? Da el resultado en unidades de $10^{-15}$.',
        respuesta: z,
        explicacion: '$\\Delta\\nu/\\nu=gh/c^2=9.81\\times' + h + '/(2.998\\times10^8)^2=' + z.toFixed(3) + '\\times10^{-15}$, hacia el azul (el fotón «cae»).'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En un ascensor pequeño en caída libre, un rayo de luz lanzado horizontalmente se propaga en línea recta respecto a las paredes del ascensor (dentro de la precisión de un experimento local).',
    correcta: true,
    explicacion: 'Un sistema en caída libre es localmente inercial: en él valen las leyes de la relatividad especial, y la luz va en línea recta. Visto desde el suelo, la luz cae junto con el ascensor: la gravedad curva la luz.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'μs', tolerancia: 0.01,
    generar: function (r) {
      const h = r.int(10, 50) * 100;
      const v = 9.81 * h / (299792458 * 299792458) * 3.15576e7 * 1e6;
      return {
        enunciado: 'Un reloj está en una montaña a $h=' + h + '$ m sobre el nivel del mar. Con la aproximación de campo uniforme ($g=9.81\\ \\mathrm{m/s^2}$), ¿cuántos microsegundos adelanta en un año ($3.156\\times10^7$ s) respecto a otro reloj al nivel del mar?',
        respuesta: v,
        explicacion: 'El ritmo relativo es $gh/c^2=' + (9.81 * h / (299792458 * 299792458)).toExponential(3) + '$; por $3.156\\times10^7$ s da $' + v.toFixed(2) + '\\ \\mu$s. El reloj de arriba adelanta (está en un potencial mayor).'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con la signatura $(+,-,-,-)$ que usa el curso, el intervalo entre dos sucesos de la línea de universo de una partícula masiva cumple…',
    opciones: ['$\\dd s^2\\gt0$ y $\\dd s=c\\,\\dd\\tau$', '$\\dd s^2\\lt0$ y $\\dd\\tau^2=-\\dd s^2/c^2$', '$\\dd s^2=0$', 'depende de las coordenadas elegidas'],
    correcta: 0,
    explicacion: 'Una línea de universo masiva es temporal: en $(+,-,-,-)$, $\\dd s^2=c^2\\dd\\tau^2\\gt0$. La segunda opción es la descripción en el convenio $(-,+,+,+)$ de Carroll o MTW. El signo de $\\dd s^2$ es un invariante: no depende de las coordenadas.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre las geodésicas temporales del espacio-tiempo.',
    opciones: [
      'Son las trayectorias de partículas en caída libre.',
      'Hacen estacionario (localmente máximo) el tiempo propio entre dos sucesos.',
      'En coordenadas localmente inerciales, en el punto considerado cumplen $\\ddot x^\\mu=0$.',
      'Minimizan siempre el tiempo propio, como las rectas minimizan la distancia.',
      'Dependen de la masa de la partícula.'
    ],
    correctas: [0, 1, 2],
    explicacion: 'Las geodésicas temporales maximizan localmente el tiempo propio (el gemelo que acelera envejece menos), no lo minimizan. En coordenadas localmente inerciales los $\\Gamma$ se anulan en el punto y la ecuación es $\\ddot x^\\mu=0$. No dependen de la masa: es la universalidad de la caída libre.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Sobre una esfera de radio $R=1$, escribe la longitud $C(s)$ de la circunferencia formada por los puntos a distancia geodésica $s$ de un punto dado ($0\\lt s\\lt\\pi$).',
    respuesta: '2*pi*sin(s)', variables: ['s'], dominio: { s: [0.1, 3] },
    explicacion: 'Con el punto en el polo, el círculo es el paralelo $\\theta=s$, de radio $\\sin s$: $C=2\\pi\\sin s$. Para $s$ pequeño $\\sin s\\approx s-s^3/6$ y $C\\approx2\\pi s(1-s^2/6)$: el déficit mide la curvatura.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'μs/día', tolerancia: 0.02,
    generar: function (r) {
      const k = r.pick([2, 2.5, 3, 4, 5, 6]);
      const GM = 3.986e14, R = 6.371e6, c = 299792458, rr = k * R;
      const v = (GM / (c * c) * (1 / R - 1 / rr) - GM / (2 * rr * c * c)) * 86400 * 1e6;
      return {
        enunciado: 'Un satélite en órbita circular de radio $r=' + k + 'R_\\oplus$ lleva un reloj atómico. Con $GM_\\oplus=3.986\\times10^{14}\\ \\mathrm{m^3/s^2}$, $R_\\oplus=6371$ km y sin rotación terrestre, ¿cuánto adelanta por día respecto a un reloj en el suelo (efectos gravitacional y cinemático)?',
        respuesta: v,
        explicacion: 'Neto $=\\frac{GM}{c^2}\\left(\\frac1{R}-\\frac1r\\right)-\\frac{GM}{2rc^2}=\\frac{GM}{Rc^2}\\left(1-\\frac{3}{2\\cdot' + k + '}\\right)$; por 86 400 s da $' + v.toFixed(2) + '\\ \\mu$s/día.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el límite newtoniano (campo débil, estático, partículas lentas), ¿qué componente de la métrica contiene el potencial gravitatorio $\\Phi$ y cómo?',
    opciones: ['$g_{00}\\simeq1+2\\Phi/c^2$', '$g_{00}\\simeq1-2\\Phi/c^2$', '$g_{11}\\simeq-1+\\Phi/c^2$', '$g_{0i}\\simeq\\partial_i\\Phi/c$'],
    correcta: 0,
    explicacion: 'De la ecuación geodésica, $\\ddot x^i=-\\tfrac{c^2}{2}\\partial_ih_{00}$, que coincide con $-\\partial_i\\Phi$ si $h_{00}=2\\Phi/c^2$. Como $\\Phi\\lt0$, $g_{00}\\lt1$ cerca de las masas: los relojes van más despacio.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el experimento de Pound y Rebka, los rayos gamma que suben por la torre llegan con mayor frecuencia de la que tenían al salir.',
    correcta: false,
    explicacion: 'Al subir, la luz «pierde energía» al salir del pozo de potencial y llega desplazada al <strong>rojo</strong> (menor frecuencia). Los que bajan llegan desplazados al azul. Pound y Rebka midieron la diferencia entre ambos casos.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuántas componentes independientes tiene el tensor métrico en un espacio-tiempo de 4 dimensiones?',
    opciones: ['10', '16', '6', '20'],
    correcta: 0,
    explicacion: '$g_{\\mu\\nu}$ es simétrica: $4\\cdot5/2=10$ componentes. (20 es el número de componentes independientes del tensor de Riemann en 4D.)'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En el plano con coordenadas polares, $\\dd l^2=\\dd r^2+r^2\\dd\\varphi^2$, la ecuación geodésica radial es $\\ddot r+\\Gamma^r_{\\ \\varphi\\varphi}\\dot\\varphi^2=0$. Escribe $\\Gamma^r_{\\ \\varphi\\varphi}$ en función de $r$.',
    respuesta: '-r', variables: ['r'], dominio: { r: [0.5, 3] },
    explicacion: 'Con $L=\\tfrac12(\\dot r^2+r^2\\dot\\varphi^2)$, Euler-Lagrange para $r$ da $\\ddot r-r\\dot\\varphi^2=0$, luego $\\Gamma^r_{\\ \\varphi\\varphi}=-r$: el término «centrífugo» de las coordenadas curvilíneas.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Al elegir coordenadas localmente inerciales en un punto $p$, ¿qué no se puede anular en general?',
    opciones: [
      'Ciertas combinaciones de las segundas derivadas de la métrica (la curvatura).',
      'Las primeras derivadas de la métrica en $p$.',
      'Los símbolos de Christoffel en $p$.',
      'La diferencia $g_{\\mu\\nu}(p)-\\eta_{\\mu\\nu}$.'
    ],
    correcta: 0,
    explicacion: 'Hay 80 parámetros de tercer orden en el cambio de coordenadas para 100 segundas derivadas de $g$: quedan 20 combinaciones irreducibles, las componentes del tensor de Riemann. En cambio $g(p)=\\eta$ y $\\partial g(p)=0$ (es decir, $\\Gamma(p)=0$) siempre se consiguen.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'km/s', tolerancia: 0.02,
    generar: function (r) {
      const M = r.pick([0.6, 0.8, 1.0, 1.2]), Rr = r.pick([0.008, 0.010, 0.012, 0.014]);
      const v = 1.32712e20 * M / (Rr * 6.957e8 * 299792458) / 1000;
      return {
        enunciado: 'Una enana blanca tiene $M=' + M + 'M_\\odot$ y $R=' + Rr + 'R_\\odot$. ¿Qué velocidad Doppler equivalente $v=cz$ tiene su corrimiento gravitacional al rojo? ($GM_\\odot=1.327\\times10^{20}\\ \\mathrm{m^3/s^2}$, $R_\\odot=6.957\\times10^8$ m.)',
        respuesta: v,
        explicacion: '$v=cz\\simeq GM/(Rc)=' + v.toFixed(1) + '$ km/s. Para el Sol sería solo 0.64 km/s: la compacidad de la enana blanca es unas cien veces mayor.'
      };
    }
  }
]);
