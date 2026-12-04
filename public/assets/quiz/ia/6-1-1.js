/* Banco de preguntas de la clase ia-6.1.1 · ¿Qué es un modelo de lenguaje? */
Quiz.registrar('ia-6.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué calcula un modelo de lenguaje?',
    opciones: ['La probabilidad de cada posible siguiente token dado el texto anterior', 'La traducción de un texto a otro idioma', 'El número de palabras de un texto', 'Si un texto tiene faltas de ortografía'], correcta: 0,
    explicacion: 'Un modelo de lenguaje da $P(x_t \\mid x_1, \\dots, x_{t-1})$: un reparto de probabilidad sobre lo que puede venir después. Traducir o corregir son usos que se pueden construir encima.' },
  { tipo: 'vf', enunciado: 'La regla de la cadena de la probabilidad es una aproximación: solo vale si cada token depende únicamente del anterior.', correcta: false,
    explicacion: 'La regla de la cadena es exacta. Lo aproximado es nuestro modelo, que sustituye $P(x_t \\mid x_1,\\dots,x_{t-1})$ por $P(x_t \\mid x_{t-1})$.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const a = r.int(5, 40), b = r.int(5, 40), c = r.int(5, 40), d = r.int(1, 20);
      const tot = a + b + c + d;
      return { enunciado: 'Tras la letra «r» se han contado: «a» ' + a + ' veces, «e» ' + b + ', «o» ' + c + ' y el final ' + d + '. ¿Cuánto vale $P(\\text{e} \\mid \\text{r})$?',
        respuesta: b / tot, explicacion: 'Total de pares que empiezan por «r»: $' + tot + '$. Así que $P(\\text{e} \\mid \\text{r}) = ' + b + '/' + tot + ' \\approx ' + (b / tot).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const p = [r.pick([0.1, 0.2, 0.25]), r.pick([0.3, 0.4, 0.5]), r.pick([0.2, 0.5, 0.8])];
      const prod = p[0] * p[1] * p[2];
      return { enunciado: 'Un modelo da a los tres pasos de una palabra las probabilidades ' + p.join(', ') + '. ¿Qué probabilidad tiene la palabra entera?',
        respuesta: prod, explicacion: 'Por la regla de la cadena se multiplican: $' + p.join(' \\cdot ') + ' = ' + prod.toPrecision(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Con el modelo de una letra de contexto entrenado con los municipios, «madrid» sale menos probable que «zelá». ¿Por qué?',
    opciones: ['Porque es más largo: cada letra extra multiplica por un número menor que 1', 'Porque «madrid» no está en la lista de municipios', 'Porque la «m» no aparece nunca al principio', 'Porque el modelo tiene un error de programación'], correcta: 0,
    explicacion: 'Una palabra de 6 letras tiene 7 factores y una de 4 tiene 5; cada factor es menor que 1. Comparar probabilidades de secuencias de distinta longitud es injusto; en ia-6.1.2 se divide entre el número de pasos.' },
  { tipo: 'multiple', enunciado: 'Marca los pasos del bucle de generación de texto.',
    opciones: ['Predecir las probabilidades del siguiente token', 'Elegir un token según esas probabilidades', 'Añadirlo al texto y repetir', 'Ordenar alfabéticamente los tokens generados'], correctas: [0, 1, 2],
    explicacion: 'Generar es predecir, elegir, añadir y repetir hasta el token de fin. Ordenar no forma parte del bucle.' },
  { tipo: 'opcion', enunciado: '¿Por qué se añade un «.» al principio y al final de cada nombre antes de contar pares?',
    opciones: ['Para que el modelo aprenda cómo empiezan y cómo terminan los nombres', 'Para que Python no dé error con las cadenas vacías', 'Para separar las palabras de los nombres compuestos', 'Para que todas las probabilidades sumen 1'], correcta: 0,
    explicacion: 'Con el «.» inicial el modelo aprende la primera letra; con el final aprende cuándo parar. Sin el final, al generar nunca saldría el token «fin».' },
  { tipo: 'vf', enunciado: 'Si un par de letras no aparece nunca en los datos, el modelo de conteos da probabilidad 0 a cualquier nombre que lo contenga.', correcta: true,
    explicacion: 'Basta un factor 0 en el producto de la regla de la cadena para que todo sea 0. Es el problema que resuelve el suavizado de ia-6.1.2.' },
  { tipo: 'opcion', enunciado: '¿Qué imprime <code>{}.get((\'q\', \'z\'), 0)</code>?',
    opciones: ['0', 'KeyError', 'None', "('q', 'z')"], correcta: 0,
    explicacion: '<code>get</code> devuelve el valor por defecto (aquí 0) si la clave no está. Con corchetes, <code>d[(\'q\', \'z\')]</code>, saltaría un <code>KeyError</code>.' },
  { tipo: 'opcion', enunciado: '¿Por qué se suele sumar logaritmos en lugar de multiplicar probabilidades?',
    opciones: ['Porque el producto de muchas probabilidades pequeñas se vuelve tan pequeño que el ordenador lo redondea a 0', 'Porque los logaritmos son siempre positivos', 'Porque así las probabilidades suman 1', 'Porque multiplicar es más lento que sumar en Python'], correcta: 0,
    explicacion: 'El logaritmo de un producto es la suma de logaritmos, y la suma de números negativos moderados no se sale del rango de los decimales del ordenador.' },
  { tipo: 'multiple', enunciado: 'Para predecir muy bien la siguiente palabra de textos variados, un modelo necesita…',
    opciones: ['Gramática (concordancias, orden de las palabras)', 'Hechos del mundo (capitales, personajes)', 'Algo de razonamiento (pequeñas cuentas)', 'Saber el nombre de quien escribe'], correctas: [0, 1, 2],
    explicacion: 'Las tres primeras ayudan a acertar la continuación. El nombre del autor no hace falta. Por eso una tarea tan simple obliga a aprender tanto.' },
  { tipo: 'numerica', enunciado: 'En el modelo diminuto entrenado con «ana», «ama» y «ala», ¿qué probabilidad tiene el nombre de una sola letra «a»?', respuesta: 0.5, tolerancia: 0.001,
    explicacion: 'Dos pasos: «.→a» con probabilidad 1 y «a→.» con probabilidad $3/6 = 0.5$. Producto: $0.5$.' }
]);
