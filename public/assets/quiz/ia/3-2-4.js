/* Banco de preguntas de ia-3.2.4 · Codificador y decodificador: de una secuencia a otra */
Quiz.registrar('ia-3.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace el codificador en un modelo codificador-decodificador?',
    opciones: ['Lee la entrada y la resume en su último estado oculto', 'Escribe la salida símbolo a símbolo', 'Calcula la pérdida', 'Elige el símbolo más probable'], correcta: 0,
    explicacion: 'El codificador solo lee; su último estado es el resumen $v$ que recibe el decodificador.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve el símbolo de fin «&gt;»?',
    opciones: ['Para que el decodificador indique que ha terminado y la salida pueda tener cualquier longitud', 'Para rellenar las entradas cortas', 'Para empezar a generar', 'Para separar el día del mes'], correcta: 0,
    explicacion: 'El decodificador para cuando lo produce; así la longitud de la salida no depende de la de la entrada.' },
  { tipo: 'vf', enunciado: 'Con <em>teacher forcing</em>, el decodificador recibe en cada paso el símbolo correcto anterior, aunque él se haya equivocado.', correcta: true,
    explicacion: 'Así se entrenan todos los pasos a la vez y un error inicial no estropea el resto. Al generar, en cambio, recibe sus propias predicciones.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const p = [0.8, 0.85, 0.9, 0.95, 0.98, 0.99][r.int(0, 5)], n = r.int(5, 15);
      const v = Math.pow(p, n);
      return { enunciado: 'Si el decodificador da probabilidad ' + p + ' al símbolo correcto en cada uno de ' + n + ' pasos, ¿qué probabilidad tiene la salida entera? (Tres decimales.)', respuesta: Math.round(v * 1000) / 1000,
        explicacion: 'Las probabilidades se multiplican: $' + p + '^{' + n + '} = ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0,
    generar: function (r) {
      const n = r.int(10, 60), d = [8, 16, 32, 64][r.int(0, 3)];
      return { enunciado: '¿Cuántos números tiene la tabla de <code>nn.Embedding(' + n + ', ' + d + ')</code>?', respuesta: n * d,
        explicacion: 'Una fila de ' + d + ' números por cada uno de los ' + n + ' símbolos: $' + (n * d) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'La salida esperada es «2021-05-03&gt;». Con <em>teacher forcing</em>, ¿qué entrada recibe el decodificador?',
    opciones: ['«&lt;2021-05-03»', '«2021-05-03&gt;»', '«&lt;2021-05-03&gt;»', '«3 de mayo de 2021»'], correcta: 0,
    explicacion: 'El inicio seguido de la respuesta sin su último símbolo: la respuesta desplazada un paso.' },
  { tipo: 'opcion', enunciado: 'En el bloque 7, casi todos los errores están en la última cifra del día. ¿Por qué esa?',
    opciones: ['Es lo primero que lee el codificador y lo último que escribe el decodificador: tiene que sobrevivir más pasos en el resumen', 'Las cifras del día son más difíciles de dibujar', 'Hay más días que meses en el vocabulario', 'El relleno la borra'], correcta: 0,
    explicacion: 'Es el dato más alejado, en pasos, entre la lectura y la escritura. Al invertir la entrada, sus errores bajaron de 646 a 49.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el cuello de botella del codificador-decodificador.',
    opciones: ['Toda la entrada pasa por un único vector de tamaño fijo', 'Bahdanau, Cho y Bengio lo señalaron en 2014', 'La atención deja que el decodificador consulte distintas partes de la entrada en cada paso', 'Desaparece si se entrena con teacher forcing'], correctas: [0, 1, 2],
    explicacion: 'El <em>teacher forcing</em> no cambia que la información de la entrada pase por un solo vector.' },
  { tipo: 'opcion', enunciado: '<code>cross_entropy(logits, y)</code> falla con <em>logits</em> de forma (16, 11, 14) e <code>y</code> de forma (16, 11). ¿Qué arreglo funciona?',
    opciones: ['<code>cross_entropy(logits.transpose(1, 2), y)</code>', '<code>cross_entropy(logits, y.float())</code>', '<code>cross_entropy(logits.T, y.T)</code>', '<code>cross_entropy(y, logits)</code>'], correcta: 0,
    explicacion: 'PyTorch espera las clases en el eje 1: (lote, clases, pasos).' },
  { tipo: 'opcion', enunciado: '¿Qué es la decodificación voraz?',
    opciones: ['Elegir en cada paso el símbolo más probable y dárselo al decodificador como siguiente entrada', 'Probar todas las salidas posibles', 'Entrenar con la respuesta correcta', 'Leer la entrada al revés'], correcta: 0,
    explicacion: 'Es la forma más sencilla de generar, aunque no garantiza la salida de mayor probabilidad total.' },
  { tipo: 'vf', enunciado: 'En nuestros datos, las fechas escritas más largas fueron las que más fallaron.', correcta: false,
    explicacion: 'Fue al revés: las de 24 caracteres acertaron un 59.4 % y las de 17, un 17.2 %. Lo que decidía el fallo era la posición del día, no la longitud total.' },
  { tipo: 'opcion', enunciado: '¿Qué efecto tuvo invertir el orden de la entrada en el traductor de fechas?',
    opciones: ['El acierto subió de 34.2 % a 94.5 % con el mismo entrenamiento', 'No cambió nada', 'El acierto bajó', 'La red dejó de escribir el año'], correcta: 0,
    explicacion: 'El día, que se escribe al final, pasó a ser lo último que lee el codificador.' }
]);
