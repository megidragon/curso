/* Banco de preguntas de la clase ia-6.3.4 · Construir un GPT pequeño desde cero */
Quiz.registrar('ia-6.3.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿En qué orden pasan los datos por un GPT?',
    opciones: ['Tablas de tokens y posiciones → bloques → normalización final → capa de salida', 'Capa de salida → bloques → tablas', 'Bloques → tablas → softmax → normalización', 'Normalización → capa de salida → bloques → tablas'], correcta: 0,
    explicacion: 'Primero se buscan los vectores (más las posiciones), luego los $L$ bloques, la normalización final y la capa lineal al vocabulario.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const V = r.pick([27, 50, 65, 92, 100, 256, 1000, 5000, 50257]);
      return { enunciado: 'Un GPT recién creado tiene un vocabulario de ' + V + ' tokens. ¿Qué pérdida de entropía cruzada esperas antes de entrenar? (Tres decimales.)',
        respuesta: Math.log(V), explicacion: 'Si reparte la probabilidad por igual, $-\\ln(1/V) = \\ln ' + V + ' = ' + Math.log(V).toFixed(3) + '$.' };
    } },
  { tipo: 'opcion',
    generar: function (r) {
      const B = r.pick([8, 16, 32]), T = r.pick([64, 128, 256]), V = r.pick([65, 92, 100]);
      return { enunciado: 'Un lote de forma (' + B + ', ' + T + ') entra en un GPT con vocabulario ' + V + '. ¿Qué forma tienen los logits?',
        opciones: ['(' + B + ', ' + T + ', ' + V + ')', '(' + B + ', ' + V + ')', '(' + B + ', ' + T + ')', '(' + T + ', ' + V + ')'], correcta: 0,
        explicacion: 'Una lista de ' + V + ' puntuaciones por cada posición de cada fragmento.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([64, 128, 256]), V = r.pick([65, 92, 100]);
      return { enunciado: '¿Cuántos parámetros tiene la capa de salida <code>nn.Linear(' + d + ', ' + V + ')</code>?',
        respuesta: d * V + V, explicacion: '$' + d + '\\cdot' + V + ' + ' + V + ' = ' + (d * V + V) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Al generar texto, de los logits que devuelve el modelo solo se usan los de la última posición.', correcta: true,
    explicacion: 'La última posición predice lo que viene después del texto; las demás predicciones solo sirven al entrenar.' },
  { tipo: 'vf', enunciado: 'Cambiar el número de cabezas $h$ cambia el número de parámetros del GPT.', correcta: false,
    explicacion: 'Las cabezas se reparten el vector de $d$ números; los parámetros de la atención siguen siendo $4d^2 + 4d$.' },
  { tipo: 'opcion', enunciado: 'Un modelo sin entrenar con $V = 5000$ da una pérdida de 0.02. ¿Qué es lo más probable?',
    opciones: ['El modelo ve la respuesta: falla la máscara o los objetivos no están desplazados', 'Está perfectamente entrenado', 'La inicialización es demasiado pequeña', 'El vocabulario es demasiado grande'], correcta: 0,
    explicacion: 'Sin entrenar debería dar $\\ln 5000 \\approx 8.5$. Una pérdida casi nula solo es posible si ve la respuesta.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve <code>ids[:, -modelo.T:]</code> en la función <code>generar</code>?',
    opciones: ['Para no pasar más tokens que filas tiene la tabla de posiciones', 'Para quitar el primer token', 'Para darle la vuelta al texto', 'Para elegir el token más probable'], correcta: 0,
    explicacion: 'Con más de $T$ tokens la tabla de posiciones daría <code>IndexError</code>; se usan solo los últimos $T$.' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace <code>torch.multinomial(p, num_samples=1, generator=g)</code>.',
    opciones: ['Sortea un índice con probabilidades proporcionales a <code>p</code>', 'Con el mismo generador y semilla, repite el resultado', 'Devuelve siempre el índice más probable', 'Exige que <code>p</code> sume exactamente 1'], correctas: [0, 1],
    explicacion: 'Toma los valores como pesos relativos (no hace falta que sumen 1) y el generador fija el azar. Elegir siempre el mayor sería <code>argmax</code>.' },
  { tipo: 'opcion', enunciado: '¿Por qué se inicializan los pesos con desviación 0.02 en lugar de la de PyTorch por defecto para <code>nn.Embedding</code> (1)?',
    opciones: ['Para que los logits iniciales sean parecidos y la pérdida empiece cerca de $\\ln V$', 'Para que el modelo tenga menos parámetros', 'Porque la softmax no admite números grandes', 'Para que el entrenamiento sea determinista'], correcta: 0,
    explicacion: 'Con pesos grandes, los logits iniciales son dispares y el modelo empieza con preferencias al azar: la pérdida inicial subió a 4.6727.' },
  { tipo: 'numerica', enunciado: 'Nuestro GPT tiene $V = 92$, $T = 64$, $d = 128$ y $L = 4$. ¿Cuántos parámetros tiene en total?', respuesta: 825180, tolerancia: 0.0001,
    explicacion: '$11\\,776 + 8192 + 793\\,088 + 256 + 11\\,868 = 825\\,180$.' },
  { tipo: 'opcion', enunciado: 'En el bloque 6, ¿cómo se construyen los objetivos <code>yb</code> a partir del texto?',
    opciones: ['Con el mismo fragmento desplazado una posición', 'Con el fragmento al revés', 'Con caracteres al azar', 'Con el fragmento sin cambios'], correcta: 0,
    explicacion: 'El objetivo de cada posición es el carácter siguiente: <code>datos[i+1 : i+65]</code>.' }
]);
