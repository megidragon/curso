/* Banco de preguntas — 0.3.2 Ecuaciones de segundo grado */
Quiz.registrar('0.3.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la ecuación $2x^2-7x+3=0$, ¿cuáles son los coeficientes?',
    opciones: ['$a=2,\\ b=-7,\\ c=3$', '$a=2,\\ b=7,\\ c=3$', '$a=-7,\\ b=2,\\ c=3$', '$a=2,\\ b=-7,\\ c=-3$'],
    correcta: 0,
    explicacion: '$a$ acompaña a $x^2$, $b$ a $x$ y $c$ es el número suelto, siempre con su signo: $a=2$, $b=-7$, $c=3$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const p = r.int(1, 6), q = r.int(-6, -1);
      const b = -(p + q), c = p * q;
      const sb = b === 0 ? '' : (b > 0 ? '+' + (b === 1 ? '' : b) + 'x' : (b === -1 ? '-' : b) + 'x');
      return {
        enunciado: 'Resuelve $x^2' + sb + (c >= 0 ? '+' + c : c) + '=0$. Escribe la solución positiva.',
        respuesta: p,
        explicacion: 'Dos números con producto ' + c + ' y suma ' + (-b) + ': $' + p + '$ y $' + q + '$. Así $(x-' + p + ')(x' + (q < 0 ? '+' + (-q) : '-' + q) + ')=0$ y las soluciones son $' + p + '$ y $' + q + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(-6, 6), c = r.int(-5, 5);
      const D = b * b - 4 * a * c;
      return {
        enunciado: 'Calcula el discriminante de $' + a + 'x^2' + (b >= 0 ? '+' + b : b) + 'x' + (c >= 0 ? '+' + c : c) + '=0$.',
        respuesta: D, tolAbs: 0.001,
        explicacion: '$\\Delta=b^2-4ac=(' + b + ')^2-4\\cdot' + a + '\\cdot(' + c + ')=' + (b * b) + (-4 * a * c >= 0 ? '+' : '') + (-4 * a * c) + '=' + D + '$. ' + (D > 0 ? 'Positivo: dos soluciones.' : D === 0 ? 'Cero: una solución doble.' : 'Negativo: sin solución real.')
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La ecuación $x^2=16$ tiene una única solución, $x=4$.',
    correcta: false,
    explicacion: 'También $(-4)^2=16$. Las soluciones son $x=\\pm4$. Olvidar la negativa es un error muy frecuente.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Si el discriminante de una ecuación de segundo grado es negativo, la parábola $y=ax^2+bx+c$…',
    opciones: ['no corta el eje horizontal', 'corta el eje horizontal en dos puntos', 'toca el eje horizontal en un solo punto', 'es una recta'],
    correcta: 0,
    explicacion: 'Con $\\Delta\\lt0$ no hay solución real de $ax^2+bx+c=0$, es decir, ningún punto de la parábola tiene altura 0: queda toda por encima o toda por debajo del eje.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$-3^2=9$.',
    correcta: false,
    explicacion: 'Sin paréntesis, el cuadrado afecta solo al 3: $-3^2=-(3\\cdot3)=-9$. En cambio $(-3)^2=9$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles son soluciones de $x^2-3x=0$? (Marca todas.)',
    opciones: ['$x=0$', '$x=3$', '$x=-3$', '$x=1$'],
    correctas: [0, 1],
    explicacion: 'Factor común: $x(x-3)=0$, luego $x=0$ o $x=3$. Si hubieras dividido entre $x$ habrías perdido $x=0$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: '¿En qué valor de $x$ está el vértice de la parábola $y=2x^2-8x+1$?',
    respuesta: 2,
    explicacion: '$x_v=-b/(2a)=-(-8)/(2\\cdot2)=8/4=2$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01, unidad: 's',
    generar: function (r) {
      const v0 = r.pick([9.8, 14.7, 19.6, 24.5]);
      return {
        enunciado: 'Lanzas una pelota hacia arriba desde el suelo a $' + v0 + '\\ \\mathrm{m/s}$. Su altura es $h=' + v0 + 't-4.9t^2$. ¿Cuánto tarda en volver al suelo?',
        respuesta: v0 / 4.9,
        explicacion: '$h=0$: $t(' + v0 + '-4.9t)=0$, así que $t=0$ (el lanzamiento) o $t=' + v0 + '/4.9=' + (v0 / 4.9).toFixed(2) + '$ s.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un rectángulo de área $15\\ \\mathrm{m^2}$ tiene un lado 2 m más largo que el otro. Al plantear $x(x+2)=15$ obtienes $x=3$ y $x=-5$. ¿Qué mide el lado corto?',
    opciones: ['3 m', '5 m', '$-5$ m', 'No se puede saber'],
    correcta: 0,
    explicacion: 'Una longitud no puede ser negativa, así que se descarta $x=-5$. El lado corto mide 3 m y el largo 5 m ($3\\cdot5=15$ ✓).'
  }
]);
