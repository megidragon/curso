/* Banco de preguntas — 5.1.1 Crisis de la física clásica y los seis postulados */
Quiz.registrar('5.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué hipótesis permitió a Planck eliminar la catástrofe ultravioleta?',
    opciones: ['Que cada modo de frecuencia $\\nu$ solo intercambia energía en múltiplos de $h\\nu$', 'Que el número de modos por unidad de frecuencia crece como $\\nu^2$', 'Que cada modo tiene energía media $k_BT$', 'Que la luz se propaga a velocidad $c$ en la cavidad'],
    correcta: 0,
    explicacion: 'Con $E_n=nh\\nu$ la energía media de un modo es $h\\nu/(\\e^{h\\nu/k_BT}-1)$, que tiende a cero para $h\\nu\\gg k_BT$. El crecimiento $\\nu^2$ de los modos es correcto también en la teoría clásica; lo que fallaba era la equipartición $\\langle E\\rangle=k_BT$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'eV', tolerancia: 0.01,
    generar: function (r) {
      const l = r.pick([250, 300, 350, 400, 450, 500]);
      const m = r.pick([['cesio', 2.1], ['sodio', 2.28], ['potasio', 2.3]]);
      const K = 1239.84 / l - m[1];
      return {
        enunciado: 'Luz de $\\lambda=' + l + '$ nm incide sobre ' + m[0] + ' ($\\phi=' + m[1] + '$ eV). ¿Cuál es la energía cinética máxima de los fotoelectrones? (Usa $hc=1239.84$ eV nm.)',
        respuesta: K,
        explicacion: '$K_{\\max}=hc/\\lambda-\\phi=1239.84/' + l + '-' + m[1] + '=' + K.toFixed(3) + '$ eV. El potencial de frenado sería $' + K.toFixed(3) + '$ V.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En el efecto fotoeléctrico, si duplicas la intensidad de la luz (sin cambiar su frecuencia), la energía cinética máxima de los electrones se duplica.',
    correcta: false,
    explicacion: 'Falso. La intensidad fija el número de fotones por segundo y, por tanto, la corriente. La energía de cada fotón, $h\\nu$, no cambia, así que $K_{\\max}=h\\nu-\\phi$ tampoco. Este hecho contradecía la teoría ondulatoria clásica.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'nm', tolerancia: 0.01,
    generar: function (r) {
      const V = r.pick([25, 50, 54, 100, 150, 200, 400]);
      const h = 6.62607015e-34, me = 9.1093837015e-31, e = 1.602176634e-19;
      const l = h / Math.sqrt(2 * me * e * V) * 1e9;
      return {
        enunciado: 'Un electrón parte del reposo y se acelera con una diferencia de potencial de ' + V + ' V. ¿Cuál es su longitud de onda de De Broglie (no relativista)?',
        respuesta: l,
        explicacion: '$\\lambda=h/\\sqrt{2m_eeV}=' + l.toFixed(4) + '$ nm (regla rápida: $1.226/\\sqrt{V}$ nm). Es del orden de las distancias interatómicas, por eso los cristales difractan electrones.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4), c = r.int(1, 4);
      const N = a * a + b * b + c * c, P = b * b / N;
      return {
        enunciado: 'Un sistema de tres niveles está en $\\ket{\\psi}=\\frac{1}{\\sqrt{' + N + '}}\\left(' + a + '\\ket{1}+' + b + '\\ii\\ket{2}-' + c + '\\ket{3}\\right)$. ¿Qué probabilidad hay de obtener el nivel 2 en una medida?',
        respuesta: P,
        explicacion: 'Regla de Born: $P(2)=|' + b + '\\ii|^2/' + N + '=' + (b * b) + '/' + N + '\\approx' + P.toFixed(4) + '$. La fase $\\ii$ y el signo menos no afectan a las probabilidades en esta base.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones forman parte de los postulados de la mecánica cuántica? Marca todas las correctas.',
    opciones: ['Los resultados posibles de una medida son los autovalores del observable', 'La probabilidad de un resultado es el módulo al cuadrado de la proyección del estado', 'Entre medidas, el estado evoluciona según $\\ii\\hbar\\,\\partial_t\\ket\\psi=\\hat H\\ket\\psi$', 'Los observables se representan por operadores unitarios', 'Toda partícula tiene en cada instante una posición y un momento bien definidos'],
    correctas: [0, 1, 2],
    explicacion: 'Los observables son operadores hermíticos (autovalores reales), no unitarios. La teoría no asigna a la vez posición y momento definidos: $[\\hat x,\\hat p]=\\ii\\hbar$ lo impide (lo verás en 5.1.2).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el cociente entre la predicción de Rayleigh-Jeans y la de Planck, $B_{\\mathrm{RJ}}/B_{\\mathrm{Planck}}$, en función de $x=hc/(\\lambda k_BT)$.',
    respuesta: '(exp(x)-1)/x', variables: ['x'], dominio: { x: [0.2, 6] },
    explicacion: '$B_{\\mathrm{RJ}}=2ck_BT/\\lambda^4$ y $B_{\\mathrm{P}}=\\frac{2hc^2}{\\lambda^5}\\frac{1}{\\e^x-1}$. Al dividir: $\\frac{k_BT\\lambda}{hc}(\\e^x-1)=(\\e^x-1)/x$. Tiende a 1 para $x\\to0$ y crece exponencialmente para $x\\gg1$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Mides un observable y obtienes el autovalor $a_2$ (no degenerado). Inmediatamente después repites la misma medida. ¿Qué obtienes?',
    opciones: ['$a_2$ con probabilidad 1', '$a_2$ con probabilidad $|\\braket{a_2|\\psi}|^2$', 'Cualquier autovalor, con las probabilidades del estado original', 'El valor esperado $\\expval{A}$'],
    correcta: 0,
    explicacion: 'Por el postulado de reducción, tras obtener $a_2$ el estado es $\\ket{a_2}$. Una nueva medida inmediata da $a_2$ con certeza: así se garantiza la repetibilidad de los resultados.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Los estados $\\ket{\\psi}$ y $-\\ket{\\psi}$ describen el mismo estado físico, pero $\\tfrac{1}{\\sqrt2}(\\ket0+\\ket1)$ y $\\tfrac{1}{\\sqrt2}(\\ket0-\\ket1)$ son estados distintos.',
    correcta: true,
    explicacion: 'Una fase global ($-1=\\e^{\\ii\\pi}$) no cambia ninguna probabilidad. Una fase relativa sí: los dos estados son ortogonales y una medida en la base $\\{\\ket\\pm\\}$ los distingue con certeza.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la doble rendija con electrones de uno en uno, colocas un detector que registra por qué rendija pasa cada electrón. ¿Qué se observa en la pantalla?',
    opciones: ['La suma de los dos patrones de una rendija, sin franjas de interferencia', 'El mismo patrón de interferencia', 'Un patrón de interferencia con el doble de franjas', 'Ningún electrón llega a la pantalla'],
    correcta: 0,
    explicacion: 'Con información de camino las alternativas son distinguibles: se suman probabilidades, $P_1+P_2$, en lugar de amplitudes. El término de interferencia $2\\,\\mathrm{Re}(\\psi_1^*\\psi_2)$ desaparece.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'nm', tolerancia: 0.01,
    generar: function (r) {
      const T = r.pick([2500, 3000, 3500, 4500, 5772, 7000, 10000]);
      const l = 2.897771955e-3 / T * 1e9;
      return {
        enunciado: 'Un cuerpo negro está a $T=' + T + '$ K. ¿A qué longitud de onda está el máximo de su radiancia espectral $B_\\lambda$? ($b=2.898\\times10^{-3}$ m K)',
        respuesta: l,
        explicacion: 'Ley de Wien: $\\lambda_{\\max}=b/T=' + l.toFixed(1) + '$ nm. Se deduce de la ley de Planck resolviendo $5(1-\\e^{-x})=x$, con $x=4.965$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Aplicando la regla de Dirac $\\{A,B\\}_{\\mathrm{PB}}\\to\\frac{1}{\\ii\\hbar}[\\hat A,\\hat B]$ al corchete clásico $\\{x,p\\}=1$, ¿qué conmutador se obtiene?',
    opciones: ['$[\\hat x,\\hat p]=\\ii\\hbar$', '$[\\hat x,\\hat p]=-\\ii\\hbar$', '$[\\hat x,\\hat p]=\\hbar$', '$[\\hat x,\\hat p]=0$'],
    correcta: 0,
    explicacion: '$\\frac{1}{\\ii\\hbar}[\\hat x,\\hat p]=1$ implica $[\\hat x,\\hat p]=\\ii\\hbar$. Con $\\hat p=-\\ii\\hbar\\,\\partial_x$: $[\\hat x,\\hat p]f=-\\ii\\hbar(xf\'-(xf)\')=\\ii\\hbar f$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'V', tolerancia: 0.01,
    generar: function (r) {
      const nu = r.pick([1.2, 1.3, 1.5, 1.6, 1.8]);
      const phi = r.pick([4.3, 4.7]);
      const V = 6.62607015e-34 * nu * 1e15 / 1.602176634e-19 - phi;
      return {
        enunciado: 'Iluminas un metal de función trabajo $\\phi=' + phi + '$ eV con radiación ultravioleta de frecuencia $\\nu=' + nu + '\\times10^{15}$ Hz. ¿Cuál es el potencial de frenado?',
        respuesta: V,
        explicacion: '$V_0=h\\nu/e-\\phi/e=' + (V + phi).toFixed(3) + '-' + phi + '=' + V.toFixed(3) + '$ V, con $h/e=4.136\\times10^{-15}$ V s.'
      };
    }
  }
]);
