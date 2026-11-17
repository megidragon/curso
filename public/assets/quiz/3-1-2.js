/* Banco de preguntas — 3.1.2 Problemas de contorno y método de imágenes */
Quiz.registrar('3.1.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Una carga $q$ está a distancia $d$ de un plano conductor infinito a tierra. ¿Dónde está y cuánto vale su carga imagen?',
    opciones: ['$-q$, a distancia $d$ detrás del plano', '$+q$, a distancia $d$ detrás del plano', '$-q/2$, sobre el plano', '$-q$, a distancia $2d$ detrás del plano'],
    correcta: 0,
    explicacion: 'Con $-q$ en la posición simétrica, todos los puntos del plano equidistan de ambas cargas y $V=0$ allí. La imagen está fuera de la región física, como debe ser.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'N', tolerancia: 0.01,
    generar: function (r) {
      const q = r.pick([0.5, 1, 2, 3, 5]), d = r.pick([2, 4, 5, 8, 10]);
      const F = 8.9875517923e9 * Math.pow(q * 1e-9, 2) / Math.pow(2 * d * 1e-2, 2);
      return {
        enunciado: 'Una carga de ' + q + ' nC está a ' + d + ' cm de un plano metálico a tierra. ¿Qué fuerza (módulo) la atrae hacia el plano?',
        respuesta: F,
        explicacion: '$F=kq^2/(2d)^2\\approx' + F.toExponential(3) + '$ N. La distancia a la imagen es $2d$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'cm', tolerancia: 0.01,
    generar: function (r) {
      const R = r.pick([2, 5, 10]), f = r.pick([2, 3, 4, 5]), a = R * f;
      return {
        enunciado: 'Una esfera conductora a tierra de radio ' + R + ' cm tiene una carga puntual a ' + a + ' cm de su centro. ¿A qué distancia del centro está la carga imagen?',
        respuesta: R * R / a,
        explicacion: '$b=R^2/a=' + (R * R) + '/' + a + '\\approx' + (R * R / a).toFixed(3) + '$ cm, sobre la recta que une el centro con la carga. La imagen vale $q\'=-qR/a=-q/' + f + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En una región sin carga, el potencial electrostático puede tener un mínimo local estricto.',
    correcta: false,
    explicacion: 'Las funciones armónicas cumplen la propiedad del valor medio: su valor en un punto es el promedio sobre cualquier esfera centrada en él, así que no pueden tener máximos ni mínimos locales. Es el teorema de Earnshaw: no hay equilibrio estable electrostático.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas condiciones de contorno determinan unívocamente el campo eléctrico en la región entre varios conductores? Marca todas.',
    opciones: ['El potencial de cada conductor.', 'La carga total de cada conductor.', 'La derivada normal del potencial en todas las fronteras.', 'Solo la carga total de todos los conductores juntos.'],
    correctas: [0, 1, 2],
    explicacion: 'Dirichlet (potenciales), Neumann (derivadas normales) y «carga total de cada conductor» dan unicidad (en Neumann, salvo una constante aditiva en $V$). Conocer solo la suma de las cargas no basta: no fija cómo se reparten entre conductores.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.002,
    generar: function (r) {
      const caras = r.pick([1, 2, 3]);
      return {
        enunciado: 'Un tubo largo de sección cuadrada tiene ' + caras + ' de sus caras a $V_0$ y el resto a tierra. ¿Cuánto vale $V/V_0$ en el eje central?',
        respuesta: caras / 4,
        explicacion: 'Por simetría, cada cara a $V_0$ contribuye $V_0/4$ al centro (las cuatro juntas darían $V_0$). Por superposición, $V=' + caras + 'V_0/4$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la serie de la caja con tapa a $V_0$, ¿por qué basta casi siempre con el primer término lejos de la tapa?',
    opciones: ['Porque el término $n$ decae como $\\e^{-n\\pi(b-y)/a}$ al alejarse de la tapa.', 'Porque los coeficientes $4V_0/n\\pi$ se anulan para $n\\gt1$.', 'Porque los términos pares son nulos.', 'Porque la serie es geométrica.'],
    correcta: 0,
    explicacion: '$\\sinh(n\\pi y/a)/\\sinh(n\\pi b/a)\\approx\\e^{-n\\pi(b-y)/a}$: los modos de longitud de onda corta se amortiguan muy deprisa. Junto a la tapa, en cambio, hacen falta muchos términos.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'μC/m²', tolerancia: 0.01,
    generar: function (r) {
      const E0 = r.pick([1e4, 5e4, 1e5, 2e5, 5e5]);
      const s = 3 * 8.8541878128e-12 * E0 * 1e6;
      return {
        enunciado: 'Una esfera conductora neutra está en un campo uniforme de $' + (E0 / 1e4) + '\\times10^{4}$ V/m. ¿Cuál es la densidad de carga máxima en su superficie, en μC/m²?',
        respuesta: s,
        explicacion: '$\\sigma=3\\varepsilon_0E_0\\cos\\theta$, máxima en el polo: $3\\varepsilon_0E_0\\approx' + s.toFixed(3) + '\\ \\mu\\mathrm{C/m^2}$. No depende del radio.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La energía electrostática de una carga $q$ frente a un plano a tierra es igual a la energía de interacción del par real $q$, $-q$ separado $2d$.',
    correcta: false,
    explicacion: 'Es la mitad: $W=-kq^2/(4d)$. El campo solo existe en el semiespacio físico, de modo que $\\frac{\\varepsilon_0}{2}\\int E^2$ es la mitad que para el par. Integrando la fuerza $kq^2/(2x)^2$ desde el infinito se obtiene lo mismo.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Una esfera conductora de radio $R=1$ está a tierra en un campo uniforme $E_0=1$ en la dirección $z$. Escribe el potencial sobre el eje $z$ (con $z\\gt1$) en función de $z$.',
    respuesta: '-(z - 1/z^2)', variables: ['z'], dominio: { z: [1.2, 4] },
    explicacion: 'Con $\\theta=0$: $V=-E_0(r-R^3/r^2)$. Para $R=E_0=1$, $V=-(z-1/z^2)$. Se anula en la superficie y tiende a $-z$ (campo uniforme) lejos.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el método de sobrerrelajación (SOR) para la ecuación de Laplace en una malla de $N\\times N$, ¿qué ocurre si se elige $\\omega=2.2$?',
    opciones: ['El método diverge.', 'Converge más rápido que con el $\\omega$ óptimo.', 'Converge a una solución distinta.', 'Equivale a Gauss-Seidel.'],
    correcta: 0,
    explicacion: 'SOR solo converge para $0\\lt\\omega\\lt2$. El óptimo es $\\omega\\approx2/(1+\\sin(\\pi/N))$, cercano a 2 en mallas finas. Si convergiera, la solución sería la misma (unicidad).'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    enunciado: 'Para una carga frente a un plano a tierra, ¿qué fracción de la carga inducida total está dentro de un círculo de radio $\\varrho=\\sqrt3\\,d$ centrado bajo la carga?',
    respuesta: 0.5,
    explicacion: '$|Q(\\varrho)|/q=1-d/\\sqrt{\\varrho^2+d^2}=1-1/2=0.5$. La mitad de la carga inducida está dentro de $\\varrho=\\sqrt3\\,d$.'
  }
]);
