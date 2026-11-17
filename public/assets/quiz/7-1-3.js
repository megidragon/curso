/* Banco de preguntas — 7.1.3 Física molecular */
Quiz.registrar('7.1.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: '¿En qué se basa la aproximación de Born-Oppenheimer?',
    opciones: ['En que los núcleos son mucho más pesados que los electrones y se mueven mucho más despacio', 'En que la repulsión entre electrones es despreciable', 'En que los electrones se mueven en un campo central', 'En que la molécula gira sin vibrar'],
    correcta: 0,
    explicacion: 'Con $m_e/M\\sim10^{-4}$, los electrones se ajustan instantáneamente a la posición de los núcleos; su energía $E_{\\text{el}}(R)$ más la repulsión nuclear forma el potencial en el que se mueven los núcleos.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const B = r.pick([1.9225, 10.44, 0.3911, 5.29, 8.47]), J = r.int(0, 6);
      return {
        enunciado: 'Una molécula diatómica tiene constante rotacional $B=' + B + '\\ \\mathrm{cm^{-1}}$. ¿En qué número de onda está la línea de absorción de rotación pura $J=' + J + '\\to' + (J + 1) + '$ (rotor rígido)?',
        respuesta: 2 * B * (J + 1),
        explicacion: '$\\tilde\\nu=B(J+1)(J+2)-BJ(J+1)=2B(J+1)=2\\times' + B + '\\times' + (J + 1) + '=' + (2 * B * (J + 1)).toFixed(3) + '\\ \\mathrm{cm^{-1}}$.'
      };
    },
    unidad: 'cm⁻¹', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El orbital molecular antienlazante $\\sigma_u^*$ del $\\mathrm H_2^+$ tiene un plano nodal entre los dos núcleos.',
    correcta: true,
    explicacion: '$\\psi_-\\propto\\phi_A-\\phi_B$ se anula en el plano medio: la densidad entre los núcleos desaparece y la curva $U_u(R)$ es repulsiva.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const c = r.pick([['CO', 1.9225], ['HCl', 10.44], ['HBr', 8.35], ['NO', 1.672]]), T = r.pick([77, 150, 300, 500, 1000]);
      const J = Math.sqrt(T / (2 * 1.438777 * c[1])) - 0.5;
      return {
        enunciado: 'Calcula $J_{\\max}=\\sqrt{k_BT/2hcB}-\\frac12$ (sin redondear) para el ' + c[0] + ' ($B=' + c[1] + '\\ \\mathrm{cm^{-1}}$) a $T=' + T + '$ K. Usa $hc/k_B=1.4388$ cm·K.',
        respuesta: J,
        explicacion: '$k_BT/hc=' + (T / 1.438777).toFixed(1) + '\\ \\mathrm{cm^{-1}}$ y $J_{\\max}=\\sqrt{' + (T / 1.438777).toFixed(1) + '/' + (2 * c[1]).toFixed(3) + '}-0.5=' + J.toFixed(3) + '$.'
      };
    },
    tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: '¿Por qué el espectro rotovibracional del HCl no tiene rama Q?',
    opciones: ['Porque en una transición vibracional de una molécula $^1\\Sigma$ la regla de selección es $\\Delta J=\\pm1$', 'Porque el HCl no tiene momento dipolar', 'Porque $B_1\\lt B_0$', 'Porque la anarmonicidad la desplaza fuera del espectro'],
    correcta: 0,
    explicacion: 'El fotón lleva una unidad de momento angular; en un estado electrónico sin momento angular orbital ($\\Lambda=0$) no puede absorberse sin cambiar $J$. Por eso aparece un hueco de anchura $\\approx4B$ en el centro de la banda.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Al sustituir H por D en el HCl (mismo potencial $U(R)$), ¿qué cambia?',
    opciones: ['$\\omega_e$ disminuye como $\\mu^{-1/2}$', '$B$ disminuye como $\\mu^{-1}$', 'La profundidad $D_e$ del pozo', 'La distancia de equilibrio $r_e$', 'La energía de punto cero disminuye'],
    correctas: [0, 1, 4],
    explicacion: 'En Born-Oppenheimer la curva electrónica no depende de las masas nucleares: $D_e$ y $r_e$ son iguales. Cambian las magnitudes que dependen de $\\mu$: $\\omega_e$, $B$ y la energía de punto cero $\\frac12\\hbar\\omega_e$ (y por tanto $D_0$, que aumenta).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const par = r.pick([[2990.95, 52.82], [4401.21, 121.34], [2169.81, 13.29], [1580.19, 11.98], [2358.57, 14.32]]), we = par[0], wx = par[1];
      const De = we * we / (4 * wx);
      return {
        enunciado: 'Con el modelo de Morse, calcula la profundidad del pozo $D_e$ (en $\\mathrm{cm^{-1}}$) de una molécula con $\\omega_e=' + we + '\\ \\mathrm{cm^{-1}}$ y $\\omega_ex_e=' + wx + '\\ \\mathrm{cm^{-1}}$.',
        respuesta: De,
        explicacion: '$D_e=\\omega_e^2/(4\\omega_ex_e)=' + we + '^2/' + (4 * wx).toFixed(2) + '=' + De.toFixed(0) + '\\ \\mathrm{cm^{-1}}$ (' + (De * 1.239842e-4).toFixed(2) + ' eV).'
      };
    },
    unidad: 'cm⁻¹', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Según la teoría de orbitales moleculares, ¿por qué el $\\mathrm O_2$ es paramagnético?',
    opciones: ['Tiene dos electrones desapareados en los orbitales $\\pi_g^*$ degenerados', 'Su orden de enlace es 3', 'Tiene un electrón desapareado en $\\sigma_g2p$', 'Porque su momento dipolar eléctrico es grande'],
    correcta: 0,
    explicacion: 'La configuración de valencia termina en $\\pi_g^{*2}$: dos electrones en dos orbitales degenerados, con espines paralelos (regla de Hund). El estado fundamental es el triplete $^3\\Sigma_g^-$ y el orden de enlace, $(8-4)/2=2$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Con el método LCAO, calcula la integral de solapamiento $S=\\e^{-R}(1+R+R^2/3)$ del $\\mathrm H_2^+$ para $R=2.5\\,a_0$.',
    respuesta: 0.45831, tolerancia: 0.003,
    explicacion: '$\\e^{-2.5}=0.082085$ y $1+2.5+6.25/3=5.5833$, luego $S=0.4583$. Cerca del mínimo LCAO ($R=2.49\\,a_0$) el solapamiento es casi del 46 %.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En el espectro rotovibracional del HCl, las líneas de la rama R se van juntando al aumentar $J$ porque la constante rotacional del estado $v=1$ es menor que la del $v=0$.',
    correcta: true,
    explicacion: '$\\tilde\\nu(m)=\\tilde\\nu_0+(B_1+B_0)m+(B_1-B_0)m^2$ con $B_1-B_0\\lt0$: el término cuadrático reduce el espaciado para $m\\gt0$ (rama R) y lo aumenta para $m\\lt0$ (rama P).'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'Para el rotor rígido, la población relativa es $N_J\\propto(2J+1)\\e^{-bJ(J+1)}$ con $b=hcB/k_BT$. Tratando $J$ como continua, escribe el valor de $J$ que maximiza $N_J$ en función de $b$.',
    respuesta: 'sqrt(1/(2*b))-1/2', variables: ['b'], dominio: { b: [0.001, 0.5] },
    explicacion: 'Derivando $\\ln N=\\ln(2J+1)-bJ(J+1)$: $\\frac{2}{2J+1}=b(2J+1)$, es decir $(2J+1)^2=2/b$, de donde $J_{\\max}=\\sqrt{1/(2b)}-\\frac12$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    enunciado: 'La transición fundamental $v=0\\to1$ del HCl está en $2886\\ \\mathrm{cm^{-1}}$. ¿Cuál es su longitud de onda en micrómetros?',
    respuesta: 3.465, unidad: 'μm', tolerancia: 0.005,
    explicacion: '$\\lambda=1/\\tilde\\nu=1/2886\\ \\mathrm{cm}=3.465\\times10^{-4}$ cm $=3.465\\ \\mu$m: infrarrojo medio.'
  }
]);
