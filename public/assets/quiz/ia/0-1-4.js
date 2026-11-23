/* Banco de preguntas de ia-0.1.4 · Ver los datos: tablas con pandas y gráficas con Matplotlib */
Quiz.registrar('ia-0.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es un archivo CSV?',
    opciones: ['Un archivo de texto con una tabla: una fila por línea y las columnas separadas por comas', 'Una imagen de una hoja de cálculo', 'Un programa de Python que crea tablas', 'Un formato que solo puede abrir pandas'], correcta: 0,
    explicacion: 'CSV significa «valores separados por comas»: es texto plano que cualquier editor puede abrir.' },
  { tipo: 'opcion', enunciado: '¿Qué gráfico responde mejor a «¿qué relación hay entre la superficie y el precio de un piso?»?',
    opciones: ['Una dispersión (<code>plt.scatter</code>)', 'Un histograma (<code>plt.hist</code>)', 'Una línea (<code>plt.plot</code>) con los pisos en el orden del archivo', 'Ninguno: hay que usar <code>describe</code>'], correcta: 0,
    explicacion: 'La dispersión pone una medida en cada eje y un punto por piso: es la gráfica de la relación entre dos medidas.' },
  { tipo: 'opcion', enunciado: '¿Qué gráfico responde mejor a «¿cómo se reparten las alturas de 500 personas?»?',
    opciones: ['Un histograma', 'Una dispersión', 'Una línea', 'Un gráfico de la media'], correcta: 0,
    explicacion: 'El histograma cuenta cuántos valores caen en cada tramo: muestra cómo se reparte una sola medida.' },
  { tipo: 'vf', enunciado: 'En la salida de <code>describe()</code>, la fila <code>50%</code> es la mediana.', correcta: true,
    explicacion: 'Según la documentación de pandas, el percentil 50 es la mediana: el valor que deja la mitad de los datos por debajo.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve <code>iris[iris[\'especie\'] == \'setosa\']</code>?',
    opciones: ['Las filas de las setosas, con todas sus columnas', 'Una columna de <code>True</code> y <code>False</code>', 'El número de setosas', 'Solo la columna <code>especie</code>'], correcta: 0,
    explicacion: 'La comparación de dentro da <code>True</code>/<code>False</code> por fila; puesta entre corchetes, filtra y deja solo las filas <code>True</code>.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el conjunto Iris.',
    opciones: ['Tiene 150 flores, 50 de cada especie', 'De cada flor hay cuatro medidas en centímetros', 'Lo presentó Ronald Fisher en un artículo de 1936', 'Las tres especies se separan perfectamente con el ancho del sépalo'], correctas: [0, 1, 2],
    explicacion: 'Las tres primeras son datos del conjunto. El ancho del sépalo es justamente la medida en la que las tres especies más se mezclan.' },
  { tipo: 'opcion', enunciado: 'En una tabla de pisos, la media de metros es 113 y la mediana 91. ¿Qué sospechas?',
    opciones: ['Que hay algún valor muy grande (quizá erróneo) que arrastra la media', 'Que la tabla está bien: la media y la mediana nunca coinciden', 'Que faltan datos', 'Que los pisos son muy pequeños'], correcta: 0,
    explicacion: 'Un valor extremo mueve mucho la media y poco la mediana. Una diferencia grande entre ambas es una señal para mirar la gráfica.' },
  { tipo: 'opcion', enunciado: 'Un programa falla con <code>KeyError: \'Precio\'</code> al hacer <code>df[\'Precio\']</code>. ¿Qué compruebas primero?',
    opciones: ['<code>print(df.columns)</code>, para ver el nombre exacto de la columna', 'Que el archivo exista', 'Que hayas llamado a <code>plt.show()</code>', 'Que el precio sea un número'], correcta: 0,
    explicacion: 'El <code>KeyError</code> dice que esa columna no existe: casi siempre es una mayúscula, una tilde o un espacio distinto.' },
  { tipo: 'vf', enunciado: 'Al ejecutar un archivo <code>.py</code>, la gráfica aparece aunque no escribas <code>plt.show()</code>.', correcta: false,
    explicacion: 'En un archivo <code>.py</code> hace falta <code>plt.show()</code>. Solo en un cuaderno Jupyter las figuras se muestran solas.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>iris.groupby(\'especie\').mean()</code>?',
    opciones: ['Calcula la media de cada columna numérica para cada especie', 'Ordena la tabla por especie', 'Cuenta cuántas flores hay de cada especie', 'Calcula una sola media de toda la tabla'], correcta: 0,
    explicacion: 'Separa la tabla en un grupo por especie y calcula las medias dentro de cada grupo. Para contar se usa <code>value_counts()</code>.' },
  { tipo: 'numerica', tolerancia: 0.001, unidad: 'm²',
    generar: function (r) {
      const v = [r.int(60, 110), r.int(60, 110), r.int(60, 110), r.int(60, 110)];
      const err = 10 * r.int(60, 110);
      const todos = v.concat([err]);
      const m = todos.reduce(function (a, b) { return a + b; }, 0) / 5;
      return { enunciado: 'Cinco pisos miden ' + todos.join(', ') + ' m². ¿Cuál es la media de metros (con todos los datos)?', respuesta: m,
        explicacion: 'Suma: $' + todos.join(' + ') + ' = ' + (m * 5) + '$; entre 5: $' + m + '$ m². El ' + err + ' (seguramente un cero de más) la dispara.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const v = [r.int(1, 30), r.int(1, 30), r.int(1, 30), r.int(1, 30), r.int(1, 30)];
      const s = v.slice().sort(function (a, b) { return a - b; });
      return { enunciado: '¿Cuál es la mediana de ' + v.join(', ') + '?', respuesta: s[2],
        explicacion: 'Ordenados: ' + s.join(', ') + '. El del centro (el tercero de cinco) es ' + s[2] + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const f = r.int(20, 500), c = r.int(2, 12);
      return { enunciado: 'Un CSV tiene una primera línea con ' + c + ' nombres de columna y debajo ' + f + ' líneas de datos. ¿Cuántas filas tiene el DataFrame que crea <code>pd.read_csv</code>?', respuesta: f,
        explicacion: 'La primera línea da los nombres de las columnas; las ' + f + ' restantes son las filas. Forma: (' + f + ', ' + c + ').' };
    } }
]);
