/* Banco de preguntas — 6.1.4 Schwarzschild, agujeros negros, ondas gravitacionales y cosmología */
Quiz.registrar('6.1.4', [
  {
    tipo: 'numerica', dificultad: 1, unidad: 'km', tolerancia: 0.01,
    generar: function (r) {
      const M = r.pick([1, 3, 5, 10, 20, 36, 62]);
      return {
        enunciado: '¿Cuál es el radio de Schwarzschild $r_s=2GM/c^2$ de un agujero negro de $' + M + 'M_\\odot$? ($GM_\\odot/c^2=1.4766$ km)',
        respuesta: 2 * 1.4766 * M,
        explicacion: '$r_s=2\\times1.4766\\ \\mathrm{km}\\times' + M + '=' + (2 * 1.4766 * M).toFixed(2) + '$ km. Para el Sol serían 2.95 km.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Dónde está la órbita circular estable más interna (ISCO) de un agujero negro de Schwarzschild?',
    opciones: ['$r=6GM/c^2=3r_s$', '$r=2GM/c^2=r_s$', '$r=3GM/c^2=1.5r_s$', 'No existe: hay órbitas estables a cualquier radio'],
    correcta: 0,
    explicacion: 'Los extremos de $V_{\\rm ef}$ solo existen si $\\ell^2\\ge12G^2M^2/c^2$; en el caso límite, $r=6GM/c^2$. $3GM/c^2$ es la esfera de fotones (órbitas circulares inestables de la luz) y $2GM/c^2$ el horizonte.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un astronauta que cae libremente hacia un agujero negro de Schwarzschild tarda un tiempo propio infinito en llegar al horizonte.',
    correcta: false,
    explicacion: 'Su tiempo propio es finito (cicloide: $\\tau=\\frac\\pi2\\sqrt{r_0^3/2GM}$ hasta $r=0$). Lo que diverge es el tiempo coordenado $t$ de un observador lejano, que nunca lo ve cruzar.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '″/siglo', tolerancia: 0.02,
    generar: function (r) {
      const pl = r.pick([['Mercurio', 5.7909e10, 0.2056, 87.969], ['Venus', 1.0821e11, 0.0068, 224.70], ['la Tierra', 1.496e11, 0.0167, 365.25], ['Marte', 2.2794e11, 0.0934, 686.98]]);
      const v = 6 * Math.PI * 1.32712e20 / (8.98755e16 * pl[1] * (1 - pl[2] * pl[2])) * 206264.806 * 36525 / pl[3];
      return {
        enunciado: 'Calcula el avance relativista del perihelio de ' + pl[0] + ' en segundos de arco por siglo: $a=' + pl[1].toExponential(4).replace('e+', '\\times10^{') + '}$ m, $e=' + pl[2] + '$, periodo ' + pl[3] + ' días ($GM_\\odot=1.3271\\times10^{20}\\ \\mathrm{m^3/s^2}$).',
        respuesta: v,
        explicacion: '$\\Delta\\varphi=6\\pi GM/[c^2a(1-e^2)]$ por órbita, multiplicado por $36\\,525/' + pl[3] + '$ órbitas por siglo y por $206\\,265\'\'$/rad: $' + v.toFixed(2) + '\'\'$/siglo.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La singularidad de la métrica de Schwarzschild en $r=r_s$…',
    opciones: [
      'es de coordenadas: los invariantes de curvatura son finitos allí ($R_{\\alpha\\beta\\gamma\\delta}R^{\\alpha\\beta\\gamma\\delta}=12r_s^2/r^6$)',
      'es una singularidad física de curvatura infinita',
      'desaparece si $M$ es pequeña',
      'solo existe en la signatura $(+,-,-,-)$'
    ],
    correcta: 0,
    explicacion: 'En coordenadas de Eddington-Finkelstein o Kruskal la métrica es regular en $r_s$. La singularidad física está en $r=0$, donde el escalar de Kretschmann diverge.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las propiedades correctas de las ondas gravitacionales en relatividad general.',
    opciones: [
      'Se propagan a la velocidad de la luz.',
      'Tienen dos polarizaciones, $+$ y $\\times$.',
      'Son transversales: no deforman la dirección de propagación.',
      'La radiación principal es dipolar, como en electromagnetismo.',
      'Su amplitud decrece como $1/r^2$.'
    ],
    correctas: [0, 1, 2],
    explicacion: 'La conservación del momento prohíbe la radiación dipolar: la principal es cuadrupolar. La amplitud $h$ decrece como $1/r$ (la energía, como $1/r^2$), por eso LIGO mide $h$ directamente y ve hasta gigapársecs.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: '×10⁻¹⁸ m', tolerancia: 0.01,
    generar: function (r) {
      const h = r.pick([0.5, 1, 2, 5]), L = r.pick([3, 4, 10]);
      return {
        enunciado: 'Una onda con $h_+=' + h + '\\times10^{-21}$ incide perpendicularmente sobre un interferómetro con brazos de $' + L + '$ km. ¿Cuál es la variación máxima de longitud de un brazo? Da el resultado en unidades de $10^{-18}$ m.',
        respuesta: 0.5 * h * L * 1000 / 1000,
        explicacion: '$\\Delta L=\\tfrac12hL=\\tfrac12\\times' + h + '\\times10^{-21}\\times' + (L * 1000) + '\\ \\mathrm{m}=' + (0.5 * h * L * 1000).toFixed(1) + '\\times10^{-21}$ m.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la masa chirp $\\mathcal M$ de una binaria de masas $m_1=x$ y $m_2=y$ (usa <code>x</code> e <code>y</code>).',
    respuesta: '(x*y)^(3/5)/(x+y)^(1/5)', variables: ['x', 'y'], dominio: { x: [1, 40], y: [1, 40] },
    explicacion: '$\\mathcal M=(m_1m_2)^{3/5}/(m_1+m_2)^{1/5}$. Es la combinación que controla $\\dot f\\propto\\mathcal M^{5/3}f^{11/3}$ a orden newtoniano. Para $36+29M_\\odot$ da $28.1M_\\odot$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según la ecuación de aceleración de Friedmann, $\\ddot a/a=-\\frac{4\\pi G}{3}(\\rho+3p/c^2)+\\Lambda c^2/3$, ¿qué componente puede acelerar la expansión?',
    opciones: ['Una con $p\\lt-\\rho c^2/3$, como la constante cosmológica ($p=-\\rho c^2$)', 'La radiación ($p=\\rho c^2/3$)', 'La materia ($p=0$)', 'Ninguna: la gravedad siempre frena'],
    correcta: 0,
    explicacion: 'Se acelera si $\\rho+3p/c^2\\lt0$. La materia y la radiación frenan; la energía del vacío ($w=-1$) acelera. Con Planck 2018 la aceleración empezó en $z\\approx0.63$.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'Gyr', tolerancia: 0.01,
    generar: function (r) {
      const H0 = r.pick([60, 65, 67.4, 70, 73, 75]);
      const t = 2 / (3 * H0 * 1.0227e-3);
      return {
        enunciado: '¿Qué edad tendría un universo plano solo con materia (Einstein-de Sitter) con $H_0=' + H0 + '\\ \\mathrm{km\\,s^{-1}Mpc^{-1}}$? ($1\\ \\mathrm{km\\,s^{-1}Mpc^{-1}}=1.0227\\times10^{-3}\\ \\mathrm{Gyr^{-1}}$)',
        respuesta: t,
        explicacion: '$a\\propto t^{2/3}\\Rightarrow H=2/(3t)$, luego $t_0=2/(3H_0)=' + t.toFixed(2) + '$ Gyr. Con $\\Lambda$ (Planck) la edad es mayor, $13.8$ Gyr.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El corrimiento al rojo cosmológico cumple $1+z=1/a(t_e)$, donde $a(t_e)$ es el factor de escala en el momento de la emisión (con $a_0=1$ hoy).',
    correcta: true,
    explicacion: 'Las crestas sucesivas recorren la misma distancia comóvil, así que el intervalo entre ellas crece como $a$: $\\lambda_0/\\lambda_e=a_0/a_e$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    generar: function (r) {
      const Om = r.pick([0.25, 0.3, 0.3153, 0.35]), OL = 1 - Om;
      const z = Math.cbrt(2 * OL / Om) - 1;
      return {
        enunciado: 'En un universo plano con $\\Omega_m=' + Om + '$ y $\\Omega_\\Lambda=' + OL.toFixed(4).replace(/0+$/, '') + '$ (sin radiación), ¿a qué desplazamiento al rojo $z_{\\rm acc}$ empieza la expansión acelerada?',
        respuesta: z,
        explicacion: '$\\ddot a=0$ cuando $\\Omega_ma^{-3}=2\\Omega_\\Lambda$, es decir $1+z_{\\rm acc}=(2\\Omega_\\Lambda/\\Omega_m)^{1/3}$, que da $z_{\\rm acc}=' + z.toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Qué fracción de la energía en reposo libera, como máximo, la materia que cae en espiral hasta la ISCO de un agujero negro de Schwarzschild?',
    opciones: ['$1-\\sqrt{8/9}\\approx5.7\\,\\%$', '$0.7\\,\\%$', '$50\\,\\%$', '$100\\,\\%$'],
    correcta: 0,
    explicacion: 'En la ISCO $\\varepsilon=\\sqrt{8/9}$, así que se ha radiado $1-\\sqrt{8/9}=0.057$ de $mc^2$. La fusión del hidrógeno solo libera un 0.7 %.'
  }
]);
