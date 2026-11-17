/* Banco de preguntas — 0.3.3 Desigualdades, intervalos y valor absoluto */
Quiz.registrar('0.3.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué intervalo corresponde a $-1\\lt x\\le4$?',
    opciones: ['$(-1,4]$', '$[-1,4)$', '$[-1,4]$', '$(-1,4)$'],
    correcta: 0,
    explicacion: 'El $-1$ no está incluido (símbolo $\\lt$): paréntesis. El 4 sí ($\\le$): corchete. Resultado $(-1,4]$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$-7\\lt-3$.',
    correcta: true,
    explicacion: 'En la recta numérica el $-7$ está a la izquierda del $-3$, así que es menor. «Menor» significa «más a la izquierda», no «de cifra más pequeña».'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es la solución de $-4x\\gt12$?',
    opciones: ['$x\\lt-3$', '$x\\gt-3$', '$x\\gt3$', '$x\\lt3$'],
    correcta: 0,
    explicacion: 'Dividimos entre $-4$, que es negativo, así que el símbolo se invierte: $x\\lt-3$. Comprobación: $x=-4$ da $16\\gt12$ ✓.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 5), x0 = r.int(-4, 6), b = r.int(-6, 6), c = a * x0 + b;
      return {
        enunciado: 'Resuelve $' + a + 'x' + (b >= 0 ? '+' + b : b) + '\\lt' + c + '$. La solución es $x\\lt k$. ¿Cuánto vale $k$?',
        respuesta: x0, tolAbs: 0.001,
        explicacion: 'Restamos ' + b + ' y dividimos entre ' + a + ' (positivo, no cambia el sentido): $x\\lt(' + c + (b >= 0 ? '-' + b : '+' + (-b)) + ')/' + a + '=' + x0 + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-9, 9), b = r.int(-9, 9);
      const d = Math.abs(a - b);
      return {
        enunciado: '¿Cuál es la distancia entre $' + a + '$ y $' + b + '$ en la recta numérica?',
        respuesta: d, tolAbs: 0.001,
        explicacion: 'La distancia es $|' + a + '-(' + b + ')|=|' + (a - b) + '|=' + d + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Qué es la solución de $|x-3|\\le2$?',
    opciones: ['$[1,5]$', '$(1,5)$', '$x\\le1$ o $x\\ge5$', '$[-5,-1]$'],
    correcta: 0,
    explicacion: 'Números a distancia 2 o menos del 3: desde $3-2=1$ hasta $3+2=5$, ambos incluidos por el $\\le$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué números cumplen $|x+2|\\gt3$? (Marca todos.)',
    opciones: ['$x=2$', '$x=-6$', '$x=0$', '$x=1$'],
    correctas: [0, 1],
    explicacion: '$|x+2|$ es la distancia de $x$ a $-2$. $x=2$: distancia 4 ✓; $x=-6$: 4 ✓; $x=0$: 2, no; $x=1$: 3, que no es mayor que 3.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Para cualquier par de números, $|a+b|=|a|+|b|$.',
    correcta: false,
    explicacion: 'Falla cuando tienen signos opuestos: con $a=3$, $b=-5$ se obtiene $|{-2}|=2$, pero $|3|+|-5|=8$. Solo se cumple $|a+b|\\le|a|+|b|$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const c = r.pick([9.8, 20, 100, 1.5]), e = r.pick([0.1, 0.2, 0.5]);
      return {
        enunciado: 'Una medida vale $' + c + '$ con un error máximo de $' + e + '$ (es decir, $|x-' + c + '|\\le' + e + '$). ¿Cuál es el valor más grande posible?',
        respuesta: c + e,
        explicacion: '$|x-' + c + '|\\le' + e + '$ equivale a $' + (c - e).toFixed(2) + '\\le x\\le' + (c + e).toFixed(2) + '$. El máximo es $' + (c + e).toFixed(2) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: '¿Cuántos números enteros cumplen $|x|\\lt3$?',
    respuesta: 5,
    explicacion: '$|x|\\lt3$ equivale a $-3\\lt x\\lt3$: los enteros $-2,-1,0,1,2$. Son 5 (el $\\pm3$ queda fuera porque la desigualdad es estricta).'
  }
]);
