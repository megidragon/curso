/* Banco de preguntas de la clase ia-0.3.1 · Qué es (y qué no es) la inteligencia artificial */
Quiz.registrar('ia-0.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué diferencia al aprendizaje automático de la programación tradicional?',
    opciones: ['El programa saca sus reglas a partir de ejemplos ya resueltos', 'El programa se escribe en Python', 'El programa no necesita datos', 'El programa siempre acierta'], correcta: 0,
    explicacion: 'En la programación tradicional una persona escribe las reglas; en el aprendizaje automático se dan ejemplos con su respuesta y el programa fabrica las reglas.' },
  { tipo: 'opcion', enunciado: '¿Cuál es la relación correcta entre los tres campos?',
    opciones: ['IA ⊃ aprendizaje automático ⊃ aprendizaje profundo', 'Aprendizaje profundo ⊃ aprendizaje automático ⊃ IA', 'Son tres nombres de lo mismo', 'Aprendizaje automático ⊃ IA ⊃ aprendizaje profundo'], correcta: 0,
    explicacion: 'Son como muñecas rusas: el aprendizaje profundo es una rama del aprendizaje automático, que a su vez es una parte de la inteligencia artificial.' },
  { tipo: 'vf', enunciado: 'Un programa de ajedrez que solo sigue reglas escritas a mano es inteligencia artificial, pero no aprendizaje automático.', correcta: true,
    explicacion: 'Es IA (hace una tarea que asociamos con la inteligencia), pero no aprende de datos: sus reglas las escribió una persona.' },
  { tipo: 'opcion', enunciado: 'Un modelo lee millones de frases y aprende a adivinar la palabra tapada de cada una. ¿Qué modo de aprendizaje es?',
    opciones: ['Autosupervisado', 'Supervisado con etiquetas puestas a mano', 'Por refuerzo', 'No supervisado de agrupamiento'], correcta: 0,
    explicacion: 'La respuesta correcta (la palabra tapada) sale del propio texto: nadie etiqueta cada ejemplo. Eso es aprendizaje autosupervisado.' },
  { tipo: 'opcion', enunciado: 'Un programa aprende a jugar recibiendo puntos cuando gana y perdiéndolos cuando pierde. ¿Qué modo de aprendizaje usa?',
    opciones: ['Por refuerzo', 'Supervisado', 'No supervisado', 'Autosupervisado'], correcta: 0,
    explicacion: 'No recibe la jugada correcta, solo una recompensa por sus acciones en un entorno: aprendizaje por refuerzo.' },
  { tipo: 'multiple', enunciado: 'Marca los hitos con su año correcto.',
    opciones: ['Taller de Dartmouth: 1956', 'Perceptrón de Rosenblatt en <em>Psychological Review</em>: 1958', 'AlexNet gana ILSVRC: 2012', 'Artículo del Transformer: 2020'], correctas: [0, 1, 2],
    explicacion: 'Dartmouth fue en 1956, el artículo del perceptrón en 1958 y AlexNet en 2012. «Attention Is All You Need», el artículo del Transformer, es de 2017.' },
  { tipo: 'opcion', enunciado: '¿Qué mostraron Minsky y Papert en su libro <em>Perceptrons</em> (1969)?',
    opciones: ['Que un perceptrón de una sola capa no puede aprender la función XOR', 'Que las redes neuronales nunca funcionarían', 'Cómo entrenar redes profundas con tarjetas gráficas', 'Que el perceptrón podía reconocer cualquier imagen'], correcta: 0,
    explicacion: 'El libro probó la limitación del perceptrón de una capa con el XOR y provocó una fuerte caída del interés y de la financiación de las redes neuronales.' },
  { tipo: 'vf', enunciado: 'Un modelo de lenguaje grande nunca da información falsa si la respuesta suena segura.', correcta: false,
    explicacion: 'Al contrario: puede presentar información falsa como si fuera un hecho. Es lo que se llama «alucinación».' },
  { tipo: 'opcion', enunciado: 'El filtro que aprende contando palabras clasifica mal un spam escrito con palabras que nunca vio. ¿Qué es lo más sencillo para arreglarlo?',
    opciones: ['Etiquetar ese correo y algunos parecidos, y volver a contar', 'Reescribir la función de puntuación', 'Borrar los ejemplos de entrenamiento', 'Cambiar el lenguaje de programación'], correcta: 0,
    explicacion: 'El filtro aprendido se arregla con datos, no con código: añadir ejemplos etiquetados y reentrenar.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const gs = r.int(1, 4), gn = r.int(0, 3), ps = r.int(1, 4), ls = 0, ln = r.int(1, 4);
      const tot = (gs - gn) + ps + (ls - ln);
      return { enunciado: 'Un filtro que aprende contando palabras tiene estos recuentos: «gratis» sale ' + gs + ' veces en spam y ' + gn + ' en normales; «premio», ' + ps + ' en spam y 0 en normales; «lunes», 0 en spam y ' + ln + ' en normales. ¿Qué puntuación (suma de spam − normal por palabra) tiene el correo «gratis premio lunes»?',
        respuesta: tot, explicacion: 'gratis: $' + gs + ' - ' + gn + ' = ' + (gs - gn) + '$; premio: $' + ps + '$; lunes: $0 - ' + ln + ' = ' + (-ln) + '$. Total: $' + tot + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.int(5, 30);
      return { enunciado: '¿Cuántas preguntas autosupervisadas de «adivina la palabra siguiente» se pueden fabricar con una frase de ' + n + ' palabras?',
        respuesta: n - 1, explicacion: 'Cada palabra salvo la primera es la respuesta de una pregunta: $' + n + ' - 1 = ' + (n - 1) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué imprime <code>print({"gratis": 2}.get("regalo", 0))</code>?',
    opciones: ['<code>0</code>', '<code>2</code>', '<code>KeyError: \'regalo\'</code>', '<code>None</code>'], correcta: 0,
    explicacion: '<code>.get(clave, 0)</code> devuelve el valor de la clave o, si no existe, el valor por defecto que le das: 0. Con <code>d["regalo"]</code> sí saltaría un <code>KeyError</code>.' },
  { tipo: 'vf', enunciado: 'Si un filtro acierta todos los correos de los que aprendió, seguro que acertará los correos nuevos.', correcta: false,
    explicacion: 'Acertar los ejemplos de entrenamiento es fácil. En la clase, el filtro aprendido acertó 8 de 8 en entrenamiento pero falló un correo nuevo con palabras que nunca había visto.' }
]);
