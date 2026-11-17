/* Banco de preguntas — 1.4.1 Campos escalares y vectoriales; operadores diferenciales */
Quiz.registrar('1.4.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En un punto $P$, el gradiente de un campo escalar $f$ es…',
    opciones: [
      'perpendicular a la superficie de nivel de $f$ que pasa por $P$ y apunta hacia donde $f$ crece más deprisa',
      'tangente a la superficie de nivel de $f$ que pasa por $P$',
      'perpendicular a la superficie de nivel y apunta hacia donde $f$ disminuye',
      'un número igual a la suma de las derivadas parciales de $f$'
    ],
    correcta: 0,
    explicacion: 'Como $D_{\\hat{\\mathbf u}}f=\\abs{\\grad f}\\cos\\alpha$, la derivada direccional es máxima en la dirección de $\\grad f$ y nula en las direcciones tangentes a la superficie de nivel. Por eso $\\grad f$ es normal a las superficies de nivel y señala el máximo crecimiento. La suma de las parciales no es nada con significado geométrico.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4), x = r.int(-3, 3), y = r.int(1, 3);
      const gx = 2 * a * x, gy = 2 * b * y, m = Math.hypot(gx, gy);
      return {
        enunciado: 'Sea $f(x,y)=' + a + 'x^2+' + b + 'y^2$. ¿Cuánto vale $\\abs{\\grad f}$ en el punto $(' + x + ',\\,' + y + ')$?',
        respuesta: m,
        explicacion: '$\\grad f=(2\\cdot' + a + 'x,\\ 2\\cdot' + b + 'y)=(' + gx + ',\\ ' + gy + ')$ en ese punto, así que $\\abs{\\grad f}=\\sqrt{' + (gx * gx) + '+' + (gy * gy) + '}\\approx' + m.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(-5, 5), b = r.int(-5, 5), c = r.int(-5, 5), d = r.int(-5, 5), e = r.int(-5, 5);
      const div = a + d + e;
      const t = function (k, v, primero) { if (k === 0) return primero ? '0' : ''; const s = k < 0 ? '-' : (primero ? '' : '+'); const m = Math.abs(k) === 1 ? '' : Math.abs(k); return s + m + v; };
      const par = function (k1, v1, k2, v2) { if (k1 === 0 && k2 === 0) return '0'; return k1 === 0 ? t(k2, v2, true) : t(k1, v1, true) + t(k2, v2, false); };
      return {
        enunciado: 'Calcula la divergencia del campo lineal $\\mathbf F=(' + par(a, 'x', b, 'y') + ',\\ ' + par(c, 'x', d, 'y') + ',\\ ' + t(e, 'z', true) + ')$.',
        respuesta: div, tolAbs: 1e-9,
        explicacion: '$\\divg\\mathbf F=\\partial_xF_x+\\partial_yF_y+\\partial_zF_z=' + a + '+(' + d + ')+(' + e + ')=' + div + '$. Los coeficientes cruzados ($' + b + '$ y $' + c + '$) no intervienen: contribuyen al rotacional, no a la divergencia.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const rpm = r.pick([10, 15, 20, 30, 45, 60, 90]);
      const w = 2 * Math.PI * rpm / 60;
      return {
        enunciado: 'Un recipiente con agua gira como un sólido rígido a ' + rpm + ' rpm alrededor del eje $z$. ¿Cuánto vale la componente $z$ de la vorticidad $\\rot\\mathbf v$?',
        respuesta: 2 * w, unidad: 's⁻¹',
        explicacion: 'Para $\\mathbf v=\\boldsymbol\\omega\\times\\mathbf r$, $\\rot\\mathbf v=2\\boldsymbol\\omega$. Con $\\omega=2\\pi\\cdot' + rpm + '/60=' + w.toFixed(3) + '$ rad/s, la vorticidad es $' + (2 * w).toFixed(3) + '\\ \\mathrm{s^{-1}}$: el doble de la velocidad angular, que es la velocidad de giro de una rueda de paletas.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualquier campo escalar $f$ con derivadas segundas continuas, $\\rot(\\grad f)=\\mathbf 0$.',
    correcta: true,
    explicacion: 'Cada componente es una diferencia de derivadas cruzadas, por ejemplo $\\partial_x\\partial_yf-\\partial_y\\partial_xf$, que se anula por el teorema de Schwarz. Por eso los campos conservativos ($\\mathbf F=-\\grad U$) son irrotacionales.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si todas las líneas de corriente de un flujo son rectas paralelas, el rotacional de la velocidad es necesariamente nulo.',
    correcta: false,
    explicacion: 'Falso. En el flujo de cizalla $\\mathbf v=(\\gamma y,0,0)$ las líneas son rectas paralelas, pero $(\\rot\\mathbf v)_z=-\\gamma\\neq0$: la velocidad cambia de una línea a otra y una rueda de paletas gira. El rotacional mide la circulación local, no la curvatura de las líneas.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas expresiones son <strong>campos escalares</strong> (dan un número en cada punto)? Marca todas.',
    opciones: ['$\\divg\\mathbf F$', '$\\nabla^2f$', '$\\grad f$', '$\\rot\\mathbf F$', '$\\mathbf F\\cdot\\grad f$', '$\\grad(\\divg\\mathbf F)$'],
    correctas: [0, 1, 4],
    explicacion: 'La divergencia, el laplaciano de un escalar y $\\mathbf F\\cdot\\grad f$ (derivada de $f$ a lo largo de $\\mathbf F$) son escalares. El gradiente, el rotacional y el gradiente de una divergencia son vectores.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula el laplaciano de $f(x,y)=x^2y^3$.',
    respuesta: '2*y^3 + 6*x^2*y', variables: ['x', 'y'], dominio: { x: [-2, 2], y: [-2, 2] },
    explicacion: '$\\partial_x^2f=2y^3$ y $\\partial_y^2f=6x^2y$, así que $\\nabla^2f=2y^3+6x^2y$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la divergencia de $\\mathbf F=(xy^2,\\ yz^2,\\ zx^2)$.',
    respuesta: 'x^2 + y^2 + z^2', variables: ['x', 'y', 'z'], dominio: { x: [-2, 2], y: [-2, 2], z: [-2, 2] },
    explicacion: '$\\partial_x(xy^2)=y^2$, $\\partial_y(yz^2)=z^2$, $\\partial_z(zx^2)=x^2$. Suma: $x^2+y^2+z^2=r^2$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'La ecuación de continuidad $\\partial_t\\rho+\\divg\\mathbf J=0$ expresa…',
    opciones: [
      'que la cantidad descrita por $\\rho$ se conserva localmente: solo cambia en una región si fluye a través de su frontera',
      'que la densidad $\\rho$ es constante en el tiempo',
      'que la corriente $\\mathbf J$ es irrotacional',
      'que no existen fuentes de campo eléctrico'
    ],
    correcta: 0,
    explicacion: 'Integrada sobre un volumen, dice que el ritmo de cambio de la cantidad contenida es menos el flujo neto saliente. $\\rho$ puede cambiar con el tiempo; solo si $\\divg\\mathbf J=0$ permanece constante.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(1, 3), b = r.int(1, 3), x = r.int(1, 2), y = r.int(-2, 2), th = r.pick([0, 30, 45, 60, 90, 120, 180]);
      const gx = 2 * a * x * y, gy = a * x * x + 3 * b * y * y, t = th * Math.PI / 180;
      let d = gx * Math.cos(t) + gy * Math.sin(t); if (Math.abs(d) < 1e-12) d = 0;
      return {
        enunciado: 'Sea $f(x,y)=' + a + 'x^2y+' + b + 'y^3$. Calcula la derivada direccional de $f$ en $(' + x + ',\\,' + y + ')$ en la dirección del vector unitario que forma un ángulo de $' + th + '^\\circ$ con el eje $+x$.',
        respuesta: d, tolAbs: 1e-6,
        explicacion: '$\\grad f=(2\\cdot' + a + 'xy,\\ ' + a + 'x^2+3\\cdot' + b + 'y^2)=(' + gx + ',\\ ' + gy + ')$ en el punto, y $\\hat{\\mathbf u}=(\\cos' + th + '^\\circ,\\sin' + th + '^\\circ)$. Entonces $D_{\\hat{\\mathbf u}}f=\\grad f\\cdot\\hat{\\mathbf u}\\approx' + d.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas ecuaciones afirma que <strong>no existen monopolos magnéticos</strong>?',
    opciones: ['$\\divg\\mathbf B=0$', '$\\divg\\mathbf E=\\rho/\\varepsilon_0$', '$\\rot\\mathbf E=-\\partial_t\\mathbf B$', '$\\rot\\mathbf B=\\mu_0\\mathbf J+\\mu_0\\varepsilon_0\\partial_t\\mathbf E$'],
    correcta: 0,
    explicacion: 'La divergencia mide fuentes. $\\divg\\mathbf B=0$ dice que $\\mathbf B$ no tiene fuentes ni sumideros: sus líneas se cierran sobre sí mismas. La ley de Gauss eléctrica, en cambio, dice que las cargas son las fuentes de $\\mathbf E$.'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'En una placa en régimen estacionario y sin fuentes de calor internas (es decir, con $\\nabla^2T=0$), una temperatura que no es uniforme puede alcanzar su máximo en un punto interior de la placa.',
    correcta: false,
    explicacion: 'Falso (solo una $T$ constante tiene «máximo» interior). Una función armónica vale exactamente la media de su entorno, así que no puede ser mayor que todos sus vecinos: sus máximos y mínimos están en el borde (principio del máximo).'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Calcula $\\divg(r^n\\mathbf r)$ con $n=2$ en el punto $(1,\\,2,\\,2)$, donde $r=\\abs{\\mathbf r}$.',
    respuesta: 45, tolerancia: 0.001,
    explicacion: 'Por la regla del producto, $\\divg(r^n\\mathbf r)=(n+3)r^n$. Con $n=2$ y $r=\\sqrt{1+4+4}=3$: $5\\cdot9=45$.'
  }
]);
