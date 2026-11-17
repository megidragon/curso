/* Banco de preguntas — 2.4.1 Pequeñas oscilaciones acopladas y modos normales */
Quiz.registrar('2.4.1', [
  {
    tipo: 'opcion', dificultad: 1,
    enunciado: 'Linealizando alrededor de un equilibrio, $\\mathsf T\\ddot{\\boldsymbol\\eta}+\\mathsf V\\boldsymbol\\eta=0$. ¿Qué condición determina las frecuencias propias $\\omega$?',
    opciones: ['$\\det(\\mathsf V-\\omega^2\\mathsf T)=0$', '$\\det(\\mathsf V-\\omega\\mathsf T)=0$', '$\\det(\\mathsf T-\\omega^2\\mathsf V)=0$ con $\\omega$ en el numerador', '$\\operatorname{tr}(\\mathsf V)=\\omega^2\\operatorname{tr}(\\mathsf T)$'],
    correcta: 0,
    explicacion: 'Con $\\boldsymbol\\eta=\\mathbf a\\cos\\omega t$ queda $(\\mathsf V-\\omega^2\\mathsf T)\\mathbf a=0$, que solo tiene solución no nula si el determinante se anula. Aparece $\\omega^2$ (no $\\omega$) porque la ecuación es de segundo orden en el tiempo. La traza da solo la suma de los $\\omega_k^2$ (si $\\mathsf T\\propto\\mathsf 1$), no cada uno.'
  },
  {
    tipo: 'numerica', dificultad: 1, unidad: 'rad/s', tolerancia: 0.01,
    generar: function (r) {
      const m = r.pick([0.2, 0.25, 0.4, 0.5, 1.0]), k = r.pick([20, 30, 40, 50, 80]);
      const w = Math.sqrt(3 * k / m);
      return {
        enunciado: 'Dos masas $m=' + m + '$ kg entre dos paredes, unidas por tres muelles iguales de $k=' + k + '$ N/m (pared–muelle–masa–muelle–masa–muelle–pared). ¿Cuál es la frecuencia angular del modo en contrafase?',
        respuesta: w,
        explicacion: 'En contrafase ($x_2=-x_1$) el muelle central se estira $2x_1$: $m\\ddot x_1=-kx_1-2kx_1=-3kx_1$, luego $\\omega=\\sqrt{3k/m}=\\sqrt{' + (3 * k / m).toFixed(1) + '}\\approx' + w.toFixed(2) + '$ rad/s. El modo en fase tiene $\\sqrt{k/m}$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Dos vectores modales de frecuencias distintas son siempre ortogonales con el producto escalar euclídeo ordinario, $\\mathbf a_1\\cdot\\mathbf a_2=0$, aunque las masas sean distintas.',
    correcta: false,
    explicacion: 'Son ortogonales respecto de la matriz de masa: $\\mathbf a_1^{\\mathsf T}\\mathsf T\\mathbf a_2=0$. Solo si $\\mathsf T\\propto\\mathsf 1$ (masas iguales en coordenadas cartesianas) coincide con la ortogonalidad euclídea. Ejemplo: en el CO₂, $(1,0,-1)$ y $(1,-2m/M,1)$ son ortogonales con el peso $\\operatorname{diag}(m,M,m)$, y también euclídeamente por casualidad; pero en el péndulo doble los modos $(1,\\sqrt2)$ y $(1,-\\sqrt2)$ no son ortogonales euclídeamente ($1-2=-1$).'
  },
  {
    tipo: 'numerica', dificultad: 2, unidad: 's', tolerancia: 0.01,
    generar: function (r) {
      const f1 = r.pick([0.4, 0.5, 0.6, 0.8, 1.0]), df = r.pick([0.01, 0.02, 0.025, 0.04, 0.05]);
      const f2 = Math.round((f1 + df) * 1000) / 1000;
      const t = 1 / (2 * (f2 - f1));
      return {
        enunciado: 'Dos péndulos idénticos acoplados débilmente tienen modos de frecuencias $f_1=' + f1 + '$ Hz y $f_2=' + f2 + '$ Hz. Se aparta solo el primero y se suelta. ¿Cuánto tarda el primero en quedarse (momentáneamente) quieto con toda la energía en el segundo?',
        respuesta: t,
        explicacion: '$\\theta_1\\propto\\cos\\big(\\tfrac{\\omega_2-\\omega_1}{2}t\\big)\\cos\\bar\\omega t$: la envolvente se anula cuando $(\\omega_2-\\omega_1)t/2=\\pi/2$, es decir $t=\\pi/(\\omega_2-\\omega_1)=1/(2\\Delta f)=' + t.toFixed(2) + '$ s.'
      };
    }
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el modelo lineal O–C–O con dos muelles y movimiento solo a lo largo del eje, ¿cuántos modos tienen frecuencia cero y por qué?',
    opciones: ['Uno: la traslación rígida de toda la molécula a lo largo del eje', 'Ninguno: todos los modos estiran algún enlace', 'Dos: la traslación y la rotación', 'Tres: uno por átomo'],
    correcta: 0,
    explicacion: 'Con tres coordenadas longitudinales hay tres modos. Desplazar los tres átomos igual, $(1,1,1)$, no estira ningún muelle: $\\omega=0$, consecuencia de la invariancia por traslación. La rotación no aparece porque hemos restringido el movimiento al eje; en 3D la molécula lineal tiene $3\\cdot3-5=4$ modos vibracionales.'
  },
  {
    tipo: 'multiple', dificultad: 2,
    enunciado: 'Marca las afirmaciones correctas sobre las coordenadas normales $Q_k$ de un sistema lineal conservativo.',
    opciones: ['Cada $Q_k$ obedece $\\ddot Q_k+\\omega_k^2Q_k=0$, independientemente de las demás', 'La energía $\\tfrac12(\\dot Q_k^2+\\omega_k^2Q_k^2)$ de cada modo se conserva por separado', 'Si al principio solo está excitado un modo, con el tiempo la energía pasa a los demás', 'Toda solución es superposición de modos, cada uno con su amplitud y su fase'],
    correctas: [0, 1, 3],
    explicacion: 'En coordenadas normales el lagrangiano es una suma de osciladores desacoplados, así que no hay intercambio de energía entre modos (en la aproximación lineal). Los batidos entre péndulos son intercambio entre <em>péndulos</em>, no entre modos. Solo las no linealidades mezclan modos.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.005,
    generar: function (r) {
      const N = r.pick([3, 4, 5, 6, 7, 9]), n = r.int(1, N);
      const w = 2 * Math.sin(n * Math.PI / (2 * (N + 1)));
      return {
        enunciado: 'Una cadena de $N=' + N + '$ masas iguales con los extremos fijos tiene $\\omega_0=\\sqrt{k/m}$. Calcula $\\omega_n/\\omega_0$ para el modo $n=' + n + '$.',
        respuesta: w,
        explicacion: '$\\omega_n=2\\omega_0\\sin\\dfrac{n\\pi}{2(N+1)}=2\\sin\\dfrac{' + n + '\\pi}{' + (2 * (N + 1)) + '}\\,\\omega_0\\approx' + w.toFixed(4) + '\\,\\omega_0$. Siempre por debajo del corte $2\\omega_0$.'
      };
    }
  },
  {
    tipo: 'vf', dificultad: 1,
    enunciado: 'Si la ecuación secular da un $\\omega_k^2$ negativo, el equilibrio es inestable.',
    correcta: true,
    explicacion: 'Con $\\omega_k^2=-\\kappa^2$ la coordenada normal cumple $\\ddot Q_k=\\kappa^2Q_k$, cuyas soluciones contienen $\\e^{\\kappa t}$: cualquier perturbación con componente en ese modo crece exponencialmente. Equivale a que $\\mathsf V$ tenga un autovalor negativo (el potencial no es un mínimo).'
  },
  {
    tipo: 'expresion', dificultad: 2,
    enunciado: 'En el modelo O–C–O (masas $m$, $M$, $m$; muelles $k$), escribe la frecuencia del modo antisimétrico en función de <code>k</code>, <code>m</code> y <code>M</code>.',
    respuesta: 'sqrt(k/m*(1+2*m/M))', variables: ['k', 'm', 'M'], dominio: { k: [100, 2000], m: [1, 20], M: [1, 20] },
    explicacion: 'En el modo antisimétrico los O se mueven igual ($x_1=x_3$) y el C compensa para fijar el centro de masas: $x_2=-2mx_1/M$. Entonces $m\\ddot x_1=k(x_2-x_1)=-k(1+2m/M)x_1$, de donde $\\omega_a=\\sqrt{(k/m)(1+2m/M)}$, equivalente a $\\sqrt{k(1/m+2/M)}$.'
  },
  {
    tipo: 'opcion', dificultad: 2,
    enunciado: 'En el péndulo doble linealizado, ¿dónde aparece el acoplamiento entre $\\theta_1$ y $\\theta_2$?',
    opciones: ['En la matriz de masa $\\mathsf T$ (término $m_2l_1l_2\\dot\\theta_1\\dot\\theta_2$): acoplamiento inercial', 'En la matriz de rigidez $\\mathsf V$, como en los péndulos con muelle', 'En ambas por igual', 'En ninguna: los dos ángulos son independientes a primer orden'],
    correcta: 0,
    explicacion: 'Linealizando, $\\mathsf V=\\operatorname{diag}\\big((m_1+m_2)gl_1,\\ m_2gl_2\\big)$ es diagonal; el acoplamiento está en $T_{12}=m_2l_1l_2$, que procede de que la velocidad de la masa 2 depende de ambos ángulos.'
  },
  {
    tipo: 'numerica', dificultad: 3, tolerancia: 0.005,
    enunciado: 'Para un péndulo doble con $m_1=m_2$ y $l_1=l_2$, calcula el cociente $\\omega_+/\\omega_-$ entre las frecuencias de los dos modos.',
    respuesta: 2.41421,
    explicacion: '$\\omega_\\pm^2=(g/l)(2\\pm\\sqrt2)$, así que $\\omega_+/\\omega_-=\\sqrt{(2+\\sqrt2)/(2-\\sqrt2)}=\\sqrt{(2+\\sqrt2)^2/2}=(2+\\sqrt2)/\\sqrt2=1+\\sqrt2\\approx2.414$. Al ser irracional, el movimiento general nunca es exactamente periódico.'
  },
  {
    tipo: 'numerica', dificultad: 2, tolerancia: 0.001,
    enunciado: '¿Cuántos modos normales de vibración tiene una molécula de metano, CH₄ (5 átomos, no lineal)?',
    respuesta: 9,
    explicacion: '$3N=15$ grados de libertad menos 3 traslaciones y 3 rotaciones: $3N-6=9$ modos vibracionales (algunos degenerados por la simetría tetraédrica: solo hay 4 frecuencias distintas).'
  },
  {
    tipo: 'numerica', dificultad: 3, unidad: 'cm⁻¹', tolerancia: 0.005,
    generar: function (r) {
      const nu3 = r.pick([2349, 2330, 2360]), M = r.pick([12, 13]), mO = r.pick([16, 18]);
      const nu1 = nu3 / Math.sqrt(1 + 2 * mO / M);
      return {
        enunciado: 'En una molécula lineal simétrica O–C–O con masas $m_{\\rm O}=' + mO + '$ u y $m_{\\rm C}=' + M + '$ u, el modo antisimétrico está en $' + nu3 + '\\ \\mathrm{cm^{-1}}$. Según el modelo de dos muelles iguales, ¿dónde está el modo de tensión simétrico?',
        respuesta: nu1,
        explicacion: '$\\omega_a/\\omega_s=\\sqrt{1+2m/M}=\\sqrt{1+' + (2 * mO) + '/' + M + '}=' + Math.sqrt(1 + 2 * mO / M).toFixed(4) + '$, luego $\\tilde\\nu_s=' + nu3 + '/' + Math.sqrt(1 + 2 * mO / M).toFixed(4) + '\\approx' + nu1.toFixed(0) + '\\ \\mathrm{cm^{-1}}$. La constante $k$ no hace falta: se cancela en el cociente.'
      };
    }
  }
]);
