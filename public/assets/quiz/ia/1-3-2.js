/* Banco de preguntas de ia-1.3.2 · Reducir dimensiones: análisis de componentes principales */
Quiz.registrar('ia-1.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué busca la primera componente principal?',
    opciones: ['La dirección en la que los datos centrados tienen más varianza', 'La columna con el valor más grande', 'El punto más alejado del centro', 'La dirección en la que los datos varían menos'], correcta: 0,
    explicacion: 'La primera componente es la dirección sobre la que las proyecciones de los datos se reparten más (máxima varianza). Las siguientes hacen lo mismo siendo perpendiculares a las anteriores.' },
  { tipo: 'opcion', enunciado: '¿Cuál es el primer paso del ACP?',
    opciones: ['Restar a cada columna su media (centrar)', 'Ordenar las filas', 'Calcular el gradiente', 'Elegir k centros al azar'], correcta: 0,
    explicacion: 'Se centra cada columna para que la nube quede alrededor del origen; después se calcula la covarianza, sus vectores propios y se proyecta.' },
  { tipo: 'vf', enunciado: 'Si $v$ es un vector propio de una matriz, $-v$ también lo es, con el mismo valor propio.', correcta: true,
    explicacion: '$C(-v) = -Cv = -\\lambda v = \\lambda(-v)$. Por eso dos programas pueden dar la misma componente con el signo cambiado.' },
  { tipo: 'vf', enunciado: '<code>PCA</code> de scikit-learn centra y además divide cada columna por su desviación típica.', correcta: false,
    explicacion: 'La documentación dice que centra pero no escala. Si las columnas tienen escalas distintas, hay que normalizar antes.' },
  { tipo: 'numerica', enunciado: 'Columnas centradas $a = (-1, 1)$ y $b = (-3, 3)$. ¿Cuál es su covarianza (con $n - 1$)?', respuesta: 6, tolerancia: 0.001,
    explicacion: 'Productos: $(-1)(-3) + (1)(3) = 6$. Con $n - 1 = 1$: $6/1 = 6$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(3, 9), b = r.int(1, a - 1);
      return { enunciado: 'La matriz de covarianza es $\\begin{pmatrix} ' + a + ' & ' + b + ' \\\\ ' + b + ' & ' + a + ' \\end{pmatrix}$. Sabiendo que $(1, 1)$ es vector propio, ¿cuál es su valor propio?', respuesta: a + b,
        explicacion: '$C(1, 1) = (' + a + ' + ' + b + ', ' + b + ' + ' + a + ') = ' + (a + b) + '\\,(1, 1)$. Valor propio $' + (a + b) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const l1 = r.int(10, 20), l2 = r.int(3, 9), l3 = r.int(1, 2), l4 = 1, tot = l1 + l2 + l3 + l4;
      return { enunciado: 'Un ACP da valores propios ' + l1 + ', ' + l2 + ', ' + l3 + ' y ' + l4 + '. ¿Qué fracción de la varianza (entre 0 y 1) conservan las dos primeras componentes?', respuesta: (l1 + l2) / tot,
        explicacion: 'La varianza total es la suma de los valores propios, $' + tot + '$. Las dos primeras suman $' + (l1 + l2) + '$: fracción $' + (l1 + l2) + '/' + tot + ' \\approx ' + ((l1 + l2) / tot).toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '<code>Dc</code> tiene forma (1797, 64) y <code>pca.components_</code>, forma (2, 64). ¿Cómo se proyecta?',
    opciones: ['<code>Dc @ pca.components_.T</code>', '<code>Dc @ pca.components_</code>', '<code>pca.components_ @ Dc</code>', '<code>Dc * pca.components_</code>'], correcta: 0,
    explicacion: 'Las componentes están en filas. Al trasponer pasan a forma (64, 2), y (1797, 64) @ (64, 2) da (1797, 2).' },
  { tipo: 'opcion', enunciado: '<code>np.linalg.eigh(C)</code> devuelve los valores propios…',
    opciones: ['en orden creciente, así que el mayor es el último', 'en orden decreciente', 'en un orden arbitrario', 'ordenados por el valor absoluto de los vectores'], correcta: 0,
    explicacion: 'La documentación de NumPy dice que salen en orden creciente. Para el ACP hay que darles la vuelta (<code>[::-1]</code>) o usar <code>argsort</code>.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el ACP.',
    opciones: ['No usa las etiquetas de los datos', 'Cada valor propio de la covarianza es la varianza en la dirección de su vector propio', 'Con todas las componentes la reconstrucción es exacta', 'Siempre basta con 2 componentes para conservar el 90 %'], correctas: [0, 1, 2],
    explicacion: 'Es no supervisado, los valores propios son las varianzas por dirección y con $m = d$ no se pierde nada. Cuántas hacen falta depende de los datos: en los dígitos, 21 para el 90 %.' },
  { tipo: 'opcion', enunciado: 'Dos columnas sin relación y con la misma varianza tienen covarianza $\\begin{pmatrix} 4 & 0 \\\\ 0 & 4 \\end{pmatrix}$. ¿Qué fracción explica la primera componente?',
    opciones: ['50 %', '100 %', '0 %', '80 %'], correcta: 0,
    explicacion: 'Todas las direcciones tienen varianza 4; la total es 8. Cualquier componente explica $4/8 = 50\\,\\%$: no hay nada que resumir.' },
  { tipo: 'numerica', enunciado: 'Con la primera componente $u = (0.6, 0.8)$ y datos ya centrados, ¿cuál es la proyección $z$ del punto $(5, 5)$?', respuesta: 7, tolerancia: 0.001,
    explicacion: '$z = x \\cdot u = 5 \\cdot 0.6 + 5 \\cdot 0.8 = 3 + 4 = 7$.' }
]);
