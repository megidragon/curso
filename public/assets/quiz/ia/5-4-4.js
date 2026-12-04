Quiz.registrar('ia-5.4.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es la generación por procedimientos en un videojuego?',
    opciones: ['Crear contenido (niveles, mapas, objetos) con un algoritmo en lugar de a mano', 'Programar la física del juego', 'Entrenar a un agente para que juegue', 'Comprimir los gráficos'], correcta: 0,
    explicacion: 'Es generar contenido con algoritmos; una misma semilla reproduce el mismo contenido.' },
  { tipo: 'opcion', enunciado: 'En la regla de la mayoría de la clase, ¿cuándo pasa una casilla a ser muro?',
    opciones: ['Cuando hay 5 muros o más en su bloque de 3 × 3, ella incluida', 'Cuando tiene algún muro vecino', 'Cuando está en el borde', 'Al azar, con probabilidad 0.45'], correcta: 0,
    explicacion: 'Se cuentan los 9 valores del bloque; 5 o más da muro. El 0.45 es el relleno inicial, no la regla.' },
  { tipo: 'vf', enunciado: 'Si la heurística de A* nunca sobrestima el coste real, el camino que devuelve es el más corto.', correcta: true,
    explicacion: 'Es la condición de heurística admisible. La distancia Manhattan lo es en una cuadrícula con movimientos en cuatro direcciones.' },
  { tipo: 'vf', enunciado: 'Generar y comprobar permite elegir la dificultad exacta de cada nivel.', correcta: false,
    explicacion: 'Garantiza que el nivel es válido, pero la dificultad sale la que sale (39 a 67 pasos en el bloque 3). Para elegirla hace falta búsqueda, como la evolución.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const obj = r.int(30, 60), L = r.int(22, 70);
      return { enunciado: 'Buscas un camino de ' + obj + ' pasos y un nivel tiene uno de ' + L + '. ¿Cuál es su aptitud $-|L - L^*|$?', respuesta: -Math.abs(L - obj) === 0 ? 0 : -Math.abs(L - obj),
        explicacion: '$-|' + L + ' - ' + obj + '| = ' + (-Math.abs(L - obj)) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const a = [r.int(0, 19), r.int(0, 19)], b = [r.int(0, 19), r.int(0, 19)], h = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
      return { enunciado: '¿Cuál es la distancia Manhattan entre las casillas $(' + a.join(', ') + ')$ y $(' + b.join(', ') + ')$?', respuesta: h,
        explicacion: '$|' + a[0] + ' - ' + b[0] + '| + |' + a[1] + ' - ' + b[1] + '| = ' + h + '$.' };
    } },
  { tipo: 'numerica', enunciado: '¿Cuál es el camino más corto posible, en pasos, entre dos esquinas opuestas de un nivel de 12 × 12 sin muros (movimientos en cuatro direcciones)?', respuesta: 22, tolerancia: 0.0001,
    explicacion: '11 pasos hacia abajo y 11 hacia la derecha: 22.' },
  { tipo: 'multiple', enunciado: 'Marca las piezas del algoritmo genético que evoluciona niveles en el bloque 4.',
    opciones: ['Selección por torneo de 3', 'Cruce de un punto', 'Mutación que cambia casillas con probabilidad 0.02', 'Descenso de gradiente sobre las casillas'], correctas: [0, 1, 2],
    explicacion: 'No hay gradientes: la aptitud se calcula con A*, que no es derivable. Hay torneo, cruce, mutación y elitismo.' },
  { tipo: 'opcion', enunciado: '¿Qué información usa la neuroevolución del bloque 6 de cada episodio de CartPole?',
    opciones: ['Solo la puntuación total del episodio', 'La recompensa de cada paso y la acción tomada', 'El gradiente de la red', 'Las imágenes del entorno'], correcta: 0,
    explicacion: 'La aptitud es la media de las puntuaciones totales. El aprendizaje por refuerzo, en cambio, aprovecha cada paso.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, ¿cuántas de las 200 mazmorras tenían solución?',
    opciones: ['47', '200', '0', '153'], correcta: 0,
    explicacion: 'Solo 47: con un 45 % de muros iniciales las cuevas suelen quedar separadas. Por eso hace falta comprobar.' },
  { tipo: 'vf', enunciado: 'En el bloque 5, la evolución consiguió exactamente el camino de 60 pasos buscado.', correcta: false,
    explicacion: 'Se quedó en 52 tras 60 generaciones: los caminos largos exigen pasillos muy precisos que la mutación casilla a casilla tarda en construir.' },
  { tipo: 'opcion', enunciado: 'Según los autores de la taxonomía citada, ¿qué caracteriza a la generación basada en búsqueda?',
    opciones: ['Un algoritmo de búsqueda, casi siempre evolutivo, mejora candidatos según una función de evaluación', 'Se genera una sola vez con operaciones que nunca producen nada roto', 'Se copian niveles hechos a mano', 'Se genera al azar sin comprobar nada'], correcta: 0,
    explicacion: 'La segunda opción describe la generación constructiva; la búsqueda evalúa y mejora una población.' }
]);
