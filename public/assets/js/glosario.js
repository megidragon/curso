/* glosario.js — Glosario emergente del curso.
 * Marca en cada clase la PRIMERA aparición de cada término y muestra su explicación
 * al pasar el cursor, al enfocarlo con el teclado o al tocarlo (móvil).
 * Formato de cada entrada: [variantes (minúsculas), definición en palabras sencillas, id de la clase donde se estudia]
 * Lo carga core.js automáticamente en las páginas de clase. */
(function () {
  'use strict';
  const G = [
    // --- Matemáticas básicas ---
    [['función', 'funciones'], 'Regla que a cada número de entrada le asigna un único número de salida. Ejemplo: f(x) = x² convierte el 3 en 9.', '0.3.4'],
    [['variable', 'variables'], 'Letra que representa un número que puede cambiar o que aún no conocemos (x, t, y…).', '0.2.1'],
    [['ecuación', 'ecuaciones'], 'Igualdad con una incógnita; resolverla es encontrar el valor que la hace cierta. Ejemplo: 2x + 1 = 7 se cumple con x = 3.', '0.2.4'],
    [['polinomio', 'polinomios'], 'Suma de términos formados por números y potencias enteras de la variable, como 3x² − 2x + 5.', '0.2.1'],
    [['exponente', 'exponentes'], 'El número pequeño de una potencia: indica cuántas veces se multiplica la base por sí misma. En 2³ = 8 el exponente es 3.', '0.1.3'],
    [['potencia', 'potencias'], 'Multiplicación repetida de un número por sí mismo: 5³ = 5·5·5 = 125.', '0.1.3'],
    [['notación científica'], 'Forma de escribir números muy grandes o muy pequeños como un número entre 1 y 10 por una potencia de 10: 0.00042 = 4.2×10⁻⁴.', '0.1.3'],
    [['proporcional', 'proporcionalidad'], 'Dos magnitudes son proporcionales si al duplicar una se duplica la otra (su cociente es constante).', '0.1.4'],
    [['gráfica', 'gráficas'], 'Dibujo de una función: cada punto (x, y) cumple y = f(x).', '0.3.4'],
    [['pendiente'], 'Lo que sube (o baja) una recta por cada unidad que avanzas hacia la derecha; mide la rapidez de cambio.', '0.5.1'],
    [['parábola'], 'Curva en forma de «U» que es la gráfica de una función de segundo grado como y = x².', '0.3.2'],
    [['logaritmo', 'logaritmos'], 'Responde a «¿a qué exponente hay que elevar la base para obtener este número?». log₁₀(1000) = 3 porque 10³ = 1000.', '0.4.2'],
    [['logaritmo natural'], 'Logaritmo en base e ≈ 2.718; se escribe ln x. Es la operación inversa de eˣ.', '0.4.2'],
    [['exponencial'], 'Función en la que la variable está en el exponente, como eˣ o 2ˣ. Crece (o decrece) multiplicándose por el mismo factor en cada paso igual.', '0.4.2'],
    [['radián', 'radianes'], 'Unidad de ángulo: el ángulo cuyo arco mide lo mismo que el radio. Una vuelta completa son 2π ≈ 6.28 radianes (= 360°).', '0.4.4'],
    [['seno', 'coseno'], 'Para un ángulo θ en un triángulo rectángulo, seno = cateto opuesto / hipotenusa y coseno = cateto contiguo / hipotenusa. En la circunferencia de radio 1 son la altura y la abscisa del punto.', '0.4.4'],
    [['trigonometría', 'trigonométricas', 'trigonométrica'], 'Parte de las matemáticas que relaciona ángulos y longitudes (seno, coseno, tangente) y describe todo lo que se repite periódicamente.', '0.4.4'],
    [['teorema de pitágoras'], 'En un triángulo rectángulo, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos: c² = a² + b².', '0.4.3'],
    [['límite', 'límites'], 'Valor al que se acerca una cantidad cuando algo crece sin parar o se aproxima a un punto, aunque nunca llegue a alcanzarlo.', '0.5.2'],
    [['derivada', 'derivadas'], 'Rapidez instantánea con que cambia una función: la pendiente de su gráfica en un punto. Si x(t) es la posición, su derivada es la velocidad.', '0.5.3'],
    [['integral', 'integrales'], 'Suma continua de infinitas partes pequeñas; geométricamente, el área bajo una curva. Es la operación inversa de derivar.', '0.5.4'],
    [['serie', 'series'], 'Suma con infinitos términos; su valor es el límite al que se acercan las sumas parciales.', '1.1.4'],
    [['ecuación diferencial', 'ecuaciones diferenciales'], 'Ecuación cuya incógnita es una función y que relaciona la función con sus derivadas. Describe cómo cambian las cosas con el tiempo o el espacio.', '1.5.1'],
    [['vector', 'vectores'], 'Magnitud con tamaño y dirección, que se dibuja como una flecha: velocidad, fuerza, desplazamiento.', '1.1.2'],
    [['matriz', 'matrices'], 'Tabla rectangular de números con reglas para sumarla y multiplicarla; describe transformaciones como giros o estiramientos.', '1.3.1'],
    [['número complejo', 'números complejos'], 'Número de la forma a + bi, con i² = −1. Se representa como un punto del plano y simplifica todo lo que oscila.', '1.1.3'],
    [['autovalor', 'autovalores'], 'Número λ tal que una matriz A, aplicada a cierto vector v, solo lo estira: Av = λv.', '1.3.3'],
    [['tensor', 'tensores'], 'Generalización de vectores y matrices: objeto con varios índices que se transforma de manera definida al cambiar de ejes.', '1.4.4'],
    [['gradiente'], 'Vector que apunta hacia donde una magnitud (temperatura, altura…) aumenta más deprisa; su tamaño es esa rapidez.', '1.4.1'],
    [['divergencia'], 'Mide cuánto «sale» un campo vectorial de cada punto (fuentes) o «entra» (sumideros).', '1.4.1'],
    [['rotacional'], 'Mide cuánto «gira» un campo vectorial alrededor de cada punto, como un remolino.', '1.4.1'],
    [['probabilidad'], 'Número entre 0 y 1 que mide lo esperable que es un suceso: 0 imposible, 1 seguro.', '1.7.1'],
    // --- Física básica ---
    [['masa'], 'Cantidad de materia de un cuerpo y su resistencia a cambiar de movimiento. Se mide en kilogramos (kg).', '2.1.1'],
    [['fuerza', 'fuerzas'], 'Empuje o tirón que cambia el movimiento de un cuerpo. Se mide en newtons (N); 1 N es más o menos el peso de una manzana pequeña.', '2.1.1'],
    [['velocidad'], 'Rapidez y dirección con que cambia la posición. Se mide en metros por segundo (m/s).', '0.5.1'],
    [['aceleración'], 'Rapidez con que cambia la velocidad. Se mide en m/s²; en la Tierra, la gravedad acelera los objetos que caen unos 9.8 m/s².', '2.1.1'],
    [['energía'], 'Capacidad de realizar trabajo o producir cambios (mover, calentar, iluminar). Se mide en julios (J).', '2.1.1'],
    [['energía cinética'], 'Energía que tiene un cuerpo por moverse: ½·m·v².', '2.1.1'],
    [['energía potencial'], 'Energía almacenada por la posición o configuración (un peso en lo alto, un muelle estirado).', '2.1.1'],
    [['trabajo'], 'Energía transferida por una fuerza al mover algo: fuerza × distancia recorrida en su dirección.', '1.2.2'],
    [['momento lineal', 'cantidad de movimiento'], 'Masa por velocidad (p = m·v). Se conserva en los choques si no hay fuerzas externas.', '2.1.1'],
    [['momento angular'], 'La «cantidad de giro» de un cuerpo; se conserva cuando no actúan pares externos (por eso una patinadora gira más rápido al recoger los brazos).', '2.1.2'],
    [['muelle', 'resorte'], 'Alambre enrollado que, al estirarlo o comprimirlo, empuja para volver a su longitud natural con una fuerza proporcional a la deformación.', '1.1.1'],
    [['oscilación', 'oscilaciones', 'oscilador'], 'Movimiento de ida y vuelta que se repite alrededor de una posición de equilibrio, como un péndulo o una masa en un muelle.', '1.1.1'],
    [['periodo'], 'Tiempo que tarda un movimiento repetitivo en completar un ciclo (una ida y vuelta).', '1.1.1'],
    [['frecuencia'], 'Número de ciclos por segundo; se mide en hercios (Hz). Es la inversa del periodo: f = 1/T.', '1.1.1'],
    [['onda', 'ondas'], 'Perturbación que viaja transportando energía sin transportar materia: el sonido, las olas, la luz.', '1.1.1'],
    [['longitud de onda'], 'Distancia entre dos crestas consecutivas de una onda.', '1.1.1'],
    [['amplitud'], 'Desplazamiento máximo respecto del equilibrio en una oscilación o una onda.', '1.1.1'],
    [['equilibrio'], 'Posición o estado en el que un sistema permanece si no se le perturba (las fuerzas se compensan).', '2.1.1'],
    [['rozamiento', 'fricción'], 'Fuerza que se opone al deslizamiento o al movimiento a través de un fluido y transforma energía en calor.', '2.1.1'],
    [['gravedad', 'gravitatoria', 'gravitación'], 'Atracción entre todas las masas. En la superficie terrestre hace caer los objetos con aceleración de unos 9.8 m/s².', '2.1.2'],
    [['órbita', 'órbitas'], 'Trayectoria de un cuerpo que gira alrededor de otro por la gravedad, como la Tierra alrededor del Sol.', '2.1.2'],
    [['presión'], 'Fuerza por unidad de superficie. Se mide en pascales (Pa); la atmósfera ejerce unos 101 325 Pa.', '4.1.1'],
    [['temperatura'], 'Medida de lo caliente que está algo; a nivel microscópico, de la energía media de agitación de sus partículas. Se mide en kelvin (K) o grados Celsius.', '4.1.1'],
    [['calor'], 'Energía que pasa de un cuerpo caliente a uno frío por su diferencia de temperatura.', '4.1.1'],
    [['entropía'], 'Medida del número de formas microscópicas compatibles con lo que vemos; en un sistema aislado nunca disminuye.', '4.1.1'],
    [['fluido', 'fluidos'], 'Sustancia que fluye y toma la forma del recipiente: líquidos y gases.', '2.4.4'],
    // --- Electricidad y magnetismo ---
    [['carga eléctrica', 'cargas eléctricas'], 'Propiedad de las partículas (positiva o negativa) que las hace atraerse o repelerse eléctricamente. Se mide en culombios (C); el electrón tiene −1.6×10⁻¹⁹ C.', '3.1.1'],
    [['electrón', 'electrones'], 'Partícula diminuta con carga negativa que forma la «nube» exterior de los átomos; su movimiento es la corriente en los cables.', '3.1.1'],
    [['protón', 'protones'], 'Partícula con carga positiva del núcleo atómico, unas 1836 veces más pesada que el electrón.', '7.3.1'],
    [['neutrón', 'neutrones'], 'Partícula sin carga del núcleo atómico, de masa parecida a la del protón.', '7.3.1'],
    [['átomo', 'átomos'], 'Unidad básica de la materia: un núcleo pequeñísimo con protones y neutrones rodeado de electrones.', '5.2.4'],
    [['núcleo atómico', 'núcleos'], 'Parte central del átomo, formada por protones y neutrones; concentra casi toda su masa.', '7.3.1'],
    [['radiactivo', 'radiactiva', 'radiactividad', 'desintegración'], 'Proceso por el que un núcleo inestable se transforma espontáneamente en otro, emitiendo radiación. Ocurre al azar, pero en promedio sigue una ley exponencial.', '7.3.2'],
    [['corriente eléctrica', 'corriente'], 'Flujo de carga eléctrica (en un cable, electrones en movimiento). Se mide en amperios (A).', '3.1.1'],
    [['voltaje', 'tensión eléctrica', 'diferencia de potencial'], 'El «empuje» eléctrico entre dos puntos, que hace circular la corriente; como la diferencia de altura que hace correr el agua. Se mide en voltios (V).', '3.1.1'],
    [['resistencia'], 'Componente (o propiedad de un material) que dificulta el paso de la corriente, como un tubo estrecho frena el agua. Se mide en ohmios (Ω); V = I·R.', '3.1.1'],
    [['condensador', 'condensadores', 'capacitor'], 'Pieza con dos láminas metálicas muy próximas y aisladas entre sí que almacena carga eléctrica: un pequeño depósito de electricidad que se llena (carga) y se vacía (descarga).', '3.1.4'],
    [['circuito', 'circuitos'], 'Camino cerrado de cables y componentes (pila, resistencias, condensadores…) por el que circula la corriente.', '1.1.3'],
    [['campo eléctrico'], 'La influencia que una carga crea a su alrededor y que empuja a otras cargas; se dibuja con flechas o líneas de campo.', '3.1.1'],
    [['campo magnético'], 'La influencia que crean los imanes y las corrientes, que desvía cargas en movimiento y orienta las brújulas. Se mide en teslas (T).', '3.1.1'],
    [['campo', 'campos'], 'Magnitud que tiene un valor en cada punto del espacio (temperatura, velocidad del viento, campo eléctrico…).', '1.4.1'],
    [['luz'], 'Onda electromagnética: oscilación de campos eléctrico y magnético que viaja a 300 000 km/s.', '3.3.1'],
    // --- Física moderna ---
    [['fotón', 'fotones'], 'Partícula (cuanto) de luz; su energía es E = h·f.', '5.1.1'],
    [['mecánica cuántica', 'cuántica', 'cuántico'], 'Teoría que describe la materia y la luz a escala atómica, donde la energía va en paquetes y los resultados son probabilísticos.', '5.1.1'],
    [['relatividad'], 'Teorías de Einstein: la especial (el tiempo y el espacio dependen del observador cuando hay velocidades cercanas a la de la luz) y la general (la gravedad como curvatura del espacio-tiempo).', '2.5.1'],
    [['espín'], 'Momento angular intrínseco de las partículas, como si giraran sobre sí mismas; para el electrón solo puede valer «arriba» o «abajo».', '5.3.1'],
    [['hamiltoniano'], 'Función (u operador en cuántica) que representa la energía total de un sistema y determina cómo evoluciona.', '2.3.1'],
    [['lagrangiano'], 'Energía cinética menos energía potencial; a partir de él se obtienen las ecuaciones del movimiento.', '2.2.2']
  ];

  const NORMALIZAR = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  const LETRA = /[a-z0-9áéíóúüñ]/i;

  function anotar() {
    const art = document.querySelector('article.leccion');
    const idActual = document.body.getAttribute('data-id');
    if (!art || !window.Curso) return;
    // entradas ordenadas por longitud de variante (las frases largas primero)
    const entradas = [];
    G.forEach(function (g, i) { g[0].forEach(function (v) { entradas.push({ v: v, n: NORMALIZAR(v), i: i }); }); });
    entradas.sort(function (a, b) { return b.v.length - a.v.length; });
    const usados = new Set();
    const walker = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        const p = n.parentElement;
        if (!p || p.closest('script,style,code,pre,a,h1,h2,h3,h4,.katex,.lab,.quiz,.glosa,.ec-clave,.caja-titulo,.ej-titulo,.ex-titulo,figcaption,.fig-pie,.migas,.chips,.etapas,.referencias,button,label,summary,.sin-math')) return NodeFilter.FILTER_REJECT;
        if (p.closest('.caja.nota') && p.closest('.caja.nota').querySelector('.caja-titulo') && /En pocas palabras/.test(p.closest('.caja.nota').querySelector('.caja-titulo').textContent)) return NodeFilter.FILTER_REJECT;
        return n.textContent.trim().length > 2 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodos = [];
    let n;
    while ((n = walker.nextNode())) nodos.push(n);
    nodos.forEach(function (nodo) {
      if (usados.size >= G.length) return;
      // solo texto fuera de fórmulas $…$ (antes del renderizado puede haber delimitadores)
      const texto = nodo.textContent;
      if (texto.indexOf('$') >= 0 || texto.indexOf('\\(') >= 0) return;
      const tn = NORMALIZAR(texto);
      for (let k = 0; k < entradas.length; k++) {
        const e = entradas[k];
        if (usados.has(e.i)) continue;
        if (G[e.i][2] === idActual) continue; // no se marca el término en la clase que lo enseña
        let pos = tn.indexOf(e.n);
        while (pos >= 0) {
          const antes = texto.charAt(pos - 1), despues = texto.charAt(pos + e.n.length);
          if ((!antes || !LETRA.test(antes)) && (!despues || !LETRA.test(despues))) break;
          pos = tn.indexOf(e.n, pos + 1);
        }
        if (pos < 0) continue;
        usados.add(e.i);
        const rango = document.createRange();
        rango.setStart(nodo, pos); rango.setEnd(nodo, pos + e.n.length);
        const span = document.createElement('span');
        span.className = 'glosa'; span.tabIndex = 0; span.setAttribute('data-g', e.i);
        rango.surroundContents(span);
        return; // un término por nodo de texto (el nodo ha cambiado)
      }
    });
    // ventana emergente
    const pop = document.createElement('div');
    pop.className = 'glosa-pop'; pop.setAttribute('role', 'tooltip');
    document.body.appendChild(pop);
    let actual = null;
    function mostrar(el) {
      const g = G[+el.getAttribute('data-g')];
      const sub = window.Curso.porId[g[2]];
      const listo = window.Curso.listos.has(g[2]);
      pop.innerHTML = '<strong>' + window.Curso.esc(g[0][0].charAt(0).toUpperCase() + g[0][0].slice(1)) + '.</strong> ' + window.Curso.esc(g[1]) +
        (sub ? '<br><span class="glosa-ir">Se estudia en ' + (listo ? '<a href="' + window.Curso.url(window.Curso.rutaSub(g[2])) + '">' : '') + g[2] + ' ' + window.Curso.esc(sub.obj.titulo) + (listo ? '</a>' : '') + '</span>' : '');
      const r = el.getBoundingClientRect();
      pop.style.display = 'block';
      const w = Math.min(340, window.innerWidth - 24);
      pop.style.width = w + 'px';
      let x = r.left + window.scrollX + r.width / 2 - w / 2;
      x = Math.max(12 + window.scrollX, Math.min(x, window.scrollX + window.innerWidth - w - 12));
      pop.style.left = x + 'px';
      pop.style.top = (r.bottom + window.scrollY + 8) + 'px';
      actual = el;
    }
    function ocultar() { pop.style.display = 'none'; actual = null; }
    art.addEventListener('mouseover', function (e) { const g = e.target.closest('.glosa'); if (g) mostrar(g); });
    art.addEventListener('mouseout', function (e) { const g = e.target.closest('.glosa'); if (g && !pop.contains(e.relatedTarget)) setTimeout(function () { if (!pop.matches(':hover')) ocultar(); }, 250); });
    art.addEventListener('focusin', function (e) { const g = e.target.closest('.glosa'); if (g) mostrar(g); });
    art.addEventListener('click', function (e) { const g = e.target.closest('.glosa'); if (g) { if (actual === g) ocultar(); else mostrar(g); } });
    pop.addEventListener('mouseleave', ocultar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') ocultar(); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.glosa') && !pop.contains(e.target)) ocultar(); });
  }

  window.Glosario = { terminos: G, anotar: anotar };
  let hecho = false;
  function una() { if (!hecho) { hecho = true; try { anotar(); } catch (e) { (window.__cursoErrores || []).push('Glosario: ' + e.message); } } }
  if (window.Curso) window.Curso.alCargar(function () {
    if (window.Curso.katexListo()) una(); else { window.Curso.on('math', una); setTimeout(una, 6000); }
  });
})();
