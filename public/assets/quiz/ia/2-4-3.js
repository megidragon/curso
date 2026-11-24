/* Banco de preguntas de la clase ia-2.4.3 · GPU, guardar modelos y reproducibilidad */
Quiz.registrar('ia-2.4.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué una GPU acelera el entrenamiento de una red?',
    opciones: ['Porque hace a la vez muchas operaciones independientes, como las de un producto de matrices', 'Porque cada uno de sus procesadores es mucho más rápido que un núcleo de CPU', 'Porque calcula las derivadas sin necesidad de <code>backward()</code>', 'Porque guarda los pesos en disco más rápido'], correcta: 0,
    explicacion: 'Una GPU tiene muchos procesadores más lentos que trabajan en paralelo. Encaja con las redes porque sus cuentas son, sobre todo, multiplicaciones independientes.' },
  { tipo: 'opcion', enunciado: '¿Qué línea elige la GPU si existe y la CPU si no?',
    opciones: ["<code>torch.device('cuda' if torch.cuda.is_available() else 'cpu')</code>", "<code>torch.device('cuda')</code>", "<code>torch.cuda.is_available('cpu')</code>", "<code>torch.device('gpu' or 'cpu')</code>"], correcta: 0,
    explicacion: '<code>torch.cuda.is_available()</code> devuelve un booleano; con él se escribe código independiente del dispositivo.' },
  { tipo: 'vf', enunciado: 'Para reanudar un entrenamiento con SGD con momento exactamente igual, basta con guardar <code>modelo.state_dict()</code>.', correcta: false,
    explicacion: 'Falta el estado del optimizador (la velocidad de cada peso) y, si se baraja, el del generador. En el bloque 8, reanudar solo con los pesos dio 0.2501 en la época 4 en lugar de 0.2392.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const p = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 0.8]);
      return { enunciado: 'Con <code>nn.Dropout(p=' + p + ')</code> en modo entrenamiento y una entrada que vale 1, ¿cuánto vale una salida que no se ha apagado?',
        respuesta: 1 / (1 - p),
        explicacion: 'Los supervivientes se multiplican por $1/(1-p) = 1/' + (1 - p).toFixed(2) + ' \\approx ' + (1 / (1 - p)).toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const capas = r.int(1, 4);
      return { enunciado: 'Un <code>nn.Sequential</code> alterna ' + capas + ' capa(s) <code>nn.Linear</code> con capas <code>nn.ReLU</code>. ¿Cuántas claves tiene su <code>state_dict</code>?',
        respuesta: 2 * capas,
        explicacion: 'Cada <code>nn.Linear</code> aporta dos claves (<code>weight</code> y <code>bias</code>); la ReLU no tiene parámetros. Total: $2\\cdot ' + capas + ' = ' + (2 * capas) + '$.' };
    } },
  { tipo: 'multiple', enunciado: 'Marca lo que conviene guardar en un punto de control para reanudar exactamente igual.',
    opciones: ['El <code>state_dict</code> del modelo', 'El <code>state_dict</code> del optimizador', 'El estado del generador que baraja los lotes', 'La salida de <code>torch.cuda.is_available()</code>'], correctas: [0, 1, 2],
    explicacion: 'Pesos, memoria del optimizador y orden de los lotes. Lo de la GPU se decide al arrancar en cada máquina, no se guarda.' },
  { tipo: 'opcion', enunciado: '¿Cuál es el valor por defecto de <code>weights_only</code> en <code>torch.load</code> de PyTorch 2.11?',
    opciones: ['<code>True</code>: solo carga tensores, tipos básicos y diccionarios', '<code>False</code>: carga cualquier objeto de Python', 'No tiene valor por defecto: hay que darlo siempre', '<code>None</code>: decide según el archivo'], correcta: 0,
    explicacion: 'La firma de PyTorch 2.11 es <code>torch.load(f, map_location=None, …, weights_only=True, …)</code>.' },
  { tipo: 'vf', enunciado: 'En modo evaluación, <code>nn.Dropout</code> deja pasar la entrada sin cambios.', correcta: true,
    explicacion: 'La documentación dice que en evaluación el módulo es la identidad. Por eso hay que llamar a <code>modelo.eval()</code> antes de predecir.' },
  { tipo: 'opcion', enunciado: 'Cargas un archivo con <code>load_state_dict</code> y obtienes «Missing key(s) in state_dict: "oculta.weight"…» y «Unexpected key(s): "0.weight"…». ¿Qué ha pasado?',
    opciones: ['El modelo que carga nombra sus capas distinto que el que guardó', 'El archivo está en la GPU', 'Faltaba <code>weights_only=True</code>', 'Las capas tienen tamaños distintos'], correcta: 0,
    explicacion: 'Con <code>strict=True</code> las claves deben coincidir exactamente. Si coinciden los nombres pero no los tamaños, el error es otro: «size mismatch».' },
  { tipo: 'opcion', enunciado: 'Según las notas de reproducibilidad de PyTorch, con las mismas semillas…',
    opciones: ['…no se garantizan resultados idénticos entre versiones, plataformas, ni entre CPU y GPU', '…los resultados son idénticos en cualquier ordenador', '…solo cambian los resultados si usas GPU', '…basta con <code>np.random.seed</code> para todo'], correcta: 0,
    explicacion: 'La página lo dice expresamente. Las semillas hacen repetibles los resultados en una misma máquina y versión.' },
  { tipo: 'opcion', enunciado: 'Pasas a una capa <code>nn.Linear</code> un tensor creado con <code>torch.from_numpy(np.ones((1, 4)))</code> y obtienes «must have the same dtype, but got Double and Float». ¿Qué haces?',
    opciones: ['Convertir la entrada con <code>.float()</code>', 'Mover la capa a la GPU', 'Llamar a <code>modelo.eval()</code>', 'Usar <code>torch.no_grad()</code>'], correcta: 0,
    explicacion: 'NumPy crea <code>float64</code> (Double) y los pesos son <code>float32</code> (Float). Con <code>.float()</code>, o <code>astype(np.float32)</code> antes de convertir, coinciden.' },
  { tipo: 'numerica', enunciado: 'Una red tiene 50 890 parámetros <code>float32</code> (4 bytes cada uno). ¿Cuántos bytes ocupan sus números?', respuesta: 203560, tolerancia: 0.0001,
    explicacion: '$50\\,890\\cdot 4 = 203\\,560$ bytes, unos 199 KiB. El archivo del bloque 5 ocupó 200 KiB.' }
]);
