/* Banco de preguntas de la clase ia-2.4.2 · Modelos, datos y el bucle de entrenamiento */
Quiz.registrar('ia-2.4.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué dos métodos debe tener un <code>Dataset</code> de tipo mapa?',
    opciones: ['<code>__len__</code> y <code>__getitem__</code>', '<code>forward</code> y <code>backward</code>', '<code>__init__</code> y <code>step</code>', '<code>train</code> y <code>eval</code>'], correcta: 0,
    explicacion: '<code>__len__</code> dice cuántos ejemplos hay (lo usa <code>len(datos)</code>) y <code>__getitem__</code> devuelve el ejemplo <code>i</code> (lo usa <code>datos[i]</code>).' },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const N = r.pick([1000, 2500, 5000, 18000, 20000]), B = r.pick([32, 64, 100, 128, 256]);
      const lotes = Math.ceil(N / B);
      return { enunciado: 'Un <code>DataLoader</code> con ' + N + ' ejemplos y <code>batch_size=' + B + '</code> (sin <code>drop_last</code>). ¿Cuántos lotes entrega por época?',
        respuesta: lotes,
        explicacion: '$' + N + '/' + B + ' = ' + (N / B).toFixed(2) + '$. Como <code>drop_last</code> vale <code>False</code> por defecto, el lote incompleto también se entrega: ' + lotes + ' lotes.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const e = r.pick([784, 64, 100, 256]), s = r.pick([10, 16, 32, 128]);
      return { enunciado: '¿Cuántos parámetros (pesos y sesgos) tiene <code>nn.Linear(' + e + ', ' + s + ')</code>?',
        respuesta: e * s + s,
        explicacion: 'Una matriz de pesos de forma (' + s + ', ' + e + ') y ' + s + ' sesgos: $' + e + '\\cdot ' + s + ' + ' + s + ' = ' + (e * s + s) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Si usas <code>nn.CrossEntropyLoss</code>, la última capa de la red debe terminar con una softmax.', correcta: false,
    explicacion: 'La documentación pide logits sin normalizar: la pérdida ya aplica el logaritmo de la softmax por dentro. Una softmax de más hace que la red aprenda muy despacio.' },
  { tipo: 'opcion', enunciado: '¿En qué orden van las cinco líneas del paso de entrenamiento (empezando por vaciar los gradientes)?',
    opciones: ['<code>zero_grad</code>, <code>modelo(xb)</code>, pérdida, <code>backward</code>, <code>step</code>', '<code>modelo(xb)</code>, <code>step</code>, pérdida, <code>backward</code>, <code>zero_grad</code>', '<code>zero_grad</code>, <code>backward</code>, <code>modelo(xb)</code>, pérdida, <code>step</code>', 'pérdida, <code>modelo(xb)</code>, <code>zero_grad</code>, <code>step</code>, <code>backward</code>'], correcta: 0, mezclar: true,
    explicacion: 'Hay que calcular la salida antes de la pérdida, la pérdida antes de derivarla y los gradientes antes de usarlos. Vaciar va antes de <code>backward</code> (o justo después de <code>step</code>, que es lo mismo para el paso siguiente).' },
  { tipo: 'multiple', enunciado: 'Marca lo que debe tener un bucle de validación correcto.',
    opciones: ['<code>modelo.eval()</code> al empezar', 'Todo dentro de <code>with torch.no_grad():</code>', '<code>optimizador.step()</code> después de cada lote', 'Pérdida media pesada por el tamaño de cada lote'], correctas: [0, 1, 3],
    explicacion: 'En validación solo se mide: ni <code>backward</code> ni <code>step</code>. <code>eval()</code> pone en modo evaluación capas como <em>dropout</em>, y <code>no_grad</code> ahorra el grafo.' },
  { tipo: 'opcion', enunciado: 'Pasas un lote de imágenes de forma (8, 28, 28) a una red cuya primera capa es <code>nn.Linear(784, 128)</code> y obtienes <code>mat1 and mat2 shapes cannot be multiplied (224x28 and 784x128)</code>. ¿Qué falta?',
    opciones: ['Aplanar cada imagen en un vector de 784', 'Convertir las imágenes a <code>int64</code>', 'Llamar a <code>modelo.eval()</code>', 'Usar un lote de 784 imágenes'], correcta: 0,
    explicacion: 'Sin aplanar, la capa ve 8·28 = 224 filas de 28 números. Con <code>reshape(-1, 784)</code> o una capa <code>nn.Flatten()</code> se arregla.' },
  { tipo: 'vf', enunciado: 'Por defecto, <code>DataLoader</code> baraja los datos en cada época.', correcta: false,
    explicacion: 'El valor por defecto es <code>shuffle=False</code>. Para entrenar hay que pedirlo con <code>shuffle=True</code>.' },
  { tipo: 'numerica', enunciado: 'Una red de 10 clases recién creada reparte la probabilidad casi a partes iguales. ¿Qué pérdida de entropía cruzada esperas? (Tres decimales.)', respuesta: 2.3026, tolerancia: 0.002,
    explicacion: 'Cada clase recibe $1/10$, y la pérdida es $-\\ln(1/10) = \\ln 10 \\approx 2.303$. Es lo que dio el bloque 6.' },
  { tipo: 'opcion', enunciado: 'En el bloque 9, la red de PyTorch acertó un 93.0 % y la de NumPy un 95.6 % con los mismos datos y la misma tasa. ¿Cuál fue la causa principal de la diferencia?',
    opciones: ['Empezaban con pesos iniciales distintos', 'PyTorch calcula mal los gradientes', 'La red de PyTorch tenía menos parámetros', 'PyTorch no barajaba los lotes'], correcta: 0,
    explicacion: '<code>nn.Linear</code> usa por defecto una inicialización uniforme más pequeña. Al copiar los pesos iniciales de NumPy (bloque 10), PyTorch llegó al 95.5 %.' },
  { tipo: 'opcion', enunciado: '¿Por qué se escribe <code>modelo(x)</code> y no <code>modelo.forward(x)</code>?',
    opciones: ['La llamada normal ejecuta <code>forward</code> y además operaciones de fondo de <code>nn.Module</code>', '<code>forward</code> no existe en los modelos de PyTorch', '<code>modelo.forward(x)</code> calcula los gradientes', 'Son idénticas; es cuestión de gusto'], correcta: 0,
    explicacion: 'El tutorial de PyTorch pide no llamar a <code>forward</code> directamente: la llamada <code>modelo(x)</code> lo ejecuta junto con otras operaciones internas.' },
  { tipo: 'opcion', enunciado: '¿Qué forma tienen los pesos de <code>nn.Linear(784, 128)</code>?',
    opciones: ['(128, 784)', '(784, 128)', '(784,)', '(128,)'], correcta: 0,
    explicacion: 'La documentación da la forma (salidas, entradas) y la cuenta $y = xA^{\\mathsf T} + b$: la matriz se guarda «tumbada» y se traspone al usarla.' }
]);
