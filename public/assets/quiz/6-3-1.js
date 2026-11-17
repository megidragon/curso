/* Banco de preguntas — 6.3.1 Ruptura espontánea de simetría, Goldstone y Higgs */
Quiz.registrar('6.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué significa que una simetría esté <strong>espontáneamente rota</strong>?',
    opciones: [
      'El lagrangiano es invariante, pero el estado fundamental (vacío) no lo es.',
      'El lagrangiano contiene un término pequeño que no es invariante.',
      'La simetría deja de cumplirse a altas energías.',
      'La corriente de Noether asociada deja de conservarse.'
    ],
    correcta: 0,
    explicacion: 'En la ruptura espontánea las ecuaciones siguen siendo simétricas; es el vacío el que elige una dirección. Un término no invariante en el lagrangiano sería ruptura <em>explícita</em>. La corriente de Noether se sigue conservando, aunque la carga no aniquile el vacío.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const mu = r.pick([1, 2, 3, 4, 5]), lam = r.pick([0.25, 0.5, 1, 2]);
      const v = mu / Math.sqrt(lam);
      return {
        enunciado: 'Para $V(\\phi)=-\\tfrac12\\mu^2\\phi^2+\\tfrac14\\lambda\\phi^4$ con $\\mu=' + mu + '$ y $\\lambda=' + lam + '$, ¿cuánto vale el VEV $v\\gt0$?',
        respuesta: v,
        explicacion: '$V\'(\\phi)=\\phi(\\lambda\\phi^2-\\mu^2)=0\\Rightarrow v=\\mu/\\sqrt\\lambda=' + mu + '/\\sqrt{' + lam + '}\\approx' + v.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const mu = Math.round(r.uniform(0.5, 4) * 100) / 100;
      return {
        enunciado: 'En el modelo $U(1)$ con $V=-\\mu^2|\\phi|^2+\\lambda|\\phi|^4$ y $\\mu=' + mu + '$ (en GeV), ¿cuál es la masa del modo radial $h$?',
        respuesta: Math.SQRT2 * mu, unidad: 'GeV',
        explicacion: '$m_h^2=2\\mu^2=2\\lambda v^2$, luego $m_h=\\sqrt2\\,\\mu\\approx' + (Math.SQRT2 * mu).toFixed(3) + '$ GeV, independientemente de $\\lambda$. El modo angular es el bosón de Goldstone, sin masa.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const N = r.int(3, 9);
      return {
        enunciado: 'Un modelo con $' + N + '$ campos escalares reales y simetría $O(' + N + ')$ desarrolla un VEV no nulo. ¿Cuántos bosones de Goldstone aparecen?',
        respuesta: N - 1, tolerancia: 0.001,
        explicacion: '$\\dim O(N)-\\dim O(N-1)=\\frac{N(N-1)}{2}-\\frac{(N-1)(N-2)}{2}=N-1=' + (N - 1) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const q = Math.round(r.uniform(0.1, 0.9) * 100) / 100, v = r.pick([100, 150, 200, 246, 300]);
      return {
        enunciado: 'En la electrodinámica escalar con $D_\\mu=\\partial_\\mu-\\ii qA_\\mu$, el campo adquiere $\\langle\\phi\\rangle=v/\\sqrt2$ con $v=' + v + '$ GeV y $q=' + q + '$. ¿Qué masa tiene el bosón gauge?',
        respuesta: q * v, unidad: 'GeV',
        explicacion: 'En el gauge unitario, $|D_\\mu\\phi|^2\\supset\\tfrac12q^2v^2A_\\mu A^\\mu$, luego $m_A=qv=' + (q * v).toFixed(2) + '$ GeV.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En el mecanismo de Higgs abeliano, el número total de grados de libertad físicos es el mismo antes y después de la ruptura.',
    correcta: true,
    explicacion: 'Antes: fotón sin masa (2) + escalar complejo (2) = 4. Después: vector masivo (3) + escalar real $h$ (1) = 4. El Goldstone pasa a ser la polarización longitudinal.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El parámetro $\\mu$ del potencial $-\\mu^2|\\phi|^2+\\lambda|\\phi|^4$ coincide con la masa del bosón de Higgs.',
    correcta: false,
    explicacion: 'La masa es la curvatura en el mínimo: $m_h=\\sqrt2\\,\\mu$. Para el Modelo Estándar, $m_H=125.13$ GeV y $\\mu=88.5$ GeV.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos son ejemplos (exactos o aproximados) de bosones de Goldstone? Marca todos los correctos.',
    opciones: ['Los piones $\\pi^\\pm,\\pi^0$', 'Los fonones acústicos de un cristal', 'Los magnones de un antiferromagneto', 'El fotón', 'El bosón de Higgs'],
    correctas: [0, 1, 2],
    explicacion: 'Piones: pseudo-Goldstones de la simetría quiral. Fonones: Goldstones de las traslaciones rotas. Magnones: de las rotaciones de espín rotas. El fotón es un bosón gauge (sin masa por la simetría $U(1)_{\\rm em}$ no rota) y el Higgs es el modo <em>radial</em>, masivo.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el Modelo Estándar, $SU(2)_L\\times U(1)_Y\\to U(1)_{\\rm em}$. ¿Qué ocurre con los $\\dim G-\\dim H$ bosones de Goldstone?',
    opciones: [
      'Son 3 y los absorben $W^+$, $W^-$ y $Z$ como polarización longitudinal.',
      'Son 3 y se observan como los tres piones.',
      'Es 1 y se convierte en el bosón de Higgs.',
      'Son 4 y uno de ellos es el fotón.'
    ],
    correcta: 0,
    explicacion: '$4-1=3$ generadores rotos. Como la simetría es local, los Goldstones no son partículas físicas: forman la tercera polarización de los tres bosones masivos. El Higgs es la cuarta componente real del doblete, el modo radial.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Con $m_H=125.13$ GeV y $v=246.22$ GeV, calcula el acoplamiento cuártico $\\lambda$ del potencial de Higgs $V=-\\mu^2\\Phi^\\dagger\\Phi+\\lambda(\\Phi^\\dagger\\Phi)^2$.',
    respuesta: 0.12914, tolerancia: 0.01,
    explicacion: '$\\lambda=m_H^2/(2v^2)=15658/121248\\approx0.129$. Un valor pequeño: el sector de Higgs es perturbativo.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En el modelo $U(1)$ con $\\mu=\\lambda=1$ se añade la rotura explícita $-\\varepsilon\\phi_1$. A primer orden en $\\varepsilon$, el VEV es $v_\\varepsilon\\approx1+\\varepsilon/2$. Escribe $m_\\pi^2=\\varepsilon/v_\\varepsilon$ desarrollado hasta orden $\\varepsilon^2$ (usa la variable <code>e</code>).',
    respuesta: 'e - e^2/2', variables: ['e'], dominio: { e: [0.001, 0.05] },
    explicacion: '$\\varepsilon/(1+\\varepsilon/2)\\approx\\varepsilon(1-\\varepsilon/2)=\\varepsilon-\\varepsilon^2/2$. La masa del pseudo-Goldstone va como $\\sqrt\\varepsilon$: muy pequeña para rotura débil.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En la demostración clásica del teorema de Goldstone se obtiene $M^2\\,T^a\\langle\\phi\\rangle=0$. ¿Qué paso es esencial para eliminar el término $\\frac{\\partial V}{\\partial\\phi_i}(T^a)_{ik}$?',
    opciones: [
      'Evaluar en el vacío, donde $\\partial V/\\partial\\phi_i=0$.',
      'Elegir el gauge unitario.',
      'Suponer que $T^a$ es diagonal.',
      'Suponer que $\\lambda$ es pequeño.'
    ],
    correcta: 0,
    explicacion: 'Al derivar la identidad de invariancia $\\frac{\\partial V}{\\partial\\phi_i}T^a_{ij}\\phi_j=0$ aparecen dos términos; el segundo es proporcional al gradiente de $V$, que se anula en un extremo. El resultado no depende de la teoría de perturbaciones en $\\lambda$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'A temperatura suficientemente alta, el término térmico $cT^2|\\phi|^2$ puede restaurar la simetría y hacer $\\langle\\phi\\rangle=0$.',
    correcta: true,
    explicacion: 'El coeficiente cuadrático efectivo es $cT^2-\\mu^2$; para $T\\gt T_c=\\mu/\\sqrt c$ el mínimo vuelve al origen. En campo medio, $v(T)=v_0\\sqrt{1-T^2/T_c^2}$, como la magnetización de Landau.'
  }
]);
