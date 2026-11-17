/* Banco de preguntas — 1.1.3 Números complejos: forma polar, fórmula de Euler y fasores */
Quiz.registrar('1.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuánto vale $\\ii^{23}$?',
    opciones: ['$-\\ii$', '$\\ii$', '$-1$', '$1$'],
    correcta: 0,
    explicacion: 'Las potencias de $\\ii$ se repiten cada 4: $\\ii^{23}=\\ii^{20}\\,\\ii^{3}=(\\ii^4)^5\\,\\ii^3=1\\cdot(-\\ii)=-\\ii$. Basta con mirar el resto de dividir 23 entre 4, que es 3.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.int(1, 9) * (r() < 0.5 ? -1 : 1), b = r.int(1, 9) * (r() < 0.5 ? -1 : 1);
      const z = a + (b < 0 ? ' - ' : ' + ') + Math.abs(b) + '\\ii';
      return {
        enunciado: 'Calcula el módulo $\\abs{z}$ de $z=' + z + '$.',
        respuesta: Math.hypot(a, b),
        explicacion: '$\\abs z=\\sqrt{x^2+y^2}=\\sqrt{' + (a * a) + '+' + (b * b) + '}\\approx' + Math.hypot(a, b).toFixed(3) + '$. Es la distancia del punto $(' + a + ',' + b + ')$ al origen; también $\\abs z^2=zz^*$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a = r.int(1, 6) * (r() < 0.5 ? -1 : 1), b = r.int(1, 6) * (r() < 0.5 ? -1 : 1);
      const z = a + (b < 0 ? ' - ' : ' + ') + Math.abs(b) + '\\ii';
      const t = Math.atan2(b, a);
      return {
        enunciado: 'Da el argumento principal $\\operatorname{Arg}z\\in(-\\pi,\\pi]$, en radianes, de $z=' + z + '$.',
        respuesta: t,
        explicacion: '$\\operatorname{Arg}z=\\operatorname{atan2}(' + b + ',' + a + ')\\approx' + t.toFixed(4) + '$ rad (' + (t * 180 / Math.PI).toFixed(1) + '°). ' + (a < 0 ? 'Como la parte real es negativa, $\\arctan(y/x)=' + Math.atan(b / a).toFixed(4) + '$ daría un ángulo del cuadrante opuesto: hay que sumar o restar $\\pi$.' : 'Aquí la parte real es positiva y coincide con $\\arctan(y/x)$.')
      };
    },
    unidad: 'rad', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Para cualesquiera complejos $z_1$ y $z_2$ se cumple $\\abs{z_1z_2}=\\abs{z_1}\\,\\abs{z_2}$.',
    correcta: true,
    explicacion: '$\\abs{z_1z_2}^2=z_1z_2(z_1z_2)^*=z_1z_1^*\\,z_2z_2^*=\\abs{z_1}^2\\abs{z_2}^2$. En forma polar: al multiplicar, los módulos se multiplican y los argumentos se suman. Para la suma, en cambio, solo vale la desigualdad triangular.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Tomando siempre la raíz cuadrada principal, $\\sqrt{ab}=\\sqrt a\\,\\sqrt b$ para todo par de complejos $a$ y $b$.',
    correcta: false,
    explicacion: 'Contraejemplo: $a=b=-1$. $\\sqrt{-1}\\sqrt{-1}=\\ii\\cdot\\ii=-1$, pero $\\sqrt{(-1)(-1)}=\\sqrt1=1$. La regla falla cuando $\\operatorname{Arg}a+\\operatorname{Arg}b$ sale del intervalo $(-\\pi,\\pi]$: la raíz es multivaluada y hay que llevar la cuenta de los $2\\pi k$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Geométricamente, multiplicar un complejo $z$ por $\\ii$ equivale a…',
    opciones: ['girarlo $90^\\circ$ en sentido antihorario alrededor del origen', 'reflejarlo respecto del eje real', 'girarlo $90^\\circ$ en sentido horario', 'duplicar su módulo'],
    correcta: 0,
    explicacion: '$\\ii=\\e^{\\ii\\pi/2}$ tiene módulo 1 y argumento $\\pi/2$: multiplicar por él suma $\\pi/2$ al argumento sin cambiar el módulo. La reflexión en el eje real es el conjugado, y el giro horario sería multiplicar por $-\\ii$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas expresiones son iguales a $\\cos\\theta$ para todo $\\theta$ real? Marca todas las correctas.',
    opciones: ['$\\dfrac{\\e^{\\ii\\theta}+\\e^{-\\ii\\theta}}{2}$', '$\\operatorname{Re}\\,\\e^{\\ii\\theta}$', '$\\cosh(\\ii\\theta)$', '$\\dfrac{\\e^{\\ii\\theta}-\\e^{-\\ii\\theta}}{2\\ii}$', '$\\operatorname{Im}\\,\\e^{\\ii\\theta}$'],
    correctas: [0, 1, 2],
    explicacion: 'Por la fórmula de Euler, $\\operatorname{Re}\\,\\e^{\\ii\\theta}=\\cos\\theta$ y la semisuma de $\\e^{\\pm\\ii\\theta}$ elimina la parte imaginaria. Además, $\\cosh(\\ii\\theta)=(\\e^{\\ii\\theta}+\\e^{-\\ii\\theta})/2=\\cos\\theta$. Las otras dos expresiones valen $\\sin\\theta$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const R = r.pick([10, 20, 33, 47, 68, 100]), L = r.pick([10, 20, 50, 100]) / 1000, C = r.pick([1, 2, 4.7, 10]) * 1e-6, f = r.pick([50, 100, 200, 500, 1000]);
      const w = 2 * Math.PI * f, X = w * L - 1 / (w * C), Z = Math.hypot(R, X);
      return {
        enunciado: 'Un circuito RLC serie tiene $R=' + R + '\\ \\Omega$, $L=' + (L * 1000) + '$ mH y $C=' + (C * 1e6) + '\\ \\mu$F. ¿Cuál es el módulo de su impedancia $\\abs Z$ a $f=' + f + '$ Hz?',
        respuesta: Z,
        explicacion: '$\\omega=2\\pi f=' + w.toFixed(1) + '$ rad/s; $X_L=\\omega L=' + (w * L).toFixed(2) + '\\ \\Omega$; $X_C=1/(\\omega C)=' + (1 / (w * C)).toFixed(2) + '\\ \\Omega$. Entonces $\\abs Z=\\sqrt{R^2+(X_L-X_C)^2}\\approx' + Z.toFixed(2) + '\\ \\Omega$. No se suman $R$, $X_L$ y $X_C$ directamente: las reactancias están a $\\pm90^\\circ$ de la resistencia en el plano complejo.'
      };
    },
    unidad: 'Ω', tolerancia: 0.01
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const L = r.pick([1, 2.2, 4.7, 10, 22, 47, 100]) / 1000, C = r.pick([0.1, 0.22, 0.47, 1, 2.2, 4.7, 10]) * 1e-6;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return {
        enunciado: '¿Cuál es la frecuencia de resonancia $f_0$ de un circuito LC serie con $L=' + (L * 1000) + '$ mH y $C=' + (C * 1e6) + '\\ \\mu$F?',
        respuesta: f0,
        explicacion: '$f_0=\\dfrac{1}{2\\pi\\sqrt{LC}}=\\dfrac{1}{2\\pi\\sqrt{' + (L * C).toExponential(3) + '}}\\approx' + f0.toFixed(1) + '$ Hz. En resonancia, $X_L=X_C$ y la impedancia es puramente resistiva. Cuidado con no olvidar el $2\\pi$: $1/\\sqrt{LC}$ es la frecuencia <em>angular</em>, en rad/s.'
      };
    },
    unidad: 'Hz', tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un oscilador cumple $\\ddot x+4\\dot x+13x=0$ con $x(0)=1$ y $\\dot x(0)=-2$. Escribe $x(t)$ (usa, por ejemplo, <code>exp(-2*t)</code> y <code>cos(3*t)</code>).',
    respuesta: 'exp(-2*t)*cos(3*t)', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: 'La ecuación característica $s^2+4s+13=0$ tiene raíces $s=-2\\pm3\\ii$, así que $x=\\e^{-2t}(a\\cos3t+b\\sin3t)$. $x(0)=a=1$ y $\\dot x(0)=-2a+3b=-2$, luego $b=0$: $x(t)=\\e^{-2t}\\cos3t$.'
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuánto vale la suma de las $n$ raíces $n$-ésimas de la unidad, para $n\\ge2$?',
    opciones: ['$0$', '$1$', '$n$', '$-1$'],
    correcta: 0,
    explicacion: 'Es una suma geométrica de razón $\\omega=\\e^{2\\pi\\ii/n}\\ne1$: $\\sum_{k=0}^{n-1}\\omega^k=(1-\\omega^n)/(1-\\omega)=0$, porque $\\omega^n=1$. Geométricamente, los vectores que apuntan a los vértices de un polígono regular centrado en el origen se anulan entre sí, como las tres fases de un sistema trifásico.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([3, 4, 5, 7, 8, 9, 11, 12]);
      const re = Math.pow(2, n / 2) * Math.cos(n * Math.PI / 4);
      return {
        enunciado: 'Calcula la parte real de $(1+\\ii)^{' + n + '}$.',
        respuesta: Math.round(re),
        explicacion: '$1+\\ii=\\sqrt2\\,\\e^{\\ii\\pi/4}$; por De Moivre, $(1+\\ii)^{' + n + '}=2^{' + n + '/2}\\e^{' + n + '\\ii\\pi/4}$, cuya parte real es $2^{' + n + '/2}\\cos(' + n + '\\pi/4)=' + Math.round(re) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un condensador ideal está conectado a un generador de tensión $V_0\\cos\\omega t$. Con el convenio $\\e^{\\ii\\omega t}$, ¿qué relación de fase hay entre corriente y tensión?',
    opciones: ['La corriente adelanta $90^\\circ$ a la tensión', 'La corriente se retrasa $90^\\circ$ respecto de la tensión', 'Están en fase', 'Están en oposición ($180^\\circ$)'],
    correcta: 0,
    explicacion: '$\\tilde I=\\ii\\omega C\\,\\tilde V$: multiplicar por $\\ii$ suma $90^\\circ$ a la fase. En el tiempo, $i=C\\,\\dd v/\\dd t=-\\omega CV_0\\sin\\omega t=\\omega CV_0\\cos(\\omega t+\\pi/2)$. En la bobina ocurre lo contrario: la corriente se retrasa $90^\\circ$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const op = r.pick([[0, '0'], [Math.PI / 4, '\\pi/4'], [Math.PI / 3, '\\pi/3'], [Math.PI / 2, '\\pi/2'], [2 * Math.PI / 3, '2\\pi/3']]);
      const P = (1 + Math.cos(op[0])) / 2;
      return {
        enunciado: 'Una partícula puede llegar a un detector por dos caminos con amplitudes $\\psi_1=\\tfrac12$ y $\\psi_2=\\tfrac12\\e^{\\ii\\varphi}$, con $\\varphi=' + op[1] + '$. Por separado, cada camino daría probabilidad $1/4$. ¿Cuál es la probabilidad $\\abs{\\psi_1+\\psi_2}^2$ con los dos caminos abiertos?',
        respuesta: P,
        explicacion: '$\\abs{\\psi_1+\\psi_2}^2=\\abs{\\psi_1}^2+\\abs{\\psi_2}^2+2\\operatorname{Re}(\\psi_1^*\\psi_2)=\\tfrac14+\\tfrac14+\\tfrac12\\cos\\varphi=\\tfrac12(1+\\cos\\varphi)\\approx' + P.toFixed(4) + '$. No es $1/4+1/4$: en cuántica se suman las amplitudes, no las probabilidades, y el término de interferencia depende de la fase relativa.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una oscilación tiene fasor $\\tilde X=2-3\\ii$ y frecuencia angular $\\omega=2$ rad/s. Escribe la señal real $x(t)=\\operatorname{Re}\\big[\\tilde X\\e^{\\ii\\omega t}\\big]$.',
    respuesta: '2*cos(2*t)+3*sin(2*t)', variables: ['t'], dominio: { t: [0, 4] },
    explicacion: '$(2-3\\ii)(\\cos2t+\\ii\\sin2t)=2\\cos2t+3\\sin2t+\\ii(2\\sin2t-3\\cos2t)$, cuya parte real es $2\\cos2t+3\\sin2t$. Equivale a $\\sqrt{13}\\cos(2t-0.983)$: amplitud $\\abs{\\tilde X}$ y fase $\\arg\\tilde X$.'
  }
]);
