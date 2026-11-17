/* Banco de preguntas — 1.6.1 Funciones analíticas, Cauchy-Riemann e integración de contorno */
Quiz.registrar('1.6.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál de estas funciones es <strong>analítica</strong> en todo el plano complejo?',
    opciones: ['$f(z)=z^2+3z$', '$f(z)=\\bar z$', '$f(z)=|z|^2$', '$f(z)=\\operatorname{Re}z$'],
    correcta: 0,
    explicacion: 'Los polinomios en $z$ son enteros. $\\bar z$ no cumple Cauchy-Riemann ($u_x=1\\neq v_y=-1$), $|z|^2$ solo es derivable en el origen y $\\operatorname{Re}z=x$ tiene $u_x=1\\neq v_y=0$. Todas ellas dependen de $\\bar z$, y una función analítica cumple $\\partial f/\\partial\\bar z=0$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con $f=u+\\ii v$, las ecuaciones de Cauchy-Riemann en coordenadas cartesianas son:',
    opciones: ['$u_x=v_y$ y $u_y=-v_x$', '$u_x=-v_y$ y $u_y=v_x$', '$u_x=v_x$ y $u_y=v_y$', '$u_{xx}+u_{yy}=0$ y $v_{xx}+v_{yy}=0$'],
    correcta: 0,
    explicacion: 'Igualando la derivada a lo largo del eje real, $u_x+\\ii v_x$, con la derivada a lo largo del eje imaginario, $v_y-\\ii u_y$, se obtiene $u_x=v_y$ y $v_x=-u_y$. La ecuación de Laplace es una <em>consecuencia</em> de ellas, no su enunciado.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const a = r.int(1, 4), b = r.int(1, 4) * (r() < 0.5 ? -1 : 1);
      const m = 2 * Math.hypot(a, b);
      return {
        enunciado: 'La función $f(z)=z^2$ actúa cerca del punto $z_0=' + a + (b < 0 ? '-' : '+') + Math.abs(b) + '\\ii$. ¿Por qué factor multiplica las longitudes de las figuras pequeñas, es decir, cuánto vale $|f\'(z_0)|$?',
        respuesta: m,
        explicacion: '$f\'(z)=2z$, así que $|f\'(z_0)|=2|z_0|=2\\sqrt{' + (a * a) + '+' + (b * b) + '}\\approx' + m.toFixed(3) + '$. Las áreas se multiplican por $|f\'|^2\\approx' + (m * m).toFixed(2) + '$ (el jacobiano).'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si $u(x,y)$ y $v(x,y)$ son dos funciones armónicas cualesquiera, entonces $f=u+\\ii v$ es analítica.',
    correcta: false,
    explicacion: 'Falso: además de ser armónicas, $u$ y $v$ deben estar ligadas por Cauchy-Riemann ($v$ debe ser el <em>conjugado armónico</em> de $u$). Por ejemplo, $u=x$ y $v=x$ son armónicas, pero $x+\\ii x$ no es analítica: $u_x=1\\neq v_y=0$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Halla el conjugado armónico $v(x,y)$ de $u(x,y)=x^2-y^2+3x$ que cumple $v(0,0)=0$. (Escribe una expresión en <code>x</code> e <code>y</code>.)',
    respuesta: '2*x*y+3*y', variables: ['x', 'y'], dominio: { x: [-2, 2], y: [-2, 2] },
    explicacion: '$v_y=u_x=2x+3\\Rightarrow v=2xy+3y+g(x)$; $v_x=2y+g\'(x)=-u_y=2y\\Rightarrow g\'=0$. Con $v(0,0)=0$: $v=2xy+3y$, y $f=u+\\ii v=z^2+3z$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la parte real $u(x,y)$ de $f(z)=z^3$.',
    respuesta: 'x^3-3*x*y^2', variables: ['x', 'y'], dominio: { x: [-2, 2], y: [-2, 2] },
    explicacion: '$(x+\\ii y)^3=x^3+3\\ii x^2y-3xy^2-\\ii y^3$, luego $u=x^3-3xy^2$ y $v=3x^2y-y^3$. Puedes comprobar que $\\nabla^2u=6x-6x=0$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005, tolAbs: 1e-6,
    generar: function (r) {
      const c = r.int(1, 5), R = r.pick([1, 2, 3]), a = r.pick([0.5, 1.5, 2.5]);
      const dentro = a < R, val = dentro ? 2 * Math.PI * c : 0;
      return {
        enunciado: 'Sea $C$ la circunferencia $|z|=' + R + '$ recorrida en sentido antihorario. Si $\\displaystyle\\oint_C\\frac{' + c + '}{z-' + a + '}\\,\\dd z=\\ii\\,X$, ¿cuánto vale el número real $X$?',
        respuesta: val,
        explicacion: dentro ? 'El punto $z=' + a + '$ está dentro de $|z|=' + R + '$, así que la integral es $' + c + '\\cdot2\\pi\\ii$: $X=2\\pi\\cdot' + c + '\\approx' + val.toFixed(3) + '$.' : 'El punto $z=' + a + '$ está <em>fuera</em> de $|z|=' + R + '$: el integrando es analítico dentro del contorno y, por Cauchy-Goursat, la integral es $0$.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sea $f$ analítica en un dominio simplemente conexo $D$. ¿Qué afirmaciones son ciertas? Marca todas las correctas.',
    opciones: ['$\\oint_Cf\\,\\dd z=0$ para todo contorno cerrado $C$ contenido en $D$', '$\\operatorname{Re}f$ es armónica en $D$', '$f$ tiene derivadas de todos los órdenes en $D$', '$|f|$ puede tener un máximo local estricto en un punto interior de $D$ sin ser constante', '$f\'$ puede no ser continua en $D$'],
    correctas: [0, 1, 2],
    explicacion: 'Cauchy-Goursat da la primera; Cauchy-Riemann implica la segunda; la fórmula integral de Cauchy para las derivadas da la tercera (y con ella la continuidad de $f\'$). El principio del módulo máximo prohíbe máximos locales de $|f|$ en el interior salvo que $f$ sea constante.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const U = r.pick([4, 5, 6, 8, 10, 12, 15]), rho = 1.2, dp = 2 * rho * U * U;
      return {
        enunciado: 'Aire ($\\rho=1.2\\ \\mathrm{kg/m^3}$) a $U=' + U + '$ m/s rodea un cilindro. Con el flujo ideal $w=U(z+a^2/z)$ y la ecuación de Bernoulli, ¿cuánto vale la diferencia de presión entre el punto de remanso frontal y la parte superior del cilindro?',
        respuesta: dp, unidad: 'Pa',
        explicacion: 'Sobre la superficie $|\\mathbf v|=2U|\\sin\\theta|$: vale $0$ en el remanso y $2U$ arriba. Por Bernoulli, $\\Delta p=\\tfrac12\\rho(2U)^2=2\\rho U^2=2\\times1.2\\times' + U + '^2\\approx' + dp.toFixed(1) + '$ Pa.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([0.5, 1, 1.5]), R = a + r.pick([0.5, 1, 1.5]);
      const val = 2 * Math.PI * Math.exp(a);
      return {
        enunciado: 'Calcula $\\displaystyle\\oint_{|z|=' + R + '}\\frac{\\e^{z}}{z-' + a + '}\\,\\dd z$ (sentido antihorario). El resultado es $\\ii\\,X$; da el valor de $X$.',
        respuesta: val,
        explicacion: 'Fórmula integral de Cauchy con $f=\\e^z$ y $a=' + a + '$ (dentro, porque $' + a + '\\lt' + R + '$): $\\oint=2\\pi\\ii\\,\\e^{' + a + '}$, luego $X=2\\pi\\e^{' + a + '}\\approx' + val.toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La función $\\sin z$ está acotada en todo el plano complejo, igual que en el eje real.',
    correcta: false,
    explicacion: 'Falso: $\\sin(\\ii y)=\\ii\\sinh y$ crece exponencialmente. De hecho, por el teorema de Liouville, una función entera y acotada es constante; como $\\sin z$ es entera y no constante, no puede estar acotada.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿En qué transforma la función $w=\\e^z$ las rectas horizontales $y=c$ del plano $z$?',
    opciones: ['En semirrectas que salen del origen con ángulo $c$', 'En circunferencias centradas en el origen de radio $\\e^c$', 'En rectas horizontales', 'En hipérbolas'],
    correcta: 0,
    explicacion: '$\\e^{x+\\ii c}=\\e^x\\e^{\\ii c}$: el módulo $\\e^x$ recorre $(0,\\infty)$ y el argumento es fijo, $c$. Son las rectas verticales $x=c$ las que van a circunferencias de radio $\\e^c$. Las dos familias se cortan en ángulo recto, como exige la conformidad.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const R = r.pick([1, 1.5, 2, 2.5, 3, 4]), val = 2 * Math.PI * R * R;
      return {
        enunciado: 'Calcula $\\displaystyle\\oint_{|z|=' + R + '}\\bar z\\,\\dd z$ en sentido antihorario. El resultado es $\\ii\\,X$; da $X$.',
        respuesta: val,
        explicacion: 'Sobre la circunferencia $\\bar z=R^2/z$, así que $\\oint=R^2\\cdot2\\pi\\ii$. También vale $2\\ii\\cdot\\text{Área}=2\\ii\\pi R^2$. Con $R=' + R + '$: $X=2\\pi R^2\\approx' + val.toFixed(3) + '$. No es cero porque $\\bar z$ no es analítica.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un flujo ideal 2D tiene potencial complejo $w(z)$. ¿Qué da $\\oint_C w\'(z)\\,\\dd z$ sobre una curva cerrada $C$ recorrida en sentido antihorario?',
    opciones: ['$\\Gamma+\\ii Q$: la circulación en la parte real y el caudal saliente en la imaginaria', '$Q+\\ii\\Gamma$: el caudal en la parte real y la circulación en la imaginaria', 'Siempre $0$, porque $w\'$ es analítica', 'La energía cinética del fluido encerrado'],
    correcta: 0,
    explicacion: 'Con $w\'=v_x-\\ii v_y$ y $\\dd z=\\dd x+\\ii\\,\\dd y$: $\\oint w\'\\dd z=\\oint(v_x\\dd x+v_y\\dd y)+\\ii\\oint(v_x\\dd y-v_y\\dd x)=\\Gamma+\\ii Q$. Solo es cero si $w\'$ es analítica <em>dentro</em> de $C$; fuentes y vórtices son singularidades.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'La función $w=z^2$ conserva los ángulos en todos los puntos del plano, incluido el origen.',
    correcta: false,
    explicacion: 'En el origen $f\'(0)=0$ y la transformación no es conforme: como $z^2$ duplica el argumento, los ángulos entre curvas que pasan por el origen se <em>duplican</em>. En cualquier otro punto, $f\'(z)=2z\\neq0$ y los ángulos sí se conservan.'
  }
]);
