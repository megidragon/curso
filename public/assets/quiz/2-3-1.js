/* Banco de preguntas — 2.3.1 Transformación de Legendre, momentos conjugados y hamiltoniano */
Quiz.registrar('2.3.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Si $g(s)$ es la transformada de Legendre de una función convexa $f(x)$, ¿cuánto vale $g\'(s)$?',
    opciones: ['$x(s)$, el punto donde $f\'(x)=s$', '$s$', '$f(x(s))$', '$1/f\'\'(x)$'],
    correcta: 0,
    explicacion: 'De $\\dd g=x\\,\\dd s+s\\,\\dd x-f\'(x)\\,\\dd x=x\\,\\dd s$ se obtiene $g\'(s)=x$. La simetría $f\'=s$, $g\'=x$ es la que hace que la transformación sea una involución. $1/f\'\'$ es $g\'\'$, no $g\'$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const a = r.pick([0.5, 2, 3, 4, 5]), s = r.pick([1, 1.5, 2, 3, 4]);
      return {
        enunciado: 'Calcula la transformada de Legendre de $f(x)=\\tfrac12 a x^2$ con $a=' + a + '$, evaluada en la pendiente $s=' + s + '$.',
        respuesta: s * s / (2 * a),
        explicacion: '$f\'(x)=ax=s\\Rightarrow x=s/a$, y $g=sx-f=s^2/a-s^2/2a=s^2/(2a)=' + (s * s / (2 * a)).toFixed(4) + '$. Es el paso de $\\tfrac12m\\dot q^2$ a $p^2/2m$: la «masa» pasa al denominador.'
      };
    },
    tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'El hamiltoniano $H(q,p,t)$ debe expresarse sin ninguna velocidad $\\dot q$: solo con coordenadas, momentos y tiempo.',
    correcta: true,
    explicacion: 'Las ecuaciones de Hamilton $\\dot q=\\partial H/\\partial p$, $\\dot p=-\\partial H/\\partial q$ solo son válidas si $H$ es función de $(q,p,t)$. Escribir $T+V$ con velocidades da el valor correcto, pero no es el hamiltoniano como función.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const m = r.pick([0.5, 1, 2, 3]), rr = r.pick([0.2, 0.5, 1.5, 2]), w = r.pick([0.5, 2, 3, 4]);
      return {
        enunciado: 'Una partícula de masa $m=' + m + '$ kg se mueve en un plano a distancia $r=' + rr + '$ m del origen con $\\dot\\theta=' + w + '$ rad/s. ¿Cuánto vale su momento conjugado $p_\\theta$?',
        respuesta: m * rr * rr * w,
        explicacion: 'Con $L=\\tfrac12m(\\dot r^2+r^2\\dot\\theta^2)-V$, $p_\\theta=\\partial L/\\partial\\dot\\theta=mr^2\\dot\\theta=' + (m * rr * rr * w).toFixed(4) + '$ J·s. Es el momento angular respecto al origen.'
      };
    },
    unidad: 'J·s', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una carga $q$ se mueve en un campo con potencial vector $\\mathbf A$. ¿Cuál es su momento canónico?',
    opciones: ['$\\mathbf p=m\\mathbf v+q\\mathbf A$', '$\\mathbf p=m\\mathbf v$', '$\\mathbf p=m\\mathbf v-q\\mathbf A$', '$\\mathbf p=q\\mathbf A$'],
    correcta: 0,
    explicacion: 'Con $L=\\tfrac12mv^2+q\\mathbf v\\cdot\\mathbf A-q\\phi$, $\\mathbf p=\\partial L/\\partial\\mathbf v=m\\mathbf v+q\\mathbf A$. Por eso $H=(\\mathbf p-q\\mathbf A)^2/2m+q\\phi$ (acoplamiento mínimo).'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Una cuenta desliza sin rozamiento por un aro que un motor hace girar con $\\omega$ constante alrededor de un diámetro vertical. Marca las afirmaciones correctas.',
    opciones: ['$H$ se conserva porque $L$ no depende explícitamente de $t$.', 'La energía mecánica $E=T+V$ no se conserva.', '$H=T+V$ porque el sistema es conservativo.', 'La diferencia es $E-H=mR^2\\omega^2\\sin^2\\theta$.'],
    correctas: [0, 1, 3],
    explicacion: '$L=\\tfrac12mR^2(\\dot\\theta^2+\\omega^2\\sin^2\\theta)+mgR\\cos\\theta$ no depende de $t$, así que $H$ es constante. Pero $T$ tiene un término de grado 0 en $\\dot\\theta$, de modo que $H=\\tfrac12mR^2\\dot\\theta^2-\\tfrac12mR^2\\omega^2\\sin^2\\theta+V\\neq T+V$. El motor intercambia energía con la cuenta.'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Calcula la transformada de Legendre de $f(x)=\\cosh x$ (todas las pendientes $s$ son válidas). Escribe $g(s)$ (puedes usar <code>asinh(s)</code>).',
    respuesta: 's*asinh(s)-sqrt(1+s^2)',
    variables: ['s'], dominio: { s: [-3, 3] },
    explicacion: '$f\'(x)=\\sinh x=s\\Rightarrow x=\\operatorname{arsinh}s$ y $f(x)=\\cosh x=\\sqrt{1+s^2}$. Así $g(s)=s\\operatorname{arsinh}s-\\sqrt{1+s^2}$. Comprobación: $g\'(s)=\\operatorname{arsinh}s+s/\\sqrt{1+s^2}-s/\\sqrt{1+s^2}=x$.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const pc = r.pick([0.5, 1, 2, 3, 5]), mc2 = 0.51099895;
      const E = Math.hypot(pc, mc2);
      return {
        enunciado: 'Un electrón ($mc^2=0.511$ MeV) tiene momento $p=' + pc + '$ MeV/$c$. Usando $H=\\sqrt{p^2c^2+m^2c^4}$ y $v=\\partial H/\\partial p$, calcula $v/c$.',
        respuesta: pc / E,
        explicacion: '$\\partial H/\\partial p=pc^2/H$, luego $v/c=pc/H=' + pc + '/' + E.toFixed(4) + '=' + (pc / E).toFixed(4) + '$. Siempre menor que 1.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Para un sistema con $T=\\tfrac12\\dot{\\mathbf q}^{\\mathsf T}M(q)\\dot{\\mathbf q}$ y $V(q)$, ¿cuál es el hamiltoniano?',
    opciones: ['$\\tfrac12\\mathbf p^{\\mathsf T}M^{-1}\\mathbf p+V$', '$\\tfrac12\\mathbf p^{\\mathsf T}M\\mathbf p+V$', '$\\tfrac12\\mathbf p^{\\mathsf T}M^{-1}\\mathbf p-V$', '$\\mathbf p^{\\mathsf T}M^{-1}\\mathbf p+V$'],
    correcta: 0,
    explicacion: '$\\mathbf p=M\\dot{\\mathbf q}$, $\\mathbf p\\cdot\\dot{\\mathbf q}=2T$ y $H=2T-(T-V)=T+V$ con $\\dot{\\mathbf q}=M^{-1}\\mathbf p$: $H=\\tfrac12\\mathbf p^{\\mathsf T}M^{-1}\\mathbf p+V$.'
  },
  {
    tipo: 'vf', dificultad: 2,
    enunciado: 'Si el hamiltoniano coincide con la energía mecánica $T+V$, entonces necesariamente se conserva.',
    correcta: false,
    explicacion: 'Falso. En un oscilador con rigidez variable $k(t)$, $H=\\tfrac{p^2}{2m}+\\tfrac12k(t)q^2=T+V$ pero $\\dd H/\\dd t=\\partial H/\\partial t=\\tfrac12\\dot k q^2\\neq0$. La conservación depende de que $L$ no dependa de $t$; la igualdad con $T+V$, de que las ligaduras no dependan de $t$.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const th = r.pick([30, 45, 60, 90, 120, 150]);
      const k = Math.sin(th * Math.PI / 360);
      let a = 1, b = Math.sqrt(1 - k * k); for (let i = 0; i < 40; i++) { const an = (a + b) / 2; b = Math.sqrt(a * b); a = an; }
      const K = Math.PI / (2 * a), ratio = 2 * K / Math.PI;
      return {
        enunciado: 'Un péndulo oscila con amplitud $\\theta_0=' + th + '^\\circ$. Calcula el cociente $T/T_0$ entre su periodo y el de pequeñas oscilaciones, sabiendo que $T=4K(k)/\\omega_0$ con $k=\\sin(\\theta_0/2)$ y que $K(' + k.toFixed(4) + ')=' + K.toFixed(5) + '$.',
        respuesta: ratio,
        explicacion: '$T/T_0=\\dfrac{4K/\\omega_0}{2\\pi/\\omega_0}=\\dfrac{2K(k)}{\\pi}=\\dfrac{2\\times' + K.toFixed(5) + '}{\\pi}=' + ratio.toFixed(4) + '$. El periodo crece con la amplitud y diverge en la separatriz ($\\theta_0\\to180^\\circ$).'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: 'En el espacio fase de un sistema autónomo de un grado de libertad, ¿por qué no pueden cruzarse dos trayectorias distintas?',
    opciones: ['Porque cada punto $(q,p)$ determina una única evolución (unicidad de soluciones de las ecuaciones de primer orden).', 'Porque $H$ se conserva.', 'Porque el espacio fase tiene dimensión par.', 'Sí pueden cruzarse, como en el espacio de configuración.'],
    correcta: 0,
    explicacion: 'Un punto del espacio fase es un estado completo; las ecuaciones de Hamilton son de primer orden y, por el teorema de existencia y unicidad, por cada punto pasa una sola solución. (Los puntos de equilibrio, como el péndulo invertido en la separatriz, son trayectorias en sí mismos a los que las demás solo se acercan asintóticamente.)'
  }
]);
