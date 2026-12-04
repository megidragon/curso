Quiz.registrar('ia-4.1.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Cuáles son las tres piezas de la evolución que copia un algoritmo evolutivo?',
    opciones: ['Variación, selección y herencia', 'Derivada, gradiente y paso', 'Entrada, capa oculta y salida', 'Media, varianza y desviación'], correcta: 0,
    explicacion: 'Los hijos varían (mutación), los mejores se reproducen más (selección) y lo bueno pasa a la generación siguiente (herencia).' },
  { tipo: 'opcion', enunciado: '¿Qué necesita saber del problema un algoritmo evolutivo?',
    opciones: ['Solo cómo puntuar cada solución candidata (su aptitud)', 'La derivada de la función que optimiza', 'La solución correcta de antemano', 'Qué partes de cada solución están bien'], correcta: 0,
    explicacion: 'Basta con una función de aptitud que compare soluciones. No necesita derivadas, y en la frase ni siquiera sabe qué letras están bien.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const A = r.pick([2, 3, 4, 10]), L = r.int(2, 6);
      return { enunciado: 'Un alfabeto tiene ' + A + ' símbolos y la frase objetivo ' + L + ' símbolos. ¿Cuántos intentos al azar harían falta de media para acertarla?',
        respuesta: Math.pow(A, L), explicacion: 'Intentos esperados $= A^L = ' + A + '^{' + L + '} = ' + Math.pow(A, L) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const O = 'PROBAR VARIAR ELEGIR';
      const c = O.split(''); const n = r.int(1, 6); const pos = [];
      while (pos.length < n) { const i = r.int(0, 19); if (pos.indexOf(i) < 0 && O[i] !== ' ') pos.push(i); }
      pos.forEach(function (i) { c[i] = O[i] === 'X' ? 'Y' : 'X'; });
      const s = c.join('');
      return { enunciado: 'Con el objetivo «PROBAR VARIAR ELEGIR», ¿qué aptitud (letras en su sitio) tiene «' + s + '»?',
        respuesta: 20 - n, explicacion: 'Hay ' + n + ' posiciones cambiadas por X, así que aciertan $20 - ' + n + ' = ' + (20 - n) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'En el bloque 5, con el mismo número de evaluaciones, la escalada de colina llegó a la frase completa antes que la evolución.', correcta: true,
    explicacion: 'Sí: la alcanzó en la evaluación 2 821, frente a las 3 700 de la evolución. En la frase no hay óptimos locales, así que un solo escalador no se atasca.' },
  { tipo: 'opcion', enunciado: '¿Qué es un óptimo local?',
    opciones: ['Una solución que ningún vecino mejora, aunque exista otra mejor más lejos', 'La mejor solución de todas', 'La primera solución que se prueba', 'Una solución con aptitud cero'], correcta: 0,
    explicacion: 'Es un «pico pequeño»: desde él todo paso pequeño empeora, así que la escalada de colina se queda ahí.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto según el bloque 7 (cinco semillas por tasa, máximo 400 generaciones).',
    opciones: ['Con tasa 0.05 se resolvieron las 5 ejecuciones', 'Con tasa 0.5 no se resolvió ninguna', 'Con tasa 0.005 hicieron falta más generaciones que con 0.05', 'Cuanto más alta la tasa, siempre menos generaciones'], correctas: [0, 1, 2],
    explicacion: 'Con 0.005 hicieron falta 184 generaciones de media y con 0.05, 48. Pero con 0.2 una no terminó y con 0.5 ninguna: demasiada mutación destruye lo acertado.' },
  { tipo: 'opcion', enunciado: 'Subir mucho la tasa de mutación hace que la búsqueda...',
    opciones: ['explore más y explote menos', 'explote más y explore menos', 'deje de necesitar la aptitud', 'calcule derivadas'], correcta: 0,
    explicacion: 'Mutar mucho prueba cosas nuevas (explorar) pero estropea lo que ya funcionaba (se explota menos).' },
  { tipo: 'numerica', enunciado: 'Con tasa de mutación 0.05 y frases de 20 letras, ¿cuántas letras se eligen para cambiar de media en cada copia?', respuesta: 1, tolerancia: 0.001,
    explicacion: 'Cada letra se elige con probabilidad 0.05: de media $20 \\cdot 0.05 = 1$.' },
  { tipo: 'opcion', enunciado: '¿Qué error da <code>frase[3] = \'X\'</code> si <code>frase</code> es una cadena?',
    opciones: ['<code>TypeError: \'str\' object does not support item assignment</code>', '<code>IndexError: string index out of range</code>', '<code>ValueError: invalid literal</code>', 'Ninguno: cambia la letra'], correcta: 0,
    explicacion: 'Las cadenas de Python no se pueden modificar. Se convierte a lista, se cambia y se une con <code>\'\'.join</code>.' },
  { tipo: 'vf', enunciado: 'Con el padre participando en la selección, la mejor aptitud nunca baja de una generación a la siguiente.', correcta: true,
    explicacion: 'Si ningún hijo es mejor, el padre sigue siendo el elegido, así que la aptitud se mantiene.' },
  { tipo: 'opcion', enunciado: '¿Por qué la búsqueda aleatoria se queda en 5 letras con 3 700 intentos?',
    opciones: ['Porque no tiene memoria: cada intento empieza de cero', 'Porque su tasa de mutación es muy baja', 'Porque se atasca en un óptimo local', 'Porque evalúa menos frases que la evolución'], correcta: 0,
    explicacion: 'Recuerda la mejor frase, pero no construye a partir de ella. La herencia es lo que permite acumular aciertos.' }
]);
