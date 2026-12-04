/* Banco de preguntas de la clase ia-7.3.1 · Transformers para imágenes */
Quiz.registrar('ia-7.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace de «token» en un Transformer de visión?',
    opciones: ['Un parche de la imagen, aplanado y proyectado a $d$ números', 'Cada píxel por separado', 'Cada canal de color', 'Cada fila completa de la imagen'], correcta: 0,
    explicacion: 'El ViT corta la imagen en parches de $P \times P$ y cada parche, aplanado y proyectado, es un token.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const caso = r.pick([[32, 4], [32, 8], [32, 16], [64, 8], [96, 16], [224, 16], [224, 32], [224, 14]]);
      const N = (caso[0] / caso[1]) * (caso[0] / caso[1]);
      return { enunciado: '¿Cuántos parches da una imagen de $' + caso[0] + ' \times ' + caso[0] + '$ con parches de lado $P = ' + caso[1] + '$?',
        respuesta: N, explicacion: '$N = HW/P^2 = ' + (caso[0] * caso[0]) + '/' + (caso[1] * caso[1]) + ' = ' + N + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const P = r.pick([2, 4, 8, 14, 16, 32]), d = r.pick([32, 64, 128, 256]);
      const n = 3 * P * P * d + d;
      return { enunciado: 'Un ViT para imágenes en color usa parches de $P = ' + P + '$ y $d = ' + d + '$. ¿Cuántos parámetros tiene la proyección de los parches (con sesgos)?',
        respuesta: n, explicacion: '$3P^2 \cdot d + d = ' + (3 * P * P) + '\cdot ' + d + ' + ' + d + ' = ' + n + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Los bloques de un ViT llevan la misma máscara causal que los de un GPT.', correcta: false,
    explicacion: 'En una imagen no hay que predecir en orden: todos los parches pueden mirarse entre sí, así que no hay máscara.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve el token de clase?',
    opciones: ['Su vector, tras los bloques, es el único que usa la cabeza para decidir la clase', 'Guarda la etiqueta correcta durante el entrenamiento', 'Marca el final de la imagen', 'Indica la posición de cada parche'], correcta: 0,
    explicacion: 'Es un vector aprendido que reúne información de todos los parches; la idea viene del token [CLS] de BERT.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según el artículo del ViT (Dosovitskiy y otros, 2020).',
    opciones: ['El ViT tiene menos sesgo inductivo propio de las imágenes que una red convolucional', 'Con conjuntos medianos como ImageNet, sin regularización fuerte, queda algo por debajo de redes convolucionales de tamaño parecido', 'Con 14 a 300 millones de imágenes, el entrenamiento a gran escala vence al sesgo inductivo', 'El ViT usa convoluciones de 3×3 en cada bloque'], correctas: [0, 1, 2],
    explicacion: 'Los bloques del ViT no tienen convoluciones: solo atención y perceptrones.' },
  { tipo: 'opcion', enunciado: 'En el bloque 6, con 5000 fotos de CIFAR-10 y 15 épocas, ¿qué se obtuvo?',
    opciones: ['La red convolucional acertó 0.635 y el ViT 0.470', 'El ViT acertó 0.635 y la red convolucional 0.470', 'Los dos acertaron lo mismo', 'Ninguno superó el azar'], correcta: 0,
    explicacion: 'La red convolucional, con menos parámetros, ganó por unos 16 puntos: con pocos datos su sesgo inductivo es una ventaja.' },
  { tipo: 'vf', enunciado: 'Sin vectores de posición, un ViT da la misma salida si se barajan los parches de la imagen.', correcta: true,
    explicacion: 'La atención y el perceptrón tratan los tokens como un conjunto; el token de clase recibe lo mismo en cualquier orden.' },
  { tipo: 'opcion', enunciado: 'En la atención acumulada, ¿por qué se usa $A = \tfrac12 W + \tfrac12 I$ en lugar de $W$?',
    opciones: ['Para contar la conexión residual: cada token conserva lo suyo', 'Para que la matriz sea simétrica', 'Para quitar el token de clase', 'Para que la atención sea causal'], correcta: 0,
    explicacion: 'Abnar y Zuidema añaden la identidad para representar el residuo y vuelven a normalizar las filas.' },
  { tipo: 'opcion', enunciado: 'Un ViT creado para $32 \times 32$ con $P = 8$ recibe una imagen de $40 \times 40$. ¿Qué pasa?',
    opciones: ['Falla al sumar las posiciones: hay 26 tokens y solo 17 posiciones', 'Funciona igual, porque la atención admite cualquier longitud', 'Recorta la imagen automáticamente', 'Falla en la cabeza de clasificación'], correcta: 0,
    explicacion: '$(40/8)^2 + 1 = 26$ tokens frente a 17 posiciones aprendidas: es el error del bloque 11.' },
  { tipo: 'opcion', enunciado: '¿Qué operación de PyTorch hace lo mismo que proyectar con una capa lineal cada parche de $P \times P$ sin solaparse?',
    opciones: ['<code>nn.Conv2d(3, d, kernel_size=P, stride=P)</code>', '<code>nn.MaxPool2d(P)</code>', '<code>nn.Conv2d(3, d, kernel_size=3, padding=1)</code>', '<code>nn.LayerNorm(P)</code>'], correcta: 0,
    explicacion: 'Una convolución con filtros de $P \times P$ que saltan de $P$ en $P$ aplica los mismos pesos a cada parche; el bloque 2 lo comprueba.' },
  { tipo: 'numerica', enunciado: 'Con $P = 16$ e imágenes de $224 \times 224$, ¿cuántos pesos de atención hay por cabeza y por capa, contando el token de clase?', respuesta: 38809, tolerancia: 0.0001,
    explicacion: '$196 + 1 = 197$ tokens; $197^2 = 38\,809$.' }
]);
