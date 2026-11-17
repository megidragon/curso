/* Banco de preguntas — 5.4.2 Teleportación, superdensa, BB84, Deutsch-Jozsa y Grover */
Quiz.registrar('5.4.2', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    enunciado: '¿Cuántos bits clásicos debe enviar Alicia a Bob para completar la teleportación de un qubit?',
    respuesta: 2,
    explicacion: 'La medida de Bell tiene cuatro resultados equiprobables, que se codifican en 2 bits ($m_1m_2$). Bob los necesita para saber cuál de $I,X,Z,XZ$ debe deshacer.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La teleportación permite transmitir información más rápido que la luz, porque el estado de Bob cambia instantáneamente cuando Alicia mide.',
    correcta: false,
    explicacion: 'Tras la medida de Alicia, y promediando sobre sus cuatro resultados, el estado de Bob es $I/2$ para cualquier $\\ket\\psi$: no contiene información. Solo cuando llegan los 2 bits clásicos (a velocidad $\\le c$) puede reconstruir $\\ket\\psi$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la teleportación, Alicia obtiene $m_1m_2=10$ (es decir, el estado de Bell $\\ket{\\Phi^-}$). ¿Qué debe aplicar Bob?',
    opciones: ['$Z$', '$X$', '$XZ$', 'Nada'],
    correcta: 0,
    explicacion: 'El estado de Bob es $X^{m_2}Z^{m_1}\\ket\\psi=Z\\ket\\psi$, y $Z^2=I$: aplica $Z$. Con $01$ aplicaría $X$; con $11$, primero $X$ y luego $Z$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué recursos consume la codificación superdensa para enviar 2 bits clásicos? Marca todos.',
    opciones: ['Un par entrelazado compartido previamente', 'El envío de un qubit de Alicia a Bob', 'El envío de dos bits clásicos', 'Una medida de Bell en el lado de Bob', 'Dos qubits enviados de Alicia a Bob'],
    correctas: [0, 1, 3],
    explicacion: 'Alicia codifica con $Z^{b_1}X^{b_2}$ su mitad del par y la envía (1 qubit); Bob, con los dos qubits, hace una medida de Bell. No se envían bits clásicos. Sin el par previo, el teorema de Holevo limitaría a 1 bit por qubit.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const f = Math.round(r.uniform(0.1, 1) * 100) / 100, p = r.pick([0, 0.01, 0.02, 0.03, 0.05]);
      const q = f / 4 * (1 - p) + (1 - f / 4) * p;
      return {
        enunciado: 'En BB84, Eva intercepta y reenvía una fracción $f=' + f + '$ de los fotones y el canal tiene una probabilidad de error propia $p=' + p + '$. ¿Qué QBER esperan Alicia y Bob (como fracción, no en %)?',
        respuesta: q,
        explicacion: 'Cada fotón interceptado produce error en la clave cribada con probabilidad $1/4$ (Eva se equivoca de base la mitad de las veces y entonces Bob falla la mitad). $\\mathrm{QBER}=\\frac f4(1-p)+(1-\\frac f4)p=' + q.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.02,
    generar: function (r) {
      const n = r.pick([10, 15, 20, 25, 30]);
      return {
        enunciado: 'Eva intercepta todos los fotones de BB84. Alicia y Bob comparan ' + n + ' bits cribados elegidos al azar. ¿Qué probabilidad tiene Eva de no provocar ningún error en esa muestra?',
        respuesta: Math.pow(0.75, n),
        explicacion: 'Cada bit cribado sale bien con probabilidad $3/4$, independientemente: $(3/4)^{' + n + '}\\approx' + Math.pow(0.75, n).toExponential(3) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué propiedad cuántica impide a Eva copiar los fotones de BB84 para medirlos después, cuando ya se han anunciado las bases?',
    opciones: ['El teorema de no clonación', 'El principio de exclusión de Pauli', 'La conservación de la energía', 'El teorema de Holevo'],
    correcta: 0,
    explicacion: 'Si Eva pudiera clonar estados desconocidos, guardaría copias y las mediría en la base correcta tras el anuncio público, sin perturbar nada. La no clonación lo impide y la obliga a medir (y perturbar) antes.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el algoritmo de Deutsch-Jozsa, si la función es equilibrada, la probabilidad de medir $\\ket{0\\cdots0}$ es exactamente cero.',
    correcta: true,
    explicacion: 'La amplitud de $\\ket{0\\cdots0}$ es $\\frac1{2^n}\\sum_x(-1)^{f(x)}$: para una función equilibrada, la mitad de los términos son $+1$ y la otra mitad $-1$, y la suma se anula exactamente (interferencia destructiva total).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const n = r.int(2, 12), N = Math.pow(2, n), t = Math.asin(1 / Math.sqrt(N)), k = Math.floor(Math.PI / (4 * t));
      return {
        enunciado: 'Una búsqueda de Grover se hace sobre $N=2^{' + n + '}=' + N + '$ elementos con uno marcado. ¿Cuál es el número óptimo de iteraciones $k_{\\rm opt}=\\lfloor\\pi/(4\\vartheta)\\rfloor$, con $\\sin\\vartheta=1/\\sqrt N$?',
        respuesta: k,
        explicacion: '$\\vartheta=\\arcsin(1/\\sqrt{' + N + '})=' + t.toFixed(5) + '$ rad y $\\pi/(4\\vartheta)=' + (Math.PI / (4 * t)).toFixed(3) + '$, así que $k_{\\rm opt}=' + k + '$. Compara con $\\frac\\pi4\\sqrt N\\approx' + (Math.PI / 4 * Math.sqrt(N)).toFixed(2) + '$. La probabilidad de éxito es $\\sin^2((2k+1)\\vartheta)\\approx' + Math.pow(Math.sin((2 * k + 1) * t), 2).toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    enunciado: 'Con $N=4$ elementos y uno marcado, ¿cuál es la probabilidad de éxito tras una sola iteración de Grover?',
    respuesta: 1,
    explicacion: '$\\sin\\vartheta=1/2\\Rightarrow\\vartheta=\\pi/6$, y $P_1=\\sin^2(3\\pi/6)=\\sin^2(\\pi/2)=1$. Un caso excepcional en el que Grover es exacto: clásicamente harían falta hasta 3 consultas.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué ocurre si en Grover haces el doble de las iteraciones óptimas ($k\\approx2k_{\\rm opt}$) con $N$ grande?',
    opciones: ['La probabilidad de éxito vuelve a ser casi nula', 'La probabilidad sigue siendo casi 1', 'La probabilidad es exactamente 1/2', 'El estado sale del plano $\\{\\ket w,\\ket{w^\\perp}\\}$'],
    correcta: 0,
    explicacion: 'Cada iteración gira el estado $2\\vartheta$. Con $k_{\\rm opt}$ el ángulo total es $\\approx\\pi/2$ (sobre $\\ket w$); con el doble llega a $\\approx\\pi$, es decir, a $-\\ket{w^\\perp}$, y $P\\approx0$. El estado nunca sale del plano, porque oráculo y difusión son reflexiones dentro de él.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En Grover con $M$ elementos marcados entre $N$, $\\sin\\vartheta=\\sqrt{M/N}$. Escribe la probabilidad de éxito tras <strong>una</strong> iteración en función de $u=\\sin^2\\vartheta=M/N$ (sugerencia: $\\sin3\\vartheta=3\\sin\\vartheta-4\\sin^3\\vartheta$).',
    respuesta: 'u*(3-4*u)^2', variables: ['u'], dominio: { u: [0.01, 0.9] },
    explicacion: '$P_1=\\sin^2(3\\vartheta)=(3s-4s^3)^2=s^2(3-4s^2)^2=u(3-4u)^2$. Para $u=1/4$ ($N=4$, $M=1$) da $\\tfrac14\\cdot4=1$ ✓.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre el estado actual de la computación cuántica son correctas?',
    opciones: ['El algoritmo de Shor solo se ha ejecutado experimentalmente con números muy pequeños (como 15 o 21), usando versiones simplificadas', 'Romper RSA-2048 requeriría, según estimaciones recientes, del orden de un millón de qubits físicos con corrección de errores', 'Los ordenadores cuánticos actuales ya rompen rutinariamente RSA-2048', 'La aceleración de Grover es exponencial'],
    correctas: [0, 1],
    explicacion: 'Las factorizaciones con Shor publicadas son de números minúsculos. La estimación más reciente (Gidney, 2025) es de menos de un millón de qubits ruidosos funcionando menos de una semana, muy por encima de los procesadores actuales. Grover da una aceleración cuadrática, no exponencial.'
  }
]);
