/* Banco de preguntas de la clase ia-5.3.3 · Actor-crítico y PPO */
Quiz.registrar('ia-5.3.3', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'En un método actor-crítico, ¿qué hace el crítico?',
    opciones: ['Estima el valor de los estados, $V(s)$, para juzgar si una acción salió mejor o peor de lo esperado', 'Elige la acción en cada paso', 'Guarda las experiencias en una memoria', 'Recorta el cociente de probabilidades'], correcta: 0,
    explicacion: 'El actor es la política; el crítico, una función de valor aprendida con diferencias temporales.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const rec = r.pick([0, 1, 2]), g = r.pick([0.9, 0.99]), v = r.int(2, 10), v2 = r.int(2, 10);
      const d = rec + g * v2 - v;
      return { enunciado: 'Un paso da $r = ' + rec + '$ y no termina. El crítico da $V(s) = ' + v + '$ y $V(s\') = ' + v2 + '$, con $\\gamma = ' + g + '$. ¿Cuánto vale $\\delta$?',
        respuesta: Math.abs(d) < 1e-12 ? 0 : d, tolAbs: 0.001,
        explicacion: '$\\delta = r + \\gamma V(s\') - V(s) = ' + rec + ' + ' + g + '\\cdot ' + v2 + ' - ' + v + ' = ' + (+d.toFixed(4)) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const A = r.pick([1, 2, -1, -2]), q = r.pick([0.5, 0.7, 0.9, 1.1, 1.3, 1.5]), eps = 0.2;
      const c = Math.max(1 - eps, Math.min(1 + eps, q)), m = Math.min(q * A, c * A);
      return { enunciado: 'Con $\\varepsilon = 0.2$, ventaja $\\hat A = ' + A + '$ y cociente $r = ' + q + '$, ¿cuánto vale el término $\\min(r\\hat A, \\operatorname{clip}(r, 0.8, 1.2)\\hat A)$?',
        respuesta: m, explicacion: '$r\\hat A = ' + (+(q * A).toFixed(4)) + '$; recortado, $' + c + '\\cdot ' + A + ' = ' + (+(c * A).toFixed(4)) + '$. El mínimo es $' + (+m.toFixed(4)) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué mide el cociente $r_t(\\theta)$ de PPO?',
    opciones: ['Cuántas veces más (o menos) probable es ahora la acción hecha que con la política que recogió los datos', 'La recompensa dividida entre el valor', 'La tasa de aprendizaje efectiva', 'La proporción de episodios que terminan'], correcta: 0,
    explicacion: '$r_t = \\pi_\\theta(a_t \\mid s_t)/\\pi_{\\text{vieja}}(a_t \\mid s_t)$. Vale 1 al empezar cada ronda.' },
  { tipo: 'vf', enunciado: 'Con ventaja positiva y $r_t \\gt 1 + \\varepsilon$, el término de PPO no aporta gradiente.', correcta: true,
    explicacion: 'El mínimo elige el término recortado, $(1+\\varepsilon)\\hat A$, que no depende de $\\theta$: no hay premio por seguir subiendo esa acción.' },
  { tipo: 'vf', enunciado: 'Con $\\lambda = 0$, la ventaja generalizada coincide con el error de diferencia temporal $\\delta_t$.', correcta: true,
    explicacion: '$\\hat A_t = \\delta_t + \\gamma\\lambda\\hat A_{t+1}$; con $\\lambda = 0$ el segundo término desaparece.' },
  { tipo: 'opcion', enunciado: '¿Por qué PPO puede dar varias épocas sobre los mismos datos sin estropear la política?',
    opciones: ['Porque el recorte quita el incentivo para alejar cada probabilidad más de un margen $\\varepsilon$ de la política vieja', 'Porque usa una memoria de repetición de un millón de pasos', 'Porque no tiene crítico', 'Porque la tasa de aprendizaje es cero en la segunda época'], correcta: 0,
    explicacion: 'Sin el recorte, varias épocas sobre el mismo lote empujarían la política demasiado lejos de la que generó los datos.' },
  { tipo: 'opcion', enunciado: '¿Qué umbral usa la documentación de Gymnasium para considerar resuelto un episodio de <code>LunarLander</code>?',
    opciones: ['200 puntos', '100 puntos', '500 puntos', '0 puntos'], correcta: 0,
    explicacion: 'Un episodio se considera una solución si consigue al menos 200 puntos.' },
  { tipo: 'opcion', enunciado: 'En el bloque 3, el actor-crítico con tasa 0.01 en la semilla 1 acabó con episodios de 9.2 pasos de media, aunque su mejor episodio fue de 459. ¿Qué lo explica mejor?',
    opciones: ['Un paso demasiado grande estropeó la política y los datos siguientes ya no sirvieron para recuperarla', 'El crítico era perfecto', 'El entorno cambió de reglas', 'La exploración ε-voraz era demasiado alta'], correcta: 0,
    explicacion: 'Es el problema que motiva PPO: en refuerzo, la política genera sus propios datos, y una mala actualización empeora también los datos futuros.' },
  { tipo: 'numerica', enunciado: 'PPO recoge 8 copias × 256 pasos y entrena 4 épocas con minilotes de 256. ¿Cuántos pasos de optimizador da por ronda?', respuesta: 32, tolerancia: 0.001,
    explicacion: '$8\\cdot 256 = 2048$; $2048/256 = 8$ minilotes; $8\\cdot 4 = 32$.' },
  { tipo: 'opcion', enunciado: '¿Para qué sirve el término $c_2\\,S[\\pi]$ del objetivo de PPO?',
    opciones: ['Premia la entropía de la política para que siga explorando', 'Castiga los errores del crítico', 'Recorta el gradiente', 'Normaliza las ventajas'], correcta: 0,
    explicacion: 'Es un bono de entropía; el error del crítico es el término con $c_1$.' }
]);
