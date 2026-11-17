/* Banco de preguntas — 1.7.3 Análisis dimensional, incertidumbres y mínimos cuadrados */
Quiz.registrar('1.7.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un fenómeno depende de 6 variables físicas que involucran 3 dimensiones básicas independientes ($\\mathsf M$, $\\mathsf L$, $\\mathsf T$). Según el teorema Π de Buckingham, ¿cuántos grupos adimensionales independientes hay?',
    opciones: ['3', '6', '2', '9'],
    correcta: 0,
    explicacion: 'El número de grupos es $n-r=6-3=3$: la dimensión del núcleo de la matriz dimensional.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas expresiones para la velocidad de caída libre desde una altura $h$ es <strong>dimensionalmente incorrecta</strong>?',
    opciones: ['$v=\\sqrt{2gh^2}$', '$v=\\sqrt{2gh}$', '$v=\\sqrt{gh}$', '$v=3\\sqrt{gh}$'],
    correcta: 0,
    explicacion: '$[gh^2]=\\mathsf{LT^{-2}}\\cdot\\mathsf{L^2}=\\mathsf{L^3T^{-2}}$, cuya raíz no es una velocidad. Las otras tres son dimensionalmente correctas (aunque solo una es la física correcta): el análisis dimensional no detecta factores numéricos.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.01,
    generar: function (r) {
      const d = r.pick([0.001, 0.01, 0.1, 1]), un = r.pick(['V', 'g', 'mm']);
      return {
        enunciado: 'Un instrumento digital tiene resolución $\\delta=' + d + '$ ' + un + ' (la lectura redondea al último dígito). ¿Cuál es la incertidumbre típica de tipo B debida a la resolución, en ' + un + '?',
        respuesta: d / Math.sqrt(12),
        explicacion: 'Distribución rectangular de semianchura $a=\\delta/2$: $u=a/\\sqrt3=\\delta/\\sqrt{12}=' + (d / Math.sqrt(12)).toPrecision(3) + '$ ' + un + ' (GUM, JCGM 100:2008).'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.02,
    generar: function (r) {
      const L = r.pick([0.5, 0.8, 1.0, 1.2]), uL = r.pick([0.001, 0.002, 0.005]), T = Math.round(2 * Math.PI * Math.sqrt(L / 9.81) * 1000) / 1000, uT = r.pick([0.002, 0.005, 0.01]);
      const rel = Math.sqrt(Math.pow(uL / L, 2) + Math.pow(2 * uT / T, 2));
      return {
        enunciado: 'Con un péndulo se mide $L=' + L + '\\pm' + uL + '$ m y $T=' + T + '\\pm' + uT + '$ s (independientes). ¿Cuál es la incertidumbre <strong>relativa</strong> de $g=4\\pi^2L/T^2$? (Da un número, por ejemplo 0.004.)',
        respuesta: rel,
        explicacion: '$(u_g/g)^2=(u_L/L)^2+(2u_T/T)^2=(' + (uL / L).toExponential(2) + ')^2+(' + (2 * uT / T).toExponential(2) + ')^2$, de donde $u_g/g=' + rel.toExponential(3) + '$. El periodo entra al cuadrado, por eso su incertidumbre relativa se multiplica por 2.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Repetir una medida muchas veces y promediar reduce tanto los errores aleatorios como los sistemáticos.',
    correcta: false,
    explicacion: 'Promediar reduce la incertidumbre aleatoria como $1/\\sqrt N$, pero un error sistemático (por ejemplo, un instrumento mal calibrado) afecta igual a todas las medidas y no se reduce. Hay que corregirlo por calibración y estimar su incertidumbre de tipo B.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const u = r.pick([0.1, 0.2, 0.3, 0.5]), rho = r.pick([-0.5, 0, 0.5, 0.8]);
      const res = Math.sqrt(2 * u * u - 2 * rho * u * u);
      return {
        enunciado: 'Dos magnitudes $x_1$ y $x_2$ tienen la misma incertidumbre típica $u=' + u + '$ y coeficiente de correlación $\\rho=' + rho + '$. ¿Cuál es la incertidumbre de $y=x_1-x_2$?',
        respuesta: res,
        explicacion: 'Con $c_1=1$, $c_2=-1$: $u_y^2=u^2+u^2-2\\rho u^2=' + (res * res).toFixed(4) + '$, luego $u_y=' + res.toFixed(4) + '$. Una correlación positiva reduce la incertidumbre de la diferencia.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Tras ajustar una recta a 12 puntos con incertidumbres conocidas obtienes $\\chi^2=45$. ¿Qué explicaciones son razonables? Marca todas las correctas.',
    opciones: ['Las incertidumbres de los puntos están subestimadas', 'Los datos no siguen una recta (modelo incorrecto)', 'Hay algún punto anómalo', 'Las incertidumbres están sobreestimadas', 'El ajuste es excelente'],
    correctas: [0, 1, 2],
    explicacion: 'Con $\\nu=12-2=10$, se espera $\\chi^2\\approx10\\pm4.5$. Un valor de 45 ($\\chi^2/\\nu=4.5$) indica que los residuos son demasiado grandes para las barras de error: errores subestimados, modelo inadecuado o puntos anómalos. Unos errores sobreestimados darían $\\chi^2/\\nu\\ll1$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'La fuerza de arrastre a velocidades bajas solo depende de la viscosidad $\\eta$, del radio $R$ y de la velocidad $v$. Sabiendo que $[\\eta]=\\mathsf{ML^{-1}T^{-1}}$, escribe $F$ salvo la constante adimensional, es decir, el producto de potencias de <code>eta</code>, <code>R</code> y <code>v</code> (sin constante).',
    respuesta: 'eta*R*v', variables: ['eta', 'R', 'v'], dominio: { eta: [0.5, 2], R: [0.5, 2], v: [0.5, 2] },
    explicacion: 'Con $F\\propto\\eta^\\alpha R^\\beta v^\\gamma$: $\\mathsf M$: $\\alpha=1$; $\\mathsf T$: $-2=-\\alpha-\\gamma\\Rightarrow\\gamma=1$; $\\mathsf L$: $1=-\\alpha+\\beta+\\gamma\\Rightarrow\\beta=1$. Es la ley de Stokes, $F=6\\pi\\eta Rv$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const s = r.pick([0.2, 0.5, 1.0]), N = r.pick([4, 9, 16, 25]);
      return {
        enunciado: 'Repites ' + N + ' veces una medida y la desviación típica muestral de las lecturas es $s=' + s + '$ mm. ¿Cuál es la incertidumbre típica de tipo A de la media, en mm?',
        respuesta: s / Math.sqrt(N),
        explicacion: '$u(\\bar x)=s/\\sqrt N=' + s + '/\\sqrt{' + N + '}=' + (s / Math.sqrt(N)).toPrecision(3) + '$ mm. No confundas la dispersión de las lecturas ($s$) con la incertidumbre de su media.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el ajuste ponderado de una recta $y=a+bx$, ¿de qué depende la incertidumbre $\\sigma_b$ de la pendiente?',
    opciones: ['Solo de las posiciones $x_i$ y de las incertidumbres $\\sigma_i$', 'De los valores $y_i$ medidos', 'Del valor de $\\chi^2$ obtenido', 'Solo del número de puntos'],
    correcta: 0,
    explicacion: '$\\sigma_b^2=S/\\Delta$ con $S=\\sum1/\\sigma_i^2$ y $\\Delta=SS_{xx}-S_x^2$: no intervienen las $y_i$. Por eso, para medir bien una pendiente conviene repartir los puntos en un rango amplio de $x$. (Si las $\\sigma_i$ se estiman a partir de los residuos, entonces sí intervienen las $y_i$.)'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La propagación lineal de incertidumbres aplicada a $y=\\sin\\theta$ con $\\theta=(90\\pm5)^\\circ$ da una incertidumbre nula, aunque el valor de $y$ sí es incierto.',
    correcta: true,
    explicacion: 'La derivada $\\cos\\theta$ se anula en $90^\\circ$, así que la fórmula de primer orden da $u_y=0$. En realidad $y$ siempre es menor que 1 y tiene una distribución asimétrica: hace falta el término de segundo orden o una propagación por Monte Carlo (GUM, Suplemento 1).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.0001,
    generar: function (r) {
      const x1 = r.pick([9.80, 9.81, 9.82]), u1 = r.pick([0.01, 0.02]), x2 = r.pick([9.76, 9.78, 9.79]), u2 = r.pick([0.03, 0.04, 0.05]);
      const w1 = 1 / (u1 * u1), w2 = 1 / (u2 * u2), m = (w1 * x1 + w2 * x2) / (w1 + w2);
      return {
        enunciado: 'Combina dos medidas compatibles de $g$ con su media ponderada: $' + x1 + '\\pm' + u1 + '$ y $' + x2 + '\\pm' + u2 + '$ m/s². ¿Cuánto vale la media ponderada, en m/s²?',
        respuesta: m,
        explicacion: 'Pesos $w_i=1/u_i^2$: $w_1=' + w1.toFixed(0) + '$, $w_2=' + w2.toFixed(0) + '$. $\\bar g=(w_1g_1+w_2g_2)/(w_1+w_2)=' + m.toFixed(4) + '$ m/s², con incertidumbre $1/\\sqrt{w_1+w_2}=' + (1 / Math.sqrt(w1 + w2)).toFixed(4) + '$ m/s².'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En una estimación de Fermi multiplicas 9 factores, cada uno con un error aleatorio independiente de hasta un factor 2 en cualquier sentido. Aproximadamente, ¿cómo crece la dispersión del logaritmo del resultado con el número de factores?',
    opciones: ['Como $\\sqrt9=3$ veces la de un factor', 'Como 9 veces la de un factor', 'No crece: los errores se cancelan exactamente', 'Como $9^2$ veces la de un factor'],
    correcta: 0,
    explicacion: 'El logaritmo del producto es la suma de los logaritmos; sus errores independientes se suman en varianza, y la desviación típica crece como $\\sqrt n$. Por eso las estimaciones de Fermi aciertan el orden de magnitud con frecuencia sorprendente.'
  }
]);
