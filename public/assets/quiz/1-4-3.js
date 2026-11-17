/* Banco de preguntas — 1.4.3 Integrales de línea y de superficie; Gauss, Stokes, Green; Helmholtz */
Quiz.registrar('1.4.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'El teorema de la divergencia (Gauss) afirma que, para una región $V$ con frontera cerrada $\\partial V$ orientada hacia fuera…',
    opciones: [
      '$\\oint_{\\partial V}\\mathbf F\\cdot\\dd\\mathbf A=\\iiint_V\\divg\\mathbf F\\,\\dd V$',
      '$\\oint_{\\partial V}\\mathbf F\\cdot\\dd\\mathbf A=\\iint_V(\\rot\\mathbf F)\\cdot\\dd\\mathbf A$',
      '$\\oint_{\\partial V}\\mathbf F\\cdot\\dd\\mathbf r=\\iiint_V\\divg\\mathbf F\\,\\dd V$',
      '$\\oint_{\\partial V}\\mathbf F\\cdot\\dd\\mathbf A=0$ siempre'
    ],
    correcta: 0,
    explicacion: 'El flujo neto saliente por la frontera es igual a la integral de la divergencia en el interior: lo que sale es lo que brota dentro. La segunda opción mezcla el teorema de Stokes; la tercera usa una integral de línea, que no tiene sentido sobre una superficie.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const q1 = r.pick([1, 2, 3, 4, 5]), q2 = r.pick([-1, -2, -3, 2]), q3 = r.pick([1, -1, 4, -4]);
      const Q = (q1 + q2) * 1e-9;
      return {
        enunciado: 'Dentro de una superficie cerrada hay dos cargas de $' + q1 + '$ nC y $' + q2 + '$ nC; fuera hay otra de $' + q3 + '$ nC. ¿Cuánto vale el flujo de $\\mathbf E$ a través de la superficie? ($\\varepsilon_0=8.854\\times10^{-12}$ F/m)',
        respuesta: Q / 8.8541878128e-12, unidad: 'V·m', tolAbs: 0.5,
        explicacion: 'Por la ley de Gauss, $\\Phi=Q_{\\rm enc}/\\varepsilon_0=(' + q1 + (q2 < 0 ? '' : '+') + q2 + ')\\times10^{-9}/8.854\\times10^{-12}\\approx' + (Q / 8.8541878128e-12).toFixed(1) + '$ V·m. La carga exterior no contribuye: su flujo entra por un lado y sale por otro.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const w = r.pick([0.5, 1, 1.5, 2, 3]), R = r.pick([0.5, 1, 2, 3]);
      const C = 2 * Math.PI * w * R * R;
      return {
        enunciado: 'Un fluido gira como un sólido rígido con velocidad $\\mathbf v=\\omega(-y,\\,x,\\,0)$, $\\omega=' + w + '$ rad/s. ¿Cuánto vale la circulación $\\oint\\mathbf v\\cdot\\dd\\mathbf r$ a lo largo de la circunferencia horizontal de radio $R=' + R + '$ m centrada en el eje, en sentido antihorario?',
        respuesta: C, unidad: 'm²/s',
        explicacion: 'Por Stokes, $\\oint=\\iint(\\rot\\mathbf v)_z\\,\\dd A=2\\omega\\cdot\\pi R^2=2\\pi\\cdot' + w + '\\cdot' + (R * R) + '\\approx' + C.toFixed(3) + '$ m²/s. Directamente: $\\abs{\\mathbf v}=\\omega R$ por la longitud $2\\pi R$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4), x = r.int(1, 3), y = r.int(-2, 2);
      const W = a * x * x + b * y * y * y;
      return {
        enunciado: 'Calcula el trabajo del campo $\\mathbf F=(' + (2 * a) + 'x,\\ ' + (3 * b) + 'y^2)$ desde el origen hasta el punto $(' + x + ',\\,' + y + ')$ a lo largo de una espiral complicada.',
        respuesta: W, tolAbs: 1e-9,
        explicacion: '$\\mathbf F=\\grad\\phi$ con $\\phi=' + a + 'x^2+' + b + 'y^3$, así que el trabajo no depende del camino: $W=\\phi(' + x + ',' + y + ')-\\phi(0,0)=' + W + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si $\\rot\\mathbf F=\\mathbf 0$ en todos los puntos de un dominio $D$, entonces $\\oint_C\\mathbf F\\cdot\\dd\\mathbf r=0$ para toda curva cerrada $C$ contenida en $D$, sea cual sea la forma de $D$.',
    correcta: false,
    explicacion: 'Falso si $D$ no es simplemente conexo. El vórtice $(-y,x)/(x^2+y^2)$ es irrotacional en el plano sin el origen, pero su circulación alrededor del origen vale $2\\pi$. Stokes no se puede aplicar porque no hay ninguna superficie dentro de $D$ cuyo borde sea ese lazo.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para un campo $\\mathbf F$ con derivadas continuas en una región abierta, conexa y <strong>simplemente conexa</strong>, ¿cuáles de estas afirmaciones son equivalentes a «$\\mathbf F$ es conservativo»? Marca todas.',
    opciones: ['$\\oint_C\\mathbf F\\cdot\\dd\\mathbf r=0$ para toda curva cerrada', 'Existe $\\phi$ con $\\mathbf F=\\grad\\phi$', '$\\rot\\mathbf F=\\mathbf 0$', '$\\divg\\mathbf F=0$', 'El trabajo entre dos puntos no depende del camino'],
    correctas: [0, 1, 2, 4],
    explicacion: 'En un dominio simplemente conexo son equivalentes la circulación nula, la existencia de potencial, el rotacional nulo y la independencia del camino. La divergencia nula no tiene nada que ver: $\\mathbf F=\\mathbf r$ es conservativo ($\\phi=r^2/2$) y tiene divergencia 3.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el teorema de Stokes $\\oint_{\\partial S}\\mathbf F\\cdot\\dd\\mathbf r=\\iint_S(\\rot\\mathbf F)\\cdot\\dd\\mathbf A$, si la superficie $S$ es el disco $x^2+y^2\\le1$, $z=0$, con normal $+\\hat{\\mathbf z}$, ¿en qué sentido hay que recorrer la circunferencia del borde?',
    opciones: ['Antihorario visto desde $+z$ (desde arriba)', 'Horario visto desde $+z$', 'Da igual: el resultado no depende del sentido', 'En el sentido en que apunte $\\mathbf F$'],
    correcta: 0,
    explicacion: 'Regla de la mano derecha: con el pulgar en la normal ($+z$), los dedos curvados dan el sentido antihorario visto desde arriba. Invertir el sentido cambia el signo de la integral de línea.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula el área encerrada por la elipse $x=a\\cos t$, $y=b\\sin t$ con la fórmula $A=\\tfrac12\\oint(x\\,\\dd y-y\\,\\dd x)$. Escribe el resultado en función de <code>a</code> y <code>b</code>.',
    respuesta: 'pi*a*b', variables: ['a', 'b'], dominio: { a: [0.5, 3], b: [0.5, 3] },
    explicacion: '$x\\,\\dd y-y\\,\\dd x=(ab\\cos^2t+ab\\sin^2t)\\,\\dd t=ab\\,\\dd t$, y $A=\\frac12\\int_0^{2\\pi}ab\\,\\dd t=\\pi ab$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const I = r.pick([2, 5, 10, 20, 50]), s = r.pick([1, 2, 5, 10]);
      const B = 2e-7 * I / (s / 100);
      return {
        enunciado: 'Un cable recto muy largo lleva una corriente de $' + I + '$ A. Usa la ley de Ampère para calcular el campo magnético a $' + s + '$ cm del cable (fuera de él). ($\\mu_0=4\\pi\\times10^{-7}$ T·m/A)',
        respuesta: B * 1e6, unidad: 'μT',
        explicacion: '$B\\,2\\pi s=\\mu_0I\\Rightarrow B=\\frac{\\mu_0I}{2\\pi s}=\\frac{2\\times10^{-7}\\cdot' + I + '}{' + (s / 100) + '}\\ \\mathrm T\\approx' + (B * 1e6).toFixed(2) + '\\ \\mu$T.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El flujo de $\\rot\\mathbf F$ a través de una superficie $S$ solo depende del borde de $S$, no de la forma de la superficie.',
    correcta: true,
    explicacion: 'Por Stokes es igual a la circulación por el borde. Equivalentemente, dos superficies con el mismo borde encierran un volumen y $\\oint\\rot\\mathbf F\\cdot\\dd\\mathbf A=\\iiint\\divg(\\rot\\mathbf F)\\,\\dd V=0$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Según el teorema de Helmholtz, ¿qué información determina por completo un campo vectorial suave que se anula en el infinito más deprisa que $1/r$?',
    opciones: ['Su divergencia y su rotacional en todo el espacio', 'Solo su divergencia', 'Solo su rotacional', 'Su valor en una esfera cualquiera'],
    correcta: 0,
    explicacion: 'Con $D=\\divg\\mathbf F$ y $\\mathbf C=\\rot\\mathbf F$ se construyen $\\phi$ y $\\mathbf A$, y $\\mathbf F=-\\grad\\phi+\\rot\\mathbf A$. Con solo uno de ellos falta la otra parte; por ejemplo, $\\divg$ no ve los vórtices. La condición en el infinito excluye añadir un campo uniforme, que tiene divergencia y rotacional nulos.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const R = r.pick([1, 2, 3]), n = r.pick([2, 3]);
      // flujo de r^n r̂ por la esfera de radio R = R^n * 4π R^2
      const P = 4 * Math.PI * Math.pow(R, n + 2);
      return {
        enunciado: 'Calcula el flujo saliente del campo $\\mathbf F=r^{' + n + '}\\,\\hat{\\mathbf r}$ a través de la esfera de radio $R=' + R + '$ centrada en el origen.',
        respuesta: P,
        explicacion: 'Sobre la esfera $\\mathbf F\\cdot\\hat{\\mathbf n}=R^{' + n + '}$, constante, así que $\\Phi=R^{' + n + '}\\cdot4\\pi R^2=4\\pi R^{' + (n + 2) + '}\\approx' + P.toFixed(2) + '$. Con el teorema: $\\divg\\mathbf F=\\frac{1}{r^2}(r^{' + (n + 2) + '})\'=' + (n + 2) + 'r^{' + (n - 1) + '}$ e $\\iiint=' + (n + 2) + '\\cdot4\\pi\\int_0^Rr^{' + (n + 1) + '}\\dd r=4\\pi R^{' + (n + 2) + '}$ ✓.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La ley de Faraday en forma integral, $\\oint\\mathbf E\\cdot\\dd\\mathbf r=-\\dd\\Phi_B/\\dd t$, se obtiene de $\\rot\\mathbf E=-\\partial_t\\mathbf B$ aplicando…',
    opciones: ['el teorema de Stokes', 'el teorema de la divergencia', 'el teorema fundamental para gradientes', 'la primera identidad de Green'],
    correcta: 0,
    explicacion: 'Se integra el rotacional sobre una superficie y Stokes lo convierte en la circulación por su borde. El teorema de la divergencia se usa para las dos leyes de Gauss.'
  }
]);
