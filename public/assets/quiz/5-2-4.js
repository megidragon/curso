/* Banco de preguntas — 5.2.4 Potenciales centrales y átomo de hidrógeno */
Quiz.registrar('5.2.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En la ecuación radial $-\\frac{\\hbar^2}{2m}u\'\'+V_{\\rm ef}u=Eu$ para un potencial central, ¿qué es $V_{\\rm ef}$?',
    opciones: ['$V(r)+\\dfrac{\\hbar^2l(l+1)}{2mr^2}$', '$V(r)-\\dfrac{\\hbar^2l(l+1)}{2mr^2}$', '$V(r)+\\dfrac{\\hbar^2m^2}{2mr^2}$', '$V(r)$'],
    correcta: 0,
    explicacion: 'El término $L^2/2mr^2=\\hbar^2l(l+1)/2mr^2$ es la barrera centrífuga, siempre repulsiva. No depende de $m$ (el número magnético), por eso la energía tampoco.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n1 = r.pick([1, 2, 3]), n2 = n1 + r.int(1, 4);
      const RH = 10973731.568160 / (1 + 1 / 1836.15267343);
      const L = 1e9 / (RH * (1 / (n1 * n1) - 1 / (n2 * n2)));
      return {
        enunciado: 'Calcula la longitud de onda en el vacío (en nm) del fotón emitido por el hidrógeno en la transición $n=' + n2 + '\\to' + n1 + '$. Usa $R_H=1.0967758\\times10^7\\ \\mathrm{m^{-1}}$.',
        respuesta: L,
        explicacion: '$1/\\lambda=R_H(1/' + n1 * n1 + '-1/' + n2 * n2 + ')$, de donde $\\lambda\\approx' + L.toFixed(2) + '$ nm.'
      };
    },
    unidad: 'nm', tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'En el átomo de hidrógeno (sin estructura fina), los estados $2s$ y $2p$ tienen la misma energía.',
    correcta: true,
    explicacion: 'La energía solo depende de $n=n_r+l+1$. Es la degeneración «accidental» del potencial $1/r$, ligada a la conservación del vector de Runge-Lenz. En átomos multielectrónicos se rompe.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const n = r.int(2, 9);
      return {
        enunciado: '¿Cuántos estados distintos (sin contar el espín) tiene el nivel $n=' + n + '$ del hidrógeno?',
        respuesta: n * n,
        explicacion: '$g_n=\\sum_{l=0}^{n-1}(2l+1)=n^2=' + n * n + '$. Con espín, $2n^2=' + 2 * n * n + '$.'
      };
    },
    tolerancia: 0.001
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué estados son posibles en el átomo de hidrógeno? Marca todos los válidos.',
    opciones: ['$3d$', '$2p$', '$4f$', '$2d$', '$1p$'],
    correctas: [0, 1, 2],
    explicacion: 'Debe cumplirse $l\\le n-1$. $3d$ ($l=2\\le2$), $2p$ ($l=1\\le1$) y $4f$ ($l=3\\le3$) existen; $2d$ y $1p$ no.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.int(1, 5), l = r.int(0, n - 1);
      return {
        enunciado: 'Calcula $\\expval{r}$, en unidades de $a_0$, para el estado del hidrógeno con $n=' + n + '$ y $l=' + l + '$.',
        respuesta: 0.5 * (3 * n * n - l * (l + 1)),
        explicacion: '$\\expval r=\\frac{a_0}{2}[3n^2-l(l+1)]=\\frac12[' + 3 * n * n + '-' + l * (l + 1) + ']=' + 0.5 * (3 * n * n - l * (l + 1)) + '\\,a_0$.'
      };
    },
    unidad: 'a₀', tolerancia: 0.001
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué en la ecuación radial se impone $u(0)=0$, con $u=rR$?',
    opciones: ['Para que $R=u/r$ sea finita en el origen', 'Porque el potencial es infinito en $r=0$ para cualquier potencial central', 'Para que la energía sea negativa', 'Porque $l\\ge1$ siempre'],
    correcta: 0,
    explicacion: 'Si $u(0)\\neq0$, $R\\sim1/r$, que además no es solución de la ecuación 3D en el origen ($\\nabla^2(1/r)=-4\\pi\\delta^3(\\mathbf r)$). Por eso la condición es como una pared en $r=0$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const Z = r.pick([2, 3, 4, 5]);
      return {
        enunciado: '¿Cuánto vale la energía de ionización (en eV) desde el estado fundamental de un ion hidrogenoide con $Z=' + Z + '$? (Ignora la masa reducida: $\\mathrm{Ry}=13.6057$ eV.)',
        respuesta: Z * Z * 13.6057,
        explicacion: '$E_1=-Z^2\\,\\mathrm{Ry}$, así que $E_{\\rm ion}=' + Z * Z + '\\times13.6057\\approx' + (Z * Z * 13.6057).toFixed(2) + '$ eV.'
      };
    },
    unidad: 'eV', tolerancia: 0.002
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con $a_0=1$, la función radial del estado fundamental es $R_{10}=2\\e^{-r}$. Escribe la densidad radial de probabilidad $P(r)$.',
    respuesta: '4*r^2*exp(-2*r)', variables: ['r'], dominio: { r: [0, 6] },
    explicacion: '$P(r)=r^2|R_{10}|^2=4r^2\\e^{-2r}$, con máximo en $r=a_0$ e integral 1.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'El deuterio y el hidrógeno tienen la misma carga nuclear. ¿Por qué sus líneas espectrales están ligeramente desplazadas?',
    opciones: ['Por la diferente masa reducida del sistema electrón-núcleo', 'Por el espín del deuterón', 'Porque el deuterio tiene un electrón más', 'Por la estructura fina, que depende de la masa nuclear'],
    correcta: 0,
    explicacion: '$E_n\\propto\\mu=m_e/(1+m_e/M)$. Al duplicarse $M$, $\\mu$ aumenta un $0.027\\,\\%$ y las líneas se desplazan hacia el azul (H$\\alpha$: $-0.18$ nm).'
  },
  {
    tipo: 'vf', dificultad: 3,
    enunciado: 'En un estado del hidrógeno con $l\\ge1$, la densidad de probabilidad en el núcleo ($r=0$) es nula.',
    correcta: true,
    explicacion: 'Cerca del origen $u\\propto r^{l+1}$, así que $\\psi\\propto r^l\\to0$ si $l\\ge1$. Solo los estados $s$ tienen $|\\psi(0)|^2\\neq0$, lo que importa en la estructura hiperfina y la captura electrónica.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'En el estado $1s$, ¿cuánto vale $\\expval{V}/E_1$ (cociente adimensional)?',
    respuesta: 2, tolerancia: 0.001,
    explicacion: 'Teorema del virial para $V\\propto1/r$: $\\expval V=2E_n$ y $\\expval T=-E_n$. Con $E_1=-13.6$ eV, $\\expval V=-27.2$ eV.'
  }
]);
