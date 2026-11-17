/* Banco de preguntas — 3.1.3 Desarrollo multipolar */
Quiz.registrar('3.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Lejos de una distribución neutra con momento dipolar no nulo, el potencial decae como…',
    opciones: ['$1/r^2$', '$1/r$', '$1/r^3$', '$\\e^{-r}$'],
    correcta: 0,
    explicacion: 'El término monopolar $Q/r$ se anula, y el primero no nulo es el dipolar $\\mathbf p\\cdot\\hat{\\mathbf r}/r^2$. El campo correspondiente cae como $1/r^3$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'C·m', tolerancia: 0.005,
    generar: function (r) {
      const q = r.pick([1, 2, 5, 10]), d = r.pick([0.5, 1, 2, 4]);
      return {
        enunciado: 'Dos cargas de $\\pm' + q + '$ nC están separadas ' + d + ' mm. ¿Cuál es el módulo de su momento dipolar?',
        respuesta: q * 1e-9 * d * 1e-3,
        explicacion: '$p=qd=' + q + '\\times10^{-9}\\times' + d + '\\times10^{-3}=' + (q * d).toFixed(1) + '\\times10^{-12}$ C·m. Apunta de la carga negativa a la positiva.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El momento dipolar de una distribución con carga total no nula depende de la elección del origen.',
    correcta: true,
    explicacion: 'Al desplazar el origen $\\mathbf a$, $\\mathbf p\\to\\mathbf p-Q\\mathbf a$. Solo si $Q=0$ el dipolo es intrínseco. En general, el primer momento no nulo es el único independiente del origen.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'V/m', tolerancia: 0.01,
    generar: function (r) {
      const p = r.pick([1, 2, 5]), rr = r.pick([5, 10, 20]), eje = r() < 0.5;
      const E = 8.9875517923e9 * p * 1e-12 / Math.pow(rr * 1e-2, 3) * (eje ? 2 : 1);
      return {
        enunciado: 'Un dipolo ideal $p=' + p + '\\times10^{-12}$ C·m. ¿Cuánto vale $|\\mathbf E|$ a ' + rr + ' cm del dipolo ' + (eje ? 'sobre su eje' : 'en su plano ecuatorial') + '?',
        respuesta: E,
        explicacion: (eje ? 'En el eje, $E=2kp/r^3$' : 'En el ecuador, $E=kp/r^3$ (antiparalelo a $\\mathbf p$)') + '$\\approx' + E.toFixed(2) + '$ V/m. Recuerda: el campo en el eje es el doble que en el ecuador a igual distancia.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas propiedades tiene el tensor cuadrupolar $Q_{ij}=\\int(3x_ix_j-r^2\\delta_{ij})\\rho\\,\\dd^3r$? Marca todas.',
    opciones: ['Es simétrico.', 'Tiene traza nula.', 'Tiene 5 componentes independientes.', 'Es siempre diagonal en cualquier sistema de ejes.', 'No depende del origen aunque haya carga neta.'],
    correctas: [0, 1, 2],
    explicacion: 'Simétrico y sin traza: $6-1=5$ componentes, como los cinco $Y_{2m}$. Solo es diagonal en sus ejes principales, y depende del origen salvo que $Q$ y $\\mathbf p$ sean nulos.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const l = r.int(0, 6);
      return {
        enunciado: '¿Cuántos momentos multipolares independientes hay de orden $l=' + l + '$?',
        respuesta: 2 * l + 1,
        explicacion: 'Hay $2l+1$ valores de $m$ ($-l\\le m\\le l$): para $l=' + l + '$, ' + (2 * l + 1) + ' momentos $q_{lm}$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un dipolo eléctrico está en un campo eléctrico <strong>uniforme</strong>. ¿Qué le ocurre?',
    opciones: ['Sufre un par $\\mathbf p\\times\\mathbf E$ pero ninguna fuerza neta.', 'Sufre una fuerza neta $p\\,E$ en la dirección del campo.', 'No sufre ni fuerza ni par.', 'Sufre una fuerza neta opuesta al campo.'],
    correcta: 0,
    explicacion: 'En un campo uniforme las fuerzas sobre $+q$ y $-q$ son iguales y opuestas: fuerza neta nula, par $\\mathbf p\\times\\mathbf E$. Para que haya fuerza neta hace falta un gradiente: $\\mathbf F=(\\mathbf p\\cdot\\grad)\\mathbf E$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe el polinomio de Legendre $P_2(x)$, que da la dependencia angular del potencial cuadrupolar axial.',
    respuesta: '(3*x^2-1)/2', variables: ['x'], dominio: { x: [-1, 1] },
    explicacion: '$P_2(x)=\\frac12(3x^2-1)$; con $x=\\cos\\theta$ se anula en $\\theta\\approx54.7°$ (el «ángulo mágico» de la RMN).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.001,
    enunciado: 'Cargas $+q$ en $z=\\pm d$ y $-2q$ en el origen. Calcula $Q_{zz}$ en unidades de $qd^2$.',
    respuesta: 4,
    explicacion: '$Q_{zz}=\\sum q_i(3z_i^2-r_i^2)=q(3d^2-d^2)\\times2=4qd^2$; $Q_{xx}=Q_{yy}=-2qd^2$ y la traza es nula.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si se conoce el potencial de una distribución con simetría axial a lo largo de su eje como serie $\\sum a_l/z^{l+1}$, el potencial en cualquier punto exterior es $\\sum a_lP_l(\\cos\\theta)/r^{l+1}$.',
    correcta: true,
    explicacion: 'Ambas expresiones son soluciones de Laplace con simetría axial que coinciden en el eje ($P_l(1)=1$); por unicidad del desarrollo, coinciden en todas partes donde la serie converge.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'J', tolerancia: 0.01,
    generar: function (r) {
      const p = 6.2e-30, E = r.pick([1e5, 5e5, 1e6, 2e6]), a = r.pick([0, 60, 90, 120, 180]);
      const W = -p * E * Math.cos(a * Math.PI / 180);
      const Wr = Math.abs(W) < 1e-40 ? 0 : W;
      return {
        enunciado: 'Una molécula de agua ($p=6.2\\times10^{-30}$ C·m) está en un campo de $' + (E / 1e5) + '\\times10^5$ V/m formando ' + a + '° con él. ¿Cuál es su energía potencial $W=-\\mathbf p\\cdot\\mathbf E$?',
        respuesta: Wr, tolAbs: 1e-27,
        explicacion: '$W=-pE\\cos\\alpha\\approx' + Wr.toExponential(3) + '$ J. Es mínima ($-pE$) cuando el dipolo está alineado con el campo.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Si truncas el desarrollo multipolar después del término dipolar ($L=1$), ¿cómo escala típicamente el error relativo del potencial con la distancia $r$ (distribución de tamaño $a$)?',
    opciones: ['$(a/r)^2$', '$(a/r)$', '$(a/r)^3$', '$\\e^{-r/a}$'],
    correcta: 0,
    explicacion: 'El primer término despreciado es el cuadrupolar, $\\propto a^2/r^3$; comparado con el monopolar $\\propto1/r$, el error relativo es $\\sim(a/r)^{L+1}=(a/r)^2$.'
  }
]);
