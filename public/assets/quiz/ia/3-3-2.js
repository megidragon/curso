/* Banco de preguntas de ia-3.3.2 · Quitar ruido, detectar anomalías y pasear por el espacio latente */
Quiz.registrar('ia-3.3.2', [
  { tipo: 'opcion', dificultad: 1, enunciado: 'Al entrenar un autocodificador que quita ruido, ¿qué se le da como entrada y con qué se compara su salida?',
    opciones: ['Entrada con ruido; se compara con la imagen limpia', 'Entrada limpia; se compara con la imagen con ruido', 'Entrada con ruido; se compara con la misma imagen con ruido', 'Entrada limpia; se compara con la etiqueta'], correcta: 0,
    explicacion: 'Si se comparara con la imagen ruidosa, aprendería a reproducir el ruido. El objetivo es la versión limpia.' },
  { tipo: 'vf', enunciado: 'Para detectar anomalías con un autocodificador hace falta entrenarlo con muchos ejemplos de anomalías.', correcta: false,
    explicacion: 'Se entrena solo con datos normales. Lo raro se reconoce porque la red lo reconstruye mal: su error es alto.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = [r.int(-5, 5), r.int(-5, 5)], b = [r.int(-5, 5), r.int(-5, 5)], t = r.pick([0.25, 0.5, 0.75]);
      const v = (1 - t) * a[0] + t * b[0];
      return { enunciado: 'Interpola entre los códigos $\\mathbf{z}_A = (' + a[0] + ', ' + a[1] + ')$ y $\\mathbf{z}_B = (' + b[0] + ', ' + b[1] + ')$ con $t = ' + t + '$. ¿Cuánto vale la primera componente de $\\mathbf{z}(t)$?',
        respuesta: Math.abs(v) < 1e-12 ? 0 : v, tolAbs: 0.001,
        explicacion: '$(1 - ' + t + ')\\cdot(' + a[0] + ') + ' + t + '\\cdot(' + b[0] + ') = ' + v + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.002,
    generar: function (r) {
      const fa = r.int(2, 20), de = r.int(10, 45);
      return { enunciado: 'Un detector analiza 1000 datos normales y 50 anomalías. Da la alarma en ' + fa + ' normales y en ' + de + ' anomalías. ¿Qué fracción de las alarmas es correcta (precisión)?',
        respuesta: de / (fa + de), explicacion: 'Alarmas: $' + fa + ' + ' + de + ' = ' + (fa + de) + '$; correctas: $' + de + '$. Precisión: $' + de + '/' + (fa + de) + '$.' };
    } },
  { tipo: 'opcion', enunciado: 'Fijas el umbral de anomalía en el percentil 99 de los errores de los datos normales de entrenamiento. ¿Qué significa?',
    opciones: ['El 99 % de esos datos normales tiene un error menor que el umbral', 'El 99 % de las anomalías se detecta', 'El umbral vale 0.99', 'Solo el 1 % de las alarmas son correctas'], correcta: 0,
    explicacion: 'El percentil 99 deja por debajo el 99 % de los valores; con ese umbral, alrededor del 1 % de los datos normales daría una falsa alarma.' },
  { tipo: 'opcion', enunciado: 'Si bajas el umbral de anomalía, ¿qué ocurre normalmente?',
    opciones: ['Detectas más anomalías, pero también das más falsas alarmas', 'Detectas menos anomalías y das menos falsas alarmas', 'No cambia nada', 'Desaparecen las falsas alarmas'], correcta: 0,
    explicacion: 'Más datos quedan por encima del umbral: tanto anomalías como datos normales.' },
  { tipo: 'multiple', enunciado: 'Marca lo que es cierto sobre interpolar entre el código de un 3 y el de un 8.',
    opciones: ['Con $t = 0$ se obtiene el código del 3', 'Los puntos intermedios se pasan por el decodificador', 'Da lo mismo que mezclar los píxeles de las dos imágenes', 'Puede atravesar zonas vacías del espacio latente'], correctas: [0, 1, 3],
    explicacion: 'Mezclar píxeles superpone los dos dígitos; interpolar en el espacio latente produce formas intermedias, siempre que el camino no cruce un hueco.' },
  { tipo: 'opcion', enunciado: '¿Por qué el espacio latente de un autocodificador normal tiene «huecos»?',
    opciones: ['Porque la pérdida solo exige que se decodifiquen bien los códigos de datos reales, no los demás puntos', 'Porque el cuello es demasiado ancho', 'Porque el ruido los crea', 'Porque Adam no converge'], correcta: 0,
    explicacion: 'Nada en el entrenamiento obliga a que un punto alejado de todos los códigos reales dé algo con sentido.' },
  { tipo: 'numerica', enunciado: 'Un píxel vale 0.2 y el ruido le suma −0.5. ¿Cuánto vale tras <code>clamp(0, 1)</code>?', respuesta: 0, tolerancia: 0.01, tolAbs: 0.001,
    explicacion: '$0.2 - 0.5 = -0.3$, que se recorta a $0$.' },
  { tipo: 'vf', enunciado: 'En el bloque 4, el dígito que más se le escapó al detector entrenado con unos fue el 7.', correcta: true,
    explicacion: 'El 7 se marcó como anomalía el 97.1 % de las veces, el porcentaje más bajo entre los dígitos distintos del 1: su trazo es el que más se parece a un 1.' },
  { tipo: 'opcion', enunciado: '¿Por qué el ruido se genera de nuevo en cada lote dentro del bucle de entrenamiento?',
    opciones: ['Para que la red no memorice unas manchas concretas y aprenda a quitar cualquier ruido', 'Para que el entrenamiento sea más rápido', 'Porque <code>randn_like</code> solo funciona dentro de un bucle', 'Para que la pérdida sea siempre la misma'], correcta: 0,
    explicacion: 'Con ruido distinto cada vez, lo único que se repite es el dígito limpio, y eso es lo que la red aprende a devolver.' },
  { tipo: 'opcion', enunciado: 'Le das a un limpiador entrenado con dígitos la foto con ruido de una letra. ¿Qué es lo más probable?',
    opciones: ['Devuelve un dígito parecido y su error de reconstrucción es alto', 'Devuelve la letra limpia', 'Da un error de Python', 'Devuelve una imagen en blanco con error cero'], correcta: 0,
    explicacion: 'El decodificador solo sabe dibujar lo que ha visto: dígitos. Por eso el error también sirve como alarma.' }
]);
