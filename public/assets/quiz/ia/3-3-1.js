/* Banco de preguntas de ia-3.3.1 · Autocodificadores: comprimir para entender */
Quiz.registrar('ia-3.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Con qué compara su salida un autocodificador para calcular la pérdida?',
    opciones: ['Con la propia entrada', 'Con la etiqueta del dígito', 'Con el código del cuello', 'Con la salida de un PCA'], correcta: 0,
    explicacion: 'La pérdida de reconstrucción mide cuánto se parece la reconstrucción $\\hat{x}$ a la entrada $x$. Por eso no hacen falta etiquetas.' },
  { tipo: 'vf', enunciado: 'Para entrenar un autocodificador de dígitos hace falta saber qué dígito es cada imagen.', correcta: false,
    explicacion: 'Es aprendizaje no supervisado: el objetivo de cada imagen es la propia imagen. Las etiquetas solo se usaron después, para colorear el mapa.' },
  { tipo: 'opcion', enunciado: '¿Qué ocurre si el cuello de un autocodificador es tan ancho como la entrada y no hay ninguna otra restricción?',
    opciones: ['La red puede limitarse a copiar la entrada y no aprende un resumen útil', 'La red no puede entrenarse', 'La pérdida no baja nunca', 'Se convierte en un PCA'], correcta: 0,
    explicacion: 'Sin un cuello estrecho (o alguna otra restricción), la red puede aprender algo muy parecido a la función identidad: pérdida baja, pero ningún resumen.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const d = r.pick([2, 4, 8, 16, 49, 98]);
      return { enunciado: 'Un autocodificador comprime imágenes de 784 píxeles a un código de ' + d + ' números. ¿Cuántas veces menos números ocupa el código?',
        respuesta: 784 / d, explicacion: '$784 / ' + d + ' = ' + (Math.round(784 / d * 1000) / 1000) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01, tolAbs: 0.0005,
    generar: function (r) {
      const x = [r.int(0, 10) / 10, r.int(0, 10) / 10], xr = [r.int(0, 10) / 10, r.int(0, 10) / 10];
      const L = ((x[0] - xr[0]) ** 2 + (x[1] - xr[1]) ** 2) / 2;
      return { enunciado: 'Una imagen de 2 píxeles vale $(' + x[0] + ', ' + x[1] + ')$ y su reconstrucción $(' + xr[0] + ', ' + xr[1] + ')$. ¿Cuánto vale la pérdida de reconstrucción (error cuadrático medio)?',
        respuesta: Math.abs(L) < 1e-12 ? 0 : L,
        explicacion: 'Media de los cuadrados de las diferencias: $((' + x[0] + ' - ' + xr[0] + ')^2 + (' + x[1] + ' - ' + xr[1] + ')^2)/2 = ' + (Math.round(L * 10000) / 10000) + '$.' };
    } },
  { tipo: 'numerica', enunciado: '¿Cuántos parámetros (pesos y sesgos) tiene una capa <code>nn.Linear(256, 32)</code>?', respuesta: 8224, tolerancia: 0.0001,
    explicacion: '$256 \\times 32 = 8192$ pesos más $32$ sesgos: $8224$.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre la relación entre autocodificadores y PCA.',
    opciones: ['Un autocodificador lineal encuentra una solución muy relacionada con el PCA', 'Con activaciones no lineales, un autocodificador puede reconstruir mejor con el mismo tamaño de código', 'El PCA necesita etiquetas y el autocodificador no', 'En esta clase, con 32 números, el autocodificador tuvo menos error de reconstrucción que el PCA'], correctas: [0, 1, 3],
    explicacion: 'Ninguno de los dos usa etiquetas. En el bloque 2 un autocodificador lineal redescubrió la componente principal; en el bloque 5, con 32 números, el autocodificador tuvo 0.0111 de error frente a 0.0168 del PCA.' },
  { tipo: 'opcion', enunciado: 'En el autocodificador de la clase, ¿por qué la última capa del decodificador lleva una sigmoide?',
    opciones: ['Para que los píxeles reconstruidos queden entre 0 y 1, como los originales', 'Para que el código sea más corto', 'Porque PyTorch lo exige en toda red', 'Para clasificar el dígito'], correcta: 0,
    explicacion: 'La sigmoide aprieta cualquier número al intervalo de 0 a 1, el mismo en el que guardamos los píxeles tras dividir entre 255.' },
  { tipo: 'opcion', enunciado: '¿Qué forma tiene <code>ac.codificador(x)</code> si <code>x</code> tiene forma (100, 784) y el cuello es de 32?',
    opciones: ['(100, 32)', '(32, 100)', '(100, 784)', '(784, 32)'], correcta: 0,
    explicacion: 'Una fila por imagen y una columna por número del código: (100, 32).' },
  { tipo: 'opcion', enunciado: 'Llamas al autocodificador con imágenes de forma (4, 28, 28) y obtienes <code>mat1 and mat2 shapes cannot be multiplied (112x28 and 784x256)</code>. ¿Qué falta?',
    opciones: ['Aplanar las imágenes a (4, 784)', 'Dividir entre 255', 'Llamar a <code>model.eval()</code>', 'Añadir una sigmoide'], correcta: 0,
    explicacion: 'La capa lineal ve 4 × 28 = 112 filas de 28 números. Con <code>x.reshape(-1, 784)</code> recibe 4 filas de 784.' },
  { tipo: 'vf', enunciado: 'En el mapa latente 2D del autocodificador, los dígitos aparecen agrupados aunque la red nunca vio las etiquetas.', correcta: true,
    explicacion: 'Para reconstruir bien, a la red le conviene dar códigos parecidos a imágenes parecidas, y las imágenes del mismo dígito se parecen. Con 5 vecinos en ese mapa se acertó 0.532 de las veces.' },
  { tipo: 'opcion', enunciado: '¿Qué significa «latente» en «espacio latente»?',
    opciones: ['Oculto: variables que no se ven en los datos pero los describen', 'Lento', 'Aleatorio', 'Etiquetado'], correcta: 0,
    explicacion: 'Los números del código no están en la imagen; la red los inventa como resumen.' }
]);
