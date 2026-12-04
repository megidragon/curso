/* Banco de preguntas de ia-4.2.4 · Codificaciones indirectas: CPPN e HyperNEAT */
Quiz.registrar('ia-4.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es una codificación indirecta?',
    opciones: ['Un genoma que no contiene la solución, sino una forma de generarla', 'Un genoma con un gen por cada peso', 'Un genoma cifrado', 'Una red sin pesos'], correcta: 0,
    explicacion: 'Por ejemplo, una CPPN de 30 pesos que pinta 16 384 píxeles.' },
  { tipo: 'opcion', enunciado: '¿Qué recibe como entradas la CPPN que pinta imágenes en esta clase?',
    opciones: ['Las coordenadas $x$, $y$ del punto, su distancia al centro y un sesgo', 'Todos los píxeles de la imagen', 'La imagen anterior', 'Un número al azar'], correcta: 0,
    explicacion: 'Se aplica punto a punto: de las coordenadas sale el valor del píxel.' },
  { tipo: 'multiple', enunciado: '¿Qué funciones de activación producen alguna regularidad de forma natural?',
    opciones: ['El seno (repetición)', 'La gaussiana (simetría)', 'El valor absoluto (simetría)', 'Ninguna: todas dan ruido'], correctas: [0, 1, 2],
    explicacion: 'El seno se repite; la gaussiana y el valor absoluto dan lo mismo en $z$ y en $-z$.' },
  { tipo: 'vf', enunciado: 'Para pintar la misma CPPN a más resolución hay que evolucionarla otra vez.', correcta: false,
    explicacion: 'Basta con evaluarla en una rejilla más fina: en el bloque 4 los puntos comunes coinciden exactamente.' },
  { tipo: 'numerica', tolerancia: 0.5,
    generar: function (r) {
      const n = r.int(3, 12);
      return { enunciado: 'Una capa de ' + n + ' × ' + n + ' neuronas conectada con otra igual. ¿Cuántos pesos genera HyperNEAT?', respuesta: Math.pow(n, 4),
        explicacion: '$(n^2)^2 = ' + (n * n) + '^2 = ' + Math.pow(n, 4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.5,
    generar: function (r) {
      const e = r.int(2, 4), h = r.int(1, 5);
      let t = 0; for (let k = 0; k < h; k++) t += e + 1 + k; t += e + 1 + h;
      return { enunciado: 'Una CPPN como la de la clase tiene ' + e + ' entradas y ' + h + ' nodos ocultos (cada nodo ve las entradas, el sesgo y los nodos anteriores; la salida ve todo). ¿Cuántos pesos tiene?', respuesta: t,
        explicacion: 'El nodo $k$ tiene $' + e + ' + 1 + k$ pesos y la salida $' + e + ' + 1 + ' + h + '$: en total ' + t + '.' };
    } },
  { tipo: 'opcion', enunciado: 'En HyperNEAT, ¿qué entradas recibe la CPPN para dar un peso?',
    opciones: ['Las posiciones de la neurona de origen y de la de destino', 'La aptitud de la red', 'El número de innovación', 'Los valores de activación de la red'], correcta: 0,
    explicacion: '$w_{ij} = \\mathrm{CPPN}(x_i, y_i, x_j, y_j)$, a veces con la distancia como entrada extra.' },
  { tipo: 'vf', enunciado: 'En el bloque 7, la capa de 33 × 33 tiene más de un millón de pesos y todos salen de una CPPN de 2 parámetros.', correcta: true,
    explicacion: '$1089^2 = 1\\,185\\,921$ pesos, generados por la CPPN de difuminar.' },
  { tipo: 'opcion', enunciado: 'En el bloque 6 la cría automática con «simetría × contraste» acabó en una imagen blanca arriba y negra abajo. ¿Por qué?',
    opciones: ['Es la imagen más fácil que maximiza ese criterio', 'Por un error en el código', 'Porque la mutación era demasiado pequeña', 'Porque la CPPN no puede pintar otra cosa'], correcta: 0,
    explicacion: 'Simetría 1 y desviación típica 0.5: aptitud 0.5, el máximo. La evolución cumple el criterio que le das.' },
  { tipo: 'opcion', enunciado: '¿Por qué se usa evolución interactiva con imágenes?',
    opciones: ['Porque es difícil escribir una aptitud que capture lo que nos gusta', 'Porque es más rápida', 'Porque no necesita mutación', 'Porque no necesita población'], correcta: 0,
    explicacion: 'Reconocer lo que nos gusta es fácil; escribirlo como fórmula, no (bloque 6 y ejemplo 3).' },
  { tipo: 'opcion', enunciado: 'Una CPPN que solo recibe la distancia $d$ al centro, ¿qué imágenes puede pintar?',
    opciones: ['Solo con simetría circular: discos y anillos', 'Cualquier imagen', 'Solo bandas verticales', 'Solo imágenes de un color'], correcta: 0,
    explicacion: 'Todos los puntos a la misma distancia reciben el mismo valor.' },
  { tipo: 'opcion', enunciado: '¿Qué error da pasar a la CPPN coordenadas de rejillas de 16 × 16 y 32 × 32?',
    opciones: ['ValueError: operands could not be broadcast together', 'IndexError', 'Ninguno: NumPy lo ajusta', 'ZeroDivisionError'], correcta: 0,
    explicacion: 'Las formas no se pueden combinar punto a punto (bloque 9).' }
]);
