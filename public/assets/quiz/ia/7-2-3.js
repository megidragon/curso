/* Banco de preguntas de la clase ia-7.2.3 · Diseñar instrucciones (prompts) */
Quiz.registrar('ia-7.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué información puede usar un modelo de lenguaje al responder a tu instrucción?',
    opciones: ['Solo lo que hay en su contexto y lo que aprendió al entrenarse', 'Todo lo que hay en tu ordenador', 'Lo que hablaste con él en otra conversación anterior', 'Cualquier página web actual'], correcta: 0,
    explicacion: 'El modelo recibe un único texto (la plantilla con tus mensajes). Lo que no está ahí ni en sus pesos no existe para él.' },
  { tipo: 'vf', enunciado: 'Si una respuesta pasa el validador de formato (claves, tipos y fechas correctos), sus datos son correctos.', correcta: false,
    explicacion: 'El formato puede ser perfecto y el dato, equivocado: <code>"total": 80.0</code> es un número válido, pero era la base imponible. Para eso está la comparación con la respuesta esperada.' },
  { tipo: 'multiple', enunciado: 'Marca los textos que <code>json.loads</code> rechaza.',
    opciones: ['<code>{"total": 121,00}</code>', '<code>Aquí tienes: {"total": 121.0}</code>', "<code>{'total': 121.0}</code>", '<code>{"total": 121.0, "nota": null}</code>'], correctas: [0, 1, 2],
    explicacion: 'La coma decimal, el texto delante y las comillas simples no son JSON válido. <code>null</code> sí lo es: se convierte en <code>None</code>.' },
  { tipo: 'opcion', enunciado: 'Quieres pedir el razonamiento paso a paso y, a la vez, leer un JSON con código. ¿Qué haces?',
    opciones: ['Pedir que el JSON vaya entre etiquetas, como <code>&lt;json&gt;</code> y <code>&lt;/json&gt;</code>, y leer solo lo de dentro', 'Pedir solo el JSON y no el razonamiento, siempre', 'Leer la respuesta entera con <code>json.loads</code>', 'Pedir el razonamiento en JSON'], correcta: 0,
    explicacion: 'El razonamiento queda fuera de las etiquetas y el programa extrae lo de dentro: es la versión v5 de la clase.' },
  { tipo: 'opcion', enunciado: '¿Qué es el aprendizaje con pocos ejemplos (<em>few-shot</em>) en una instrucción?',
    opciones: ['Incluir en el texto de la instrucción uno o varios ejemplos resueltos de la tarea', 'Entrenar el modelo con pocos ejemplos durante unos minutos', 'Pedir respuestas cortas', 'Usar un modelo pequeño'], correcta: 0,
    explicacion: 'Brown y otros (2020) mostraron que GPT-3 hace tareas a partir de demostraciones dadas solo como texto, sin cambiar ningún peso.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.pick([4, 5, 8, 10]), bien = r.int(Math.ceil(n * 5 * 0.5), n * 5);
      return { enunciado: 'Una versión de la instrucción se prueba con ' + n + ' facturas de 5 campos cada una y acierta ' + bien + ' campos. ¿Qué fracción de campos acierta? (Número entre 0 y 1.)',
        respuesta: bien / (5 * n), explicacion: 'Hay $' + n + ' \\cdot 5 = ' + (5 * n) + '$ campos; $' + bien + '/' + (5 * n) + ' = ' + (bien / (5 * n)).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.5,
    generar: function (r) {
      const largo = r.pick([561, 734, 804]), extra = r.pick([100, 150, 173, 200]), mes = r.pick([30, 50, 100]);
      return { enunciado: 'Una instrucción de ' + largo + ' caracteres se alarga con un ejemplo de ' + extra + ' caracteres. Si la usas con ' + mes + ' facturas al mes, ¿cuántos caracteres de más envías al mes por culpa del ejemplo?',
        respuesta: extra * mes, explicacion: 'El ejemplo va en cada petición: $' + extra + ' \\cdot ' + mes + ' = ' + (extra * mes) + '$ caracteres. La longitud inicial no influye.' };
    } },
  { tipo: 'vf', enunciado: 'Para comparar dos instrucciones de forma justa, conviene generar con muestreo aleatorio y una temperatura alta.', correcta: false,
    explicacion: 'Al revés: decodificación voraz (<code>do_sample=False</code>) o semilla fija, para que la diferencia se deba a la instrucción y no al azar.' },
  { tipo: 'opcion', enunciado: 'El validador de la clase rechaza la fecha <code>"2025-02-30"</code>. ¿Por qué?',
    opciones: ['Tiene la forma AAAA-MM-DD, pero el 30 de febrero no existe y <code>date.fromisoformat</code> lanza <code>ValueError</code>', 'Porque no lleva barras', 'Porque es una fecha futura', 'Porque <code>json.loads</code> no lee fechas'], correcta: 0,
    explicacion: 'La expresión regular comprueba la forma y <code>date.fromisoformat</code>, que la fecha exista.' },
  { tipo: 'multiple', enunciado: 'Con la tabla del bloque 8 (respuestas de ejemplo escritas a mano), marca lo que es cierto.',
    opciones: ['La v1 no produce ningún JSON', 'La v5 no tiene ningún JSON estricto, por el razonamiento delante', 'La v3 tiene el formato válido en los 4 casos pero solo 1 caso perfecto', 'La tabla demuestra que la v5 es la mejor con cualquier modelo'], correctas: [0, 1, 2],
    explicacion: 'Las respuestas son de ejemplo y solo prueban que el arnés mide lo que debe. Qué versión gana con un modelo real lo dice el bloque 10.' },
  { tipo: 'opcion', enunciado: 'La v2 da <code>"fecha": "30-06-2024"</code> y la v3, <code>"fecha": "2025-02-15"</code> en una factura con fecha 15/01 y vencimiento 15/02. ¿Qué tipo de fallo es cada uno?',
    opciones: ['El de v2 es de formato y el de v3, de contenido', 'Los dos son de formato', 'Los dos son de contenido', 'El de v2 es de contenido y el de v3, de formato'], correcta: 0,
    explicacion: '«30-06-2024» no tiene la forma AAAA-MM-DD; «2025-02-15» la tiene, pero es el vencimiento, no la emisión.' },
  { tipo: 'vf', enunciado: 'Afinar una instrucción mirando siempre los mismos casos con que luego la evalúas puede «sobreajustarla» a esos casos.', correcta: true,
    explicacion: 'Igual que con los modelos: conviene reservar casos que no miras mientras afinas.' }
]);
