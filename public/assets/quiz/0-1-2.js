/* Banco de preguntas — 0.1.2 Divisibilidad, fracciones y decimales */
(function () {
  function mcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
  Quiz.registrar('0.1.2', [
    {
      tipo: 'opcion', dificultad: 1,
      enunciado: '¿Cuál de estos números es <strong>primo</strong>?',
      opciones: ['$29$', '$21$', '$27$', '$1$'],
      correcta: 0,
      explicacion: '29 solo es divisible por 1 y por 29. $21=3\\cdot7$ y $27=3^3$ son compuestos. El 1 no se considera primo.'
    },
    {
      tipo: 'vf', dificultad: 1,
      enunciado: 'El número 4 572 es divisible por 3.',
      correcta: true,
      explicacion: 'Suma de cifras: $4+5+7+2=18$, que es múltiplo de 3. Por tanto 4 572 es divisible por 3 ($4572=3\\cdot1524$).'
    },
    {
      tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
      generar: function (r) {
        const g = r.pick([2, 3, 4, 5, 6]), a = r.pick([3, 5, 7]), b = r.pick([4, 8, 11]);
        const x = g * a, y = g * b, res = mcd(x, y);
        return {
          enunciado: 'Calcula el máximo común divisor $\\operatorname{MCD}(' + x + ',' + y + ')$.',
          respuesta: res,
          explicacion: 'El mayor número que divide a ' + x + ' y a ' + y + ' es ' + res + ': $' + x + '=' + res + '\\cdot' + (x / res) + '$ y $' + y + '=' + res + '\\cdot' + (y / res) + '$, y ' + (x / res) + ' y ' + (y / res) + ' ya no tienen divisores comunes.'
        };
      }
    },
    {
      tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
      generar: function (r) {
        const a = r.pick([4, 6, 8, 9, 10]), b = r.pick([12, 14, 15, 18]);
        const res = a / mcd(a, b) * b;
        return {
          enunciado: 'Un faro A destella cada ' + a + ' s y otro B cada ' + b + ' s. Destellan juntos ahora. ¿Dentro de cuántos segundos vuelven a destellar juntos?',
          respuesta: res, unidad: 's',
          explicacion: 'Se busca el primer múltiplo común: $\\operatorname{MCM}(' + a + ',' + b + ')=' + res + '$ s. Comprueba que ' + res + ' es múltiplo de los dos.'
        };
      }
    },
    {
      tipo: 'opcion', dificultad: 1,
      enunciado: '¿Cuánto vale $\\tfrac12+\\tfrac13$?',
      opciones: ['$\\tfrac56$', '$\\tfrac25$', '$\\tfrac26$', '$\\tfrac15$'],
      correcta: 0,
      explicacion: 'Con denominador común 6: $\\tfrac36+\\tfrac26=\\tfrac56$. La opción $\\tfrac25$ es el error típico de sumar numeradores y denominadores por separado (además, $\\tfrac25\\lt\\tfrac12$, imposible).'
    },
    {
      tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
      enunciado: 'Calcula $\\tfrac34\\div\\tfrac38$.',
      respuesta: 2,
      explicacion: 'Dividir es multiplicar por la inversa: $\\tfrac34\\cdot\\tfrac83=\\tfrac{24}{12}=2$. Tiene sentido: en tres cuartos caben dos veces tres octavos.'
    },
    {
      tipo: 'multiple', dificultad: 2,
      enunciado: 'Marca <strong>todas</strong> las fracciones equivalentes a $\\tfrac23$.',
      opciones: ['$\\tfrac46$', '$\\tfrac{10}{15}$', '$\\tfrac34$', '$\\tfrac{12}{18}$'],
      correctas: [0, 1, 3],
      explicacion: 'Se obtienen multiplicando arriba y abajo por el mismo número: por 2 ($\\tfrac46$), por 5 ($\\tfrac{10}{15}$) y por 6 ($\\tfrac{12}{18}$). $\\tfrac34$ no: sumar 1 arriba y abajo no da una fracción equivalente.'
    },
    {
      tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
      enunciado: 'Escribe $\\tfrac78$ como número decimal.',
      respuesta: 0.875,
      explicacion: '$7\\div8=0.875$. La división termina porque $8=2^3$ solo tiene el primo 2.'
    },
    {
      tipo: 'vf', dificultad: 2,
      enunciado: '$\\dfrac{3+5}{3+7}=\\dfrac{5}{7}$ (tachando los treses).',
      correcta: false,
      explicacion: 'Falso. Solo se tachan factores, no sumandos: $\\tfrac{3+5}{3+7}=\\tfrac{8}{10}=\\tfrac45=0.8$, mientras que $\\tfrac57\\approx0.714$.'
    },
    {
      tipo: 'opcion', dificultad: 2,
      enunciado: '¿Cuál es la descomposición en factores primos de 180?',
      opciones: ['$2^2\\cdot3^2\\cdot5$', '$2\\cdot3^2\\cdot10$', '$2^3\\cdot3\\cdot5$', '$4\\cdot9\\cdot5$'],
      correcta: 0,
      explicacion: '$180=2\\cdot90=2\\cdot2\\cdot45=2^2\\cdot3\\cdot15=2^2\\cdot3^2\\cdot5$. Las opciones con 10, 4 o 9 dan 180 pero no son factores <em>primos</em>; $2^3\\cdot3\\cdot5=120$.'
    }
  ]);
})();
