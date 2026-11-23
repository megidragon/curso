/* Banco de preguntas de ia-0.2.1 · Vectores y matrices */
Quiz.registrar('ia-0.2.1', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué es un vector en el sentido de esta clase?',
    opciones: ['Una lista ordenada de números en la que cada posición tiene un significado', 'Un número muy grande', 'Una tabla con filas y columnas', 'Cualquier lista de números, sin importar el orden'], correcta: 0,
    explicacion: 'Un vector es una lista ordenada: $(2, 1, 3)$ son 2 panes, 1 leche y 3 kilos de manzanas; si cambias el orden, cambias el significado.' },
  { tipo: 'numerica', enunciado: 'Calcula el producto escalar de $(1, 2, 3)$ y $(4, 5, 6)$.', respuesta: 32, tolerancia: 0.001,
    explicacion: '$1 \\cdot 4 + 2 \\cdot 5 + 3 \\cdot 6 = 4 + 10 + 18 = 32$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-4, 4), b = r.int(-4, 4), c = r.int(-4, 4), d = r.int(-4, 4), e = r.int(-4, 4), f = r.int(-4, 4);
      const s = a * d + b * e + c * f;
      return { enunciado: 'Calcula el producto escalar de $(' + a + ', ' + b + ', ' + c + ')$ y $(' + d + ', ' + e + ', ' + f + ')$.', respuesta: s,
        explicacion: 'Se multiplican posición a posición y se suma: $' + (a * d) + ' + (' + (b * e) + ') + (' + (c * f) + ') = ' + s + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const t = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15]]);
      return { enunciado: '¿Cuál es la norma (longitud) del vector $(' + t[0] + ', ' + t[1] + ')$?', respuesta: t[2],
        explicacion: '$\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = \\sqrt{' + (t[0] * t[0] + t[1] * t[1]) + '} = ' + t[2] + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Si el producto escalar de dos vectores (no nulos) vale 0, los vectores son perpendiculares.', correcta: true,
    explicacion: 'El producto escalar es $\\lVert\\mathbf{u}\\rVert\\lVert\\mathbf{v}\\rVert\\cos\\theta$; si las normas no son 0, solo puede valer 0 si $\\cos\\theta = 0$, es decir, si el ángulo es de 90°.' },
  { tipo: 'opcion', enunciado: 'Una matriz $A$ tiene forma $(5, 3)$ y un vector $\\mathbf{x}$ tiene forma $(3,)$. ¿Qué forma tiene $A\\mathbf{x}$?',
    opciones: ['$(5,)$', '$(3,)$', '$(5, 3)$', 'No se puede calcular'], correcta: 0,
    explicacion: 'Hay un producto escalar por cada fila de $A$: 5 filas dan 5 componentes. Las 3 columnas de $A$ se emparejan con las 3 componentes de $\\mathbf{x}$.' },
  { tipo: 'opcion', enunciado: 'Una matriz $A$ tiene forma $(2, 4)$ y $\\mathbf{x}$ tiene forma $(2,)$. ¿Qué pasa al ejecutar <code>A @ x</code>?',
    opciones: ['Da un <code>ValueError</code>: las 4 columnas no encajan con las 2 componentes', 'Da un vector de 2 componentes', 'Da un vector de 4 componentes', 'Da un número'], correcta: 0,
    explicacion: 'Para multiplicar, el número de columnas de $A$ (4) debe coincidir con las componentes de $\\mathbf{x}$ (2). No coinciden, así que NumPy lanza un <code>ValueError</code>. <code>x @ A</code> sí funcionaría y daría forma $(4,)$.' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const a = r.int(-3, 3), b = r.int(-3, 3), c = r.int(-3, 3), d = r.int(-3, 3), x = r.int(-3, 3), y = r.int(-3, 3);
      const s = c * x + d * y;
      return { enunciado: 'Calcula la <strong>segunda</strong> componente de $\\begin{pmatrix} ' + a + ' & ' + b + ' \\\\ ' + c + ' & ' + d + ' \\end{pmatrix} \\begin{pmatrix} ' + x + ' \\\\ ' + y + ' \\end{pmatrix}$.', respuesta: s,
        explicacion: 'La segunda componente es la segunda fila por el vector: $' + c + ' \\cdot ' + x + ' + ' + d + ' \\cdot ' + y + ' = ' + s + '$.' };
    } },
  { tipo: 'opcion', enunciado: '¿Qué hace <code>u * v</code> si <code>u</code> y <code>v</code> son arrays de NumPy de forma <code>(3,)</code>?',
    opciones: ['Multiplica posición a posición y devuelve otro vector de 3 componentes', 'Calcula el producto escalar (un número)', 'Calcula la norma', 'Da error'], correcta: 0,
    explicacion: 'El <code>*</code> de NumPy es elemento a elemento. Para el producto escalar hay que sumar después (<code>np.sum(u * v)</code>) o usar <code>u @ v</code>.' },
  { tipo: 'multiple', enunciado: 'Marca todas las expresiones que calculan el producto escalar de los arrays <code>u</code> y <code>v</code> de forma <code>(3,)</code>.',
    opciones: ['<code>u @ v</code>', '<code>np.dot(u, v)</code>', '<code>np.sum(u * v)</code>', '<code>np.linalg.norm(u * v)</code>'], correctas: [0, 1, 2],
    explicacion: 'Las tres primeras suman los productos por parejas. La cuarta calcula la longitud del vector de productos, que es otra cosa.' },
  { tipo: 'opcion', enunciado: 'Ana es $(2, 1, -2, -2)$. ¿Qué vector tiene similitud coseno 1 con Ana?',
    opciones: ['$(4, 2, -4, -4)$', '$(-2, -1, 2, 2)$', '$(2, 1, 2, 2)$', '$(1, 1, 1, 1)$'], correcta: 0,
    explicacion: '$(4, 2, -4, -4)$ es el doble de Ana: apunta en la misma dirección, así que la similitud es 1. $(-2, -1, 2, 2)$ es el opuesto (similitud −1).' },
  { tipo: 'vf', enunciado: 'Para matrices cualesquiera, $AB$ y $BA$ siempre dan el mismo resultado.', correcta: false,
    explicacion: 'El producto de matrices no es conmutativo: en general $AB \\neq BA$, y a veces uno de los dos ni siquiera existe por las formas.' },
  { tipo: 'opcion', enunciado: 'Una capa de red neuronal recibe vectores de 10 componentes y tiene 3 neuronas. Si calcula $W\\mathbf{x} + \\mathbf{b}$, ¿qué forma tiene $W$?',
    opciones: ['$(3, 10)$', '$(10, 3)$', '$(3, 3)$', '$(10, 10)$'], correcta: 0,
    explicacion: 'Una fila de pesos por neurona (3) y una columna por entrada (10). Así $W\\mathbf{x}$ da 3 salidas.' },
  { tipo: 'opcion', enunciado: '¿Adónde lleva la rotación de 90° (sentido antihorario) el punto $(1, 0)$?',
    opciones: ['$(0, 1)$', '$(0, -1)$', '$(-1, 0)$', '$(1, 1)$'], correcta: 0,
    explicacion: 'Con $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$: primera fila $0 \\cdot 1 + (-1) \\cdot 0 = 0$, segunda $1 \\cdot 1 + 0 \\cdot 0 = 1$.' }
]);
