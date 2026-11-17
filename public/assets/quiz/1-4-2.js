/* Banco de preguntas — 1.4.2 Coordenadas curvilíneas ortogonales */
Quiz.registrar('1.4.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuáles son los factores de escala $(h_r,h_\\theta,h_\\varphi)$ de las coordenadas esféricas (con $\\theta$ polar y $\\varphi$ azimutal)?',
    opciones: ['$(1,\\ r,\\ r\\sin\\theta)$', '$(1,\\ r\\sin\\theta,\\ r)$', '$(1,\\ r,\\ r)$', '$(1,\\ 1,\\ 1)$'],
    correcta: 0,
    explicacion: 'Al variar $\\theta$ se recorre un meridiano de radio $r$; al variar $\\varphi$, un paralelo de radio $r\\sin\\theta$ (la distancia al eje). La opción $(1,r\\sin\\theta,r)$ corresponde a intercambiar los nombres de los ángulos, el convenio de muchos textos de matemáticas.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const x = r.int(-4, 4) || 2, y = r.int(-4, 4), z = r.int(-4, 4);
      const R = Math.sqrt(x * x + y * y + z * z);
      return {
        enunciado: 'Un punto tiene coordenadas cartesianas $(' + x + ',\\,' + y + ',\\,' + z + ')$. ¿Cuánto vale su coordenada esférica $r$?',
        respuesta: R,
        explicacion: '$r=\\sqrt{x^2+y^2+z^2}=\\sqrt{' + (x * x + y * y + z * z) + '}\\approx' + R.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const z = r.pick([1, 2, 3, -1, -2]), s = r.pick([1, 2, 3]);
      const R = Math.hypot(s, z), th = Math.acos(z / R);
      return {
        enunciado: 'Un punto está a distancia $s=' + s + '$ del eje $z$ y a altura $z=' + z + '$. ¿Cuánto vale su ángulo polar $\\theta$ (en radianes)?',
        respuesta: th, unidad: 'rad',
        explicacion: '$\\theta=\\arccos(z/r)$ con $r=\\sqrt{s^2+z^2}=' + R.toFixed(4) + '$, así que $\\theta=\\arccos(' + (z / R).toFixed(4) + ')\\approx' + th.toFixed(4) + '$ rad. También $\\theta=\\operatorname{atan2}(s,z)$. Si $z\\lt0$, $\\theta\\gt\\pi/2$: el punto está en el hemisferio sur.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En coordenadas esféricas, el vector de posición de un punto es $\\mathbf r=r\\,\\hat{\\mathbf r}+\\theta\\,\\hat{\\boldsymbol\\theta}+\\varphi\\,\\hat{\\boldsymbol\\varphi}$.',
    correcta: false,
    explicacion: 'Falso. $\\mathbf r=r\\,\\hat{\\mathbf r}$: el vector de posición apunta exactamente en la dirección de $\\hat{\\mathbf r}$ (la información angular está en la propia dirección de $\\hat{\\mathbf r}$). Además, $\\theta$ y $\\varphi$ son ángulos, sin unidades de longitud.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const R1 = r.pick([1, 2, 3]), R2 = R1 + r.pick([1, 2]);
      const V = 4 * Math.PI / 3 * (R2 * R2 * R2 - R1 * R1 * R1);
      return {
        enunciado: 'Calcula, integrando $\\dd V=r^2\\sin\\theta\\,\\dd r\\,\\dd\\theta\\,\\dd\\varphi$, el volumen de la corteza esférica comprendida entre $r=' + R1 + '$ m y $r=' + R2 + '$ m.',
        respuesta: V, unidad: 'm³',
        explicacion: '$\\int_0^{2\\pi}\\dd\\varphi\\int_0^\\pi\\sin\\theta\\,\\dd\\theta\\int_{' + R1 + '}^{' + R2 + '}r^2\\dd r=2\\pi\\cdot2\\cdot\\frac{' + R2 + '^3-' + R1 + '^3}{3}\\approx' + V.toFixed(2) + '\\ \\mathrm{m^3}$. La integral angular da $4\\pi$, el ángulo sólido total.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuál es la componente $\\theta$ del gradiente de $f(r,\\theta,\\varphi)$ en esféricas?',
    opciones: ['$\\dfrac1r\\pdv{f}{\\theta}$', '$\\pdv{f}{\\theta}$', '$\\dfrac{1}{r\\sin\\theta}\\pdv{f}{\\theta}$', '$r\\pdv{f}{\\theta}$'],
    correcta: 0,
    explicacion: 'Cada componente es $\\frac{1}{h_i}\\partial f/\\partial q_i$, la derivada por unidad de longitud. Con $h_\\theta=r$, $(\\grad f)_\\theta=\\frac1r\\partial_\\theta f$. Sin el $1/r$, las unidades serían incorrectas.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas funciones cumplen la ecuación de Laplace $\\nabla^2f=0$ en la región indicada? Marca todas.',
    opciones: ['$1/r$ en esféricas, para $r\\gt0$', '$\\ln s$ en cilíndricas, para $s\\gt0$', '$r^2$ en esféricas', '$1/s$ en cilíndricas, para $s\\gt0$', '$r\\cos\\theta$ (es decir, $z$)'],
    correctas: [0, 1, 4],
    explicacion: '$\\frac{1}{r^2}(r^2\\cdot(-r^{-2}))\'=0$ y $\\frac1s(s\\cdot s^{-1})\'=0$. $z$ es lineal. En cambio $\\nabla^2r^2=6$ y $\\nabla^2(1/s)=\\frac1s\\partial_s(s\\cdot(-s^{-2}))=1/s^3\\neq0$. En 3D el análogo cilíndrico de $1/r$ es $\\ln s$, no $1/s$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la divergencia del campo $\\mathbf F=r\\,\\hat{\\mathbf r}$ multiplicado por $r^2$, es decir $\\mathbf F=r^3\\hat{\\mathbf r}$, usando la fórmula esférica. Escribe el resultado en función de $r$.',
    respuesta: '5*r^2', variables: ['r'], dominio: { r: [0.2, 3] },
    explicacion: '$\\divg\\mathbf F=\\frac{1}{r^2}\\partial_r(r^2\\cdot r^3)=\\frac{5r^4}{r^2}=5r^2$. Coincide con la regla $\\divg(r^n\\mathbf r)=(n+3)r^n$ de 1.4.1 con $n=2$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Calcula el laplaciano de $f(r,\\theta)=\\dfrac{\\cos\\theta}{r^2}$ (potencial de un dipolo) en $r\\gt0$. Escribe el resultado (puede depender de <code>r</code> y <code>theta</code>).',
    respuesta: '0', variables: ['r', 'theta'], dominio: { r: [0.5, 3], theta: [0.2, 2.9] },
    explicacion: 'Radial: $\\frac{1}{r^2}\\partial_r(r^2\\cdot(-2r^{-3}\\cos\\theta))=\\frac{1}{r^2}\\cdot2r^{-2}\\cos\\theta=\\frac{2\\cos\\theta}{r^4}$. Angular: $\\frac{1}{r^2\\sin\\theta}\\partial_\\theta(\\sin\\theta\\cdot(-\\sin\\theta)r^{-2})=\\frac{-2\\cos\\theta}{r^4}$. Suma: $0$. El potencial del dipolo es armónico fuera del origen, como corresponde a un potencial en el vacío.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const s = r.pick([0.5, 1, 1.5, 2]), w = r.pick([2, 3, 4, 5]);
      return {
        enunciado: 'Una partícula se mueve en una circunferencia de radio $s=' + s + '$ m con velocidad angular constante $\\dot\\varphi=' + w + '$ rad/s. ¿Cuánto vale la componente radial de su aceleración, $a_s=\\ddot s-s\\dot\\varphi^2$?',
        respuesta: -s * w * w, unidad: 'm/s²',
        explicacion: 'Con $s$ constante, $\\ddot s=0$ y $a_s=-s\\dot\\varphi^2=-' + s + '\\times' + (w * w) + '=' + (-s * w * w) + '$ m/s². Es la aceleración centrípeta, dirigida hacia el centro (signo negativo).'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En coordenadas cilíndricas, el vector unitario $\\hat{\\mathbf s}$ cambia al variar $\\varphi$, y su derivada es $\\partial\\hat{\\mathbf s}/\\partial\\varphi=\\hat{\\boldsymbol\\varphi}$.',
    correcta: true,
    explicacion: '$\\hat{\\mathbf s}=(\\cos\\varphi,\\sin\\varphi,0)$; derivando, $(-\\sin\\varphi,\\cos\\varphi,0)=\\hat{\\boldsymbol\\varphi}$. Esta derivada es la responsable de los términos centrípeto y de Coriolis de la aceleración.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un hilo infinito con densidad lineal de carga uniforme crea un potencial que solo depende de la distancia $s$ al hilo. Fuera del hilo, ¿qué forma tiene?',
    opciones: ['$V=A+B\\ln s$', '$V=A+B/s$', '$V=A+B/s^2$', '$V=A+Bs$'],
    correcta: 0,
    explicacion: 'Fuera del hilo $\\nabla^2V=\\frac1s(sV\')\'=0$, de donde $sV\'=B$ y $V=A+B\\ln s$. El campo, $E=-V\'=-B/s$, decrece como $1/s$ porque el área de un cilindro coaxial crece como $s$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const lat = r.pick([30, 45, 60, 66.5, 75]);
      const th = (90 - lat) * Math.PI / 180, f = (1 - Math.cos(th)) / 2;
      return {
        enunciado: '¿Qué fracción de la superficie de una esfera queda al norte del paralelo de latitud $' + lat + '^\\circ$N? (Da un número entre 0 y 1.)',
        respuesta: f,
        explicacion: 'El ángulo polar del paralelo es $\\theta_0=90^\\circ-' + lat + '^\\circ$. El área del casquete es $2\\pi R^2(1-\\cos\\theta_0)$, y la fracción $(1-\\cos\\theta_0)/2\\approx' + f.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  }
]);
