/* Banco de preguntas — 3.2.2 Teorema de Poynting, momento del campo y tensor de Maxwell */
Quiz.registrar('3.2.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la densidad de energía del campo electromagnético en el vacío?',
    opciones: ['$\\dfrac{\\varepsilon_0}{2}E^2+\\dfrac{1}{2\\mu_0}B^2$', '$\\varepsilon_0E^2+\\mu_0B^2$', '$\\dfrac{1}{\\mu_0}\\mathbf E\\times\\mathbf B$', '$\\dfrac{\\varepsilon_0}{2}E^2-\\dfrac{1}{2\\mu_0}B^2$'],
    correcta: 0,
    explicacion: 'Del teorema de Poynting: $u=\\frac{\\varepsilon_0}{2}E^2+\\frac{1}{2\\mu_0}B^2$. La tercera opción es el vector de Poynting (flujo de energía, en W/m²) y la cuarta es la densidad lagrangiana del campo.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En un hilo resistivo con corriente continua, el vector de Poynting en la superficie del hilo apunta hacia el eje del hilo.',
    correcta: true,
    explicacion: 'Con $\\mathbf E$ a lo largo del hilo y $\\mathbf B$ azimutal, $\\mathbf E\\times\\mathbf B$ es radial hacia dentro. La potencia que entra por la superficie lateral es exactamente $I^2R$: la energía llega desde el espacio que rodea al hilo.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'V/m', tolerancia: 0.01,
    generar: function (r) {
      const I = r.pick([100, 500, 1000, 1361, 5000, 10000]);
      const E0 = Math.sqrt(2 * I / (299792458 * 8.8541878128e-12));
      return {
        enunciado: 'Una onda plana en el vacío tiene intensidad $I=' + I + '\\ \\mathrm{W/m^2}$. ¿Cuál es la amplitud del campo eléctrico? ($c=2.998\\times10^8$ m/s, $\\varepsilon_0=8.854\\times10^{-12}$ F/m.)',
        respuesta: E0,
        explicacion: '$I=\\tfrac12c\\varepsilon_0E_0^2\\Rightarrow E_0=\\sqrt{2I/(c\\varepsilon_0)}\\approx' + E0.toFixed(0) + '$ V/m. El factor $\\tfrac12$ es el promedio de $\\cos^2$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'µPa', tolerancia: 0.01,
    generar: function (r) {
      const I = r.pick([500, 1000, 1361, 2000, 3000]), refl = r() < 0.5;
      const P = (refl ? 2 : 1) * I / 299792458 * 1e6;
      return {
        enunciado: 'Una luz de intensidad $' + I + '\\ \\mathrm{W/m^2}$ incide perpendicularmente sobre una superficie ' + (refl ? 'perfectamente reflectante' : 'que la absorbe por completo') + '. ¿Qué presión de radiación ejerce, en micropascales?',
        respuesta: P,
        explicacion: (refl ? '$P=2I/c' : '$P=I/c') + '=' + P.toPrecision(3) + '$ µPa. ' + (refl ? 'Al reflejarse, el momento se invierte y la transferencia se duplica.' : 'Absorber la luz transfiere su momento $I/c$ por unidad de área y tiempo.')
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Para una onda plana electromagnética en el vacío, ¿qué afirmaciones son correctas? Marca todas.',
    opciones: ['La energía se reparte por igual entre el campo eléctrico y el magnético', '$\\mathbf S$ apunta en la dirección de propagación', 'La densidad de momento es $\\mathbf g=\\mathbf S/c^2$', '$\\mathbf S$ cambia de sentido cada medio periodo'],
    correctas: [0, 1, 2],
    explicacion: 'Con $B=E/c$, $B^2/2\\mu_0=\\varepsilon_0E^2/2$. $\\mathbf E$ y $\\mathbf B$ se invierten a la vez, así que $\\mathbf E\\times\\mathbf B$ siempre apunta hacia delante. Y $\\mathbf g=\\varepsilon_0\\mathbf E\\times\\mathbf B=\\mathbf S/c^2$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el tensor de tensiones de Maxwell, las líneas de un campo eléctrico se comportan como…',
    opciones: ['gomas con tensión a lo largo de ellas que se empujan lateralmente', 'gomas que se atraen lateralmente y se repelen a lo largo', 'un fluido sin tensiones, solo con presión isótropa', 'hilos rígidos sin fuerzas entre ellos'],
    correcta: 0,
    explicacion: 'Para $\\mathbf E=E\\hat{\\mathbf x}$, $T=\\frac{\\varepsilon_0E^2}{2}\\mathrm{diag}(1,-1,-1)$: tensión $\\varepsilon_0E^2/2$ a lo largo de las líneas y presión de igual magnitud en las direcciones perpendiculares.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'J/m³', tolerancia: 0.01,
    generar: function (r) {
      const B = r.pick([0.1, 0.5, 1.5, 2, 3, 7]);
      const u = B * B / (2 * 1.25663706212e-6);
      return {
        enunciado: '¿Qué densidad de energía almacena un campo magnético de $' + B + '$ T en el vacío?',
        respuesta: u,
        explicacion: '$u_B=B^2/(2\\mu_0)=' + B + '^2/(2\\times1.2566\\times10^{-6})\\approx' + u.toExponential(3) + '\\ \\mathrm{J/m^3}$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El teorema de Poynting determina el vector $\\mathbf S$ de forma única: no se le puede sumar ningún otro campo vectorial sin violar la conservación de la energía.',
    correcta: false,
    explicacion: 'Falso. Solo se fija $\\nabla\\cdot\\mathbf S$: sumar $\\nabla\\times\\mathbf F$ deja intacta la ecuación de continuidad y los flujos por superficies cerradas. La elección $\\mathbf E\\times\\mathbf B/\\mu_0$ se justifica por su relación con la densidad de momento y la covariancia relativista.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'W', tolerancia: 0.01,
    generar: function (r) {
      const V = r.pick([5, 10, 12, 24]), I = r.pick([0.1, 0.25, 0.5, 2]);
      return {
        enunciado: 'Una resistencia cilíndrica tiene una diferencia de potencial de $' + V + '$ V entre sus extremos y conduce $' + I + '$ A. ¿Cuál es el flujo total del vector de Poynting que entra por su superficie lateral?',
        respuesta: V * I,
        explicacion: '$\\oint\\mathbf S\\cdot\\dd\\mathbf a=\\frac{V}{\\ell}\\frac{I}{2\\pi a}\\,2\\pi a\\ell=VI=' + (V * I) + '$ W, la potencia disipada por efecto Joule, independientemente del radio y la longitud.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una onda plana tiene $E(x,t)=E_0\\cos(kx-\\omega t)$. Escribe la densidad de energía instantánea total $u$ en función de $E_0$, $k$, $x$, $\\omega$, $t$ y $\\varepsilon_0$ (escribe <code>eps0</code>, <code>E0</code>, <code>w</code>).',
    respuesta: 'eps0*E0^2*cos(k*x-w*t)^2', variables: ['eps0', 'E0', 'k', 'x', 'w', 't'],
    dominio: { eps0: [0.5, 2], E0: [0.5, 2], k: [0.5, 2], x: [0, 2], w: [0.5, 2], t: [0, 2] },
    explicacion: 'Cada mitad aporta $\\frac{\\varepsilon_0}{2}E^2$ (eléctrica) y $\\frac{B^2}{2\\mu_0}=\\frac{\\varepsilon_0}{2}E^2$ (magnética), así que $u=\\varepsilon_0E_0^2\\cos^2(kx-\\omega t)$, con media $\\tfrac12\\varepsilon_0E_0^2$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un disco aislante con cargas fijas tiene un solenoide con corriente en su eje. Al apagar la corriente, el disco empieza a girar. ¿De dónde sale su momento angular?',
    opciones: ['Del momento angular almacenado en los campos estáticos $\\mathbf E$ y $\\mathbf B$ antes de apagar', 'Se crea de la nada: el electromagnetismo no conserva el momento angular', 'Del momento angular de los electrones del solenoide, que dejan de girar exactamente con el mismo valor', 'Del rozamiento con el aire'],
    correcta: 0,
    explicacion: 'Es la paradoja del disco de Feynman. El campo estático tiene densidad de momento $\\varepsilon_0\\mathbf E\\times\\mathbf B$ y, con ella, momento angular $\\int\\mathbf r\\times\\mathbf g\\,\\dd V$. Al apagar el solenoide, el campo eléctrico inducido lo transfiere a las cargas del disco.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'mN', tolerancia: 0.01,
    generar: function (r) {
      const A = r.pick([100, 200, 400, 800]), th = r.pick([0, 20, 30, 45]);
      const F = 2 * 1361 * A / 299792458 * Math.pow(Math.cos(th * Math.PI / 180), 2) * 1000;
      return {
        enunciado: 'Una vela solar perfectamente reflectante de $' + A + '\\ \\mathrm{m^2}$ está a 1 UA ($I=1361\\ \\mathrm{W/m^2}$) con su normal formando $' + th + '^\\circ$ con la dirección de la luz. ¿Qué fuerza recibe, en mN?',
        respuesta: F,
        explicacion: '$F=\\frac{2IA}{c}\\cos^2\\theta=\\frac{2\\times1361\\times' + A + '}{2.998\\times10^8}\\cos^2' + th + '^\\circ\\approx' + F.toPrecision(3) + '$ mN, dirigida según la normal de la vela.'
      };
    }
  }
]);
