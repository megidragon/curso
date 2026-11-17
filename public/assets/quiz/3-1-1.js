/* Banco de preguntas — 3.1.1 Fundamentos de electrostática y magnetostática */
Quiz.registrar('3.1.1', [
  {
    tipo: 'numerica', dificultad: 1, unidad: 'N', tolerancia: 0.01,
    generar: function (r) {
      const q1 = r.int(1, 9), q2 = r.int(1, 9), d = r.pick([0.1, 0.2, 0.25, 0.3, 0.5]);
      const F = 8.9875517923e9 * q1 * q2 * 1e-12 / (d * d);
      return {
        enunciado: 'Dos cargas puntuales de $' + q1 + '\\ \\mu\\mathrm C$ y $' + q2 + '\\ \\mu\\mathrm C$ están separadas $' + d + '$ m en el vacío. ¿Cuál es el módulo de la fuerza entre ellas?',
        respuesta: F,
        explicacion: '$F=kq_1q_2/d^2=8.988\\times10^9\\times' + q1 + '\\times10^{-6}\\times' + q2 + '\\times10^{-6}/' + d + '^2\\approx' + F.toFixed(3) + '$ N. Es repulsiva porque las cargas tienen el mismo signo.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Una superficie cerrada encierra un dipolo eléctrico ($+q$ y $-q$). ¿Qué puedes afirmar?',
    opciones: ['El flujo de $\\mathbf E$ es nulo, aunque $\\mathbf E$ no se anula sobre la superficie.', 'El flujo es nulo y por tanto $\\mathbf E=0$ en toda la superficie.', 'El flujo vale $2q/\\varepsilon_0$.', 'No se puede aplicar la ley de Gauss porque no hay simetría.'],
    correcta: 0,
    explicacion: 'La ley de Gauss solo fija la integral: $\\oint\\mathbf E\\cdot\\dd\\mathbf a=Q_{\\text{enc}}/\\varepsilon_0=0$. El campo entra por unas zonas y sale por otras. La ley vale siempre; la simetría solo hace falta para <em>despejar</em> $E$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'V/m', tolerancia: 0.01,
    generar: function (r) {
      const s = r.pick([1, 2, 3, 5, 8, 10]), l = r.pick([1, 2, 4, 5, 10]);
      const E = l * 1e-9 / (2 * Math.PI * 8.8541878128e-12 * s * 1e-2);
      return {
        enunciado: 'Un hilo recto muy largo tiene densidad lineal de carga $\\lambda=' + l + '$ nC/m. ¿Cuánto vale el campo eléctrico a ' + s + ' cm del hilo?',
        respuesta: E,
        explicacion: 'Con un cilindro gaussiano coaxial: $E=\\lambda/(2\\pi\\varepsilon_0 s)\\approx' + E.toFixed(0) + '$ V/m. Decae como $1/s$, no como $1/r^2$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La fuerza magnética $q\\mathbf v\\times\\mathbf B$ puede aumentar la energía cinética de una partícula cargada.',
    correcta: false,
    explicacion: 'Como $\\mathbf v\\times\\mathbf B\\perp\\mathbf v$, su potencia es $\\mathbf F\\cdot\\mathbf v=0$. La fuerza magnética solo curva la trayectoria. En un ciclotrón la energía la aporta el <em>campo eléctrico</em> entre las «des».'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre un conductor en equilibrio electrostático son correctas? Marca todas.',
    opciones: ['El campo eléctrico en su interior es nulo.', 'Toda la carga neta está en su superficie.', 'Justo fuera, el campo es perpendicular a la superficie y vale $\\sigma/\\varepsilon_0$.', 'La densidad superficial de carga es uniforme sea cual sea su forma.', 'El potencial es el mismo en todos sus puntos.'],
    correctas: [0, 1, 2, 4],
    explicacion: 'Las cuatro propiedades correctas se siguen de que las cargas libres no se muevan. La densidad superficial <em>no</em> es uniforme en general: se acumula en las zonas de menor radio de curvatura (puntas), donde el campo es más intenso.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'mm', tolerancia: 0.01,
    generar: function (r) {
      const B = r.pick([0.01, 0.02, 0.05, 0.1]), keV = r.pick([1, 2, 5, 10]);
      const me = 9.1093837015e-31, e = 1.602176634e-19, v = Math.sqrt(2 * keV * 1e3 * e / me), rL = me * v / (e * B);
      return {
        enunciado: 'Un electrón de ' + keV + ' keV se mueve perpendicularmente a un campo magnético de ' + B + ' T. Calcula su radio de Larmor en mm (aproximación no relativista).',
        respuesta: rL * 1e3,
        explicacion: '$v=\\sqrt{2K/m_e}=' + (v / 1e7).toFixed(3) + '\\times10^7$ m/s y $r_L=m_ev/(eB)\\approx' + (rL * 1e3).toFixed(3) + '$ mm. Equivalentemente $r_L=\\sqrt{2m_eK}/(eB)$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un electrón y un protón están en reposo en una región con $\\mathbf E=E\\hat{\\mathbf y}$ y $\\mathbf B=B\\hat{\\mathbf z}$ uniformes. A largo plazo, ¿cómo se mueven sus centros guía?',
    opciones: ['Ambos derivan hacia $+\\hat{\\mathbf x}$ con velocidad $E/B$.', 'El protón deriva hacia $+\\hat{\\mathbf x}$ y el electrón hacia $-\\hat{\\mathbf x}$.', 'Ambos se aceleran indefinidamente a lo largo de $\\hat{\\mathbf y}$.', 'Ambos permanecen en reposo de media.'],
    correcta: 0,
    explicacion: 'La deriva es $\\mathbf v_E=\\mathbf E\\times\\mathbf B/B^2=(E/B)\\,\\hat{\\mathbf y}\\times\\hat{\\mathbf z}=(E/B)\\hat{\\mathbf x}$, independiente del signo y de la masa. Cambiar el signo invierte el sentido de giro, no el de la deriva.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'mT', tolerancia: 0.01,
    generar: function (r) {
      const N = r.pick([200, 400, 500, 800, 1000]), l = r.pick([0.2, 0.25, 0.4, 0.5]), I = r.pick([0.5, 1, 1.5, 2, 3]);
      const B = 1.25663706212e-6 * N / l * I;
      return {
        enunciado: 'Un solenoide largo de ' + l + ' m tiene ' + N + ' espiras y lleva ' + I + ' A. Estima el campo magnético en su interior (en mT).',
        respuesta: B * 1e3,
        explicacion: 'Ley de Ampère con un rectángulo: $B=\\mu_0nI=\\mu_0(N/l)I\\approx' + (B * 1e3).toFixed(3) + '$ mT, uniforme dentro y casi nulo fuera.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un cilindro macizo muy largo de radio $a$ lleva una corriente $I$ distribuida uniformemente. Escribe $B(s)$ para $s\\lt a$ en unidades de $\\mu_0 I/(2\\pi a)$, como función de $x=s/a$.',
    respuesta: 'x', variables: ['x'], dominio: { x: [0, 1] },
    explicacion: 'Ampère: $B\\,2\\pi s=\\mu_0 I s^2/a^2$, luego $B=\\frac{\\mu_0I}{2\\pi a}\\cdot\\frac{s}{a}$. En unidades de $\\mu_0I/(2\\pi a)$, $B=x$: crece linealmente dentro y empalma con $1/x$ fuera.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué una carga situada <em>fuera</em> de una superficie cerrada no contribuye al flujo eléctrico neto a través de ella?',
    opciones: ['Porque cada cono de ángulo sólido que sale de la carga atraviesa la superficie entrando y saliendo, con contribuciones iguales y opuestas.', 'Porque su campo es nulo sobre la superficie.', 'Porque su campo es paralelo a la superficie en todos los puntos.', 'Porque la ley de Gauss solo vale para cargas en el centro de una esfera.'],
    correcta: 0,
    explicacion: '$\\mathbf E\\cdot\\dd\\mathbf a=\\frac{q}{4\\pi\\varepsilon_0}\\dd\\Omega$: el flujo solo depende del ángulo sólido. Para una carga exterior, el ángulo sólido neto subtendido por la superficie cerrada es cero.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La ley de Ampère $\\oint\\mathbf B\\cdot\\dd\\mathbf l=\\mu_0I_{\\text{enc}}$, en la forma estudiada en esta clase, solo es válida para corrientes estacionarias ($\\divg\\mathbf J=0$).',
    correcta: true,
    explicacion: 'En la deducción desde Biot-Savart se usa $\\divg\\mathbf J=0$ para anular $\\divg\\mathbf A$. Además, $\\divg(\\rot\\mathbf B)=0$ exige $\\divg\\mathbf J=0$. Con corrientes variables hay que añadir la corriente de desplazamiento de Maxwell (3.2.1).'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'V', tolerancia: 0.01,
    enunciado: 'Una esfera aislante de radio $R=5.0$ cm tiene una carga de $2.0$ nC uniformemente repartida en su volumen. ¿Cuál es el potencial en su centro (referencia en el infinito)?',
    respuesta: 539.25,
    explicacion: '$V(0)=\\frac32\\frac{kQ}{R}=1.5\\times\\frac{8.988\\times10^9\\times2.0\\times10^{-9}}{0.05}\\approx539$ V. El factor $3/2$ procede de integrar el campo interior $kQr/R^3$ desde la superficie hasta el centro.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Las líneas de campo eléctrico y las superficies equipotenciales de una distribución estática son…',
    opciones: ['perpendiculares en cada punto de corte', 'paralelas', 'tangentes solo cerca de las cargas', 'independientes: pueden cortarse con cualquier ángulo'],
    correcta: 0,
    explicacion: '$\\mathbf E=-\\grad V$ y el gradiente es perpendicular a las superficies de nivel. Por eso mover una carga sobre una equipotencial no requiere trabajo.'
  }
]);
