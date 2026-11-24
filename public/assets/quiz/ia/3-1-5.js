/* Banco de preguntas de la clase ia-3.1.5 · Más allá de clasificar: detectar y segmentar */
Quiz.registrar('ia-3.1.5', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué tarea asigna una clase a cada píxel de la imagen?',
    opciones: ['La segmentación semántica', 'La clasificación', 'La detección con cajas', 'La supresión de no máximos'], correcta: 0,
    explicacion: 'Clasificar da una etiqueta por imagen; detectar, una caja y una clase por objeto; segmentar, una clase por píxel.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const L = r.pick([4, 6, 8, 10, 20]), d = r.int(1, Math.floor(L / 2));
      const v = (L - d) / (L + d);
      return { enunciado: 'Una caja cuadrada de lado ' + L + ' se predice desplazada ' + d + ' unidades en horizontal (mismo tamaño). ¿Cuál es la IoU?', respuesta: v,
        explicacion: 'Intersección: $(' + L + ' - ' + d + ')\\cdot' + L + '$. Unión: $2\\cdot' + L + '^2$ menos la intersección. Simplificando, $(L - d)/(L + d) = ' + (L - d) + '/' + (L + d) + ' \\approx ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const a = r.pick([2, 4, 5, 10]), b = r.pick([1, 2, 3]) * a;
      const big = Math.max(a, b), small = Math.min(a, b);
      const v = (small * small) / (big * big);
      return { enunciado: 'Una caja de ' + small + '×' + small + ' está completamente dentro de otra de ' + big + '×' + big + '. ¿Cuál es su IoU?', respuesta: v,
        explicacion: 'La intersección es la caja pequeña ($' + (small * small) + '$) y la unión, la grande ($' + (big * big) + '$): $' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'La IoU de dos cajas que no se tocan es 0, y la de dos cajas idénticas es 1.', correcta: true,
    explicacion: 'Sin solape, la intersección es 0. Idénticas, la intersección y la unión coinciden.' },
  { tipo: 'opcion', enunciado: '¿Qué hace la supresión de no máximos?',
    opciones: ['Elimina las cajas que se solapan demasiado con otra de mayor confianza', 'Elimina las cajas de los objetos más grandes', 'Amplía las cajas pequeñas', 'Convierte cajas en máscaras'], correcta: 0,
    explicacion: 'Se queda con la caja más confiada y borra las que tienen con ella una IoU mayor que el umbral; luego repite con las que quedan.' },
  { tipo: 'opcion', enunciado: '¿Qué caracteriza a los detectores de una pasada como YOLO?',
    opciones: ['Una única red predice cajas y clases a partir de la imagen entera en una sola evaluación', 'Primero proponen regiones y después las clasifican una a una', 'Solo funcionan con imágenes en gris', 'No usan redes convolucionales'], correcta: 0,
    explicacion: 'Es la idea del artículo de YOLO. Proponer y después clasificar es la estrategia de dos etapas (familia R-CNN).' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de U-Net.',
    opciones: ['Tiene un camino que reduce y otro que amplía', 'Pega (concatena) los mapas de la bajada a los de la subida', 'Se propuso para imágenes biomédicas', 'Termina en una única etiqueta por imagen'], correctas: [0, 1, 2],
    explicacion: 'U-Net devuelve un mapa del tamaño de la imagen con una puntuación por clase y píxel, no una etiqueta por imagen.' },
  { tipo: 'numerica', enunciado: 'Un segmentador con 21 clases recibe una imagen de 520×520. ¿Cuántas puntuaciones devuelve (sin contar el lote)?', respuesta: 5678400, tolerancia: 0.0001,
    explicacion: '$21 \\cdot 520 \\cdot 520 = 5\\,678\\,400$: la forma (1, 21, 520, 520) del bloque 6.' },
  { tipo: 'opcion', enunciado: 'Escribes una caja como (x, y, ancho, alto) y la pasas a una función que espera (x1, y1, x2, y2). ¿Qué pasa?',
    opciones: ['La IoU sale mal sin ningún mensaje de error', 'Python lanza un TypeError', 'La función lo detecta y convierte sola', 'La IoU sale siempre 0'], correcta: 0,
    explicacion: 'Son cuatro números en los dos casos: nada avisa. En el bloque 10, la misma caja dio 0.0526 en lugar de 0.3913.' },
  { tipo: 'vf', enunciado: 'Al detector de <code>torchvision</code> se le pasa una lista de imágenes, cada una con forma (3, alto, ancho) y valores entre 0 y 1.', correcta: true,
    explicacion: 'Así lo indica su documentación; pasar la foto como (alto, ancho, 3) da el error del bloque 10.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, ¿qué encontró el detector en la foto de la astronauta con confianza mayor que 0.5?',
    opciones: ['Una persona, con confianza 0.91', 'Una persona y una bandera', 'Un avión', 'Nada'], correcta: 0,
    explicacion: 'Solo una detección: «person», 0.91, con la caja (32, 10, 386, 512).' },
  { tipo: 'numerica', enunciado: 'Dos máscaras: $A$ tiene 600 píxeles, $B$ tiene 500 y comparten 400. ¿Cuál es su IoU?', respuesta: 0.5714, tolerancia: 0.01,
    explicacion: '$400/(600 + 500 - 400) = 400/700 \\approx 0.571$. La fórmula de Jaccard vale igual para máscaras que para cajas.' }
]);
