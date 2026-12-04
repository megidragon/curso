Quiz.registrar('ia-5.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace la poda alfa-beta?',
    opciones: ['Deja de explorar ramas que no pueden cambiar la decisión', 'Elige jugadas al azar para ir más rápido', 'Cambia el valor de minimax por uno aproximado', 'Explora solo la primera jugada de cada posición'], correcta: 0,
    explicacion: 'Descarta ramas cuando ya se sabe que no se elegirán; el valor final es exactamente el de minimax.' },
  { tipo: 'vf', enunciado: 'La poda alfa-beta puede dar un valor distinto del de minimax si el orden de las jugadas es malo.', correcta: false,
    explicacion: 'El orden solo cambia cuánto se poda, nunca el valor. El bloque 7 lo comprueba a seis profundidades.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const b = r.int(2, 9), d = r.int(2, 5);
      return { enunciado: 'Un juego tiene ' + b + ' jugadas posibles en cada posición. ¿Cuántas hojas tiene el árbol a profundidad ' + d + '?',
        respuesta: Math.pow(b, d), explicacion: 'Las hojas son $b^d = ' + b + '^{' + d + '} = ' + Math.pow(b, d) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a1 = r.int(4, 9), a2 = r.int(10, 15), b1 = r.int(0, 3), b2 = r.int(5, 20), c1 = r.int(10, 15), c2 = r.int(0, 3);
      const v = Math.max(Math.min(a1, a2), Math.min(b1, b2), Math.min(c1, c2));
      return { enunciado: 'MAX tiene tres jugadas. A lleva a hojas ' + a1 + ' y ' + a2 + '; B a ' + b1 + ' y ' + b2 + '; C a ' + c1 + ' y ' + c2 + '. Recorriendo A, B, C con poda alfa-beta, ¿cuántas hojas se miran?',
        respuesta: 5, explicacion: 'A: se miran las dos ($\\alpha = ' + a1 + '$). B: la primera, ' + b1 + ', es $\\le \\alpha$ y se poda la segunda. C: la primera, ' + c1 + ', es mayor que $\\alpha$, así que hay que mirar también la segunda. Total 5. El valor de la raíz es ' + v + '.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué significa $\\alpha$ en la poda alfa-beta?',
    opciones: ['El mejor valor que MAX ya tiene asegurado', 'El peor valor posible del juego', 'La profundidad máxima', 'El número de hojas miradas'], correcta: 0,
    explicacion: '$\\alpha$ empieza en $-\\infty$ y sube cada vez que MAX encuentra una alternativa mejor.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según la tabla del bloque 7 (profundidad 6, tablero vacío).',
    opciones: ['Minimax visita 137 257 posiciones', 'Alfa-beta con el centro primero visita 1 517', 'Los tres métodos dan el mismo valor', 'Alfa-beta sin ordenar visita menos que con el centro primero'], correctas: [0, 1, 2],
    explicacion: 'Sin ordenar, alfa-beta visita 15 996, más que las 1 517 de la versión ordenada.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve la función de evaluación?',
    opciones: ['Para dar un valor a una posición no terminada cuando se corta la búsqueda', 'Para decidir quién ha ganado', 'Para generar las jugadas legales', 'Para ordenar las fichas en el tablero'], correcta: 0,
    explicacion: 'Cuando se llega a la profundidad máxima sin final, la evaluación estima cómo de buena es la posición.' },
  { tipo: 'numerica', enunciado: 'Con la evaluación de la clase ($p = [0, 1, 5, 50]$), ¿cuánto suma una ventana con tres X y una casilla vacía?', respuesta: 50, tolerancia: 0.001,
    explicacion: 'No tiene fichas de O y tiene $n_X = 3$: suma $p[3] = 50$.' },
  { tipo: 'vf', enunciado: 'Una ventana con dos X y una O suma puntos para X en nuestra función de evaluación.', correcta: false,
    explicacion: 'Tiene fichas de los dos jugadores: ninguno puede completarla, así que no suma nada.' },
  { tipo: 'opcion', enunciado: 'En el código, ¿por qué una victoria vale $10^6 + \\text{prof}$ y no solo $10^6$?',
    opciones: ['Para preferir las victorias que llegan antes', 'Para que la poda sea más rápida', 'Porque la evaluación puede valer más de un millón', 'Para evitar empates'], correcta: 0,
    explicacion: 'Cuanta más profundidad queda, antes se ha ganado; sumarla hace que el programa remate cuanto antes.' },
  { tipo: 'opcion', enunciado: '¿Por qué conviene probar primero las columnas centrales?',
    opciones: ['Suelen ser las mejores, y mirar primero lo mejor hace que alfa-beta pode más', 'Porque las otras son ilegales', 'Porque así cambia el valor de la búsqueda', 'Porque las centrales tienen menos ventanas'], correcta: 0,
    explicacion: 'La casilla central está en más ventanas (7 frente a 3 de la esquina) y una buena jugada primero sube $\\alpha$ enseguida.' },
  { tipo: 'numerica', enunciado: 'En el mejor caso, alfa-beta mira unas $b^{d/2}$ hojas. Con $b = 7$ y $d = 6$, ¿cuántas son?', respuesta: 343, tolerancia: 0.001,
    explicacion: '$7^{6/2} = 7^3 = 343$.' }
]);
