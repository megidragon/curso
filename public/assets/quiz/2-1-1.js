/* Banco de preguntas — 2.1.1 Leyes de Newton, sistemas de partículas y teoremas de conservación */
Quiz.registrar('2.1.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Un libro descansa sobre una mesa. ¿Cuál es la pareja de acción-reacción del peso del libro (la fuerza con que la Tierra lo atrae)?',
    opciones: ['La fuerza gravitatoria con que el libro atrae a la Tierra', 'La normal que la mesa ejerce sobre el libro', 'La fuerza que el libro ejerce sobre la mesa', 'No tiene pareja porque el libro está en equilibrio'],
    correcta: 0,
    explicacion: 'Las dos fuerzas de un par acción-reacción son del mismo tipo y actúan sobre cuerpos distintos. El peso es la atracción Tierra→libro; su pareja es la atracción libro→Tierra. La normal actúa sobre el libro y lo equilibra por la segunda ley, no por la tercera.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si la fuerza externa total sobre un sistema es nula, su centro de masas se mueve con velocidad constante aunque las partículas choquen o exploten.',
    correcta: true,
    explicacion: 'De $M\\ddot{\\mathbf R}=\\mathbf F^{\\rm ext}$: si $\\mathbf F^{\\rm ext}=\\mathbf 0$, $\\dot{\\mathbf R}$ es constante. Las fuerzas internas se cancelan por parejas (tercera ley).'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'm/s', tolerancia: 0.01,
    generar: function (r) {
      const m1 = r.pick([1, 2, 3, 4]), m2 = r.pick([1, 2, 3, 5]), v = r.pick([2, 3, 4, 6]);
      const v2 = 2 * m1 * v / (m1 + m2);
      return {
        enunciado: 'Una bola de ' + m1 + ' kg a ' + v + ' m/s choca frontal y elásticamente con otra de ' + m2 + ' kg en reposo. ¿Qué velocidad adquiere la segunda?',
        respuesta: v2,
        explicacion: '$v_2\'=\\dfrac{2m_1}{m_1+m_2}v_1=\\dfrac{2\\cdot' + m1 + '}{' + (m1 + m2) + '}\\cdot' + v + '\\approx' + v2.toFixed(3) + '$ m/s. Se obtiene combinando la conservación del momento con la de la energía (o invirtiendo las velocidades en el sistema CM).'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const m1 = r.int(2, 9) * 100, m2 = r.int(2, 9) * 100;
      const f = m2 / (m1 + m2);
      return {
        enunciado: 'Un vagón de ' + m1 + ' kg choca con otro de ' + m2 + ' kg en reposo y quedan enganchados. ¿Qué fracción de la energía cinética inicial se disipa? (Responde con un número entre 0 y 1.)',
        respuesta: f,
        explicacion: 'Choque perfectamente inelástico: $V=m_1v/(m_1+m_2)$ y la fracción disipada es $1-\\dfrac{m_1}{m_1+m_2}=\\dfrac{m_2}{m_1+m_2}=' + f.toFixed(4) + '$. Equivale a perder toda la energía del CM, $\\tfrac12\\mu v^2$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estos campos de fuerza son conservativos en todo el plano? Marca todos los correctos.',
    opciones: ['$\\mathbf F=(2x,\\,2y)$', '$\\mathbf F=(-y,\\,x)$', '$\\mathbf F=(y,\\,x)$', '$\\mathbf F=(y^2,\\,2xy)$', '$\\mathbf F=(0,\\,x)$'],
    correctas: [0, 2, 3],
    explicacion: 'Calcula $\\partial_xF_y-\\partial_yF_x$: $(2x,2y)$ → $0$; $(-y,x)$ → $2$; $(y,x)$ → $1-1=0$; $(y^2,2xy)$ → $2y-2y=0$; $(0,x)$ → $1$. Los de rotacional nulo derivan de $U=-(x^2+y^2)$, $U=-xy$ y $U=-xy^2$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una partícula de masa $m$ oscila alrededor del mínimo de $U(x)=U_0\\left[(x/a)^2-1\\right]^2$ situado en $x=a$. Escribe la frecuencia angular $\\omega$ de las pequeñas oscilaciones en función de <code>U0</code>, <code>m</code> y <code>a</code>.',
    respuesta: 'sqrt(8*U0/(m*a^2))', variables: ['U0', 'm', 'a'], dominio: { U0: [0.5, 3], m: [0.5, 3], a: [0.5, 2] },
    explicacion: '$U\'\'(x)=\\frac{4U_0}{a^2}\\left(\\frac{3x^2}{a^2}-1\\right)$, que en $x=a$ vale $8U_0/a^2$. Entonces $\\omega=\\sqrt{U\'\'(a)/m}=\\sqrt{8U_0/(ma^2)}$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para deducir $\\dot{\\mathbf L}=\\boldsymbol\\tau^{\\rm ext}$ en un sistema de partículas, ¿qué hipótesis sobre las fuerzas internas es imprescindible?',
    opciones: ['Que sean iguales, opuestas y dirigidas a lo largo de la recta que une las partículas (tercera ley fuerte)', 'Sólo que sean iguales y opuestas (tercera ley débil)', 'Que sean conservativas', 'Que sean independientes de la velocidad'],
    correcta: 0,
    explicacion: 'Al agrupar por parejas aparece $(\\mathbf r_i-\\mathbf r_j)\\times\\mathbf F_{ij}$, que sólo se anula si $\\mathbf F_{ij}\\parallel\\mathbf r_i-\\mathbf r_j$. Con la forma débil, un par de fuerzas iguales y opuestas no alineadas produciría un momento neto.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Un campo con $\\nabla\\times\\mathbf F=\\mathbf 0$ en todos los puntos donde está definido es siempre conservativo.',
    correcta: false,
    explicacion: 'Hace falta además que el dominio sea simplemente conexo. El campo $(-y,x)/(x^2+y^2)$ tiene rotacional nulo fuera del origen, pero su circulación alrededor del origen es $2\\pi$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm/s', tolerancia: 0.01,
    generar: function (r) {
      const m = r.pick([5, 8, 10, 12]) / 1000, M = r.pick([1.0, 1.5, 2.0, 2.5]), h = r.pick([0.05, 0.08, 0.10, 0.12, 0.15]);
      const v = (m + M) / m * Math.sqrt(2 * 9.81 * h);
      return {
        enunciado: 'Péndulo balístico: una bala de ' + (m * 1000) + ' g se incrusta en un bloque de ' + M + ' kg que sube ' + (h * 100) + ' cm. ¿Qué velocidad llevaba la bala? ($g=9.81$ m/s²)',
        respuesta: v,
        explicacion: 'Subida (energía): $V=\\sqrt{2gh}=' + Math.sqrt(2 * 9.81 * h).toFixed(3) + '$ m/s. Choque (momento): $v=\\frac{m+M}{m}V\\approx' + v.toFixed(1) + '$ m/s. No se puede usar la energía en el choque: es perfectamente inelástico.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'J', tolerancia: 0.01,
    generar: function (r) {
      const k = r.pick([1, 2, 3, 4]), R = r.pick([0.5, 1, 1.5, 2]);
      const W = 2 * Math.PI * k * R * R;
      return {
        enunciado: 'Calcula el trabajo de $\\mathbf F=k(-y,\\,x)$, con $k=' + k + '$ N/m, al recorrer una vez en sentido antihorario la circunferencia de radio $R=' + R + '$ m centrada en el origen.',
        respuesta: W,
        explicacion: '$\\mathbf F\\cdot\\dd\\mathbf r=kR^2\\dd\\phi$, así que $W=2\\pi kR^2\\approx' + W.toFixed(3) + '$ J. Con Stokes: $(\\nabla\\times\\mathbf F)_z=2k$ por el área $\\pi R^2$. Un trabajo no nulo en un lazo cerrado prueba que la fuerza no es conservativa.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el sistema del centro de masas, un choque frontal con coeficiente de restitución $e$…',
    opciones: ['invierte las velocidades de ambas partículas y las multiplica por $e$', 'intercambia las velocidades de las partículas', 'conserva siempre la energía cinética', 'deja en reposo a la partícula más ligera'],
    correcta: 0,
    explicacion: 'En el sistema CM, $m_1u_1+m_2u_2=0$ antes y después; con $u_1\'-u_2\'=-e(u_1-u_2)$ resulta $u_i\'=-eu_i$. El intercambio de velocidades sólo ocurre en el laboratorio para masas iguales y $e=1$.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En un choque elástico oblicuo entre dos bolas de igual masa, con una de ellas inicialmente en reposo, las velocidades finales forman un ángulo de 90°.',
    correcta: true,
    explicacion: 'Momento: $\\mathbf v_1=\\mathbf v_1\'+\\mathbf v_2\'$. Energía: $v_1^2={v_1\'}^2+{v_2\'}^2$. Elevando la primera al cuadrado y restando, $\\mathbf v_1\'\\cdot\\mathbf v_2\'=0$ (si ninguna es nula).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Una partícula se mueve en $U(x)=Cx^4$. Si se duplica su energía, su periodo de oscilación…',
    opciones: ['se multiplica por $2^{-1/4}\\approx0.84$', 'no cambia', 'se multiplica por $\\sqrt2$', 'se multiplica por $2^{1/4}\\approx1.19$'],
    correcta: 0,
    explicacion: 'Con $x=x_2s$ y $x_2=(E/C)^{1/4}$: $T=\\sqrt{2m}\\int\\dd x/\\sqrt{E-Cx^4}\\propto x_2/\\sqrt E\\propto E^{1/4-1/2}=E^{-1/4}$. Sólo el potencial cuadrático tiene periodo independiente de la energía.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const A = r.pick([2, 4, 9, 12, 16]), nom = { 2: 'un deuterón ($A=2$)', 4: 'una partícula alfa ($A=4$)', 9: 'un núcleo de berilio-9', 12: 'un núcleo de carbono-12', 16: 'un núcleo de oxígeno-16' }[A];
      const f = 4 * A / ((1 + A) * (1 + A));
      return {
        enunciado: 'Un neutrón (masa 1 u) choca frontal y elásticamente con ' + nom + ' en reposo (masa $A$ u). ¿Qué fracción de su energía cinética transfiere al núcleo?',
        respuesta: f,
        explicacion: '$T_2\'/T_1=\\dfrac{4m_1m_2}{(m_1+m_2)^2}=\\dfrac{4\\cdot' + A + '}{' + ((1 + A) * (1 + A)) + '}=' + f.toFixed(4) + '$. Cuanto más parecidas son las masas, mayor es la transferencia: por eso los moderadores usan núcleos ligeros.'
      };
    }
  }
]);
