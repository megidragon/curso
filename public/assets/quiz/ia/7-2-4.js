/* Banco de preguntas de la clase ia-7.2.4 · Generación aumentada por recuperación (RAG) */
Quiz.registrar('ia-7.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué problema resuelve la generación aumentada por recuperación (RAG)?',
    opciones: ['Que el modelo no conoce documentos que no estaban en su entrenamiento', 'Que el modelo genera texto demasiado despacio', 'Que el modelo tiene demasiados parámetros', 'Que el tokenizador no reconoce palabras nuevas'], correcta: 0,
    explicacion: 'RAG busca en tus documentos los fragmentos útiles y los pega en la instrucción: el modelo puede responder sobre información que nunca vio al entrenarse.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.pick([9, 19, 99]), df = r.int(1, 5);
      const v = Math.log((1 + n) / (1 + df)) + 1;
      return { enunciado: 'Una colección tiene ' + n + ' trozos y una palabra aparece en ' + df + '. Calcula su idf con la fórmula de scikit-learn, $\\ln\\frac{1+n}{1+\\mathrm{df}} + 1$.', respuesta: v,
        explicacion: '$\\ln(' + (1 + n) + '/' + (1 + df) + ') + 1 = ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Con TF-IDF, una palabra que aparece en todos los trozos tiene un idf de 0 en la variante de scikit-learn.', correcta: false,
    explicacion: 'Con $\\mathrm{df} = n$, el logaritmo vale $\\ln 1 = 0$, pero scikit-learn suma 1 fuera: el idf mínimo es 1.' },
  { tipo: 'numerica', tolerancia: 0.001, tolAbs: 0.001,
    generar: function (r) {
      const n = 5, puestos = [], k = r.pick([1, 3, 5]);
      for (let i = 0; i < n; i++) puestos.push(r.pick([1, 1, 2, 3, 4, 6, 0]));
      const txt = puestos.map(function (p) { return p === 0 ? 'ninguno' : String(p); }).join(', ');
      const a = puestos.filter(function (p) { return p > 0 && p <= k; }).length / n;
      return { enunciado: 'En cinco preguntas de prueba, la clase buena sale en los puestos ' + txt + '. ¿Cuánto vale el acierto@' + k + '?', respuesta: a,
        explicacion: 'Cuentan los puestos entre 1 y ' + k + ': ' + Math.round(a * n) + ' de ' + n + ', es decir, ' + a + '.' };
    } },
  { tipo: 'opcion', enunciado: 'Tienes el índice <code>X = vectorizador.fit_transform(trozos)</code>. ¿Cómo conviertes la pregunta?',
    opciones: ['<code>vectorizador.transform([pregunta])</code>', '<code>vectorizador.fit_transform([pregunta])</code>', '<code>TfidfVectorizer().fit_transform([pregunta])</code>', '<code>np.array(pregunta)</code>'], correcta: 0,
    explicacion: 'Hay que usar el mismo vocabulario e idf del índice: <code>transform</code>. Volver a ajustar crea otro vocabulario y las dimensiones no casan (bloque 11).' },
  { tipo: 'opcion', enunciado: 'En la clase, TF-IDF acertó casi todas las preguntas directas y pocas parafraseadas. ¿Por qué?',
    opciones: ['Solo compara palabras iguales, no significados', 'Porque las parafraseadas son más largas', 'Porque el idf penaliza las preguntas', 'Porque el índice no estaba normalizado'], correcta: 0,
    explicacion: 'TF-IDF es una representación dispersa de palabras: «aprenderse de memoria» no comparte palabras con «sobreajuste». Los <em>embeddings</em> de frases comparan significados.' },
  { tipo: 'vf', enunciado: 'Si los vectores de pregunta y trozos tienen longitud 1, su similitud coseno es su producto escalar.', correcta: true,
    explicacion: 'El coseno es el producto escalar dividido entre el producto de las longitudes; si ambas valen 1, queda el producto escalar.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.pick([5000, 10000, 20000, 50000]), d = r.pick([384, 768]);
      const mb = n * d * 4 / 1e6;
      return { enunciado: '¿Cuántos MB ($10^6$ bytes) ocupa un índice de ' + n + ' vectores de ' + d + ' números en coma flotante de 32 bits?', respuesta: mb,
        explicacion: '$' + n + '\\cdot ' + d + '\\cdot 4 = ' + (n * d * 4) + '$ bytes, ' + mb + ' MB.' };
    } },
  { tipo: 'numerica', enunciado: 'En la fórmula RAG-Sequence, dos documentos tienen $p_\\eta = 0.6$ y $0.4$, y el generador da a la respuesta $0.5$ y $0.2$ leyendo cada uno. ¿Cuánto vale $p(y\\mid x)$?', respuesta: 0.38, tolerancia: 0.001,
    explicacion: '$0.6\\cdot 0.5 + 0.4\\cdot 0.2 = 0.30 + 0.08 = 0.38$.' },
  { tipo: 'vf', enunciado: 'Si el buscador recupera la clase correcta, el modelo siempre recibe el dato que necesita.', correcta: false,
    explicacion: 'En el bloque 10, los trozos eran de ia-6.3.4 y ninguno traía la cifra 825 180: la clase buena no garantiza el trozo bueno.' }
]);
