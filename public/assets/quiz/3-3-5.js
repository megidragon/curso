/* Banco de preguntas — 3.3.5 Interferencia y difracción */
Quiz.registrar('3.3.5', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const l = r.pick([450, 532, 589, 633]), d = r.pick([0.1, 0.2, 0.25, 0.5]), L = r.pick([1, 1.5, 2, 3]);
      const dy = l * 1e-9 * L / (d * 1e-3) * 1e3;
      return {
        enunciado: 'En un experimento de Young, $\\lambda=' + l + '$ nm, la separación entre rendijas es $d=' + d + '$ mm y la pantalla está a $L=' + L + '$ m. ¿Cuál es la separación entre franjas brillantes, en mm?',
        respuesta: dy,
        explicacion: '$\\Delta y=\\lambda L/d=' + l + '\\times10^{-9}\\times' + L + '/(' + d + '\\times10^{-3})\\approx' + dy.toFixed(3) + '$ mm.'
      };
    },
    unidad: 'mm', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const D = r.pick([0.1, 0.2, 1, 2.4, 8.2, 10]), l = r.pick([500, 550, 600]);
      const th = 1.22 * l * 1e-9 / D * 1e6;
      return {
        enunciado: 'Según el criterio de Rayleigh, ¿cuál es la resolución angular de un telescopio de $D=' + D + '$ m a $\\lambda=' + l + '$ nm? Da el resultado en microrradianes.',
        respuesta: th,
        explicacion: '$\\theta_{\\min}=1.22\\lambda/D=1.22\\times' + l + '\\times10^{-9}/' + D + '\\approx' + th.toFixed(4) + '\\ \\mathrm{\\mu rad}$. El 1.22 procede del primer cero de $J_1$ ($x=3.8317$).'
      };
    },
    unidad: 'µrad', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En la interferencia de dos haces de igual intensidad $I_0$, en los máximos se alcanza $4I_0$ y la intensidad media sobre muchas franjas es $2I_0$.',
    correcta: true,
    explicacion: '$I=4I_0\\cos^2(\\delta/2)$, con media $2I_0$: la interferencia no crea ni destruye energía, la redistribuye.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Si se estrecha una rendija, ¿qué le ocurre a su patrón de difracción de Fraunhofer?',
    opciones: ['Se ensancha (el primer cero se aleja del centro)', 'Se estrecha', 'No cambia de forma, solo de intensidad', 'Desaparece la franja central'],
    correcta: 0,
    explicacion: 'El primer cero cumple $a\\sin\\theta=\\lambda$: menor $a$, mayor $\\theta$. Es la escala inversa de la transformada de Fourier.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([300, 500, 600, 1200]), l = r.pick([450, 500, 550, 650]), m = r.pick([1, 2]);
      const s = m * l * 1e-9 * n * 1e3;
      if (s >= 1) return { enunciado: 'Con una red de ' + n + ' líneas/mm y $\\lambda=' + l + '$ nm, ¿a qué ángulo aparece el primer orden (en grados)?', respuesta: Math.asin(l * 1e-9 * n * 1e3) * 180 / Math.PI, explicacion: '$\\sin\\theta=\\lambda/d$ con $d=1/' + n + '$ mm.' };
      return {
        enunciado: 'Con una red de ' + n + ' líneas/mm y luz de $' + l + '$ nm, ¿a qué ángulo (en grados) aparece el orden $m=' + m + '$?',
        respuesta: Math.asin(s) * 180 / Math.PI,
        explicacion: '$d\\sin\\theta=m\\lambda$ con $d=1/' + n + '$ mm: $\\sin\\theta=' + s.toFixed(4) + '$, $\\theta\\approx' + (Math.asin(s) * 180 / Math.PI).toFixed(2) + '^\\circ$.'
      };
    },
    unidad: '°', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿De qué depende el poder de resolución $\\lambda/\\Delta\\lambda$ de una red de difracción?',
    opciones: ['Del orden $m$ y del número $N$ de líneas iluminadas ($\\mathcal R=mN$)', 'Solo de la separación entre líneas', 'De la anchura de cada línea', 'De la distancia a la pantalla'],
    correcta: 0,
    explicacion: 'Los máximos principales tienen anchura $\\Delta\\phi=2\\pi/N$ y se desplazan $2\\pi m\\Delta\\lambda/\\lambda$: igualando, $\\lambda/\\Delta\\lambda=mN$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas medidas reducen la visibilidad de las franjas de una doble rendija?',
    opciones: ['Usar una fuente de mayor anchura espectral (para órdenes altos)', 'Usar una fuente de mayor tamaño angular', 'Iluminar cada rendija con fuentes independientes distintas', 'Alejar la pantalla', 'Reducir la intensidad de la fuente'],
    correctas: [0, 1, 2],
    explicacion: 'La visibilidad mide la coherencia: baja con la anchura espectral (coherencia temporal), con el tamaño de la fuente (espacial) y desaparece con fuentes independientes. Alejar la pantalla solo agranda las franjas; la intensidad no afecta al contraste (incluso fotón a fotón aparecen las franjas).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const l = r.pick([500, 550, 633, 800]), dl = r.pick([1, 5, 10, 40, 100]);
      const lc = l * l / dl / 1000;
      return {
        enunciado: 'Una fuente emite a $\\lambda=' + l + '$ nm con anchura espectral $\\Delta\\lambda=' + dl + '$ nm. ¿Cuál es su longitud de coherencia aproximada, en µm?',
        respuesta: lc,
        explicacion: '$\\ell_c\\approx\\lambda^2/\\Delta\\lambda=' + l + '^2/' + dl + '$ nm $\\approx' + lc.toFixed(2) + '\\ \\mathrm{\\mu m}$.'
      };
    },
    unidad: 'µm', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el régimen de Fraunhofer, el campo difractado es proporcional a la transformada de Fourier bidimensional de la función de transmisión de la abertura.',
    correcta: true,
    explicacion: 'Si $N_F=a^2/\\lambda z\\ll1$, el término cuadrático de la fase es despreciable y $U\\propto\\iint A(x,y)\\e^{-\\ii(k_xx+k_yy)}\\dd x\\,\\dd y$ con $k_x=k\\sin\\theta_x$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la difracción de Fresnel por un borde recto, ¿qué intensidad llega al borde de la sombra geométrica?',
    opciones: ['$I_0/4$', '$I_0/2$', '$0$', '$I_0$'],
    correcta: 0,
    explicacion: 'El fasor va del centro de la espiral de Cornu a uno de sus ojos: la mitad de la longitud del fasor libre, luego un cuarto de la intensidad.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const a = r.pick([0.5, 1, 2, 3]), l = r.pick([500, 633]), z = r.pick([0.5, 1, 2, 5]);
      const nf = Math.pow(a * 1e-3, 2) / (l * 1e-9 * z);
      return {
        enunciado: 'Una abertura de semianchura $a=' + a + '$ mm se ilumina con luz de ' + l + ' nm y se observa a $z=' + z + '$ m. ¿Cuánto vale el número de Fresnel $N_F=a^2/(\\lambda z)$?',
        respuesta: nf,
        explicacion: '$N_F=(' + a + '\\times10^{-3})^2/(' + l + '\\times10^{-9}\\times' + z + ')\\approx' + nf.toFixed(3) + '$. Si $N_F\\ll1$ se aplica Fraunhofer; si $N_F\\gtrsim1$, Fresnel.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Escribe la intensidad normalizada del patrón de dos rendijas puntuales en función del desfase $\\delta$ entre ellas (variable <code>d</code>), de modo que valga 1 en los máximos.',
    respuesta: 'cos(d/2)^2', variables: ['d'], dominio: { d: [0, 6] },
    explicacion: '$|1+\\e^{\\ii\\delta}|^2=2+2\\cos\\delta=4\\cos^2(\\delta/2)$; normalizando, $\\cos^2(\\delta/2)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const l = r.pick([450, 500, 550, 600, 633]), nc = r.pick([1.23, 1.30, 1.38, 1.45]);
      const t = l / (4 * nc);
      return {
        enunciado: 'Una capa antirreflectante de índice $n_c=' + nc.toFixed(2) + '$ se deposita sobre vidrio ($n=1.52$). ¿Qué espesor mínimo (en nm) minimiza la reflexión en incidencia normal para $\\lambda=' + l + '$ nm?',
        respuesta: t,
        explicacion: 'Las dos reflexiones (aire-capa y capa-vidrio) sufren ambas un cambio de fase de $\\pi$, que se compensan; la interferencia es destructiva si $2n_ct=\\lambda/2$: $t=\\lambda/(4n_c)=' + l + '/(4\\times' + nc.toFixed(2) + ')\\approx' + t.toFixed(1) + '$ nm.'
      };
    },
    unidad: 'nm', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En una doble rendija con $d=2a$ (separación igual al doble de la anchura), ¿qué órdenes de interferencia faltan?',
    opciones: ['Los pares $m=\\pm2,\\pm4,\\ldots$', 'Los impares', 'Solo $m=0$', 'Ninguno'],
    correcta: 0,
    explicacion: 'Los máximos de interferencia están en $\\sin\\theta=m\\lambda/d=m\\lambda/2a$ y los ceros de difracción en $\\sin\\theta=n\\lambda/a$: coinciden para $m=2n$.'
  }
]);
