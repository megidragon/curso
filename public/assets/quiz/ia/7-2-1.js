/* Banco de preguntas de la clase ia-7.2.1 · Ajuste fino: completo y eficiente (LoRA) */
Quiz.registrar('ia-7.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es el ajuste fino de un modelo?',
    opciones: ['Seguir entrenando un modelo ya entrenado con datos de una tarea nueva', 'Entrenar un modelo desde cero con más datos', 'Reducir el número de bits de cada peso', 'Escribir mejor la instrucción'], correcta: 0,
    explicacion: 'Se parte de los pesos preentrenados y se sigue entrenando, normalmente con pocos datos de la tarea nueva.' },
  { tipo: 'opcion', enunciado: 'En LoRA, ¿qué se entrena?',
    opciones: ['Solo dos matrices pequeñas $A$ y $B$ añadidas junto a algunas capas; el peso original queda congelado', 'Todos los pesos, pero con menos precisión', 'Solo la última capa', 'Solo los sesgos'], correcta: 0,
    explicacion: '$h = W_0 x + \\frac{\\alpha}{r} B A x$: $W_0$ no cambia; se entrenan $A$ y $B$.' },
  { tipo: 'vf', enunciado: 'Recién creado un adaptador LoRA con la iniciación por defecto, el modelo da exactamente las mismas salidas que el original.', correcta: true,
    explicacion: '$B$ empieza a cero, así que $B A x = 0$. El bloque 1 lo comprueba con <code>torch.allclose</code>.' },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const d = r.pick([256, 512, 768, 1024]), k = r.pick([256, 512, 1024, 2048]), rr = r.pick([1, 2, 4, 8, 16]);
      return { enunciado: 'Una capa lineal de ' + k + ' entradas y ' + d + ' salidas. ¿Cuántos números entrena LoRA con $r = ' + rr + '$?',
        respuesta: rr * (d + k), explicacion: '$r(k + d) = ' + rr + ' \\cdot (' + k + ' + ' + d + ') = ' + (rr * (d + k)) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const rr = r.pick([2, 4, 8, 16, 32]), a = r.pick([8, 16, 32]);
      return { enunciado: '¿Qué escala $\\alpha / r$ aplica <code>peft</code> con <code>r=' + rr + '</code> y <code>lora_alpha=' + a + '</code>?',
        respuesta: a / rr, explicacion: 'La escala es $\\alpha / r = ' + a + '/' + rr + ' = ' + (a / rr) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'El producto de una matriz de $512 \\times 4$ por otra de $4 \\times 512$, ¿qué rango puede tener como mucho?',
    opciones: ['4', '512', '8', '262 144'], correcta: 0,
    explicacion: '$\\operatorname{rango}(BA) \\le r = 4$, aunque el producto tenga $512 \\times 512$ números.' },
  { tipo: 'opcion', enunciado: 'En el bloque 2, el cambio que pide la tarea tiene rango 2. ¿Qué pasa con LoRA de rango 1?',
    opciones: ['El error baja pero se queda lejos de cero: un cambio de rango 1 no puede imitar uno de rango 2', 'Llega a error cero, igual que con rango 2', 'El error sube', 'No se puede entrenar'], correcta: 0,
    explicacion: 'Con $r = 1$ el error se quedó en 0.736; desde $r = 2$, prácticamente cero.' },
  { tipo: 'multiple', enunciado: 'Con la misma tasa y los mismos pasos (bloques 5 a 7), marca lo que es cierto.',
    opciones: ['El ajuste completo bajó más la pérdida de los apuntes', 'El ajuste completo subió más la pérdida del <em>Quijote</em>', 'Con LoRA apagado se recupera exactamente la pérdida del modelo base', 'LoRA entrenó los 825 180 parámetros'], correctas: [0, 1, 2],
    explicacion: 'LoRA entrenó 65 536 parámetros. El ajuste completo aprendió más y olvidó más; apagando el adaptador, la pérdida del <em>Quijote</em> vuelve a 2.233.' },
  { tipo: 'opcion', enunciado: '¿Qué es el olvido catastrófico?',
    opciones: ['Que una red pierda de golpe lo aprendido al aprender algo nuevo', 'Que el modelo no recuerde la conversación anterior', 'Que se borren los pesos al guardar', 'Que la pérdida sea <code>nan</code>'], correcta: 0,
    explicacion: 'Término de McCloskey y Cohen (1989). En la clase, la pérdida sobre el <em>Quijote</em> sube al ajustar con los apuntes.' },
  { tipo: 'opcion', enunciado: '<code>get_peft_model</code> lanza «Target modules {\'q_proj\'} not found in the base model». ¿Qué haces?',
    opciones: ['Mirar los nombres reales con <code>named_modules()</code> y ponerlos en <code>target_modules</code>', 'Subir el rango', 'Bajar la tasa de aprendizaje', 'Usar <code>merge_and_unload()</code>'], correcta: 0,
    explicacion: 'Los nombres de las capas dependen del modelo: en nuestro GPT son <code>qkv</code>, <code>proy</code>, <code>mlp.0</code> y <code>mlp.2</code>.' },
  { tipo: 'vf', enunciado: 'Tras <code>merge_and_unload()</code>, el modelo es igual de rápido que el original, porque cada capa vuelve a ser una sola matriz.', correcta: true,
    explicacion: 'Se suma $\\frac{\\alpha}{r} B A$ a $W_0$ y se quitan las capas extra; por eso LoRA no añade coste al usarlo.' },
  { tipo: 'numerica', tolerancia: 0.5, enunciado: 'Según el artículo de LoRA, ¿cuántas veces menos parámetros entrenables necesita LoRA frente al ajuste completo de GPT-3 175B con Adam?', respuesta: 10000,
    explicacion: 'El resumen del artículo de Hu y otros (2021) habla de 10 000 veces menos parámetros entrenables y 3 veces menos memoria de GPU.' }
]);
