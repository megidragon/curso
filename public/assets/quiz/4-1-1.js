/* Banco de preguntas — 4.1.1 Leyes de la termodinámica, máquinas térmicas y entropía */
Quiz.registrar('4.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas magnitudes es una <strong>función de estado</strong>?',
    opciones: ['La energía interna $U$', 'El calor $Q$ absorbido', 'El trabajo $W$ realizado', 'El calor por unidad de tiempo'],
    correcta: 0,
    explicacion: '$U$ depende solo del estado ($\\oint\\dd U=0$). $Q$ y $W$ dependen del camino: sus diferenciales $\\delta Q$, $\\delta W$ son inexactas; solo su diferencia $Q-W=\\Delta U$ es independiente del camino.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const Th = r.pick([450, 500, 600, 750, 800, 900]), Tc = r.pick([250, 280, 300, 320]);
      return {
        enunciado: '¿Cuál es el rendimiento máximo (en tanto por uno) de una máquina térmica que trabaja entre $T_h=' + Th + '$ K y $T_c=' + Tc + '$ K?',
        respuesta: 1 - Tc / Th,
        explicacion: 'Teorema de Carnot: $\\eta_C=1-T_c/T_h=1-' + Tc + '/' + Th + '\\approx' + (1 - Tc / Th).toFixed(4) + '$. Ninguna máquina entre esos focos puede superarlo.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En todo proceso adiabático la entropía del sistema permanece constante.',
    correcta: false,
    explicacion: 'Solo en los adiabáticos <em>reversibles</em> (isentrópicos). La expansión libre de Joule es adiabática ($Q=0$) y la entropía del gas aumenta en $nR\\ln(V_2/V_1)$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([1, 2, 3]), f = r.pick([2, 3, 4, 5]);
      const ds = n * 8.314462618 * Math.log(f);
      return {
        enunciado: n + ' mol de gas ideal se expanden libremente en un recipiente aislado hasta multiplicar su volumen por ' + f + '. ¿Cuánto vale $\\Delta S$ del gas?',
        respuesta: ds,
        explicacion: '$T$ no cambia ($Q=W=0\\Rightarrow\\Delta U=0$). Con un camino isotermo reversible equivalente: $\\Delta S=nR\\ln(V_2/V_1)=' + n + '\\times8.314\\times\\ln' + f + '\\approx' + ds.toFixed(2) + '$ J/K.'
      };
    },
    unidad: 'J/K', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const rr = r.pick([6, 7, 8, 9, 10, 11, 12]);
      const e = 1 - Math.pow(rr, -0.4);
      return {
        enunciado: 'Calcula el rendimiento ideal (en tanto por uno) de un ciclo Otto con relación de compresión $r=' + rr + '$ y $\\gamma=1.4$.',
        respuesta: e,
        explicacion: '$\\eta=1-r^{1-\\gamma}=1-' + rr + '^{-0.4}\\approx' + e.toFixed(4) + '$. No depende de las temperaturas, solo de $r$ y $\\gamma$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos procesos son <strong>irreversibles</strong>? Marca todos.',
    opciones: ['Expansión de un gas al vacío', 'Flujo de calor entre dos cuerpos a 300 K y 400 K', 'Compresión isoterma cuasiestática sin rozamiento', 'Mezcla de oxígeno y nitrógeno al quitar un tabique', 'Frenado de un bloque por rozamiento'],
    correctas: [0, 1, 3, 4],
    explicacion: 'Expansión libre, conducción con $\\Delta T$ finito, mezcla de gases distintos y rozamiento producen entropía. Una compresión cuasiestática isoterma sin rozamiento es reversible: basta invertirla.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el diagrama $TS$, un ciclo de Carnot es…',
    opciones: ['un rectángulo', 'un triángulo', 'una elipse', 'dos hipérbolas unidas por rectas verticales'],
    correcta: 0,
    explicacion: 'Las isotermas son rectas horizontales ($T$ constante) y las adiabáticas reversibles son verticales ($S$ constante). El área del rectángulo $(T_h-T_c)\\Delta S$ es el trabajo neto.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un gas ideal con $\\gamma$ dado parte de $T_1=300$ K y se comprime adiabática y reversiblemente reduciendo su volumen en un factor $r$. Escribe $T_2$ en función de $r$ para $\\gamma=1.4$.',
    respuesta: '300*r^0.4', variables: ['r'], dominio: { r: [1.5, 20] },
    explicacion: 'De $TV^{\\gamma-1}=\\text{cte}$: $T_2=T_1(V_1/V_2)^{\\gamma-1}=300\\,r^{0.4}$ K.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Una taza de café que se enfría en una habitación disminuye su entropía, y esto no viola la segunda ley.',
    correcta: true,
    explicacion: 'El café no está aislado. Pierde $\\int\\delta Q/T_{\\rm café}$, pero el aire gana $|Q|/T_{\\rm aire}$, que es mayor porque $T_{\\rm aire}\\lt T_{\\rm café}$. La entropía total aumenta.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Tc = r.pick([253, 258, 263, 268, 273]), Th = r.pick([293, 298, 303, 308]);
      return {
        enunciado: 'Un refrigerador trabaja entre un interior a $' + Tc + '$ K y una cocina a $' + Th + '$ K. ¿Cuál es su coeficiente de operación máximo $\\mathrm{COP}_R=Q_c/W$?',
        respuesta: Tc / (Th - Tc),
        explicacion: '$\\mathrm{COP}_R=T_c/(T_h-T_c)=' + Tc + '/' + (Th - Tc) + '\\approx' + (Tc / (Th - Tc)).toFixed(3) + '$. Cuanto menor es la diferencia de temperaturas, más barato es refrigerar.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La demostración del teorema de Carnot se basa en que, si una máquina superara a una reversible, el conjunto…',
    opciones: ['convertiría íntegramente en trabajo calor de un único foco', 'crearía energía de la nada', 'violaría la ley cero', 'tendría entropía negativa'],
    correcta: 0,
    explicacion: 'Haciendo funcionar la reversible como refrigerador con el mismo $Q_h$, el foco caliente queda intacto y sobra un trabajo neto tomado solo del foco frío: viola Kelvin-Planck. La primera ley no se viola (el trabajo sale de calor).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Se mezclan 2.0 kg de agua a 90 °C con 2.0 kg a 10 °C en un recipiente aislado ($c=4186$ J kg⁻¹ K⁻¹). ¿Cuánta entropía se produce?',
    respuesta: 2 * 4186 * (Math.log(323.15 / 363.15) + Math.log(323.15 / 283.15)), unidad: 'J/K', tolerancia: 0.01,
    explicacion: '$T_f=50$ °C $=323.15$ K. $\\Delta S=mc[\\ln(323.15/363.15)+\\ln(323.15/283.15)]=8372\\times(-0.11670+0.13213)\\approx129$ J/K.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'Un gas ideal clásico con $C_V$ constante cumple la tercera ley de la termodinámica.',
    correcta: false,
    explicacion: 'Su entropía $S=C_V\\ln T+\\dots$ diverge a $-\\infty$ cuando $T\\to0$, y $C_V$ no se anula. La tercera ley exige un tratamiento cuántico a baja temperatura (módulo 4.3).'
  }
]);
