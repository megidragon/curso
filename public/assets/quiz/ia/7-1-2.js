/* Banco de preguntas de la clase ia-7.1.2 · Preentrenamiento y familias de modelos */
Quiz.registrar('ia-7.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué se dice que el preentrenamiento de un modelo de lenguaje es autosupervisado?',
    opciones: ['Porque las etiquetas salen del propio texto: se esconde una parte y se pide adivinarla', 'Porque el modelo se supervisa a sí mismo sin pérdida', 'Porque no usa descenso de gradiente', 'Porque lo etiquetan personas voluntarias'], correcta: 0,
    explicacion: 'Con «en un lugar de la mancha», la etiqueta de «en un lugar» es «de»: nadie la ha escrito aparte.' },
  { tipo: 'opcion', enunciado: '¿Qué familia usa atención sin máscara, de modo que cada token ve toda la frase?',
    opciones: ['Solo codificador (BERT)', 'Solo decodificador (GPT)', 'Ninguna', 'Solo las redes recurrentes'], correcta: 0,
    explicacion: 'En el bloque 3, la única diferencia es <code>is_causal=False</code> (codificador) o <code>True</code> (decodificador).' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace la regla de enmascarado de BERT, según su artículo.',
    opciones: ['Elige al azar el 15 % de las posiciones', 'De las elegidas, el 80 % pasan a [MASK]', 'El 10 % pasan a un token al azar y el 10 % se dejan igual', 'Solo predice las que pasaron a [MASK]'], correctas: [0, 1, 2],
    explicacion: 'Se predicen todas las elegidas, también las que se dejaron igual o se cambiaron al azar.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const n = r.pick([128, 256, 512, 1000]);
      return { enunciado: 'En un fragmento de ' + n + ' tokens, ¿cuántos cambia BERT por [MASK], de media? (Puede tener decimales.)',
        respuesta: 0.15 * 0.8 * n, explicacion: '$0.15 \\cdot 0.8 \\cdot ' + n + ' = ' + (0.12 * n).toFixed(2) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const p1 = r.pick([0.9, 0.8, 0.6, 0.5]), p2 = r.pick([0.4, 0.2, 0.1, 0.05]);
      const L = -(Math.log(p1) + Math.log(p2)) / 2;
      return { enunciado: 'Un modelo enmascarado da probabilidad ' + p1 + ' y ' + p2 + ' a las palabras correctas de dos huecos. ¿Cuál es su pérdida media? (Tres decimales.)',
        respuesta: L, explicacion: '$-(\\ln ' + p1 + ' + \\ln ' + p2 + ')/2 = ' + L.toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'En el bloque 6, el codificador acertó menos que el decodificador, en parte porque recibió casi siete veces menos correcciones por paso.', correcta: true,
    explicacion: '768 objetivos por paso para el decodificador frente a unos 115 (el 15 %) para el codificador, con el mismo número de pasos.' },
  { tipo: 'opcion', enunciado: 'En el bloque 5, ¿qué mostraron los conteos justo antes de «panza» o «quijote»?',
    opciones: ['Mirar los dos lados sube el acierto de 0.030 a 0.867', 'Mirar solo a la izquierda es mejor', 'Los dos aciertan igual', 'Ninguno acierta nunca'], correcta: 0,
    explicacion: 'Con «___ panza» casi siempre es «sancho»: la derecha da la pista que la izquierda no tiene.' },
  { tipo: 'opcion', enunciado: '¿Qué familia es la natural para traducir un texto?',
    opciones: ['Codificador-decodificador, como T5', 'Solo codificador', 'Un clasificador de opiniones', 'Un modelo de n-gramas'], correcta: 0,
    explicacion: 'Hay que leer una entrada entera y escribir otra salida: el codificador lee, el decodificador escribe consultando lo leído.' },
  { tipo: 'opcion', enunciado: 'En <code>transformers</code> 5, ¿cómo pides a un pipeline de clasificación de texto la puntuación de todas las etiquetas?',
    opciones: ['<code>top_k=None</code>', '<code>return_all_scores=True</code>', '<code>all=True</code>', '<code>do_sample=True</code>'], correcta: 0,
    explicacion: '<code>return_all_scores</code> aparece en fichas antiguas, pero no existe en el código de la versión 5.' },
  { tipo: 'vf', enunciado: 'Si no indicas <code>max_new_tokens</code>, <code>generate</code> puede quedarse en unos 20 tokens.', correcta: true,
    explicacion: 'La documentación avisa de que, salvo que la configuración del modelo diga otra cosa, devuelve como mucho 20 tokens.' },
  { tipo: 'numerica', enunciado: 'En el bloque 8, la entrada de T5 tiene 6 tokens y la de su decodificador, 4. ¿Cuántas distribuciones sobre el vocabulario devuelve?', respuesta: 4, tolerancia: 0.0001,
    explicacion: 'Una por posición de la salida: forma (1, 4, 100).' },
  { tipo: 'opcion', enunciado: 'La ficha de Qwen2.5-0.5B dice que es un modelo base. ¿Qué significa para usarlo?',
    opciones: ['Continúa texto; no recomiendan usarlo para conversar', 'Solo sirve para clasificar', 'No se puede descargar', 'Necesita una GPU'], correcta: 0,
    explicacion: 'Para conversar está la versión Instruct, ajustada después (ia-7.2.2).' }
]);
