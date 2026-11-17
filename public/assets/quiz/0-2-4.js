/* Banco de preguntas — 0.2.4 Ecuaciones de primer grado y problemas */
Quiz.registrar('0.2.4', [
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$x=3$ es solución de $5x-4=2x+5$.',
    correcta: true,
    explicacion: 'Sustituyendo: izquierda $15-4=11$, derecha $6+5=11$. Los dos miembros coinciden.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 9), x = r.int(-6, 9), b = r.int(-15, 15);
      const c = a * x + b;
      return {
        enunciado: 'Resuelve $' + a + 'x' + (b < 0 ? '-' + (-b) : '+' + b) + '=' + c + '$.',
        respuesta: x,
        explicacion: (b < 0 ? 'Sumamos ' + (-b) : 'Restamos ' + b) + ' a los dos miembros: $' + a + 'x=' + (c - b) + '$; dividimos entre ' + a + ': $x=' + x + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(-5, 8), a = r.int(4, 9), c = r.int(1, a - 1), b = r.int(-10, 10);
      const d = (a - c) * x + b;
      return {
        enunciado: 'Resuelve $' + a + 'x' + (b < 0 ? '-' + (-b) : '+' + b) + '=' + c + 'x' + (d < 0 ? '-' + (-d) : '+' + d) + '$.',
        respuesta: x,
        explicacion: 'Restamos $' + c + 'x$ y ' + (b < 0 ? 'sumamos ' + (-b) : 'restamos ' + b) + ': $' + (a - c) + 'x=' + (d - b) + '$, luego $x=' + x + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Al quitar el paréntesis en $5-2(x+3)$ se obtiene:',
    opciones: ['$-2x-1$', '$-2x+11$', '$3x+9$', '$-2x+3$'],
    correcta: 0,
    explicacion: '$-2(x+3)=-2x-6$ (el $-2$ multiplica también al 3). Luego $5-2x-6=-2x-1$. «$3x+9$» resta $5-2$ antes de multiplicar, lo que viola la jerarquía.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuántas soluciones tiene $3(x+2)=3x+5$?',
    opciones: ['Ninguna', 'Una', 'Infinitas', 'Dos'],
    correcta: 0, mezclar: false,
    explicacion: '$3x+6=3x+5$ lleva a $6=5$, que es falso para cualquier $x$. Las dos rectas $y=3x+6$ e $y=3x+5$ son paralelas.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'Resuelve $\\dfrac{x}{3}+\\dfrac{x}{5}=16$.',
    respuesta: 30,
    explicacion: 'Multiplicamos por el mcm, 15: $5x+3x=240$, $8x=240$, $x=30$. Comprobación: $10+6=16$ ✓.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Partiendo de $6x=18$, ¿qué operaciones producen una ecuación equivalente (con la misma solución)?',
    opciones: ['Dividir los dos miembros entre 6', 'Restar 6 a los dos miembros', 'Multiplicar solo el miembro izquierdo por 2', 'Multiplicar los dos miembros por 0'],
    correctas: [0, 1],
    explicacion: 'Dividir entre 6 o restar 6 a los dos lados mantiene la solución $x=3$. Operar sobre un solo lado rompe la igualdad, y multiplicar por 0 da $0=0$, que pierde la información.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const n = r.int(5, 40), k = r.pick([3, 4, 5]);
      let s = 0; for (let i = 0; i < k; i++) s += n + i;
      return {
        enunciado: k + ' números enteros consecutivos suman ' + s + '. ¿Cuál es el menor?',
        respuesta: n,
        explicacion: 'Con $n$ el menor: $' + k + 'n+' + (k * (k - 1) / 2) + '=' + s + '$, luego $n=' + n + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'h', tolerancia: 0.005,
    generar: function (r) {
      const v1 = r.pick([60, 70, 80, 90]), v2 = r.pick([40, 50, 100, 110]), t = r.pick([0.5, 1, 1.5, 2, 2.5]);
      const D = (v1 + v2) * t;
      return {
        enunciado: 'Dos coches parten a la vez, uno hacia el otro, desde dos puntos separados ' + D + ' km, a ' + v1 + ' km/h y ' + v2 + ' km/h. ¿Cuántas horas tardan en cruzarse?',
        respuesta: t,
        explicacion: 'Se cruzan cuando $' + v1 + 't=' + D + '-' + v2 + 't$, es decir, $' + (v1 + v2) + 't=' + D + '$ y $t=' + t + '$ h.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'años', tolerancia: 0.001,
    enunciado: 'Un padre tiene 40 años y su hija 10. ¿Dentro de cuántos años la edad del padre será el doble de la de la hija?',
    respuesta: 20,
    explicacion: 'Dentro de $x$ años: $40+x=2(10+x)$, es decir, $40+x=20+2x$, de donde $x=20$. Comprobación: 60 y 30 ✓.'
  }
]);
