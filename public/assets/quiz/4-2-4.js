/* Banco de preguntas — 4.2.4 Teorema de equipartición y paradoja de Gibbs */
Quiz.registrar('4.2.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Según el teorema de equipartición, ¿qué energía media aporta cada término cuadrático independiente del hamiltoniano clásico?',
    opciones: ['$\\tfrac12k_BT$', '$k_BT$', '$\\tfrac32k_BT$', 'Depende del coeficiente del término'],
    correcta: 0,
    explicacion: '$\\langle a\\,x^2\\rangle=\\tfrac12k_BT$ para cualquier $a\\gt0$: se obtiene de $\\langle x\\,\\partial H/\\partial x\\rangle=k_BT$ con $x\\,\\partial H/\\partial x=2ax^2$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const c = r.pick([[3, 'un gas monoatómico'], [5, 'un gas diatómico rígido'], [6, 'un gas de moléculas no lineales rígidas'], [7, 'un gas diatómico con la vibración activa']]);
      const g = (c[0] / 2 + 1) / (c[0] / 2);
      return {
        enunciado: 'Según la equipartición, ¿cuánto vale $\\gamma=C_p/C_V$ para ' + c[1] + '?',
        respuesta: g,
        explicacion: 'Hay ' + c[0] + ' términos cuadráticos por molécula: $C_V=' + c[0] + 'R/2$ y $C_p=C_V+R$, de modo que $\\gamma=' + (c[0] + 2) + '/' + c[0] + '\\approx' + g.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'A temperatura ambiente, la vibración de la molécula de N₂ contribuye con aproximadamente $R$ a su calor específico molar.',
    correcta: false,
    explicacion: '$\\Theta_{\\text{vib}}\\approx3390$ K: a 300 K, $x=\\Theta_{\\text{vib}}/T\\approx11$ y $C_{\\text{vib}}\\approx Rx^2\\e^{-x}\\approx0.0015R$. La vibración está congelada; por eso $C_V\\approx\\tfrac52R$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const s = r.pick([1, 3, 4, 6]);
      return {
        enunciado: 'Una partícula clásica unidimensional tiene $H=p^2/2m+a|x|^{' + s + '}$ y está en equilibrio a temperatura $T$. ¿Cuál es su energía media en unidades de $k_BT$?',
        respuesta: 0.5 + 1 / s,
        explicacion: '$\\langle p^2/2m\\rangle=\\tfrac12k_BT$ y $\\langle a|x|^s\\rangle=k_BT/s=k_BT/' + s + '$. Total: $' + (0.5 + 1 / s).toFixed(4) + '\\,k_BT$.'
      };
    },
    tolerancia: 0.002
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n1 = r.int(1, 4), n2 = r.int(1, 4), n = n1 + n2;
      const dS = -8.314462618 * (n1 * Math.log(n1 / n) + n2 * Math.log(n2 / n));
      return {
        enunciado: 'Se mezclan ' + n1 + ' mol de neón y ' + n2 + ' mol de argón, inicialmente separados a la misma temperatura y presión. ¿Cuál es la entropía de mezcla?',
        respuesta: dS,
        explicacion: '$\\Delta S=-R\\sum n_i\\ln x_i=-R[' + n1 + '\\ln(' + n1 + '/' + n + ')+' + n2 + '\\ln(' + n2 + '/' + n + ')]\\approx' + dS.toFixed(2) + '$ J/K.'
      };
    },
    unidad: 'J/K', tolerancia: 0.01
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre la paradoja de Gibbs, marca las afirmaciones correctas.',
    opciones: ['Sin el factor $1/N!$, la entropía del gas ideal no es extensiva.', 'Con el factor $1/N!$, quitar el tabique entre dos muestras del mismo gas no cambia la entropía.', 'La entropía de mezcla de dos gases distintos es positiva aunque sean muy parecidos (por ejemplo, isótopos).', 'La entropía de mezcla tiende a cero de forma continua a medida que los gases se parecen más.', 'El factor $1/N!$ cambia la ecuación de estado $pV=Nk_BT$.'],
    correctas: [0, 1, 2],
    explicacion: 'La entropía de mezcla vale $-Nk_B\\sum x_i\\ln x_i$ para gases distintos, por parecidos que sean, y salta a cero si son idénticos: no hay transición continua. $1/N!$ no depende de $V$ ni de $T$, así que no cambia $p$ ni $U$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué una molécula diatómica tiene solo 2 grados de libertad de rotación activos y no 3?',
    opciones: ['El momento de inercia respecto del eje molecular es tan pequeño que su primer nivel de rotación está a energías inaccesibles.', 'Porque la rotación alrededor del eje está prohibida por la conservación del momento angular.', 'Porque la equipartición solo vale para 2 ejes.', 'Porque el tercer eje coincide con la vibración.'],
    correcta: 0,
    explicacion: '$I_{\\text{eje}}\\sim m_er^2$ es unas $10^4$ veces menor que el momento de inercia perpendicular; $\\hbar^2/2I_{\\text{eje}}$ es una energía electrónica y ese grado de libertad está siempre congelado.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const g = r.pick([['HCl', 4303], ['O_2', 2274], ['Cl_2', 805], ['N_2', 3394]]), T = r.pick([300, 500, 1000, 2000]);
      const x = g[1] / T, e = Math.exp(x), c = x * x * e / ((e - 1) * (e - 1));
      return {
        enunciado: 'El $\\mathrm{' + g[0] + '}$ tiene $\\Theta_{\\text{vib}}=' + g[1] + '$ K. ¿Cuánto vale la contribución vibracional $C_{\\text{vib}}/R$ a su calor específico molar a $T=' + T + '$ K?',
        respuesta: c,
        explicacion: 'Con $x=\\Theta_{\\text{vib}}/T=' + x.toFixed(3) + '$: $C_{\\text{vib}}/R=x^2\\e^x/(\\e^x-1)^2\\approx' + c.toFixed(4) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'A alta temperatura, $z_{\\text{rot}}\\approx T/\\Theta_{\\text{rot}}$. Con $Nk_B=1$, calcula la energía rotacional $U_{\\text{rot}}=Nk_BT^2\\,\\partial\\ln z_{\\text{rot}}/\\partial T$ como función de <code>T</code>.',
    respuesta: 'T', variables: ['T'], dominio: { T: [1, 10] },
    explicacion: '$\\partial\\ln(T/\\Theta)/\\partial T=1/T$, luego $U_{\\text{rot}}=Nk_BT$: dos términos cuadráticos de rotación, cada uno con $\\tfrac12k_BT$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Para una partícula en un potencial gravitatorio u otro potencial con $V\\propto1/r$, el teorema del virial da $2\\langle K\\rangle=-\\langle V\\rangle$.',
    correcta: true,
    explicacion: 'Para un potencial homogéneo de grado $s$, $2\\langle K\\rangle=s\\langle V\\rangle$; con $s=-1$ queda $2\\langle K\\rangle=-\\langle V\\rangle$. Se usa para estimar masas de cúmulos de galaxias.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'El hidrógeno ordinario tiene un calor específico rotacional distinto del calculado suponiendo equilibrio entre todos los niveles $J$. ¿Por qué?',
    opciones: ['Porque es una mezcla congelada 3:1 de orto- y parahidrógeno, que casi no se convierten entre sí sin catalizador.', 'Porque el H₂ no rota a ninguna temperatura.', 'Porque su vibración está activa a temperatura ambiente.', 'Porque los protones son bosones.'],
    correcta: 0,
    explicacion: 'Los protones son fermiones: los $J$ pares van con el singlete nuclear (para) y los impares con el triplete (orto). La conversión es lentísima, así que el gas se comporta como dos gases con un $C_V$ medio ponderado 1:3.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'Una esfera browniana de masa $m=1.0\\times10^{-15}$ kg está en agua a 300 K. ¿Cuál es su velocidad rms a lo largo de un eje, en mm/s?',
    respuesta: 2.0350, unidad: 'mm/s', tolerancia: 0.005,
    explicacion: '$v_{x,\\text{rms}}=\\sqrt{k_BT/m}=\\sqrt{1.381\\times10^{-23}\\times300/10^{-15}}=2.035\\times10^{-3}$ m/s.'
  }
]);
