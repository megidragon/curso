/* Banco de preguntas — 0.4.2 Exponenciales y logaritmos */
Quiz.registrar('0.4.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Una cantidad empieza en 100 y en cada paso se multiplica por 3. ¿Qué fórmula da su valor tras $n$ pasos?',
    opciones: ['$100\\cdot3^n$', '$100+3n$', '$100\\cdot n^3$', '$300\\,n$'],
    correcta: 0,
    explicacion: 'Multiplicar por 3 en cada paso añade un factor 3 cada vez: $100\\cdot3\\cdot3\\cdots=100\\cdot3^n$. $100+3n$ sería sumar 3 (lineal) y $n^3$ tiene la variable en la base, no en el exponente.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const b = r.pick([2, 3, 5, 10]), k = r.int(2, 4);
      const x = Math.pow(b, k);
      return {
        enunciado: 'Calcula $\\log_{' + b + '}' + x + '$.',
        respuesta: k,
        explicacion: 'Buscamos el exponente: $' + b + '^{' + k + '}=' + x + '$, luego $\\log_{' + b + '}' + x + '=' + k + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El logaritmo de un número negativo, por ejemplo $\\log_{10}(-100)$, vale $-2$.',
    correcta: false,
    explicacion: 'Falso: $10^y$ es siempre positivo, así que ningún exponente da $-100$. El logaritmo de un número negativo (o de 0) no existe en los números reales. Es $\\log_{10}0.01$ el que vale $-2$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualquier base válida $a$, la gráfica de $y=a^x$ pasa por el punto $(0,1)$.',
    correcta: true,
    explicacion: 'Porque $a^0=1$ para todo $a\\neq0$. Del mismo modo, $\\log_a 1=0$: la gráfica del logaritmo pasa por $(1,0)$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál de estas igualdades es correcta para $x,y\\gt0$?',
    opciones: ['$\\ln(xy)=\\ln x+\\ln y$', '$\\ln(x+y)=\\ln x+\\ln y$', '$\\ln(xy)=\\ln x\\cdot\\ln y$', '$\\ln(x^2)=(\\ln x)^2$'],
    correcta: 0,
    explicacion: 'El logaritmo convierte productos en sumas porque $\\e^p\\e^q=\\e^{p+q}$. No hay regla para $\\ln(x+y)$. Y $\\ln(x^2)=2\\ln x$, no $(\\ln x)^2$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.pick([2, 3, 5]), b = r.pick([10, 30, 70, 100]);
      return {
        enunciado: 'Resuelve $' + a + '^x=' + b + '$.',
        respuesta: Math.log(b) / Math.log(a),
        explicacion: 'Tomando $\\ln$: $x\\ln ' + a + '=\\ln ' + b + '$, así que $x=\\dfrac{\\ln ' + b + '}{\\ln ' + a + '}\\approx' + (Math.log(b) / Math.log(a)).toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 's',
    generar: function (r) {
      const l = r.pick([0.05, 0.1, 0.2, 0.25, 0.5]);
      return {
        enunciado: 'Una sustancia sigue $N(t)=N_0\\e^{-\\lambda t}$ con $\\lambda=' + l + '\\ \\mathrm{s^{-1}}$. ¿Cuánto vale su periodo de semidesintegración $t_{1/2}$?',
        respuesta: Math.LN2 / l,
        explicacion: 'Imponemos $\\e^{-\\lambda t}=\\tfrac12$: $\\lambda t=\\ln2$, luego $t_{1/2}=0.6931/' + l + '\\approx' + (Math.LN2 / l).toFixed(2) + '$ s.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos valores son correctos? Marca todos.',
    opciones: ['$\\log_{10}1000=3$', '$\\ln\\e=1$', '$\\log_2 1=0$', '$\\log_{10}0=1$', '$\\ln 1=\\e$'],
    correctas: [0, 1, 2],
    explicacion: '$10^3=1000$, $\\e^1=\\e$ y $2^0=1$. El logaritmo de 0 no existe, y $\\ln1=0$ (no $\\e$).'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'dB',
    enunciado: 'Si la intensidad de un sonido se multiplica por 1000, ¿cuántos decibelios sube su nivel? (Usa $L=10\\log_{10}(I/I_0)$.)',
    respuesta: 30, tolerancia: 0.001,
    explicacion: '$\\Delta L=10\\log_{10}1000=10\\cdot3=30$ dB. Cada factor 10 en intensidad suma 10 dB.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una población de bacterias se duplica cada hora. Si a las 10 h el frasco está lleno, ¿cuándo estaba lleno hasta la mitad?',
    opciones: ['A las 9 h', 'A las 5 h', 'A las 2 h', 'A las 9.5 h'],
    correcta: 0,
    explicacion: 'Como se duplica cada hora, una hora antes de estar lleno había justo la mitad. El crecimiento exponencial engaña: el frasco está casi vacío hasta muy poco antes del final.'
  }
]);
