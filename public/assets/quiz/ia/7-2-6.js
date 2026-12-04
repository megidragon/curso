/* Banco de preguntas de la clase ia-7.2.6 · Proyecto: un asistente para este curso */
Quiz.registrar('ia-7.2.6', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cuándo se escribe el conjunto de evaluación del asistente?',
    opciones: ['Antes de programar la aplicación', 'Después, con las preguntas que ya funcionan', 'Solo si la aplicación falla', 'Nunca: basta con probar a ojo'], correcta: 0,
    explicacion: 'Si se escribe después, sin querer eliges casos que ya pasan. Escrito antes, mide lo que la aplicación debe hacer.' },
  { tipo: 'vf', enunciado: 'Un conjunto de evaluación con solo dudas del curso basta para medir si el asistente sabe abstenerse.', correcta: false,
    explicacion: 'Sin casos de fuera, un asistente que nunca se abstiene acertaría todo. La versión 1 de la clase hacía 0 de 8 en esos casos.' },
  { tipo: 'numerica', tolerancia: 0.001, tolAbs: 0.001,
    generar: function (r) {
      const FUERA = [0.145, 0.153, 0.194, 0.201, 0.226, 0.299, 0.299, 0.533];
      const u = r.pick([0.15, 0.16, 0.2, 0.21, 0.25, 0.3, 0.35, 0.55]);
      const n = FUERA.filter(function (s) { return s < u; }).length;
      return { enunciado: 'Las mejores puntuaciones de los 8 casos de fuera son 0.145, 0.153, 0.194, 0.201, 0.226, 0.299, 0.299 y 0.533. ¿Cuántos se abstienen con umbral ' + u + '?', respuesta: n,
        explicacion: 'Se abstienen los que quedan por debajo de ' + u + ': ' + n + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const t = r.int(20, 40), a = r.int(Math.floor(t / 2), t);
      return { enunciado: 'Un asistente acierta ' + a + ' de ' + t + ' casos. ¿Qué fracción de aciertos tiene?', respuesta: a / t,
        explicacion: '$' + a + '/' + t + ' = ' + (a / t).toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Al subir el umbral de abstención, ¿qué ocurrió en la tabla del bloque 8?',
    opciones: ['Mejoraban los casos de fuera y empeoraban las dudas', 'Mejoraba todo', 'Empeoraba todo', 'No cambiaba nada'], correcta: 0,
    explicacion: 'Es un intercambio: más abstenciones aciertan las de fuera y dejan sin respuesta dudas reales de puntuación baja.' },
  { tipo: 'multiple', enunciado: '¿Cuáles de estas correcciones del conjunto de evaluación son aceptables?',
    opciones: ['Añadir una clase esperada tras comprobar, leyendo la clase, que también responde la duda', 'Quitar un caso de fuera porque ningún umbral lo arregla', 'Cambiar la clase esperada para que coincida con lo que devuelve el asistente', 'Añadir casos nuevos después de elegir el umbral'], correctas: [0, 3],
    explicacion: 'Se corrige un caso con una razón comprobada en la fuente, y se añaden casos nuevos para medir limpio. Quitar o retocar casos para que pasen es engañarse.' },
  { tipo: 'vf', enunciado: 'Si <code>comprobar_citas</code> dice «bien», la respuesta del modelo es correcta.', correcta: false,
    explicacion: 'Solo comprueba que cita fragmentos que existen. Un fragmento citado puede no decir lo que afirma el modelo; eso necesita una persona o un juez.' },
  { tipo: 'opcion', enunciado: 'En la versión 2, ¿por qué se quitan palabras como «quiero», «ponme» o «ejercicio» antes de buscar el tema?',
    opciones: ['Porque diluyen el tema y bajan la puntuación de la clase buena', 'Porque son palabras malsonantes', 'Porque el vectorizador no las acepta', 'Porque así el modelo genera más deprisa'], correcta: 0,
    explicacion: 'En la versión 1, «Quiero practicar la retropropagación» iba a ia-6.1.3; sin esas palabras, la búsqueda se centra en el tema. Los ejercicios pasaron de 5 a 7 de 8.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>parser.parse_args([\'--evaluar\'])</code> en lugar de <code>parser.parse_args()</code>?',
    opciones: ['Analiza esa lista en lugar de las opciones de la terminal (<code>sys.argv</code>)', 'Ejecuta el programa en segundo plano', 'Desactiva todas las demás opciones', 'Da un error: <code>parse_args</code> no admite argumentos'], correcta: 0,
    explicacion: 'Según la documentación de argparse, se le puede pasar una lista de cadenas. Así probamos <code>main</code> en los bloques sin teclear nada.' },
  { tipo: 'opcion', enunciado: 'Tras elegir el umbral con los 30 casos, ¿para qué sirven los 8 casos nuevos?',
    opciones: ['Para medir con casos que no se usaron al ajustar', 'Para subir la nota media', 'Para entrenar el modelo de lenguaje', 'Para sustituir a los 30 casos'], correcta: 0,
    explicacion: 'El umbral se ajustó a los 30 casos; una medida limpia necesita casos que no influyeron en esa decisión.' }
]);
