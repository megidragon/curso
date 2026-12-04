/* Banco de preguntas de la clase ia-4.3.2 · Proyecto (II): evolucionar, visualizar y analizar */
Quiz.registrar('ia-4.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En una curva de aptitud, el mejor está en 105 y la media en 9.6. ¿Qué describe mejor a la población?',
    opciones: ['Un buen conductor rodeado de muchos que chocan pronto', 'Casi todos los coches conducen bien', 'La evolución se ha estancado', 'Todos los coches son iguales'], correcta: 0,
    explicacion: 'Si la media está muy por debajo del mejor, la buena idea existe pero aún no se ha extendido. Cuando la media se acerca al mejor, casi todos la han heredado.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const p = r.int(2, 10) * 10, g = r.int(2, 8) * 10, n = r.int(1, 3);
      return { enunciado: 'Una evolución usa ' + p + ' coches por generación durante ' + g + ' generaciones, y cada coche corre en ' + n + (n === 1 ? ' pista' : ' pistas') + '. ¿Cuántas carreras simula?',
        respuesta: p * g * n, explicacion: 'Población × generaciones × pistas: $' + p + ' \\cdot ' + g + ' \\cdot ' + n + ' = ' + (p * g * n) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(20, 120), b = r.int(20, 120);
      return { enunciado: 'Se entrena en dos pistas con la aptitud del bloque 11 (el peor progreso). Un coche avanza ' + a + ' puntos en la A y ' + b + ' en la B. ¿Cuál es su aptitud?',
        respuesta: Math.min(a, b), explicacion: '$\\min(' + a + ', ' + b + ') = ' + Math.min(a, b) + '$. El mínimo obliga a ir bien en las dos pistas.' };
    } },
  { tipo: 'vf', enunciado: 'Con <code>initial_connection = full_direct</code>, 6 entradas, 2 salidas y ninguna neurona oculta, cada red de NEAT empieza con 12 conexiones.', correcta: true,
    explicacion: 'Cada una de las 6 entradas se conecta con cada una de las 2 salidas: $6 \\cdot 2 = 12$. El bloque 8 lo confirma en la generación 1.' },
  { tipo: 'opcion', enunciado: '¿Por qué, al entrenar en varias pistas, usamos el mínimo de los progresos y no la suma?',
    opciones: ['Para que un coche no pueda compensar una pista mala con otra muy buena', 'Porque el mínimo se calcula más deprisa', 'Porque la suma puede salir negativa', 'Porque neat-python no admite sumas'], correcta: 0,
    explicacion: 'Con la suma, un especialista (115 y 40) gana a un coche regular (70 y 70). Con el mínimo gana el regular, que es lo que buscamos: que conduzca bien en todas.' },
  { tipo: 'opcion', enunciado: 'En neat-python 2.0, ¿qué ocurre si falta <code>pop_size</code> en la configuración?',
    opciones: ['neat.Config lanza una excepción: «Missing parameter: pop_size»', 'Usa 150 individuos por defecto', 'Usa tantos individuos como entradas', 'Funciona, pero sin especies'], correcta: 0,
    explicacion: 'El bloque 14 lo muestra con el mensaje real. La versión 2.0 exige escribir casi todos los parámetros.' },
  { tipo: 'multiple', enunciado: 'Marca lo que ocurrió en las ejecuciones de esta clase.',
    opciones: ['El genético y NEAT llegaron los dos a un progreso de 115 en la pista A', 'Con el umbral de compatibilidad 3.0, NEAT tuvo una sola especie', 'El ganador de pesos fijos entrenado solo en A chocó pronto en la pista C', 'NEAT nunca añadió neuronas ocultas'], correctas: [0, 1, 2],
    explicacion: 'Los dos acabaron en 115. Hubo una sola especie en las 40 generaciones. El ganador de pesos fijos chocó en la C a los 98 pasos. NEAT sí añadió neuronas: su ganador tiene 3 ocultas.' },
  { tipo: 'vf', enunciado: 'La función de activación tanh de neat-python es exactamente la tanh habitual, $\\tanh(z)$.', correcta: false,
    explicacion: 'Según su documentación y su código, es $\\tanh(2.5z)$: más empinada.' },
  { tipo: 'opcion', enunciado: '¿Qué guarda <code>StatisticsReporter</code> en su lista <code>most_fit_genomes</code>?',
    opciones: ['Una copia del mejor genoma de cada generación', 'Todos los genomas de la última generación', 'Solo el ganador final', 'La aptitud media de cada especie'], correcta: 0,
    explicacion: 'En cada generación añade una copia del mejor genoma. Así podemos volver a ver al mejor de la generación 1, de la 10 o de la 40.' },
  { tipo: 'opcion', enunciado: 'Un conductor da vueltas perfectas en su pista de entrenamiento y choca enseguida en otra. ¿Cómo se llama eso?',
    opciones: ['Sobreajuste: ha aprendido esa pista, no a conducir', 'Convergencia prematura', 'Especiación', 'Elitismo'], correcta: 0,
    explicacion: 'Es falta de generalización. El remedio que probamos es entrenar en varias pistas a la vez.' },
  { tipo: 'opcion', enunciado: 'En el bloque 12, al conductor entrenado en A y B le ponemos más hueco a la izquierda. ¿Qué hace su volante?',
    opciones: ['Gira hacia la izquierda, hacia el hueco', 'Gira hacia la derecha, hacia la pared', 'No gira', 'Frena a fondo'], correcta: 0,
    explicacion: 'El giro pasa de −0.97 (hueco a la derecha) a valores positivos cercanos a 1 (hueco a la izquierda): gira hacia donde hay espacio, como el piloto de reglas.' },
  { tipo: 'numerica', enunciado: '¿Cuántos genes tiene la red de pesos fijos 6 → 8 → 2, contando los sesgos?', respuesta: 74, tolerancia: 0.001,
    explicacion: '$6 \\cdot 8 + 8 + 8 \\cdot 2 + 2 = 74$.' }
]);
