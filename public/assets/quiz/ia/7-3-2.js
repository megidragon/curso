/* Banco de preguntas de la clase ia-7.3.2 · Unir texto e imagen: modelos multimodales */
Quiz.registrar('ia-7.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué consigue el entrenamiento de CLIP?',
    opciones: ['Que una imagen y la frase que la describe queden cerca en un mismo espacio de vectores', 'Que el modelo genere imágenes a partir de texto', 'Que el modelo escriba pies de foto palabra a palabra', 'Que las imágenes se compriman mejor'], correcta: 0,
    explicacion: 'Dos codificadores escriben en el mismo espacio; la pérdida contrastiva acerca cada foto a su frase y la aleja de las demás.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.pick([4, 8, 16, 32, 64, 100, 256, 512]);
      return { enunciado: 'En un lote de $n = ' + n + '$ pares, ¿cuánto vale la pérdida de CLIP si el modelo da el mismo coseno a todas las parejas? (Tres decimales.)',
        respuesta: Math.round(Math.log(n) * 1000) / 1000, explicacion: 'Cada fila y cada columna es un reparto uniforme: $L = \ln ' + n + ' \approx ' + Math.log(n).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const n = r.pick([32, 64, 100, 128, 500, 1000]);
      return { enunciado: '¿Cuántos cosenos tiene la tabla de similitudes de un lote de ' + n + ' pares de imagen y texto?',
        respuesta: n * n, explicacion: 'Cada una de las ' + n + ' imágenes con cada una de las ' + n + ' frases: $' + n + '^2 = ' + (n * n) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Para añadir una categoría nueva a un clasificador basado en CLIP hay que reentrenar su última capa.', correcta: false,
    explicacion: 'Basta con escribir una frase más y calcular su vector con el codificador de texto.' },
  { tipo: 'opcion', enunciado: '¿Por qué la pérdida de CLIP es «simétrica»?',
    opciones: ['Porque se calcula por filas (imagen → textos) y por columnas (texto → imágenes) y se hace la media', 'Porque la matriz de similitudes siempre es simétrica', 'Porque usa la misma red para imágenes y textos', 'Porque suma la pérdida de dos lotes'], correcta: 0,
    explicacion: 'Es la media de dos entropías cruzadas, como en el pseudocódigo de la figura 3 del artículo.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según el artículo de CLIP (Radford y otros, 2021).',
    opciones: ['Se entrenó con 400 millones de pares de imagen y texto', 'La temperatura se aprende y empieza en el equivalente a 0.07', 'La plantilla «A photo of a {label}.» mejoró 1.3 puntos en ImageNet', 'Se entrenó con las 1.28 millones de fotos etiquetadas de ImageNet'], correctas: [0, 1, 2],
    explicacion: 'Su 76.2 % en ImageNet se obtuvo sin usar ninguno de esos ejemplos etiquetados.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8, ¿qué acierto dio el CLIP diminuto al separar «un animal» de «un vehículo»?',
    opciones: ['0.921', '0.602', '0.500', '1.000'], correcta: 0,
    explicacion: 'Responder siempre «animal» daría 0.6; el modelo llega a 0.921 sin haberse entrenado para esa clasificación.' },
  { tipo: 'opcion', enunciado: 'En LLaVA, ¿qué pieza conecta el codificador de imágenes con el LLM?',
    opciones: ['Una matriz de proyección entrenable que convierte los vectores de los parches en tokens del tamaño de los del LLM', 'Una red convolucional nueva', 'Un tokenizador BPE para imágenes', 'Un segundo LLM'], correcta: 0,
    explicacion: '$H_v = W \cdot Z_v$: en la primera fase solo se entrena $W$.' },
  { tipo: 'vf', enunciado: 'En transformers 5, <code>get_image_features</code> de CLIP devuelve directamente un tensor de forma (imágenes, 512).', correcta: false,
    explicacion: 'Devuelve un objeto con <code>pooler_output</code>; si llamas a <code>modelo(**entradas)</code>, lees <code>image_embeds</code>.' },
  { tipo: 'opcion', enunciado: 'Una foto tiene vector $(0.6, 0.8)$; «un animal» es $(1, 0)$ y «un vehículo» $(0, 1)$. ¿Qué elige la regla del $\arg\max$?',
    opciones: ['«un vehículo», con coseno 0.8', '«un animal», con coseno 0.6', 'Empatan', 'No se puede saber sin entrenar'], correcta: 0,
    explicacion: 'Con vectores de longitud 1, el coseno es el producto escalar: 0.6 y 0.8.' },
  { tipo: 'numerica', enunciado: 'El CLIP <code>openai/clip-vit-base-patch32</code> tiene 151 277 313 parámetros. ¿Cuántos MB ocupan en números de 32 bits (4 bytes)? (Redondea a unidades.)', respuesta: 605, tolerancia: 0.003,
    explicacion: '$151\,277\,313 \cdot 4 \approx 605$ millones de bytes, el tamaño de su archivo de pesos.' },
  { tipo: 'opcion', enunciado: '¿Por qué nuestro CLIP diminuto no puede llevar la pérdida a 0, aunque se entrene mucho?',
    opciones: ['Porque en cada lote hay varias fotos de la misma clase con frases casi iguales, y no puede saber cuál es la suya', 'Porque la temperatura es demasiado baja', 'Porque la bolsa de palabras no tiene parámetros', 'Porque las fotos están normalizadas'], correcta: 0,
    explicacion: 'Si solo distinguiera la clase, cada fila tendría unas 10 frases igual de buenas y la pérdida rondaría $\ln 10$.' }
]);
