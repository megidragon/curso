/* Banco de preguntas de ia-1.3.1 · Agrupar sin etiquetas: k-medias */
Quiz.registrar('ia-1.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué distingue al aprendizaje no supervisado del supervisado?',
    opciones: ['Los datos no traen la respuesta correcta (no tienen etiqueta)', 'No se usa ningún ordenador', 'Solo funciona con imágenes', 'El modelo no tiene parámetros'], correcta: 0,
    explicacion: 'En el supervisado cada ejemplo trae su respuesta y el modelo aprende a imitarla. En el no supervisado solo hay datos y se busca estructura en ellos, como grupos.' },
  { tipo: 'opcion', enunciado: '¿Cuáles son las dos fases que repite k-medias?',
    opciones: ['Asignar cada punto al centro más cercano y mover cada centro a la media de sus puntos', 'Ordenar los puntos y votar', 'Calcular el gradiente y dar un paso cuesta abajo', 'Partir los datos en entrenamiento y prueba'], correcta: 0,
    explicacion: 'k-medias alterna asignar (cada punto al centro más cercano) y mover (cada centro a la media de los puntos que tiene asignados) hasta que nada cambia.' },
  { tipo: 'vf', enunciado: 'La inercia siempre baja (o se queda igual) al aumentar el número de grupos k, si se encuentra la mejor agrupación para cada k.', correcta: true,
    explicacion: 'Con más centros cada punto puede tener uno más cerca. En el extremo, con un centro por punto, la inercia es 0. Por eso no se elige k minimizando la inercia, sino buscando el codo.' },
  { tipo: 'vf', enunciado: 'k-medias garantiza encontrar siempre la agrupación con la menor inercia posible.', correcta: false,
    explicacion: 'Siempre se para, pero puede hacerlo en un mínimo local que depende de los centros de partida. Por eso se repite con varios arranques (n_init) y se queda el mejor.' },
  { tipo: 'numerica', enunciado: 'Un grupo tiene los valores 2, 4 y 9 (una sola coordenada). ¿Dónde queda su centro tras la fase de mover?', respuesta: 5, tolerancia: 0.001,
    explicacion: 'El centro es la media: $(2 + 4 + 9)/3 = 15/3 = 5$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(0, 4), b = r.int(5, 9), c = r.int(10, 14), m = (a + b + c) / 3;
      const J = (a - m) * (a - m) + (b - m) * (b - m) + (c - m) * (c - m);
      return { enunciado: 'Un grupo de una dimensión tiene los valores ' + a + ', ' + b + ' y ' + c + ', y su centro está en su media. Calcula su inercia (suma de distancias al cuadrado al centro).', respuesta: J,
        explicacion: 'La media es $' + (+m.toFixed(4)) + '$. La inercia es $(' + a + ' - \\mu)^2 + (' + b + ' - \\mu)^2 + (' + c + ' - \\mu)^2 \\approx ' + (+J.toFixed(4)) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const px = r.int(0, 8), py = r.int(0, 8);
      const c1 = [r.int(0, 3), r.int(0, 3)], c2 = [r.int(5, 8), r.int(5, 8)];
      const d1 = (px - c1[0]) * (px - c1[0]) + (py - c1[1]) * (py - c1[1]);
      const d2 = (px - c2[0]) * (px - c2[0]) + (py - c2[1]) * (py - c2[1]);
      const g = d2 < d1 ? 2 : 1;
      return { enunciado: 'Centros $c_1 = (' + c1[0] + ', ' + c1[1] + ')$ y $c_2 = (' + c2[0] + ', ' + c2[1] + ')$. ¿A qué grupo (1 o 2) va el punto $(' + px + ', ' + py + ')$? Si empatan, al 1.', respuesta: g,
        explicacion: 'Distancia al cuadrado a $c_1$: $' + d1 + '$; a $c_2$: $' + d2 + '$. ' + (d1 === d2 ? 'Empatan, así que va al 1.' : 'Va al grupo de la menor, el ' + g + '.') };
    } },
  { tipo: 'opcion', enunciado: 'Agrupas clientes por gasto (de 10 a 400 euros) y visitas (de 1 a 10) sin normalizar. ¿Qué pasará con mayor probabilidad?',
    opciones: ['Los grupos se separarán casi solo por el gasto', 'Los grupos se separarán casi solo por las visitas', 'Saldrá lo mismo que normalizando', 'KMeans dará un error'], correcta: 0,
    explicacion: 'La distancia euclídea suma diferencias al cuadrado; las del gasto son de cientos y las de visitas, de unidades. El gasto domina. Hay que normalizar antes.' },
  { tipo: 'opcion', enunciado: 'Tienes una foto <code>foto</code> de forma (100, 150, 3). ¿Qué le pasas a <code>KMeans</code> para agrupar sus colores?',
    opciones: ['<code>foto.reshape(-1, 3)</code>', '<code>foto</code> tal cual', '<code>foto.reshape(3, -1)</code>', '<code>foto[0]</code>'], correcta: 0,
    explicacion: 'KMeans quiere una tabla: una fila por ejemplo (píxel) y una columna por característica (rojo, verde, azul). <code>reshape(-1, 3)</code> da forma (15000, 3). La forma (3, 15000) pondría los píxeles como columnas.' },
  { tipo: 'numerica', enunciado: 'Inercias para k = 1…5: 800, 300, 120, 105, 95. ¿Qué k sugiere el método del codo?', respuesta: 3, tolerancia: 0.001,
    explicacion: 'Las caídas son 500, 180, 15 y 10. Hasta k = 3 cada grupo nuevo ayuda mucho; después, casi nada.' },
  { tipo: 'multiple', enunciado: 'Marca las situaciones en que k-medias suele fallar.',
    opciones: ['Grupos con forma de luna o de anillo', 'Columnas en escalas muy distintas sin normalizar', 'Un mal arranque con un solo intento', 'Tres nubes redondas, separadas y del mismo tamaño'], correctas: [0, 1, 2],
    explicacion: 'k-medias separa los grupos con rectas, depende de las unidades y puede quedarse en un mínimo local. Las nubes redondas, separadas y parecidas son justo su caso ideal.' },
  { tipo: 'opcion', enunciado: 'Tras <code>modelo = KMeans(n_clusters=3).fit(X)</code>, ¿dónde están los centros?',
    opciones: ['<code>modelo.cluster_centers_</code>', '<code>modelo.labels_</code>', '<code>modelo.inertia_</code>', '<code>modelo.n_clusters</code>'], correcta: 0,
    explicacion: '<code>cluster_centers_</code> guarda los centros, con forma (k, columnas). <code>labels_</code> es el grupo de cada punto e <code>inertia_</code>, la suma de distancias al cuadrado.' }
]);
