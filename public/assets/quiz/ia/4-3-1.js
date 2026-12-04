/* Banco de preguntas de la clase ia-4.3.1 · Proyecto (I): el simulador, los sensores y el cerebro */
Quiz.registrar('ia-4.3.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué recibe como entradas la red que conduce el coche en este proyecto?',
    opciones: ['Cinco lecturas de sensores de distancia y la velocidad', 'Una imagen de la pista entera', 'La posición $(x, y)$ del coche y el número de vuelta', 'La aptitud del paso anterior'], correcta: 0,
    explicacion: 'El coche solo «ve» lo que miden sus cinco rayos (entre 0 y 1) y su velocidad dividida entre 5: seis números. No conoce el mapa ni su posición.' },
  { tipo: 'numerica', enunciado: 'Un rayo sale de $(0, 0)$ con dirección $(1, 0)$. Un tramo de pared va de $(5, -2)$ a $(5, 6)$. ¿Cuánto vale $u$?', respuesta: 0.25, tolerancia: 0.001,
    explicacion: '$\\mathbf{e} = (0, 8)$, $\\mathbf{a} - \\mathbf{p} = (5, -2)$. Denominador: $1 \\cdot 8 - 0 = 8$. $u = (5 \\cdot 0 - (-2) \\cdot 1)/8 = 2/8 = 0.25$. (Y $t = 40/8 = 5$.)' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const x = r.int(2, 9), y1 = -r.int(1, 4), y2 = r.int(1, 6);
      return { enunciado: 'Un rayo sale de $(0, 0)$ hacia la derecha, $\\mathbf{d} = (1, 0)$. Un tramo de pared vertical va de $(' + x + ', ' + y1 + ')$ a $(' + x + ', ' + y2 + ')$. ¿Cuánto vale $u$ en el corte?',
        respuesta: -y1 / (y2 - y1),
        explicacion: '$\\mathbf{e} = (0, ' + (y2 - y1) + ')$ y $\\mathbf{a}-\\mathbf{p} = (' + x + ', ' + y1 + ')$. Denominador: $' + (y2 - y1) + '$. Numerador de $u$: $' + x + ' \\cdot 0 - (' + y1 + ') \\cdot 1 = ' + (-y1) + '$. $u = ' + (-y1) + '/' + (y2 - y1) + ' \\approx ' + (-y1 / (y2 - y1)).toFixed(3) + '$: el corte está a esa fracción del tramo, contando desde $\\mathbf{a}$.' };
    } },
  { tipo: 'vf', enunciado: 'Si al calcular el corte de un rayo con un tramo sale $t = 6$ y $u = 1.4$, el sensor debe leer 6 unidades.', correcta: false,
    explicacion: 'Con $u \\gt 1$ el corte cae fuera del tramo, en la prolongación de la pared. Ese corte no cuenta; el sensor mira las demás paredes.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const d = r.int(5, 200);
      const s = Math.min(d, 150) / 150;
      return { enunciado: 'La pared más cercana en la dirección de un sensor está a ' + d + ' unidades. El alcance es 150. ¿Qué lee el sensor?', respuesta: s,
        explicacion: '$s = \\min(150, ' + d + ')/150 = ' + s.toFixed(3) + '$.' + (d > 150 ? ' La pared está más lejos que el alcance, así que el sensor lee 1.' : '') };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué se comprueba el choque con el segmento que va de la posición anterior a la nueva, y no solo mirando la posición nueva?',
    opciones: ['Porque a velocidad alta el coche podría saltar al otro lado de una pared en un solo paso sin que se note', 'Porque así el cálculo es más rápido', 'Porque la posición nueva todavía no se conoce', 'Porque los sensores no funcionan si el coche está parado'], correcta: 0,
    explicacion: 'Una pared no tiene grosor. Si solo se mira dónde acaba el coche, un movimiento de 5 unidades puede cruzarla sin dejar rastro. Cortar el segmento recorrido con las paredes detecta cualquier cruce.' },
  { tipo: 'numerica', enunciado: 'Un coche pasa del punto de control 59 al 2 en un paso (60 puntos por vuelta). ¿Cuánto suma al progreso?', respuesta: 3, tolerancia: 0.001,
    explicacion: '$((2 - 59 + 30) \\bmod 60) - 30 = (-27 \\bmod 60) - 30 = 33 - 30 = 3$.' },
  { tipo: 'multiple', enunciado: 'En el bloque 7, de 50 coches con pesos al azar, ¿qué ocurrió? Marca todo lo cierto.',
    opciones: ['La mayoría chocaron', 'Algunos dieron vueltas en círculo sin avanzar', 'El segundo y el tercero con más distancia recorrida no avanzaron por la pista', 'Ninguno completó una vuelta'], correctas: [0, 1, 2],
    explicacion: 'Chocaron 30 de 50 y 12 daban vueltas en círculo. Los coches 23 y 21 rodaron más de 2400 unidades con progreso −1 y −2. Uno sí completó la vuelta (progreso 104).' },
  { tipo: 'vf', enunciado: 'Si un rayo es paralelo a un tramo de pared, el denominador $\\mathbf{d} \\times \\mathbf{e}$ vale 0.', correcta: true,
    explicacion: 'El producto cruzado de dos vectores paralelos es 0. NumPy da entonces $t$ y $u$ infinitos, que el código interpreta como «no hay corte».' },
  { tipo: 'opcion', enunciado: 'A velocidad 5 y giro máximo 0.2 radianes por paso, ¿cuál es el radio aproximado del círculo que describe el coche?',
    opciones: ['25 unidades', '1 unidad', '100 unidades', '0.04 unidades'], correcta: 0,
    explicacion: 'Radio $\\approx v/\\text{giro} = 5/0.2 = 25$. El diámetro, 50, cabe en una pista de 60: por eso los coches pueden dar vueltas en círculo sin chocar.' }
]);
