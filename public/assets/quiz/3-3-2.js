/* Banco de preguntas — 3.3.2 Fresnel, guías de onda y cavidades */
Quiz.registrar('3.3.2', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.pick([1.33, 1.45, 1.5, 1.52, 1.6, 1.7, 2.0, 2.42]);
      const th = Math.atan(n) * 180 / Math.PI;
      return {
        enunciado: 'Luz que viaja por el aire incide sobre un material de índice $n=' + n + '$. ¿Cuál es el ángulo de Brewster (en grados)?',
        respuesta: th,
        explicacion: '$\\tan\\theta_B=n_2/n_1=' + n + '$, luego $\\theta_B=' + th.toFixed(2) + '^\\circ$. En ese ángulo los rayos reflejado y refractado son perpendiculares y la polarización p no se refleja.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.pick([1.33, 1.5, 1.6, 1.8, 2.0, 2.42, 3.5]);
      const R = Math.pow((n - 1) / (n + 1), 2);
      return {
        enunciado: '¿Qué fracción de la intensidad se refleja en incidencia normal desde el aire sobre un material de índice $n=' + n + '$?',
        respuesta: R,
        explicacion: '$R=\\left(\\frac{n-1}{n+1}\\right)^2=\\left(\\frac{' + (n - 1).toFixed(2) + '}{' + (n + 1).toFixed(2) + '}\\right)^2\\approx' + R.toFixed(4) + '$. En incidencia normal no hay diferencia entre s y p.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Las leyes de la reflexión y de Snell se deducen exigiendo que la componente del vector de onda paralela a la frontera sea la misma para las ondas incidente, reflejada y transmitida.',
    correcta: true,
    explicacion: 'Las condiciones de frontera deben cumplirse en todo punto del plano $z=0$, lo que obliga a que las fases $\\mathbf k\\cdot\\mathbf r$ coincidan allí: $k_{Ix}=k_{Rx}=k_{Tx}$. De ahí $\\theta_R=\\theta_I$ y $n_1\\sin\\theta_I=n_2\\sin\\theta_T$. El argumento vale para cualquier tipo de onda.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el ángulo de Brewster, ¿qué ángulo forman el rayo reflejado (que solo contiene polarización s) y el rayo refractado?',
    opciones: ['$90^\\circ$', '$\\theta_B$', '$2\\theta_B$', '$45^\\circ$'],
    correcta: 0,
    explicacion: 'De $r_p=0$ y la ley de Snell se deduce $\\theta_I+\\theta_T=90^\\circ$, por lo que el reflejado y el refractado son perpendiculares. Los dipolos del medio, que oscilan a lo largo de $\\mathbf E_T$ (en el plano), apuntan hacia la dirección de reflexión y un dipolo no radia a lo largo de su eje.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n1 = r.pick([1.33, 1.45, 1.5, 1.6, 2.42]);
      const th = Math.asin(1 / n1) * 180 / Math.PI;
      return {
        enunciado: 'Calcula el ángulo crítico (en grados) para la reflexión total interna en la superficie que separa un medio de índice $n_1=' + n1 + '$ del aire.',
        respuesta: th,
        explicacion: '$\\sin\\theta_c=n_2/n_1=1/' + n1 + '$, luego $\\theta_c=' + th.toFixed(2) + '^\\circ$. Para ángulos mayores la onda transmitida se vuelve evanescente y $R=1$.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'En reflexión total interna (por encima del ángulo crítico), ¿cuáles de estas afirmaciones son correctas?',
    opciones: ['$|r_s|=|r_p|=1$', 'Existe un campo en el segundo medio que decae exponencialmente con la distancia a la frontera', 'El flujo medio de energía hacia el segundo medio es nulo', 'Las fases de $r_s$ y $r_p$ son iguales', 'La onda transmitida se propaga alejándose de la frontera con $\\theta_T=90^\\circ$'],
    correctas: [0, 1, 2],
    explicacion: 'La reflexión es total para ambas polarizaciones, pero con desfases distintos (eso permite el rombo de Fresnel). La onda evanescente viaja paralela a la frontera y decae hacia el interior del segundo medio; su Poynting medio no tiene componente normal.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué una guía de onda formada por un único tubo conductor hueco no admite un modo TEM?',
    opciones: ['Porque $\\mathbf E_t$ sería el gradiente de un potencial armónico constante en la única pared conductora, y por tanto nulo', 'Porque las ondas TEM no satisfacen la ecuación de ondas', 'Porque la frecuencia de corte del TEM es infinita', 'Sí lo admite, siempre que la sección sea circular'],
    correcta: 0,
    explicacion: 'Con $E_z=B_z=0$, $\\mathbf E_t$ cumple $\\nabla_t\\times\\mathbf E_t=0$ y $\\nabla_t\\cdot\\mathbf E_t=0$: deriva de un potencial que satisface la ecuación de Laplace en la sección y es constante en el contorno (un solo conductor). Por unicidad, el potencial es constante y $\\mathbf E_t=0$. El coaxial, con dos conductores, sí tiene modo TEM.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([15.8, 22.86, 34.85, 47.55, 72.14]);
      const f = 299792458 / (2 * a * 1e-3) / 1e9;
      return {
        enunciado: 'Una guía rectangular tiene una anchura interior $a=' + a + '$ mm (y $b\\lt a/2$). ¿Cuál es la frecuencia de corte de su modo fundamental, en GHz?',
        respuesta: f,
        explicacion: 'El modo fundamental es el TE$_{10}$, con $f_{10}=c/(2a)=2.998\\times10^8/(2\\times' + (a / 1000) + ')\\approx' + f.toFixed(3) + '$ GHz: la longitud de onda de corte es $2a$.'
      };
    },
    unidad: 'GHz', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En una guía de onda la velocidad de fase es mayor que $c$, pero la energía viaja con velocidad de grupo menor que $c$, y su producto es $c^2$.',
    correcta: true,
    explicacion: 'Con $\\omega^2=c^2k_c^2+c^2k_z^2$: $v_f=\\omega/k_z=c/\\sqrt{1-f_c^2/f^2}\\gt c$ y $v_g=\\dd\\omega/\\dd k_z=c^2k_z/\\omega=c\\sqrt{1-f_c^2/f^2}\\lt c$. Su producto es $c^2$, igual que en un plasma.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para un modo de corte $\\omega_c$ en una guía, escribe $k_z$ en función de $\\omega$ usando unidades en las que $c=1$ y $\\omega_c=1$ (variable $w$, con $w\\gt1$).',
    respuesta: 'sqrt(w^2-1)', variables: ['w'], dominio: { w: [1.1, 4] },
    explicacion: 'De $\\omega^2=\\omega_c^2+c^2k_z^2$ se obtiene $k_z=\\sqrt{\\omega^2-\\omega_c^2}/c=\\sqrt{w^2-1}$ en estas unidades. Para $w\\lt1$, $k_z$ es imaginario y el modo es evanescente.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const a = r.pick([20, 25, 30]), b = r.pick([10, 12]), d = r.pick([35, 40, 50]);
      const f = 299792458 / 2 * Math.sqrt(Math.pow(1 / (a / 100), 2) + Math.pow(1 / (d / 100), 2)) / 1e9;
      return {
        enunciado: 'Una cavidad rectangular vacía mide $a=' + a + '$ cm, $b=' + b + '$ cm y $d=' + d + '$ cm. ¿Cuál es la frecuencia (en GHz) de su modo fundamental TE$_{101}$?',
        respuesta: f,
        explicacion: '$f_{101}=\\frac c2\\sqrt{1/a^2+1/d^2}=\\frac{2.998\\times10^8}{2}\\sqrt{1/' + (a / 100) + '^2+1/' + (d / 100) + '^2}\\approx' + f.toFixed(4) + '$ GHz. Al ser $b$ la dimensión menor, el índice nulo se pone en $y$.'
      };
    },
    unidad: 'GHz', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Luz natural se refleja en la superficie de un lago con un ángulo cercano al de Brewster. ¿Cómo está polarizada la luz reflejada?',
    opciones: ['Principalmente en horizontal (paralela a la superficie)', 'Principalmente en vertical', 'Circularmente', 'No está polarizada'],
    correcta: 0,
    explicacion: 'La componente p (en el plano de incidencia, que es vertical) apenas se refleja cerca de $\\theta_B$, así que domina la s, perpendicular al plano de incidencia: horizontal. Las gafas polarizadas tienen el eje de transmisión vertical para bloquearla.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Una cavidad resuena a 5.00 GHz y su resonancia tiene una anchura (a media potencia) de 250 kHz. ¿Cuál es su factor de calidad $Q$?',
    respuesta: 20000, tolerancia: 0.01,
    explicacion: '$Q=f_0/\\Delta f=5.00\\times10^9/2.5\\times10^5=2.0\\times10^4$. La energía almacenada decae con constante de tiempo $Q/\\omega_0\\approx0.64\\ \\mathrm{\\mu s}$.'
  }
]);
