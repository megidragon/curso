/* Banco de preguntas — 7.1.1 Átomos multielectrónicos */
Quiz.registrar('7.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la aproximación de campo central, ¿por qué el nivel $3s$ del sodio está más ligado que el $3d$?',
    opciones: ['Porque el electrón $3s$ penetra en el carozo y allí siente una carga efectiva mayor', 'Porque el $3s$ tiene más nodos radiales y por tanto menos energía cinética', 'Porque la interacción espín-órbita baja los estados $s$', 'Porque el $3d$ está prohibido por el principio de Pauli'],
    correcta: 0,
    explicacion: 'Los electrones $s$ no tienen barrera centrífuga y su densidad llega hasta el núcleo, donde $Z_{\\text{ef}}(r)\\to Z$. El $3d$ vive fuera del carozo de 10 electrones y su energía es casi la hidrogenoide ($-1.51$ eV). Los estados $s$ no tienen espín-órbita ($l=0$).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const casos = [['O', 8, 4, 4.55], ['N', 7, 3, 3.90], ['C', 6, 2, 3.25], ['F', 9, 5, 5.20], ['B', 5, 1, 2.60], ['Ne', 10, 6, 5.85]];
      const c = r.pick(casos);
      return {
        enunciado: 'Con las reglas de Slater, calcula la carga efectiva que siente un electrón $2p$ del ' + c[0] + ' ($Z=' + c[1] + '$, configuración $1s^22s^22p^{' + c[2] + '}$).',
        respuesta: c[3],
        explicacion: 'En el grupo $(2s,2p)$ hay $' + (2 + c[2]) + '$ electrones; los otros $' + (1 + c[2]) + '$ apantallan $0.35$ cada uno y los dos $1s$, $0.85$: $\\sigma=' + (1 + c[2]) + '\\times0.35+1.70=' + (c[1] - c[3]).toFixed(2) + '$, $Z_{\\text{ef}}=' + c[3].toFixed(2) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El método variacional aplicado al helio con orbitales $1s$ de carga ajustable da una energía por debajo de la energía exacta del estado fundamental.',
    correcta: false,
    explicacion: 'Al contrario: el principio variacional garantiza que $\\langle\\hat H\\rangle\\ge E_0$ para cualquier función de prueba. Se obtiene $-77.49$ eV, por encima del valor exacto $-79.01$ eV.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const l = r.pick([1, 2]), cap = 2 * (2 * l + 1), q = r.int(2, cap - 2);
      let c = 1; for (let i = 0; i < q; i++) c = c * (cap - i) / (i + 1);
      c = Math.round(c);
      return {
        enunciado: '¿Cuántos microestados (permitidos por el principio de Pauli) tiene la configuración $n' + 'spd'[l] + '^{' + q + '}$?',
        respuesta: c,
        explicacion: 'Hay $2(2l+1)=' + cap + '$ espín-orbitales y $' + q + '$ electrones idénticos: $\\binom{' + cap + '}{' + q + '}=' + c + '$.'
      };
    },
    tolerancia: 0.0001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es el término fundamental del oxígeno ($2p^4$)?',
    opciones: ['$^3P_2$', '$^3P_0$', '$^1D_2$', '$^1S_0$'],
    correcta: 0,
    explicacion: '$p^4$ tiene los términos de $p^2$: $^3P$, $^1D$, $^1S$. Hund 1 y 2 dan $^3P$ ($S=1$, $L=1$); la subcapa está más que semillena, así que $J=L+S=2$. El carbono ($p^2$), menos que semillena, tiene $^3P_0$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué afirmaciones sobre la integral de intercambio $K_{ab}$ de Hartree-Fock son correctas?',
    opciones: ['Solo es distinta de cero si los espín-orbitales $a$ y $b$ tienen el mismo espín', 'Disminuye la energía de los pares de electrones con espines paralelos', 'Es la repulsión electrostática clásica entre las nubes $|\\phi_a|^2$ y $|\\phi_b|^2$', 'Cancela la autointeracción, porque $J_{aa}=K_{aa}$'],
    correctas: [0, 1, 3],
    explicacion: 'El término de intercambio surge de la antisimetría y contiene $\\langle\\chi_a|\\chi_b\\rangle$ de espín, nulo para espines opuestos. Entra con signo menos, así que baja la energía de los pares paralelos (base de la primera regla de Hund). La repulsión clásica es $J_{ab}$, no $K_{ab}$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const c = r.pick([['Li', 2, 5.3917], ['Na', 3, 5.1391], ['K', 4, 4.3407], ['Rb', 5, 4.1771], ['Cs', 6, 3.8939]]);
      const ns = Math.sqrt(13.6057 / c[2]), d = c[1] - ns;
      return {
        enunciado: 'La energía de ionización del ' + c[0] + ' es $' + c[2] + '$ eV (NIST) y su electrón de valencia es $' + c[1] + 's$. Calcula su defecto cuántico $\\delta_s$ (toma $\\mathrm{Ry}=13.606$ eV).',
        respuesta: d,
        explicacion: '$n^*=\\sqrt{\\mathrm{Ry}/I}=' + ns.toFixed(4) + '$ y $\\delta_s=n-n^*=' + c[1] + '-' + ns.toFixed(4) + '=' + d.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para un ion de dos electrones con carga nuclear $Z$ y orbitales $1s$ de carga $\\zeta$, la energía (en hartrees) es $E(\\zeta)=\\zeta^2-2Z\\zeta+\\frac58\\zeta$. Escribe el valor óptimo $\\zeta(Z)$.',
    respuesta: 'Z-5/16', variables: ['Z'], dominio: { Z: [1, 10] },
    explicacion: '$E\'(\\zeta)=2\\zeta-2Z+\\frac58=0\\Rightarrow\\zeta=Z-\\frac{5}{16}$. Cada electrón apantalla al otro $5/16$ de carga.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En un determinante de Slater, si dos electrones ocupan el mismo espín-orbital, la función de onda se anula idénticamente.',
    correcta: true,
    explicacion: 'Dos columnas iguales hacen nulo el determinante: es el principio de exclusión de Pauli, que aquí no es un postulado extra sino una consecuencia de la antisimetría.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const c = r.pick([['Ti', '3d^2', 2], ['V', '3d^3', 1.5], ['Mn', '3d^5', 2.5], ['Fe', '3d^6', 4], ['Co', '3d^7', 4.5], ['Ni', '3d^8', 4]]);
      return {
        enunciado: 'El ' + c[0] + ' tiene la subcapa abierta $' + c[1] + '$ (con $4s^2$ cerrada). Según las reglas de Hund, ¿cuánto vale $J$ en su nivel fundamental?',
        respuesta: c[2],
        explicacion: 'Se colocan primero todos los espines $\\uparrow$ en $m_l=2,1,0,-1,-2$ y luego los $\\downarrow$ desde $m_l=2$; $S$ y $L$ salen de las sumas. Con menos de 5 electrones $J=|L-S|$, con más $J=L+S$, y con 5 $L=0$. Resultado: $J=' + c[2] + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Por qué la energía de ionización del boro (8.30 eV) es menor que la del berilio (9.32 eV)?',
    opciones: ['El electrón $2p$ del boro penetra menos que el $2s$ y está más apantallado', 'El boro tiene menos protones', 'El electrón del boro debe aparearse con otro en el mismo orbital', 'El berilio tiene una subcapa semillena'],
    correcta: 0,
    explicacion: 'En el boro se arranca un electrón $2p$, que penetra menos en la región del $1s^2$ y del $2s^2$ que el $2s$ del berilio. El apareamiento explica en cambio la caída de N a O.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Con la energía variacional del helio, $E=-(27/16)^2E_h$ y $E_h=27.211$ eV, calcula la energía (en eV) del estado fundamental.',
    respuesta: -77.489, unidad: 'eV', tolerancia: 0.002,
    explicacion: '$(27/16)^2=2.8477$ y $E=-2.8477\\times27.211=-77.49$ eV, un 1.9 % por encima del valor exacto $-79.01$ eV.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el teorema de Koopmans, la energía de ionización de un orbital $k$ es aproximadamente…',
    opciones: ['$-\\varepsilon_k$, el opuesto de su energía orbital de Hartree-Fock', '$E_{\\text{HF}}/N$', '$\\sum_a\\varepsilon_a$', 'la integral de intercambio $K_{kk}$'],
    correcta: 0,
    explicacion: 'Si se quita un electrón del orbital $k$ sin dejar relajar a los demás, la energía cambia en $-\\varepsilon_k$. En el helio, $-\\varepsilon_{1s}=24.98$ eV frente a $24.59$ eV medidos.'
  }
]);
