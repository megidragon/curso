/* Banco de preguntas — 2.1.3 Dispersión clásica */
Quiz.registrar('2.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué es el parámetro de impacto $b$ en un proceso de dispersión?',
    opciones: ['La distancia entre el centro dispersor y la recta de la trayectoria incidente', 'La distancia mínima a la que el proyectil se acerca al blanco', 'El radio del blanco', 'La distancia entre la lámina y el detector'],
    correcta: 0,
    explicacion: '$b$ se define con la trayectoria rectilínea que seguiría el proyectil sin interacción. La distancia mínima real $r_{\\min}$ es en general distinta (mayor para fuerzas repulsivas, menor para atractivas).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La sección eficaz diferencial de una esfera dura de radio $R$ es $R^2/4$ para todos los ángulos, es decir, la dispersión es isótropa.',
    correcta: true,
    explicacion: 'Con $b=R\\cos(\\theta/2)$: $\\frac{b}{\\sin\\theta}|\\dd b/\\dd\\theta|=\\frac{R\\cos(\\theta/2)}{2\\sin(\\theta/2)\\cos(\\theta/2)}\\cdot\\frac R2\\sin\\frac\\theta2=\\frac{R^2}4$. Integrando sobre $4\\pi$ sr resulta $\\sigma=\\pi R^2$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'fm', tolerancia: 0.01,
    generar: function (r) {
      const Z = r.pick([29, 47, 50, 79, 82]), E = r.pick([4, 5, 6, 7.7, 9]);
      const d = 2 * Z * 1.44 / E;
      return {
        enunciado: 'Una partícula alfa ($z=2$) de $' + E + '$ MeV choca frontalmente con un núcleo de carga $Z=' + Z + '$. ¿Cuál es la distancia de máxima aproximación? (Usa $e^2/4\\pi\\varepsilon_0=1.44$ MeV·fm y desprecia el retroceso.)',
        respuesta: d,
        explicacion: 'Toda la energía cinética se convierte en potencial: $E=\\kappa/d$, así que $d=zZ\\times1.44/E=2\\times' + Z + '\\times1.44/' + E + '\\approx' + d.toFixed(2) + '$ fm.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const a = r.pick([20, 30, 45, 60]), b = r.pick([90, 120, 150, 170]);
      const q = Math.pow(Math.sin(b * Math.PI / 360) / Math.sin(a * Math.PI / 360), 4);
      return {
        enunciado: 'En un experimento de Rutherford, ¿por qué factor es mayor la tasa de cuentas a $' + a + '^\\circ$ que a $' + b + '^\\circ$ (mismo haz, lámina y detector)?',
        respuesta: q,
        explicacion: '$\\dot N\\propto1/\\sin^4(\\theta/2)$, así que el cociente es $\\sin^4(' + (b / 2) + '^\\circ)/\\sin^4(' + (a / 2) + '^\\circ)\\approx' + q.toFixed(2) + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Según la fórmula de Rutherford, la tasa de partículas dispersadas a un ángulo fijo es proporcional a… (marca todas las correctas)',
    opciones: ['$Z^2$, el cuadrado de la carga del núcleo blanco', 'el espesor $t$ de una lámina fina', '$1/E^2$, el inverso del cuadrado de la energía del proyectil', '$1/\\sin^2(\\theta/2)$', 'el radio del núcleo'],
    correctas: [0, 1, 2],
    explicacion: '$\\dot N=N_0nt\\,(\\kappa/4E)^2\\sin^{-4}(\\theta/2)\\Delta\\Omega$ con $\\kappa\\propto zZ$. La dependencia angular es con la cuarta potencia, y el radio nuclear no aparece: el núcleo se trata como puntual.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué la sección eficaz total de la dispersión de Coulomb es infinita?',
    opciones: ['Porque el potencial $1/r$ tiene alcance infinito: incluso los proyectiles muy alejados se desvían un poco', 'Porque el núcleo es puntual y la fuerza diverge en $r=0$', 'Porque la dispersión hacia atrás es muy probable', 'Porque se desprecia el retroceso del núcleo'],
    correcta: 0,
    explicacion: 'Para $\\theta\\to0$, $\\dd\\sigma/\\dd\\Omega\\propto\\theta^{-4}$ y la integral diverge: cada $b$, por grande que sea, produce algún ángulo $\\theta\\gt0$. En la materia, el apantallamiento de los electrones corta el alcance a distancias atómicas.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para una esfera dura de radio $R$, escribe el parámetro de impacto en función del ángulo de dispersión <code>th</code> y de <code>R</code>.',
    respuesta: 'R*cos(th/2)', variables: ['R', 'th'], dominio: { R: [0.5, 3], th: [0.1, 3] },
    explicacion: 'En la reflexión especular $\\theta=\\pi-2\\alpha$, con $\\sin\\alpha=b/R$. Así $b=R\\sin(\\pi/2-\\theta/2)=R\\cos(\\theta/2)$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'b', tolerancia: 0.01,
    generar: function (r) {
      const Z = r.pick([47, 79, 82]), E = r.pick([5, 6, 8, 10]), t0 = r.pick([30, 45, 60, 90]);
      const d = 2 * Z * 1.44 / E, b = d / 2 / Math.tan(t0 * Math.PI / 360), s = Math.PI * b * b / 100;
      return {
        enunciado: 'Partículas alfa de ' + E + ' MeV inciden sobre núcleos con $Z=' + Z + '$. ¿Cuál es la sección eficaz para desviaciones mayores de $' + t0 + '^\\circ$, en barn? ($1\\ \\mathrm b=100\\ \\mathrm{fm^2}$; $e^2/4\\pi\\varepsilon_0=1.44$ MeV·fm.)',
        respuesta: s,
        explicacion: '$d=\\kappa/E=' + d.toFixed(2) + '$ fm, $b(\\theta_0)=\\tfrac d2\\cot(\\theta_0/2)=' + b.toFixed(2) + '$ fm y $\\sigma=\\pi b^2\\approx' + s.toFixed(2) + '$ b. Todos los proyectiles con $b\\lt b(\\theta_0)$ se desvían más de $\\theta_0$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La fórmula de Rutherford da el mismo resultado para una interacción atractiva (por ejemplo, un electrón y un núcleo) que para una repulsiva de la misma intensidad.',
    correcta: true,
    explicacion: 'La relación $b=\\frac{|\\kappa|}{2E}\\cot(\\theta/2)$ sólo depende de $\\kappa^2$ a través de la excentricidad; la sección eficaz contiene $\\kappa^2$. Lo que cambia es la trayectoria (rodea el centro) y la distancia mínima.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En la dispersión de alfas por aluminio a energías de unos 8 MeV se observan desviaciones de la fórmula de Rutherford a ángulos grandes, pero no en el oro. ¿Por qué?',
    opciones: ['Porque en el aluminio la alfa llega a distancias comparables al radio nuclear y actúa la fuerza nuclear fuerte', 'Porque el aluminio tiene más electrones que apantallan', 'Porque los núcleos de aluminio son más grandes que los de oro', 'Porque el retroceso del oro es mayor'],
    correcta: 0,
    explicacion: 'La distancia de máxima aproximación $d=\\kappa/E$ es proporcional a $Z$: para Al a 7.7 MeV es unos 4.9 fm, menor que la distancia de contacto ($\\approx5.5$ fm), mientras que para Au es 30 fm frente a unos 9 fm.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: '°', tolerancia: 0.005,
    generar: function (r) {
      const tc = r.pick([40, 60, 90, 120, 150]), q = r.pick([0.25, 0.5, 1]);
      let tl = Math.atan2(Math.sin(tc * Math.PI / 180), Math.cos(tc * Math.PI / 180) + q) * 180 / Math.PI;
      return {
        enunciado: 'Una partícula de masa $m_1$ se dispersa en un blanco en reposo con $m_1/m_2=' + q + '$. Si el ángulo de dispersión en el sistema CM es $' + tc + '^\\circ$, ¿cuál es el ángulo en el laboratorio?',
        respuesta: tl,
        explicacion: '$\\tan\\theta_{\\rm lab}=\\dfrac{\\sin\\theta_{\\rm CM}}{\\cos\\theta_{\\rm CM}+m_1/m_2}$, de donde $\\theta_{\\rm lab}\\approx' + tl.toFixed(2) + '^\\circ$ (elegido en el cuadrante correcto).'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el experimento de Geiger y Marsden, ¿qué observación fue incompatible con el modelo atómico de Thomson?',
    opciones: ['Que una pequeña fracción de las alfas se desviara más de 90°', 'Que casi todas las alfas atravesaran la lámina', 'Que las alfas se frenaran al atravesar la lámina', 'Que la lámina emitiera luz'],
    correcta: 0,
    explicacion: 'En el modelo de Thomson la carga positiva está repartida en todo el átomo y produce desviaciones minúsculas; desviaciones de más de 90° requieren una carga concentrada en un núcleo diminuto.'
  }
]);
