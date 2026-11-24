/* Banco de preguntas de ia-3.2.2 · Retropropagación en el tiempo y el problema de la memoria corta */
Quiz.registrar('ia-3.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es la retropropagación a través del tiempo (BPTT)?',
    opciones: ['La retropropagación aplicada a la red recurrente desenrollada, sumando lo que aporta cada copia', 'Un optimizador distinto de Adam', 'Una forma de inicializar los pesos', 'Entrenar la red leyendo la secuencia al revés'], correcta: 0,
    explicacion: 'Es la retropropagación de siempre sobre la red desenrollada. Como las copias comparten pesos, sus aportaciones al gradiente se suman.' },
  { tipo: 'vf', enunciado: 'En la BPTT, cada copia de la celda tiene su propio gradiente y sus propios pesos, que se actualizan por separado.', correcta: false,
    explicacion: 'Las copias comparten los pesos; las aportaciones de cada copia se suman en un único gradiente por peso.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const f = [0.5, 0.6, 0.7, 0.8, 0.9][r.int(0, 4)], n = r.int(3, 12);
      const v = Math.pow(f, n);
      return { enunciado: 'Si el factor por paso es ' + f + ', ¿qué fracción del gradiente llega ' + n + ' pasos atrás? (Cuatro decimales.)', respuesta: Math.round(v * 10000) / 10000,
        explicacion: '$' + f + '^{' + n + '} = ' + v.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const a = r.int(3, 12), b = r.int(3, 12), c = r.int(1, 4);
      const n = Math.hypot(a, b), k = n > c ? c / n : 1;
      return { enunciado: 'El gradiente $(' + a + ', ' + b + ')$ se recorta por su norma con tope $c = ' + c + '$. ¿Cuánto vale su primera componente después? (Dos decimales.)', respuesta: Math.round(a * k * 100) / 100,
        explicacion: 'La norma es $\\sqrt{' + (a * a) + ' + ' + (b * b) + '} = ' + n.toFixed(3) + '$. Se multiplica por $' + c + '/' + n.toFixed(3) + '$: la primera componente queda $' + (a * k).toFixed(2) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'En una celda $h_t = \\tanh(w x_t + u h_{t-1})$, ¿por qué factor se multiplica el mensaje de error al pasar del paso $t$ al $t-1$?',
    opciones: ['$u(1 - h_t^2)$', '$w\\,x_t$', '$1/u$', '$h_t^2$'], correcta: 0,
    explicacion: 'Se pasa por la derivada de la tangente, $1 - h_t^2$, y por el peso recurrente $u$.' },
  { tipo: 'opcion', enunciado: 'En la tarea «recordar el primer símbolo» (4 símbolos), la red simple da 0.257 de acierto con 40 pasos. ¿Qué significa?',
    opciones: ['No ha aprendido nada: es el acierto de adivinar al azar', 'Recuerda una cuarta parte de la secuencia', 'Ha aprendido a la perfección', 'Le faltan parámetros'], correcta: 0,
    explicacion: 'Con 4 símbolos, adivinar al azar acierta 1 de cada 4 veces: 0.25.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el recorte del gradiente por su norma.',
    opciones: ['Conserva la dirección del gradiente', 'Solo actúa si la norma supera el tope', 'Resuelve el desvanecimiento del gradiente', 'En PyTorch se llama entre backward() y step()'], correctas: [0, 1, 3],
    explicacion: 'Encoge el vector sin girarlo y solo si es demasiado largo. No puede agrandar gradientes diminutos, así que no arregla el desvanecimiento.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve <code>h = h.detach()</code> en la retropropagación truncada?',
    opciones: ['Conserva los valores del estado y corta el grafo para que el gradiente no cruce al trozo anterior', 'Pone el estado a cero', 'Borra los gradientes de los pesos', 'Copia el estado a la GPU'], correcta: 0,
    explicacion: 'El estado sigue llevando información hacia delante, pero para autograd ya no viene de ningún cálculo previo.' },
  { tipo: 'vf', enunciado: 'Con la retropropagación truncada en trozos de 20 pasos, la red recibe gradiente para aprender dependencias de 50 pasos.', correcta: false,
    explicacion: 'El gradiente no cruza las fronteras entre trozos: como mucho llega 20 pasos atrás.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, con los pesos de fábrica, el gradiente que llega al paso 1 es del orden de $10^{-26}$. ¿Qué consecuencia tiene?',
    opciones: ['El dato del paso 1 no influye en lo que la red aprende', 'La red aprende más deprisa', 'La pérdida explota', 'El estado del paso 1 vale cero'], correcta: 0,
    explicacion: 'Un gradiente tan pequeño no mueve los pesos en ninguna dirección útil para usar ese dato.' },
  { tipo: 'opcion', enunciado: '¿Qué error aparece si se reutiliza el estado entre trozos sin <code>detach()</code> y se llama a <code>backward()</code> en cada trozo?',
    opciones: ['Trying to backward through the graph a second time', 'input.size(-1) must be equal to input_size', 'CUDA out of memory', 'division by zero'], correcta: 0,
    explicacion: 'El segundo <code>backward()</code> intenta recorrer el grafo del primer trozo, que ya se liberó.' },
  { tipo: 'numerica', enunciado: 'Con factor por paso 1.1, ¿por cuánto se multiplica el gradiente 50 pasos atrás? (Redondea a entero.)', respuesta: 117, tolerancia: 1,
    explicacion: '$1.1^{50} = 117.4$: el gradiente explota.' }
]);
