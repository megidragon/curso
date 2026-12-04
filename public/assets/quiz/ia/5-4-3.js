Quiz.registrar('ia-5.4.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué hace del póker un juego distinto del ajedrez para un programa?',
    opciones: ['No se ven las cartas del rival, así que no se puede valorar cada posición por separado', 'Tiene más casillas', 'Las partidas son más largas', 'No tiene reglas fijas'], correcta: 0,
    explicacion: 'Es un juego de información oculta: la estrategia se decide por conjuntos de información y las buenas estrategias son mixtas (con faroles).' },
  { tipo: 'opcion', enunciado: '¿Cuál es el único equilibrio de Nash de piedra, papel o tijera?',
    opciones: ['Jugar cada opción con probabilidad 1/3', 'Jugar siempre piedra', 'Jugar papel la mitad de las veces', 'Copiar la jugada anterior del rival'], correcta: 0,
    explicacion: 'Cualquier sesgo se puede explotar; con el reparto uniforme la ganancia media es 0 haga lo que haga el rival.' },
  { tipo: 'vf', enunciado: 'En el ajuste por arrepentimiento, lo que converge al equilibrio es la estrategia de la última ronda.', correcta: false,
    explicacion: 'La estrategia de cada ronda oscila; converge la estrategia media de todas las rondas.' },
  { tipo: 'vf', enunciado: 'En el póker de Kuhn con juego de equilibrio, el jugador que habla primero pierde de media 1/18 de ficha por mano.', correcta: true,
    explicacion: 'Es el valor del juego según la fuente, y el CFR del bloque 5 da −0.0556.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(1, 5), b = r.int(1, 5), c = 10 - a - b > 0 ? 10 - a - b : 1, tot = a + b + c;
      const q = [a / tot, b / tot, c / tot], papel = q[0] - q[2];
      return { enunciado: 'El rival juega piedra, papel y tijera con probabilidades $' + q.map(function (x) { return x.toFixed(2); }).join(', ') + '$ (en ese orden; usa las fracciones ' + a + '/' + tot + ', ' + b + '/' + tot + ', ' + c + '/' + tot + '). ¿Cuánto ganas de media sacando siempre papel?', respuesta: papel,
        explicacion: 'Papel gana a piedra y pierde con tijera: $' + a + '/' + tot + ' - ' + c + '/' + tot + ' = ' + papel.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const R = [r.int(-3, 5), r.int(-3, 5), r.int(1, 5)], pos = R.map(function (x) { return Math.max(x, 0); }), s = pos[0] + pos[1] + pos[2];
      return { enunciado: 'Los arrepentimientos acumulados son $(' + R.join(', ') + ')$ para piedra, papel y tijera. ¿Con qué probabilidad juega tijera el ajuste por arrepentimiento?', respuesta: pos[2] / s,
        explicacion: 'Positivos: $(' + pos.join(', ') + ')$, suma ' + s + '. Tijera: $' + pos[2] + '/' + s + ' = ' + (pos[2] / s).toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Jugaste piedra y el rival sacó papel. ¿Cuánto te arrepientes de no haber sacado tijera?', respuesta: 2, tolerancia: 0.001,
    explicacion: 'Con tijera habrías ganado +1; con piedra perdiste −1. Arrepentimiento: $1 - (-1) = 2$.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto del CFR programado en la clase.',
    opciones: ['Aplica el ajuste por arrepentimiento en cada conjunto de información', 'El arrepentimiento se pondera por la probabilidad de que el rival y el reparto lleven a ese punto', 'La clave del conjunto de información incluye la carta del rival', 'La explotabilidad de la estrategia media baja con las iteraciones'], correctas: [0, 1, 3],
    explicacion: 'La clave es la carta propia más la historia: la del rival no se ve. Lo demás es cierto; el bloque 7 mide la explotabilidad.' },
  { tipo: 'opcion', enunciado: 'En el equilibrio del póker de Kuhn, ¿qué hace el jugador 2 con la J después de que el jugador 1 pase?',
    opciones: ['Apuesta (farolea) con probabilidad 1/3', 'Nunca apuesta', 'Siempre apuesta', 'Se retira'], correcta: 0,
    explicacion: 'Ese farol justo deja al jugador 1 indiferente entre igualar y retirarse con la Q (ejemplo 3).' },
  { tipo: 'opcion', enunciado: '¿Qué mide la explotabilidad de una estrategia?',
    opciones: ['Lo que ganaría de media un rival que la conociera y le diera su mejor respuesta', 'Cuántas iteraciones lleva el algoritmo', 'La probabilidad de farolear', 'El número de conjuntos de información'], correcta: 0,
    explicacion: 'En un equilibrio vale 0: ni conociéndola se le puede sacar ventaja.' },
  { tipo: 'opcion', enunciado: '¿Qué sistema ganó en enero de 2017 a cuatro profesionales en 120 000 manos de póker de dos jugadores sin límite?',
    opciones: ['Libratus', 'AlphaStar', 'OpenAI Five', 'AlphaZero'], correcta: 0,
    explicacion: 'Libratus, de Carnegie Mellon. AlphaStar juega a StarCraft II, OpenAI Five a Dota 2 y AlphaZero a juegos de tablero.' }
]);
