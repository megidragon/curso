/* Banco de preguntas de ia-5.2.4 · Explorar o explotar */
Quiz.registrar('ia-5.2.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En el problema del bandido multibrazo, ¿qué significa «explorar»?',
    opciones: ['Elegir una opción que no parece la mejor para aprender más de ella', 'Elegir siempre la opción con mayor estimación', 'Dejar de jugar', 'Calcular el arrepentimiento'], correcta: 0,
    explicacion: 'Explorar cuesta premio ahora a cambio de información; explotar aprovecha lo que ya se sabe.' },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const n = r.int(2, 10), q = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]), rec = r.pick([0, 1]);
      const nuevo = q + (rec - q) / n;
      return { enunciado: 'La estimación de una máquina es ' + q + ' tras ' + (n - 1) + ' tiradas. La tirada número ' + n + ' da ' + rec + '. ¿Cuál es la nueva estimación?', respuesta: Math.round(nuevo * 1e6) / 1e6,
        explicacion: '$' + q + ' + (' + rec + ' - ' + q + ')/' + n + ' = ' + (Math.round(nuevo * 1e4) / 1e4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const m = r.pick([0.3, 0.4, 0.5, 0.6]), n = r.int(2, 20), t = r.pick([20, 50, 100, 200]);
      const v = m + Math.sqrt(2 * Math.log(t) / n);
      return { enunciado: 'Calcula el índice de UCB1 de una máquina con media ' + m + ', jugada ' + n + ' veces, cuando el total de tiradas es $t = ' + t + '$.', respuesta: Math.round(v * 1e6) / 1e6,
        explicacion: 'Bono: $\\sqrt{2 \\ln ' + t + ' / ' + n + '} \\approx ' + (Math.sqrt(2 * Math.log(t) / n)).toFixed(4) + '$. Índice: $' + m + ' + $ bono $\\approx ' + v.toFixed(4) + '$.' };
    } },
  { tipo: 'numerica', enunciado: 'En el banco de la clase (mejor máquina 0.60), una estrategia juega 1000 veces la máquina de 0.50. ¿Cuál es su arrepentimiento esperado?', respuesta: 100, tolerancia: 0.001,
    explicacion: '$1000 \\cdot (0.6 - 0.5) = 100$.' },
  { tipo: 'vf', enunciado: 'La estrategia voraz puede quedarse para siempre con una máquina mala por un golpe de suerte inicial.', correcta: true,
    explicacion: 'Si la primera máquina que da premio es mala y las demás tienen estimación 0, el voraz no vuelve a probarlas (bloques 3 y 6).' },
  { tipo: 'vf', enunciado: 'Con $\\varepsilon$ fijo, la ε-voraz deja de explorar cuando ya ha encontrado la mejor máquina.', correcta: false,
    explicacion: 'Sigue explorando una fracción $\\varepsilon$ de las tiradas para siempre. Por eso existen los calendarios decrecientes.' },
  { tipo: 'opcion', enunciado: '¿Por qué UCB1 juega cada máquina una vez antes de usar su fórmula?',
    opciones: ['Porque con $n_a = 0$ el bono divide entre cero', 'Porque así gana siempre', 'Porque el logaritmo de 1 es 0', 'Porque lo exige NumPy'], correcta: 0,
    explicacion: 'El bono es $\\sqrt{2 \\ln t / n_a}$: con $n_a = 0$ sale infinito (NumPy) o un <code>ZeroDivisionError</code> (Python).' },
  { tipo: 'multiple', enunciado: 'Marca lo que salió en la comparación de 200 repeticiones de 1000 tiradas (bloque 5).',
    opciones: ['El voraz tuvo el mayor arrepentimiento', 'ε decreciente tuvo el menor arrepentimiento', 'UCB1 superó a todas las demás', 'El arrepentimiento del voraz crece como una recta'], correctas: [0, 1, 3],
    explicacion: 'Voraz 137.5, ε-voraz 41.3, ε decreciente 30.7 y UCB1 66.4. En este banco, con máquinas muy parecidas y 1000 tiradas, UCB1 no ganó.' },
  { tipo: 'opcion', enunciado: 'Con $\\varepsilon = 0.2$ y 4 máquinas, ¿con qué probabilidad elige la ε-voraz una máquina concreta que no es la mejor estimada?',
    opciones: ['0.05', '0.2', '0.8', '0.25'], correcta: 0,
    explicacion: 'Solo al explorar (0.2) y entonces con 1/4: $0.2 \\cdot 0.25 = 0.05$.' },
  { tipo: 'opcion', enunciado: 'En el bloque 7 (lago resbaladizo), ¿qué calendario de exploración dio la mayor tasa de llegada sin explorar?',
    opciones: ['El que baja de 1 a 0.01', 'Sin exploración', '0.1 fijo', 'Todos dieron lo mismo'], correcta: 0,
    explicacion: 'De 1 a 0.01: 0.724 de media; 0.5 fijo: 0.709; 0.1 fijo: 0.585; sin exploración: 0.028.' },
  { tipo: 'vf', enunciado: 'El bono de UCB1 de una máquina baja cada vez que se juega esa máquina.', correcta: true,
    explicacion: 'Al jugarla, $n_a$ crece y el cociente $2 \\ln t / n_a$ baja (el logaritmo de $t$ crece mucho más despacio).' },
  { tipo: 'numerica', enunciado: 'Con el calendario $\\varepsilon_t = \\min(1,\\ 5/(t+1))$, ¿cuánto vale $\\varepsilon$ en la tirada $t = 49$?', respuesta: 0.1, tolerancia: 0.001,
    explicacion: '$5/(49+1) = 0.1$.' }
]);
