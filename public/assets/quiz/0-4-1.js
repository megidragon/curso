/* Banco de preguntas — 0.4.1 Exponentes y radicales */
Quiz.registrar('0.4.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuánto vale $-3^2$?',
    opciones: ['$-9$', '$9$', '$-6$', '$6$'],
    correcta: 0,
    explicacion: 'El exponente solo afecta al 3: $-3^2=-(3\\cdot3)=-9$. Para obtener 9 hay que escribir $(-3)^2$. El $-6$ y el $6$ salen de confundir «al cuadrado» con «por dos».'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.pick([2, 3, 5]), m = r.int(-3, 4), n = r.int(1, 4);
      const e = m + n;
      return {
        enunciado: 'Calcula $' + a + '^{' + m + '}\\cdot' + a + '^{' + n + '}$.',
        respuesta: Math.pow(a, e),
        explicacion: 'Misma base: se suman los exponentes, $' + m + '+' + n + '=' + e + '$. Luego el resultado es $' + a + '^{' + e + '}=' + Math.pow(a, e).toString() + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualquier número $a\\neq0$ se cumple $a^0=1$.',
    correcta: true,
    explicacion: 'Por la ley del cociente, $a^n/a^n=a^{n-n}=a^0$, y cualquier número no nulo dividido por sí mismo da 1. Por eso se define $a^0=1$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un exponente negativo hace que el resultado sea negativo; por ejemplo $2^{-3}=-8$.',
    correcta: false,
    explicacion: 'Falso. El exponente negativo indica dividir: $2^{-3}=1/2^3=1/8=0.125$, que es positivo.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas igualdades es correcta para todos los $a,b\\gt0$?',
    opciones: ['$\\sqrt{ab}=\\sqrt a\\sqrt b$', '$\\sqrt{a+b}=\\sqrt a+\\sqrt b$', '$(a+b)^2=a^2+b^2$', '$a^2\\cdot a^3=a^6$'],
    correcta: 0,
    explicacion: 'Las raíces y potencias se reparten en productos, no en sumas. Con números: $\\sqrt{9+16}=5\\neq3+4$; $(2+3)^2=25\\neq13$. Y $a^2a^3=a^{5}$ (se suman exponentes, no se multiplican).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b = r.pick([2, 3, 4, 5]), n = r.pick([2, 3]), m = r.int(1, 3);
      const base = Math.pow(b, n);
      return {
        enunciado: 'Calcula $' + base + '^{' + m + '/' + n + '}$ sin calculadora.',
        respuesta: Math.pow(b, m),
        explicacion: 'Primero la raíz: $\\sqrt[' + n + ']{' + base + '}=' + b + '$. Después la potencia: $' + b + '^{' + m + '}=' + Math.pow(b, m) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Simplifica $\\dfrac{x^3\\cdot x^{-1}}{x^{5}}$ (con $x\\neq0$). Escribe el resultado, por ejemplo como <code>x^(-3)</code> o <code>1/x^3</code>.',
    respuesta: 'x^(-3)', variables: ['x'], dominio: { x: [0.5, 3] },
    explicacion: 'Numerador: $x^{3-1}=x^2$. Cociente: $x^{2-5}=x^{-3}=1/x^3$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas expresiones valen exactamente 4? Marca todas.',
    opciones: ['$16^{1/2}$', '$8^{2/3}$', '$2^{-2}$', '$(\\tfrac12)^{-2}$', '$4^{0}$'],
    correctas: [0, 1, 3],
    explicacion: '$16^{1/2}=\\sqrt{16}=4$; $8^{2/3}=(\\sqrt[3]8)^2=4$; $(\\tfrac12)^{-2}=2^2=4$. En cambio $2^{-2}=\\tfrac14$ y $4^0=1$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const k = r.pick([4, 9, 16, 25]);
      return {
        enunciado: 'El periodo de un péndulo es $T=2\\pi\\sqrt{L/g}$. Si la longitud $L$ se multiplica por ' + k + ', ¿por cuánto se multiplica el periodo?',
        respuesta: Math.sqrt(k),
        explicacion: '$\\sqrt{' + k + 'L/g}=\\sqrt{' + k + '}\\sqrt{L/g}=' + Math.sqrt(k) + '\\sqrt{L/g}$. El periodo se multiplica por $\\sqrt{' + k + '}=' + Math.sqrt(k) + '$, no por ' + k + '.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es la forma simplificada de $\\sqrt{50}$?',
    opciones: ['$5\\sqrt2$', '$25\\sqrt2$', '$2\\sqrt5$', '$10\\sqrt5$'],
    correcta: 0,
    explicacion: '$50=25\\cdot2$ y $\\sqrt{25}=5$, luego $\\sqrt{50}=5\\sqrt2\\approx7.07$. Comprobación: $(5\\sqrt2)^2=25\\cdot2=50$.'
  }
]);
