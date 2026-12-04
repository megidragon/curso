/* Banco de preguntas de la clase ia-6.1.3 · Tokenización: partir el texto en piezas */
Quiz.registrar('ia-6.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace un tokenizador?',
    opciones: ['Parte el texto en piezas de un vocabulario fijo y da a cada una un número', 'Traduce el texto a otro idioma', 'Corrige las faltas de ortografía', 'Calcula la probabilidad del texto'], correcta: 0,
    explicacion: 'El tokenizador convierte texto en una lista de números (y al revés). La probabilidad la calcula después el modelo de lenguaje.' },
  { tipo: 'multiple', enunciado: 'Marca las ventajas de partir en subpalabras (BPE) frente a partir en palabras enteras.',
    opciones: ['Ninguna palabra queda fuera del vocabulario: las raras se parten en trozos', 'El vocabulario tiene un tamaño fijo que elegimos', 'Las secuencias son más cortas que con caracteres', 'Cada token es siempre una palabra completa'], correctas: [0, 1, 2],
    explicacion: 'Con subpalabras, lo frecuente es una pieza y lo raro se parte, así que el vocabulario es fijo y no hay palabras imposibles. Un token no es siempre una palabra completa: «electroencefalografista» son cinco.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const a = r.int(60, 260), f = r.pick([100, 500, 1000, 5000]);
      return { enunciado: 'Un BPE empieza con ' + a + ' caracteres distintos y aprende ' + f + ' fusiones. ¿Cuántas piezas tiene su vocabulario?',
        respuesta: a + f, explicacion: 'Cada fusión añade una pieza: $' + a + ' + ' + f + ' = ' + (a + f) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const t = r.int(10, 40), c = t * r.int(2, 4) + r.int(0, t - 1);
      return { enunciado: 'Un texto de ' + c + ' caracteres se codifica en ' + t + ' tokens. ¿Cuántos caracteres por token son?',
        respuesta: c / t, explicacion: '$' + c + '/' + t + ' \\approx ' + (c / t).toFixed(2) + '$ caracteres por token.' };
    } },
  { tipo: 'opcion', enunciado: 'En la primera vuelta de BPE sobre «la casa, la masa y la casona», ¿qué par se fusiona?',
    opciones: ['«a» seguida de espacio (4 veces)', '«l» seguida de «a» (3 veces)', '«a» seguida de «s» (3 veces)', '«c» seguida de «a» (2 veces)'], correcta: 0,
    explicacion: 'Gana el par más frecuente: «a␣» aparece 4 veces (bloque 1).' },
  { tipo: 'vf', enunciado: 'Para codificar un texto nuevo con BPE, las fusiones aprendidas se aplican en el mismo orden en que se aprendieron.', correcta: true,
    explicacion: 'Las fusiones posteriores se construyen sobre las anteriores (« de» necesita antes « d»), así que el orden importa.' },
  { tipo: 'opcion', enunciado: '¿Qué ventaja tiene el BPE de bytes (el de GPT-2) sobre un BPE de caracteres?',
    opciones: ['Puede codificar cualquier texto, porque su alfabeto inicial son los 256 bytes posibles', 'Produce siempre menos tokens', 'No necesita entrenamiento', 'Solo funciona con inglés'], correcta: 0,
    explicacion: 'Todo texto UTF-8 es una secuencia de bytes, así que no hay caracteres desconocidos ni hace falta <code>[UNK]</code>.' },
  { tipo: 'opcion', enunciado: 'Con <code>cl100k_base</code>, «1234567» se parte en «123», «456», «7». ¿Por qué complica eso la aritmética?',
    opciones: ['Las cifras se agrupan desde la izquierda, y las cuentas se hacen alineando desde la derecha (unidades, decenas…)', 'Porque los números no tienen token propio', 'Porque el 7 es un token especial', 'Porque los tokens de números son aleatorios'], correcta: 0,
    explicacion: 'Singh y Strouse (2024) muestran que forzar grupos desde la derecha (con comas de miles) mejora mucho la aritmética de GPT-3.5 y GPT-4.' },
  { tipo: 'vf', enunciado: 'Un modelo de lenguaje recibe «strawberry» como diez letras y solo tiene que contar las «r».', correcta: false,
    explicacion: 'Con <code>cl100k_base</code> recibe tres tokens: «str», «aw», «berry». Para contar letras tendría que saber cómo se deletrea cada token.' },
  { tipo: 'opcion', enunciado: '¿Qué hace por defecto <code>enc.encode(\'hola&lt;|endoftext|&gt;\')</code> en <code>tiktoken</code>?',
    opciones: ['Lanza un ValueError porque el texto contiene un token especial no permitido', 'Devuelve el token 100257 al final', 'Borra el token especial y codifica «hola»', 'Lo parte en caracteres sueltos'], correcta: 0,
    explicacion: 'Para evitar que un texto de usuario inyecte tokens especiales, <code>tiktoken</code> se niega salvo que lo permitas con <code>allowed_special</code> o lo trates como texto con <code>disallowed_special=()</code>.' },
  { tipo: 'opcion', enunciado: 'En el ejemplo de la documentación de <code>tokenizers</code>, ¿para qué sirve el pretokenizador <code>Whitespace</code>?',
    opciones: ['Para partir antes en palabras y que ningún token cruce de una palabra a otra', 'Para borrar las tildes', 'Para añadir tokens especiales', 'Para pasar el texto a minúsculas'], correcta: 0,
    explicacion: 'Sin pretokenizador, BPE podría crear tokens como «it is» que juntan dos palabras frecuentes.' },
  { tipo: 'numerica', enunciado: 'Un modelo mira 2 048 tokens hacia atrás. Con un tokenizador de 3.2 caracteres por token, ¿cuántos caracteres de texto «ve»?', respuesta: 6553.6, tolerancia: 0.01,
    explicacion: '$2048 \\times 3.2 = 6553.6$ caracteres. Con caracteres sueltos vería solo 2 048.' }
]);
