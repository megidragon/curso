/* Banco de preguntas — 0.2.2 Productos notables y factorización */
Quiz.registrar('0.2.2', [
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualesquiera números $a$ y $b$ se cumple $(a+b)^2=a^2+b^2$.',
    correcta: false,
    explicacion: 'Falta el doble producto: $(a+b)^2=a^2+2ab+b^2$. Con $a=3$, $b=4$: $49\\neq25$. Solo coincide si $a$ o $b$ valen 0.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es el desarrollo de $(x-6)^2$?',
    opciones: ['$x^2-12x+36$', '$x^2-36$', '$x^2+36$', '$x^2-6x+36$'],
    correcta: 0,
    explicacion: 'Cuadrado de una diferencia: $x^2-2\\cdot6\\cdot x+6^2=x^2-12x+36$. El último término siempre es positivo y el del medio es el <em>doble</em> producto.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la factorización de $x^2-81$?',
    opciones: ['$(x+9)(x-9)$', '$(x-9)^2$', '$(x+9)^2$', 'No se puede factorizar'],
    correcta: 0, mezclar: false,
    explicacion: 'Diferencia de cuadrados: $x^2-9^2=(x+9)(x-9)$. Comprobación: $x^2-9x+9x-81=x^2-81$.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.0001,
    generar: function (r) {
      const n = r.pick([20, 30, 40, 50, 60, 70]), d = r.int(1, 4);
      return {
        enunciado: 'Calcula $' + (n - d) + '\\cdot' + (n + d) + '$ (pista: suma por diferencia).',
        respuesta: n * n - d * d,
        explicacion: '$(' + n + '-' + d + ')(' + n + '+' + d + ')=' + n + '^2-' + d + '^2=' + (n * n) + '-' + (d * d) + '=' + (n * n - d * d) + '$.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 1,
    enunciado: 'Desarrolla $(3x+2)^2$.',
    respuesta: '9x^2+12x+4', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: '$(3x)^2+2\\cdot3x\\cdot2+2^2=9x^2+12x+4$. Recuerda elevar también el 3: $(3x)^2=9x^2$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.0001,
    generar: function (r) {
      const p = r.int(1, 7), q = -r.int(1, 7);
      const b = p + q, c = p * q;
      return {
        enunciado: 'El trinomio $x^2' + (b < 0 ? '-' + (-b) : (b === 0 ? '' : '+' + b)) + (b === 0 ? '' : 'x') + (c < 0 ? '-' + (-c) : '+' + c) + '$ se factoriza como $(x+p)(x+q)$ con $p>0>q$. ¿Cuánto vale $p$?',
        respuesta: p,
        explicacion: 'Buscamos dos números de producto $' + c + '$ y suma $' + b + '$: son $' + p + '$ y $' + q + '$. Así $(x+' + p + ')(x' + q + ')$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos trinomios son cuadrados perfectos?',
    opciones: ['$x^2+10x+25$', '$x^2-4x+4$', '$x^2+5x+9$', '$x^2+4x-4$'],
    correctas: [0, 1],
    explicacion: '$x^2+10x+25=(x+5)^2$ y $x^2-4x+4=(x-2)^2$. En $x^2+5x+9$ el término del medio debería ser $6x$; en $x^2+4x-4$ el último es negativo y no puede ser un cuadrado.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Saca factor común: $8x^3-12x^2=4x^2\\cdot(\\ldots)$. Escribe lo que va dentro del paréntesis.',
    respuesta: '2x-3', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: '$8x^3/(4x^2)=2x$ y $-12x^2/(4x^2)=-3$. Luego $8x^3-12x^2=4x^2(2x-3)$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: '$x^2+16$ se factoriza como $(x+4)(x-4)$.',
    correcta: false,
    explicacion: '$(x+4)(x-4)=x^2-16$, con signo menos. Una suma de cuadrados $x^2+16$ no se factoriza con números reales.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.0001,
    generar: function (r) {
      const n = r.pick([100, 200, 1000]), d = r.int(1, 9);
      return {
        enunciado: 'Calcula $' + (n + d) + '^2$ usando el cuadrado de una suma.',
        respuesta: (n + d) * (n + d),
        explicacion: '$(' + n + '+' + d + ')^2=' + (n * n) + '+' + (2 * n * d) + '+' + (d * d) + '=' + ((n + d) * (n + d)) + '$.'
      };
    }
  }
]);
