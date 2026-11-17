/* Banco de preguntas — 7.1.2 Estructura fina e hiperfina; Zeeman y Stark */
Quiz.registrar('7.1.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según la fórmula de estructura fina (y la de Dirac), ¿qué estados del nivel $n=2$ del hidrógeno tienen la misma energía?',
    opciones: ['$2s_{1/2}$ y $2p_{1/2}$', '$2p_{1/2}$ y $2p_{3/2}$', '$2s_{1/2}$ y $2p_{3/2}$', 'Ninguno: todos están separados'],
    correcta: 0,
    explicacion: 'La energía fina depende solo de $n$ y $j$: $2s_{1/2}$ y $2p_{1/2}$ (ambos $j=\\frac12$) coinciden. Solo el desplazamiento de Lamb, un efecto de QED, los separa ($1057.8$ MHz).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const c = r.pick([[0, 0.5, '^2S_{1/2}'], [1, 0.5, '^2P_{1/2}'], [1, 1.5, '^2P_{3/2}'], [2, 1.5, '^2D_{3/2}'], [2, 2.5, '^2D_{5/2}'], [3, 2.5, '^2F_{5/2}'], [3, 3.5, '^2F_{7/2}']]);
      const l = c[0], j = c[1], g = 1 + (j * (j + 1) + 0.75 - l * (l + 1)) / (2 * j * (j + 1));
      return {
        enunciado: 'Calcula el factor de Landé $g_J$ de un nivel $' + c[2] + '$ de un electrón ($s=\\frac12$).',
        respuesta: g,
        explicacion: '$g_J=1+\\frac{j(j+1)+s(s+1)-l(l+1)}{2j(j+1)}$ con $l=' + l + '$, $j=' + j + '$: $g_J=' + g.toFixed(4) + '$. Para $j=l+\\frac12$ resulta $g_J=1+\\frac{1}{2l+1}$ y para $j=l-\\frac12$, $g_J=1-\\frac{1}{2l+1}$.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La interacción espín-órbita no desplaza los estados con $l=0$.',
    correcta: true,
    explicacion: 'Con $l=0$ no hay momento orbital: $\\mathbf L\\cdot\\mathbf S=0$. Los estados $s$ se desplazan por la corrección relativista y por el término de Darwin, que solo actúa en el origen.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const B = r.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.5]), c = r.pick([['^2P_{3/2}', 4 / 3, '4/3'], ['^2P_{1/2}', 2 / 3, '2/3'], ['^2S_{1/2}', 2, '2']]);
      const d = c[1] * 13.996 * B;
      return {
        enunciado: 'En un campo débil $B=' + B + '$ T, ¿cuánto vale (en GHz) la separación entre subniveles $m_j$ consecutivos de un nivel $' + c[0] + '$? Usa $\\mu_B/h=13.996$ GHz/T.',
        respuesta: d,
        explicacion: '$\\Delta\\nu=g_J\\,(\\mu_B/h)\\,B=' + c[2] + '\\times13.996\\times' + B + '=' + d.toFixed(3) + '$ GHz.'
      };
    },
    unidad: 'GHz', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué el estado fundamental del hidrógeno no presenta efecto Stark lineal?',
    opciones: ['Porque es un estado de paridad definida sin otro estado degenerado de paridad opuesta', 'Porque su momento angular es nulo y el campo eléctrico no actúa sobre $l=0$', 'Porque el campo eléctrico solo actúa sobre el espín', 'Porque la estructura fina lo impide'],
    correcta: 0,
    explicacion: '$\\langle1s|z|1s\\rangle=0$ por paridad; solo hay efecto de segundo orden ($-\\frac12\\alpha_{\\text{pol}}\\mathcal E^2$). En $n=2$ hay degeneración $2s$–$2p$ y el efecto es lineal.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const v = r.int(-250, 250) || 50, d = -1420.405751768 * v * 1000 / 299792458 * 1000;
      return {
        enunciado: 'Una nube de hidrógeno tiene velocidad radial $v_r=' + v + '$ km/s (positiva si se aleja). ¿Cuánto se desplaza la frecuencia observada de la línea de 21 cm, en kHz? (Usa $\\Delta\\nu=-\\nu_0v_r/c$ con $\\nu_0=1420.405751768$ MHz.)',
        respuesta: d,
        explicacion: '$\\Delta\\nu=-1420.406\\ \\mathrm{MHz}\\times' + v + '/299792.458=' + d.toFixed(1) + '$ kHz. Unos $4.74$ kHz por cada km/s.'
      };
    },
    unidad: 'kHz', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué correcciones contribuyen a la estructura fina (orden $\\alpha^4m_ec^2$) del hidrógeno en la teoría de Dirac?',
    opciones: ['Corrección cinética relativista $-p^4/8m_e^3c^2$', 'Interacción espín-órbita (con el factor de Thomas)', 'Término de Darwin', 'Desplazamiento de Lamb', 'Interacción hiperfina con el protón'],
    correctas: [0, 1, 2],
    explicacion: 'Las tres primeras salen del desarrollo no relativista de la ecuación de Dirac. El Lamb es de QED (orden $\\alpha^5$) y la hiperfina se debe al momento magnético del protón (suprimida por $m_e/m_p$).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const n = r.pick([2, 3, 4]), mc2 = 510998.95, al = 7.2973525693e-3, h = 4.135667696e-15;
      const E = mc2 * al * al / (2 * n * n), d = E * E / (2 * mc2) * 4 * n * (1 - 1 / n) / h / 1e6;
      return {
        enunciado: 'Con la fórmula de estructura fina (sin masa reducida), calcula en MHz la separación entre el nivel de mayor $j$ ($j=n-\\frac12$) y el de menor $j$ ($j=\\frac12$) para $n=' + n + '$ del hidrógeno. Datos: $|E_n|=13.6057/n^2$ eV, $m_ec^2=510999$ eV, $h=4.13567\\times10^{-15}$ eV·s.',
        respuesta: d,
        explicacion: '$\\Delta E=\\frac{E_n^2}{2m_ec^2}\\,4n\\big(1-\\frac1n\\big)$, que para $n=' + n + '$ da $' + d.toFixed(0) + '$ MHz. Para $n=2$ es $m_ec^2\\alpha^4/32\\approx10.95$ GHz.'
      };
    },
    unidad: 'MHz', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el régimen de Paschen-Back, los buenos números cuánticos son $m_l$ y $m_s$ en lugar de $j$ y $m_j$.',
    correcta: true,
    explicacion: 'Si $\\mu_BB\\gg\\Delta E_{\\text{fina}}$, el término Zeeman domina y conmuta con $L_z$ y $S_z$: $E\\approx\\mu_BB(m_l+2m_s)$. Solo $m_j=m_l+m_s$ es bueno en todos los regímenes.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'La línea de 21 cm del hidrógeno se produce por…',
    opciones: ['la inversión del espín del electrón respecto al del protón en el estado $1s$', 'la transición $2s\\to1s$', 'la estructura fina del nivel $n=2$', 'el desplazamiento de Lamb'],
    correcta: 0,
    explicacion: 'Es la transición hiperfina $F=1\\to F=0$ del estado fundamental: $\\nu=1420.405751768$ MHz, $\\lambda=21.1$ cm. Es dipolar magnética y muy lenta ($\\tau\\approx11$ millones de años).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Calcula el desplazamiento Stark lineal máximo del nivel $n=2$ del hidrógeno en un campo de $2\\times10^5$ V/m, en $\\mu$eV. ($a_0=5.292\\times10^{-11}$ m.)',
    respuesta: 31.75, unidad: 'μeV', tolerancia: 0.01,
    explicacion: '$\\Delta E=3ea_0\\mathcal E=3\\times5.292\\times10^{-11}\\ \\mathrm m\\times2\\times10^5\\ \\mathrm{V/m}\\times e=3.175\\times10^{-5}$ eV $=31.75\\ \\mu$eV ($7.7$ GHz), comparable ya a la estructura fina.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para un electrón con $j=l+\\frac12$, escribe el factor de Landé $g_J$ en función de $l$.',
    respuesta: '1+1/(2*l+1)', variables: ['l'], dominio: { l: [0, 6] },
    explicacion: 'Con $j=l+\\frac12$: $j(j+1)+\\frac34-l(l+1)=l+\\frac32$ y $2j(j+1)=(2l+1)(l+\\frac32)$, luego $g_J=1+\\frac{1}{2l+1}=\\frac{2l+2}{2l+1}$. Da $2$ para $l=0$ y $\\frac43$ para $l=1$.'
  }
]);
