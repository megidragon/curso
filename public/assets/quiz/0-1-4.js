/* Banco de preguntas — 0.1.4 Proporciones, porcentajes y unidades */
Quiz.registrar('0.1.4', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const n0 = r.pick([2, 4, 5]), g = r.pick([150, 200, 250, 300]), n1 = r.pick([3, 6, 8, 10, 12]);
      const res = g / n0 * n1;
      return {
        enunciado: 'Una receta para ' + n0 + ' personas lleva ' + g + ' g de arroz. ¿Cuántos gramos hacen falta para ' + n1 + ' personas?',
        respuesta: res, unidad: 'g',
        explicacion: 'Proporcionalidad directa. Por persona: $' + g + '\\div' + n0 + '=' + (g / n0) + '$ g. Para ' + n1 + ': $' + n1 + '\\cdot' + (g / n0) + '=' + res + '$ g.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '5 grifos iguales llenan un depósito en 12 horas. ¿Cuánto tardan 3 grifos?',
    opciones: ['20 h', '7.2 h', '10 h', '36 h'],
    correcta: 0,
    explicacion: 'Menos grifos, más tiempo: proporcionalidad inversa. Lo constante es grifos × horas $=5\\cdot12=60$. Con 3 grifos: $60\\div3=20$ h. 7.2 h es el error de tratarla como directa.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const p = r.pick([10, 15, 20, 25, 30, 40]), c = r.pick([60, 80, 120, 200, 240, 360]);
      const res = p * c / 100;
      return {
        enunciado: '¿Cuánto es el ' + p + ' % de ' + c + '?',
        respuesta: res,
        explicacion: '$' + p + '\\,\\%=' + (p / 100) + '$, y $' + (p / 100) + '\\cdot' + c + '=' + res + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si un precio sube un 10 % y luego baja un 10 %, vuelve a ser el mismo.',
    correcta: false,
    explicacion: 'Falso: $1.10\\cdot0.90=0.99$. Queda el 99 %, un 1 % menos. El segundo porcentaje se aplica sobre una cantidad mayor.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: 'Convierte 90 km/h a m/s.',
    respuesta: 25, unidad: 'm/s',
    explicacion: '$90\\cdot\\tfrac{1000\\ \\mathrm m}{1\\ \\mathrm{km}}\\cdot\\tfrac{1\\ \\mathrm h}{3600\\ \\mathrm s}=\\tfrac{90}{3.6}=25$ m/s.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuántos cm² hay en 1 m²?',
    opciones: ['$10\\,000$', '$100$', '$1000$', '$1\\,000\\,000$'],
    correcta: 0,
    explicacion: '$1\\ \\mathrm m=100\\ \\mathrm{cm}$, así que $1\\ \\mathrm{m^2}=100\\cdot100=10^4\\ \\mathrm{cm^2}$. El factor se eleva al cuadrado. $10^6$ sería para m³ → cm³.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca <strong>todas</strong> las unidades <strong>básicas</strong> del SI.',
    opciones: ['metro (m)', 'kilogramo (kg)', 'segundo (s)', 'kilómetro por hora (km/h)', 'litro (L)'],
    correctas: [0, 1, 2],
    explicacion: 'Metro, kilogramo y segundo son básicas (junto con amperio, kelvin, mol y candela). km/h es una unidad derivada (y no del SI: la del SI es m/s). El litro es una unidad de volumen aceptada, pero no básica: $1\\ \\mathrm L=10^{-3}\\ \\mathrm{m^3}$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Qué significa el prefijo «mili» (m), como en milímetro?',
    opciones: ['$10^{-3}$', '$10^{3}$', '$10^{-6}$', '$10^{6}$'],
    correcta: 0,
    explicacion: 'Mili es una milésima: $1\\ \\mathrm{mm}=10^{-3}\\ \\mathrm m$. Kilo es $10^3$, micro $10^{-6}$ y mega $10^6$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    generar: function (r) {
      const t = r.pick([20, 25, 30, 40]), d = r.pick([16, 18, 20, 24, 32]);
      const res = Math.round(d / t * 100 * 100) / 100;
      return {
        enunciado: 'En un examen de ' + t + ' preguntas aciertas ' + Math.min(d, t) + '. ¿Qué porcentaje has acertado?',
        respuesta: Math.round(Math.min(d, t) / t * 10000) / 100, unidad: '%',
        explicacion: '$\\dfrac{' + Math.min(d, t) + '}{' + t + '}\\cdot100=' + (Math.round(Math.min(d, t) / t * 10000) / 100) + '\\,\\%$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El precio de un taxi (3 € fijos más 1 € por km) es directamente proporcional a los kilómetros recorridos.',
    correcta: false,
    explicacion: 'Falso: 10 km cuestan 13 € y 20 km cuestan 23 €, no el doble. Por la parte fija, el cociente precio/km no es constante (la recta no pasa por el origen).'
  }
]);
