/* Banco de preguntas — 0.3.1 Sistemas de ecuaciones lineales */
Quiz.registrar('0.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la solución del sistema $x+y=8$, $x-y=2$?',
    opciones: ['$(5,3)$', '$(3,5)$', '$(6,2)$', '$(4,4)$'],
    correcta: 0,
    explicacion: 'Sumando las ecuaciones: $2x=10$, $x=5$; luego $y=8-5=3$. $(3,5)$ cumple la primera pero no la segunda ($3-5=-2$). $(6,2)$ y $(4,4)$ suman 8 pero no se diferencian en 2.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(2, 12), y = r.int(1, x - 1);
      return {
        enunciado: 'Resuelve $x+y=' + (x + y) + '$, $x-y=' + (x - y) + '$. ¿Cuánto vale $x$?',
        respuesta: x,
        explicacion: 'Sumando las dos ecuaciones desaparece la $y$: $2x=' + (2 * x) + '$, así que $x=' + x + '$ (y entonces $y=' + y + '$).'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si las dos rectas de un sistema son paralelas (y distintas), el sistema no tiene solución.',
    correcta: true,
    explicacion: 'Dos rectas paralelas distintas nunca se cortan: no hay ningún punto común, luego ninguna pareja $(x,y)$ cumple las dos ecuaciones.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuántas soluciones tiene el sistema $x+2y=3$, $2x+4y=6$?',
    opciones: ['Infinitas', 'Ninguna', 'Exactamente una', 'Exactamente dos'],
    correcta: 0,
    explicacion: 'La segunda ecuación es la primera multiplicada por 2: dicen lo mismo y son la misma recta. Al reducir se llega a $0=0$. Dos rectas nunca se cortan en exactamente dos puntos.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const m = r.pick([1, 2, 3]), x = r.int(1, 6), n = r.int(-3, 4);
      const y = m * x + n, k = y + x;
      return {
        enunciado: 'Resuelve por igualación $y=' + m + 'x' + (n >= 0 ? '+' + n : n) + '$, $y=-x+' + k + '$. ¿Cuánto vale $y$?',
        respuesta: y,
        explicacion: 'Igualando: $' + m + 'x' + (n >= 0 ? '+' + n : n) + '=-x+' + k + '$, de donde $' + (m + 1) + 'x=' + (k - n) + '$ y $x=' + x + '$. Entonces $y=-' + x + '+' + k + '=' + y + '$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 1,
    enunciado: '¿Qué parejas $(x,y)$ cumplen la ecuación $2x-y=4$? (Marca todas.)',
    opciones: ['$(2,0)$', '$(3,2)$', '$(0,-4)$', '$(1,1)$'],
    correctas: [0, 1, 2],
    explicacion: '$2\\cdot2-0=4$ ✓, $2\\cdot3-2=4$ ✓, $0-(-4)=4$ ✓, pero $2\\cdot1-1=1\\neq4$. Una sola ecuación tiene infinitas soluciones: todas las de una recta.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para eliminar la $y$ por reducción en $3x+2y=7$, $5x-y=3$, ¿qué conviene hacer?',
    opciones: ['Multiplicar la segunda ecuación por 2 y sumar', 'Multiplicar la primera por 5 y restar', 'Sumar las ecuaciones tal como están', 'Multiplicar solo el término $-y$ por 2'],
    correcta: 0,
    explicacion: 'Al multiplicar la segunda por 2 queda $10x-2y=6$; sumando con la primera, $+2y-2y=0$ y queda $13x=13$, $x=1$. Multiplicar solo un término rompería la igualdad: hay que multiplicar todos.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001, unidad: 'euros',
    enunciado: 'Un lápiz y una goma cuestan juntos 5 euros. Dos lápices y tres gomas cuestan 13 euros. ¿Cuánto cuesta una goma?',
    respuesta: 3,
    explicacion: '$l+g=5$, $2l+3g=13$. Con $l=5-g$: $10-2g+3g=13$, así que $g=3$ y $l=2$. Comprobación: $4+9=13$ ✓.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para comprobar una solución basta con sustituirla en la última ecuación que usaste.',
    correcta: false,
    explicacion: 'Hay que sustituir en todas las ecuaciones originales. La última que usaste se cumple casi siempre por construcción; el error suele estar en la otra.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01, unidad: 's',
    generar: function (r) {
      const v1 = r.pick([10, 15, 20, 25]), v2 = r.pick([5, 10, 15]), D = r.pick([150, 300, 450, 600]);
      const t = D / (v1 + v2);
      return {
        enunciado: 'Dos coches están separados ' + D + ' m y van uno hacia el otro: A a ' + v1 + ' m/s desde $x=0$, B a ' + v2 + ' m/s desde $x=' + D + '$ m. ¿En qué instante se encuentran?',
        respuesta: t,
        explicacion: 'Posiciones: $x=' + v1 + 't$ y $x=' + D + '-' + v2 + 't$. Igualando, $' + (v1 + v2) + 't=' + D + '$, así que $t\\approx' + t.toFixed(2) + '$ s.'
      };
    }
  }
]);
