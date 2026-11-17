/* Banco de preguntas — 7.3.1 Estructura nuclear */
Quiz.registrar('7.3.1', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const A = r.pick([16, 27, 40, 64, 125, 197, 216, 238]);
      const R = 1.2 * Math.cbrt(A);
      return {
        enunciado: 'Con $R=r_0A^{1/3}$ y $r_0=1.2$ fm, ¿cuál es el radio de un núcleo con $A=' + A + '$?',
        respuesta: R,
        explicacion: '$R=1.2\\times' + A + '^{1/3}=1.2\\times' + Math.cbrt(A).toFixed(3) + '=' + R.toFixed(2) + '$ fm. Como el volumen es proporcional a $A$, el radio crece solo como la raíz cúbica: un núcleo 8 veces más pesado es solo el doble de grande.'
      };
    },
    unidad: 'fm', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué indica que la energía de enlace por nucleón $B/A$ sea aproximadamente constante ($\\approx8$ MeV) para $A\\gt20$?',
    opciones: ['Que la fuerza nuclear es de corto alcance y satura: cada nucleón solo interactúa con sus vecinos', 'Que la fuerza nuclear decrece como $1/r^2$, igual que la de Coulomb', 'Que todos los nucleones interactúan con todos los demás', 'Que la repulsión eléctrica es despreciable en todos los núcleos'],
    correcta: 0,
    explicacion: 'Si cada nucleón atrajera a todos los demás, $B$ crecería como el número de pares $\\propto A^2$ y $B/A\\propto A$. La constancia de $B/A$ (como la energía de cohesión de un líquido) indica saturación: corto alcance más carozo repulsivo.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      // [nombre, Z, N, exceso de masa en keV (AME2020)]
      const d = r.pick([['^{12}\\mathrm C', 6, 6, 0], ['^{16}\\mathrm O', 8, 8, -4737.0], ['^{4}\\mathrm{He}', 2, 2, 2424.9], ['^{3}\\mathrm{H}', 1, 2, 14949.8], ['^{3}\\mathrm{He}', 2, 1, 14931.2]]);
      const B = (d[1] * 7288.971 + d[2] * 8071.318 - d[3]) / 1000;
      return {
        enunciado: 'El exceso de masa del $' + d[0] + '$ es $\\Delta=' + d[3] + '$ keV. Con $\\Delta_\\mathrm H=7288.971$ keV y $\\Delta_n=8071.318$ keV, calcula su energía de enlace total $B$ en MeV.',
        respuesta: B,
        explicacion: '$B=Z\\Delta_\\mathrm H+N\\Delta_n-\\Delta=' + d[1] + '(7288.971)+' + d[2] + '(8071.318)-(' + d[3] + ')=' + (B * 1000).toFixed(1) + '$ keV $\\approx' + B.toFixed(3) + '$ MeV, es decir $B/A=' + (B / (d[1] + d[2])).toFixed(3) + '$ MeV.'
      };
    },
    unidad: 'MeV', tolerancia: 0.002
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'En la fórmula semiempírica de masas, ¿qué términos <strong>reducen</strong> la energía de enlace? Marca todos.',
    opciones: ['Superficie, $-a_SA^{2/3}$', 'Coulomb, $-a_CZ(Z-1)/A^{1/3}$', 'Asimetría, $-a_A(A-2Z)^2/A$', 'Volumen, $a_VA$', 'Apareamiento en un núcleo par-par'],
    correctas: [0, 1, 2],
    explicacion: 'El volumen es el término de enlace principal. Superficie (nucleones con menos vecinos), Coulomb (repulsión de protones) y asimetría (principio de Pauli) lo reducen. El apareamiento suma en los par-par y resta en los impar-impar.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Según la fórmula semiempírica, para un número másico impar solo hay un isóbaro estable frente a la desintegración $\\beta$.',
    correcta: true,
    explicacion: 'Con $A$ impar, $\\delta=0$ y la masa es una sola parábola en $Z$: tiene un único mínimo. Con $A$ par hay dos parábolas (par-par e impar-impar) separadas $2\\delta$, y pueden coexistir varios isóbaros par-par estables.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const A = r.pick([40, 64, 90, 120, 150, 180, 220]);
      const z = A / 2 / (1 + 0.711 / (4 * 23.7) * Math.pow(A, 2 / 3));
      return {
        enunciado: 'Con $Z_0\\approx\\dfrac{A/2}{1+\\frac{a_C}{4a_A}A^{2/3}}$, $a_C=0.711$ MeV y $a_A=23.7$ MeV, estima el $Z$ más estable para $A=' + A + '$.',
        respuesta: z,
        explicacion: '$A^{2/3}=' + Math.pow(A, 2 / 3).toFixed(2) + '$, de modo que $Z_0=' + (A / 2) + '/' + (1 + 0.711 / 94.8 * Math.pow(A, 2 / 3)).toFixed(4) + '=' + z.toFixed(2) + '$. Es menor que $A/2$: la repulsión coulombiana favorece el exceso de neutrones.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué ingrediente añadido al oscilador armónico reproduce los números mágicos 28, 50, 82 y 126?',
    opciones: ['Un acoplamiento espín-órbita intenso que baja el nivel $j=\\ell+\\frac12$', 'La repulsión de Coulomb entre protones', 'El término de apareamiento', 'Un acoplamiento espín-órbita que sube el nivel $j=\\ell+\\frac12$, como en los átomos'],
    correcta: 0,
    explicacion: 'El término $-C\\,\\boldsymbol\\ell\\cdot\\mathbf s$ con $C\\gt0$ baja el nivel $j=\\ell+\\frac12$ una cantidad que crece con $\\ell$: $1f_{7/2}$, $1g_{9/2}$, $1h_{11/2}$ y $1i_{13/2}$ caen a la capa inferior y dan 28, 50, 82 y 126. Los números mágicos aparecen en protones y neutrones por igual, así que Coulomb no puede explicarlos.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el modelo de capas, ¿cuál es el espín-paridad del estado fundamental del $^{17}$O ($Z=8$, $N=9$)?',
    opciones: ['$5/2^+$', '$1/2^-$', '$5/2^-$', '$0^+$'],
    correcta: 0,
    explicacion: 'Los 8 protones y 8 neutrones cierran capas. El neutrón 9 ocupa el $1d_{5/2}$: $j=5/2$, $\\ell=2$, paridad $(-1)^2=+$. Resultado: $5/2^+$, como se mide.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Todos los núcleos par-par conocidos tienen espín-paridad $0^+$ en su estado fundamental.',
    correcta: true,
    explicacion: 'Los nucleones idénticos se aparean en estados de momento angular total cero; es la base del término de apareamiento y una regla sin excepciones conocidas.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const N = r.int(1, 7);
      return {
        enunciado: '¿Cuántos nucleones de un tipo (protones o neutrones) caben en la capa $\\mathcal N=' + N + '$ del oscilador armónico isótropo, contando el espín?',
        respuesta: (N + 1) * (N + 2),
        explicacion: 'La degeneración es $(\\mathcal N+1)(\\mathcal N+2)=' + ((N + 1) * (N + 2)) + '$: es el número de formas de repartir $\\mathcal N$ cuantos entre tres ejes, $\\binom{\\mathcal N+2}{2}$, multiplicado por 2 por el espín.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Para una esfera de carga uniforme de radio $R$, el factor de forma se anula por primera vez en $qR=4.493$. Si el primer mínimo de difracción del $^{40}$Ca aparece en $q=0.98\\ \\mathrm{fm^{-1}}$, ¿qué radio equivalente $R$ se deduce?',
    respuesta: 4.493 / 0.98, unidad: 'fm', tolerancia: 0.01,
    explicacion: '$R=4.493/0.98=4.58$ fm, es decir $r_0=R/40^{1/3}=1.34$ fm. La esfera uniforme equivalente tiene un radio algo mayor que $1.2A^{1/3}$ porque la superficie real es difusa.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Si $\\langle\\boldsymbol\\ell\\cdot\\mathbf s\\rangle/\\hbar^2$ vale $\\ell/2$ para $j=\\ell+\\frac12$ y $-(\\ell+1)/2$ para $j=\\ell-\\frac12$, escribe la separación entre ambos niveles en unidades de $C\\hbar^2$, como función de $\\ell$ (escribe <code>l</code>).',
    respuesta: '(2*l+1)/2', variables: ['l'], dominio: { l: [1, 6] },
    explicacion: '$\\Delta E/(C\\hbar^2)=\\frac{\\ell}{2}+\\frac{\\ell+1}{2}=\\frac{2\\ell+1}{2}$. Crece linealmente con $\\ell$: por eso solo los orbitales de $\\ell$ grande «caen» a la capa inferior.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cerca de qué núcleos está el máximo de la curva $B/A$?',
    opciones: ['$^{56}$Fe y $^{62}$Ni', '$^4$He', '$^{208}$Pb', '$^{238}$U'],
    correcta: 0,
    explicacion: 'El máximo ($\\approx8.79$ MeV) está en $^{62}$Ni, $^{58}$Fe y $^{56}$Fe. A su izquierda la fusión libera energía y a su derecha la fisión; por eso la nucleosíntesis estelar termina en el grupo del hierro.'
  }
]);
