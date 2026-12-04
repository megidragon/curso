Quiz.registrar('ia-5.4.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué devuelve la red de AlphaZero para una posición $s$?',
    opciones: ['Una probabilidad para cada jugada (política) y un número que estima el resultado (valor)', 'Solo la mejor jugada', 'El árbol completo de la partida', 'La lista de partidas humanas parecidas'], correcta: 0,
    explicacion: 'La red es $(\\mathbf{p}, v) = f_\\theta(s)$: un vector de probabilidades de las jugadas y un valor entre −1 y +1.' },
  { tipo: 'opcion', enunciado: 'En la regla PUCT, ¿qué le pasa al premio $U(s,a)$ de una jugada a medida que se visita más?',
    opciones: ['Disminuye, porque $N(s,a)$ está en el denominador', 'Aumenta sin límite', 'No cambia', 'Se hace negativo'], correcta: 0,
    explicacion: '$U = c P \\sqrt{N(s)}/(1+N(s,a))$: cuantas más visitas tiene la jugada, menor es su premio y más manda $Q$.' },
  { tipo: 'vf', enunciado: 'Si una jugada tiene probabilidad previa 0 y nunca se ha visitado, su premio $U$ es 0 por muchas simulaciones que haga la búsqueda.', correcta: true,
    explicacion: '$U$ es proporcional a $P$. Por eso AlphaZero añade ruido de Dirichlet a las previas de la raíz durante el entrenamiento.' },
  { tipo: 'vf', enunciado: 'AlphaZero se entrenó primero imitando partidas de expertos humanos y después por auto-juego.', correcta: false,
    explicacion: 'Eso describe a AlphaGo. AlphaZero parte de jugadas al azar y solo conoce las reglas; aprende únicamente por auto-juego.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const c = r.pick([1, 1.5, 2]), P = r.pick([0.1, 0.2, 0.25, 0.4]), Ns = r.pick([4, 9, 16, 25, 36]), n = r.int(0, 4);
      const U = c * P * Math.sqrt(Ns) / (1 + n);
      return { enunciado: 'Calcula $U(s,a) = c\\,P\\,\\sqrt{N(s)}/(1+N(s,a))$ con $c = ' + c + '$, $P = ' + P + '$, $N(s) = ' + Ns + '$ y $N(s,a) = ' + n + '$.', respuesta: U,
        explicacion: '$\\sqrt{' + Ns + '} = ' + Math.sqrt(Ns) + '$; $U = ' + c + '\\cdot ' + P + '\\cdot ' + Math.sqrt(Ns) + '/' + (1 + n) + ' = ' + U.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.int(2, 8), w = r.pick([-1, -0.5, 0.5, 1, 1.5, 2]);
      return { enunciado: 'Una jugada se ha visitado ' + n + ' veces y la suma de valores que ha recibido es $W = ' + w + '$. ¿Cuánto vale $Q$?', respuesta: w / n,
        explicacion: '$Q = W/N = ' + w + '/' + n + ' = ' + (w / n).toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'Con $b = 250$ y $d = 150$ (cifras del artículo de AlphaGo para el go), $b^d = 10^x$. ¿Cuánto vale $x$? (una cifra decimal)', respuesta: 359.7, tolerancia: 0.001,
    explicacion: '$x = 150\\cdot\\log_{10} 250 = 150 \\cdot 2.398 = 359.7$, como imprime el bloque 1.' },
  { tipo: 'multiple', enunciado: 'Marca lo que hace la búsqueda guiada de AlphaZero de forma distinta al MCTS clásico de ia-5.1.3.',
    opciones: ['Valora las hojas con el valor de la red en vez de con una partida al azar', 'Usa la probabilidad previa en la regla de selección', 'Explora todas las jugadas hasta el final de la partida', 'Ignora las visitas de los hijos'], correctas: [0, 1],
    explicacion: 'La red sustituye la partida al azar (valor) y orienta la selección (previa). Sigue contando visitas y no explora todo el árbol.' },
  { tipo: 'opcion', enunciado: 'En el auto-juego, ¿con qué objetivo se entrena la salida de política de la red?',
    opciones: ['Con la distribución de visitas $\\pi$ de la raíz tras la búsqueda', 'Con la jugada que haría un humano', 'Con la previa que ya daba la red', 'Con el valor $v$'], correcta: 0,
    explicacion: 'Las visitas incorporan el cálculo de la búsqueda, así que mejoran la previa: son la «respuesta correcta» que la red aprende a imitar.' },
  { tipo: 'opcion', enunciado: 'Una hoja vale $v = +0.6$ para el que mueve en ella. ¿Qué suma la retropropagación del bloque 3 a $W$ de esa hoja?',
    opciones: ['$-0.6$', '$+0.6$', '$0$', '$+1$'], correcta: 0,
    explicacion: 'Cada nodo guarda el valor visto por quien movió para llegar a él, que es el rival del que mueve en la hoja: $-0.6$.' },
  { tipo: 'opcion', enunciado: 'En el bloque 7, con 5 simulaciones por jugada, ¿qué acierto tuvo el MCTS guiado por la función frente al clásico?',
    opciones: ['93 % frente a 60 %', '60 % frente a 93 %', '100 % los dos', '50 % los dos'], correcta: 0,
    explicacion: 'La guía de la previa y del valor ahorra simulaciones: 0.93 frente a 0.60 con solo 5.' }
]);
