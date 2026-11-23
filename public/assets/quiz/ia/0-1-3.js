/* Banco de preguntas de ia-0.1.3 · NumPy: vectores y matrices en código */
Quiz.registrar('ia-0.1.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué forma tiene <code>np.array([[1, 2, 3], [4, 5, 6]])</code>?',
    opciones: ['<code>(2, 3)</code>', '<code>(3, 2)</code>', '<code>(6,)</code>', '<code>(2,)</code>'], correcta: 0,
    explicacion: 'Hay dos listas internas (dos filas) de tres números (tres columnas). La forma se escribe filas primero.' },
  { tipo: 'opcion', enunciado: '¿Qué da <code>np.array([1, 2, 3]) * 2</code>?',
    opciones: ['<code>[2 4 6]</code>', '<code>[1 2 3 1 2 3]</code>', '<code>12</code>', 'Un error'], correcta: 0,
    explicacion: 'Con arrays, <code>*</code> va elemento a elemento: cada número por 2. La repetición <code>[1, 2, 3, 1, 2, 3]</code> es lo que pasaría con una lista de Python.' },
  { tipo: 'vf', enunciado: 'Con una lista normal de Python, <code>[1, 2] * 2</code> da <code>[2, 4]</code>.', correcta: false,
    explicacion: 'Con listas, <code>* 2</code> repite la lista: <code>[1, 2, 1, 2]</code>. Para operar elemento a elemento hace falta un array.' },
  { tipo: 'opcion', enunciado: 'Una tabla <code>t</code> tiene forma <code>(100, 4)</code> (100 flores, 4 medidas). ¿Qué forma tiene <code>t.mean(axis=0)</code>?',
    opciones: ['<code>(4,)</code>: una media por medida', '<code>(100,)</code>: una media por flor', '<code>(100, 4)</code>', 'Un solo número'], correcta: 0,
    explicacion: 'El eje indicado desaparece: <code>(100, 4)</code> sin el eje 0 queda <code>(4,)</code>, un resultado por columna.' },
  { tipo: 'multiple', enunciado: '¿Qué parejas de formas encajan por difusión?',
    opciones: ['<code>(4, 3)</code> y <code>(3,)</code>', '<code>(4, 3)</code> y <code>(4, 1)</code>', '<code>(4, 3)</code> y <code>(4,)</code>', '<code>(5, 2)</code> y <code>(2,)</code>'], correctas: [0, 1, 3],
    explicacion: 'Desde la derecha, los tamaños deben ser iguales o 1. <code>(4, 3)</code> y <code>(4,)</code> comparan 3 con 4: no encajan.' },
  { tipo: 'numerica', enunciado: 'Con <code>t = np.array([[1, 2], [3, 4], [5, 6]])</code>, ¿qué vale <code>t[2, 1]</code>?', respuesta: 6, tolerancia: 0.001,
    explicacion: 'Fila 2 (la tercera, <code>[5, 6]</code>), columna 1 (la segunda): 6.' },
  { tipo: 'opcion', enunciado: 'Con la misma <code>t</code>, ¿qué es <code>t[:, 0]</code>?',
    opciones: ['<code>[1 3 5]</code>, la primera columna', '<code>[1 2]</code>, la primera fila', '<code>1</code>', '<code>[[1 2] [3 4] [5 6]]</code>'], correcta: 0,
    explicacion: '<code>:</code> significa «todas las filas» y <code>0</code>, la columna 0.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve fijar una semilla con <code>np.random.default_rng(42)</code>?',
    opciones: ['Para obtener siempre la misma secuencia de números «aleatorios»', 'Para que los números sean más aleatorios', 'Para que solo salgan números menores que 42', 'Para que el código vaya más rápido'], correcta: 0,
    explicacion: 'Con la misma semilla, el generador produce la misma secuencia: los resultados son repetibles.' },
  { tipo: 'vf', enunciado: 'Sumar un millón de números con <code>datos.sum()</code> da el mismo resultado que con un bucle de Python, pero tarda mucho menos.', correcta: true,
    explicacion: 'Vectorizar no cambia el resultado (salvo redondeos minúsculos), solo el tiempo: en la clase, NumPy fue decenas de veces más rápido.' },
  { tipo: 'opcion', enunciado: '¿Qué da <code>np.arange(12).reshape(5, 2)</code>?',
    opciones: ['Un <code>ValueError</code>: 12 números no caben en una forma de 5 × 2', 'Una tabla de 5 filas y 2 columnas', 'Una tabla de 6 filas y 2 columnas', 'Una tabla de 5 filas con los dos números sobrantes al final'], correcta: 0,
    explicacion: '<code>reshape</code> exige el mismo número total de elementos, y $5 \\times 2 = 10 \\neq 12$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const f = r.int(2, 9), c = r.int(2, 9);
      return { enunciado: 'Un array de forma <code>(' + f + ', ' + c + ')</code> se reorganiza con <code>reshape(-1)</code>. ¿Cuántos elementos tiene la única dimensión que queda?', respuesta: f * c,
        explicacion: 'El total no cambia: $' + f + ' \\times ' + c + ' = ' + (f * c) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = [r.int(1, 6), r.int(1, 6), r.int(1, 6)], b = [r.int(1, 6), r.int(1, 6), r.int(1, 6)];
      const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      return { enunciado: '¿Qué muestra <code>print((np.array([' + a.join(', ') + ']) * np.array([' + b.join(', ') + '])).sum())</code>?', respuesta: s,
        explicacion: 'Producto elemento a elemento: $[' + a.map(function (x, i) { return x * b[i]; }).join(', ') + ']$; su suma es ' + s + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const v = r.int(0, 255);
      return { enunciado: 'Un píxel vale ' + v + '. ¿Cuánto vale en el negativo <code>255 - imagen</code>?', respuesta: 255 - v,
        explicacion: '$255 - ' + v + ' = ' + (255 - v) + '$.' };
    } }
]);
