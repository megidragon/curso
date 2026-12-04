/* Banco de preguntas de la clase ia-7.2.2 · Del modelo base al asistente */
Quiz.registrar('ia-7.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace un modelo base cuando le das una pregunta?',
    opciones: ['Continúa el texto de la forma más probable según lo que vio al entrenarse, sea o no una respuesta', 'Responde siempre a la pregunta y se detiene', 'Se niega a contestar', 'Busca la respuesta en internet'], correcta: 0,
    explicacion: 'Un modelo base solo predice el siguiente token; puede responder, seguir con otra pregunta o cualquier otra cosa, y no tiene una forma natural de parar.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve <code>add_generation_prompt=True</code> en <code>apply_chat_template</code>?',
    opciones: ['Añade al final <code>&lt;|im_start|&gt;assistant</code> y un salto de línea, para que el modelo sepa que le toca responder', 'Genera la respuesta del modelo', 'Añade un mensaje de sistema', 'Tokeniza el texto'], correcta: 0,
    explicacion: 'Sin esa línea, el modelo podría seguir escribiendo como si fuera el usuario. Al preparar datos de entrenamiento no se añade.' },
  { tipo: 'vf', enunciado: 'En la plantilla de Qwen2.5-Instruct, si no das mensaje de sistema, se añade uno por defecto.', correcta: true,
    explicacion: '«You are Qwen, created by Alibaba Cloud. You are a helpful assistant.» (en el modelo base, «You are a helpful assistant.»).' },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const pal = r.pick(['sol', 'luna', 'casa', 'molino', 'escudero', 'rocinante']);
      const n = 2 + 4 + 2 + pal.length;
      return { enunciado: 'Con el tokenizador de la clase (un token por carácter y uno por cada marca especial), ¿cuántos tokens ocupa <code>&lt;|im_start|&gt;user↵' + pal + '&lt;|im_end|&gt;↵</code>? (Cada ↵ es un salto de línea.)',
        respuesta: n, explicacion: '2 marcas + «user» (4) + 2 saltos + «' + pal + '» (' + pal.length + ') = ' + n + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const pal = r.pick(['sol', 'luna', 'casa', 'molino', 'escudero', 'rocinante']), t = r.pick(['rep', 'may', 'let']);
      const resp = t === 'let' ? 1 : pal.length, nombre = t === 'rep' ? 'Repite: ' + pal : (t === 'may' ? 'Escribe en mayúsculas: ' + pal : '¿Cuál es la primera letra de ' + pal + '?');
      return { enunciado: 'En el ajuste de instrucciones de la clase, ¿cuántas posiciones puntúan en la conversación «' + nombre + '»? (Se puntúan la respuesta, el <code>&lt;|im_end|&gt;</code> y el salto de línea final.)',
        respuesta: resp + 2, explicacion: 'La respuesta tiene ' + resp + ' token(s); más <code>&lt;|im_end|&gt;</code> y el salto: ' + (resp + 2) + '.' };
    } },
  { tipo: 'opcion', enunciado: 'En el ajuste de instrucciones, ¿por qué se pone <code>-100</code> como objetivo en las posiciones de la instrucción?',
    opciones: ['Para que <code>F.cross_entropy</code> las ignore y solo se puntúen las respuestas', 'Para que el modelo las olvide', 'Porque son tokens especiales', 'Para rellenar hasta la longitud del lote'], correcta: 0,
    explicacion: '<code>ignore_index</code> vale -100 por defecto: esas posiciones no cuentan. El modelo aprende qué escribir después, no a copiar al usuario.' },
  { tipo: 'multiple', enunciado: 'Marca los pasos del método de InstructGPT (Ouyang y otros, 2022).',
    opciones: ['Ajuste supervisado con demostraciones escritas por personas', 'Entrenar un modelo de recompensa con ordenaciones de respuestas', 'Ajustar con aprendizaje por refuerzo para maximizar esa recompensa', 'Entrenar desde cero un modelo nuevo más grande'], correctas: [0, 1, 2],
    explicacion: 'Los tres pasos parten de GPT-3; no se entrena un modelo nuevo desde cero.' },
  { tipo: 'opcion', enunciado: 'Según el artículo de InstructGPT, ¿qué prefirieron los evaluadores?',
    opciones: ['Las respuestas de InstructGPT de 1.3 mil millones de parámetros frente a las de GPT-3 de 175 000 millones', 'Las de GPT-3, por ser más grande', 'Las dos por igual', 'Ninguna'], correcta: 0,
    explicacion: 'Con unas cien veces menos parámetros, el modelo ajustado fue preferido: el ajuste puede pesar más que el tamaño.' },
  { tipo: 'vf', enunciado: 'Cada marca especial como <code>&lt;|im_end|&gt;</code> se tokeniza como un único token.', correcta: true,
    explicacion: 'Es su razón de ser: el bloque 4 muestra <code>&lt;|im_start|&gt;</code> como el token 93, entero.' },
  { tipo: 'opcion', enunciado: 'Según LIMA (Zhou y otros, 2023), ¿de dónde sale casi todo el conocimiento de un modelo grande?',
    opciones: ['Del preentrenamiento; el ajuste de instrucciones enseña sobre todo la forma de responder', 'Del ajuste de instrucciones', 'Del mensaje de sistema', 'Del aprendizaje por refuerzo'], correcta: 0,
    explicacion: 'Con 1 000 ejemplos de instrucción bastó para que su modelo respondiera con calidad: el saber ya estaba.' },
  { tipo: 'opcion', enunciado: 'Llamas a <code>apply_chat_template</code> y obtienes «Cannot use chat template functions because tokenizer.chat_template is not set». ¿Qué falta?',
    opciones: ['La plantilla: pásala al crear el tokenizador o en la llamada', 'El modelo', 'El token de relleno', 'La GPU'], correcta: 0,
    explicacion: '<code>transformers</code> no inventa plantillas: el tokenizador tiene que tenerla.' },
  { tipo: 'vf', enunciado: 'Un modelo ajustado con la plantilla de Qwen2.5 funciona igual de bien si le pasas el texto con otra plantilla distinta.', correcta: false,
    explicacion: 'La documentación de <code>transformers</code> avisa de que con los tokens de control equivocados el rendimiento empeora mucho.' }
]);
