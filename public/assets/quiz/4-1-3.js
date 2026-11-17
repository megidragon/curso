/* Banco de preguntas — 4.1.3 Estabilidad, transiciones de fase y Clausius-Clapeyron */
Quiz.registrar('4.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Dos fases de una sustancia pura en equilibrio a la misma $T$ y $p$ tienen necesariamente igual…',
    opciones: ['potencial químico $\\mu$', 'densidad', 'entropía molar', 'energía interna molar'],
    correcta: 0,
    explicacion: 'El equilibrio material exige $\\mu_\\alpha=\\mu_\\beta$. En una transición de primer orden la densidad, la entropía y la energía molares <em>saltan</em> de una fase a otra.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const C = r.pick([1, 2, 3]), P = r.int(1, C + 2);
      const F = C - P + 2;
      return {
        enunciado: 'Un sistema con ' + C + ' componente(s) químico(s) tiene ' + P + ' fase(s) en equilibrio. ¿Cuántos grados de libertad intensivos tiene según la regla de las fases?',
        respuesta: F === 0 ? 0 : F, tolAbs: 0.01,
        explicacion: '$\\mathcal F=C-P+2=' + C + '-' + P + '+2=' + F + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La curva de fusión del agua tiene pendiente negativa en el plano $T$–$p$ porque el hielo es menos denso que el agua líquida.',
    correcta: true,
    explicacion: 'Clapeyron: $\\dd p/\\dd T=L/(T\\Delta v)$ con $L\\gt0$ y $\\Delta v=v_{\\rm líq}-v_{\\rm hielo}\\lt0$. Resulta $\\approx-13.5$ MPa/K.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const p2 = r.pick([50, 60, 70, 80, 150, 200]);
      const L = 40650, R = 8.314462618, T = 1 / (1 / 373.15 - R * Math.log(p2 / 101.325) / L);
      return {
        enunciado: 'Con Clausius-Clapeyron ($L=40.65$ kJ/mol constante, referencia 373.15 K y 101.325 kPa), estima la temperatura de ebullición del agua a ' + p2 + ' kPa (en kelvin).',
        respuesta: T,
        explicacion: '$1/T_2=1/T_1-(R/L)\\ln(p_2/p_1)$ da $T_2\\approx' + T.toFixed(1) + '$ K $\\approx' + (T - 273.15).toFixed(1) + '$ °C.'
      };
    },
    unidad: 'K', tolerancia: 0.003
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En una transición de fase de primer orden, según la clasificación de Ehrenfest…',
    opciones: ['las primeras derivadas de $\\mu$ ($s$ y $v$) son discontinuas', '$\\mu$ es discontinuo', 'solo la capacidad calorífica es discontinua', 'no hay calor latente'],
    correcta: 0,
    explicacion: '$\\mu$ es continuo (es lo que define la coexistencia), pero $s=-\\partial\\mu/\\partial T$ y $v=\\partial\\mu/\\partial p$ saltan: hay calor latente $L=T\\Delta s$ y cambio de volumen.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las condiciones necesarias para que un estado de equilibrio de un fluido sea estable.',
    opciones: ['$C_V\\gt0$', '$\\kappa_T\\gt0$', '$(\\partial p/\\partial V)_T\\lt0$', '$\\alpha\\gt0$'],
    correctas: [0, 1, 2],
    explicacion: '$\\kappa_T\\gt0$ equivale a $(\\partial p/\\partial V)_T\\lt0$. La dilatación $\\alpha$ puede ser negativa sin inestabilidad: el agua entre 0 y 4 °C tiene $\\alpha\\lt0$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const gases = [['N₂', 1.370, 0.0387], ['Ar', 1.355, 0.03201], ['O₂', 1.382, 0.03186], ['CO₂', 3.640, 0.04267], ['H₂O', 5.536, 0.03049]];
      const g = r.pick(gases), pc = g[1] / (27 * g[2] * g[2]);
      return {
        enunciado: 'Con las constantes de van der Waals del ' + g[0] + ' ($a=' + g[1] + '$ L² bar mol⁻², $b=' + g[2] + '$ L/mol), calcula la presión crítica en bar.',
        respuesta: pc,
        explicacion: '$p_c=a/(27b^2)=' + g[1] + '/(27\\times' + g[2] + '^2)\\approx' + pc.toFixed(1) + '$ bar.'
      };
    },
    unidad: 'bar', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 1,
    enunciado: '¿Cuánto vale el factor de compresibilidad crítico $Z_c=p_cv_c/(RT_c)$ en el modelo de van der Waals?',
    respuesta: 0.375, tolerancia: 0.002,
    explicacion: 'Con $v_c=3b$, $T_c=8a/27Rb$ y $p_c=a/27b^2$: $Z_c=\\frac{a}{27b^2}\\cdot3b\\cdot\\frac{27b}{8a}=3/8$. Los fluidos reales tienen $Z_c\\approx0.23$–$0.31$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En los tramos del bucle de van der Waals con $(\\partial p/\\partial v)_T\\lt0$ que quedan dentro de la región de coexistencia, el fluido es metaestable.',
    correcta: true,
    explicacion: 'Entre la binodal y la espinodal se cumple la estabilidad local ($\\kappa_T\\gt0$) pero el estado no minimiza $G$ globalmente: vapor sobresaturado o líquido sobrecalentado.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Con Clausius-Clapeyron integrada (vapor ideal, $L$ constante), escribe la presión de vapor $p(T)$ en kPa de una sustancia con $L/R=5000$ K que hierve a 350 K bajo 100 kPa.',
    respuesta: '100*exp(-5000*(1/T-1/350))', variables: ['T'], dominio: { T: [300, 400] },
    explicacion: '$\\ln(p/p_0)=-(L/R)(1/T-1/T_0)$, así que $p=100\\,\\e^{-5000(1/T-1/350)}$ kPa.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La construcción de Maxwell de áreas iguales se deduce de imponer…',
    opciones: ['$\\mu_l=\\mu_g$, es decir $\\int_l^g v\\,\\dd p=0$ a lo largo del bucle', '$T_l=T_g$', '$S_l=S_g$', 'que la isoterma sea monótona'],
    correcta: 0,
    explicacion: 'A $T$ constante $\\dd\\mu=v\\,\\dd p$; integrando por el bucle del líquido al gas, $\\mu_g-\\mu_l=\\int v\\,\\dd p=0$, que equivale a $\\int p\\,\\dd v=p_{\\rm coex}(v_g-v_l)$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const v = r.pick([1.2, 1.5, 1.8, 2.0]), vl = 0.6034, vg = 2.3488; // t = 0.9
      const xl = (vg - v) / (vg - vl);
      return {
        enunciado: 'Un fluido de van der Waals a $t=0.9$ coexiste en las fases $\\phi_l=0.6034$ y $\\phi_g=2.3488$. Si el volumen reducido medio es $\\phi=' + v + '$, ¿qué fracción de las moléculas está en el líquido?',
        respuesta: xl,
        explicacion: 'Regla de la palanca: $x_l=(\\phi_g-\\phi)/(\\phi_g-\\phi_l)=(2.3488-' + v + ')/1.7454\\approx' + xl.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.01
  }
]);
