/* Banco de preguntas de ia-0.2.2 · Funciones, exponenciales y logaritmos */
Quiz.registrar('ia-0.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué caracteriza a una función lineal $f(x) = mx + b$?',
    opciones: ['Cada unidad de más en la entrada suma siempre la misma cantidad a la salida', 'La salida se multiplica por lo mismo en cada paso', 'Su gráfica es una curva en forma de U', 'Solo admite entradas positivas'], correcta: 0,
    explicacion: 'En una función lineal la salida sube $m$ por cada unidad de entrada, en cualquier punto: por eso su gráfica es una recta.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const m = r.pick([0.5, 1.5, 2, 2.5, 3]), b = r.int(1, 9), x = r.int(2, 12);
      return { enunciado: 'Si $f(x) = ' + m + 'x + ' + b + '$, ¿cuánto vale $f(' + x + ')$?', respuesta: m * x + b,
        explicacion: '$' + m + ' \\cdot ' + x + ' + ' + b + ' = ' + (m * x) + ' + ' + b + ' = ' + (m * x + b) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.005,
    generar: function (r) {
      const pct = r.pick([2, 3, 4, 5, 6, 8]), n = r.int(2, 10), c = 1000 * Math.pow(1 + pct / 100, n);
      return { enunciado: 'Inviertes 1000 € al ' + pct + ' % anual compuesto durante ' + n + ' años. ¿Cuántos euros tienes al final?', respuesta: c, unidad: '€',
        explicacion: '$C_n = 1000 \\times ' + (1 + pct / 100) + '^{' + n + '} \\approx ' + c.toFixed(2) + '$ €.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const k = r.int(-6, 6);
      const y = Math.pow(10, k);
      const ys = k >= 0 ? String(Math.round(y)) : y.toFixed(-k);
      return { enunciado: 'Calcula $\\log_{10} ' + ys + '$.', respuesta: k,
        explicacion: '$' + ys + ' = 10^{' + k + '}$, así que su logaritmo en base 10 es $' + k + '$.' };
    } },
  { tipo: 'vf', enunciado: 'El logaritmo de un producto es igual a la suma de los logaritmos de los factores.', correcta: true,
    explicacion: '$\\log(ac) = \\log a + \\log c$. Es la propiedad que permite sustituir productos de probabilidades por sumas.' },
  { tipo: 'vf', enunciado: '<code>np.log(100)</code> devuelve 2.', correcta: false,
    explicacion: '<code>np.log</code> es el logaritmo natural (base $e$): <code>np.log(100)</code> es 4.605… El logaritmo en base 10, que sí da 2, es <code>np.log10(100)</code>.' },
  { tipo: 'opcion', enunciado: 'Multiplicas en Python 100 probabilidades de 0.0005 y obtienes 0.0. ¿Por qué?',
    opciones: ['El resultado real, unos $10^{-330}$, es menor que el número más pequeño que puede guardar <code>float64</code>, y se redondea a 0', 'Alguna de las probabilidades vale 0', 'Python no sabe multiplicar decimales', 'El producto de probabilidades siempre es 0'], correcta: 0,
    explicacion: 'Es un desbordamiento por abajo: <code>float64</code> no baja de unos $5 \\times 10^{-324}$, y $0.0005^{100} \\approx 10^{-330.1}$.' },
  { tipo: 'opcion', enunciado: 'Dos textos tienen sumas de logaritmos de sus probabilidades de −800 y −750. ¿Qué puedes concluir?',
    opciones: ['El segundo es más probable', 'El primero es más probable', 'Los dos son igual de probables', 'No se puede comparar porque los productos son 0'], correcta: 0,
    explicacion: 'El logaritmo conserva el orden: la probabilidad mayor tiene el logaritmo mayor, y −750 es mayor que −800.' },
  { tipo: 'numerica', enunciado: '¿Cuánto vale $e^0$?', respuesta: 1, tolerancia: 0.001,
    explicacion: 'Cualquier número (distinto de 0) elevado a 0 vale 1. En Python, <code>np.exp(0)</code> da 1.0.' },
  { tipo: 'multiple', enunciado: 'Marca todas las afirmaciones ciertas sobre la función $e^x$.',
    opciones: ['Su salida es siempre positiva', 'Sumar 1 a la entrada multiplica la salida por $e$', 'Para $x$ muy negativo se acerca a 0', 'Es una función lineal'], correctas: [0, 1, 2],
    explicacion: '$e^x$ es siempre positiva, $e^{x+1} = e \\cdot e^x$ y tiende a 0 cuando $x$ es muy negativo. No es lineal: no suma lo mismo en cada paso, multiplica.' },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>np.log(np.exp(3.7))</code>?',
    opciones: ['Devuelve 3.7, porque el logaritmo natural deshace la exponencial', 'Devuelve $e^{3.7}$', 'Da error', 'Devuelve 0'], correcta: 0,
    explicacion: 'El logaritmo natural y la exponencial son operaciones inversas: $\\ln(e^x) = x$.' },
  { tipo: 'opcion', enunciado: '¿Por qué una red neuronal necesita funciones no lineales?',
    opciones: ['Porque juntando solo piezas lineales el resultado sigue siendo lineal y no puede representar relaciones curvas', 'Porque las lineales no se pueden programar', 'Porque las no lineales son más rápidas de calcular', 'No las necesita'], correcta: 0,
    explicacion: 'Encadenar funciones lineales da otra función lineal. Para aprender relaciones curvas, cada capa aplica una función no lineal tras $W\\mathbf{x} + \\mathbf{b}$.' }
]);
