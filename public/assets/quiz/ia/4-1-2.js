Quiz.registrar('ia-4.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué distingue a un algoritmo genético del algoritmo de un solo padre de ia-4.1.1?',
    opciones: ['El cruce: los hijos mezclan los genes de dos padres', 'Que no usa función de aptitud', 'Que calcula derivadas', 'Que no tiene mutación'], correcta: 0,
    explicacion: 'Mantiene una población entera y los hijos combinan genes de dos padres; la mutación y la selección siguen estando.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const N = r.pick([4, 5, 10, 20]), k = r.int(2, 4);
      const p = 1 - Math.pow(1 - 1 / N, k);
      return { enunciado: 'Población de ' + N + ' individuos y torneo de tamaño $k = ' + k + '$ con reemplazo. ¿Qué probabilidad tiene el mejor de ganar un torneo? (Da al menos tres decimales.)',
        respuesta: p, explicacion: '$1 - (1 - 1/' + N + ')^{' + k + '} = ' + p.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const f = [r.int(1, 9), r.int(1, 9), r.int(1, 9), r.int(1, 9)];
      const s = f[0] + f[1] + f[2] + f[3];
      return { enunciado: 'Aptitudes de cuatro individuos: ' + f.join(', ') + '. En la selección por ruleta, ¿qué probabilidad tiene el primero? (Da al menos tres decimales.)',
        respuesta: f[0] / s, explicacion: '$p_1 = ' + f[0] + '/' + s + ' = ' + (f[0] / s).toFixed(4) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Padres <code>[1 1 1 1 1]</code> y <code>[0 0 0 0 0]</code>, cruce de un punto con corte $c = 2$. ¿Qué hijo sale?',
    opciones: ['<code>[1 1 0 0 0]</code>', '<code>[0 0 1 1 1]</code>', '<code>[1 0 1 0 1]</code>', '<code>[1 1 1 0 0]</code>'], correcta: 0,
    explicacion: 'Los dos primeros genes del primer padre y el resto del segundo.' },
  { tipo: 'vf', enunciado: 'El elitismo garantiza que la mejor aptitud de la población no baja de una generación a otra.', correcta: true,
    explicacion: 'El mejor pasa tal cual, así que la generación siguiente tiene al menos su aptitud. El bloque 3 lo muestra: los tres hijos de la generación 1 fueron peores, y la élite mantuvo el 14.' },
  { tipo: 'opcion', enunciado: '¿Por qué no sirve el cruce de un punto para rutas del viajante?',
    opciones: ['Porque el hijo puede repetir ciudades y saltarse otras', 'Porque es demasiado lento', 'Porque las rutas no tienen aptitud', 'Porque solo funciona con números reales'], correcta: 0,
    explicacion: 'Una ruta es una permutación. Mezclar el principio de una con el final de otra rompe esa propiedad (bloque 11). Se usa el cruce de orden.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.int(4, 9);
      let f = 1; for (let i = 2; i <= n - 1; i++) f *= i;
      return { enunciado: '¿Cuántas rutas distintas hay con ' + n + ' ciudades (sin contar el sentido ni la ciudad de salida)?',
        respuesta: f / 2, explicacion: '$(' + n + '-1)!/2 = ' + f + '/2 = ' + (f / 2) + '$.' };
    } },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según el bloque 8 (mochila de 20 objetos, unas 5 000 evaluaciones).',
    opciones: ['Sin mutación, el genético casi nunca llegó al óptimo', 'Con mutación 0.05 llegó al óptimo en las 10 ejecuciones', 'Con mutación 0.2 y población 50 no llegó ninguna vez', 'Cuanta más mutación, siempre mejor'], correctas: [0, 1, 2],
    explicacion: 'Sin mutación se estanca (convergencia prematura); con 0.05 llega siempre; con 0.2 se destruye lo conseguido.' },
  { tipo: 'opcion', enunciado: '¿Qué pieza del algoritmo es la única que puede introducir un gen que nadie en la población tiene?',
    opciones: ['La mutación', 'El cruce', 'La selección', 'El elitismo'], correcta: 0,
    explicacion: 'El cruce solo recoloca genes existentes y la selección solo elige; la mutación crea valores nuevos.' },
  { tipo: 'vf', enunciado: 'En la mochila de 20 objetos, el genético encontró el mismo valor que la fuerza bruta (234).', correcta: true,
    explicacion: 'Bloque 6: llegó a 234 en la generación 27, con 5 050 evaluaciones frente a 1 048 576.' },
  { tipo: 'opcion', enunciado: '¿Qué es la convergencia prematura?',
    opciones: ['Que la población se vuelve casi idéntica antes de encontrar una buena solución', 'Que el genético encuentra el óptimo en la primera generación', 'Que la aptitud crece demasiado rápido', 'Que el programa termina con un error'], correcta: 0,
    explicacion: 'Al perder diversidad, la población deja de explorar y se queda donde esté, a menudo en un óptimo local.' },
  { tipo: 'opcion', enunciado: 'Aptitudes 1000, 1001, 1002 y 1010. ¿Qué selección distingue mejor al mejor individuo?',
    opciones: ['El torneo, porque solo compara quién es mejor', 'La ruleta, porque usa los valores exactos', 'Las dos igual', 'Ninguna: hay que usar fuerza bruta'], correcta: 0,
    explicacion: 'En la ruleta, el mejor tiene $1010/4013 \\approx 0.25$, casi lo mismo que los demás. El torneo no depende de la escala.' }
]);
