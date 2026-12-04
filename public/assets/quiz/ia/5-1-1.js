Quiz.registrar('ia-5.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué supone minimax sobre el rival?',
    opciones: ['Que siempre elegirá la jugada peor para ti', 'Que juega al azar', 'Que repetirá tu última jugada', 'Que elegirá la jugada que más le cueste calcular'], correcta: 0,
    explicacion: 'En los nodos del rival (MIN) se toma el mínimo: se supone un rival perfecto que elige lo peor para MAX.' },
  { tipo: 'vf', enunciado: 'Si los dos jugadores juegan perfecto, el tres en raya acaba en empate.', correcta: true,
    explicacion: 'El minimax del bloque 4 da valor 0 a la posición inicial, y la literatura sobre el juego dice lo mismo.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const h = []; for (let i = 0; i < 4; i++) h.push(r.int(1, 20));
      const v = Math.max(Math.min(h[0], h[1]), Math.min(h[2], h[3]));
      return { enunciado: 'Juegas tú (MAX) con dos jugadas. Tras la primera, el rival puede dejarte en ' + h[0] + ' o en ' + h[1] + '; tras la segunda, en ' + h[2] + ' o en ' + h[3] + '. ¿Cuál es el valor minimax de la raíz?',
        respuesta: v, explicacion: 'Mínimos: $' + Math.min(h[0], h[1]) + '$ y $' + Math.min(h[2], h[3]) + '$. El máximo de los dos es $' + v + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-9, 9), b = r.int(-9, 9), c = r.int(-9, 9);
      return { enunciado: 'Un nodo MIN tiene tres hijos con valores ' + a + ', ' + b + ' y ' + c + '. ¿Qué valor tiene el nodo?',
        respuesta: Math.min(a, b, c), explicacion: 'En un nodo MIN se toma el menor: $' + Math.min(a, b, c) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'En un juego de suma cero, una partida vale +1 para X. ¿Cuánto vale para O?',
    opciones: ['−1', '+1', '0', 'Depende de quién empezó'], correcta: 0,
    explicacion: 'En suma cero $u_O = -u_X$: lo que gana uno lo pierde el otro.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre el árbol del tres en raya, según el código de la clase.',
    opciones: ['Tiene 255 168 partidas completas', 'Tiene 549 946 nodos', 'Hay 5 478 posiciones distintas', 'Tiene exactamente $9! = 362\\,880$ partidas'], correctas: [0, 1, 2],
    explicacion: 'Los bloques 3 y 5 cuentan 255 168 hojas, 549 946 nodos y 5 478 posiciones distintas. $9!$ es solo una cota: muchas partidas terminan antes de llenar el tablero.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, ¿para qué sirve la línea <code>t[i] = VACIO</code> después de la llamada recursiva?',
    opciones: ['Para deshacer la jugada y dejar el tablero como estaba', 'Para borrar el tablero entero', 'Para pasar el turno al rival', 'Para guardar la posición en la memoria'], correcta: 0,
    explicacion: 'Se juega, se explora y se deshace: así el mismo tablero sirve para probar la siguiente jugada.' },
  { tipo: 'vf', enunciado: 'Guardar las posiciones ya resueltas en un diccionario (memoización) cambia el valor que devuelve minimax.', correcta: false,
    explicacion: 'Da el mismo valor (0 en el bloque 5); solo evita repetir cálculos.' },
  { tipo: 'numerica', enunciado: '¿Cuántas secuencias distintas de dos jugadas (una de X y una de O) hay desde el tablero vacío del tres en raya?', respuesta: 72, tolerancia: 0.001,
    explicacion: '9 casillas para X y 8 para O: $9 \\cdot 8 = 72$.' },
  { tipo: 'vf', enunciado: 'En las 200 partidas del bloque 8 con X, el minimax ganó todas.', correcta: false,
    explicacion: 'Ganó 199 y empató 1. No perdió ninguna, que es lo que garantiza minimax.' },
  { tipo: 'opcion', enunciado: '¿Qué falla si una función recursiva no tiene caso base?',
    opciones: ['Se llama a sí misma sin parar hasta dar <code>RecursionError</code>', 'Devuelve siempre 0', 'Se ejecuta solo una vez', 'Python la convierte en un bucle'], correcta: 0,
    explicacion: 'Sin un caso que se resuelva directamente (la partida terminada), las llamadas nunca acaban y Python corta con <code>RecursionError</code>.' },
  { tipo: 'opcion', enunciado: '¿Por qué no se puede aplicar minimax completo al ajedrez?',
    opciones: ['Su árbol es astronómicamente grande', 'No es un juego de suma cero', 'No tiene reglas fijas', 'Las piezas no caben en una lista'], correcta: 0,
    explicacion: 'Con unas 35 jugadas por turno, solo 10 turnos dan del orden de $35^{10}$ hojas, un número de 16 cifras.' }
]);
