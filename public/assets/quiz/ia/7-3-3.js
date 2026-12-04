/* Banco de preguntas de la clase ia-7.3.3 · Audio y voz */
Quiz.registrar('ia-7.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué guarda un archivo WAV de audio?',
    opciones: ['Una lista de muestras de la presión del aire, tomadas a una frecuencia de muestreo fija', 'Las palabras que se dicen', 'Una imagen del espectrograma', 'Las frecuencias de los formantes'], correcta: 0,
    explicacion: 'Un WAV de 16 bits guarda enteros entre −32 768 y 32 767, más la frecuencia de muestreo.' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const fs = r.pick([8000, 16000, 22050, 44100, 48000]), s = r.pick([0.5, 1, 2, 3, 10]);
      return { enunciado: '¿Cuántas muestras tienen ' + s + ' s de audio mono a ' + fs + ' Hz?',
        respuesta: fs * s, explicacion: '$' + s + ' \cdot ' + fs + ' = ' + (fs * s) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const N = r.pick([200, 256, 400, 512, 800, 1024]), H = r.pick([80, 100, 160, 200]), L = r.pick([16000, 32000, 48000]);
      const M = 1 + Math.floor((L - N) / H);
      return { enunciado: 'Un audio de ' + L + ' muestras se corta en tramas de $N = ' + N + '$ con salto $H = ' + H + '$. ¿Cuántas tramas tiene el espectrograma?',
        respuesta: M, explicacion: '$M = 1 + \lfloor (' + L + ' - ' + N + ')/' + H + ' \rfloor = ' + M + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Con 400 muestras a 16 000 Hz, ¿cuántos Hz mide cada casilla de la DFT?',
    opciones: ['40 Hz', '400 Hz', '16 Hz', '160 Hz'], correcta: 0,
    explicacion: '$f_s/N = 16\,000/400 = 40$ Hz.' },
  { tipo: 'vf', enunciado: 'Lo que distingue una «a» de una «i» son sobre todo sus formantes, no la altura (fundamental) de la voz.', correcta: true,
    explicacion: 'En el laboratorio, cambiar $f_0$ separa los armónicos pero la silueta de los formantes no se mueve.' },
  { tipo: 'opcion', enunciado: '¿Qué entrada recibe el codificador de Whisper por cada trozo de 30 s?',
    opciones: ['Un espectrograma mel logarítmico de 80 × 3000', 'Las 480 000 muestras en bruto', 'Un espectrograma lineal de 201 × 3000', 'Una imagen de 224 × 224'], correcta: 0,
    explicacion: '80 filtros mel y 3000 tramas de 10 ms; es lo que produce <code>WhisperFeatureExtractor</code> en el bloque 10.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto de la escala mel.',
    opciones: ['1000 Hz equivalen a 1000 mel', 'Duplicar la frecuencia añade cada vez menos mels', 'Los filtros mel son más anchos en los agudos', 'Es lineal: 8000 Hz son 8000 mel'], correctas: [0, 1, 2],
    explicacion: '$m(8000) \approx 2840$ mel: la escala comprime los agudos, como el oído.' },
  { tipo: 'numerica', enunciado: 'Una transcripción tiene 2 sustituciones, 1 borrado y 1 inserción respecto a una referencia de 20 palabras. ¿Cuál es su WER?', respuesta: 0.2, tolerancia: 0.001,
    explicacion: '$(2 + 1 + 1)/20 = 0.2$.' },
  { tipo: 'opcion', enunciado: '¿Qué ocurre si das a <code>WhisperFeatureExtractor</code> audio con <code>sampling_rate=44100</code>?',
    opciones: ['Lanza un ValueError: el modelo se entrenó con 16 000 Hz', 'Lo convierte a 16 000 Hz automáticamente', 'Funciona pero tarda más', 'Devuelve un espectrograma de 44 100 filas'], correcta: 0,
    explicacion: 'Hay que remuestrear antes, por ejemplo con <code>resample_poly(voz, 16000, 44100)</code>.' },
  { tipo: 'vf', enunciado: 'Whisper es un Transformer solo decodificador, como GPT.', correcta: false,
    explicacion: 'Es codificador-decodificador: el codificador lee el espectrograma y el decodificador escribe el texto atendiendo a él.' },
  { tipo: 'opcion', enunciado: 'En Tacotron 2, ¿qué produce la primera red a partir del texto?',
    opciones: ['Un espectrograma mel, que un vocoder convierte en onda', 'Directamente la onda de audio', 'Los formantes de cada vocal', 'Una transcripción fonética en texto'], correcta: 0,
    explicacion: 'Caracteres → espectrograma mel → WaveNet modificada: el espectrograma mel sirve en las dos direcciones.' },
  { tipo: 'opcion', enunciado: 'Muestreando a 16 000 Hz, ¿cuál es la frecuencia más alta que la DFT puede representar?',
    opciones: ['8000 Hz', '16 000 Hz', '4000 Hz', 'No hay límite'], correcta: 0,
    explicacion: 'La mitad de la frecuencia de muestreo; un tono de 9000 Hz se confunde con uno de 7000 Hz.' }
]);
