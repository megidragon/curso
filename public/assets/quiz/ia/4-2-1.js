/* Banco de preguntas de ia-4.2.1 · Evolucionar los pesos de una red fija */
Quiz.registrar('ia-4.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es el genoma de un individuo cuando se evolucionan los pesos de una red de forma fija?',
    opciones: ['La lista de todos sus pesos y sesgos puestos en fila', 'El número de capas de la red', 'La lista de ejemplos de entrenamiento', 'El gradiente de la pérdida'], correcta: 0,
    explicacion: 'La forma de la red está fija; lo único que cambia son los números. Aplanados en un orden fijo forman el vector de genes.' },
  { tipo: 'numerica', enunciado: '¿Cuántos genes (pesos más sesgos) tiene una red 3-4-2?', respuesta: 26, tolerancia: 0.001,
    explicacion: '$(3 \\cdot 4 + 4) + (4 \\cdot 2 + 2) = 16 + 10 = 26$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(2, 6), b = r.int(2, 9), c = r.int(1, 3);
      return { enunciado: '¿Cuántos genes tiene una red ' + a + '-' + b + '-' + c + ' (pesos y sesgos de las dos capas)?', respuesta: a * b + b + b * c + c,
        explicacion: '$(' + a + ' \\cdot ' + b + ' + ' + b + ') + (' + b + ' \\cdot ' + c + ' + ' + c + ') = ' + (a * b + b + b * c + c) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const p = [r.int(50, 500), r.int(50, 500), r.int(50, 500)];
      const m = (p[0] + p[1] + p[2]) / 3;
      return { enunciado: 'Una red aguanta ' + p.join(', ') + ' pasos en tres episodios de CartPole. ¿Cuál es su aptitud, la media de los tres?', respuesta: m,
        explicacion: '$(' + p.join(' + ') + ')/3 = ' + m.toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Para evolucionar un controlador del CartPole hace falta conocer la acción correcta en cada paso.', correcta: false,
    explicacion: 'Basta con medir el resultado del episodio completo (los pasos aguantados). Esa es la gran ventaja de la neuroevolución en problemas de control.' },
  { tipo: 'vf', enunciado: 'En el bloque 5, todas las semillas resolvieron el XOR con la configuración por defecto.', correcta: false,
    explicacion: 'Solo 4 de 10. Las otras 6 se quedaron en 3.5, un óptimo local.' },
  { tipo: 'opcion', enunciado: 'Una evolución del XOR se queda en aptitud 3.5. ¿Qué significa?',
    opciones: ['La red acierta dos casos y responde 0.5 en los otros dos', 'La red acierta los cuatro casos', 'La red responde 0.5 en todo', 'La red falla los cuatro casos'], correcta: 0,
    explicacion: 'Dos errores de $0.5^2 = 0.25$ suman 0.5, y $4 - 0.5 = 3.5$. Una red que responde 0.5 en todo tendría 3.' },
  { tipo: 'opcion', enunciado: '¿Por qué la acción «empujar a la derecha si la salida es mayor que 0» complica usar descenso de gradiente?',
    opciones: ['Es una función a saltos: su derivada vale 0 en casi todas partes', 'Porque la salida es demasiado grande', 'Porque la red no tiene sesgos', 'Porque Gymnasium no permite derivar'], correcta: 0,
    explicacion: 'Un pequeño cambio de pesos casi nunca cambia la acción, así que el gradiente no da información. La evolución solo necesita evaluar.' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace el algoritmo genético de esta clase en cada generación.',
    opciones: ['Copia sin cambios a los 2 mejores', 'Elige cada padre por torneo de 3', 'Cruza gen a gen a cara o cruz', 'Calcula el gradiente de la aptitud'], correctas: [0, 1, 2],
    explicacion: 'Elitismo, torneo, cruce uniforme y mutación gaussiana. No calcula ningún gradiente.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>env.step(a)</code> en Gymnasium?',
    opciones: ['Observación, recompensa, terminado, truncado e información', 'Solo la nueva observación', 'La acción correcta', 'La aptitud del individuo'], correcta: 0,
    explicacion: 'Cinco valores. El episodio acaba si <code>terminado</code> (el palo cayó) o <code>truncado</code> (500 pasos) es verdadero.' },
  { tipo: 'opcion', enunciado: '¿Por qué conviene llamar a <code>env.reset(seed=s)</code> con semillas fijas al calcular la aptitud?',
    opciones: ['Para que todos los individuos se comparen en los mismos episodios', 'Para que el palo nunca caiga', 'Porque sin semilla da error', 'Para que la red aprenda más rápido por gradiente'], correcta: 0,
    explicacion: 'Si cada individuo empezara en una posición distinta, parte de su nota sería suerte. Con las mismas semillas la comparación es justa y repetible.' },
  { tipo: 'vf', enunciado: 'En la clase, el campeón del CartPole, evaluado solo con las semillas 0, 1 y 2, aguantó 500 pasos en los 20 episodios nuevos.', correcta: true,
    explicacion: 'El bloque 10 lo comprueba: media de 500 en 20 semillas nuevas.' }
]);
