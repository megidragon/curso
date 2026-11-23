/* Banco de preguntas de ia-0.1.1 · Tu laboratorio: instalar Python y ejecutar tu primer programa */
Quiz.registrar('ia-0.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace el intérprete de Python?',
    opciones: ['Lee un programa y ejecuta sus instrucciones una a una, en orden', 'Escribe programas por ti a partir de una descripción', 'Convierte un programa en un documento de texto con formato', 'Revisa la ortografía de los comentarios'], correcta: 0,
    explicacion: 'El intérprete es el «cocinero» que sigue la receta: lee cada línea del archivo y hace lo que dice, de arriba abajo.' },
  { tipo: 'numerica', enunciado: '¿Qué muestra <code>print(17 // 3)</code>?', respuesta: 5, tolerancia: 0.001,
    explicacion: '<code>//</code> es la división entera: 3 cabe 5 veces en 17 ($5 \\times 3 = 15$) y se descarta lo que sobra.' },
  { tipo: 'numerica', enunciado: '¿Qué muestra <code>print(2 ** 5)</code>?', respuesta: 32, tolerancia: 0.001,
    explicacion: '<code>**</code> es la potencia: $2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$.' },
  { tipo: 'vf', enunciado: 'En Python, <code>x = x + 1</code> es un error porque ningún número es igual a sí mismo más uno.', correcta: false,
    explicacion: 'En Python, <code>=</code> no significa «es igual a», sino «guarda». La línea calcula <code>x + 1</code> y guarda el resultado otra vez en <code>x</code>.' },
  { tipo: 'opcion', enunciado: '¿Qué muestra <code>print(\'3\' + \'4\')</code>?',
    opciones: ['<code>34</code>', '<code>7</code>', '<code>3 4</code>', 'Un <code>TypeError</code>'], correcta: 0,
    explicacion: 'Con comillas, <code>\'3\'</code> y <code>\'4\'</code> son textos, y <code>+</code> entre textos los pega uno detrás de otro.' },
  { tipo: 'opcion', enunciado: 'Un traceback termina en <code>NameError: name \'tempratura\' is not defined</code>. ¿Qué es lo más probable?',
    opciones: ['El nombre de una variable está mal escrito o no se ha creado antes', 'Has dividido entre cero', 'Has mezclado un texto y un número', 'Falta un paréntesis por cerrar'], correcta: 0,
    explicacion: '<code>NameError</code> significa que Python no conoce ese nombre: o está mal escrito o la variable se crea en una línea que no se ha ejecutado.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre los entornos virtuales.',
    opciones: ['Son un directorio con una instalación de Python y sus propios paquetes', 'Se crean con <code>python -m venv .venv</code>', 'Hay que activarlos en cada terminal nueva en la que vayas a trabajar', 'Hacen que los programas se ejecuten más rápido'], correctas: [0, 1, 2],
    explicacion: 'Un entorno virtual aísla las bibliotecas de un proyecto. Se crea con <code>venv</code> y se activa en cada terminal. No tiene nada que ver con la velocidad.' },
  { tipo: 'opcion', enunciado: '¿Dónde está, normalmente, la información más útil de un traceback?',
    opciones: ['En la última línea: el tipo de error y su explicación', 'En la primera línea: <code>Traceback (most recent call last)</code>', 'En el nombre del archivo', 'En ningún sitio: hay que adivinarlo'], correcta: 0,
    explicacion: 'Según la documentación oficial, la última línea indica qué ha sucedido. Se lee de abajo arriba.' },
  { tipo: 'vf', enunciado: 'Python ignora todo lo que va detrás de un <code>#</code> en una línea (salvo que el <code>#</code> esté dentro de un texto entre comillas).', correcta: true,
    explicacion: 'Eso es un comentario: una nota para las personas que el intérprete salta.' },
  { tipo: 'opcion', enunciado: '¿Qué línea convierte correctamente <code>fahrenheit</code> a Celsius?',
    opciones: ['<code>(fahrenheit - 32) / 1.8</code>', '<code>fahrenheit - 32 / 1.8</code>', '<code>1.8 * fahrenheit + 32</code>', '<code>fahrenheit / 1.8 - 32</code>'], correcta: 0,
    explicacion: 'Se despeja $C$ de $F = 1.8C + 32$: $C = (F - 32)/1.8$. Sin paréntesis, Python haría primero la división.' },
  { tipo: 'numerica', tolerancia: 0.001, unidad: '°F',
    generar: function (r) {
      const c = r.int(-20, 45);
      const f = Math.round((1.8 * c + 32) * 1000) / 1000;
      return { enunciado: '¿Cuántos grados Fahrenheit son ' + c + ' °C?', respuesta: f,
        explicacion: '$F = 1.8 \\cdot (' + c + ') + 32 = ' + f + '$ °F.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(20, 99), b = r.int(3, 9);
      return { enunciado: '¿Qué muestra <code>print(' + a + ' % ' + b + ')</code>?', respuesta: a % b,
        explicacion: b + ' cabe ' + Math.floor(a / b) + ' veces en ' + a + ' ($' + Math.floor(a / b) + ' \\times ' + b + ' = ' + Math.floor(a / b) * b + '$) y sobran ' + (a % b) + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(2, 9), k = r.int(2, 5), s = r.int(1, 9);
      return { enunciado: 'Tras ejecutar <code>x = ' + x + '</code>, <code>y = x * ' + k + '</code> y <code>x = x + ' + s + '</code>, ¿qué muestra <code>print(y)</code>?', respuesta: x * k,
        explicacion: '<code>y</code> se calcula cuando <code>x</code> vale ' + x + ': $' + x + ' \\times ' + k + ' = ' + (x * k) + '$. Cambiar <code>x</code> después no cambia <code>y</code>.' };
    } }
]);
