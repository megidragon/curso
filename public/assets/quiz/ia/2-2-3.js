/* Banco de preguntas de la clase ia-2.2.3 · Construye tu propio motor de derivación automática */
Quiz.registrar('ia-2.2.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué método llama Python para evaluar <code>x * y</code> cuando <code>x</code> es un <code>Valor</code>?',
    opciones: ['<code>x.__mul__(y)</code>', '<code>y.__mul__(x)</code>', '<code>x.__add__(y)</code>', '<code>x.retro()</code>'], correcta: 0,
    explicacion: 'Para <code>x * y</code>, Python llama primero a <code>type(x).__mul__(x, y)</code>. Solo si no sabe hacerlo prueba <code>y.__rmul__(x)</code>.' },
  { tipo: 'opcion', enunciado: '¿Por qué la función <code>_atras</code> usa <code>+=</code> y no <code>=</code>?',
    opciones: ['Porque un valor usado en varios sitios debe sumar las contribuciones de cada uso', 'Porque <code>=</code> no funciona con números decimales', 'Para que los gradientes crezcan en cada paso de entrenamiento', 'Porque así el orden de los nodos no importa'], correcta: 0,
    explicacion: 'Es la regla de los usos de la clase ia-2.2.1. Como efecto secundario, obliga a poner los gradientes a cero antes de cada pasada.' },
  { tipo: 'vf', enunciado: 'En un orden topológico del grafo de cálculo, cada valor aparece después de los valores de los que salió.', correcta: true,
    explicacion: 'Es la definición: si hay una flecha $u \\to v$, $u$ va antes que $v$. La pasada hacia atrás recorre esa lista al revés.' },
  { tipo: 'vf', enunciado: 'Para un mismo grafo existe un único orden topológico.', correcta: false,
    explicacion: 'Puede haber varios. En $(a\\cdot b + c)^2$, tanto $a, b, p, c, d, f$ como $c, a, b, p, d, f$ son válidos.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n1 = r.int(2, 4), n2 = r.int(2, 6), n3 = r.int(2, 6);
      const res = n2 * (n1 + 1) + n3 * (n2 + 1) + 1 * (n3 + 1);
      return { enunciado: '¿Cuántos parámetros (pesos y sesgos) tiene <code>Red([' + n1 + ', ' + n2 + ', ' + n3 + ', 1])</code>?', respuesta: res,
        explicacion: 'Cada neurona tiene un peso por entrada y un sesgo: $' + n2 + '\\cdot ' + (n1 + 1) + ' + ' + n3 + '\\cdot ' + (n2 + 1) + ' + 1\\cdot ' + (n3 + 1) + ' = ' + res + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-4, 4), b = r.int(-4, 4);
      const res = 2 * a + b;
      return { enunciado: 'Con <code>a = Valor(' + a + '.0)</code>, <code>b = Valor(' + b + '.0)</code> y <code>f = a * a + a * b</code>, ¿qué vale <code>a.grad</code> tras <code>f.retro()</code>?', respuesta: res === 0 ? 0 : res,
        explicacion: '$a$ se usa tres veces: dos en $a\\cdot a$ (aporta $a + a$) y una en $a\\cdot b$ (aporta $b$). Total $2a + b = ' + res + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué pasa si en el bucle de entrenamiento no se ponen los gradientes a cero antes de <code>retro()</code>?',
    opciones: ['Cada paso usa la suma de los gradientes de todos los pasos anteriores', 'Python lanza un error', 'Los gradientes salen todos 0', 'No cambia nada'], correcta: 0,
    explicacion: 'Como cada <code>_atras</code> suma con <code>+=</code>, los gradientes se acumulan. En la clase, sin borrar, el entrenamiento se atasca en una pérdida de 0.3333.' },
  { tipo: 'opcion', enunciado: '<code>sum([Valor(1.0), Valor(2.0)])</code> falla si <code>Valor</code> no define…',
    opciones: ['<code>__radd__</code>', '<code>__mul__</code>', '<code>__repr__</code>', '<code>__neg__</code>'], correcta: 0,
    explicacion: '<code>sum</code> empieza con <code>0 + Valor(1.0)</code>. El entero no sabe sumar un <code>Valor</code>, así que Python busca <code>Valor.__radd__</code>.' },
  { tipo: 'multiple', enunciado: 'Marca lo que guarda cada objeto <code>Valor</code> del motor.',
    opciones: ['Su número (<code>dato</code>)', 'El gradiente de la salida respecto a él (<code>grad</code>)', 'Los valores de los que salió (<code>_hijos</code>)', 'La lista completa de pesos de la red'], correctas: [0, 1, 2],
    explicacion: 'También guarda la operación (<code>_op</code>) y la función <code>_atras</code>. Los pesos de la red los reúne <code>Red.parametros()</code>, no cada valor.' },
  { tipo: 'vf', enunciado: 'PyTorch obtiene los mismos gradientes que nuestro motor porque también aplica la regla de la cadena hacia atrás sobre un grafo de operaciones registrado durante la pasada hacia delante.', correcta: true,
    explicacion: 'Su motor, autograd, registra un grafo dirigido sin ciclos y lo recorre de la salida a las hojas. La diferencia es que cada nodo opera con tensores enteros.' },
  { tipo: 'numerica', enunciado: 'Con <code>x = Valor(0.0)</code> e <code>y = (3 * x).tanh()</code>, ¿qué vale <code>x.grad</code> tras <code>y.retro()</code>?', respuesta: 3, tolerancia: 0.001,
    explicacion: '$\\tanh(0) = 0$, así que la derivada local de la tanh es $1 - 0^2 = 1$; el producto la multiplica por 3.' }
]);
