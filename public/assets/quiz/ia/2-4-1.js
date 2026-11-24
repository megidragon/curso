/* Banco de preguntas de la clase ia-2.4.1 · Tensores y derivación automática */
Quiz.registrar('ia-2.4.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué tiene un tensor de PyTorch que no tiene un <em>array</em> de NumPy?',
    opciones: ['Puede apuntar las operaciones con las que se calculó y derivarlas después', 'Puede tener más de dos dimensiones', 'Puede sumarse y multiplicarse', 'Tiene un atributo <code>shape</code>'], correcta: 0,
    explicacion: 'NumPy también tiene arrays de muchas dimensiones, operaciones y <code>shape</code>. Lo propio del tensor es que, si pide gradiente, guarda el grafo de cálculo y <code>backward()</code> lo recorre.' },
  { tipo: 'vf', enunciado: '<code>torch.from_numpy(a)</code> hace una copia de <code>a</code>, así que cambiar <code>a</code> después no afecta al tensor.', correcta: false,
    explicacion: 'Es al revés: <code>from_numpy</code> comparte la memoria con el array. La que copia es <code>torch.tensor(a)</code>.' },
  { tipo: 'opcion', enunciado: '¿Qué <code>dtype</code> tiene <code>torch.tensor([0.5, 1.5])</code>?',
    opciones: ['<code>torch.float32</code>', '<code>torch.float64</code>', '<code>torch.int64</code>', '<code>torch.float16</code>'], correcta: 0,
    explicacion: 'Con decimales, PyTorch usa por defecto <code>float32</code>. NumPy, en cambio, usaría <code>float64</code>; por eso un tensor que viene de NumPy suele ser <code>float64</code>.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-4, 4) || 1, b = r.int(-4, 4) || 2, c = r.int(-6, 6);
      const d = a * b + c, ga = 2 * d * b;
      return { enunciado: 'Con $a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$ y $f = (a\\cdot b + c)^2$, ¿qué valor deja PyTorch en <code>a.grad</code> tras <code>f.backward()</code>?',
        respuesta: ga === 0 ? 0 : ga, tolAbs: 0.001,
        explicacion: '$d = a\\cdot b + c = ' + d + '$. La derivada de $d^2$ es $2d = ' + (2 * d) + '$, y el producto la multiplica por $b$: $' + (2 * d) + '\\cdot (' + b + ') = ' + ga + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(1, 4), veces = r.int(2, 4), k = r.int(2, 5);
      const g = 2 * k * x * veces;
      return { enunciado: 'Con <code>x = torch.tensor(' + x + '.0, requires_grad=True)</code> ejecutas ' + veces + ' veces <code>(' + k + ' * x**2).backward()</code> sin poner nada a cero. ¿Cuánto vale <code>x.grad</code>?',
        respuesta: g,
        explicacion: 'Cada pasada aporta la derivada $2\\cdot ' + k + '\\cdot x = ' + (2 * k * x) + '$, y los gradientes se acumulan: $' + (2 * k * x) + '\\cdot ' + veces + ' = ' + g + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Entrenas una recta y te olvidas de poner los gradientes a cero tras cada paso. ¿Qué es lo más probable?',
    opciones: ['El programa no da error, pero la pérdida baja mal u oscila', 'PyTorch lanza un error en el segundo paso', 'El entrenamiento va igual de bien, solo más lento', 'Los gradientes se ponen a cero solos al llamar a <code>backward()</code>'], correcta: 0,
    explicacion: 'PyTorch acumula los gradientes y no avisa: cada paso usa la suma de todos los anteriores. En el bloque 7 la pérdida tras 1000 épocas se quedó en 1018 en lugar de 223.56.' },
  { tipo: 'multiple', enunciado: 'Marca los casos en los que conviene usar <code>with torch.no_grad():</code>.',
    opciones: ['Al actualizar los pesos con <code>w -= tasa * w.grad</code>', 'Al usar el modelo ya entrenado para predecir', 'Al calcular la pérdida que luego vas a derivar', 'Al crear los pesos con <code>requires_grad=True</code>'], correctas: [0, 1],
    explicacion: 'La actualización no forma parte del modelo, y la predicción no necesita derivadas. La pérdida, en cambio, debe apuntarse en el grafo, o <code>backward()</code> no tendrá nada que recorrer.' },
  { tipo: 'opcion', enunciado: 'Llamas a <code>(w * 2).numpy()</code> con <code>w</code> que pide gradiente y obtienes un <code>RuntimeError</code>. ¿Cuál es el arreglo?',
    opciones: ['<code>(w * 2).detach().numpy()</code>', '<code>np.array(w * 2, requires_grad=False)</code>', '<code>(w * 2).grad.numpy()</code>', '<code>torch.from_numpy(w * 2)</code>'], correcta: 0,
    explicacion: '<code>detach()</code> desengancha el tensor del grafo y después ya se puede convertir. El propio mensaje de error lo sugiere.' },
  { tipo: 'vf', enunciado: 'Tras <code>f.backward()</code>, un resultado intermedio como <code>e = a * b</code> guarda su gradiente en <code>e.grad</code>, igual que las hojas.', correcta: false,
    explicacion: 'Solo las hojas que piden gradiente (los tensores que creaste tú, como <code>a</code> y <code>b</code>) guardan <code>.grad</code>. Para un intermedio, <code>.grad</code> queda en <code>None</code>.' },
  { tipo: 'numerica', enunciado: 'Con <code>a = torch.tensor(3.0, requires_grad=True)</code> calculas <code>f = a * a + a</code> y llamas a <code>f.backward()</code>. ¿Cuánto vale <code>a.grad</code>?', respuesta: 7, tolerancia: 0.001,
    explicacion: 'Las tres apariciones de $a$ suman sus contribuciones: $3 + 3 + 1 = 7$, que es $2a + 1$ en $a = 3$.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>w.grad.zero_()</code>?',
    opciones: ['Pone a cero el gradiente guardado en <code>w</code>, sin crear un tensor nuevo', 'Pone a cero el peso <code>w</code>', 'Desactiva el gradiente de <code>w</code> para siempre', 'Borra el grafo de cálculo'], correcta: 0,
    explicacion: 'El guion bajo final indica una operación «en el sitio»: cambia el propio tensor <code>w.grad</code>. El peso <code>w</code> no cambia.' },
  { tipo: 'opcion', enunciado: 'Calculas el producto escalar <code>u @ v</code> de <code>u = torch.tensor([1.0, 2.0])</code> y <code>v = torch.from_numpy(np.array([1.0, 2.0]))</code> y obtienes un error de tipos. ¿Por qué?',
    opciones: ['El primero es <code>float32</code> y el segundo <code>float64</code>', 'Uno está en la CPU y otro en la GPU', 'Los dos tienen formas distintas', '<code>from_numpy</code> crea tensores enteros'], correcta: 0,
    explicacion: 'PyTorch usa <code>float32</code> por defecto; un tensor de NumPy hereda <code>float64</code>. Se arregla convirtiendo uno, por ejemplo con <code>.float()</code>.' }
]);
