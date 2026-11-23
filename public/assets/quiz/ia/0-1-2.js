/* Banco de preguntas de ia-0.1.2 · Python esencial: listas, bucles, condiciones y funciones */
Quiz.registrar('ia-0.1.2', [
  { tipo: 'numerica', dificultad: 1, enunciado: 'Con <code>x = [10, 20, 30, 40]</code>, ¿qué muestra <code>print(x[1])</code>?', respuesta: 20, tolerancia: 0.001,
    explicacion: 'Las posiciones empiezan en 0: <code>x[0]</code> es 10 y <code>x[1]</code> es 20.' },
  { tipo: 'opcion', enunciado: 'Con <code>x = [10, 20, 30, 40]</code>, ¿qué da <code>x[1:3]</code>?',
    opciones: ['<code>[20, 30]</code>', '<code>[10, 20, 30]</code>', '<code>[20, 30, 40]</code>', '<code>[10, 20]</code>'], correcta: 0,
    explicacion: 'Un trozo <code>[i:j]</code> va de la posición <code>i</code> a la <code>j</code> sin incluirla: posiciones 1 y 2.' },
  { tipo: 'numerica', enunciado: '¿Cuántas veces se ejecuta el cuerpo de <code>for i in range(6):</code>?', respuesta: 6, tolerancia: 0.001,
    explicacion: '<code>range(6)</code> da 0, 1, 2, 3, 4 y 5: seis valores.' },
  { tipo: 'vf', enunciado: 'En Python, la sangría de las líneas dentro de un <code>for</code> es solo estética: se puede quitar sin cambiar nada.', correcta: false,
    explicacion: 'La sangría decide qué líneas están dentro del bucle. Si la quitas, Python da un <code>IndentationError</code> o el programa hace otra cosa.' },
  { tipo: 'opcion', enunciado: 'Con <code>nota = 7</code>, ¿qué muestra este código?<br><code>if nota &lt; 5: print(\'A\')</code><br><code>elif nota &lt; 7: print(\'B\')</code><br><code>else: print(\'C\')</code>',
    opciones: ['C', 'B', 'A', 'B y C'], correcta: 0,
    explicacion: '¿7 &lt; 5? No. ¿7 &lt; 7? No (7 no es menor que 7). Queda el <code>else</code>: C. Solo se ejecuta un camino.' },
  { tipo: 'opcion', enunciado: '¿Qué devuelve una función que termina sin ninguna línea <code>return</code>?',
    opciones: ['<code>None</code>', '<code>0</code>', 'Lo último que mostró con <code>print</code>', 'Un error'], correcta: 0,
    explicacion: 'Si se llega al final de una función sin <code>return</code>, devuelve el valor especial <code>None</code>.' },
  { tipo: 'opcion', enunciado: 'Con <code>d = {\'a\': 1}</code>, ¿qué hace <code>d.get(\'z\', 0)</code>?',
    opciones: ['Devuelve 0, porque la clave \'z\' no existe', 'Da un <code>KeyError</code>', 'Añade la clave \'z\' con valor 0 y devuelve <code>None</code>', 'Devuelve 1'], correcta: 0,
    explicacion: '<code>get</code> busca la clave y, si no está, devuelve el valor por defecto que le das, sin fallar y sin modificar el diccionario.' },
  { tipo: 'multiple', enunciado: 'Marca las líneas que producen la lista <code>[2, 4, 6]</code>.',
    opciones: ['<code>[2 * n for n in [1, 2, 3]]</code>', '<code>[n for n in [1, 2, 3, 4, 5, 6] if n % 2 == 0]</code>', '<code>[n + 1 for n in [1, 2, 3]]</code>', '<code>[2, 4, 6]</code>'], correctas: [0, 1, 3],
    explicacion: 'La primera dobla cada número; la segunda filtra los pares (resto 0 al dividir entre 2); la cuarta es la lista escrita directamente. La tercera da <code>[2, 3, 4]</code>.' },
  { tipo: 'opcion', enunciado: 'Tras <code>import math</code>, ¿cómo se calcula la raíz cuadrada de 25?',
    opciones: ['<code>math.sqrt(25)</code>', '<code>sqrt(25)</code>', '<code>math(25).sqrt</code>', '<code>import sqrt(25)</code>'], correcta: 0,
    explicacion: '<code>import math</code> trae el módulo, y sus funciones se usan con el prefijo <code>math.</code>.' },
  { tipo: 'vf', enunciado: 'En una condición, <code>==</code> compara si dos valores son iguales, mientras que <code>=</code> guarda un valor en una variable.', correcta: true,
    explicacion: 'Un solo <code>=</code> es asignar; dos, <code>==</code>, es preguntar «¿son iguales?».' },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const v = [r.int(1, 10), r.int(1, 10), r.int(1, 10), r.int(1, 10)];
      const s = v[0] + v[1] + v[2] + v[3];
      return { enunciado: 'Un bucle suma los elementos de <code>[' + v.join(', ') + ']</code> empezando en <code>total = 0</code>. ¿Cuánto vale <code>total</code> al acabar?', respuesta: s,
        explicacion: '$' + v.join(' + ') + ' = ' + s + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const v = [];
      for (let i = 0; i < 6; i++) v.push(r.int(1, 10));
      const u = r.int(4, 7);
      const n = v.filter(function (x) { return x >= u; }).length;
      return { enunciado: 'Con <code>notas = [' + v.join(', ') + ']</code>, ¿cuántos elementos tiene <code>[n for n in notas if n &gt;= ' + u + ']</code>?', respuesta: n,
        explicacion: 'Las notas que llegan a ' + u + ' son: ' + (n ? v.filter(function (x) { return x >= u; }).join(', ') : 'ninguna') + '. En total, ' + n + '.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const pal = ['sol', 'mar', 'luz'];
      const t = [];
      for (let i = 0; i < 7; i++) t.push(r.pick(pal));
      const w = r.pick(pal);
      const n = t.filter(function (x) { return x === w; }).length;
      return { enunciado: 'Se cuentan las palabras de «' + t.join(' ') + '» con un diccionario. ¿Qué valor tiene <code>cuenta[\'' + w + '\']</code>? (Si no aparece, la respuesta es 0.)', respuesta: n,
        explicacion: '«' + w + '» aparece ' + n + ' veces en el texto.' };
    } }
]);
