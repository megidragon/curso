/* Banco de preguntas — 0.3.4 El concepto de función */
Quiz.registrar('0.3.4', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 5), b = r.int(-6, 6), x = r.int(-4, 5);
      const y = a * x + b;
      return {
        enunciado: 'Si $f(x)=' + a + 'x' + (b >= 0 ? '+' + b : b) + '$, ¿cuánto vale $f(' + x + ')$?',
        respuesta: y, tolAbs: 0.001,
        explicacion: 'Sustituimos con paréntesis: $f(' + x + ')=' + a + '\\cdot(' + x + ')' + (b >= 0 ? '+' + b : b) + '=' + y + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(-5, -1);
      return {
        enunciado: 'Si $g(x)=x^2+1$, ¿cuánto vale $g(' + x + ')$?',
        respuesta: x * x + 1,
        explicacion: '$g(' + x + ')=(' + x + ')^2+1=' + (x * x) + '+1=' + (x * x + 1) + '$. El cuadrado de un negativo es positivo: escribe siempre el paréntesis.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el dominio de $f(x)=\\dfrac{1}{x-5}$?',
    opciones: ['Todos los números salvo $x=5$', 'Todos los números salvo $x=-5$', '$x\\gt5$', 'Todos los números reales'],
    correcta: 0,
    explicacion: 'No se puede dividir entre cero. El denominador $x-5$ es cero cuando $x=5$, así que ese valor se excluye. Cualquier otro número sirve, también los menores que 5.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es el dominio de $g(x)=\\sqrt{x+2}$?',
    opciones: ['$[-2,\\infty)$', '$(-2,\\infty)$', '$[2,\\infty)$', '$(-\\infty,-2]$'],
    correcta: 0,
    explicacion: 'Necesitamos $x+2\\ge0$, es decir $x\\ge-2$. El $-2$ está incluido porque $\\sqrt0=0$ existe.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una función puede asignar a una misma entrada dos salidas distintas.',
    correcta: false,
    explicacion: 'Por definición, cada entrada tiene una única salida. Lo que sí puede pasar es lo contrario: dos entradas distintas con la misma salida (como $(-2)^2=2^2=4$).'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'Sean $f(x)=2x+1$ y $g(x)=x^2$. Calcula $g(f(3))$.',
    respuesta: 49,
    explicacion: 'De dentro hacia fuera: $f(3)=7$ y $g(7)=49$. En el otro orden, $f(g(3))=f(9)=19$: el orden importa.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Sean $f(x)=x-4$ y $g(x)=3x$. Escribe la fórmula de $g(f(x))$.',
    respuesta: '3*x-12', variables: ['x'], dominio: { x: [-3, 3] },
    explicacion: '$g(f(x))=g(x-4)=3(x-4)=3x-12$. Cuidado con el paréntesis: el 3 multiplica a todo.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Halla la función inversa de $f(x)=2x+6$.',
    respuesta: '(x-6)/2', variables: ['x'], dominio: { x: [-3, 3] },
    explicacion: '$y=2x+6\\Rightarrow y-6=2x\\Rightarrow x=(y-6)/2$. Así $f^{-1}(x)=\\dfrac{x-6}{2}$. Comprobación: $f(1)=8$ y $f^{-1}(8)=1$ ✓.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones son verdaderas? (Marca todas.)',
    opciones: ['$f^{-1}(f(x))=x$', 'La gráfica de $f^{-1}$ es el reflejo de la de $f$ en la recta $y=x$', '$f^{-1}(x)=1/f(x)$', 'Toda función tiene inversa'],
    correctas: [0, 1],
    explicacion: 'La inversa deshace a $f$ y su gráfica se obtiene intercambiando $x$ e $y$ (reflejo en $y=x$). El $-1$ no es un exponente, y funciones como $x^2$ (en todos los reales) no tienen inversa porque dos entradas comparten salida.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01, unidad: '°C',
    generar: function (r) {
      const C = r.pick([-10, 0, 15, 25, 37, 100]);
      const F = Math.round((1.8 * C + 32) * 10) / 10;
      return {
        enunciado: 'La conversión de Celsius a Fahrenheit es $F=1.8C+32$. ¿A cuántos grados Celsius equivalen $' + F + '$ °F?',
        respuesta: C, tolAbs: 0.01,
        explicacion: 'La inversa es $C=(F-32)/1.8$: $(' + F + '-32)/1.8=' + C + '$ °C.'
      };
    }
  }
]);
