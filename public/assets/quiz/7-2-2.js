/* Banco de preguntas — 7.2.2 Teorema de Bloch y bandas de energía */
Quiz.registrar('7.2.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según el teorema de Bloch, una función propia en un potencial periódico cumple…',
    opciones: ['$\\psi(\\mathbf r+\\mathbf R)=\\e^{\\ii\\mathbf k\\cdot\\mathbf R}\\psi(\\mathbf r)$', '$\\psi(\\mathbf r+\\mathbf R)=\\psi(\\mathbf r)$', '$|\\psi(\\mathbf r)|$ es constante', '$\\psi(\\mathbf r)=\\e^{\\ii\\mathbf k\\cdot\\mathbf r}$ exactamente'],
    correcta: 0,
    explicacion: '$\\psi=\\e^{\\ii\\mathbf k\\cdot\\mathbf r}u(\\mathbf r)$ con $u$ periódica: al trasladar por $\\mathbf R$ la función adquiere una fase. Es $|\\psi|^2$ (no $\\psi$) la que tiene la periodicidad de la red.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const N = r.pick([100, 500, 1000, 2000]), z = r.pick([1, 2, 3]);
      return {
        enunciado: 'Un cristal tiene ' + N + ' celdas primitivas. ¿Cuántos electrones caben en una banda (contando el espín)?',
        respuesta: 2 * N,
        explicacion: 'Hay $N=' + N + '$ valores de $\\mathbf k$ en la zona de Brillouin (uno por celda) y dos estados de espín para cada uno: $2N=' + (2 * N) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const U = Math.round(r.uniform(0.2, 1.5) * 100) / 100;
      return {
        enunciado: 'En el modelo de electrones casi libres, el coeficiente de Fourier del potencial es $|U_G|=' + U + '$ eV. ¿Cuánto vale el gap en el plano de Bragg correspondiente (en eV)?',
        respuesta: 2 * U,
        explicacion: 'La teoría de perturbaciones degenerada da $E_\\pm=\\varepsilon\\pm|U_G|$ en el plano de Bragg, luego $E_g=2|U_G|=' + (2 * U).toFixed(2) + '$ eV.'
      };
    },
    unidad: 'eV', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una banda completamente llena no contribuye a la corriente eléctrica.',
    correcta: true,
    explicacion: 'Para cada $\\mathbf k$ ocupado lo está $-\\mathbf k$, con velocidad opuesta; además $\\int_{\\rm ZB}\\nabla_{\\mathbf k}E\\,\\dd^3k=0$ por periodicidad. Un campo solo reordena los electrones dentro de la banda llena.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const t = Math.round(r.uniform(0.3, 2.5) * 100) / 100, z = r.pick([[2, 'una cadena lineal'], [4, 'una red cuadrada'], [6, 'una red cúbica simple']]);
      return {
        enunciado: 'En enlace fuerte a primeros vecinos con integral de salto $t=' + t + '$ eV, ¿qué anchura de banda tiene ' + z[1] + ' (en eV)?',
        respuesta: 2 * z[0] * t,
        explicacion: '$W=2zt$ con coordinación $z=' + z[0] + '$: $W=' + (2 * z[0] * t).toFixed(2) + '$ eV. En 1D, $E=-2t\\cos ka$ va de $-2t$ a $2t$.'
      };
    },
    unidad: 'eV', tolerancia: 0.005
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Para la banda $E(k)=-2t\\cos(ka)$, escribe la masa efectiva $m^*(k)$ con $\\hbar=1$ (variables <code>t</code>, <code>a</code>, <code>k</code>).',
    respuesta: '1/(2*t*a^2*cos(k*a))', variables: ['t', 'a', 'k'], dominio: { t: [0.5, 2], a: [0.5, 1.5], k: [-0.8, 0.8] },
    explicacion: '$1/m^*=\\hbar^{-2}\\,\\dd^2E/\\dd k^2=2ta^2\\cos(ka)/\\hbar^2$, luego $m^*=\\hbar^2/(2ta^2\\cos ka)$. Es positiva en el fondo y negativa en la parte alta de la banda.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas afirmaciones sobre el grafeno (enlace fuerte, primeros vecinos) son correctas?',
    opciones: ['Las bandas se tocan en los puntos K de la zona de Brillouin', 'Cerca de K la dispersión es lineal, $E=\\pm\\hbar v_F|\\mathbf q|$', 'Es un aislante de gap grande', 'Si las dos subredes tienen energías de sitio distintas ($\\pm\\Delta$) se abre un gap $2\\Delta$'],
    correctas: [0, 1, 3],
    explicacion: '$E_\\pm=\\pm\\sqrt{\\Delta^2+t^2|f|^2}$ con $f(\\mathbf K)=0$. Con $\\Delta=0$ hay conos de Dirac y el grafeno es un semimetal; con $\\Delta\\neq0$ (como en el h-BN) aparece un gap $2\\Delta$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el modelo de Kronig-Penney, ¿qué ocurre cuando la intensidad de las barreras $P\\to\\infty$?',
    opciones: ['Las bandas se estrechan en torno a los niveles del pozo infinito, $qa=n\\pi$', 'Los gaps se cierran y se recupera el electrón libre', 'Todas las bandas se funden en una sola', 'El cristal se vuelve metálico'],
    correcta: 0,
    explicacion: 'Con $P$ grande, $|\\cos qa+P\\sin qa/qa|\\le1$ solo se cumple cerca de $\\sin qa=0$: los electrones quedan casi confinados en cada celda y las bandas son estrechas (límite de enlace fuerte).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const ND = r.pick([1e15, 5e15, 1e16, 5e16, 1e17, 1e18]);
      const p = 1e20 / ND;
      return {
        enunciado: 'Silicio a 300 K ($n_i=1.0\\times10^{10}$ cm⁻³) dopado con $N_D=' + ND.toExponential(0).replace('e+', '\\times10^{') + '}$ cm⁻³ donores (todos ionizados). ¿Cuántos huecos por cm³ hay?',
        respuesta: p,
        explicacion: 'Ley de acción de masas: $p=n_i^2/n\\approx n_i^2/N_D=10^{20}/N_D=' + p.toExponential(2) + '$ cm⁻³.'
      };
    },
    unidad: 'cm⁻³', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El magnesio, con dos electrones de valencia por celda primitiva, es un aislante porque llena exactamente una banda.',
    correcta: false,
    explicacion: 'Con número par de electrones por celda las bandas <em>podrían</em> quedar llenas, pero en Mg (y Ca, Be) las bandas se solapan en energía y ambas quedan parcialmente llenas: es un metal.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Por qué los láseres semiconductores se fabrican con GaAs y no con Si?',
    opciones: ['El GaAs tiene gap directo: un electrón puede recombinarse emitiendo un fotón sin necesitar un fonón', 'El Si no tiene gap', 'El GaAs tiene un gap mayor que el diamante', 'El Si es un metal a temperatura ambiente'],
    correcta: 0,
    explicacion: 'En un gap indirecto (Si, Ge) el mínimo de conducción y el máximo de valencia están en $\\mathbf k$ distintos; el fotón casi no lleva momento, así que la recombinación radiativa necesita un fonón y es muy poco probable.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const ND = r.pick([1e15, 1e16, 1e17]), T = 300, kT = 0.025852, Nc = 2.86e19;
      const d = kT * Math.log(Nc / ND);
      return {
        enunciado: 'Si tipo n a 300 K ($k_BT=0.02585$ eV, $N_c=2.86\\times10^{19}$ cm⁻³) con $N_D=' + ND.toExponential(0).replace('e+', '\\times10^{') + '}$ cm⁻³. ¿A qué distancia por debajo de $E_c$ está el nivel de Fermi (en eV)?',
        respuesta: d,
        explicacion: '$n=N_c\\e^{-(E_c-E_F)/k_BT}=N_D$ ⇒ $E_c-E_F=k_BT\\ln(N_c/N_D)=' + d.toFixed(4) + '$ eV.'
      };
    },
    unidad: 'eV', tolerancia: 0.01
  }
]);
