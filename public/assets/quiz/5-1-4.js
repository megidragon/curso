/* Banco de preguntas — 5.1.4 Entrelazamiento, EPR y desigualdades de Bell */
Quiz.registrar('5.1.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estos estados de dos qubits está entrelazado?',
    opciones: ['$\\tfrac{1}{\\sqrt2}(\\ket{01}-\\ket{10})$', '$\\tfrac{1}{\\sqrt2}(\\ket{00}+\\ket{01})$', '$\\tfrac12(\\ket{00}+\\ket{01}+\\ket{10}+\\ket{11})$', '$\\ket{11}$'],
    correcta: 0,
    explicacion: 'Criterio $ad-bc$: para el singlete $a=d=0$, $b=-c=1/\\sqrt2$, luego $ad-bc=1/2\\ne0$. Los demás son producto: $\\ket0\\ket+$, $\\ket+\\ket+$ y $\\ket1\\ket1$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]);
      const d = Math.sqrt(1 - a * a);
      return {
        enunciado: 'Calcula la concurrencia $\\mathcal C=2|ad-bc|$ del estado $' + a + '\\ket{00}+' + d.toFixed(4) + '\\ket{11}$.',
        respuesta: 2 * a * d,
        explicacion: '$\\mathcal C=2\\times' + a + '\\times' + d.toFixed(4) + '=' + (2 * a * d).toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'bits', tolerancia: 0.005,
    generar: function (r) {
      const p = r.pick([0.6, 0.7, 0.75, 0.8, 0.9, 0.95]);
      const S = -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
      return {
        enunciado: 'Un estado puro de dos qubits tiene coeficientes de Schmidt al cuadrado $' + p + '$ y $' + (Math.round((1 - p) * 100) / 100) + '$. ¿Cuál es su entropía de entrelazamiento?',
        respuesta: S,
        explicacion: '$S_E=-p\\log_2p-(1-p)\\log_2(1-p)=' + S.toFixed(4) + '$ bits. Vale 0 para estados producto y 1 para los estados de Bell.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si dos qubits están en el singlete, la matriz densidad reducida de cada uno es $\\hat1/2$.',
    correcta: true,
    explicacion: 'Con $C=\\tfrac{1}{\\sqrt2}\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$, $\\rho_A=CC^\\dagger=\\hat1/2$. Cada qubit por separado es completamente aleatorio en cualquier dirección; la información está en las correlaciones.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const th = r.pick([30, 45, 60, 90, 120, 135, 150]);
      const P = Math.pow(Math.sin(th * Math.PI / 360), 2);
      return {
        enunciado: 'Dos espines en el singlete se miden según direcciones que forman ' + th + '°. ¿Con qué probabilidad obtienen el mismo resultado?',
        respuesta: P,
        explicacion: '$E=-\\cos\\theta$ y $P(\\text{iguales})=(1+E)/2=\\sin^2(\\theta/2)=' + P.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En la configuración simétrica $\\mathbf a=0$, $\\mathbf b=\\varphi$, $\\mathbf a\'=2\\varphi$, $\\mathbf b\'=3\\varphi$, escribe $|S_{\\text{QM}}|$ para el singlete en función de $\\varphi$ (escribe <code>f</code>), para $0\\lt\\varphi\\lt\\pi/3$.',
    respuesta: '3*cos(f)-cos(3*f)', variables: ['f'], dominio: { f: [0.05, 1] },
    explicacion: '$S=E(\\varphi)-E(3\\varphi)+E(\\varphi)+E(\\varphi)=-3\\cos\\varphi+\\cos3\\varphi$, así que $|S|=3\\cos\\varphi-\\cos3\\varphi$ en ese intervalo. Máximo $2\\sqrt2$ en $\\varphi=\\pi/4$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué hipótesis usa la demostración de la desigualdad CHSH $|S|\\le2$?',
    opciones: ['Que el resultado de Alicia depende solo de su ajuste y de variables $\\lambda$ fijadas en la fuente (y análogamente para Bernardo), con $\\rho(\\lambda)$ independiente de los ajustes', 'Que la mecánica cuántica es correcta', 'Que los resultados son deterministas y que las partículas son fotones', 'Que la fuente emite el estado singlete'],
    correcta: 0,
    explicacion: 'CHSH vale para cualquier teoría local de variables ocultas con libre elección de ajustes. No supone nada de la mecánica cuántica, ni del tipo de partícula, ni del estado.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones son correctas? Marca todas.',
    opciones: ['La mecánica cuántica puede alcanzar $|S|=2\\sqrt2$', 'Con el entrelazamiento, Alicia puede enviar un mensaje a Bernardo más rápido que la luz', 'Las operaciones locales $\\hat U_A\\otimes\\hat U_B$ no cambian la entropía de entrelazamiento', 'Ninguna teoría cuántica puede superar $|S|=2\\sqrt2$', 'Un estado producto puede violar la desigualdad CHSH'],
    correctas: [0, 2, 3],
    explicacion: '$2\\sqrt2$ es el máximo cuántico (Tsirelson). La matriz reducida de Bernardo no depende de lo que haga Alicia, así que no hay señales. Los estados producto dan $E=\\expval A\\expval B$ y cumplen $|S|\\le2$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El teorema de Bell demuestra que cualquier teoría de variables ocultas, sea local o no, es incompatible con la mecánica cuántica.',
    correcta: false,
    explicacion: 'Falso. Solo excluye las teorías <em>locales</em> (con libre elección de ajustes). Las teorías no locales, como la de de Broglie-Bohm, reproducen las predicciones cuánticas.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const th = r.pick([30, 45, 60, 120, 135, 150]);
      const E = -1 + 2 * th / 180;
      return {
        enunciado: 'En el modelo local de Bell ($A=\\operatorname{sgn}\\cos(a-\\lambda)$, $B=-\\operatorname{sgn}\\cos(b-\\lambda)$, $\\lambda$ uniforme), ¿qué correlación $E$ se obtiene para un ángulo de ' + th + '° entre los analizadores?',
        respuesta: Math.abs(E) < 1e-12 ? 0 : E, tolAbs: 0.005,
        explicacion: 'El modelo da $E=-1+2\\theta/\\pi=-1+2\\cdot' + th + '/180=' + E.toFixed(4) + '$, frente al cuántico $-\\cos\\theta=' + (-Math.cos(th * Math.PI / 180)).toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Quiénes recibieron el Premio Nobel de Física 2022 por los experimentos con fotones entrelazados que establecieron la violación de las desigualdades de Bell?',
    opciones: ['Alain Aspect, John F. Clauser y Anton Zeilinger', 'John S. Bell, David Bohm y Alain Aspect', 'Albert Einstein, Boris Podolsky y Nathan Rosen', 'Peter Shor, Charles Bennett y Gilles Brassard'],
    correcta: 0,
    explicacion: 'El Nobel 2022 fue para Aspect, Clauser y Zeilinger. Bell murió en 1990 y Bohm en 1992; el Nobel no se concede a título póstumo.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const a2 = r.pick([60, 90, 120]), b = r.pick([30, 45, 60]), b2 = r.pick([120, 135, 150]);
      const E = function (x, y) { return -Math.cos((x - y) * Math.PI / 180); };
      const S = E(0, b) - E(0, b2) + E(a2, b) + E(a2, b2);
      return {
        enunciado: 'Para el singlete, calcula $S=E(a,b)-E(a,b\')+E(a\',b)+E(a\',b\')$ con $a=0^\\circ$, $a\'=' + a2 + '^\\circ$, $b=' + b + '^\\circ$, $b\'=' + b2 + '^\\circ$ (con signo).',
        respuesta: Math.abs(S) < 1e-12 ? 0 : S, tolAbs: 0.005,
        explicacion: 'Con $E=-\\cos(\\Delta)$: $S=' + E(0, b).toFixed(3) + '-(' + E(0, b2).toFixed(3) + ')+(' + E(a2, b).toFixed(3) + ')+(' + E(a2, b2).toFixed(3) + ')=' + S.toFixed(4) + '$. ' + (Math.abs(S) > 2 ? 'Viola la cota local.' : 'No viola la cota local con estos ángulos.')
      };
    }
  }
]);
