/* Banco de preguntas — 2.5.1 Postulados de Einstein, transformaciones de Lorentz y estructura causal */
Quiz.registrar('2.5.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas afirmaciones es <strong>incompatible</strong> con los postulados de Einstein?',
    opciones: ['La luz de una linterna en un tren que va a $v$ viaja a $c+v$ respecto del andén.', 'Un experimento dentro de un laboratorio inercial cerrado no puede detectar su velocidad.', 'La luz de una estrella que se aleja nos llega a la velocidad $c$.', 'Dos observadores inerciales pueden discrepar sobre si dos sucesos son simultáneos.'],
    correcta: 0,
    explicacion: 'El segundo postulado dice que la luz va a $c$ en todo sistema inercial, independientemente del movimiento de la fuente: la suma galileana $c+v$ es falsa. La relatividad de la simultaneidad, en cambio, es una consecuencia de los postulados.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const b = r.pick([0.28, 0.6, 0.8, 0.866, 0.9, 0.95, 0.96, 0.99]);
      const g = 1 / Math.sqrt(1 - b * b);
      return {
        enunciado: 'Calcula el factor de Lorentz $\\gamma$ de un sistema que se mueve con $\\beta=' + b + '$.',
        respuesta: g,
        explicacion: '$\\gamma=1/\\sqrt{1-\\beta^2}=1/\\sqrt{1-' + b + '^2}\\approx' + g.toFixed(4) + '$. Recuerda que $\\gamma\\ge1$ siempre.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si dos sucesos tienen separación temporal ($\\Delta s^2\\gt0$), existe un observador inercial para el que ocurren en orden inverso.',
    correcta: false,
    explicacion: 'Con $|\\Delta x|\\lt c\\Delta t$ y $|\\beta|\\lt1$, $c\\Delta t\'=\\gamma(c\\Delta t-\\beta\\Delta x)$ tiene el mismo signo que $\\Delta t$ para cualquier $\\beta$. Solo los pares con separación espacial pueden invertir su orden; por eso no pueden estar conectados causalmente.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const g = r.pick([5, 8, 10, 12, 20, 29.33]);
      const tau = 2.1969811e-6, c = 299792458;
      const d = Math.sqrt(g * g - 1) * c * tau;
      return {
        enunciado: 'Un muón ($\\tau=2.197\\ \\mu\\mathrm s$) tiene factor de Lorentz $\\gamma=' + g + '$. ¿Qué distancia media recorre en el laboratorio antes de desintegrarse? Da el resultado en metros ($c=2.998\\times10^8$ m/s).',
        respuesta: d,
        explicacion: '$d=v\\,\\gamma\\tau=\\gamma\\beta c\\tau=\\sqrt{\\gamma^2-1}\\,c\\tau=\\sqrt{' + g + '^2-1}\\times658.6\\ \\mathrm m\\approx' + d.toFixed(0) + '$ m. Sin dilatación, el recorrido medio no podría superar $c\\tau\\approx659$ m.'
      };
    },
    unidad: 'm', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué magnitudes tienen el <strong>mismo valor</strong> para todos los observadores inerciales? Marca todas las correctas.',
    opciones: ['El intervalo $\\Delta s^2$ entre dos sucesos', 'La velocidad de la luz en el vacío', 'El tiempo propio entre dos sucesos de la línea de universo de una partícula', 'El intervalo de tiempo $\\Delta t$ entre dos sucesos', 'La longitud de una regla', 'El carácter temporal o espacial de la separación entre dos sucesos'],
    correctas: [0, 1, 2, 5],
    explicacion: '$\\Delta s^2$, $c$, el tiempo propio (que es $\\sqrt{\\Delta s^2}/c$ a lo largo de la línea de universo) y el signo de $\\Delta s^2$ son invariantes. $\\Delta t$ cambia (dilatación, simultaneidad relativa) y la longitud depende del sistema (contracción).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En $S$, el suceso $A$ está en $(ct,x)=(0,0)$ y el $B$ en $(ct,x)=(2\\ \\mathrm m,\\,5\\ \\mathrm m)$. ¿Qué se puede afirmar?',
    opciones: ['La separación es espacial y existe un sistema en que $B$ ocurre antes que $A$.', 'La separación es temporal y $A$ puede causar $B$.', 'La separación es luminosa: solo un rayo de luz las conecta.', 'La separación es espacial, pero el orden es el mismo para todos.'],
    correcta: 0,
    explicacion: '$\\Delta s^2=4-25=-21\\ \\mathrm{m^2}\\lt0$: separación espacial. Con $\\beta\\gt2/5=0.4$, $c\\Delta t\'=\\gamma(2-5\\beta)\\lt0$, así que $B$ ocurre antes que $A$ en ese sistema.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const L0 = r.pick([1, 2, 5, 10, 25]);
      const b = r.pick([0.5, 0.6, 0.8, 0.9, 0.95]);
      const L = L0 * Math.sqrt(1 - b * b);
      return {
        enunciado: 'Una nave de longitud propia ' + L0 + ' m pasa frente a ti a $\\beta=' + b + '$. ¿Qué longitud le mides en la dirección del movimiento?',
        respuesta: L,
        explicacion: '$L=L_0/\\gamma=L_0\\sqrt{1-\\beta^2}=' + L0 + '\\sqrt{1-' + b + '^2}\\approx' + L.toFixed(3) + '$ m. La longitud propia (la mayor) se mide en el sistema en reposo de la nave.'
      };
    },
    unidad: 'm', tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para un boost con $\\beta=0.6$ en la dirección $x$, escribe $ct\'$ en función de $ct$ y $x$. Usa la variable <code>t</code> para $ct$ y <code>x</code> para $x$.',
    respuesta: '1.25*(t-0.6*x)', variables: ['t', 'x'], dominio: { t: [-3, 3], x: [-3, 3] },
    explicacion: 'Con $\\gamma=1/\\sqrt{1-0.36}=1.25$: $ct\'=\\gamma(ct-\\beta x)=1.25\\,ct-0.75\\,x$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b1 = r.pick([0.3, 0.5, 0.6, 0.8]), b2 = r.pick([0.4, 0.5, 0.7, 0.9]);
      const phi = Math.atanh(b1) + Math.atanh(b2);
      return {
        enunciado: 'Se aplican sucesivamente dos boosts colineales con $\\beta_1=' + b1 + '$ y $\\beta_2=' + b2 + '$. ¿Cuál es la rapidez total $\\phi$ del boost compuesto?',
        respuesta: phi,
        explicacion: 'Las rapideces de boosts colineales se suman: $\\phi=\\operatorname{artanh}' + b1 + '+\\operatorname{artanh}' + b2 + '\\approx' + phi.toFixed(4) + '$. La velocidad resultante es $\\tanh\\phi=' + Math.tanh(phi).toFixed(4) + '$, menor que 1.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la paradoja de los gemelos, ¿qué rompe la simetría entre la gemela que se queda y la que viaja?',
    opciones: ['La viajera cambia de sistema inercial al dar la vuelta; su línea de universo no es recta y tiene menos tiempo propio.', 'La viajera se mueve más rápido que la luz al girar.', 'La dilatación temporal solo actúa sobre los relojes, no sobre los organismos.', 'La gravedad de la Tierra frena el reloj de quien se queda.'],
    correcta: 0,
    explicacion: 'Entre dos sucesos con separación temporal, la línea de universo inercial maximiza el tiempo propio. La gemela terrestre es inercial (en buena aproximación); la viajera no, porque acelera al girar. No hace falta gravedad para explicarlo, y todos los procesos físicos (también biológicos) envejecen según el tiempo propio.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La dilatación temporal debida a la velocidad hace que los relojes de los satélites GPS atrasen respecto de los relojes terrestres, pero el efecto gravitatorio, de signo contrario, es mayor.',
    correcta: true,
    explicacion: 'El efecto cinemático es de unos $-7.2\\ \\mu$s/día y el gravitatorio de unos $+45.8\\ \\mu$s/día: el reloj del satélite adelanta en neto unos $38.6\\ \\mu$s/día, y se corrige ajustando su frecuencia en fábrica.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const L0 = r.pick([100, 200, 300, 500]), b = r.pick([0.5, 0.6, 0.8]);
      const dt = b * L0 / 299792458 * 1e9;
      return {
        enunciado: 'Un tren de longitud propia ' + L0 + ' m tiene relojes sincronizados (en el tren) en la cabeza y en la cola, y pasa por la estación a $\\beta=' + b + '$. En un mismo instante de la estación, ¿cuántos nanosegundos va adelantado el reloj de cola respecto del de cabeza?',
        respuesta: dt,
        explicacion: 'En $S$, $t\'=\\gamma(t-vx/c^2)$ con $t$ fijo y $\\Delta x=L_0/\\gamma$: $\\Delta t\'=\\gamma\\beta\\Delta x/c=\\beta L_0/c\\approx' + dt.toFixed(1) + '$ ns. El reloj que va delante se retrasa.'
      };
    },
    unidad: 'ns', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En un diagrama de Minkowski de $S$, ¿dónde corta el eje $ct\'$ de un sistema con rapidez $\\phi$ al suceso $ct\'=1,\\ x\'=0$?',
    opciones: ['En $(x,ct)=(\\sinh\\phi,\\cosh\\phi)$, sobre la hipérbola $c^2t^2-x^2=1$', 'En $(x,ct)=(\\sin\\phi,\\cos\\phi)$, sobre la circunferencia unidad', 'En $(x,ct)=(\\tanh\\phi,1)$', 'En $(x,ct)=(\\phi,1)$'],
    correcta: 0,
    explicacion: 'Por la transformación inversa, $ct=\\gamma(ct\'+\\beta x\')=\\cosh\\phi$ y $x=\\gamma(x\'+\\beta ct\')=\\sinh\\phi$. Por la invariancia del intervalo, el punto está sobre $c^2t^2-x^2=1$: las hipérbolas invariantes calibran las escalas de todos los ejes.'
  }
]);
