/* Banco de preguntas de la clase ia-6.1.4 · Embeddings de palabras */
Quiz.registrar('ia-6.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cuál es el problema de representar las palabras con vectores one-hot?',
    opciones: ['Todas las palabras quedan a la misma distancia unas de otras', 'Ocupan muy poca memoria', 'No se pueden sumar', 'Solo valen para palabras en inglés'], correcta: 0,
    explicacion: 'El coseno entre dos one-hot distintos es 0 y la distancia siempre $\\sqrt 2$: «rey» se parece tanto a «reina» como a «asno».' },
  { tipo: 'vf', enunciado: 'La hipótesis distribucional dice que palabras que aparecen rodeadas de vecinas parecidas suelen tener significados parecidos.', correcta: true,
    explicacion: 'Es la base de la semántica distribucional y de word2vec: una palabra se conoce por su compañía.' },
  { tipo: 'opcion', enunciado: 'En word2vec skip-gram, ¿qué se predice?',
    opciones: ['Las palabras vecinas a partir de la palabra central', 'La palabra central a partir de sus vecinas', 'La siguiente frase', 'La categoría gramatical de la palabra'], correcta: 0,
    explicacion: 'Skip-gram usa la palabra central para predecir las de alrededor. CBOW hace lo contrario.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const V = r.pick([5000, 8000, 10000, 30000]), d = r.pick([32, 64, 100, 300]);
      return { enunciado: 'Un word2vec tiene un vocabulario de ' + V + ' palabras y vectores de ' + d + ' números, con dos tablas (centro y contexto). ¿Cuántos parámetros tiene?',
        respuesta: 2 * V * d, explicacion: '$2 \\times ' + V + ' \\times ' + d + ' = ' + (2 * V * d) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const K = r.int(2, 10);
      return { enunciado: 'Con ' + K + ' palabras negativas por par, ¿cuánto vale la pérdida del muestreo negativo si todos los productos escalares son 0?',
        respuesta: (K + 1) * Math.LN2, explicacion: 'Cada término vale $-\\ln\\sigma(0) = \\ln 2$ y hay $' + (K + 1) + '$ términos (1 real + ' + K + ' negativas): $' + (K + 1) + '\\ln 2 \\approx ' + ((K + 1) * Math.LN2).toFixed(4) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Para resolver «a es a b como c es a ?» con vectores, se busca la palabra más cercana a…',
    opciones: ['$\\mathbf{b} - \\mathbf{a} + \\mathbf{c}$', '$\\mathbf{a} + \\mathbf{b} + \\mathbf{c}$', '$\\mathbf{a} - \\mathbf{b} - \\mathbf{c}$', '$\\mathbf{c} - \\mathbf{b}$'], correcta: 0,
    explicacion: 'La diferencia $\\mathbf{b} - \\mathbf{a}$ es la «dirección» de la relación; se aplica a $\\mathbf{c}$. Rey − hombre + mujer.' },
  { tipo: 'vf', enunciado: 'Con los vectores entrenados en esta clase, «rey − hombre + mujer» da «reina» como palabra más cercana.', correcta: false,
    explicacion: 'Da «legítima», «heredera», «infanta»…; «reina» queda novena. Con un solo libro hay pocos ejemplos de esa relación. La analogía famosa sale con vectores entrenados con muchísimo más texto.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve el submuestreo de las palabras muy frecuentes?',
    opciones: ['Para que palabras como «que» o «de» no acaparen los pares de entrenamiento', 'Para quitar las palabras raras del vocabulario', 'Para que los vectores tengan longitud 1', 'Para elegir las palabras negativas'], correcta: 0,
    explicacion: 'Cada aparición de «que» se conserva con probabilidad 0.043. Así se entrena más rápido y los vectores de las palabras con contenido mejoran.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de <code>nn.Embedding(V, d)</code>.',
    opciones: ['Es una tabla de búsqueda con V filas de d números', 'Con una entrada de forma (2, 3) devuelve forma (2, 3, d)', 'Acepta índices de 0 a V − 1', 'Necesita recibir vectores one-hot'], correctas: [0, 1, 2],
    explicacion: 'Recibe índices enteros, no one-hot, y añade la dimensión d al final. Un índice V o mayor da <code>IndexError: index out of range in self</code>.' },
  { tipo: 'opcion', enunciado: 'En el bloque 10, «llorar» queda del lado de «ella» en la dirección él→ella. ¿Por qué es más significativo que lo de «hermosa»?',
    opciones: ['Porque «llorar» no tiene género gramatical: su posición refleja asociaciones del texto, no concordancia', 'Porque «llorar» es más frecuente que «hermosa»', 'Porque los verbos siempre son femeninos', 'Porque «hermosa» no está en el vocabulario'], correcta: 0,
    explicacion: '«hermosa» concuerda con sustantivos femeninos, así que parte de su posición es gramática. Un verbo no tiene género: si cae del lado de «ella», es un sesgo heredado del texto.' },
  { tipo: 'numerica', enunciado: 'Con submuestreo $t = 10^{-4}$, ¿con qué probabilidad se conserva una palabra con frecuencia relativa $f = 0.0025$?', respuesta: 0.2, tolerancia: 0.001,
    explicacion: '$\\sqrt{10^{-4}/0.0025} = \\sqrt{0.04} = 0.2$.' },
  { tipo: 'opcion', enunciado: 'Bolukbasi y otros (2016) encontraron en <em>embeddings</em> entrenados con noticias que…',
    opciones: ['Reflejaban estereotipos de género, y el género quedaba codificado como una dirección del espacio', 'No tenían ningún sesgo porque las noticias son neutrales', 'Solo había sesgo en los verbos', 'El sesgo desaparecía al usar más dimensiones'], correcta: 0,
    explicacion: 'Su título, «Man is to Computer Programmer as Woman is to Homemaker?», resume el hallazgo; proponen además un método para reducir ese sesgo.' }
]);
