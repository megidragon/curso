/* Banco de preguntas — 5.2.3 Oscilador armónico cuántico */
Quiz.registrar('5.2.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿Cuáles son los niveles de energía del oscilador armónico cuántico unidimensional?',
    opciones: ['$E_n=(n+\\tfrac12)\\hbar\\omega$, $n=0,1,2,\\dots$', '$E_n=n\\hbar\\omega$, $n=1,2,\\dots$', '$E_n=n^2\\hbar\\omega$', '$E_n=-\\hbar\\omega/n^2$'],
    correcta: 0,
    explicacion: 'La serie de Hermite solo se corta si $\\varepsilon=2E/\\hbar\\omega=2n+1$. Los niveles están equiespaciados y el fundamental tiene $E_0=\\hbar\\omega/2\\neq0$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const nu = r.pick([1000, 1500, 2143, 2886, 3000, 4160]);
      const E = 6.62607015e-34 * 2.99792458e10 * nu / 1.602176634e-19 / 2;
      return {
        enunciado: 'Una molécula diatómica vibra con número de onda $\\tilde\\nu=' + nu + '\\ \\mathrm{cm^{-1}}$. Calcula su energía de punto cero (aproximación armónica) en eV.',
        respuesta: E,
        explicacion: '$\\hbar\\omega=hc\\tilde\\nu=' + (2 * E).toFixed(4) + '$ eV, y $E_0=\\hbar\\omega/2\\approx' + E.toFixed(4) + '$ eV.'
      };
    },
    unidad: 'eV', tolerancia: 0.01
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El estado fundamental del oscilador armónico satura la relación de incertidumbre: $\\Delta x\\,\\Delta p=\\hbar/2$.',
    correcta: true,
    explicacion: 'En $\\ket n$, $\\Delta x\\Delta p=(n+\\frac12)\\hbar$; para $n=0$ vale $\\hbar/2$. Es una gaussiana, el estado de mínima incertidumbre.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Cuánto vale $\\hat a^\\dagger\\ket{n}$?',
    opciones: ['$\\sqrt{n+1}\\,\\ket{n+1}$', '$\\sqrt{n}\\,\\ket{n+1}$', '$(n+1)\\ket{n+1}$', '$\\sqrt{n}\\,\\ket{n-1}$'],
    correcta: 0,
    explicacion: '$\\norm{\\hat a^\\dagger\\ket n}^2=\\braket{n|\\hat a\\hat a^\\dagger|n}=\\braket{n|\\hat N+1|n}=n+1$. La opción $\\sqrt n\\ket{n-1}$ es la acción de $\\hat a$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(0, 8);
      return {
        enunciado: 'En unidades $\\hbar=m=\\omega=1$, ¿cuánto vale $\\braket{n|\\hat x^2|n}$ para $n=' + n + '$?',
        respuesta: n + 0.5,
        explicacion: '$\\hat x^2=\\frac12(\\hat a+\\hat a^\\dagger)^2$; en la diagonal solo contribuyen $\\hat a\\hat a^\\dagger+\\hat a^\\dagger\\hat a=2\\hat N+1$, así que $\\expval{x^2}=n+\\frac12=' + (n + 0.5) + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué propiedades tiene un estado coherente $\\ket\\alpha$ del oscilador? Marca todas las correctas.',
    opciones: ['Es autoestado de $\\hat a$', 'El número de cuantos sigue una distribución de Poisson de media $|\\alpha|^2$', 'Su anchura $\\Delta x$ es constante en el tiempo', 'Es autoestado del hamiltoniano', 'Es autoestado de $\\hat a^\\dagger$'],
    correctas: [0, 1, 2],
    explicacion: '$\\hat a\\ket\\alpha=\\alpha\\ket\\alpha$, $P(n)=\\e^{-|\\alpha|^2}|\\alpha|^{2n}/n!$ y $\\Delta x=x_0/\\sqrt2$ siempre. No es estacionario (salvo $\\alpha=0$): su centro oscila. $\\hat a^\\dagger$ no tiene autovectores normalizables.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const a2 = r.pick([1, 2, 4, 9]), n = r.int(0, 5);
      let f = 1; for (let k = 2; k <= n; k++) f *= k;
      const P = Math.exp(-a2) * Math.pow(a2, n) / f;
      return {
        enunciado: 'Un oscilador está en un estado coherente con $|\\alpha|^2=' + a2 + '$. ¿Cuál es la probabilidad de encontrar exactamente $n=' + n + '$ cuantos?',
        respuesta: P,
        explicacion: '$P(n)=\\e^{-|\\alpha|^2}|\\alpha|^{2n}/n!=\\e^{-' + a2 + '}\\cdot' + a2 + '^{' + n + '}/' + n + '!\\approx' + P.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con $\\hbar=m=\\omega=1$, ¿dónde están los puntos de retorno clásicos del estado $n$? Escribe $\\xi_{\\rm ret}\\gt0$ en función de <code>n</code>.',
    respuesta: 'sqrt(2*n+1)', variables: ['n'], dominio: { n: [0, 20] },
    explicacion: 'Igualando $\\frac12\\xi^2=n+\\frac12$ se obtiene $\\xi_{\\rm ret}=\\sqrt{2n+1}$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el estado $\\ket n$ del oscilador, el valor esperado de la energía potencial es igual al de la energía cinética.',
    correcta: true,
    explicacion: 'Teorema del virial para un potencial cuadrático: $\\expval{V}=\\frac12m\\omega^2\\expval{x^2}=\\frac12(n+\\frac12)\\hbar\\omega=\\expval{T}$.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un estado gaussiano comprimido evoluciona en un oscilador armónico. ¿Con qué periodo oscila su anchura $\\Delta x(t)$?',
    opciones: ['$\\pi/\\omega$', '$2\\pi/\\omega$', '$4\\pi/\\omega$', 'No oscila: es constante'],
    correcta: 0,
    explicacion: '$\\Delta x^2(t)=\\Delta x_0^2\\cos^2\\omega t+\\frac{\\Delta p_0^2}{m^2\\omega^2}\\sin^2\\omega t$ depende de $\\cos^2$ y $\\sin^2$, de periodo $\\pi/\\omega$: «respira» a frecuencia $2\\omega$. Solo es constante si $\\Delta x_0=x_0/\\sqrt2$ (estado coherente).'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Un campo eléctrico oscilante acopla con el dipolo $\\propto\\hat x$ de un oscilador armónico. ¿Qué transiciones induce a primer orden?',
    opciones: ['Solo $\\Delta n=\\pm1$', 'Cualquier $\\Delta n$', 'Solo $\\Delta n=\\pm2$', 'Ninguna: $\\braket{m|\\hat x|n}=0$ siempre'],
    correcta: 0,
    explicacion: '$\\hat x\\propto\\hat a+\\hat a^\\dagger$ cambia $n$ exactamente en una unidad: $\\braket{m|\\hat x|n}\\neq0$ solo si $m=n\\pm1$. Las bandas a $2\\omega$ observadas en moléculas reales se deben a la anarmonicidad.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'En unidades de $x_0^4$, ¿cuánto vale $\\braket{0|\\hat x^4|0}$?',
    respuesta: 0.75, tolerancia: 0.001,
    explicacion: '$\\hat x^2\\ket0=\\frac12(\\ket0+\\sqrt2\\ket2)$, luego $\\braket{0|\\hat x^4|0}=\\norm{\\hat x^2\\ket0}^2=\\frac14(1+2)=\\frac34$. Coincide con $3\\sigma^4$ para una gaussiana de varianza $\\sigma^2=\\frac12$.'
  }
]);
