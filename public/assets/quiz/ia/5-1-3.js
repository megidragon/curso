Quiz.registrar('ia-5.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué sustituye MCTS respecto a alfa-beta?',
    opciones: ['La función de evaluación, por partidas jugadas al azar', 'Las reglas del juego, por una red neuronal', 'El árbol, por una tabla', 'El turno de los jugadores'], correcta: 0,
    explicacion: 'MCTS valora posiciones jugando partidas aleatorias hasta el final: solo necesita las reglas.' },
  { tipo: 'opcion', enunciado: '¿En qué orden van las cuatro fases de una iteración de MCTS?',
    opciones: ['Selección, expansión, simulación, retropropagación', 'Expansión, selección, retropropagación, simulación', 'Simulación, selección, expansión, retropropagación', 'Selección, simulación, expansión, retropropagación'], correcta: 0, mezclar: false,
    explicacion: 'Se baja por el árbol (selección), se añade un hijo (expansión), se juega al azar desde él (simulación) y se actualiza el camino (retropropagación).' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.int(5, 20), w = r.int(0, n), N = r.int(n + 10, 200);
      const v = w / n + Math.SQRT2 * Math.sqrt(Math.log(N) / n);
      return { enunciado: 'Calcula UCB1 de un hijo con $w = ' + w + '$ victorias en $n = ' + n + '$ visitas, si el padre tiene $N = ' + N + '$ visitas y $c = \\sqrt{2}$.',
        respuesta: v, explicacion: '$' + w + '/' + n + ' + \\sqrt{2}\\sqrt{\\ln ' + N + '/' + n + '} \\approx ' + (w / n).toFixed(3) + ' + ' + (v - w / n).toFixed(3) + ' = ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.pick([10, 20, 40, 50]), g = r.int(0, n), e = r.int(0, n - g);
      return { enunciado: 'Una jugada se ha simulado ' + n + ' veces: ' + g + ' victorias, ' + e + ' empates y el resto derrotas. Contando el empate como medio punto, ¿cuál es su valor estimado?',
        respuesta: (g + 0.5 * e) / n, explicacion: '$(' + g + ' + 0.5 \\cdot ' + e + ')/' + n + ' = ' + ((g + 0.5 * e) / n).toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Al terminar la búsqueda, MCTS juega el hijo de la raíz con más visitas.', correcta: true,
    explicacion: 'Es el que más confianza ha acumulado; una tasa alta con pocas visitas puede ser suerte.' },
  { tipo: 'vf', enunciado: 'En la fórmula UCB1, el término de exploración crece cuando el hijo recibe más visitas.', correcta: false,
    explicacion: 'Decrece: $n_i$ está dividiendo dentro de la raíz. Crece con las visitas del padre, $N$, para que los hijos olvidados acaben recibiendo alguna.' },
  { tipo: 'numerica', enunciado: 'Con 100 simulaciones el error típico es de unos 0.04. ¿Cuántas simulaciones hacen falta para bajarlo a unos 0.01?', respuesta: 1600, tolerancia: 0.001,
    explicacion: 'Dividir el error entre 4 exige multiplicar $n$ por $4^2 = 16$: $1600$.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el torneo del bloque 8 (6 partidas por presupuesto contra alfa-beta a profundidad 4).',
    opciones: ['Con 50 simulaciones MCTS perdió las 6', 'Con 3200 simulaciones ganó 4', 'Con 800 simulaciones ganó la mitad', 'Con 200 simulaciones ganó todas'], correctas: [0, 1, 2],
    explicacion: 'El marcador fue 0, 1, 3 y 4 victorias de 6 para 50, 200, 800 y 3200 simulaciones.' },
  { tipo: 'opcion', enunciado: '¿Qué ocurre si se pone $c = 0$ en UCB1?',
    opciones: ['Solo se explota: se elige siempre el hijo con mejor tasa y se puede quedar atascado en uno peor', 'Solo se explora: el reparto es uniforme', 'La fórmula divide entre cero', 'MCTS se convierte en alfa-beta'], correcta: 0,
    explicacion: 'Sin premio de exploración, una jugada que tuvo suerte al principio acapara las visitas.' },
  { tipo: 'opcion', enunciado: 'Según la Wikipedia en inglés, ¿quiénes introdujeron la fórmula UCT?',
    opciones: ['Levente Kocsis y Csaba Szepesvári', 'John von Neumann y Oskar Morgenstern', 'Peter Hart, Nils Nilsson y Bertram Raphael', 'Donald Knuth y Ronald Moore'], correcta: 0,
    explicacion: 'Kocsis y Szepesvári la presentaron en «Bandit based Monte-Carlo Planning» (ECML 2006), a partir de UCB1.' },
  { tipo: 'opcion', enunciado: 'En el código, ¿por qué los estados son tuplas y <code>jugar</code> devuelve uno nuevo?',
    opciones: ['Para que cada nodo del árbol guarde su propia posición sin que otra jugada la modifique', 'Porque las tuplas son más rápidas de dibujar', 'Porque las listas no admiten números negativos', 'Para poder usar <code>input()</code>'], correcta: 0,
    explicacion: 'El árbol guarda muchas posiciones a la vez; si compartieran la misma lista, una jugada las cambiaría todas.' }
]);
