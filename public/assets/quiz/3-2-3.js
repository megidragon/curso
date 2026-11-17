/* Banco de preguntas — 3.2.3 Potenciales retardados y calibres de Lorenz y de Coulomb */
Quiz.registrar('3.2.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En electrodinámica, ¿cómo se obtiene el campo eléctrico a partir de los potenciales?',
    opciones: ['$\\mathbf E=-\\nabla\\phi-\\partial\\mathbf A/\\partial t$', '$\\mathbf E=-\\nabla\\phi$', '$\\mathbf E=\\nabla\\times\\mathbf A$', '$\\mathbf E=-\\nabla\\phi+\\nabla\\times\\mathbf A$'],
    correcta: 0,
    explicacion: 'De la ley de Faraday con $\\mathbf B=\\nabla\\times\\mathbf A$ se sigue que $\\mathbf E+\\partial_t\\mathbf A$ tiene rotacional nulo, así que es $-\\nabla\\phi$. El término $-\\partial_t\\mathbf A$ es el campo inducido, no conservativo.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una transformación de calibre $\\mathbf A\\to\\mathbf A+\\nabla\\lambda$, $\\phi\\to\\phi-\\partial_t\\lambda$ cambia el campo magnético pero no el eléctrico.',
    correcta: false,
    explicacion: 'No cambia ninguno de los dos: $\\nabla\\times\\nabla\\lambda=0$ deja $\\mathbf B$ intacto y, en $\\mathbf E$, los términos $+\\nabla\\partial_t\\lambda$ y $-\\partial_t\\nabla\\lambda$ se cancelan.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué condición define el calibre de Lorenz (en SI)?',
    opciones: ['$\\nabla\\cdot\\mathbf A+\\dfrac{1}{c^2}\\pdv{\\phi}{t}=0$', '$\\nabla\\cdot\\mathbf A=0$', '$\\phi=0$', '$\\nabla\\times\\mathbf A=0$'],
    correcta: 0,
    explicacion: 'Con esa condición las ecuaciones se desacoplan en $\\Box\\phi=\\rho/\\varepsilon_0$ y $\\Box\\mathbf A=\\mu_0\\mathbf J$. La segunda opción es el calibre de Coulomb y la tercera el temporal.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre el calibre de Coulomb ($\\nabla\\cdot\\mathbf A=0$), marca las afirmaciones correctas.',
    opciones: ['$\\phi$ satisface la ecuación de Poisson y responde instantáneamente a las cargas', 'Los campos $\\mathbf E$ y $\\mathbf B$ se propagan instantáneamente', 'Es el calibre natural para describir la radiación en ausencia de fuentes', 'No es un calibre relativistamente covariante'],
    correctas: [0, 2, 3],
    explicacion: '$\\phi$ es instantáneo, pero no es observable: la parte instantánea de $-\\nabla\\phi$ la cancela un término de $-\\partial_t\\mathbf A$, y $\\mathbf E$ es causal. La condición $\\nabla\\cdot\\mathbf A=0$ distingue un sistema de referencia, por lo que no es covariante.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 's', tolerancia: 0.01,
    generar: function (r) {
      const casos = [['la Luna', 3.844e8], ['Marte en su máxima aproximación (unos $5.6\\times10^{10}$ m)', 5.6e10], ['un satélite GPS (unos $2.02\\times10^{7}$ m)', 2.02e7], ['Júpiter (unos $6.3\\times10^{11}$ m)', 6.3e11]];
      const c = r.pick(casos);
      return {
        enunciado: 'Una señal electromagnética viaja hasta ' + c[0] + (c[0] === 'la Luna' ? ' (distancia media $3.844\\times10^{8}$ m)' : '') + '. ¿Cuánto tiempo de retardo hay? ($c=2.998\\times10^8$ m/s.)',
        respuesta: c[1] / 299792458,
        explicacion: '$t-t_r=R/c=' + c[1].toExponential(3) + '/2.998\\times10^8\\approx' + (c[1] / 299792458).toPrecision(3) + '$ s.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Partiendo de $\\phi=0$, $\\mathbf A=0$, se aplica el calibre $\\lambda=\\sin(x)\\,t^2$. Escribe el nuevo potencial escalar $\\phi\'(x,t)$.',
    respuesta: '-2*t*sin(x)', variables: ['x', 't'], dominio: { x: [-2, 2], t: [0, 2] },
    explicacion: '$\\phi\'=\\phi-\\partial_t\\lambda=-2t\\sin x$, y $\\mathbf A\'=\\nabla\\lambda=t^2\\cos x\\,\\hat{\\mathbf x}$. Los campos siguen siendo nulos: $E_x=-\\partial_x\\phi\'-\\partial_tA\'_x=2t\\cos x-2t\\cos x=0$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es la función de Green retardada de $\\Box=\\frac1{c^2}\\partial_t^2-\\nabla^2$ en tres dimensiones?',
    opciones: ['$\\dfrac{\\delta(t-R/c)}{4\\pi R}$', '$\\dfrac{\\theta(t-R/c)}{4\\pi R}$', '$\\dfrac{\\delta(t+R/c)}{4\\pi R}$', '$\\dfrac{\\e^{-R/c}}{4\\pi R}$'],
    correcta: 0,
    explicacion: 'Un destello puntual produce una cáscara esférica que se expande a velocidad $c$ sin dejar cola (principio de Huygens en 3D). $\\delta(t+R/c)$ es la solución avanzada, no causal; la función escalón $\\theta$ aparece en 1D (y dentro del cono en 2D).'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'µT', tolerancia: 0.01,
    generar: function (r) {
      const I0 = r.pick([5, 10, 20]), s = r.pick([1, 2, 3]), t = r.pick([15, 20, 30, 40]);
      const ct = 299792458 * t * 1e-9, B = 2e-7 * I0 / s * ct / Math.sqrt(ct * ct - s * s) * 1e6;
      return {
        enunciado: 'En un hilo infinito se enciende de golpe una corriente $I_0=' + I0 + '$ A en $t=0$. ¿Qué campo magnético hay a $s=' + s + '$ m del hilo en $t=' + t + '$ ns? ($\\mu_0/2\\pi=2\\times10^{-7}$ T·m/A, $c=2.998\\times10^8$ m/s.)',
        respuesta: B,
        explicacion: '$ct=' + ct.toFixed(3) + '$ m $\\gt s$, así que el campo ya llegó: $B=\\frac{\\mu_0I_0}{2\\pi s}\\frac{ct}{\\sqrt{(ct)^2-s^2}}\\approx' + B.toPrecision(3) + '$ µT, algo mayor que el valor estático $' + (0.2 * I0 / s).toPrecision(3) + '$ µT.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Los potenciales retardados del calibre de Lorenz cumplen automáticamente la condición de Lorenz gracias a la ecuación de continuidad.',
    correcta: true,
    explicacion: 'Al calcular $\\nabla\\cdot\\mathbf A$ aparece $\\nabla\'\\cdot\\mathbf J$ evaluado en el tiempo retardado, que por continuidad es $-\\dot\\rho$; ese término cancela exactamente $\\frac1{c^2}\\partial_t\\phi$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Partiendo de unos potenciales en el calibre de Lorenz, ¿qué condición debe cumplir $\\lambda$ para que los nuevos potenciales sigan en ese calibre?',
    opciones: ['$\\Box\\lambda=0$', '$\\nabla^2\\lambda=0$', '$\\partial_t\\lambda=0$', 'Ninguna: cualquier $\\lambda$ conserva el calibre de Lorenz'],
    correcta: 0,
    explicacion: 'La transformación cambia $\\nabla\\cdot\\mathbf A+\\frac1{c^2}\\partial_t\\phi$ en $\\nabla^2\\lambda-\\frac1{c^2}\\partial_t^2\\lambda=-\\Box\\lambda$. Para no salirse del calibre, $\\lambda$ debe resolver la ecuación de ondas homogénea, por ejemplo $\\lambda=f(x-ct)$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm', tolerancia: 0.01,
    generar: function (r) {
      const f = r.pick([50, 1e6, 1e8, 1e9, 2.4e9]);
      const nombres = { 50: '50 Hz (red eléctrica)', 1000000: '1 MHz (radio AM)', 100000000: '100 MHz (radio FM)', 1000000000: '1 GHz', 2400000000: '2.4 GHz (wifi)' };
      return {
        enunciado: 'Un circuito es cuasiestático si su tamaño es mucho menor que la longitud de onda $\\lambda=c/f$. ¿Cuánto vale $\\lambda$ para ' + nombres[f] + '? ($c=2.998\\times10^8$ m/s.)',
        respuesta: 299792458 / f,
        explicacion: '$\\lambda=c/f\\approx' + (299792458 / f).toPrecision(3) + '$ m. Si el sistema es comparable o mayor que esto, los retardos importan y el sistema radia.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'El campo eléctrico de una distribución variable, ¿se obtiene simplemente evaluando la ley de Coulomb con $\\rho(\\mathbf r\',t_r)$?',
    opciones: ['No: las ecuaciones de Jefimenko añaden términos con $\\dot\\rho$ y $\\dot{\\mathbf J}$ que decaen como $1/R$', 'Sí, siempre', 'Solo en el calibre de Coulomb', 'Sí, pero solo para cargas puntuales'],
    correcta: 0,
    explicacion: 'Los <em>potenciales</em> son los estáticos con fuentes retardadas, pero al derivarlos aparecen derivadas temporales de las fuentes. Esos términos, que decaen como $1/R$, son la radiación.'
  }
]);
