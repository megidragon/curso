/* Banco de preguntas de ia-0.2.4 · Derivadas parciales, gradiente y regla de la cadena */
Quiz.registrar('ia-0.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es una derivada parcial?',
    opciones: ['La derivada respecto de una de las entradas, dejando quietas las demás', 'La mitad de una derivada', 'La derivada calculada solo en una parte de la gráfica', 'La suma de las derivadas de todas las entradas'], correcta: 0,
    explicacion: 'Se mueve una sola entrada y las demás se tratan como números fijos. Hay una parcial por cada entrada.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(-4, 4), y = r.int(-4, 4);
      const d = 4 * y;
      return { enunciado: 'Para $f(x, y) = x^2 + 2y^2$, calcula $\\partial f / \\partial y$ en el punto $(' + x + ', ' + y + ')$.', respuesta: d, tolAbs: 0.001,
        explicacion: 'Con $x$ fija, $x^2$ es una constante; la parcial es $4y$, que en $y = ' + y + '$ vale $' + d + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const t = r.pick([[1.5, 1], [3, 2], [4, 0.75], [0.5, 3], [6, 2]]);
      const gx = 2 * t[0], gy = 4 * t[1], n = Math.hypot(gx, gy);
      return { enunciado: 'Para $f(x, y) = x^2 + 2y^2$, el gradiente es $(2x, 4y)$. ¿Qué longitud tiene en el punto $(' + t[0] + ', ' + t[1] + ')$?', respuesta: n,
        explicacion: '$\\nabla f = (' + gx + ', ' + gy + ')$ y su longitud es $\\sqrt{' + gx + '^2 + ' + gy + '^2} = \\sqrt{' + (gx * gx + gy * gy) + '} \\approx ' + n.toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Hacia dónde apunta el gradiente de una función en un punto?',
    opciones: ['En la dirección en la que la función sube más deprisa', 'En la dirección en la que baja más deprisa', 'Siempre hacia el origen', 'A lo largo de la curva de nivel'], correcta: 0,
    explicacion: 'El gradiente apunta cuesta arriba, en la dirección de máximo crecimiento, y es perpendicular a la curva de nivel. Para bajar se va en sentido contrario.' },
  { tipo: 'vf', enunciado: 'El gradiente es perpendicular a las curvas de nivel.', correcta: true,
    explicacion: 'A lo largo de una curva de nivel la función no cambia, y la dirección de máximo cambio es la que la cruza en ángulo recto.' },
  { tipo: 'expresion', enunciado: 'Con la regla de la cadena, deriva $y = (5x + 2)^2$.', respuesta: '10*(5*x+2)', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: 'Dentro $u = 5x + 2$ (derivada 5); fuera $u^2$ (derivada $2u$). Total: $2(5x + 2) \\cdot 5 = 10(5x + 2)$.' },
  { tipo: 'numerica', enunciado: 'Dos engranajes: el primero gira 4 veces lo que la manivela y el segundo 2.5 veces lo que el primero. ¿Cuántas vueltas da el segundo por cada vuelta de la manivela?', respuesta: 10, tolerancia: 0.001,
    explicacion: 'Los efectos encadenados se multiplican: $4 \\times 2.5 = 10$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = r.pick([-2, -1, 1, 2, 3]), y = r.pick([-2, -1, 1, 2]), eta = r.pick([0.1, 0.2]);
      const nx = x - eta * 2 * x;
      return { enunciado: 'Para $f(x, y) = x^2 + 2y^2$, estás en $(' + x + ', ' + y + ')$ y das un paso cuesta abajo con tasa $\\eta = ' + eta + '$. ¿Cuál es la nueva coordenada $x$?', respuesta: Math.round(nx * 1e9) / 1e9,
        explicacion: '$\\partial f/\\partial x = 2x = ' + (2 * x) + '$, así que $x_{\\text{nuevo}} = ' + x + ' - ' + eta + ' \\cdot ' + (2 * x) + ' = ' + (Math.round(nx * 1e9) / 1e9) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'En la retropropagación, ¿por qué se recorre primero la red hacia delante?',
    opciones: ['Para conocer los valores intermedios, que hacen falta para calcular las derivadas locales', 'Para comprobar que no hay errores de sintaxis', 'Porque la regla de la cadena solo funciona hacia delante', 'No hace falta: se va directamente hacia atrás'], correcta: 0,
    explicacion: 'Una derivada local como $dv/du = 2u$ depende de $u$, que solo se conoce después del recorrido hacia delante.' },
  { tipo: 'vf', enunciado: 'Si el gradiente de una función vale $(0, 0)$ en un punto, ese punto es siempre un mínimo.', correcta: false,
    explicacion: 'Puede ser un máximo o un punto de silla: $x^2 - y^2$ tiene gradiente $(0, 0)$ en el origen y no es ni mínimo ni máximo.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>X, Y = np.meshgrid(x, y)</code>?',
    opciones: ['Crea dos tablas con las coordenadas $x$ e $y$ de todos los puntos de una rejilla', 'Multiplica los vectores <code>x</code> e <code>y</code>', 'Dibuja las curvas de nivel', 'Calcula el gradiente'], correcta: 0,
    explicacion: 'Con las dos tablas se puede evaluar una función de dos variables en todos los puntos de la rejilla a la vez, por ejemplo para <code>plt.contour</code>.' },
  { tipo: 'multiple', enunciado: 'Para $f(x, y) = 3xy$, marca las afirmaciones ciertas.',
    opciones: ['$\\partial f/\\partial x = 3y$', '$\\partial f/\\partial y = 3x$', 'En $(1, 2)$ el gradiente es $(6, 3)$', 'En $(1, 2)$ el gradiente es $(3, 6)$'], correctas: [0, 1, 2],
    explicacion: 'Con $y$ fija, $3xy$ es una recta en $x$ de pendiente $3y$; con $x$ fija, de pendiente $3x$. En $(1, 2)$: $(3 \\cdot 2, 3 \\cdot 1) = (6, 3)$.' }
]);
