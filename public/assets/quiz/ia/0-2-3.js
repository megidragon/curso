/* Banco de preguntas de ia-0.2.3 · La derivada */
Quiz.registrar('ia-0.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué mide la derivada de una función en un punto?',
    opciones: ['La pendiente de la curva en ese punto: cuánto cambia la salida por cada pequeño cambio de la entrada', 'El valor de la función en ese punto', 'El área bajo la curva', 'El punto donde la curva corta el eje vertical'], correcta: 0,
    explicacion: 'La derivada es la pendiente de la recta tangente: la sensibilidad de la salida a la entrada en ese punto.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x1 = r.int(-5, 2), x2 = x1 + r.int(1, 5), y1 = r.int(-6, 6), y2 = r.int(-6, 6);
      const m = (y2 - y1) / (x2 - x1);
      return { enunciado: 'Calcula la pendiente de la recta que pasa por $(' + x1 + ', ' + y1 + ')$ y $(' + x2 + ', ' + y2 + ')$.', respuesta: Math.abs(m) < 1e-12 ? 0 : m, tolAbs: 0.001,
        explicacion: '$m = \\frac{' + y2 + ' - (' + y1 + ')}{' + x2 + ' - (' + x1 + ')} = \\frac{' + (y2 - y1) + '}{' + (x2 - x1) + '}$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const k = r.int(2, 6), n = r.int(2, 4), a = r.int(1, 3);
      const d = k * n * Math.pow(a, n - 1);
      return { enunciado: 'Con las reglas de derivación, calcula la derivada de $f(x) = ' + k + 'x^{' + n + '}$ en $x = ' + a + '$.', respuesta: d,
        explicacion: '$f\'(x) = ' + k + ' \\cdot ' + n + 'x^{' + (n - 1) + '} = ' + (k * n) + 'x^{' + (n - 1) + '}$, y en $x = ' + a + '$ vale $' + d + '$.' };
    } },
  { tipo: 'expresion', enunciado: 'Escribe la derivada de $f(x) = x^2 + 5x - 1$.', respuesta: '2*x+5', variables: ['x'], dominio: { x: [-3, 3] },
    explicacion: 'Regla de la suma: $(x^2)\' = 2x$, $(5x)\' = 5$ y $(-1)\' = 0$. Total: $2x + 5$.' },
  { tipo: 'vf', enunciado: 'En el fondo de un valle de una curva suave, la derivada vale 0.', correcta: true,
    explicacion: 'En el fondo la tangente es horizontal: la curva deja de bajar y empieza a subir, y la pendiente vale 0.' },
  { tipo: 'vf', enunciado: 'Si la derivada de una función vale 0 en un punto, ese punto es siempre una cima o un valle.', correcta: false,
    explicacion: 'No siempre: $x^3$ tiene derivada $3x^2 = 0$ en $x = 0$, pero ahí ni hay cima ni valle; la curva se aplana y sigue subiendo.' },
  { tipo: 'opcion', enunciado: 'La derivada del error de un modelo respecto a su ajuste $w$ vale $-4$ en el punto actual. ¿Qué conviene hacer?',
    opciones: ['Aumentar $w$, porque el error baja hacia la derecha', 'Disminuir $w$', 'No tocar $w$: ya estamos en el mínimo', 'Cambiar $w$ por $-4$'], correcta: 0,
    explicacion: 'Pendiente negativa: al aumentar $w$ el error baja. La regla $w - \\eta E\'(w)$ con $E\' = -4$ aumenta $w$.' },
  { tipo: 'numerica', enunciado: 'Aproxima la derivada de $f(x) = x^2$ en $x = 2$ con la diferencia hacia delante y $h = 0.1$.', respuesta: 4.1, tolerancia: 0.001,
    explicacion: '$(2.1^2 - 2^2)/0.1 = (4.41 - 4)/0.1 = 4.1$. La exacta es 4: el error de la diferencia hacia delante es $h = 0.1$.' },
  { tipo: 'opcion', enunciado: '¿Por qué la diferencia central suele ser mejor que la hacia delante?',
    opciones: ['Su error baja mucho más deprisa al reducir $h$ (al dividir $h$ entre 10, el error se divide por unas 100)', 'Porque no necesita evaluar la función', 'Porque funciona con $h = 0$', 'No es mejor: dan siempre lo mismo'], correcta: 0,
    explicacion: 'Al usar un punto a cada lado, los errores de los dos lados se compensan en buena parte. En el bloque 3, con $h = 0.001$, la central fue unas 3000 veces más precisa.' },
  { tipo: 'opcion', enunciado: 'Calculas una derivada numérica con <code>h = 1e-14</code> y sale peor que con <code>h = 1e-5</code>. ¿Por qué?',
    opciones: ['Por los redondeos: al restar dos números casi iguales se pierden casi todas las cifras exactas', 'Porque la fórmula exige $h \\gt 1$', 'Porque la derivada no existe', 'Por un error de sintaxis'], correcta: 0,
    explicacion: 'Con $h$ diminuto, $f(a + h)$ y $f(a - h)$ coinciden en casi todas sus cifras, y la resta deja sobre todo error de redondeo, que luego se divide entre un $h$ diminuto.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.pick([-4, -2, -1, 0, 3, 5, 6, 8]), eta = r.pick([0.1, 0.25, 0.5]);
      const nuevo = w - eta * 2 * (w - 2);
      return { enunciado: 'El error es $E(w) = (w - 2)^2 + 1$, con derivada $E\'(w) = 2(w - 2)$. Estás en $w = ' + w + '$ y la tasa es $\\eta = ' + eta + '$. ¿Cuánto vale $w$ tras un paso?', respuesta: Math.abs(nuevo) < 1e-12 ? 0 : nuevo, tolAbs: 0.001,
        explicacion: '$E\'(' + w + ') = ' + (2 * (w - 2)) + '$, así que $w_{\\text{nuevo}} = ' + w + ' - ' + eta + ' \\cdot (' + (2 * (w - 2)) + ') = ' + nuevo + '$.' };
    } },
  { tipo: 'multiple', enunciado: 'La posición de un patinete es $s(t) = 2t + 0.5t^2$ metros. Marca las afirmaciones ciertas.',
    opciones: ['Su velocidad es $s\'(t) = 2 + t$ m/s', 'En $t = 4$ s va a 6 m/s', 'Su velocidad es siempre 2 m/s', 'La velocidad es la derivada de la posición respecto del tiempo'], correctas: [0, 1, 3],
    explicacion: '$s\'(t) = 2 + 0.5 \\cdot 2t = 2 + t$; en $t = 4$, $6$ m/s. La velocidad cambia con el tiempo (acelera), así que no es siempre 2.' }
]);
