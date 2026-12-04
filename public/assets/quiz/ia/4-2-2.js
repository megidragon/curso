/* Banco de preguntas de ia-4.2.2 · NEAT (I): evolucionar también la forma de la red */
Quiz.registrar('ia-4.2.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cómo empieza la población en NEAT?',
    opciones: ['Con redes mínimas: entradas conectadas a la salida, sin neuronas ocultas', 'Con redes grandes al azar que se van podando', 'Con una red 2-2-1 fija', 'Con una sola red que se copia'], correcta: 0,
    explicacion: 'El artículo empieza con una población uniforme de redes sin neuronas ocultas y deja que la estructura crezca solo si resulta útil.' },
  { tipo: 'multiple', enunciado: '¿Qué guarda un gen de conexión de NEAT?',
    opciones: ['El nodo de entrada y el de salida', 'El peso', 'Si está activo o no', 'El número de innovación', 'La aptitud de la red'], correctas: [0, 1, 2, 3],
    explicacion: 'Entrada, salida, peso, bit de activación y número de innovación. La aptitud es del genoma entero, no de un gen.' },
  { tipo: 'opcion', enunciado: 'Al añadir un nodo partiendo una conexión de peso $w$, ¿qué pesos reciben las dos conexiones nuevas?',
    opciones: ['La que entra en el nodo, 1; la que sale, $w$', 'Las dos, $w$', 'Las dos, al azar', 'La que entra, $w$; la que sale, 1'], correcta: 0,
    explicacion: 'Así la red casi no cambia al principio: el nodo nuevo recibe la señal tal cual y la pasa con el peso viejo.' },
  { tipo: 'vf', enunciado: 'Al añadir un nodo, la conexión que se parte se borra del genoma.', correcta: false,
    explicacion: 'Se desactiva, pero sigue en el genoma con su número de innovación.' },
  { tipo: 'vf', enunciado: 'Si dos genomas hacen la misma mutación estructural en la misma generación, reciben el mismo número de innovación.', correcta: true,
    explicacion: 'Para eso se guarda la lista de innovaciones de la generación actual: así no hay una explosión de números.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const n = r.int(3, 12);
      return { enunciado: 'Un genoma tiene ' + n + ' genes de conexión y sufre una mutación de añadir nodo. ¿Cuántos genes de conexión tiene después, contando los desactivados?', respuesta: n + 2,
        explicacion: 'Se añaden dos genes y el viejo se queda desactivado: $' + n + ' + 2 = ' + (n + 2) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const sig = r.int(5, 20);
      return { enunciado: 'El contador de innovación va por ' + sig + ' (es el siguiente número libre). En una generación ocurren, por este orden: añadir un nodo, añadir una conexión y otra vez la misma conexión en otro genoma. ¿Cuál es el siguiente número libre al terminar?', respuesta: sig + 3,
        explicacion: 'El nodo gasta dos números; la conexión, uno; la conexión repetida en la misma generación reutiliza su número. $' + sig + ' + 3 = ' + (sig + 3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Padre A: innovaciones {1, 2, 4}. Padre B: {1, 2, 3, 5, 6}. ¿Cómo se clasifica el gen 3?',
    opciones: ['Disjunto', 'De exceso', 'Coincidente', 'Desactivado'], correcta: 0,
    explicacion: 'Solo lo tiene B y cae dentro del rango de A (cuyo último es 4): es disjunto. Los genes 5 y 6 son de exceso.' },
  { tipo: 'opcion', enunciado: 'Al cruzar, ¿de qué padre se toman los genes disjuntos y de exceso?',
    opciones: ['Del más apto', 'Del menos apto', 'De los dos siempre', 'De ninguno'], correcta: 0,
    explicacion: 'Coincidentes al azar; disjuntos y de exceso, del más apto (al azar si los dos tienen la misma aptitud).' },
  { tipo: 'numerica', enunciado: 'Si un gen está desactivado en uno de los padres, ¿con qué probabilidad queda desactivado en el hijo según el artículo? (en %)', respuesta: 75, tolerancia: 0.001,
    explicacion: 'El artículo usa un 75 %.' },
  { tipo: 'opcion', enunciado: 'En el bloque 7, A y B tienen los dos la conexión 1→5, pero con números 6 y 8. ¿Por qué?',
    opciones: ['Apareció en generaciones distintas', 'Porque tienen pesos distintos', 'Porque una está desactivada', 'Por un error del programa'], correcta: 0,
    explicacion: 'Solo se repite el número dentro de una misma generación. En generaciones distintas, la misma conexión recibe números distintos y NEAT la trata como genes diferentes.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve copiar con <code>copy.deepcopy</code> antes de mutar a un hijo?',
    opciones: ['Para que los cambios del hijo no afecten al padre', 'Para que el programa vaya más rápido', 'Para ordenar los genes', 'Para dar números de innovación'], correcta: 0,
    explicacion: 'Una copia superficial compartiría los mismos objetos <code>GenConexion</code>: mutar el hijo cambiaría también al padre.' }
]);
