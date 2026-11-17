/* Banco de preguntas — 2.1.4 Sistemas de referencia no inerciales */
Quiz.registrar('2.1.4', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'En el hemisferio norte, la fuerza de Coriolis sobre un cuerpo que se mueve horizontalmente lo desvía…',
    opciones: ['hacia la derecha de su dirección de movimiento', 'hacia la izquierda de su dirección de movimiento', 'siempre hacia el este', 'siempre hacia el ecuador'],
    correcta: 0,
    explicacion: 'Con $\\boldsymbol\\Omega$ con componente vertical hacia arriba ($\\Omega\\sin\\lambda\\gt0$), $-2m\\boldsymbol\\Omega\\times\\mathbf v$ apunta a la derecha de $\\mathbf v$. En el hemisferio sur, a la izquierda; en el ecuador, la componente horizontal se anula.'
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'La fuerza de Coriolis no realiza trabajo sobre la partícula.',
    correcta: true,
    explicacion: '$\\mathbf F_{\\rm Cor}=-2m\\boldsymbol\\omega\\times\\mathbf v_{\\rm rot}$ es perpendicular a $\\mathbf v_{\\rm rot}$, así que $\\mathbf F_{\\rm Cor}\\cdot\\mathbf v_{\\rm rot}=0$. Como la fuerza magnética, cambia la dirección pero no la rapidez.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'h', tolerancia: 0.005,
    generar: function (r) {
      const lat = r.pick([20, 30, 35, 40, 45, 52, 60, 70, 80]);
      const T = 23.934 / Math.sin(lat * Math.PI / 180);
      return {
        enunciado: '¿Cuántas horas tarda en dar una vuelta completa el plano de oscilación de un péndulo de Foucault situado a ' + lat + '° de latitud? (Día sidéreo: 23.934 h.)',
        respuesta: T,
        explicacion: '$T_{\\rm F}=T_\\star/\\sin\\lambda=23.934/\\sin' + lat + '^\\circ\\approx' + T.toFixed(2) + '$ h. Sólo la componente vertical de la rotación terrestre, $\\Omega\\sin\\lambda$, hace girar el plano.'
      };
    }
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'cm', tolerancia: 0.01,
    generar: function (r) {
      const R = r.pick([0.10, 0.15, 0.20, 0.25]), rpm = r.pick([30, 45, 60, 75, 90]);
      const w = rpm * 2 * Math.PI / 60, dh = w * w * R * R / (2 * 9.81) * 100;
      return {
        enunciado: 'Un cubo de radio ' + (R * 100) + ' cm con agua gira a ' + rpm + ' rpm. ¿Cuál es la diferencia de altura entre la superficie en la pared y en el centro? ($g=9.81$ m/s²)',
        respuesta: dh,
        explicacion: '$\\omega=' + w.toFixed(3) + '$ rad/s y $\\Delta h=\\omega^2R^2/(2g)\\approx' + dh.toFixed(2) + '$ cm. La superficie es el paraboloide $z=z_0+\\omega^2\\rho^2/2g$, perpendicular en cada punto a la gravedad efectiva.'
      };
    }
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Cuáles de estas fuerzas aparecen en un sistema que gira con velocidad angular <strong>constante</strong> alrededor de un eje fijo? Marca todas.',
    opciones: ['Centrífuga, $-m\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\mathbf r)$', 'De Coriolis, $-2m\\boldsymbol\\omega\\times\\mathbf v_{\\rm rot}$', 'De Euler, $-m\\dot{\\boldsymbol\\omega}\\times\\mathbf r$', 'De arrastre por traslación, $-m\\mathbf A_0$'],
    correctas: [0, 1],
    explicacion: 'Con $\\boldsymbol\\omega$ constante, $\\dot{\\boldsymbol\\omega}=\\mathbf 0$ y no hay fuerza de Euler; si el origen está en el eje fijo, tampoco hay traslación acelerada. Quedan la centrífuga y la de Coriolis.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Un niño en el centro de un tiovivo que gira en sentido antihorario (visto desde arriba) lanza una pelota hacia el borde. Visto desde el suelo, la pelota…',
    opciones: ['va en línea recta', 'se curva hacia la derecha', 'se curva hacia la izquierda', 'sale despedida radialmente'],
    correcta: 0,
    explicacion: 'Desde el sistema inercial no hay fuerzas horizontales (si despreciamos el aire): movimiento rectilíneo uniforme. La curva hacia la derecha la ve el niño, que gira con el tiovivo.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Un cuerpo cae libremente desde una altura con tiempo de caída <code>t</code> en la latitud <code>L</code> (en radianes). Escribe su desviación hacia el este en función de <code>W</code> (velocidad angular terrestre), <code>g</code>, <code>t</code> y <code>L</code>.',
    respuesta: 'W*g*t^3*cos(L)/3', variables: ['W', 'g', 't', 'L'], dominio: { W: [0.5, 2], g: [5, 10], t: [1, 5], L: [0, 1.4] },
    explicacion: 'A primer orden, $\\ddot x=-2\\Omega\\dot z\\cos\\lambda=2\\Omega gt\\cos\\lambda$; integrando dos veces, $x=\\tfrac13\\Omega gt^3\\cos\\lambda$, hacia el este en ambos hemisferios.'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 'm/s²', tolerancia: 0.01,
    generar: function (r) {
      const v = r.pick([10, 20, 30, 50, 100, 250]), lat = r.pick([15, 30, 45, 60, 75]);
      const a = 2 * 7.292e-5 * v * Math.sin(lat * Math.PI / 180);
      return {
        enunciado: 'Un cuerpo se mueve horizontalmente a ' + v + ' m/s a ' + lat + '° de latitud. ¿Cuál es el módulo de la componente horizontal de su aceleración de Coriolis? ($\\Omega=7.292\\times10^{-5}$ rad/s)',
        respuesta: a,
        explicacion: '$a=2\\Omega v\\sin\\lambda=2\\times7.292\\times10^{-5}\\times' + v + '\\times\\sin' + lat + '^\\circ\\approx' + a.toExponential(3) + '$ m/s². No depende del rumbo, sólo de la componente vertical de $\\boldsymbol\\Omega$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'El sentido de giro del agua al vaciarse un lavabo doméstico está determinado por el efecto Coriolis.',
    correcta: false,
    explicacion: 'En un lavabo la aceleración de Coriolis es del orden de $10^{-4}$ m/s², muchísimo menor que los efectos de la forma del recipiente y de los movimientos residuales del agua. Sólo en condiciones de laboratorio muy controladas se detecta.'
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el péndulo de Foucault, la ecuación $\\ddot q+2\\ii\\Omega_z\\dot q+\\omega_0^2q=0$ con $q=x+\\ii y$ tiene soluciones $q=\\e^{-\\ii\\Omega_zt}(C_1\\e^{\\ii\\omega_0\'t}+C_2\\e^{-\\ii\\omega_0\'t})$. ¿Qué representa el factor $\\e^{-\\ii\\Omega_zt}$?',
    opciones: ['Una rotación del plano de oscilación con velocidad angular $-\\Omega_z$', 'Un amortiguamiento de la oscilación', 'Un cambio del periodo de oscilación', 'La deriva hacia el este del punto de suspensión'],
    correcta: 0,
    explicacion: 'Multiplicar un número complejo por $\\e^{-\\ii\\alpha}$ lo gira un ángulo $-\\alpha$ en el plano. Con $\\alpha=\\Omega_zt$, la figura de oscilación entera gira uniformemente: horario en el hemisferio norte.'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'rpm', tolerancia: 0.01,
    generar: function (r) {
      const R = r.pick([50, 100, 150, 225, 500]);
      const w = Math.sqrt(9.81 / R), rpm = w * 60 / (2 * Math.PI);
      return {
        enunciado: 'Una estación espacial en forma de anillo de radio ' + R + ' m debe proporcionar una gravedad artificial de $9.81$ m/s² en el anillo. ¿A cuántas revoluciones por minuto debe girar?',
        respuesta: rpm,
        explicacion: '$\\omega^2R=g\\Rightarrow\\omega=\\sqrt{g/R}=' + w.toFixed(4) + '$ rad/s $=' + rpm.toFixed(2) + '$ rpm. Cuanto mayor es el radio, más lento el giro y menores los efectos de Coriolis sobre los habitantes.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'Una plomada en reposo a 45° de latitud no apunta exactamente al centro de la Tierra (supuesta esférica). ¿Por qué?',
    opciones: ['Porque la fuerza centrífuga tiene una componente horizontal hacia el ecuador', 'Porque la fuerza de Coriolis desvía la plomada hacia el este', 'Porque la Luna atrae la plomada', 'Porque la Tierra está achatada y la gravedad no es central'],
    correcta: 0,
    explicacion: 'La plomada está en reposo en el sistema terrestre: no hay Coriolis. La centrífuga $\\Omega^2R\\cos\\lambda$, perpendicular al eje, tiene una componente $\\Omega^2R\\sin\\lambda\\cos\\lambda$ perpendicular a la vertical geocéntrica, que inclina $\\mathbf g_{\\rm ef}$ unos $0.1^\\circ$ a 45°. (En la Tierra real el achatamiento, consecuencia de esa misma centrífuga, también contribuye.)'
  }
]);
