/* Banco de preguntas — 2.5.2 Cuadrivectores y colisiones relativistas */
Quiz.registrar('2.5.2', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Con signatura $(+,-,-,-)$, ¿cuánto vale $u_\\mu u^\\mu$ para la cuadrivelocidad de una partícula con masa?',
    opciones: ['$c^2$', '$-c^2$', '$\\gamma^2c^2$', '$v^2$'],
    correcta: 0,
    explicacion: '$u^\\mu=\\gamma(c,\\mathbf v)$, así que $u_\\mu u^\\mu=\\gamma^2(c^2-v^2)=c^2$. Es un invariante: en el sistema propio, $u^\\mu=(c,\\mathbf 0)$. Con la signatura opuesta valdría $-c^2$.'
  },
  {
    tipo: 'numerica', dificultad: 1,
    generar: function (r) {
      const u = r.pick([0.3, 0.5, 0.6, 0.7, 0.9]), v = r.pick([0.4, 0.5, 0.8, 0.95]);
      const w = (u + v) / (1 + u * v);
      return {
        enunciado: 'Un sistema $S\'$ se mueve a $' + v + 'c$ respecto de $S$, y una partícula se mueve a $' + u + 'c$ respecto de $S\'$ en la misma dirección y sentido. ¿Qué velocidad tiene en $S$, en unidades de $c$?',
        respuesta: w,
        explicacion: '$w=\\dfrac{u+v}{1+uv/c^2}=\\dfrac{' + u + '+' + v + '}{1+' + u + '\\times' + v + '}\\approx' + w.toFixed(4) + '$. Siempre menor que 1, aunque $u+v$ lo supere.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const T = r.pick([100, 250, 500, 1000, 2000]);
      const m = 938.272;
      const p = Math.sqrt((T + m) * (T + m) - m * m);
      return {
        enunciado: 'Un protón ($m_pc^2=938.27$ MeV) tiene energía cinética $T=' + T + '$ MeV. ¿Cuál es su momento en MeV/$c$?',
        respuesta: p,
        explicacion: '$E=T+m_pc^2=' + (T + m).toFixed(1) + '$ MeV y $pc=\\sqrt{E^2-m_p^2c^4}\\approx' + p.toFixed(1) + '$ MeV. Equivalentemente $pc=\\sqrt{T^2+2Tm_pc^2}$.'
      };
    },
    unidad: 'MeV/c', tolerancia: 0.005
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Un sistema formado por dos fotones que viajan en direcciones distintas tiene masa invariante distinta de cero.',
    correcta: true,
    explicacion: '$M^2c^4=2E_1E_2(1-\\cos\\theta_{12})\\gt0$ si $\\theta_{12}\\neq0$. La masa no es aditiva: es la energía total en el sistema centro de momento. Así se reconstruye un $\\pi^0\\to\\gamma\\gamma$.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: '¿Qué magnitudes son <strong>invariantes</strong> de Lorentz? Marca todas las correctas.',
    opciones: ['$p_\\mu p^\\mu$ de una partícula', '$s=(p_a+p_b)^2c^2$ de una colisión', 'La energía $E$ de una partícula', 'El producto $k_\\mu p^\\mu$ de un fotón y un electrón', 'La componente $p_x$ del momento', 'La fase $k_\\mu x^\\mu$ de una onda plana'],
    correctas: [0, 1, 3, 5],
    explicacion: 'Todo producto escalar de cuadrivectores es invariante: $p^2=m^2c^2$, $s$, $k\\cdot p$ y la fase $k\\cdot x$. La energía y las componentes del momento son componentes de un cuadrivector y cambian de un sistema a otro.'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const b = r.pick([0.2, 0.3, 0.5, 0.6, 0.8]);
      const acerca = r() < 0.5;
      const f = acerca ? Math.sqrt((1 + b) / (1 - b)) : Math.sqrt((1 - b) / (1 + b));
      return {
        enunciado: 'Una fuente se ' + (acerca ? 'acerca al' : 'aleja del') + ' observador en la línea de visión con $\\beta=' + b + '$. ¿Cuánto vale el cociente $f_{\\text{obs}}/f_0$?',
        respuesta: f,
        explicacion: (acerca ? 'Acercamiento: $\\sqrt{(1+\\beta)/(1-\\beta)}$' : 'Alejamiento: $\\sqrt{(1-\\beta)/(1+\\beta)}$') + '$\\approx' + f.toFixed(4) + '$. Se obtiene de $\\omega=\\omega_0/[\\gamma(1-\\beta\\cos\\theta)]$ con $\\theta=0$ o $\\pi$.'
      };
    },
    tolerancia: 0.003
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'Una fuente pasa a velocidad $\\beta c$ y la observamos perpendicularmente a su velocidad (en nuestro sistema, $\\theta=90^\\circ$). ¿Qué frecuencia medimos?',
    opciones: ['$f_0/\\gamma$: un corrimiento al rojo debido a la dilatación temporal', '$f_0$: no hay Doppler en dirección perpendicular', '$\\gamma f_0$: un corrimiento al azul', '$f_0(1-\\beta)$'],
    correcta: 0,
    explicacion: 'Con $\\cos\\theta=0$, $\\omega=\\omega_0/\\gamma$. El Doppler clásico daría $f_0$; el factor $1/\\gamma$ es la dilatación temporal del reloj de la fuente (efecto Doppler transversal, Ives y Stilwell, 1938).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const T = r.pick([1, 2, 5, 10, 20, 50]) * 1000;
      const m = 938.272;
      const s = Math.sqrt(2 * m * m + 2 * (T + m) * m) / 1000;
      return {
        enunciado: 'Un protón de energía cinética ' + (T / 1000) + ' GeV choca con un protón en reposo. ¿Cuál es la energía disponible $\\sqrt s$ en el centro de momento, en GeV? ($m_pc^2=0.938$ GeV.)',
        respuesta: s,
        explicacion: '$s=2m_p^2c^4+2E_am_pc^2$ con $E_a=T+m_pc^2$: $\\sqrt s\\approx' + s.toFixed(3) + '$ GeV. Con blanco fijo, $\\sqrt s$ crece solo como $\\sqrt{E_a}$.'
      };
    },
    unidad: 'GeV', tolerancia: 0.005
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'Con $m=c=1$, escribe la energía cinética $T$ de una partícula en función de su momento <code>p</code>.',
    respuesta: 'sqrt(p^2+1)-1', variables: ['p'], dominio: { p: [0, 4] },
    explicacion: '$T=E-mc^2=\\sqrt{p^2c^2+m^2c^4}-mc^2$, que con $m=c=1$ es $\\sqrt{p^2+1}-1$. Para $p\\ll1$, $T\\approx p^2/2$ (Newton); para $p\\gg1$, $T\\approx p$ (régimen ultrarrelativista).'
  },
  {
    tipo: 'numerica', dificultad: 2,
    generar: function (r) {
      const th = r.pick([30, 45, 60, 90, 120, 150, 180]);
      const d = 2.42631023867 * (1 - Math.cos(th * Math.PI / 180));
      return {
        enunciado: 'En una dispersión Compton sobre electrones libres, el fotón se desvía $' + th + '^\\circ$. ¿Cuánto aumenta su longitud de onda, en picómetros? ($h/m_ec=2.426$ pm.)',
        respuesta: d,
        explicacion: '$\\Delta\\lambda=\\frac{h}{m_ec}(1-\\cos\\theta)=2.426\\,(1-\\cos' + th + '^\\circ)\\approx' + d.toFixed(3) + '$ pm, independiente de la energía incidente.'
      };
    },
    unidad: 'pm', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En la desintegración de un pion en reposo, $\\pi^+\\to\\mu^++\\nu_\\mu$, ¿cómo es el espectro de energías del muón?',
    opciones: ['Una línea: el muón tiene siempre la misma energía', 'Continuo entre 0 y $m_\\pi c^2$', 'Continuo entre $m_\\mu c^2$ y $m_\\pi c^2$', 'Depende de la dirección de emisión'],
    correcta: 0,
    explicacion: 'En una desintegración a dos cuerpos en reposo, la conservación del cuadrimomento fija $E_1=(M^2+m_1^2-m_2^2)c^2/2M$. Un espectro continuo (como en la desintegración beta) indica tres o más cuerpos en el estado final.'
  },
  {
    tipo: 'numerica', dificultad: 3,
    generar: function (r) {
      const E = r.pick([50, 80, 100, 150, 200]);
      const th = r.pick([60, 75, 90, 120]);
      const M = Math.sqrt(2 * E * E * (1 - Math.cos(th * Math.PI / 180)));
      return {
        enunciado: 'Dos fotones de ' + E + ' MeV cada uno forman un ángulo de $' + th + '^\\circ$. ¿Cuál es la masa invariante del par, en MeV/$c^2$?',
        respuesta: M,
        explicacion: '$M^2c^4=2E_1E_2(1-\\cos\\theta_{12})$, luego $Mc^2=2E\\sin(\\theta_{12}/2)\\approx' + M.toFixed(2) + '$ MeV.'
      };
    },
    unidad: 'MeV/c²', tolerancia: 0.005
  },
  {
    tipo: 'opcion', dificultad: 3,
    enunciado: '¿Cuál es la energía cinética umbral para producir un antiprotón en $p+p\\to p+p+p+\\bar p$ con blanco fijo?',
    opciones: ['$6m_pc^2\\approx5.6$ GeV', '$2m_pc^2\\approx1.9$ GeV', '$4m_pc^2\\approx3.8$ GeV', '$7m_pc^2\\approx6.6$ GeV'],
    correcta: 0,
    explicacion: 'Con $\\sqrt s=4m_pc^2$ y $s=2m_p^2c^4+2E_am_pc^2$: $E_a=7m_pc^2$, luego $T=6m_pc^2$. $7m_pc^2$ es la energía total, no la cinética; $2m_pc^2$ olvida la conservación del momento.'
  }
]);
