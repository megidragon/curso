/* Banco de preguntas de ia-4.2.3 · NEAT (II): especies y práctica con neat-python */
Quiz.registrar('ia-4.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué protege NEAT las estructuras nuevas con especies?',
    opciones: ['Porque al añadir un nodo o una conexión la aptitud suele bajar al principio', 'Porque las redes grandes son siempre mejores', 'Porque así la evolución va más rápido en cualquier problema', 'Porque el cruce no funciona sin especies'], correcta: 0,
    explicacion: 'Una estructura recién añadida todavía no tiene los pesos ajustados; sin protección desaparecería antes de poder mejorar.' },
  { tipo: 'multiple', enunciado: '¿Qué entra en la distancia de compatibilidad del artículo de NEAT?',
    opciones: ['El número de genes de exceso', 'El número de genes disjuntos', 'La diferencia media de peso de los genes coincidentes', 'La aptitud de los dos genomas', 'El número de especies'], correctas: [0, 1, 2],
    explicacion: '$\\delta = c_1 E/N + c_2 D/N + c_3 \\overline{W}$. La aptitud no interviene.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const E = r.int(0, 3), D = r.int(0, 4), W = r.int(1, 10) / 4;
      const d = E + D + 0.4 * W;
      return { enunciado: 'Con $c_1 = c_2 = 1$, $c_3 = 0.4$ y $N = 1$: $E = ' + E + '$, $D = ' + D + '$, $\\overline{W} = ' + W + '$. ¿Cuánto vale $\\delta$?', respuesta: Math.round(d * 1000) / 1000,
        explicacion: '$' + E + ' + ' + D + ' + 0.4 \\cdot ' + W + ' = ' + (Math.round(d * 1000) / 1000) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const nA = r.int(10, 40), nB = r.int(10, 40), fA = r.int(10, 30) / 10, fB = r.int(10, 30) / 10, P = 100;
      const h = P * fB / (fA + fB);
      return { enunciado: 'Población de 100. Especie A: ' + nA + ' genomas de aptitud media ' + fA + '. Especie B: ' + nB + ' genomas de aptitud media ' + fB + '. Con la aptitud compartida del artículo, ¿cuántos hijos recibe B (sin redondear)?', respuesta: Math.round(h * 100) / 100,
        explicacion: 'La suma de ajustadas de cada especie es su media: $100 \\cdot ' + fB + '/(' + fA + ' + ' + fB + ') \\approx ' + h.toFixed(2) + '$. El tamaño no cuenta.' };
    } },
  { tipo: 'vf', enunciado: 'Con aptitud compartida, una especie con el doble de miembros recibe el doble de hijos si sus redes son igual de buenas.', correcta: false,
    explicacion: 'Cada genoma divide su aptitud entre el tamaño de su especie: dos especies igual de buenas reciben los mismos hijos.' },
  { tipo: 'opcion', enunciado: 'En el artículo, ¿a qué especie va un genoma nuevo?',
    opciones: ['A la primera cuyo representante esté a menos del umbral', 'A la de representante más cercano siempre', 'A la especie de su padre', 'A una especie al azar'], correcta: 0,
    explicacion: 'Primera especie compatible; si no hay ninguna, funda una nueva. <code>neat-python</code> elige en cambio la más cercana entre las compatibles.' },
  { tipo: 'vf', enunciado: 'En neat-python 2.0.0, la distancia entre genomas distingue genes de exceso y disjuntos con coeficientes distintos.', correcta: false,
    explicacion: 'Los cuenta juntos con <code>compatibility_disjoint_coefficient</code>. El parámetro de exceso que describe la documentación más reciente no lo usa la 2.0.0 (bloque 11).' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>survival_threshold = 0.2</code>?',
    opciones: ['Solo el 20 % mejor de cada especie puede tener hijos', 'Sobrevive el 20 % de las especies', 'Muta el 20 % de los pesos', 'Para la evolución con aptitud 0.2'], correcta: 0,
    explicacion: 'Es la fracción de cada especie que puede reproducirse.' },
  { tipo: 'opcion', enunciado: 'En el bloque 6, todas las redes ganadoras del XOR tienen al menos una neurona oculta. ¿Por qué?',
    opciones: ['Porque el XOR no se puede calcular sin ella, y NEAT la añadió', 'Porque la configuración empieza con una', 'Porque la biblioteca la pone siempre', 'Por casualidad'], correcta: 0,
    explicacion: 'Empiezan con <code>num_hidden = 0</code>; las neuronas ocultas las añadió la evolución.' },
  { tipo: 'opcion', enunciado: '¿Qué pasa si reutilizas en una segunda ejecución el mismo objeto <code>Config</code> con la misma semilla?',
    opciones: ['Puede salir otra ejecución distinta, porque el objeto guarda contadores internos', 'Sale exactamente lo mismo', 'Da un error', 'Se borra la población anterior del disco'], correcta: 0,
    explicacion: 'En el bloque 6, la semilla 0 dio 98 generaciones con una configuración nueva y 68 reutilizando la del bloque 2.' },
  { tipo: 'numerica', enunciado: 'Aptitudes de la población entre 2.0 y 4.0. Con la fórmula de neat-python, ¿cuál es la aptitud ajustada de una especie con media 3.0?', respuesta: 0.5, tolerancia: 0.001,
    explicacion: '$(3.0 - 2.0)/\\max(1, 2.0) = 0.5$.' },
  { tipo: 'opcion', enunciado: 'En neat-python, ¿qué claves tienen las dos entradas de una red con <code>num_inputs = 2</code>?',
    opciones: ['−1 y −2', '0 y 1', '1 y 2', '2 y 3'], correcta: 0,
    explicacion: 'Las entradas llevan números negativos y las salidas empiezan en 0 (bloque 1).' }
]);
