/* Banco de preguntas — 1.2.2 Integración definida e indefinida y aplicaciones */
Quiz.registrar('1.2.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuál es la fórmula de la integración por partes?',
    opciones: ['$\\int u\\,\\dd v=uv-\\int v\\,\\dd u$', '$\\int u\\,\\dd v=uv+\\int v\\,\\dd u$', '$\\int uv\\,\\dd x=\\int u\\,\\dd x\\int v\\,\\dd x$', '$\\int u\\,\\dd v=u\'v-\\int uv\'\\,\\dd x$'],
    correcta: 0,
    explicacion: 'Integrando la regla del producto $(uv)\'=u\'v+uv\'$ se obtiene $uv=\\int v\\,\\dd u+\\int u\\,\\dd v$, y despejando, $\\int u\\,\\dd v=uv-\\int v\\,\\dd u$. La integral de un producto <em>no</em> es el producto de las integrales.'
  },
  {
    tipo: 'expresion', dificultad: 1,
    enunciado: 'Calcula $\\dv{}{x}\\displaystyle\\int_0^{x^2}\\sin t\\,\\dd t$.',
    respuesta: '2*x*sin(x^2)', variables: ['x'], dominio: { x: [-2, 2] },
    explicacion: 'Por el teorema fundamental, $\\dv{}{u}\\int_0^u\\sin t\\,\\dd t=\\sin u$; con $u=x^2$ y la regla de la cadena se multiplica por $u\'=2x$: el resultado es $2x\\sin(x^2)$.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'J', tolerancia: 0.01,
    generar: function (r) {
      const k = r.int(10, 60) * 10, x1 = r.int(0, 5) / 100, x2 = x1 + r.int(4, 15) / 100;
      const W = 0.5 * k * (x2 * x2 - x1 * x1);
      return {
        enunciado: 'Un muelle de constante $k=' + k + '$ N/m ' + (x1 > 0 ? 'está ya estirado $' + (100 * x1).toFixed(0) + '$ cm' : 'tiene su longitud natural') + '. ¿Qué trabajo hay que hacer para estirarlo hasta $' + (100 * x2).toFixed(0) + '$ cm?',
        respuesta: W,
        explicacion: '$W=\\int_{x_1}^{x_2}kx\\,\\dd x=\\tfrac12k(x_2^2-x_1^2)=\\tfrac12\\cdot' + k + '\\cdot(' + x2.toFixed(2) + '^2-' + x1.toFixed(2) + '^2)\\approx' + W.toFixed(3) + '$ J. No es $k(x_2-x_1)^2/2$: cuanto más estirado está el muelle, más cuesta cada centímetro adicional.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La integral impropia $\\displaystyle\\int_1^\\infty\\frac{\\dd x}{x}$ converge, porque $1/x\\to0$ cuando $x\\to\\infty$.',
    correcta: false,
    explicacion: 'Que el integrando tienda a cero no basta. $\\int_1^R\\dd x/x=\\ln R\\to\\infty$: diverge (lentamente). Las potencias $x^{-p}$ solo son integrables en el infinito si $p\\gt1$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas integrales impropias <strong>convergen</strong>? Marca todas las correctas.',
    opciones: ['$\\int_1^\\infty x^{-2}\\,\\dd x$', '$\\int_0^1 x^{-1/2}\\,\\dd x$', '$\\int_1^\\infty x^{-1/2}\\,\\dd x$', '$\\int_0^1 x^{-2}\\,\\dd x$', '$\\int_0^\\infty \\e^{-x}\\,\\dd x$'],
    correctas: [0, 1, 4],
    explicacion: 'En el infinito, $x^{-p}$ es integrable si $p\\gt1$ (vale $1/(p-1)$): converge la primera (valor 1), no la tercera. Cerca de 0, si $p\\lt1$: converge la segunda (valor 2), no la cuarta. La exponencial decae más rápido que cualquier potencia: $\\int_0^\\infty\\e^{-x}\\dd x=1$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const a = r.pick([0.5, 2, 3, 4, 5, 8, 0.25]);
      return {
        enunciado: 'Calcula $\\displaystyle\\int_{-\\infty}^{\\infty}\\e^{-' + a + 'x^2}\\,\\dd x$.',
        respuesta: Math.sqrt(Math.PI / a),
        explicacion: 'Con el cambio $u=\\sqrt a\\,x$ se reduce a la gaussiana básica: $\\int\\e^{-ax^2}\\dd x=\\sqrt{\\pi/a}=\\sqrt{\\pi/' + a + '}\\approx' + Math.sqrt(Math.PI / a).toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.001,
    generar: function (r) {
      const n = r.int(3, 9); let fa = 1; for (let k = 2; k < n; k++) fa *= k;
      return {
        enunciado: '¿Cuánto vale $\\Gamma(' + n + ')$?',
        respuesta: fa,
        explicacion: '$\\Gamma(n)=(n-1)!$, así que $\\Gamma(' + n + ')=' + (n - 1) + '!=' + fa + '$. Cuidado con el desplazamiento en una unidad: $\\Gamma(n+1)=n!$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: '$\\Gamma(1/2)=\\sqrt\\pi$.',
    correcta: true,
    explicacion: 'Con $t=u^2$: $\\Gamma(\\tfrac12)=\\int_0^\\infty t^{-1/2}\\e^{-t}\\dd t=2\\int_0^\\infty\\e^{-u^2}\\dd u=\\sqrt\\pi$. Es la integral gaussiana disfrazada.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para calcular $\\displaystyle\\int\\frac{\\dd x}{(x^2+a^2)^{3/2}}$, ¿qué sustitución elimina la raíz?',
    opciones: ['$x=a\\tan\\theta$', '$x=a\\sin\\theta$', '$x=a\\cosh u$', '$u=x^2+a^2$ sin más'],
    correcta: 0,
    explicacion: 'Con $x=a\\tan\\theta$, $x^2+a^2=a^2\\sec^2\\theta$ y $\\dd x=a\\sec^2\\theta\\,\\dd\\theta$: el integrando queda $\\cos\\theta/a^2$. $x=a\\sin\\theta$ sirve para $\\sqrt{a^2-x^2}$, y $x=a\\cosh u$ para $\\sqrt{x^2-a^2}$. Con $u=x^2+a^2$ falta un factor $x$ en el numerador.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'El error relativo de la aproximación $n!\\approx\\sqrt{2\\pi n}\\,(n/\\e)^n$ es, para $n$ grande, aproximadamente…',
    opciones: ['$1/(12n)$, decreciente con $n$', '$\\tfrac12\\ln(2\\pi n)$, creciente con $n$', 'constante, del 8 %', '$\\e^{-n}$'],
    correcta: 0,
    explicacion: 'La serie de Stirling es $n!=\\sqrt{2\\pi n}(n/\\e)^n(1+\\tfrac{1}{12n}+\\cdots)$, así que el error relativo es $\\approx1/(12n)$: un 8 % para $n=1$, un 0.8 % para $n=10$. La cantidad $\\tfrac12\\ln(2\\pi n)$ es la diferencia entre $\\ln n!$ y $n\\ln n-n$, no un error relativo.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm', tolerancia: 0.005,
    generar: function (r) {
      const L = r.pick([0.6, 0.9, 1.2, 1.5, 1.8, 2.4, 3.0]);
      return {
        enunciado: 'Una varilla de longitud $L=' + L + '$ m tiene densidad lineal proporcional a la distancia a uno de sus extremos, $\\lambda(x)=cx$. ¿A qué distancia de ese extremo está su centro de masa?',
        respuesta: 2 * L / 3,
        explicacion: '$x_{\\text{cm}}=\\dfrac{\\int_0^Lx\\cdot cx\\,\\dd x}{\\int_0^Lcx\\,\\dd x}=\\dfrac{cL^3/3}{cL^2/2}=\\dfrac{2L}{3}=' + (2 * L / 3).toFixed(3) + '$ m. Desplazado hacia el extremo denso, como debe ser; la constante $c$ se cancela.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'kg·m²', tolerancia: 0.01,
    generar: function (r) {
      const M = r.pick([0.5, 1.2, 2, 3.5, 4]), L = r.pick([0.8, 1, 1.5, 2]);
      return {
        enunciado: 'Una varilla uniforme de masa $M=' + M + '$ kg y longitud $L=' + L + '$ m gira alrededor de un eje perpendicular que pasa por <strong>uno de sus extremos</strong>. ¿Cuál es su momento de inercia?',
        respuesta: M * L * L / 3,
        explicacion: '$I=\\int_0^Lx^2\\frac ML\\dd x=\\frac{ML^2}{3}\\approx' + (M * L * L / 3).toFixed(4) + '$ kg·m². También por Steiner: $\\frac{ML^2}{12}+M\\left(\\frac L2\\right)^2=\\frac{ML^2}{3}$.'
      };
    }
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Escribe la primitiva $F(x)=\\displaystyle\\int_0^x t\\,\\e^{t}\\,\\dd t$ (la que cumple $F(0)=0$).',
    respuesta: '(x-1)*exp(x)+1', variables: ['x'], dominio: { x: [-1, 2] },
    explicacion: 'Por partes con $u=t$, $\\dd v=\\e^t\\dd t$: $\\int t\\e^t\\dd t=t\\e^t-\\e^t=(t-1)\\e^t$. Evaluando entre 0 y $x$: $(x-1)\\e^x-(-1)=(x-1)\\e^x+1$.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'km/s', tolerancia: 0.01,
    generar: function (r) {
      const pl = r.pick([['Marte', 6.4171e23, 3389.5], ['Mercurio', 3.3011e23, 2439.7], ['la Tierra', 5.9722e24, 6371.0]]);
      const v = Math.sqrt(2 * 6.6743e-11 * pl[1] / (pl[2] * 1000)) / 1000;
      return {
        enunciado: 'Calcula la velocidad de escape desde la superficie de ' + pl[0] + ' (masa $' + (pl[1] / Math.pow(10, Math.floor(Math.log10(pl[1])))).toFixed(4) + '\\times10^{' + Math.floor(Math.log10(pl[1])) + '}$ kg, radio medio ' + pl[2] + ' km), con $G=6.674\\times10^{-11}\\ \\mathrm{N\\,m^2/kg^2}$.',
        respuesta: v,
        explicacion: 'El trabajo hasta el infinito es $\\int_R^\\infty GMm/r^2\\,\\dd r=GMm/R$; igualándolo a $\\tfrac12mv_e^2$: $v_e=\\sqrt{2GM/R}\\approx' + v.toFixed(2) + '$ km/s.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Una placa tiene momento de inercia $I_A$ respecto a un eje $A$ que <strong>no</strong> pasa por su centro de masa (a distancia $d_A$ de él). Para un eje $B$ paralelo, a distancia $d_B$ del centro de masa, ¿cuánto vale $I_B$?',
    opciones: ['$I_A-Md_A^2+Md_B^2$', '$I_A+Md_B^2$', '$I_A+M(d_B-d_A)^2$', '$I_A\\,d_B^2/d_A^2$'],
    correcta: 0,
    explicacion: 'Steiner solo vale desde el centro de masa: $I_A=I_{\\text{cm}}+Md_A^2$ e $I_B=I_{\\text{cm}}+Md_B^2$. Eliminando $I_{\\text{cm}}$: $I_B=I_A-Md_A^2+Md_B^2$. Las otras opciones aplican Steiner entre dos ejes cualesquiera, que es el error típico.'
  }
]);
