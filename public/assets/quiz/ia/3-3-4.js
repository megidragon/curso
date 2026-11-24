/* Banco de preguntas de ia-3.3.4 · Representaciones (embeddings) y aprendizaje contrastivo */
Quiz.registrar('ia-3.3.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es un <em>embedding</em>?',
    opciones: ['Un vector que representa un objeto de modo que objetos parecidos tengan vectores parecidos', 'La etiqueta de una imagen', 'Una imagen comprimida en JPEG', 'La última capa de cualquier red'], correcta: 0,
    explicacion: 'Es una lista de números aprendida que resume lo esencial del objeto; lo parecido queda cerca.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const a = [r.int(-4, 4), r.int(1, 4)], b = [r.int(1, 4), r.int(-4, 4)];
      const c = (a[0] * b[0] + a[1] * b[1]) / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]));
      return { enunciado: 'Calcula la similitud del coseno entre $(' + a[0] + ', ' + a[1] + ')$ y $(' + b[0] + ', ' + b[1] + ')$.',
        respuesta: Math.abs(c) < 1e-12 ? 0 : c, tolAbs: 0.002,
        explicacion: 'Producto escalar $' + (a[0] * b[0] + a[1] * b[1]) + '$ dividido entre el producto de las normas, $' + (Math.round(Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]) * 1000) / 1000) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.pick([16, 32, 64, 128, 256, 512]);
      return { enunciado: 'En NT-Xent con lotes de ' + n + ' imágenes (dos vistas de cada una), ¿cuánto vale la pérdida si la red da el mismo <em>embedding</em> a todo?',
        respuesta: Math.log(2 * n - 1), explicacion: 'Todas las candidatas empatan: $\\ln(2 \\cdot ' + n + ' - 1) = \\ln ' + (2 * n - 1) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'La similitud del coseno entre $\\mathbf{a}$ y $10\\mathbf{a}$ es 1.', correcta: true,
    explicacion: 'Solo cuenta la dirección; multiplicar por un número positivo no la cambia.' },
  { tipo: 'opcion', enunciado: '¿Cómo se obtiene el <em>embedding</em> de una ResNet-18 preentrenada en PyTorch?',
    opciones: ['Sustituyendo su última capa <code>fc</code> por <code>nn.Identity()</code>', 'Usando sus 1 000 puntuaciones de categoría', 'Entrenándola de cero', 'Quitando la primera capa convolucional'], correcta: 0,
    explicacion: 'Sin la capa final, la red devuelve el vector de 512 números que esa capa convertía en puntuaciones.' },
  { tipo: 'opcion', enunciado: 'En el bloque 4, ¿qué fracción de los 5 vecinos era de la misma clase con los <em>embeddings</em> de ResNet-18?',
    opciones: ['0.593', '0.216', '0.100', '0.925'], correcta: 0,
    explicacion: 'Con ResNet-18, 0.593; con píxeles, 0.216; al azar, 0.1.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el aprendizaje contrastivo de esta clase.',
    opciones: ['No usa etiquetas para entrenar', 'Las dos vistas de una misma imagen forman una pareja positiva', 'Las demás vistas del lote hacen de negativas', 'Necesita saber qué dígito es cada imagen para elegir las negativas'], correctas: [0, 1, 2],
    explicacion: 'Las negativas son simplemente las otras imágenes del lote; nadie mira las etiquetas (aunque alguna sea del mismo dígito).' },
  { tipo: 'opcion', enunciado: '¿Qué aprende a ignorar una red entrenada con aprendizaje contrastivo?',
    opciones: ['Lo que cambian los aumentos de datos (giros, desplazamientos, ruido…)', 'Las etiquetas', 'Todo lo que no sea el color', 'Nada: memoriza las imágenes'], correcta: 0,
    explicacion: 'Si dos vistas giradas deben dar el mismo <em>embedding</em>, el giro deja de importar. Por eso en el bloque 8 la red contrastiva resistió mejor las consultas giradas y movidas.' },
  { tipo: 'opcion', enunciado: 'Llamas a <code>F.cosine_similarity(a, b)</code> con dos vectores de forma (3,) y obtienes <code>IndexError: Dimension out of range</code>. ¿Por qué?',
    opciones: ['Porque <code>dim=1</code> es el valor por defecto y los vectores solo tienen la dimensión 0', 'Porque los vectores tienen distinta longitud', 'Porque falta normalizarlos', 'Porque son de NumPy'], correcta: 0,
    explicacion: 'Usa <code>dim=0</code> o da a los vectores forma (1, 3).' },
  { tipo: 'numerica', enunciado: 'Dos vectores de longitud 1 tienen similitud del coseno 0.5. ¿Cuánto vale su distancia euclídea al cuadrado?', respuesta: 1, tolerancia: 0.001,
    explicacion: '$2(1 - 0.5) = 1$.' },
  { tipo: 'opcion', enunciado: '¿Qué ocurre en NT-Xent al bajar la temperatura $\\tau$ si la pareja ya es la más parecida?',
    opciones: ['La pérdida baja, porque se agranda la ventaja de la pareja', 'La pérdida sube siempre', 'No cambia', 'La pérdida pasa a ser negativa'], correcta: 0,
    explicacion: 'Dividir los cosenos por un $\\tau$ pequeño agranda sus diferencias; la softmax da casi toda la probabilidad a la pareja. En el bloque 5, con $\\tau = 0.2$ la pérdida baja de 0.2395 a 0.0134.' },
  { tipo: 'vf', enunciado: 'En MNIST, buscar por píxeles con las consultas tal cual ya daba vecinos del mismo dígito el 92.5 % de las veces.', correcta: true,
    explicacion: 'Los dígitos de MNIST están centrados. La ventaja de la red contrastiva apareció con las consultas giradas y movidas: 0.832 frente a 0.625.' }
]);
