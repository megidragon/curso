/* Banco de preguntas — 3.2.1 Ley de Faraday, corriente de desplazamiento y ecuaciones de Maxwell */
Quiz.registrar('3.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un imán potente está <strong>en reposo</strong> dentro de una espira conductora en reposo. ¿Qué corriente circula por la espira?',
    opciones: ['Ninguna: el flujo no cambia', 'Una corriente constante proporcional a $B$', 'Una corriente que decrece exponencialmente', 'Depende del polo que apunte hacia arriba'],
    correcta: 0,
    explicacion: 'La fem es $-\\dd\\Phi/\\dd t$. Si nada se mueve ni cambia, el flujo es constante y la fem es nula, por intenso que sea el campo. Lo que induce corriente es el <em>cambio</em> del flujo.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'V', tolerancia: 0.01,
    generar: function (r) {
      const N = r.pick([20, 50, 100, 200]), A = r.pick([2, 4, 5, 10]), B = r.pick([0.2, 0.4, 0.5, 0.8]), dt = r.pick([10, 20, 50, 100]);
      const e = N * A * 1e-4 * B / (dt * 1e-3);
      return {
        enunciado: 'Una bobina de ' + N + ' vueltas y área $' + A + '\\ \\mathrm{cm^2}$ está perpendicular a un campo que baja uniformemente de $' + B + '$ T a cero en $' + dt + '$ ms. ¿Qué fem media (en valor absoluto) se induce?',
        respuesta: e,
        explicacion: '$|\\mathcal E|=N\\,A\\,\\Delta B/\\Delta t=' + N + '\\times' + A + '\\times10^{-4}\\times' + B + '/' + (dt / 1000) + '\\approx' + e.toPrecision(3) + '$ V. Recuerda pasar el área a $\\mathrm{m^2}$ y el tiempo a segundos.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Fuera de un solenoide ideal muy largo, donde $\\mathbf B=0$, el campo eléctrico inducido es nulo aunque la corriente del solenoide varíe.',
    correcta: false,
    explicacion: 'Falso. La ley de Faraday en una circunferencia de radio $s\\gt a$ da $2\\pi sE=-\\dot B\\,\\pi a^2$, es decir $E=-a^2\\dot B/(2s)\\neq0$. El campo $\\mathbf E$ depende del flujo encerrado, no del valor local de $\\mathbf B$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué ecuaciones de la electrostática y la magnetostática <strong>cambian</strong> cuando los campos dependen del tiempo? Marca todas.',
    opciones: ['$\\nabla\\times\\mathbf E=0$', '$\\nabla\\times\\mathbf B=\\mu_0\\mathbf J$', '$\\nabla\\cdot\\mathbf E=\\rho/\\varepsilon_0$', '$\\nabla\\cdot\\mathbf B=0$'],
    correctas: [0, 1],
    explicacion: 'Las leyes de rotacional adquieren términos temporales: $\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B$ (Faraday) y $\\nabla\\times\\mathbf B=\\mu_0\\mathbf J+\\mu_0\\varepsilon_0\\partial_t\\mathbf E$ (Maxwell). Las dos leyes de divergencia se mantienen tal cual.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'V', tolerancia: 0.01,
    generar: function (r) {
      const B = r.pick([0.2, 0.3, 0.5, 0.8, 1.2]), L = r.pick([0.1, 0.15, 0.2, 0.3, 0.5]), v = r.pick([1, 2, 2.5, 4, 5]);
      return {
        enunciado: 'Una barra conductora de longitud $L=' + L + '$ m se mueve a $v=' + v + '$ m/s perpendicular a sí misma y a un campo uniforme $B=' + B + '$ T. ¿Qué fem aparece entre sus extremos?',
        respuesta: B * L * v,
        explicacion: 'Fem de movimiento: $\\mathcal E=BLv=' + B + '\\times' + L + '\\times' + v + '=' + (B * L * v).toPrecision(3) + '$ V. Se debe a la fuerza $q\\,\\mathbf v\\times\\mathbf B$ sobre las cargas de la barra.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'El flujo por una espira es $\\Phi(t)=0.5\\,\\e^{-2t}$ Wb ($t$ en segundos). Escribe la fem inducida $\\mathcal E(t)$ en voltios.',
    respuesta: 'exp(-2*t)', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: '$\\mathcal E=-\\dd\\Phi/\\dd t=-0.5\\times(-2)\\,\\e^{-2t}=\\e^{-2t}$ V. La fem es positiva: la corriente inducida intenta mantener el flujo que decrece (ley de Lenz).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué la ley de Ampère $\\nabla\\times\\mathbf B=\\mu_0\\mathbf J$ no puede ser válida en general?',
    opciones: ['Porque implica $\\nabla\\cdot\\mathbf J=0$, incompatible con $\\partial_t\\rho\\neq0$ y la conservación de la carga', 'Porque no respeta la ley de Lenz', 'Porque predice monopolos magnéticos', 'Porque solo vale en el vacío y no en medios materiales'],
    correcta: 0,
    explicacion: 'La divergencia de un rotacional es cero, así que Ampère exige $\\nabla\\cdot\\mathbf J=0$. Pero la continuidad dice $\\nabla\\cdot\\mathbf J=-\\partial_t\\rho$. Añadir $\\varepsilon_0\\partial_t\\mathbf E$ arregla la divergencia gracias a la ley de Gauss.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'mA', tolerancia: 0.01,
    generar: function (r) {
      const A = r.pick([0.01, 0.02, 0.05]), dEdt = r.pick([1e11, 2e11, 5e11, 1e12]);
      const Id = 8.8541878128e-12 * A * dEdt * 1000;
      return {
        enunciado: 'Entre las placas de un condensador de área $A=' + A + '\\ \\mathrm{m^2}$ el campo eléctrico (uniforme) crece a razón de $' + (dEdt / 1e11) + '\\times10^{11}\\ \\mathrm{V/(m\\,s)}$. ¿Cuánto vale la corriente de desplazamiento total? (Usa $\\varepsilon_0=8.854\\times10^{-12}$ F/m.)',
        respuesta: Id,
        explicacion: '$I_d=\\varepsilon_0A\\,\\dd E/\\dd t=8.854\\times10^{-12}\\times' + A + '\\times' + (dEdt / 1e11) + '\\times10^{11}' + '\\approx' + Id.toPrecision(3) + '$ mA. Es igual a la corriente de conducción que llega a las placas, $\\dd Q/\\dd t$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La ley de Lenz (el signo menos de la ley de Faraday) es una consecuencia de la conservación de la energía.',
    correcta: true,
    explicacion: 'Si la corriente inducida reforzara la variación de flujo, esta crecería sin límite y se crearía energía de la nada. Por eso un imán cae despacio por un tubo de cobre: la energía potencial se disipa en las corrientes inducidas.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'm/s', tolerancia: 0.002,
    enunciado: 'Calcula $1/\\sqrt{\\mu_0\\varepsilon_0}$ con $\\mu_0=1.25664\\times10^{-6}$ N/A² y $\\varepsilon_0=8.8542\\times10^{-12}$ F/m.',
    respuesta: 2.99792e8,
    explicacion: '$1/\\sqrt{1.25664\\times10^{-6}\\times8.8542\\times10^{-12}}\\approx2.998\\times10^{8}$ m/s, la velocidad de la luz. Así concluyó Maxwell que la luz es una onda electromagnética.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En un generador, una bobina plana gira en un campo uniforme $\\mathbf B$. ¿En qué posición es <strong>máxima</strong> la fem?',
    opciones: ['Cuando el plano de la bobina es paralelo a $\\mathbf B$ (flujo nulo)', 'Cuando el plano de la bobina es perpendicular a $\\mathbf B$ (flujo máximo)', 'A 45° entre ambas posiciones', 'La fem es la misma en todas las posiciones'],
    correcta: 0,
    explicacion: 'Con $\\Phi=NBA\\cos\\omega t$, la fem es $NBA\\omega\\sin\\omega t$: máxima cuando $\\cos\\omega t=0$, es decir, cuando el flujo pasa por cero y cambia más deprisa.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'mH', tolerancia: 0.01,
    generar: function (r) {
      const N = r.pick([200, 400, 600, 1000]), l = r.pick([0.1, 0.2, 0.3]), rad = r.pick([0.5, 1, 1.5, 2]);
      const L = 1.25663706212e-6 * N * N * Math.PI * (rad / 100) * (rad / 100) / l * 1000;
      return {
        enunciado: 'Calcula la autoinductancia de un solenoide largo de $N=' + N + '$ vueltas, longitud $' + l + '$ m y radio $' + rad + '$ cm.',
        respuesta: L,
        explicacion: '$L=\\mu_0N^2\\pi r^2/\\ell=1.2566\\times10^{-6}\\times' + N + '^2\\times\\pi\\times(' + (rad / 100) + ')^2/' + l + '\\approx' + L.toPrecision(3) + '$ mH. Crece con $N^2$ porque el campo y el número de vueltas que lo abrazan crecen ambos con $N$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En un medio material, ¿cuál es la forma correcta de la ley de Ampère-Maxwell en términos de los campos auxiliares?',
    opciones: ['$\\nabla\\times\\mathbf H=\\mathbf J_f+\\partial\\mathbf D/\\partial t$', '$\\nabla\\times\\mathbf H=\\mathbf J_f$', '$\\nabla\\times\\mathbf B=\\mu_0\\mathbf J_f+\\partial\\mathbf D/\\partial t$', '$\\nabla\\times\\mathbf D=\\mathbf J_f+\\partial\\mathbf H/\\partial t$'],
    correcta: 0,
    explicacion: 'Separando $\\mathbf J=\\mathbf J_f+\\nabla\\times\\mathbf M+\\partial_t\\mathbf P$ e introduciendo $\\mathbf H=\\mathbf B/\\mu_0-\\mathbf M$ y $\\mathbf D=\\varepsilon_0\\mathbf E+\\mathbf P$, las corrientes ligadas se absorben y queda $\\nabla\\times\\mathbf H=\\mathbf J_f+\\partial_t\\mathbf D$.'
  }
]);
