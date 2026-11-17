/* Banco de preguntas — 1.5.3 Separación de variables y problemas de contorno */
Quiz.registrar('1.5.3', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Al separar $u=X(x)T(t)$ en $u_t=Du_{xx}$ se llega a $\\dfrac{T\'}{DT}=\\dfrac{X\'\'}{X}$. ¿Por qué ambos miembros deben ser constantes?',
    opciones: ['Porque uno depende solo de $t$ y el otro solo de $x$, y son iguales para todo $x$ y todo $t$', 'Porque la ecuación es lineal', 'Porque las condiciones de contorno son homogéneas', 'Porque $T$ y $X$ son exponenciales'],
    correcta: 0,
    explicacion: 'Si variamos $x$ con $t$ fijo, el miembro izquierdo no cambia, luego el derecho tampoco; y viceversa. Una función de $x$ igual a una función de $t$ para todos los valores solo puede ser una constante (la constante de separación).'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const L = r.pick([0.4, 0.5, 0.65, 0.8, 1]), c = r.pick([100, 150, 200, 250, 300]), n = r.int(1, 5);
      return {
        enunciado: 'Una cuerda de longitud $L=' + L + '$ m con extremos fijos transmite ondas a $c=' + c + '$ m/s. ¿Cuál es la frecuencia del modo $n=' + n + '$?',
        respuesta: n * c / (2 * L),
        explicacion: '$f_n=nc/(2L)=' + n + '\\times' + c + '/(2\\times' + L + ')=' + (n * c / (2 * L)).toPrecision(4) + '$ Hz. Los modos de una cuerda son armónicos: múltiplos enteros de $f_1=c/2L$.'
      };
    },
    unidad: 'Hz', tolerancia: 0.005
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const n = r.pick([1, 3, 5, 7]), V = r.pick([1, 2, 5, 10]);
      return {
        enunciado: 'Calcula el coeficiente $b_' + n + '$ del desarrollo en serie de senos de la función constante $f(x)=' + V + '$ en el intervalo $(0,\\pi)$.',
        respuesta: 4 * V / (n * Math.PI),
        explicacion: '$b_n=\\frac2\\pi\\int_0^\\pi' + V + '\\sin nx\\,\\dd x=\\frac{2\\cdot' + V + '}{n\\pi}(1-\\cos n\\pi)$, que para $n$ impar vale $4\\cdot' + V + '/(n\\pi)\\approx' + (4 * V / (n * Math.PI)).toFixed(4) + '$.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si se pulsa una cuerda exactamente en su punto medio, en el sonido no aparecen los armónicos pares.',
    correcta: true,
    explicacion: 'Los coeficientes son $A_n\\propto\\sin(n\\pi a/L)/n^2$. Con $a=L/2$, $\\sin(n\\pi/2)=0$ para $n$ par. En general, pulsar en un nodo del modo $n$ no lo excita.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const L = r.pick([0.2, 0.5, 1, 2]), D = r.pick([1.11e-4, 9.7e-5, 1.17e-5]), n = r.int(1, 3);
      const tau = L * L / (n * n * Math.PI * Math.PI * D);
      return {
        enunciado: 'En una barra de longitud $L=' + L + '$ m y difusividad $D=' + D.toExponential(3).replace('e-', '\\times10^{-') + '}\\ \\mathrm{m^2/s}$ con extremos a temperatura fija, ¿cuál es el tiempo de relajación $\\tau_' + n + '$ del modo $n=' + n + '$?',
        respuesta: tau,
        explicacion: '$\\tau_n=L^2/(n^2\\pi^2D)\\approx' + tau.toPrecision(4) + '$ s. Los modos altos mueren $n^2$ veces más deprisa que el fundamental.'
      };
    },
    unidad: 's', tolerancia: 0.01
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una barra con los extremos <strong>aislados</strong> tiene inicialmente la mitad izquierda a 100 °C y la derecha a 0 °C. ¿Hacia qué estado tiende?',
    opciones: ['Temperatura uniforme de 50 °C', 'Temperatura uniforme de 0 °C', 'Un perfil lineal de 100 °C a 0 °C', 'Oscila indefinidamente entre ambos estados'],
    correcta: 0,
    explicacion: 'Con condiciones de Neumann las autofunciones son cosenos e incluyen la constante ($\\lambda_0=0$), que no decae. Su coeficiente es la media inicial, 50 °C, que se conserva porque no entra ni sale calor.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Sobre la serie de Fourier de una función con un salto, ¿qué afirmaciones son correctas? Marca todas.',
    opciones: ['En el salto, la serie converge a la media de los valores laterales', 'Cerca del salto, las sumas parciales sobrepasan el valor en torno a un 9 % de la altura del salto', 'El sobrepaso desaparece al tomar suficientes términos', 'Los coeficientes decrecen como $1/n$', 'Los coeficientes decrecen como $1/n^3$'],
    correctas: [0, 1, 3],
    explicacion: 'Teorema de Dirichlet: en el salto converge al punto medio. El fenómeno de Gibbs (8.95 % del salto) no desaparece: se estrecha. Una discontinuidad produce coeficientes $\\sim1/n$; una esquina, $\\sim1/n^2$.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Una barra de longitud $L$ tiene el extremo $x=0$ a $T_1=10\\ ^\\circ\\mathrm C$ y el extremo $x=L$ a $T_2=50\\ ^\\circ\\mathrm C$. Con $L=2$ m, escribe el perfil estacionario $u(x)$.',
    respuesta: '10+20*x', variables: ['x'], dominio: { x: [0, 2] },
    explicacion: 'El estado estacionario cumple $u\'\'=0$: $u=T_1+(T_2-T_1)x/L=10+40x/2=10+20x$. Para el transitorio se resuelve $v=u-u_{\\text{est}}$ con extremos a 0.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Al separar la ecuación de Laplace en polares en un disco, la parte angular $\\Theta\'\'+n^2\\Theta=0$ exige que $n$ sea entero. ¿Por qué?',
    opciones: ['Porque $\\Theta$ debe ser periódica de periodo $2\\pi$ (θ y θ+2π son el mismo punto)', 'Porque el potencial es nulo en el borde', 'Porque $r^n$ debe ser finito en el centro', 'Porque la ecuación es de Euler'],
    correcta: 0,
    explicacion: 'La condición de contorno en $\\theta$ es de periodicidad: solo $\\cos n\\theta$ y $\\sin n\\theta$ con $n$ entero vuelven a su valor tras una vuelta. La finitud en el centro se usa después, en la parte radial, para descartar $r^{-n}$ y $\\ln r$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    enunciado: 'Una esfera conductora a potencial 0 está en un campo uniforme $E_0$. ¿Cuántas veces mayor que $E_0$ es el campo en la superficie de la esfera en sus polos ($\\theta=0$)?',
    respuesta: 3, tolerancia: 0.001,
    explicacion: '$\\phi=-E_0(r-R^3/r^2)\\cos\\theta$. En la superficie, $E_r=-\\partial_r\\phi=E_0(1+2R^3/r^3)\\cos\\theta=3E_0\\cos\\theta$. En los polos vale $3E_0$, y la carga inducida es $\\sigma=3\\varepsilon_0E_0\\cos\\theta$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'En la solución de Laplace en un rectángulo con la tapa a potencial $V_0$, los modos de número $n$ alto apenas influyen en el centro de la placa porque decaen como $\\e^{-n\\pi d/a}$ con la distancia $d$ a la tapa.',
    correcta: true,
    explicacion: 'Cada término lleva $\\sinh(n\\pi y/a)/\\sinh(n\\pi b/a)\\approx\\e^{-n\\pi(b-y)/a}$. Por eso en el centro de un cuadrado bastan tres términos para 5 cifras, mientras que junto a la tapa hacen falta muchos.'
  },
  {
    tipo: 'expresion', dificultad: 3,
    enunciado: 'En un disco de radio 1 el potencial en el borde es $f(\\theta)=2+\\sin\\theta$. Escribe el potencial interior en cartesianas, $\\phi(x,y)$.',
    respuesta: '2+y', variables: ['x', 'y'], dominio: { x: [-0.6, 0.6], y: [-0.6, 0.6] },
    explicacion: 'Cada armónico $\\sin n\\theta$ se multiplica por $r^n$: $\\phi=2+r\\sin\\theta=2+y$. Es armónica (lineal) y en el borde vale $2+\\sin\\theta$. En el centro, 2: la media de $f$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const a = r.pick([2, 3, 4, 5, 6]);
      const A = function (n) { return Math.sin(n * Math.PI / a) / (n * n); };
      return {
        enunciado: 'Una cuerda se pulsa en $x=L/' + a + '$. Calcula el cociente de amplitudes $A_2/A_1$ entre el segundo armónico y el fundamental.',
        respuesta: Math.abs(A(2) / A(1)) < 1e-12 ? 0 : A(2) / A(1),
        explicacion: '$A_n\\propto\\sin(n\\pi a/L)/n^2$, así que $A_2/A_1=\\frac{\\sin(2\\pi/' + a + ')}{4\\sin(\\pi/' + a + ')}=\\frac{\\cos(\\pi/' + a + ')}{2}\\approx' + (Math.abs(A(2) / A(1)) < 1e-12 ? '0' : (A(2) / A(1)).toFixed(4)) + '$.'
      };
    },
    tolerancia: 0.005, tolAbs: 0.001
  }
]);
