/* Banco de preguntas — 6.2.4 Invariancia gauge: QED, QCD y Modelo Estándar */
Quiz.registrar('6.2.4', [
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const N = r.int(2, 6);
      return {
        enunciado: '¿Cuántos bosones gauge tiene una teoría de Yang-Mills con grupo $SU(' + N + ')$?',
        respuesta: N * N - 1,
        explicacion: 'Un campo gauge por generador: $SU(N)$ tiene $N^2-1=' + (N * N - 1) + '$ generadores. Para $SU(3)$ son los 8 gluones; para $SU(2)$, los tres $W$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Q = r.pick([5, 10, 20, 50, 200, 500, 1000]);
      const inv = 1 / 0.1180 + (11 - 10 / 3) / (4 * Math.PI) * Math.log(Q * Q / (91.188 * 91.188));
      const as = 1 / inv;
      return {
        enunciado: 'Con la fórmula a un lazo y $n_f=5$ ($\\beta_0=23/3$), calcula $\\alpha_s(Q)$ en $Q=' + Q + '$ GeV partiendo de $\\alpha_s(M_Z)=0.1180$, $M_Z=91.188$ GeV.',
        respuesta: as,
        explicacion: '$1/\\alpha_s(Q)=1/0.1180+\\frac{23/3}{4\\pi}\\ln\\frac{Q^2}{M_Z^2}=' + inv.toFixed(4) + '$, luego $\\alpha_s\\approx' + as.toFixed(4) + '$. ' + (Q > 91.188 ? 'Por encima de $M_Z$ el acoplamiento es menor: libertad asintótica.' : 'Por debajo de $M_Z$ el acoplamiento crece.')
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const B = r.pick([1, 2, 5, 10, 20]), rum = r.pick([0.2, 0.3, 0.5, 1.0]);
      const Phi = B * 1e-3 * Math.PI * Math.pow(rum * 1e-6, 2);
      const ph = Phi * 1.602176634e-19 / 1.054571817e-34;
      return {
        enunciado: 'Un solenoide de radio $' + rum + '\\ \\mu$m con campo interior $B=' + B + '$ mT está rodeado por un haz de electrones. ¿Qué desfase de Aharonov-Bohm (en rad) adquieren los dos caminos? ($e/\\hbar=1.5193\\times10^{15}\\ \\mathrm{rad\\,Wb^{-1}}$)',
        respuesta: ph,
        explicacion: '$\\Phi=B\\pi r^2=' + Phi.toExponential(3) + '$ Wb y $\\Delta\\varphi=e\\Phi/\\hbar\\approx' + ph.toFixed(3) + '$ rad. Es la fase del lazo de Wilson, invariante gauge.'
      };
    },
    unidad: 'rad', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Bajo $\\psi\\to\\e^{\\ii q\\alpha(x)}\\psi$ y con $D_\\mu=\\partial_\\mu+\\ii qA_\\mu$, ¿cómo debe transformarse $A_\\mu$ para que $D_\\mu\\psi\\to\\e^{\\ii q\\alpha}D_\\mu\\psi$?',
    opciones: ['$A_\\mu\\to A_\\mu-\\partial_\\mu\\alpha$', '$A_\\mu\\to A_\\mu+\\partial_\\mu\\alpha$', '$A_\\mu\\to\\e^{\\ii q\\alpha}A_\\mu$', '$A_\\mu\\to A_\\mu-q\\,\\partial_\\mu\\alpha$'],
    correcta: 0,
    explicacion: '$\\partial_\\mu(\\e^{\\ii q\\alpha}\\psi)$ produce el término extra $\\ii q(\\partial_\\mu\\alpha)\\psi$, que se cancela si $\\ii qA\'_\\mu=\\ii qA_\\mu-\\ii q\\partial_\\mu\\alpha$. Con el convenio $D=\\partial-\\ii qA$ el signo sería el opuesto.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un término de masa $\\frac12m^2A_\\mu A^\\mu$ para el fotón es compatible con la invariancia gauge $U(1)$ local.',
    correcta: false,
    explicacion: 'Bajo $A_\\mu\\to A_\\mu-\\partial_\\mu\\alpha$, $A_\\mu A^\\mu$ cambia en $-2A^\\mu\\partial_\\mu\\alpha+\\partial_\\mu\\alpha\\partial^\\mu\\alpha$. La masa de $W$ y $Z$ necesita el mecanismo de Higgs.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué diferencias hay entre la QCD y la QED? Marca todas las correctas.',
    opciones: ['Los gluones llevan carga de color y tienen vértices de 3 y 4 gluones', '$\\alpha_s$ disminuye a altas energías, mientras que $\\alpha$ aumenta', 'Los quarks libres no se observan (confinamiento)', 'El gluón tiene masa de unos 100 MeV', 'La QCD no es una teoría gauge'],
    correctas: [0, 1, 2],
    explicacion: 'La autointeracción de los gluones (término $gf^{abc}A^bA^c$ en $F^a$) causa la libertad asintótica ($\\beta_0=11-2n_f/3\\gt0$). El gluón no tiene masa: la simetría de color no está rota.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la teoría de Yang-Mills, el tensor de campo es $F^a_{\\mu\\nu}=\\partial_\\mu A^a_\\nu-\\partial_\\nu A^a_\\mu-gf^{abc}A^b_\\mu A^c_\\nu$. ¿Qué implica el último término?',
    opciones: ['Que los bosones gauge interaccionan entre sí', 'Que los bosones gauge tienen masa', 'Que la teoría no es renormalizable', 'Que la carga no se conserva'],
    correcta: 0,
    explicacion: 'Al desarrollar $-\\frac14F^aF^a$ aparecen términos cúbicos y cuárticos en $A$: vértices de 3 y 4 bosones gauge. En QED ($f^{abc}=0$) no existen.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Con el convenio $Q=T_3+Y$, ¿qué hipercarga tiene el doblete leptónico izquierdo $L_L=(\\nu_L,e_L)$?',
    respuesta: -0.5, tolerancia: 0.001,
    explicacion: '$Y=Q-T_3$: para el neutrino, $0-\\frac12=-\\frac12$; para el electrón, $-1-(-\\frac12)=-\\frac12$. ✓'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué no se puede escribir un término de masa $m\\bar\\psi\\psi$ para el electrón en el Modelo Estándar antes de la ruptura de simetría?',
    opciones: ['Porque $e_L$ es parte de un doblete de $SU(2)_L$ y $e_R$ un singlete, con hipercargas distintas', 'Porque el electrón no tiene carga de color', 'Porque violaría la conservación de la carga eléctrica', 'Porque el electrón es un fermión'],
    correcta: 0,
    explicacion: '$m\\bar\\psi\\psi=m(\\bar e_Le_R+\\bar e_Re_L)$ mezcla campos con números cuánticos distintos y no es invariante. La masa sale del acoplamiento de Yukawa $\\bar L_L H e_R$ cuando el Higgs adquiere valor esperado.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La fase de Aharonov-Bohm depende de la elección de gauge del potencial vector.',
    correcta: false,
    explicacion: 'Depende solo de $\\oint\\mathbf A\\cdot\\dd\\boldsymbol\\ell=\\Phi_B$, que es invariante: una transformación gauge suma $\\oint\\nabla\\alpha\\cdot\\dd\\boldsymbol\\ell=0$ (para $\\alpha$ univaluada).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Partiendo de $A_1=0$ en una dimensión, aplica la transformación $A_\\mu\\to A_\\mu-\\partial_\\mu\\alpha$ con $\\alpha(x)=\\sin(2x)$. Escribe $A\'_1(x)$.',
    respuesta: '-2*cos(2*x)', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: '$A\'_1=-\\dd\\alpha/\\dd x=-2\\cos 2x$. Es un gauge puro: $F_{\\mu\\nu}=0$ y no hay campo físico.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'La cancelación de anomalías en una generación del Modelo Estándar exige, entre otras, $\\sum Y^3=0$ sobre los fermiones izquierdos. ¿Qué pasaría si solo existieran los leptones?',
    opciones: ['$\\sum Y^3=3/4\\neq0$: la teoría sería inconsistente', '$\\sum Y^3=0$ igualmente', 'Solo cambiaría la masa del electrón', 'Se cancelaría con los bosones gauge'],
    correcta: 0,
    explicacion: 'Leptones: $2\\cdot(-\\frac12)^3+1^3=-\\frac14+1=\\frac34$. Los quarks aportan $\\frac1{36}-\\frac89+\\frac19=-\\frac34$ (con tres colores) y la suma total es cero.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Con el potencial de Cornell $V=-\\frac43\\alpha_s\\hbar c/r+\\kappa r$, $\\kappa=0.9$ GeV/fm, ¿a qué distancia la energía de la cuerda $\\kappa r$ alcanza $2m_q$ para un quark de masa constituyente $m_q=0.33$ GeV?',
    respuesta: 0.7333, unidad: 'fm', tolerancia: 0.01,
    explicacion: '$r=2m_q/\\kappa=0.66/0.9=0.73$ fm. A esa distancia resulta energéticamente favorable crear un par $q\\bar q$ y la cuerda se rompe en dos mesones: por eso no se ven quarks libres.'
  }
]);
