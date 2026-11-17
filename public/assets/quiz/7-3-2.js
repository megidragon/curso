/* Banco de preguntas — 7.3.2 Radiactividad y reacciones nucleares */
Quiz.registrar('7.3.2', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const d = r.pick([['^{60}\\mathrm{Co}', 5.2714, 59.934], ['^{137}\\mathrm{Cs}', 30.08, 136.907], ['^{90}\\mathrm{Sr}', 28.91, 89.908]]);
      const m = r.pick([1, 2, 5, 10]); // microgramos
      const N = m * 1e-6 / d[2] * 6.02214076e23, l = Math.LN2 / (d[1] * 3.15576e7), A = l * N;
      return {
        enunciado: '¿Cuál es la actividad de $' + m + '\\ \\mu\\mathrm g$ de $' + d[0] + '$ ($t_{1/2}=' + d[1] + '$ años, masa molar $' + d[2] + '$ g/mol)? Da el resultado en Bq (1 año $=3.156\\times10^7$ s).',
        respuesta: A,
        explicacion: '$N=' + m + '\\times10^{-6}/' + d[2] + '\\times N_A=' + N.toExponential(3) + '$; $\\lambda=\\ln2/t_{1/2}=' + l.toExponential(3) + '\\ \\mathrm{s^{-1}}$; $\\mathcal A=\\lambda N=' + A.toExponential(3) + '$ Bq.'
      };
    },
    unidad: 'Bq', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const t1 = r.pick([20, 30, 50, 66, 80]), t2 = r.pick([2, 3, 5, 6, 8]);
      const l1 = Math.LN2 / t1, l2 = Math.LN2 / t2, tm = Math.log(l2 / l1) / (l2 - l1);
      return {
        enunciado: 'Una madre con $t_{1/2}=' + t1 + '$ h se desintegra en una hija con $t_{1/2}=' + t2 + '$ h. Partiendo de la madre pura, ¿en qué instante es máxima la actividad de la hija?',
        respuesta: tm,
        explicacion: '$t_{\\max}=\\ln(\\lambda_2/\\lambda_1)/(\\lambda_2-\\lambda_1)$ con $\\lambda_1=' + l1.toFixed(4) + '$ h⁻¹ y $\\lambda_2=' + l2.toFixed(4) + '$ h⁻¹: $t_{\\max}=' + tm.toFixed(2) + '$ h. En ese instante las actividades de madre e hija son iguales.'
      };
    },
    unidad: 'h', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el equilibrio secular de una cadena con una madre muy longeva, ¿qué se cumple para cada hija de vida corta?',
    opciones: ['Su actividad es igual a la de la madre', 'Su número de núcleos es igual al de la madre', 'Su actividad es nula', 'Su actividad es $\\lambda_2/(\\lambda_2-\\lambda_1)$ veces menor que la de la madre'],
    correcta: 0,
    explicacion: 'Cada hija se crea al ritmo $\\lambda_1N_1$ y se destruye al ritmo $\\lambda_2N_2$; en equilibrio ambos se igualan: $\\lambda_2N_2=\\lambda_1N_1$. Las <em>actividades</em> son iguales, pero el número de núcleos es mucho menor para la hija ($N_2/N_1=\\lambda_1/\\lambda_2$).'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La ley de Geiger-Nuttall relaciona $\\log t_{1/2}$ linealmente con $Z_d/\\sqrt{Q_\\alpha}$. ¿Cuál es su origen físico?',
    opciones: ['El factor de Gamow del efecto túnel a través de la barrera de Coulomb, $G\\propto Z_d/\\sqrt Q$', 'La regla de Sargent, $\\lambda\\propto Q^5$', 'La energía de apareamiento de la fórmula de Weizsäcker', 'La conservación del momento angular de la partícula α'],
    correcta: 0,
    explicacion: 'La probabilidad de túnel es $\\e^{-G}$ con $G\\approx\\pi\\sqrt{2\\mu Q}\\,b/\\hbar\\propto Z_d/\\sqrt Q$ (pues $b\\propto Z_d/Q$). Como aparece en un exponente, $\\log t_{1/2}$ es lineal en $Z_d/\\sqrt Q$. La regla de Sargent es de la desintegración β.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const d = r.pick([['^{210}\\mathrm{Po}', 210, 5.4075], ['^{226}\\mathrm{Ra}', 226, 4.8706], ['^{238}\\mathrm{U}', 238, 4.2699], ['^{222}\\mathrm{Rn}', 222, 5.5903], ['^{239}\\mathrm{Pu}', 239, 5.2445]]);
      const T = d[2] * (d[1] - 4) / d[1];
      return {
        enunciado: 'El $' + d[0] + '$ se desintegra por emisión $\\alpha$ con $Q_\\alpha=' + d[2] + '$ MeV. Si el núcleo padre estaba en reposo, ¿qué energía cinética tiene la partícula $\\alpha$ (aproximación no relativista, masas $\\propto A$)?',
        respuesta: T,
        explicacion: 'Con momentos iguales y opuestos, $T_\\alpha/T_d=m_d/m_\\alpha$, de modo que $T_\\alpha=Q(A-4)/A=' + d[2] + '\\times' + (d[1] - 4) + '/' + d[1] + '=' + T.toFixed(3) + '$ MeV. El núcleo hijo se lleva el resto, unos ' + ((d[2] - T) * 1000).toFixed(0) + ' keV.'
      };
    },
    unidad: 'MeV', tolerancia: 0.003
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El espectro de energía de los electrones en la desintegración $\\beta^-$ es continuo porque la energía se reparte entre el electrón, el antineutrino y (muy poco) el núcleo de retroceso.',
    correcta: true,
    explicacion: 'Con tres cuerpos en el estado final la energía de cada uno no está fijada. Este espectro continuo llevó a Pauli a proponer el neutrino en 1930.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La diferencia de masas <em>atómicas</em> entre un núclido y su isóbaro con $Z-1$ es $0.8$ MeV$/c^2$. ¿Qué procesos son posibles?',
    opciones: ['Solo la captura electrónica', 'Solo la desintegración $\\beta^+$', 'Ambas, $\\beta^+$ y captura electrónica', 'Ninguno'],
    correcta: 0,
    explicacion: 'Con masas atómicas, $Q_{\\beta^+}=\\Delta Mc^2-2m_ec^2=0.8-1.022\\lt0$: la $\\beta^+$ está prohibida. La captura electrónica solo necesita $\\Delta Mc^2\\gt B_e$ (keV), así que es posible.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const d = r.pick([['^{14}\\mathrm N(\\alpha,p)^{17}\\mathrm O', -1.1919, 4.0026, 14.0031], ['^{7}\\mathrm{Li}(p,n)^{7}\\mathrm{Be}', -1.6442, 1.00783, 7.01600], ['^{3}\\mathrm H(p,n)^{3}\\mathrm{He}', -0.7638, 1.00783, 3.01605]]);
      const T = -d[1] * (1 + d[2] / d[3]);
      return {
        enunciado: 'La reacción $' + d[0] + '$ tiene $Q=' + d[1] + '$ MeV. Con masas $m_a=' + d[2] + '$ u (proyectil) y $m_X=' + d[3] + '$ u (blanco en reposo), ¿cuál es la energía umbral del proyectil? (aproximación $T_{\\rm umbral}\\approx-Q(1+m_a/m_X)$)',
        respuesta: T,
        explicacion: '$T_{\\rm umbral}=' + (-d[1]) + '\\times(1+' + d[2] + '/' + d[3] + ')=' + T.toFixed(4) + '$ MeV. Es mayor que $|Q|$ porque parte de la energía del proyectil se invierte en el movimiento del centro de masas.'
      };
    },
    unidad: 'MeV', tolerancia: 0.005
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre la fisión son correctas? Marca todas.',
    opciones: ['El $^{235}$U se fisiona con neutrones térmicos porque la energía de enlace del neutrón capturado supera la barrera de fisión del $^{236}$U', 'La mayor parte de la energía liberada aparece como energía cinética de los fragmentos', 'El modelo de la gota predice inestabilidad instantánea si $Z^2/A\\gt2a_S/a_C\\approx50$', 'El $^{238}$U es fisible con neutrones térmicos porque es más abundante'],
    correctas: [0, 1, 2],
    explicacion: 'Al capturar un neutrón el $^{235}$U gana ~6.5 MeV (por encima de la barrera de ~6 MeV); el $^{238}$U solo 4.8 MeV, insuficiente. Unos 170 de los ~200 MeV son energía cinética de los fragmentos (repulsión de Coulomb). La condición de estabilidad de la gota es $2E_S\\gt E_C$, es decir $Z^2/A\\lt50$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'En la reacción $\\mathrm D+\\mathrm T\\to{}^4\\mathrm{He}+n$ ($Q=17.59$ MeV), ¿qué energía se lleva el neutrón si los reactivos están en reposo? Usa $m_\\alpha c^2=3727.4$ MeV y $m_nc^2=939.6$ MeV.',
    respuesta: 17.59 * 3727.4 / (3727.4 + 939.6), unidad: 'MeV', tolerancia: 0.005,
    explicacion: 'Momentos iguales y opuestos: $T_n=Q\\,m_\\alpha/(m_\\alpha+m_n)=17.59\\times3727.4/4667.0=14.05$ MeV. La $\\alpha$ se lleva 3.54 MeV, que es lo que calienta el plasma.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Ignición D-T: con $P_\\alpha=\\tfrac14n^2\\langle\\sigma v\\rangle E_\\alpha$ y pérdidas $3nk_BT/\\tau_E$, escribe el valor mínimo de $n\\tau_E$ en función de <code>T</code> ($k_BT$), <code>s</code> ($\\langle\\sigma v\\rangle$) y <code>E</code> ($E_\\alpha$).',
    respuesta: '12*T/(s*E)', variables: ['T', 's', 'E'], dominio: { T: [1, 3], s: [1, 3], E: [1, 3] },
    explicacion: '$\\tfrac14n^2\\langle\\sigma v\\rangle E_\\alpha\\ge3nk_BT/\\tau_E\\Rightarrow n\\tau_E\\ge12k_BT/(\\langle\\sigma v\\rangle E_\\alpha)$. Para D-T a 15 keV, unos $2\\times10^{20}\\ \\mathrm{s\\,m^{-3}}$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un estado excitado nuclear $J^\\pi=9/2^+$ decae a un estado $1/2^-$. ¿Cuál es la multipolaridad dominante esperada?',
    opciones: ['$M4$', '$E4$', '$E1$', '$M1$'],
    correcta: 0,
    explicacion: 'Se necesita $L\\ge|9/2-1/2|=4$. Hay cambio de paridad: $EL$ exige $(-1)^L=-1$ ($L$ impar) y $ML$ exige $(-1)^{L+1}=-1$ ($L$ par). Con $L=4$ solo vale $M4$. Una transición tan prohibida da lugar a un isómero de vida larga.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Según la regla de Sargent, duplicar la energía disponible $Q$ en una desintegración β (con $Q\\gg m_ec^2$) acorta la vida media unas 32 veces.',
    correcta: true,
    explicacion: 'Para $Q\\gg m_ec^2$, $\\lambda\\propto Q^5$, y $2^5=32$. Es una dependencia fuerte, pero potencial, no exponencial como la de la desintegración α.'
  }
]);
