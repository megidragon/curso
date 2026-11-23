/* Banco de preguntas de ia-1.1.2 · Descenso de gradiente: aprender bajando la cuesta */
Quiz.registrar('ia-1.1.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En el descenso de gradiente, ¿por qué se <em>resta</em> el gradiente a los parámetros?',
    opciones: ['Porque el gradiente apunta cuesta arriba y queremos bajar la pérdida', 'Porque el gradiente siempre es positivo', 'Para que los parámetros se hagan más pequeños', 'Porque así se llega al máximo de la pérdida'], correcta: 0,
    explicacion: 'El gradiente indica la dirección en la que la pérdida sube más deprisa. Moverse en sentido contrario la hace bajar. Puede ser positivo o negativo según el parámetro.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.pick([0.5, 1, 1.5, 2, 3]), g = r.pick([-8, -4, -2, 2, 4, 6]), eta = r.pick([0.05, 0.1, 0.25, 0.5]);
      const nuevo = Math.round((w - eta * g) * 1e6) / 1e6;
      return { enunciado: 'Un parámetro vale $w = ' + w + '$ y la derivada de la pérdida respecto a él es $' + g + '$. Con $\\eta = ' + eta + '$, ¿cuánto vale $w$ tras un paso?', respuesta: nuevo,
        explicacion: '$w \\leftarrow ' + w + ' - ' + eta + ' \\cdot (' + g + ') = ' + nuevo + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Puntos $(1, 3)$, $(2, 5)$, $(3, 7)$ y recta con $w = 0$, $b = 0$. ¿Cuánto vale $\\partial L/\\partial b$ para el ECM?', respuesta: -10, tolerancia: 0.001,
    explicacion: 'Errores $\\hat{y} - y$: $-3, -5, -7$. $\\frac{2}{3}(-3 - 5 - 7) = \\frac{2}{3}(-15) = -10$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = [1, 2], y = [r.int(1, 6), r.int(1, 6)], w = r.int(0, 2), b = r.int(0, 2);
      const e = [w * x[0] + b - y[0], w * x[1] + b - y[1]];
      const gw = e[0] * x[0] + e[1] * x[1];
      return { enunciado: 'Dos puntos $(1, ' + y[0] + ')$ y $(2, ' + y[1] + ')$, recta con $w = ' + w + '$ y $b = ' + b + '$. Calcula $\\frac{\\partial L}{\\partial w} = \\frac{2}{n}\\sum (\\hat{y}_i - y_i)\\,x_i$.', respuesta: gw,
        explicacion: 'Errores: $' + e[0] + '$ y $' + e[1] + '$. Con $n = 2$, $\\frac{2}{2}(' + e[0] + ' \\cdot 1 + ' + e[1] + ' \\cdot 2) = ' + gw + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'La curva de pérdida sube época a época y acaba en <code>inf</code>. ¿Qué es lo más probable?',
    opciones: ['La tasa de aprendizaje es demasiado grande', 'La tasa de aprendizaje es demasiado pequeña', 'Faltan épocas', 'Los datos tienen poco ruido'], correcta: 0,
    explicacion: 'Con pasos demasiado largos se salta de una ladera a otra cada vez más arriba: diverge. Una tasa pequeña haría bajar la pérdida despacio, no subir.' },
  { tipo: 'vf', enunciado: 'En el fondo del valle de la pérdida, las derivadas parciales valen cero y los parámetros dejan de moverse.', correcta: true,
    explicacion: 'Cada paso mueve el parámetro $-\\eta$ por su derivada. Si la derivada es 0, el paso es 0.' },
  { tipo: 'vf', enunciado: 'Una época y una iteración son siempre lo mismo.', correcta: false,
    explicacion: 'Solo coinciden si cada paso usa todos los datos, como en esta clase. Con lotes, una época (pasada completa por los datos) contiene varias iteraciones (pasos).' },
  { tipo: 'numerica', enunciado: 'Con la pérdida $L(w) = 2\\,(w - 5)^2$, ¿por qué número queda multiplicada la distancia al mínimo en cada paso si $\\eta = 0.1$?', respuesta: 0.6, tolerancia: 0.001,
    explicacion: 'El factor es $1 - 2a\\eta$ con $a = 2$: $1 - 2 \\cdot 2 \\cdot 0.1 = 0.6$. Converge, conservando el 60 % de la distancia en cada paso.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto del gradiente del ECM de una recta.',
    opciones: ['Se obtiene con la regla de la cadena: derivada del cuadrado por derivada del error', 'En $\\partial L/\\partial w$ cada error se multiplica por su $x_i$', 'Si todos los errores son cero, el gradiente es cero', 'Depende de la tasa de aprendizaje'], correctas: [0, 1, 2],
    explicacion: 'El gradiente solo depende de los datos y de los parámetros actuales. La tasa interviene después, al decidir lo largo del paso.' },
  { tipo: 'opcion', enunciado: '¿Qué línea actualiza bien <code>w</code> en el bucle de entrenamiento?',
    opciones: ['<code>w = w - tasa * d_w</code>', '<code>w = w + tasa * d_w</code>', '<code>w = tasa * d_w</code>', '<code>w = w - d_w / tasa</code>'], correcta: 0,
    explicacion: 'El nuevo valor es el actual menos la tasa por la derivada. Sumar haría subir la pérdida; las otras dos no dependen bien del valor actual o del tamaño del paso.' },
  { tipo: 'opcion', enunciado: 'Con $\\eta = 0.05$ la pérdida de los pisos baja, pero tras 1000 épocas aún no ha llegado al mínimo. ¿Qué harías?',
    opciones: ['Subir la tasa (sin pasarse) o entrenar más épocas', 'Bajar la tasa a 0.005', 'Cambiar el signo del paso', 'Nada: el mínimo no existe'], correcta: 0,
    explicacion: 'Es convergencia lenta: con más épocas o pasos algo mayores se llega. Con 10000 épocas y $\\eta = 0.05$ se alcanza la recta óptima.' }
]);
