/* Banco de preguntas — 0.2.1 Lenguaje algebraico y polinomios */
Quiz.registrar('0.2.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuánto vale $3x$ cuando $x=4$?',
    opciones: ['$12$', '$34$', '$7$', '$43$'],
    correcta: 0,
    explicacion: '$3x$ significa $3\\cdot x$, así que vale $3\\cdot4=12$. Escribir «34» es olvidar el signo de multiplicar invisible; «7» es sumar en lugar de multiplicar.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$x+x=x^2$.',
    correcta: false,
    explicacion: 'Dos cajas iguales sumadas son el doble: $x+x=2x$. En cambio $x\\cdot x=x^2$. Con $x=3$: $3+3=6$ pero $3^2=9$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: '$-3^2=-9$.',
    correcta: true,
    explicacion: 'La potencia se calcula antes que el signo: $-3^2=-(3\\cdot3)=-9$. Solo $(-3)^2$ vale $9$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(-6, 6), c = r.int(-9, 9), x = r.pick([-3, -2, -1, 2, 3]);
      const v = a * x * x + b * x + c;
      const tex = a + 'x^2' + (b < 0 ? '-' + (-b) : '+' + b) + 'x' + (c < 0 ? '-' + (-c) : '+' + c);
      return {
        enunciado: 'Calcula el valor numérico de $' + tex + '$ cuando $x=' + x + '$.',
        respuesta: v,
        explicacion: 'Sustituye con paréntesis: $' + a + '(' + x + ')^2' + (b < 0 ? '-' + (-b) : '+' + b) + '(' + x + ')' + (c < 0 ? '-' + (-c) : '+' + c) + '=' + (a * x * x) + (b * x < 0 ? '' : '+') + (b * x) + (c < 0 ? '' : '+') + c + '=' + v + '$. Recuerda que $(' + x + ')^2=' + (x * x) + '$ es positivo.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el grado del polinomio $5x^2-x^4+3x-7$?',
    opciones: ['$4$', '$2$', '$5$', '$-7$'],
    correcta: 0,
    explicacion: 'El grado es el mayor exponente de $x$ que aparece: $x^4$ tiene exponente 4. Ordenado: $-x^4+5x^2+3x-7$.'
  },
  {
    tipo: 'multiple', dificultad: 1,
    enunciado: '¿Cuáles de estos términos son semejantes a $3x^2$?',
    opciones: ['$-7x^2$', '$x^2$', '$3x$', '$3x^3$'],
    correctas: [0, 1],
    explicacion: 'Semejante significa misma parte literal: $x^2$. El coeficiente puede ser cualquiera ($-7$, $1$). $3x$ y $3x^3$ tienen otra potencia de $x$, aunque compartan el 3.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Reduce: $(2x^2+3x-1)-(x^2-5x+4)$.',
    respuesta: 'x^2+8x-5', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: 'El menos cambia todos los signos del segundo paréntesis: $2x^2+3x-1-x^2+5x-4=x^2+8x-5$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Multiplica: $2x(x^2-3x+4)$.',
    respuesta: '2x^3-6x^2+8x', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: 'Propiedad distributiva: $2x\\cdot x^2=2x^3$, $2x\\cdot(-3x)=-6x^2$, $2x\\cdot4=8x$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const p = r.int(1, 6), q = r.int(1, 6) * (r() < 0.5 ? -1 : 1);
      return {
        enunciado: 'Al desarrollar $(x+' + p + ')(x' + (q < 0 ? '-' + (-q) : '+' + q) + ')$ se obtiene $x^2+bx+c$. ¿Cuánto vale $b$?',
        respuesta: p + q,
        explicacion: 'Los dos productos cruzados son $' + q + 'x$ y $' + p + 'x$, que suman $' + (p + q) + 'x$. Así $b=' + p + (q < 0 ? '' : '+') + q + '=' + (p + q) + '$ y $c=' + (p * q) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const m = r.int(2, 6), n = r.int(2, 6);
      return {
        enunciado: 'Al simplificar $x^{' + m + '}\\cdot x^{' + n + '}$ se obtiene $x^k$. ¿Cuánto vale $k$?',
        respuesta: m + n,
        explicacion: 'Se multiplican ' + m + ' factores $x$ y otros ' + n + ', en total ' + (m + n) + ': los exponentes se suman, $k=' + (m + n) + '$ (no se multiplican: ' + (m * n) + ' sería un error).'
      };
    }
  }
]);
