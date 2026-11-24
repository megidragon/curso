/* Banco de preguntas de la clase ia-2.3.2 · Inicialización y gradientes que se desvanecen o explotan */
Quiz.registrar('ia-2.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Por qué no se inician todos los pesos de una capa con el mismo valor?',
    opciones: ['Porque todas las neuronas calcularían y aprenderían lo mismo', 'Porque NumPy no lo permite', 'Porque la pérdida sería negativa', 'Porque los sesgos dejarían de existir'], correcta: 0,
    explicacion: 'Con pesos iguales, todas las neuronas reciben la misma entrada y el mismo gradiente: siguen siendo clones para siempre. Hay que romper la simetría con números al azar.' },
  { tipo: 'vf', enunciado: 'Iniciar los sesgos a cero es habitual y no causa el problema de las neuronas clonadas, siempre que los pesos sean aleatorios.', correcta: true,
    explicacion: 'La simetría se rompe con los pesos. Los sesgos suelen empezar en cero.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const f = r.pick([0.8, 0.9, 1.1, 1.2]), n = r.pick([10, 20, 30]);
      return { enunciado: 'Cada capa multiplica la señal por ' + f + '. ¿Qué tamaño tiene una señal de tamaño 1 tras ' + n + ' capas?', respuesta: Math.pow(f, n),
        explicacion: 'Se multiplica ' + n + ' veces: $' + f + '^{' + n + '} = ' + Math.pow(f, n).toPrecision(4) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const ne = r.pick([64, 128, 256, 400, 784]), ns = r.pick([10, 32, 64, 128]);
      const tipo = r.pick(['He', 'Xavier']);
      const v = tipo === 'He' ? Math.sqrt(2 / ne) : Math.sqrt(2 / (ne + ns));
      return { enunciado: 'Una capa tiene ' + ne + ' entradas y ' + ns + ' salidas. ¿Qué desviación típica da la inicialización de ' + tipo + ' (versión normal)?', respuesta: v,
        explicacion: tipo === 'He' ? 'He: $\\sqrt{2/n_e} = \\sqrt{2/' + ne + '} = ' + v.toFixed(4) + '$.' : 'Xavier: $\\sqrt{2/(n_e + n_s)} = \\sqrt{2/' + (ne + ns) + '} = ' + v.toFixed(4) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué la inicialización de He usa el doble de varianza que la regla $1/n$?',
    opciones: ['Porque ReLU anula la mitad de los valores y con ellos la mitad de la varianza', 'Porque las redes de He tienen el doble de capas', 'Porque compensa la tasa de aprendizaje', 'Porque así los pesos son positivos'], correcta: 0,
    explicacion: 'Con ReLU, las sumas negativas pasan a 0 y la media de los cuadrados se reduce a la mitad. Doblar la varianza de los pesos lo compensa.' },
  { tipo: 'multiple', enunciado: 'En el bloque 3 (diez capas con <code>tanh</code>), marca lo que se observó.',
    opciones: ['Con desviación 0.01 la señal se apaga casi a cero en pocas capas', 'Con desviación 1 las neuronas se saturan cerca de ±1', 'Con Xavier la señal baja despacio pero sigue viva', 'Con Xavier la señal crece capa a capa'], correctas: [0, 1, 2],
    explicacion: 'Desviaciones 0.156, 0.025… con 0.01; 0.974 en todas las capas con 1; de 0.627 a 0.227 con Xavier. No crece.' },
  { tipo: 'numerica', enunciado: 'Recorta el gradiente $g = (30, -40)$ con umbral $c = 10$. ¿Cuánto vale su primera componente?', respuesta: 6, tolerancia: 0.001,
    explicacion: 'La norma es 50; se multiplica por $10/50 = 0.2$: $(6, -8)$.' },
  { tipo: 'vf', enunciado: 'El recorte del gradiente resuelve el desvanecimiento del gradiente.', correcta: false,
    explicacion: 'Solo limita los gradientes grandes; uno diminuto pasa sin cambios. Es un remedio contra la explosión.' },
  { tipo: 'opcion', enunciado: 'Una red de diez capas tiene la pérdida fija en 2.30 con diez clases desde la primera época. ¿Qué compruebas primero?',
    opciones: ['La desviación de las activaciones de cada capa', 'El número de épocas', 'El nombre de las variables', 'Que la tasa sea exactamente 0.001'], correcta: 0,
    explicacion: '2.30 es $\\ln 10$: la red reparte la probabilidad por igual. Si las activaciones de las últimas capas son casi cero, la señal se ha apagado y hay que cambiar la inicialización.' },
  { tipo: 'opcion', enunciado: '¿Qué línea inicia con He una capa de <code>ne</code> entradas y <code>ns</code> salidas?',
    opciones: ['<code>rng.normal(0, np.sqrt(2 / ne), (ne, ns))</code>', '<code>rng.normal(0, 2 / ne, (ne, ns))</code>', '<code>np.zeros((ne, ns))</code>', '<code>rng.normal(0, np.sqrt(ne / 2), (ne, ns))</code>'], correcta: 0,
    explicacion: 'He fija la varianza en $2/n_e$; <code>rng.normal</code> recibe la desviación, que es su raíz.' }
]);
