/* Banco de preguntas — 5.4.1 Qubits, esfera de Bloch, puertas y circuitos; no clonación */
Quiz.registrar('5.4.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿En qué punto de la esfera de Bloch está el estado $\\ket{-}=(\\ket0-\\ket1)/\\sqrt2$?',
    opciones: ['En $-\\hat x$ (ecuador)', 'En el polo sur $-\\hat z$', 'En $-\\hat y$ (ecuador)', 'En el centro de la esfera'],
    correcta: 0,
    explicacion: 'Con $\\alpha=1/\\sqrt2$ y $\\beta=-1/\\sqrt2=\\e^{\\ii\\pi}/\\sqrt2$: $\\theta=\\pi/2$ y $\\varphi=\\pi$, es decir $\\mathbf r=(\\cos\\pi,\\sin\\pi,0)=(-1,0,0)$. El polo sur es $\\ket1$ y el centro corresponde a la mezcla $I/2$, no a un estado puro.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const k = r.pick([1, 2, 3, 4, 5]), den = 6, th = k * Math.PI / den;
      const p = Math.pow(Math.sin(th / 2), 2);
      return {
        enunciado: 'Un qubit tiene ángulo polar de Bloch $\\theta=' + k + '\\pi/6$. ¿Qué probabilidad hay de obtener 1 al medirlo en la base computacional?',
        respuesta: p,
        explicacion: '$P(1)=|\\beta|^2=\\sin^2(\\theta/2)=\\sin^2(' + k + '\\pi/12)\\approx' + p.toFixed(4) + '$. Equivalentemente $P(1)=\\tfrac12(1-\\cos\\theta)$. No depende de la fase $\\varphi$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Los vectores $\\ket\\psi$ y $\\ii\\ket\\psi$ representan el mismo estado físico: ningún experimento puede distinguirlos.',
    correcta: true,
    explicacion: 'Difieren en una fase <em>global</em> $\\e^{\\ii\\pi/2}$, que se cancela en todas las probabilidades $|\\braket{\\phi|\\psi}|^2$ y en todos los valores esperados. Solo las fases <em>relativas</em> entre componentes son observables.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas puertas son su propia inversa ($U^2=I$)? Marca todas las correctas.',
    opciones: ['$H$', '$X$', '$S$', '$T$', 'CNOT', '$Z$'],
    correctas: [0, 1, 4, 5],
    explicacion: '$H^2=X^2=Z^2=I$ y CNOT$^2=I$ (invertir dos veces deja el objetivo igual). En cambio $S^2=Z\\ne I$ y $T^2=S\\ne I$: son rotaciones de $90^\\circ$ y $45^\\circ$ alrededor de $z$; sus inversas son $S^\\dagger$ y $T^\\dagger$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.0001,
    generar: function (r) {
      const n = r.int(4, 40);
      return {
        enunciado: '¿Cuántas amplitudes complejas hacen falta para describir un estado puro genérico de ' + n + ' qubits (sin descontar normalización ni fase global)?',
        respuesta: Math.pow(2, n),
        explicacion: 'La base computacional tiene $2^{' + n + '}=' + Math.pow(2, n) + '$ elementos $\\ket{x_1\\cdots x_{' + n + '}}$, y cada uno lleva su amplitud. Un registro clásico de ' + n + ' bits, en cambio, está en <em>uno</em> de esos estados.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿A qué puerta es igual el producto $HZH$?',
    opciones: ['$X$', '$Z$', '$Y$', '$I$'],
    correcta: 0,
    explicacion: '$H$ intercambia los ejes $x$ y $z$ de la esfera de Bloch, así que una rotación de $\\pi$ alrededor de $z$ «vista a través de» $H$ es una rotación de $\\pi$ alrededor de $x$: $HZH=X$. Multiplicando matrices: $\\tfrac12\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El teorema de no clonación impide copiar incluso los estados $\\ket0$ y $\\ket1$ cuando se sabe de antemano que el estado es uno de los dos.',
    correcta: false,
    explicacion: 'Falso. La CNOT copia perfectamente $\\ket0\\to\\ket{00}$ y $\\ket1\\to\\ket{11}$. El teorema dice que solo se puede clonar un conjunto de estados <em>mutuamente ortogonales</em>; lo prohibido es copiar un estado desconocido arbitrario (o dos estados no ortogonales como $\\ket0$ y $\\ket+$).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    enunciado: 'Calcula la probabilidad de obtener 0 al medir el estado $HTH\\ket0$, con $T=\\mathrm{diag}(1,\\e^{\\ii\\pi/4})$.',
    respuesta: Math.pow(Math.cos(Math.PI / 8), 2),
    explicacion: '$HTH\\ket0=\\frac{1+\\e^{\\ii\\pi/4}}2\\ket0+\\frac{1-\\e^{\\ii\\pi/4}}2\\ket1$, luego $P(0)=\\frac{2+2\\cos(\\pi/4)}{4}=\\cos^2(\\pi/8)\\approx0.854$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'El estado $(\\ket0+\\e^{\\ii t}\\ket1)/\\sqrt2$ pasa por una puerta $H$ y se mide. Escribe la probabilidad de obtener <strong>1</strong> en función de $t$.',
    respuesta: 'sin(t/2)^2', variables: ['t'], dominio: { t: [0, 6] },
    explicacion: '$H$ da $\\frac{1+\\e^{\\ii t}}2\\ket0+\\frac{1-\\e^{\\ii t}}2\\ket1$, así que $P(1)=\\frac{|1-\\e^{\\ii t}|^2}{4}=\\frac{2-2\\cos t}{4}=\\sin^2(t/2)$. Es la salida «oscura» de un interferómetro de Mach-Zehnder.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01, tolAbs: 0.005,
    generar: function (r) {
      const ph = r.pick([0, 30, 45, 60, 90, 120, 135, 150, 180]);
      const v = Math.cos(ph * Math.PI / 180), res = Math.abs(v) < 1e-12 ? 0 : v;
      return {
        enunciado: 'Para el estado $(\\ket0+\\e^{\\ii\\varphi}\\ket1)/\\sqrt2$ con $\\varphi=' + ph + '^\\circ$, calcula $\\expval{\\sigma_x}$.',
        respuesta: res,
        explicacion: 'Es un estado del ecuador ($\\theta=\\pi/2$), así que $\\expval{\\sigma_x}=\\sin\\theta\\cos\\varphi=\\cos' + ph + '^\\circ\\approx' + res.toFixed(3) + '$. Directamente: $\\expval{\\sigma_x}=2\\,\\mathrm{Re}(\\alpha^*\\beta)=\\cos\\varphi$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Aplicas CNOT (control: primer qubit) al estado $\\ket+\\ket0$. ¿Qué obtienes?',
    opciones: ['$(\\ket{00}+\\ket{11})/\\sqrt2$, entrelazado', '$\\ket+\\ket+$, producto', '$(\\ket{00}+\\ket{10})/\\sqrt2$, sin cambios', '$\\ket+\\ket1$'],
    correcta: 0,
    explicacion: '$\\ket+\\ket0=(\\ket{00}+\\ket{10})/\\sqrt2$; la CNOT invierte el segundo bit en el término $\\ket{10}$, que pasa a $\\ket{11}$. Resultado: el estado de Bell $\\ket{\\Phi^+}$.'
  },
  {
    tipo: 'multiple', dificultad: 3,
    enunciado: '¿Cuáles de estos estados de dos qubits están <strong>entrelazados</strong>?',
    opciones: ['$(\\ket{01}-\\ket{10})/\\sqrt2$', '$\\tfrac12(\\ket{00}+\\ket{01}+\\ket{10}+\\ket{11})$', '$\\tfrac12(\\ket{00}+\\ket{01}+\\ket{10}-\\ket{11})$', '$(\\ket{00}+\\ket{01})/\\sqrt2$', '$\\sqrt{0.9}\\,\\ket{00}+\\sqrt{0.1}\\,\\ket{11}$'],
    correctas: [0, 2, 4],
    explicacion: 'Criterio: un estado puro es producto si y solo si $c_{00}c_{11}=c_{01}c_{10}$. (a) $0\\ne-1/2$: entrelazado. (b) $1/4=1/4$: es $\\ket+\\ket+$. (c) $-1/4\\ne1/4$: entrelazado. (d) $0=0$: es $\\ket0\\ket+$. (e) $0.3\\ne0$: entrelazado, aunque no máximamente (concurrencia $2\\sqrt{0.09}=0.6$).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    enunciado: 'La «copiadora» CNOT $\\ket\\psi\\ket0\\to\\mathrm{CNOT}\\ket\\psi\\ket0$ da a cada copia una fidelidad $F(\\theta)=\\cos^4\\frac\\theta2+\\sin^4\\frac\\theta2$. ¿Cuánto vale la fidelidad media sobre toda la esfera de Bloch?',
    respuesta: 2 / 3,
    explicacion: 'Con $u=\\cos\\theta$ (uniforme en $[-1,1]$ para una distribución uniforme en la esfera), $F=\\tfrac12(1+u^2)$ y $\\bar F=\\tfrac12\\int_{-1}^1\\tfrac12(1+u^2)\\,\\dd u=2/3$. El clonador universal óptimo llega a $5/6$.'
  }
]);
