/* Banco de preguntas de la clase ia-2.2.1 · El grafo de cálculo y la regla de la cadena */
Quiz.registrar('ia-2.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En un nodo suma $d = p + c$, ¿qué gradiente recibe $c$ si a $d$ le llega un gradiente de 8?',
    opciones: ['8', '1', '$8 \\cdot p$', '0'], correcta: 0,
    explicacion: 'La derivada local de la suma respecto a cada entrada es 1, así que la suma reparte el gradiente que le llega, igual, a todas sus entradas: $8 \\cdot 1 = 8$.' },
  { tipo: 'opcion', dificultad: 1, enunciado: 'En un nodo producto $p = a \\cdot b$, ¿cuál es la derivada local $\\partial p/\\partial a$?',
    opciones: ['$b$', '$a$', '1', '$a \\cdot b$'], correcta: 0,
    explicacion: 'Si $a$ sube una unidad, $p$ cambia $b$ unidades. En el producto, cada entrada recibe el valor de la <em>otra</em>.' },
  { tipo: 'vf', enunciado: 'Si una variable se usa en dos nodos distintos, su gradiente es la suma de las contribuciones que le llegan por cada uno.', correcta: true,
    explicacion: 'Es la regla de la cadena para varias variables: un cambio en la variable afecta a la salida por los dos caminos, y los efectos se suman.' },
  { tipo: 'vf', enunciado: 'La diferenciación automática es lo mismo que calcular las derivadas con diferencias finitas.', correcta: false,
    explicacion: 'No: la diferenciación automática combina derivadas locales exactas con la regla de la cadena. Las diferencias finitas mueven las entradas un poco y son solo una aproximación; aquí las usamos para comprobar.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-3, 3), b = r.int(-3, 3), c = r.int(-5, 5);
      const d = a * b + c, res = 2 * d * b;
      return { enunciado: 'Con $f = (a\\cdot b + c)^2$, $a = ' + a + '$, $b = ' + b + '$ y $c = ' + c + '$, calcula $\\partial f/\\partial a$.',
        respuesta: res === 0 ? 0 : res,
        explicacion: 'Hacia delante: $d = a b + c = ' + d + '$. Hacia atrás: $\\partial f/\\partial d = 2d = ' + (2 * d) + '$; la suma lo pasa igual al producto, y el producto lo multiplica por $b$: $' + (2 * d) + ' \\cdot (' + b + ') = ' + res + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(-3, 3);
      const q = a * b + a, res = 2 * q * (b + 1);
      return { enunciado: 'Con $g = (a\\cdot b + a)^2$, $a = ' + a + '$ y $b = ' + b + '$, calcula $\\partial g/\\partial a$ (la $a$ se usa en dos sitios).',
        respuesta: res === 0 ? 0 : res,
        explicacion: '$q = ab + a = ' + q + '$ y $\\partial g/\\partial q = 2q = ' + (2 * q) + '$. Camino del producto: $' + (2 * q) + ' \\cdot b = ' + (2 * q * b) + '$. Camino directo: $' + (2 * q) + '$. Suma: $' + res + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Con $f = d^2$ y $d = 4$, ¿cuánto vale la derivada local $\\partial f/\\partial d$?', respuesta: 8, tolerancia: 0.001,
    explicacion: 'La regla de la potencia: $n\\,d^{n-1} = 2 \\cdot 4 = 8$.' },
  { tipo: 'opcion', enunciado: '¿Con qué valor empieza la pasada hacia atrás en la salida $f$?',
    opciones: ['$\\partial f/\\partial f = 1$', '$\\partial f/\\partial f = 0$', 'El valor de $f$', 'La derivada numérica de $f$'], correcta: 0,
    explicacion: 'La derivada de algo respecto a sí mismo es 1: si $f$ sube una unidad, $f$ sube una unidad. A partir de ahí se multiplica por las derivadas locales.' },
  { tipo: 'opcion', enunciado: '¿Qué línea de Python estima mejor la derivada de <code>f</code> en <code>x</code>?',
    opciones: ['<code>(f(x + 1e-5) - f(x - 1e-5)) / 2e-5</code>', '<code>(f(x + 1e-5) - f(x - 1e-5)) / 1e-5</code>', '<code>(f(x + 1) - f(x)) / 1e-5</code>', '<code>f(x) / x</code>'], correcta: 0,
    explicacion: 'Es la diferencia centrada: la distancia entre $x - h$ y $x + h$ es $2h$, y hay que dividir entre ella. La segunda opción olvida el 2; la tercera mezcla dos pasos distintos.' },
  { tipo: 'multiple', enunciado: 'Marca todo lo que es cierto sobre la pasada hacia atrás en modo inverso.',
    opciones: ['Recorre el grafo de la salida hacia las entradas', 'Necesita los valores guardados de la pasada hacia delante', 'Da en una sola pasada la derivada respecto a todas las entradas', 'Necesita repetir el cálculo completo una vez por cada entrada'], correctas: [0, 1, 2],
    explicacion: 'Va de la salida a las entradas, usa valores intermedios (la derivada del producto necesita las entradas) y da todas las derivadas a la vez. Repetir el cálculo por cada entrada es lo que hacen las diferencias finitas.' },
  { tipo: 'vf', enunciado: 'Si en el nodo producto $p = a\\cdot b$ la entrada $b$ vale 0, el gradiente que llega a $a$ por ese nodo es 0.', correcta: true,
    explicacion: 'La derivada local respecto a $a$ es $b = 0$: con $b = 0$, mover $a$ no cambia $p$, y ese camino no transmite nada.' }
]);
