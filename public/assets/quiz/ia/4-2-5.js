/* Banco de preguntas de ia-4.2.5 · Neuroevolución moderna: gran escala, novedad y diversidad */
Quiz.registrar('ia-4.2.5', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué necesita una estrategia evolutiva para estimar la dirección de mejora?',
    opciones: ['Solo evaluar la aptitud en puntos perturbados', 'Las derivadas de la aptitud', 'Una red de valor', 'Ejemplos etiquetados'], correcta: 0,
    explicacion: 'La estimación usa $F(\\theta + \\sigma\\varepsilon_i)$ y el ruido $\\varepsilon_i$; nunca deriva $F$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const th = r.int(1, 5), s = [0.1, 0.2, 0.5][r.int(0, 2)];
      const fp = -Math.pow(th + s, 2), fm = -Math.pow(th - s, 2), g = (fp - fm) / (2 * s);
      return { enunciado: '$F(\\theta) = -\\theta^2$, $\\theta = ' + th + '$, $\\sigma = ' + s + '$, un par simétrico con $\\varepsilon = 1$. ¿Cuánto vale la estimación $(F(\\theta + \\sigma) - F(\\theta - \\sigma))/(2\\sigma)$?', respuesta: Math.round(g * 1000) / 1000,
        explicacion: 'En una cuadrática da la derivada exacta: $-2\\theta = ' + (-2 * th) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué escalan tan bien las estrategias evolutivas a miles de trabajadores, según Salimans et al.?',
    opciones: ['Comparten semillas aleatorias y solo intercambian las aptitudes (un número cada uno)', 'Cada trabajador entrena una red distinta sin comunicarse', 'Usan GPU', 'No necesitan evaluar la aptitud'], correcta: 0,
    explicacion: 'Con las semillas, cada trabajador reconstruye el ruido de los demás.' },
  { tipo: 'vf', enunciado: 'En el bloque 1, con solo 5 pares, la estimación ya apuntaba casi en la dirección correcta (coseno 0.877).', correcta: true,
    explicacion: 'Para subir basta con una dirección aproximada; con 50 pares el coseno fue 0.999.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve transformar las aptitudes en rangos centrados?',
    opciones: ['Para que un valor extremo no domine el paso', 'Para que el algoritmo sea determinista', 'Para no necesitar ruido', 'Para reducir el número de parámetros'], correcta: 0,
    explicacion: 'Solo cuenta el orden de las aptitudes, entre −0.5 y 0.5.' },
  { tipo: 'opcion', enunciado: '¿Qué es un objetivo engañoso?',
    opciones: ['Una aptitud que premia pasos que alejan de la solución de verdad', 'Una aptitud con ruido', 'Una aptitud negativa', 'Una aptitud que nunca cambia'], correcta: 0,
    explicacion: 'En el laberinto, acercarse a la meta lleva al techo de la U.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(0, 3), b = a + r.int(1, 3), c = b + r.int(3, 8);
      const rho = ((b - a) + (c - a)) / 2;
      return { enunciado: 'Con $k = 2$, tres comportamientos en la recta: ' + a + ', ' + b + ' y ' + c + '. ¿Cuál es la novedad del que está en ' + a + '?', respuesta: rho,
        explicacion: 'Sus dos vecinos están a ' + (b - a) + ' y ' + (c - a) + ': $\\rho = ' + rho + '$.' };
    } },
  { tipo: 'multiple', enunciado: '¿Qué pasó en nuestro laberinto con 10 semillas (bloque 6)?',
    opciones: ['Buscando la meta se resolvió 3 veces', 'Buscando novedad se resolvió las 10 veces', 'Buscando la meta nunca se resolvió', 'Las dos se resolvieron siempre'], correctas: [0, 1],
    explicacion: '3 de 10 frente a 10 de 10.' },
  { tipo: 'opcion', enunciado: 'En el laberinto difícil de Lehman y Stanley, ¿en cuántas de 40 ejecuciones lo resolvió la búsqueda de novedad?',
    opciones: ['39', '3', '4', '40'], correcta: 0,
    explicacion: 'Novedad 39 de 40; buscando la meta, 3; al azar, 4.' },
  { tipo: 'opcion', enunciado: 'En MAP-Elites, ¿cuándo entra una solución nueva en el mapa?',
    opciones: ['Si su celda está vacía o si es mejor que la que había', 'Siempre', 'Solo si es la mejor de todo el mapa', 'Solo si es nueva respecto al archivo'], correcta: 0,
    explicacion: 'Cada celda guarda su élite: la mejor solución con esa característica.' },
  { tipo: 'vf', enunciado: 'En el bloque 7, MAP-Elites llenó muchas más celdas que el azar.', correcta: false,
    explicacion: '312 frente a 303: casi lo mismo. La diferencia estuvo en la calidad (−0.251 frente a −0.387 en las celdas comunes).' },
  { tipo: 'opcion', enunciado: '¿Qué error da <code>np.partition(d, 15, axis=1)</code> si cada fila de <code>d</code> tiene 10 elementos?',
    opciones: ['ValueError: kth(=15) out of bounds (10)', 'IndexError', 'Ninguno', 'TypeError'], correcta: 0,
    explicacion: 'No se puede buscar el elemento 15 entre 10 (bloque 8).' }
]);
