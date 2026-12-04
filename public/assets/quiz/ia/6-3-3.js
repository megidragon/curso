/* Banco de preguntas de la clase ia-6.3.3 · El bloque Transformer */
Quiz.registrar('ia-6.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿En qué parte del bloque Transformer se comunican los tokens entre sí?',
    opciones: ['En la atención', 'En el perceptrón (MLP)', 'En la normalización por capas', 'En la suma residual'], correcta: 0,
    explicacion: 'El perceptrón procesa cada token por separado; solo la atención mezcla información de varias posiciones.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([16, 32, 48, 64, 96, 128, 256, 512]);
      return { enunciado: '¿Cuántos parámetros tiene un bloque Transformer como el de la clase con $d = ' + d + '$?',
        respuesta: 12 * d * d + 13 * d, explicacion: '$12d^2 + 13d = 12\\cdot' + (d * d) + ' + 13\\cdot' + d + ' = ' + (12 * d * d + 13 * d) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const d = r.pick([32, 64, 128, 256, 384]);
      return { enunciado: 'Con $d = ' + d + '$, ¿cuántos parámetros tiene el perceptrón $d \\to 4d \\to d$ (con sesgos)?',
        respuesta: 8 * d * d + 5 * d, explicacion: '$(d\\cdot 4d + 4d) + (4d\\cdot d + d) = 8d^2 + 5d = ' + (8 * d * d + 5 * d) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué línea es la primera mitad de un bloque con prenormalización (como GPT-2)?',
    opciones: ['<code>x = x + self.att(self.ln1(x))</code>', '<code>x = self.ln1(x + self.att(x))</code>', '<code>x = self.att(self.ln1(x))</code>', '<code>x = self.ln1(self.att(x))</code>'], correcta: 0,
    explicacion: 'Se normaliza la entrada de la subcapa y se suma su salida a la corriente residual. La segunda opción es la del Transformer original (post-LN); la tercera olvida el residuo.' },
  { tipo: 'vf', enunciado: 'El número de parámetros de un bloque depende del número de cabezas.', correcta: false,
    explicacion: '$12d^2 + 13d$ no incluye $h$: las cabezas se reparten el mismo vector.' },
  { tipo: 'vf', enunciado: 'El perceptrón de un bloque Transformer tiene más parámetros que su atención.', correcta: true,
    explicacion: '$8d^2 + 5d$ frente a $4d^2 + 4d$: unas dos veces más.' },
  { tipo: 'opcion', enunciado: 'En el bloque 8 se apilan 48 bloques sin conexiones residuales. ¿Qué se observa?',
    opciones: ['El gradiente que llega al primer bloque es unas 70 veces menor', 'El gradiente explota a 41 000', 'Nada cambia', 'La salida tiene otra forma'], correcta: 0,
    explicacion: 'Sin residuos el gradiente tiene que atravesar todas las subcapas y se encoge (0.033 frente a 2.4). Lo que explota es la variante sin normalización.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de la normalización en los GPT.',
    opciones: ['GPT-2 la puso a la entrada de cada subbloque', 'GPT-2 añadió una normalización más al final', 'El Transformer original normalizaba después de sumar', 'Con pre-LN siempre hace falta un calentamiento largo'], correctas: [0, 1, 2],
    explicacion: 'Según Xiong y otros (2020), es post-LN la que necesita calentamiento; pre-LN puede entrenarse sin él.' },
  { tipo: 'opcion', enunciado: 'Un lote (8, 32, 64) entra en la capa <code>qkv</code> de un bloque con $d = 64$. ¿Qué forma sale?',
    opciones: ['(8, 32, 192)', '(8, 32, 64)', '(8, 32, 256)', '(8, 192, 64)'], correcta: 0,
    explicacion: 'La capa calcula consultas, claves y valores a la vez: $3d = 192$ números por token.' },
  { tipo: 'numerica', enunciado: 'Con nuestra fórmula, ¿cuántos millones de parámetros salen para 12 bloques, $d = 768$, $V = 50\\,257$ y $T = 1024$? (Un decimal.)', respuesta: 124.4, tolerancia: 0.002,
    explicacion: '$12\\cdot 7\\,087\\,872 + 50\\,257\\cdot 768 + 1024\\cdot 768 + 1536 = 124\\,439\\,808$: los 124M de la ficha de GPT-2.' },
  { tipo: 'opcion', enunciado: '¿Por qué el repositorio de GPT-2 habla de 124 millones si su artículo decía 117?',
    opciones: ['Porque las cifras del artículo tenían un error, según el propio repositorio', 'Porque reentrenaron el modelo con más capas', 'Porque 124M incluye el optimizador', 'Porque el artículo usaba otro vocabulario'], correcta: 0,
    explicacion: 'El README de GPT-2 avisa de que sus cifras originales de parámetros estaban mal por un error.' },
  { tipo: 'opcion', enunciado: 'En GPT-3 (96 bloques, $d = 12\\,288$), ¿dónde está casi todo el modelo?',
    opciones: ['En los bloques: unos 174 000 millones de parámetros', 'En la tabla de tokens', 'En las normalizaciones', 'En las posiciones'], correcta: 0,
    explicacion: '$96(12d^2 + 13d) \\approx 1.74\\cdot 10^{11}$; la tabla de tokens son unos 618 millones.' }
]);
