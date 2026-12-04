Quiz.registrar('ia-4.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cómo muta una estrategia evolutiva un individuo de números reales?',
    opciones: ['Sumándole ruido normal multiplicado por un tamaño de paso $\\sigma$', 'Cambiando ceros por unos', 'Intercambiando dos posiciones', 'Restándole el gradiente'], correcta: 0,
    explicacion: '$x\' = x + \\sigma z$ con $z$ normal de media 0 y desviación 1.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(-3, 3), y = r.int(-3, 3);
      return { enunciado: '¿Cuánto vale la función de Rastrigin en 2D ($A = 10$) en el punto $(' + x + ', ' + y + ')$?',
        respuesta: x * x + y * y, explicacion: 'En coordenadas enteras $\\cos(2\\pi x_i) = 1$, así que $f = 20 + (' + (x * x) + ' - 10) + (' + (y * y) + ' - 10) = ' + (x * x + y * y) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const s = r.pick([0.4, 0.6, 0.8, 1.2, 2]), ex = r.int(0, 12);
      const nueva = ex / 20 > 0.2 ? s * 1.5 : s / 1.5;
      return { enunciado: 'Una (1+1) con $\\sigma = ' + s + '$ y factor $a = 1.5$ tiene ' + ex + ' éxitos en 20 intentos. ¿Qué $\\sigma$ usará después? (Al menos tres decimales.)',
        respuesta: nueva, explicacion: 'Tasa de éxito $' + ex + '/20 = ' + (ex / 20) + '$, ' + (ex / 20 > 0.2 ? 'mayor que 0.2: se multiplica por 1.5' : 'no mayor que 0.2: se divide entre 1.5') + '. Resultado: $' + nueva.toFixed(4) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'En una estrategia $(\\mu, \\lambda)$, ¿quién forma la generación siguiente?',
    opciones: ['Los $\\mu$ mejores hijos; los padres se descartan', 'Los $\\mu$ mejores entre padres e hijos', 'Todos los hijos', 'El mejor padre y el mejor hijo'], correcta: 0,
    explicacion: 'En la versión coma solo compiten los hijos. En la versión más, $(\\mu + \\lambda)$, compiten también los padres.' },
  { tipo: 'vf', enunciado: 'En una estrategia $(\\mu + \\lambda)$ la mejor aptitud nunca empeora de una generación a otra.', correcta: true,
    explicacion: 'Los padres compiten con los hijos, así que el mejor padre sobrevive si ningún hijo lo supera: es elitista.' },
  { tipo: 'opcion', enunciado: '¿Qué dice la regla de 1/5?',
    opciones: ['Si más de 1 de cada 5 hijos mejora, agranda $\\sigma$; si menos, achícala', 'Usa 5 padres por cada hijo', 'Muta 1 de cada 5 genes', 'Para tras 5 generaciones sin mejora'], correcta: 0,
    explicacion: 'Muchos éxitos indican pasos demasiado tímidos; pocos, pasos demasiado largos.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según el bloque 7 (20 inicios al azar en Rastrigin 2D).',
    opciones: ['El gradiente no llegó nunca al valle global', 'La $(10 + 50)$ llegó 19 de 20 veces', 'La (1+1) llegó 0 de 20 veces', 'La $(10, 50)$ llegó más veces que la $(10 + 50)$'], correctas: [0, 1, 2],
    explicacion: 'Gradiente 0, (1+1) 0, $(10, 50)$ 5 y $(10 + 50)$ 19. Con estos parámetros ganó la versión más.' },
  { tipo: 'opcion', enunciado: '¿Por qué se quedó atascada la (1+1) del bloque 4?',
    opciones: ['En un hoyo falso casi ningún hijo mejora, y la regla de 1/5 encogió $\\sigma$ hasta casi cero', 'Porque el gradiente valía cero', 'Porque $\\sigma$ creció demasiado', 'Porque no tenía semilla'], correcta: 0,
    explicacion: 'Su $\\sigma$ final fue $1.4 \\times 10^{-16}$: con pasos así ya no puede saltar a otro hoyo.' },
  { tipo: 'opcion', enunciado: '¿Qué aprende CMA-ES además del centro $m$ y del paso $\\sigma$?',
    opciones: ['La matriz de covarianza $C$, que da la forma y la orientación de la nube de mutaciones', 'El gradiente de la función', 'La tasa de aprendizaje', 'Cuántos hijos crear en cada generación'], correcta: 0,
    explicacion: 'Con $C$ la nube se alarga en las direcciones donde los hijos han tenido éxito.' },
  { tipo: 'numerica', enunciado: 'En el bloque 8, ¿qué porcentaje de hijos mejoró al padre con la nube alargada a lo largo del valle?', respuesta: 48.2, tolerancia: 0.01, unidad: '%',
    explicacion: 'El 48.2 %, frente al 9.9 % de la nube redonda.' },
  { tipo: 'vf', enunciado: 'Desde $(3.2, -2.7)$, el descenso de gradiente del bloque 3 terminó en el mínimo global de Rastrigin.', correcta: false,
    explicacion: 'Terminó en $(2.985, -2.985)$ con $f = 17.909$: el hoyo más cercano, donde el gradiente vale cero.' },
  { tipo: 'opcion', enunciado: 'Padres de forma <code>(30, 2)</code> y ruido de forma <code>(30,)</code>. ¿Qué pasa al sumarlos?',
    opciones: ['<code>ValueError</code>: las formas no se pueden difundir', 'Se suma el mismo ruido a las dos coordenadas de cada padre', 'Se suma solo a la primera columna', 'Funciona y devuelve forma <code>(30,)</code>'], correcta: 0,
    explicacion: 'NumPy compara las formas por la derecha: 2 frente a 30 no casa. Hay que pedir el ruido con forma <code>(30, 2)</code> o usar <code>ruido[:, None]</code>.' }
]);
