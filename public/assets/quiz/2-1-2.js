/* Banco de preguntas — 2.1.2 Problema de dos cuerpos y fuerzas centrales */
Quiz.registrar('2.1.2', [
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.002, unidad: 'kg',
    generar: function (r) {
      const m1 = r.pick([1, 2, 3, 4, 6]), m2 = r.pick([1, 2, 3, 5, 8]);
      const mu = m1 * m2 / (m1 + m2);
      return {
        enunciado: 'Dos cuerpos de ' + m1 + ' kg y ' + m2 + ' kg interactúan sólo entre sí. ¿Cuál es la masa reducida $\\mu$ del problema relativo?',
        respuesta: mu,
        explicacion: '$\\mu=\\dfrac{m_1m_2}{m_1+m_2}=\\dfrac{' + (m1 * m2) + '}{' + (m1 + m2) + '}\\approx' + mu.toFixed(4) + '$ kg. Siempre es menor que la menor de las dos masas.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La segunda ley de Kepler (áreas iguales en tiempos iguales) sólo se cumple si la fuerza es inversamente proporcional al cuadrado de la distancia.',
    correcta: false,
    explicacion: 'La ley de las áreas, $\\dot A=L/(2\\mu)$, es consecuencia de la conservación del momento angular y vale para cualquier fuerza central. La que exige $1/r^2$ es la primera ley (elipses con el centro en un foco).'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005, unidad: 'años',
    generar: function (r) {
      const a = r.pick([0.387, 0.723, 1.524, 2.77, 5.203, 9.537]);
      return {
        enunciado: 'Un cuerpo de masa despreciable orbita el Sol con semieje mayor $a=' + a + '$ UA. ¿Cuál es su periodo en años?',
        respuesta: Math.pow(a, 1.5),
        explicacion: 'Con $T$ en años y $a$ en UA, la tercera ley es $T^2=a^3$: $T=' + a + '^{3/2}\\approx' + Math.pow(a, 1.5).toFixed(3) + '$ años.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En un potencial $-k/r$, una órbita con energía $E=0$ es…',
    opciones: ['una parábola', 'una elipse muy alargada', 'una hipérbola', 'una circunferencia de radio infinito'],
    correcta: 0,
    explicacion: '$e=\\sqrt{1+2EL^2/(\\mu k^2)}=1$ cuando $E=0$: parábola. La partícula llega al infinito con velocidad nula. Con $E\\lt0$ sería elipse y con $E\\gt0$, hipérbola.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la velocidad de escape desde una distancia <code>r</code> del centro de un cuerpo de parámetro gravitatorio $GM$ (escribe <code>GM</code> como una sola variable).',
    respuesta: 'sqrt(2*GM/r)', variables: ['GM', 'r'], dominio: { GM: [1, 5], r: [0.5, 3] },
    explicacion: 'Escapar exige $E=\\tfrac12v^2-GM/r\\ge0$, luego $v_{\\rm esc}=\\sqrt{2GM/r}=\\sqrt2\\,v_c$. Es el límite $a\\to\\infty$ de la vis-viva.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué cantidades se conservan en el movimiento kepleriano ($U=-k/r$) en el sistema del centro de masas? Marca todas las correctas.',
    opciones: ['La energía $E$', 'El momento angular $\\mathbf L$', 'El vector de Laplace-Runge-Lenz $\\mathbf A$', 'El momento lineal relativo $\\mu\\dot{\\mathbf r}$', 'La velocidad areolar $\\dot A$'],
    correctas: [0, 1, 2, 4],
    explicacion: '$E$ y $\\mathbf L$ se conservan en toda fuerza central conservativa; $\\dot A=L/(2\\mu)$ también. $\\mathbf A$ es exclusivo de $1/r$ (y explica que la órbita se cierre). El momento relativo $\\mu\\dot{\\mathbf r}$ cambia: hay una fuerza actuando.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const e = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 0.8, 0.9]);
      return {
        enunciado: 'Un satélite describe una elipse de excentricidad $e=' + e + '$. ¿Cuál es el cociente $v_p/v_a$ entre su velocidad en el pericentro y en el apocentro?',
        respuesta: (1 + e) / (1 - e),
        explicacion: 'En los ápsides la velocidad es perpendicular al radio: $r_pv_p=r_av_a$. Así $v_p/v_a=r_a/r_p=(1+e)/(1-e)=' + ((1 + e) / (1 - e)).toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Dos órbitas elípticas alrededor del Sol tienen el mismo semieje mayor pero excentricidades $0.1$ y $0.9$. ¿Qué se puede decir de sus energías y periodos?',
    opciones: ['Tienen la misma energía y el mismo periodo', 'La más excéntrica tiene más energía y mayor periodo', 'Tienen el mismo periodo pero distinta energía', 'Tienen la misma energía pero la más excéntrica tiene menor periodo'],
    correcta: 0,
    explicacion: '$E=-k/(2a)$ y $T^2\\propto a^3$: ambas sólo dependen de $a$. La excentricidad depende del momento angular, no de la energía.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El vector de Laplace-Runge-Lenz apunta desde el centro de fuerzas hacia el pericentro de la órbita y su módulo es proporcional a la excentricidad.',
    correcta: true,
    explicacion: 'De $\\mathbf A\\cdot\\mathbf r=L^2-\\mu kr$ se obtiene $r=p/(1+e\\cos\\theta)$ con $\\theta$ medido desde $\\mathbf A$ y $e=A/(\\mu k)$. La distancia mínima corresponde a $\\theta=0$, la dirección de $\\mathbf A$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005, unidad: 'rad',
    generar: function (r) {
      const n = r.pick([1.5, 1.8, 2.2, 2.5, 2.75]);
      const psi = Math.PI / Math.sqrt(3 - n);
      return {
        enunciado: 'Una partícula describe una órbita casi circular bajo la fuerza atractiva $f(r)=k\\,r^{-' + n + '}$. ¿Cuál es el ángulo apsidal $\\Psi$ (ángulo recorrido entre pericentro y apocentro)?',
        respuesta: psi,
        explicacion: '$\\Psi=\\pi/\\sqrt{3-n}=\\pi/\\sqrt{' + (3 - n).toFixed(2) + '}\\approx' + psi.toFixed(3) + '$ rad. Para $n=2$ se recupera $\\Psi=\\pi$ (elipse cerrada); para $n\\neq2$ la órbita precesa.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Según el teorema de Bertrand, ¿para qué leyes de fuerza central son cerradas <em>todas</em> las órbitas ligadas?',
    opciones: ['Sólo para $f\\propto1/r^2$ y $f\\propto r$', 'Para cualquier ley de potencias $f\\propto r^n$', 'Sólo para $f\\propto1/r^2$', 'Para toda fuerza central conservativa'],
    correcta: 0,
    explicacion: 'Bertrand (1873) demostró que sólo la gravedad newtoniana ($\\Psi=\\pi$) y el oscilador armónico isótropo ($\\Psi=\\pi/2$) tienen todas sus órbitas acotadas cerradas.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01, unidad: 'masas solares',
    generar: function (r) {
      const a = r.pick([4, 6, 8, 10, 15, 20]), T = r.pick([5, 8, 12, 20, 30, 50]);
      const M = a * a * a / (T * T);
      return {
        enunciado: 'En una estrella binaria visual la órbita relativa tiene semieje mayor $a=' + a + '$ UA y periodo $T=' + T + '$ años. ¿Cuál es la masa total del sistema?',
        respuesta: M,
        explicacion: 'En UA, años y masas solares, $M_1+M_2=a^3/T^2=' + (a * a * a) + '/' + (T * T) + '\\approx' + M.toFixed(3) + '\\,M_\\odot$. La tercera ley completa contiene la masa total, no sólo la del cuerpo central.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un planeta en una elipse se mueve más deprisa…',
    opciones: ['en el perihelio, porque $r\\,v_\\perp$ es constante', 'en el afelio, porque allí la fuerza es menor', 'igual en todos los puntos, porque la energía se conserva', 'en los extremos del eje menor'],
    correcta: 0,
    explicacion: 'Por la ley de las áreas, $L=\\mu rv_\\perp$ es constante: a menor $r$, mayor velocidad. La vis-viva lo confirma: $v^2=GM(2/r-1/a)$ crece al disminuir $r$.'
  }
]);
