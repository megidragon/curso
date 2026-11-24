Quiz.registrar('ia-3.5.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué emite una neurona de una red de impulsos?',
    opciones: ['Pulsos breves en instantes concretos', 'Un número con decimales en cada paso', 'Una probabilidad entre 0 y 1', 'Un vector de características'], correcta: 0,
    explicacion: 'Su salida es una lista de instantes de disparo; la información va en cuántos impulsos hay y en cuándo llegan.' },
  { tipo: 'vf', enunciado: 'En el modelo LIF, si $R\\,I$ es menor que $V_{\\text{umbral}} - V_{\\text{reposo}}$, la neurona no dispara nunca.', correcta: true,
    explicacion: 'El voltaje se estabiliza en $V_{\\text{reposo}} + R I$, que queda por debajo del umbral: la fuga compensa la corriente antes de llegar.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const ms = r.pick([5, 8, 10, 16, 20, 25, 40, 50]);
      return { enunciado: 'Una neurona dispara un impulso cada ' + ms + ' ms. ¿Cuál es su frecuencia en hercios (impulsos por segundo)?', respuesta: 1000 / ms,
        explicacion: '$1000 / ' + ms + ' = ' + (1000 / ms) + '$ Hz.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const I = r.pick([2, 2.5, 3, 4, 5, 6]), ri = 10 * I, T = 10 * Math.log(ri / (ri - 15));
      return { enunciado: 'Neurona LIF con $\\tau = 10$ ms, $R = 10$ MΩ, $V_{\\text{umbral}} - V_{\\text{reposo}} = 15$ mV e $I = ' + I + '$ nA. ¿Cuánto tarda en subir del reinicio al umbral (ms)? Da dos decimales.', respuesta: T,
        explicacion: '$T = 10 \\ln\\frac{' + ri + '}{' + ri + ' - 15} = ' + T.toFixed(2) + '$ ms.' };
    } },
  { tipo: 'opcion', enunciado: '¿Para qué sirve el periodo refractario en el modelo?',
    opciones: ['Impide volver a disparar justo después de un impulso y pone un techo a la frecuencia', 'Hace que el voltaje vuelva al reposo', 'Sube el umbral de forma permanente', 'Evita que la corriente entre'], correcta: 0,
    explicacion: 'Durante $t_{\\text{ref}}$ la neurona no integra; por eso la frecuencia nunca pasa de $1/t_{\\text{ref}}$.' },
  { tipo: 'multiple', enunciado: 'Marca las formas de codificar la intensidad de una entrada con impulsos que se ven en la clase.',
    opciones: ['Por la frecuencia de disparo', 'Por el momento del primer impulso (latencia)', 'Por la altura de cada impulso', 'Por el color del impulso'], correctas: [0, 1],
    explicacion: 'Todos los impulsos son iguales; lo que cambia es cuántos hay y cuándo llegan.' },
  { tipo: 'opcion', enunciado: 'Según la regla STDP, si la neurona de entrada dispara 5 ms <em>antes</em> que la de salida, la conexión…',
    opciones: ['se refuerza', 'se debilita', 'no cambia', 'desaparece'], correcta: 0,
    explicacion: '$\\Delta t = t_{\\text{post}} - t_{\\text{pre}} = +5 &gt; 0$: rama de refuerzo. La entrada pudo contribuir a causar la salida.' },
  { tipo: 'vf', enunciado: 'La regla STDP necesita retropropagar un error desde la salida de la red.', correcta: false,
    explicacion: 'Es local: cada conexión solo usa los instantes de disparo de sus dos neuronas.' },
  { tipo: 'opcion', enunciado: '¿Por qué no se puede aplicar la retropropagación directamente a una red de impulsos?',
    opciones: ['Porque el impulso es todo o nada y no tiene una derivada útil', 'Porque no tiene pesos', 'Porque las neuronas no tienen voltaje', 'Porque solo hay una capa'], correcta: 0,
    explicacion: 'El salto del disparo no es derivable. Se esquiva con gradientes sustitutos, reglas locales o convirtiendo redes clásicas ya entrenadas.' },
  { tipo: 'numerica', enunciado: 'Una red de 100 neuronas funciona 1000 pasos y produce 3000 impulsos. ¿Qué proporción del trabajo denso hace la versión guiada por eventos?', respuesta: 0.03, tolerancia: 0.001,
    explicacion: '$S/(nP) = 3000/(100 \\cdot 1000) = 0.03$.' },
  { tipo: 'opcion', enunciado: '¿De dónde viene el posible ahorro de energía de un chip neuromórfico?',
    opciones: ['Solo trabaja cuando llega un impulso; una neurona callada no hace trabajar a nadie', 'Usa números con más decimales', 'Funciona siempre más rápido que una GPU', 'No necesita conexiones'], correcta: 0,
    explicacion: 'Es un funcionamiento guiado por eventos. En el bloque 6, eso dio 0.0056 veces las operaciones de la versión densa.' },
  { tipo: 'vf', enunciado: 'Simular una red de impulsos en un ordenador normal siempre es más barato que ejecutar una red clásica.', correcta: false,
    explicacion: 'Al contrario: simular la dinámica en el tiempo es más caro. El ahorro aparece en chips diseñados para impulsos.' }
]);
