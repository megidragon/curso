/* Banco de preguntas de ia-1.1.4 · Sobreajuste, regularización y validación cruzada */
Quiz.registrar('ia-1.1.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Un modelo tiene ECM 0.02 en entrenamiento y 15 en validación. ¿Qué le pasa?',
    opciones: ['Sobreajuste', 'Subajuste', 'Está perfectamente ajustado', 'La tasa de aprendizaje es demasiado pequeña'], correcta: 0,
    explicacion: 'Va muy bien con los datos que ha visto y muy mal con los nuevos: ha memorizado el ruido. El subajuste daría errores altos en los dos.' },
  { tipo: 'opcion', enunciado: '¿Qué tiene un modelo demasiado rígido, como una recta para datos con forma de parábola?',
    opciones: ['Mucho sesgo y poca varianza', 'Poco sesgo y mucha varianza', 'Poco sesgo y poca varianza', 'Ningún error'], correcta: 0,
    explicacion: 'Se equivoca siempre de la misma forma (sesgo) y cambia poco de un conjunto de datos a otro (poca varianza). En el bloque 4: sesgo² 3.44, varianza 0.40.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], e = r.pick([0.2, 0.5, 1, 1.5]), lam = r.pick([0.01, 0.1, 0.5]);
      const s2 = w[0] * w[0] + w[1] * w[1] + w[2] * w[2], res = Math.round((e + lam * s2) * 1e6) / 1e6;
      return { enunciado: 'Pesos $(' + w.join(', ') + ')$, ECM $= ' + e + '$ y $\\lambda = ' + lam + '$. ¿Cuánto vale la pérdida con regularización L2?', respuesta: res,
        explicacion: 'Suma de cuadrados: $' + s2 + '$. Pérdida: $' + e + ' + ' + lam + ' \\cdot ' + s2 + ' = ' + res + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const w = r.pick([-3, -1.5, -0.4, 0.2, 0.8, 2.5]), el = r.pick([0.1, 0.3, 0.5, 1]);
      const m = Math.max(Math.abs(w) - el, 0), res = m === 0 ? 0 : Math.round(Math.sign(w) * m * 1e6) / 1e6;
      return { enunciado: 'Paso de regularización L1 con $\\eta\\lambda = ' + el + '$: ¿en qué se convierte un peso de $' + w + '$?', respuesta: res, tolAbs: 1e-6,
        explicacion: '$\\operatorname{sgn}(w)\\max(|w| - \\eta\\lambda, 0) = ' + (w < 0 ? '-' : '') + '\\max(' + Math.abs(w) + ' - ' + el + ', 0) = ' + res + '$.' + (res === 0 ? ' Habría cruzado el cero, así que se queda en 0.' : '') };
    } },
  { tipo: 'vf', enunciado: 'La regularización L2 suele dejar muchos pesos exactamente en cero.', correcta: false,
    explicacion: 'L2 encoge todos los pesos en proporción a su tamaño, pero casi nunca a cero exacto. La que pone ceros es la L1 (lasso).' },
  { tipo: 'vf', enunciado: 'Elegir $\\lambda$ mirando el error en los datos de prueba hace que esa nota final sea optimista.', correcta: true,
    explicacion: 'La prueba deja de ser un examen con datos nuevos: la información se filtra al modelo. Se elige con validación (cruzada) y se prueba una sola vez.' },
  { tipo: 'numerica', enunciado: 'Validación cruzada dejando uno fuera con las medidas $2, 4, 9$ y el modelo «predigo la media de lo visto». ¿Cuánto vale el CV?', respuesta: 19.5, tolerancia: 0.001,
    explicacion: 'Aparto el 2: media 6.5, error $4.5^2 = 20.25$. Aparto el 4: media 5.5, $1.5^2 = 2.25$. Aparto el 9: media 3, $6^2 = 36$. Media: $(20.25 + 2.25 + 36)/3 = 58.5/3 = 19.5$.' },
  { tipo: 'numerica', enunciado: 'Con 60 datos y validación cruzada de 4 pliegues, ¿con cuántos datos se entrena en cada turno?', respuesta: 45, tolerancia: 0.001,
    explicacion: 'Cada pliegue tiene $60/4 = 15$; se entrena con los otros 3: 45.' },
  { tipo: 'opcion', enunciado: 'Nuestra pérdida es ECM $+ \\lambda\\sum w_j^2$ con 30 datos. ¿Qué <code>alpha</code> de <code>Ridge</code> equivale a $\\lambda = 0.01$?',
    opciones: ['0.3', '0.01', '0.005', '3'], correcta: 0,
    explicacion: '<code>Ridge</code> usa la suma de los errores al cuadrado, no la media. Multiplicando nuestra pérdida por $n$: $\\alpha = n\\lambda = 30 \\cdot 0.01 = 0.3$.' },
  { tipo: 'multiple', enunciado: 'Marca lo cierto sobre la validación cruzada de $k$ pliegues.',
    opciones: ['Cada dato de desarrollo valida exactamente una vez', 'Se promedian los $k$ errores', 'Se usan los datos de prueba como uno de los pliegues', 'Da una estimación menos dependiente de una partición concreta que una sola validación'], correctas: [0, 1, 3],
    explicacion: 'Los pliegues salen de los datos de desarrollo; la prueba queda aparte para el final. Promediar $k$ turnos reduce el efecto de qué datos tocaron en cada uno.' },
  { tipo: 'opcion', enunciado: 'En el descenso de gradiente con L2, ¿qué se añade al gradiente de los pesos?',
    opciones: ['$2\\lambda\\mathbf{w}$', '$\\lambda$', '$2\\lambda b$', '$\\lambda\\,\\operatorname{sgn}(\\mathbf{w})$ siempre'], correcta: 0,
    explicacion: 'La derivada de $\\lambda w_j^2$ es $2\\lambda w_j$. El sesgo no se penaliza. El signo aparece en la L1.' },
  { tipo: 'opcion', enunciado: 'Al subir mucho $\\lambda$ en un polinomio de grado 15, ¿qué ocurre?',
    opciones: ['Los pesos tienden a 0 y el modelo se acerca a una recta horizontal: subajuste', 'El modelo sobreajusta cada vez más', 'El error de entrenamiento baja', 'El sesgo $b$ se hace 0'], correcta: 0,
    explicacion: 'La penalización domina y lleva los pesos a 0; solo queda el sesgo, que predice la media. El error de entrenamiento sube.' }
]);
