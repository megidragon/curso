Quiz.registrar('ia-4.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué necesita el descenso de gradiente que no necesita una estrategia evolutiva?',
    opciones: ['Poder calcular la derivada de la función', 'Una población', 'Una semilla aleatoria', 'Poder evaluar la función'], correcta: 0,
    explicacion: 'Los dos evalúan la función, pero solo el gradiente necesita sus derivadas. La evolución solo compara valores.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const mu = r.pick([5, 10, 20]), lam = r.pick([20, 50, 100]), G = r.pick([50, 100, 200]);
      return { enunciado: 'Una estrategia $(' + mu + ' + ' + lam + ')$ funciona durante ' + G + ' generaciones. ¿Cuántas pasadas hacia delante gasta, contando la población inicial?',
        respuesta: mu + G * lam, explicacion: '$\\mu + G\\lambda = ' + mu + ' + ' + G + ' \\cdot ' + lam + ' = ' + (mu + G * lam) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001, unidad: 's',
    generar: function (r) {
      const P = r.pick([10, 20, 25, 50]), k = r.int(2, 6), t = r.pick([1, 2, 3]);
      return { enunciado: 'Una generación tiene ' + (P * k) + ' hijos, hay ' + P + ' procesadores y cada evaluación tarda ' + t + ' s. ¿Cuánto tarda la generación como mínimo, sin contar la comunicación?',
        respuesta: k * t, explicacion: 'Cada procesador evalúa $' + (P * k) + '/' + P + ' = ' + k + '$ hijos, a ' + t + ' s cada uno: $' + (k * t) + '$ s.' };
    } },
  { tipo: 'vf', enunciado: 'En el bloque 7, el descenso de gradiente sobre el clasificador con escalón terminó con los mismos pesos con los que empezó.', correcta: true,
    explicacion: 'El gradiente numérico era $(0, 0, 0)$, así que ningún paso cambió los pesos: siguió con el 67 % de errores.' },
  { tipo: 'opcion', enunciado: '¿Por qué vale cero el gradiente de la fracción de errores de un clasificador con escalón?',
    opciones: ['Porque un cambio diminuto de los pesos casi nunca cambia ninguna predicción', 'Porque el clasificador ya es perfecto', 'Porque los datos son inventados', 'Porque la tasa de aprendizaje es pequeña'], correcta: 0,
    explicacion: 'La función es una escalera: plana dentro de cada peldaño. La pendiente solo existe en los saltos.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según la tabla del bloque 4 (red de 25 parámetros).',
    opciones: ['El gradiente bajó de ECM 0.05 con 157 pasadas hacia delante', 'La evolución necesitó 410 pasadas hacia delante para lo mismo', 'La evolución no calculó ninguna pasada hacia atrás', 'Con 20 000 pasos, el gradiente terminó peor que la evolución'], correctas: [0, 1, 2],
    explicacion: 'Con 20 000 pasos el gradiente llegó a 0.0037, mejor que el 0.0051 de la evolución.' },
  { tipo: 'opcion', enunciado: '¿Qué hay que hacer para comparar dos métodos de optimización con justicia?',
    opciones: ['Darles el mismo presupuesto de evaluaciones o medir cuánto gasta cada uno hasta la misma calidad', 'Compararlos solo por el error final', 'Ejecutarlos en ordenadores distintos', 'Usar semillas distintas en cada uno'], correcta: 0,
    explicacion: 'Un método con diez veces más presupuesto puede ganar solo por eso.' },
  { tipo: 'opcion', enunciado: 'Según Salimans y otros (2017), ¿qué necesitan comunicarse los trabajadores de su estrategia evolutiva distribuida?',
    opciones: ['Solo escalares (números sueltos), gracias a números aleatorios comunes', 'Todos los pesos de la red en cada paso', 'Los gradientes completos', 'Nada en absoluto'], correcta: 0,
    explicacion: 'Con números aleatorios comunes, cada trabajador puede reconstruir las mutaciones de los demás y basta con compartir las puntuaciones.' },
  { tipo: 'vf', enunciado: 'En una estrategia evolutiva, los hijos de una misma generación pueden evaluarse a la vez en procesadores distintos.', correcta: true,
    explicacion: 'Cada evaluación es independiente de las demás; solo hay que juntar las puntuaciones al final de la generación.' },
  { tipo: 'opcion', enunciado: 'Con una recompensa escasa (0 en casi todas partes), ¿qué le pasa a una estrategia evolutiva antes de encontrar el primer premio?',
    opciones: ['Todos los hijos empatan a 0 y la búsqueda es, en la práctica, al azar', 'Sigue el gradiente hacia el premio', 'Encuentra el premio en la primera generación', 'Se detiene con un error'], correcta: 0,
    explicacion: 'Sin diferencias de aptitud no hay nada que seleccionar. En el bloque 8 hicieron falta 1 160 evaluaciones.' },
  { tipo: 'opcion', enunciado: 'En la combinación del bloque 9, ¿qué papel tiene cada método?',
    opciones: ['La evolución explora para empezar y el gradiente afina después', 'El gradiente explora y la evolución afina', 'Los dos hacen lo mismo a la vez', 'La evolución calcula el gradiente'], correcta: 0,
    explicacion: '40 generaciones de evolución dejaron el ECM en 0.012, y 500 pasos de gradiente lo bajaron a 0.008.' },
  { tipo: 'opcion', enunciado: '¿Qué método elegirías para una red de millones de pesos con una función de error derivable?',
    opciones: ['Descenso de gradiente', 'Una estrategia (1+1)', 'Búsqueda aleatoria', 'Fuerza bruta'], correcta: 0,
    explicacion: 'Con derivadas útiles y tantos parámetros, cada paso de gradiente da una dirección precisa que la evolución tendría que adivinar.' }
]);
