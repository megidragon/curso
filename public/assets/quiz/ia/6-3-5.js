/* Banco de preguntas de la clase ia-6.3.5 · Entrenar tu modelo de lenguaje y generar texto */
Quiz.registrar('ia-6.3.5', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué efecto tiene bajar la temperatura al generar texto?',
    opciones: ['El token más probable gana todavía más a menudo: texto más repetitivo', 'Todos los tokens pasan a ser igual de probables', 'Cambia cuál es el token más probable', 'El modelo aprende más deprisa'], correcta: 0,
    explicacion: 'Dividir los logits entre un número pequeño agranda sus diferencias: la softmax se concentra en el favorito.' },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const t = r.pick([0.5, 0.8, 1.5, 2, 3]);
      const e = [Math.exp(2 / t), Math.exp(1 / t), 1], s = e[0] + e[1] + e[2];
      return { enunciado: 'Logits $(2, 1, 0)$ y temperatura $\\tau = ' + t + '$. ¿Qué probabilidad tiene la primera opción? (Tres decimales.)',
        respuesta: e[0] / s, explicacion: 'Dividir entre ' + t + ' y aplicar la softmax: $e^{' + (2 / t).toFixed(3) + '}/(e^{' + (2 / t).toFixed(3) + '} + e^{' + (1 / t).toFixed(3) + '} + 1) = ' + (e[0] / s).toFixed(3) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.003,
    generar: function (r) {
      const l = r.pick([1.2, 1.48, 1.8, 2.0, 2.3, 3.0]);
      return { enunciado: 'Un modelo de caracteres tiene una pérdida de validación de ' + l + '. ¿Qué perplejidad es? (Dos decimales.)',
        respuesta: Math.exp(l), explicacion: '$e^{' + l + '} = ' + Math.exp(l).toFixed(2) + '$: duda, de media, entre unos ' + Math.round(Math.exp(l)) + ' caracteres.' };
    } },
  { tipo: 'numerica', tolerancia: 0.0001,
    generar: function (r) {
      const n = r.pick([4, 5, 8, 10, 20]);
      const p = r.pick([0.5, 0.75, 0.9]);
      const k = Math.ceil(p * n - 1e-9);
      return { enunciado: 'Hay ' + n + ' tokens, todos con probabilidad $1/' + n + '$. ¿Cuántos quedan en el núcleo de top-p con $p = ' + p + '$?',
        respuesta: k, explicacion: 'Hay que acumular hasta llegar a ' + p + ': hacen falta $\\lceil ' + p + '\\cdot ' + n + '\\rceil = ' + k + '$ tokens.' };
    } },
  { tipo: 'vf', enunciado: 'Con top-p, el número de tokens que pueden salir es siempre el mismo.', correcta: false,
    explicacion: 'Cambia con la distribución: tras «dijo Sancho Pan» quedó uno solo; con diez tokens igualados, con $p = 0.9$, quedan nueve. El que fija el número es top-k.' },
  { tipo: 'vf', enunciado: 'Elegir siempre el token más probable produjo en el bloque 11 un bucle de «de la caballería».', correcta: true,
    explicacion: 'El método voraz es determinista: el mismo contexto lleva a la misma elección y, una vez en el bucle, no sale.' },
  { tipo: 'opcion', enunciado: 'La pérdida de entrenamiento sigue bajando y la de validación sube desde hace muchos pasos. ¿Qué ocurre?',
    opciones: ['Sobreajuste: el modelo memoriza el texto de entrenamiento', 'Falta entrenar más', 'La tasa de aprendizaje es demasiado baja', 'El vocabulario es demasiado pequeño'], correcta: 0,
    explicacion: 'Si mejora en lo que ve y empeora en lo que no ve, está memorizando. Remedios: parada temprana, más datos, modelo menor o regularización.' },
  { tipo: 'opcion', enunciado: '¿Por qué falla <code>generar</code> con temperatura 0?',
    opciones: ['Dividir los logits entre 0 da infinitos, la softmax da <code>nan</code> y <code>multinomial</code> lo rechaza', 'Porque la temperatura debe ser mayor que 1', 'Porque el modelo no está entrenado', 'Porque top-k es obligatorio'], correcta: 0,
    explicacion: 'La «temperatura cero» se programa como <code>argmax</code>, no dividiendo entre cero.' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace el bucle de entrenamiento del bloque 6.',
    opciones: ['Usa AdamW', 'Sube la tasa durante 100 pasos y luego la baja en coseno', 'Recorta la norma del gradiente a 1', 'Corrige el modelo también con la parte de validación'], correctas: [0, 1, 2],
    explicacion: 'La validación solo se mide (con <code>torch.no_grad</code> y <code>eval</code>), nunca se usa para corregir.' },
  { tipo: 'numerica', enunciado: 'Con el calendario del bloque 4 (tasa máxima 0.003, 100 pasos de calentamiento), ¿qué tasa hay en el paso 49?', respuesta: 0.0015, tolerancia: 0.001,
    explicacion: 'Calentamiento lineal: $0.003\\cdot(49 + 1)/100 = 0.0015$.' },
  { tipo: 'opcion', enunciado: 'Con top-k = 5 y probabilidades muy repartidas entre 30 tokens, ¿qué pasa?',
    opciones: ['Se tachan 25 tokens aunque fueran razonables', 'Quedan los 30', 'Queda solo uno', 'Se elige siempre el máximo'], correcta: 0,
    explicacion: 'Top-k deja siempre $k$, sin mirar cuánta probabilidad suman. Top-p se adaptaría y dejaría más.' },
  { tipo: 'opcion', enunciado: 'Según Holtzman y otros (2019), ¿qué problema tiene decodificar eligiendo lo más probable?',
    opciones: ['Da texto soso y extrañamente repetitivo', 'Es demasiado lento', 'Necesita una GPU', 'Inventa palabras que no existen'], correcta: 0,
    explicacion: 'Lo vimos en el bloque 11. Su propuesta, el muestreo de núcleo (top-p), corta la cola poco fiable y muestrea del resto.' }
]);
