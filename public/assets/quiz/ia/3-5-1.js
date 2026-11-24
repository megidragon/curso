Quiz.registrar('ia-3.5.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es el grado de un nodo en un grafo?',
    opciones: ['El número de aristas que lo tocan', 'Su posición en la lista de nodos', 'El número total de nodos del grafo', 'El valor de su característica'], correcta: 0,
    explicacion: 'El grado cuenta los vecinos: las aristas que tienen a ese nodo como extremo. En la matriz de adyacencia es la suma de su fila.' },
  { tipo: 'vf', enunciado: 'La matriz de adyacencia de un grafo sin dirección es simétrica.', correcta: true,
    explicacion: 'Si $i$ está unido a $j$, también $j$ lo está a $i$: $A_{ij} = A_{ji}$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(3, 12);
      return { enunciado: 'Un grafo sin dirección tiene ' + a + ' aristas. ¿Cuánto suman todos los números de su matriz de adyacencia (de ceros y unos, sin bucles)?', respuesta: 2 * a,
        explicacion: 'Cada arista pone un 1 en $(i, j)$ y otro en $(j, i)$: $2 \\times ' + a + ' = ' + (2 * a) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const a = r.int(1, 8), b = r.int(1, 8), v = 1 / Math.sqrt((a + 1) * (b + 1));
      return { enunciado: 'Dos nodos unidos tienen grados ' + a + ' y ' + b + ' sin contar el bucle propio. ¿Cuánto vale su casilla en la adyacencia normalizada de la GCN, $\\hat A = \\tilde D^{-1/2}(A+I)\\tilde D^{-1/2}$? Da tres decimales.', respuesta: v,
        explicacion: 'Con el bucle, los grados son ' + (a + 1) + ' y ' + (b + 1) + ': $1/\\sqrt{' + (a + 1) + ' \\cdot ' + (b + 1) + '} = ' + v.toFixed(3) + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Por qué la GCN suma la identidad a la matriz de adyacencia ($A + I$)?',
    opciones: ['Para que cada nodo conserve su propia información al mezclar', 'Para que la matriz sea simétrica', 'Para que haya más parámetros que entrenar', 'Para que los grados sean todos iguales'], correcta: 0,
    explicacion: 'Sin el bucle propio, $A h$ solo suma lo de los vecinos y el nodo olvida su propio valor. $A$ ya era simétrica y la identidad no añade parámetros.' },
  { tipo: 'opcion', enunciado: 'En una GCN, ¿qué se aprende durante el entrenamiento?',
    opciones: ['Las matrices de pesos $W$ de cada capa', 'La matriz de adyacencia $\\hat A$', 'Los grados de los nodos', 'Qué nodos están unidos'], correcta: 0,
    explicacion: '$\\hat A$ es un dato fijo del grafo. Lo que se entrena son los pesos $W$, compartidos por todos los nodos.' },
  { tipo: 'multiple', enunciado: 'Marca las tareas que son <em>sobre nodos</em>.',
    opciones: ['Predecir el bando de cada miembro del club', 'Decidir si una molécula es tóxica', 'Recomendar a dos personas que se hagan amigas', 'Clasificar cada artículo de una red de citas por su tema'], correctas: [0, 3],
    explicacion: 'El bando de cada miembro y el tema de cada artículo son respuestas por nodo. La molécula entera es una tarea sobre el grafo; recomendar una amistad es sobre aristas.' },
  { tipo: 'numerica', enunciado: 'En un grafo en fila 0–1–2–3–4–5, ¿cuántas capas GCN hacen falta como mínimo para que el valor del nodo 5 influya en el del nodo 0?', respuesta: 5, tolerancia: 0.001,
    explicacion: 'Cada capa lleva la información un salto. Del 5 al 0 hay 5 saltos.' },
  { tipo: 'vf', enunciado: 'Apilar muchas capas GCN siempre mejora el acierto, porque cada nodo ve más lejos.', correcta: false,
    explicacion: 'Con muchas capas los nodos acaban con valores casi iguales (sobresuavizado) y la red deja de distinguirlos.' },
  { tipo: 'opcion', enunciado: 'Con <code>A_norm</code> de forma (34, 34) y <code>H</code> de forma (34, 4), ¿qué línea hace bien el paso de mensajes?',
    opciones: ['<code>A_norm @ H</code>', '<code>H @ A_norm</code>', '<code>A_norm * H</code>', '<code>H.T @ A_norm.T @ H</code>'], correcta: 0,
    explicacion: '<code>A_norm @ H</code> da (34, 4): cada fila es la mezcla de las filas de los vecinos. <code>H @ A_norm</code> falla porque 4 ≠ 34, y <code>*</code> multiplica casilla a casilla.' },
  { tipo: 'opcion', enunciado: 'En el club de kárate, la red sin grafo (identidad en lugar de $\\hat A$) acertó 0.469 en los 32 nodos sin etiqueta. ¿Por qué?',
    opciones: ['Sin aristas, nada de lo aprendido en los dos nodos conocidos llega a los demás', 'Porque entrenó pocas épocas', 'Porque la pérdida no bajó', 'Porque la identidad no es simétrica'], correcta: 0,
    explicacion: 'Su pérdida bajó tanto como la de la GCN; lo que falta es el contagio por los vecinos. Cada nodo solo se ve a sí mismo.' },
  { tipo: 'vf', enunciado: 'Dos nodos con exactamente los mismos vecinos y la misma entrada reciben siempre la misma salida de una GCN.', correcta: true,
    explicacion: 'Sus filas de $\\hat A$ son iguales y la $W$ es común, así que capa tras capa salen iguales. Por eso cada nodo necesita una entrada que lo distinga.' }
]);
