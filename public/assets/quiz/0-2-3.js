/* Banco de preguntas — 0.2.3 Fracciones algebraicas y despejes */
Quiz.registrar('0.2.3', [
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$\\dfrac{x+3}{3}=x$ para todo $x$.',
    correcta: false,
    explicacion: 'El 3 del numerador está sumando, no multiplicando: no se puede tachar. Con $x=1$: $4/3\\neq1$. Solo se cancelan factores.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Para qué valor de $x$ no está definida $\\dfrac{2x+1}{x-4}$?',
    opciones: ['$x=4$', '$x=-4$', '$x=-\\tfrac12$', '$x=0$'],
    correcta: 0,
    explicacion: 'El denominador $x-4$ se anula en $x=4$, y no se puede dividir entre cero. En $x=-\\tfrac12$ se anula el numerador, lo cual está permitido (la fracción vale 0).'
  },
  {
    tipo: 'expresion', dificultad: 1,
    enunciado: 'Simplifica $\\dfrac{x^2-16}{x-4}$.',
    respuesta: 'x+4', variables: ['x'], dominio: { x: [0, 3] },
    explicacion: '$x^2-16=(x+4)(x-4)$; se cancela $(x-4)$ y queda $x+4$ (con $x\\neq4$).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$\\dfrac1a+\\dfrac1b=\\dfrac{1}{a+b}$.',
    correcta: false,
    explicacion: 'Con $a=b=1$: $1+1=2$ pero $1/2$. Lo correcto es $\\dfrac1a+\\dfrac1b=\\dfrac{a+b}{ab}$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula y simplifica $\\dfrac{3}{x}+\\dfrac{2}{x^2}$.',
    respuesta: '(3x+2)/x^2', variables: ['x'], dominio: { x: [0.5, 3] },
    explicacion: 'Denominador común $x^2$: $\\dfrac{3x}{x^2}+\\dfrac{2}{x^2}=\\dfrac{3x+2}{x^2}$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Al despejar $t$ en $d=v\\,t$ se obtiene:',
    opciones: ['$t=\\dfrac{d}{v}$', '$t=d\\,v$', '$t=\\dfrac{v}{d}$', '$t=d-v$'],
    correcta: 0,
    explicacion: '$t$ está multiplicada por $v$: dividimos los dos lados entre $v$. Comprobación: 120 km a 80 km/h, $120/80=1.5$ h.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'm/s²', tolerancia: 0.005,
    generar: function (r) {
      const m = r.pick([2, 4, 5, 8, 10, 20]), a = r.pick([0.5, 1.5, 2, 2.5, 3, 4]);
      const F = m * a;
      return {
        enunciado: 'La segunda ley de Newton dice $F=m\\,a$ (fuerza = masa × aceleración). Si una fuerza de $' + F + '$ N actúa sobre una masa de $' + m + '$ kg, ¿qué aceleración produce?',
        respuesta: a,
        explicacion: 'Despejamos $a=F/m=' + F + '/' + m + '=' + a + '$ m/s². Comprobación: $' + m + '\\cdot' + a + '=' + F + '$ ✓.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '°F', tolerancia: 0.002,
    generar: function (r) {
      const C = r.pick([-10, 0, 15, 20, 25, 30, 37, 40, 100]);
      const F = 9 * C / 5 + 32;
      return {
        enunciado: 'Despejando $F$ en $C=\\dfrac{5(F-32)}{9}$ se obtiene $F=\\dfrac{9C}{5}+32$. ¿Cuántos grados Fahrenheit son $' + C + '$ °C?',
        respuesta: F,
        explicacion: '$F=\\dfrac{9\\cdot(' + C + ')}{5}+32=' + (9 * C / 5) + '+32=' + F + '$ °F.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'Ω', tolerancia: 0.005,
    generar: function (r) {
      const r1 = r.pick([4, 6, 10, 12, 20]), r2 = r.pick([4, 5, 12, 15, 30]);
      return {
        enunciado: 'Dos resistencias de $' + r1 + '$ Ω y $' + r2 + '$ Ω en paralelo cumplen $\\dfrac1R=\\dfrac1{R_1}+\\dfrac1{R_2}$. ¿Cuánto vale $R$?',
        respuesta: r1 * r2 / (r1 + r2),
        explicacion: 'Sumando las fracciones, $R=\\dfrac{R_1R_2}{R_1+R_2}=\\dfrac{' + (r1 * r2) + '}{' + (r1 + r2) + '}\\approx' + (r1 * r2 / (r1 + r2)).toFixed(3) + '$ Ω, menor que la menor de las dos.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Partiendo de $2x+4=10$, ¿cuáles de estos pasos son correctos?',
    opciones: ['$2x=6$', '$x+2=5$', '$x+4=5$', '$2x=14$'],
    correctas: [0, 1],
    explicacion: 'Restar 4 a los dos lados da $2x=6$; dividir <em>todo</em> entre 2 da $x+2=5$. «$x+4=5$» divide solo un término, y «$2x=14$» suma 4 en vez de restarlo. En ambos casos correctos, $x=3$.'
  }
]);
