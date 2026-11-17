/* Banco de preguntas — 0.1.3 Potencias, raíces y notación científica */
Quiz.registrar('0.1.3', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.pick([2, 3, 5]), m = r.int(1, 4), n = r.int(1, 3);
      const res = Math.pow(a, m + n);
      return {
        enunciado: 'Calcula $' + a + '^{' + m + '}\\cdot' + a + '^{' + n + '}$.',
        respuesta: res,
        explicacion: 'Misma base: se suman los exponentes, $' + a + '^{' + m + '+' + n + '}=' + a + '^{' + (m + n) + '}=' + res + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuánto vale $2^{-3}$?',
    opciones: ['$\\tfrac18$', '$-8$', '$-6$', '$\\tfrac16$'],
    correcta: 0,
    explicacion: 'Un exponente negativo significa dividir: $2^{-3}=\\tfrac{1}{2^3}=\\tfrac18=0.125$. No hace negativo el resultado.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$7^0=0$.',
    correcta: false,
    explicacion: 'Falso: cualquier número distinto de cero elevado a 0 vale 1. Sale del patrón $7^2=49$, $7^1=7$, $7^0=7\\div7=1$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: '$(3+4)^2=3^2+4^2$.',
    correcta: false,
    explicacion: 'Falso: $(3+4)^2=49$ y $3^2+4^2=25$. Falta el término $2\\cdot3\\cdot4=24$: $(a+b)^2=a^2+2ab+b^2$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es $0.00073$ en notación científica?',
    opciones: ['$7.3\\times10^{-4}$', '$7.3\\times10^{4}$', '$73\\times10^{-5}$', '$7.3\\times10^{-3}$'],
    correcta: 0,
    explicacion: 'Movemos el punto 4 posiciones a la derecha para que quede $7.3$; como el número era pequeño, el exponente es negativo: $7.3\\times10^{-4}$. $73\\times10^{-5}$ vale lo mismo pero no está en notación científica (73 no está entre 1 y 10).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'Calcula $\\sqrt{81}+\\sqrt[3]{-8}$.',
    respuesta: 7,
    explicacion: '$\\sqrt{81}=9$ (porque $9^2=81$) y $\\sqrt[3]{-8}=-2$ (porque $(-2)^3=-8$). Total: $9-2=7$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([2, 3, 4, 5]), b = r.pick([2, 3, 4]), m = r.int(2, 8), n = -r.int(1, 6);
      const res = a * b * Math.pow(10, m + n);
      return {
        enunciado: 'Calcula $(' + a + '\\times10^{' + m + '})\\cdot(' + b + '\\times10^{' + n + '})$. (Puedes escribir la respuesta como <code>' + (a * b) + 'e' + (m + n) + '</code>.)',
        respuesta: res,
        explicacion: 'Mantisas: $' + a + '\\cdot' + b + '=' + (a * b) + '$. Potencias: $10^{' + m + '+(' + n + ')}=10^{' + (m + n) + '}$. Resultado: $' + (a * b) + '\\times10^{' + (m + n) + '}$' + (a * b >= 10 ? ', que reajustado es $' + (a * b / 10) + '\\times10^{' + (m + n + 1) + '}$.' : '.')
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca <strong>todas</strong> las igualdades correctas.',
    opciones: ['$(2^3)^2=2^6$', '$\\dfrac{5^7}{5^4}=5^3$', '$\\sqrt{16+9}=4+3$', '$(-2)^4=16$'],
    correctas: [0, 1, 3],
    explicacion: '$(2^3)^2=2^{3\\cdot2}$; $5^{7-4}=5^3$; $(-2)^4=16$ (exponente par). Pero $\\sqrt{16+9}=\\sqrt{25}=5$, no $7$: la raíz no se reparte en sumas.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    enunciado: 'La luz recorre $3.0\\times10^8$ m cada segundo. ¿Cuántos metros recorre en una hora ($3.6\\times10^3$ s)? (Escribe, por ejemplo, <code>1.2e12</code>.)',
    respuesta: 1.08e12, unidad: 'm',
    explicacion: '$(3.0\\times10^8)(3.6\\times10^3)=10.8\\times10^{11}=1.08\\times10^{12}$ m. Unos mil millones de kilómetros.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un átomo mide unos $10^{-10}$ m y una persona unos $1$ m. ¿Cuántas veces es mayor la persona?',
    opciones: ['$10^{10}$', '$10^{-10}$', '$10$', '$10^{9}$'],
    correcta: 0,
    explicacion: '$\\dfrac{1}{10^{-10}}=10^{0-(-10)}=10^{10}$: diez mil millones de veces.'
  }
]);
