/* Banco de preguntas — 1.6.3 Series y transformadas de Fourier y Laplace */
Quiz.registrar('1.6.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con el convenio del curso, $\\tilde f(k)=\\int f(x)\\,\\e^{-\\ii kx}\\dd x$, ¿cuál es la transformada inversa?',
    opciones: ['$f(x)=\\dfrac{1}{2\\pi}\\displaystyle\\int\\tilde f(k)\\,\\e^{\\ii kx}\\dd k$', '$f(x)=\\displaystyle\\int\\tilde f(k)\\,\\e^{\\ii kx}\\dd k$', '$f(x)=\\dfrac{1}{2\\pi}\\displaystyle\\int\\tilde f(k)\\,\\e^{-\\ii kx}\\dd k$', '$f(x)=\\dfrac{1}{\\sqrt{2\\pi}}\\displaystyle\\int\\tilde f(k)\\,\\e^{\\ii kx}\\dd k$'],
    correcta: 0,
    explicacion: 'El factor $1/2\\pi$ va en la inversa y el signo del exponente cambia. El factor $1/\\sqrt{2\\pi}$ en ambas es el convenio simétrico, que no es el del curso.'
  },
  {
    tipo: 'numerica', dificultad: 1, tolerancia: 0.005,
    generar: function (r) {
      const n = r.pick([1, 3, 5, 7, 9]);
      const val = 4 / (n * Math.PI);
      return {
        enunciado: 'La onda cuadrada $\\operatorname{sgn}(\\sin x)$ (periodo $2\\pi$) tiene serie de senos con coeficientes $b_n$. ¿Cuánto vale $b_{' + n + '}$?',
        respuesta: val,
        explicacion: '$b_n=\\frac{2}{\\pi}\\int_0^\\pi\\sin nx\\,\\dd x=\\frac{2(1-\\cos n\\pi)}{n\\pi}$, que para $n$ impar vale $\\frac{4}{n\\pi}$: $b_{' + n + '}=\\frac{4}{' + n + '\\pi}\\approx' + val.toFixed(4) + '$.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Si $f(x)$ tiene transformada $\\tilde f(k)$, ¿cuál es la transformada de $f(x-a)$?',
    opciones: ['$\\e^{-\\ii ka}\\tilde f(k)$', '$\\e^{\\ii ka}\\tilde f(k)$', '$\\tilde f(k-a)$', '$\\tilde f(k)/a$'],
    correcta: 0,
    explicacion: 'Con $u=x-a$: $\\int f(u)\\e^{-\\ii k(u+a)}\\dd u=\\e^{-\\ii ka}\\tilde f(k)$. El módulo $|\\tilde f|$ no cambia: desplazar un pulso solo cambia la fase de su espectro. $\\tilde f(k-a)$ corresponde a multiplicar por $\\e^{\\ii ax}$ (modulación).'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Cuantas más sumas parciales de la serie de Fourier de una onda cuadrada se toman, menor es la altura del sobrepaso cerca del salto.',
    correcta: false,
    explicacion: 'Falso: es el fenómeno de Gibbs. El sobrepaso se estrecha, pero su altura tiende a un valor fijo, aproximadamente el 9 % del salto (el máximo de $S_N$ tiende a $1.179$ para una onda de amplitud 1).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la transformada de Fourier (convenio del curso) de $f(x)=\\e^{-2|x|}$. Escribe $\\tilde f(k)$.',
    respuesta: '4/(4+k^2)', variables: ['k'], dominio: { k: [-5, 5] },
    explicacion: '$\\int\\e^{-a|x|}\\e^{-\\ii kx}\\dd x=\\frac{1}{a-\\ii k}+\\frac{1}{a+\\ii k}=\\frac{2a}{a^2+k^2}$; con $a=2$, $\\frac{4}{4+k^2}$.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const s1 = r.pick([0.2, 0.3, 0.5, 0.6, 0.9]), s2 = r.pick([0.4, 0.8, 1.2]);
      const val = Math.hypot(s1, s2);
      return {
        enunciado: 'Una línea espectral gaussiana de desviación típica $\\sigma_1=' + s1 + '$ nm se observa con un espectrómetro de función de aparato gaussiana con $\\sigma_2=' + s2 + '$ nm. ¿Qué desviación típica tiene la línea registrada?',
        respuesta: val, unidad: 'nm',
        explicacion: 'La señal registrada es la convolución; sus transformadas se multiplican y los exponentes gaussianos se suman: $\\sigma=\\sqrt{\\sigma_1^2+\\sigma_2^2}=\\sqrt{' + (s1 * s1).toFixed(2) + '+' + (s2 * s2).toFixed(2) + '}\\approx' + val.toFixed(3) + '$ nm.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué afirmaciones sobre el principio de incertidumbre $\\Delta x\\,\\Delta k\\ge\\frac12$ son correctas? Marca todas.',
    opciones: ['La igualdad solo se alcanza para funciones gaussianas', 'Es una propiedad matemática de la transformada de Fourier, válida para cualquier onda', 'Para un pulso rectangular, $\\Delta k$ es infinito', 'Se debe a la perturbación que introduce el aparato de medida', 'Al comprimir un pulso a la mitad, su anchura espectral se reduce a la mitad'],
    correctas: [0, 1, 2],
    explicacion: 'La demostración usa solo Cauchy-Schwarz y Parseval; la igualdad exige $f\\propto\\e^{-\\lambda x^2}$. El $\\operatorname{sinc}^2$ del rectángulo decae como $1/k^2$ y su segundo momento diverge. Comprimir un pulso <em>ensancha</em> su espectro.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.01,
    generar: function (r) {
      const dt = r.pick([4, 5, 8, 10, 20, 30, 50]);
      const val = 2 * Math.LN2 / Math.PI / (dt * 1e-15) / 1e12;
      return {
        enunciado: 'Un pulso láser gaussiano limitado por transformada dura $\\Delta t_{\\rm FWHM}=' + dt + '$ fs (anchura a media altura de la intensidad). ¿Cuál es su anchura espectral $\\Delta\\nu_{\\rm FWHM}$ en THz?',
        respuesta: val, unidad: 'THz',
        explicacion: 'Para gaussianas $\\Delta t\\,\\Delta\\nu=\\frac{2\\ln2}{\\pi}\\approx0.441$. Entonces $\\Delta\\nu=0.441/(' + dt + '\\times10^{-15}\\,\\mathrm s)\\approx' + val.toFixed(1) + '$ THz.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según el teorema de convolución, la transformada de Fourier de $f*g$ es:',
    opciones: ['$\\tilde f(k)\\,\\tilde g(k)$', '$\\tilde f(k)+\\tilde g(k)$', '$\\frac{1}{2\\pi}(\\tilde f*\\tilde g)(k)$', '$\\tilde f(k)/\\tilde g(k)$'],
    correcta: 0,
    explicacion: 'La convolución en el espacio es un producto en frecuencias. El producto $fg$ en el espacio es el que da $\\frac{1}{2\\pi}\\tilde f*\\tilde g$ (con nuestro convenio).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la transformada de Laplace de $f(t)=\\e^{-3t}\\sin(2t)$ y escribe $F(s)$.',
    respuesta: '2/((s+3)^2+4)', variables: ['s'], dominio: { s: [0, 4] },
    explicacion: '$\\mathcal L[\\sin2t]=\\frac{2}{s^2+4}$ y multiplicar por $\\e^{-3t}$ desplaza $s\\to s+3$: $F(s)=\\frac{2}{(s+3)^2+4}$. Sus polos, $-3\\pm2\\ii$, dan la tasa de decaimiento (parte real) y la frecuencia de oscilación (parte imaginaria).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Resuelve con Laplace $\\dot y+2y=0$, $y(0)=3$. Escribe $y(t)$.',
    respuesta: '3*exp(-2*t)', variables: ['t'], dominio: { t: [0, 3] },
    explicacion: '$sY-3+2Y=0\\Rightarrow Y=\\frac{3}{s+2}\\Rightarrow y=3\\e^{-2t}$. El polo en $s=-2$ es la tasa de decaimiento.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Un sistema lineal cuya función de transferencia tiene un polo en $s=+0.5\\ \\mathrm{s^{-1}}$ es estable.',
    correcta: false,
    explicacion: 'Falso: ese polo aporta a la respuesta un término $\\propto\\e^{+0.5t}$ que crece sin límite. La estabilidad exige todos los polos en el semiplano izquierdo, $\\operatorname{Re}s\\lt0$.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.01,
    generar: function (r) {
      const R = r.pick([5, 10, 20, 50]), Lm = r.pick([1, 2, 5, 10]), Cn = r.pick([100, 220, 470, 1000]);
      const L = Lm * 1e-3, C = Cn * 1e-9, Q = Math.sqrt(L / C) / R;
      return {
        enunciado: 'Un circuito RLC serie tiene $R=' + R + '\\ \\Omega$, $L=' + Lm + '$ mH y $C=' + Cn + '$ nF. ¿Cuál es su factor de calidad $Q=\\omega_0/(2\\alpha)$?',
        respuesta: Q,
        explicacion: 'Con $\\omega_0=1/\\sqrt{LC}$ y $\\alpha=R/2L$: $Q=\\frac{\\omega_0L}{R}=\\frac1R\\sqrt{\\frac LC}=\\frac{1}{' + R + '}\\sqrt{\\frac{' + L.toExponential(1) + '}{' + C.toExponential(2) + '}}\\approx' + Q.toFixed(3) + '$.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const fs = r.pick([8, 10, 20, 44.1, 48]), f = Math.round((0.55 + 0.35 * r()) * fs * 10) / 10;
      const a = Math.abs(f - fs), val = Math.round(a * 1000) / 1000;
      return {
        enunciado: 'Una señal senoidal de $' + f + '$ kHz se muestrea a $f_s=' + fs + '$ kHz sin filtro previo. ¿A qué frecuencia (entre $0$ y $f_s/2$) aparece en los datos muestreados?',
        respuesta: val, unidad: 'kHz',
        explicacion: 'Como $' + f + '\\gt f_s/2=' + (fs / 2) + '$ kHz, hay aliasing: las muestras coinciden con las de $|f-f_s|=' + val + '$ kHz.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.003,
    enunciado: 'Aplica la igualdad de Parseval a la serie de Fourier de $f(x)=x$ en $(-\\pi,\\pi)$, cuyos coeficientes son $b_n=2(-1)^{n+1}/n$, para obtener $\\sum_{n=1}^{\\infty}\\frac{1}{n^2}$.',
    respuesta: Math.PI * Math.PI / 6,
    explicacion: 'Valor medio de $x^2$: $\\frac{1}{2\\pi}\\int_{-\\pi}^\\pi x^2\\dd x=\\frac{\\pi^2}{3}$. Parseval: $\\frac{\\pi^2}{3}=\\frac12\\sum\\frac{4}{n^2}$, luego $\\sum\\frac{1}{n^2}=\\frac{\\pi^2}{6}\\approx1.6449$: el mismo resultado que con residuos en 1.6.2.'
  }
]);
