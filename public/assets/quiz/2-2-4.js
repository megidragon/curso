/* Banco de preguntas — 2.2.4 Teorema de Noether */
Quiz.registrar('2.2.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según el teorema de Noether, la invariancia de las leyes físicas bajo traslaciones en el <strong>tiempo</strong> implica la conservación de…',
    opciones: ['la energía', 'el momento lineal', 'el momento angular', 'la carga eléctrica'],
    correcta: 0,
    explicacion: 'Desplazar la trayectoria en el tiempo es una simetría si $\\partial L/\\partial t=0$, y la carga de Noether es $h=\\sum p\\dot q-L$, la energía. Las traslaciones espaciales dan el momento lineal y las rotaciones, el angular.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Una partícula se mueve en un campo gravitatorio uniforme $-g\\hat{\\mathbf z}$. ¿Qué componentes del momento lineal se conservan?',
    opciones: ['$p_x$ y $p_y$', 'solo $p_z$', '$p_x$, $p_y$ y $p_z$', 'ninguna'],
    correcta: 0,
    explicacion: '$V=mgz$ no cambia con traslaciones horizontales: $x$ e $y$ son cíclicas. Una traslación vertical cambia $V$, así que $p_z$ no se conserva ($\\dot p_z=-mg$).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Una simetría discreta, como la reflexión $x\\to-x$, da lugar mediante el teorema de Noether a una cantidad conservada.',
    correcta: false,
    explicacion: 'El teorema necesita una familia continua de transformaciones con un parámetro $\\varepsilon$ que pueda tomarse infinitesimal. Las simetrías discretas no tienen generador infinitesimal.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([0.5, 1, 2, 3]), r0 = r.pick([0.2, 0.4, 0.5, 1]), w = r.int(2, 8), r1 = r0 / 2;
      return {
        enunciado: 'Una partícula de ' + m + ' kg en un potencial central gira con $\\dot\\theta=' + w + '$ rad/s cuando $r=' + r0 + '$ m. ¿Cuál es $\\dot\\theta$ (en rad/s) cuando $r=' + r1 + '$ m?',
        respuesta: w * 4,
        explicacion: '$\\theta$ es cíclica: $p_\\theta=mr^2\\dot\\theta$ se conserva. Si $r$ se reduce a la mitad, $\\dot\\theta$ se multiplica por 4: $' + (4 * w) + '$ rad/s.'
      };
    },
    unidad: 'rad/s', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para $L=\\frac12m(\\dot x^2+\\dot y^2)-qBy\\dot x$ (carga en $\\mathbf B=B\\hat{\\mathbf z}$, gauge de Landau), ¿qué cantidad se conserva por ser $x$ cíclica?',
    opciones: ['$m\\dot x-qBy$', '$m\\dot x$', '$m\\dot x+qBy$', '$m\\dot y$'],
    correcta: 0,
    explicacion: '$p_x=\\partial L/\\partial\\dot x=m\\dot x-qBy$. El momento cinético $m\\dot x$ oscila. $-p_x/(qB)$ es la ordenada del centro de giro.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Una partícula se mueve en $V=\\frac12k(t)\\,(x^2+y^2)$, con $k$ variando con el tiempo. ¿Qué se conserva?',
    opciones: ['$L_z=m(x\\dot y-y\\dot x)$', 'La energía', '$p_x$', '$p_y$'],
    correctas: [0],
    explicacion: 'El potencial es central en todo instante (simetría de rotación): $L_z$ se conserva. Pero depende explícitamente de $t$, así que $\\dot h=-\\partial L/\\partial t\\neq0$: la energía no se conserva. No hay simetría de traslación.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const B = r.pick([0.2, 0.5, 1, 1.5]), v = r.pick([1, 2, 5]) * 1e5;
      const rL = 1.67262192e-27 * v / (1.602176634e-19 * B) * 1000;
      return {
        enunciado: 'Un protón se mueve con velocidad $' + (v / 1e5) + '\\times10^5$ m/s perpendicular a un campo $B=' + B + '$ T. Con la carga de Noether $p_x=m\\dot x-qBy$, el centro de su órbita está a una distancia $|p_x|/(qB)$ del punto en que $y=0$ y la velocidad es horizontal. ¿Cuánto vale esa distancia (radio de Larmor) en mm?',
        respuesta: rL,
        explicacion: '$r_L=mv/(qB)=\\frac{1.6726\\times10^{-27}\\cdot' + v.toExponential(1) + '}{1.6022\\times10^{-19}\\cdot' + B + '}=' + rL.toFixed(3) + '$ mm.'
      };
    },
    unidad: 'mm', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El vector de Laplace-Runge-Lenz $\\mathbf A=\\mathbf p\\times\\mathbf L-mk\\hat{\\mathbf r}$ se conserva para cualquier fuerza central.',
    correcta: false,
    explicacion: 'La cancelación $\\frac{\\dd}{\\dd t}(\\mathbf p\\times\\mathbf L)=mk\\frac{\\dd\\hat{\\mathbf r}}{\\dd t}$ solo ocurre si $\\dot{\\mathbf p}=-k\\hat{\\mathbf r}/r^2$. Con otra ley de fuerza, $\\mathbf A$ gira y la órbita precesa (aunque $\\mathbf L$ y $E$ se sigan conservando).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const L = r.pick([1, 1.5, 2]), b = r.pick([0.02, 0.05, 0.08, 0.1]);
      const d = 2 * Math.PI * (1 / Math.sqrt(1 + 2 * b / (L * L)) - 1);
      return {
        enunciado: 'Una partícula ($m=1$) se mueve en $V=-k/r+\\beta/r^2$ con $\\beta=' + b + '$ y momento angular $L=' + L + '$ (unidades coherentes). ¿Cuánto avanza el perihelio por vuelta, en radianes (negativo si es retrógrado)?',
        respuesta: d,
        explicacion: 'El término $\\beta/r^2$ se suma a la barrera centrífuga: $\\gamma=\\sqrt{1+2m\\beta/L^2}=' + Math.sqrt(1 + 2 * b / (L * L)).toFixed(4) + '$ y $\\Delta\\varpi=2\\pi(1/\\gamma-1)=' + d.toFixed(4) + '$ rad.'
      };
    },
    unidad: 'rad', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El potencial $V(\\rho,\\,z-c\\varphi)$ (simetría helicoidal) conserva la cantidad…',
    opciones: ['$L_z+c\\,p_z$', '$L_z$', '$p_z$', '$L_z-p_z/c$'],
    correcta: 0,
    explicacion: 'La transformación $\\varphi\\to\\varphi+\\varepsilon$, $z\\to z+c\\varepsilon$ deja $z-c\\varphi$ invariante. Generador $(K_\\varphi,K_z)=(1,c)$, y $Q=p_\\varphi+c\\,p_z=L_z+cp_z$.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para una partícula libre de masa $m=2$ kg en una dimensión, el boost $x\\to x+\\varepsilon t$ cambia $L$ en $\\varepsilon\\,\\frac{\\dd}{\\dd t}(mx)$. Escribe la carga de Noether $Q=pK-F$ como función de $x$, $v$ (velocidad) y $t$.',
    respuesta: '2*v*t-2*x',
    variables: ['x', 'v', 't'], dominio: { x: [-2, 2], v: [-2, 2], t: [0, 3] },
    explicacion: '$K=t$, $p=mv$, $F=mx$: $Q=mvt-mx=2vt-2x$. Que sea constante equivale a $x(t)=x_0+vt$ (o, con signo cambiado, a $MX_{\\text{cm}}-Pt$ constante).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const E = -r.pick([0.1, 0.2, 0.3]), L = r.pick([0.8, 1, 1.2]);
      const e = Math.sqrt(1 + 2 * E * L * L);
      return {
        enunciado: 'Órbita de Kepler con $m=k=1$, energía $E=' + E + '$ y momento angular $L=' + L + '$. ¿Cuál es su excentricidad $e=|\\mathbf A|/(mk)$?',
        respuesta: e,
        explicacion: '$A^2=m^2k^2+2mEL^2$, así que $e=\\sqrt{1+2EL^2/(mk^2)}=' + e.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿En qué año presentó Felix Klein en Gotinga el artículo de Emmy Noether «Invariante Variationsprobleme»?',
    opciones: ['1918', '1905', '1926', '1935'],
    correcta: 0,
    explicacion: 'Klein lo presentó en la sesión del 26 de julio de 1918 de la Sociedad de Ciencias de Gotinga. 1905 es el año de la relatividad especial, 1926 el del cálculo de Pauli del hidrógeno y 1935 el de la muerte de Noether.'
  }
]);
