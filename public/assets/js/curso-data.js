/* Estructura completa del curso (temario v2).
 * La genera y mantiene el coordinador del proyecto. Los autores de clases NO deben editarla.
 * - Ruta de cada clase:     fase{N}/{id con guiones}.html   (p. ej. fase1/1-1-1.html)
 * - Banco de preguntas:     assets/quiz/{id con guiones}.js
 * - "listos": ids de submódulos publicados (los demás aparecen como "en preparación").
 */
window.CURSO_DATA = {
  titulo: 'Física: de los fundamentos matemáticos a la física avanzada',
  tituloCorto: 'Curso de Física',
  id: 'fisica',            // id en el catálogo de cursos (assets/js/cursos.js)
  inicio: 'fisica.html',   // portada del curso
  version: '2.0',
  listos: ['0.1.1', '0.1.2', '0.1.3', '0.1.4', '0.2.1', '0.2.2', '0.2.3', '0.2.4', '0.3.1', '0.3.2', '0.3.3', '0.3.4', '0.4.1', '0.4.2', '0.4.3', '0.4.4', '0.5.1', '0.5.2', '0.5.3', '0.5.4', '1.1.1', '1.1.2', '1.1.3', '1.1.4', '1.2.1', '1.2.2', '1.2.3', '1.2.4', '1.3.1', '1.3.2', '1.3.3', '1.3.4', '1.4.1', '1.4.2', '1.4.3', '1.4.4', '1.5.1', '1.5.2', '1.5.3', '1.5.4', '1.6.1', '1.6.2', '1.6.3', '1.6.4', '1.7.1', '1.7.2', '1.7.3', '1.7.4', '1.8.1', '1.8.2', '1.8.3', '1.8.4', '2.1.1', '2.1.2', '2.1.3', '2.1.4', '2.2.1', '2.2.2', '2.2.3', '2.2.4', '2.3.1', '2.3.2', '2.3.3', '2.3.4', '2.4.1', '2.4.2', '2.4.3', '2.4.4', '2.4.5', '2.5.1', '2.5.2', '2.5.3', '3.1.1', '3.1.2', '3.1.3', '3.1.4', '3.1.5', '3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.3.5', '4.1.1', '4.1.2', '4.1.3', '4.1.4', '4.2.1', '4.2.2', '4.2.3', '4.2.4', '4.3.1', '4.3.2', '4.3.3', '4.3.4', '4.4.1', '4.4.2', '4.4.3', '5.1.1', '5.1.2', '5.1.3', '5.1.4', '5.2.1', '5.2.2', '5.2.3', '5.2.4', '5.2.5', '5.3.1', '5.3.2', '5.3.3', '5.3.4', '5.4.1', '5.4.2', '5.4.3', '6.1.1', '6.1.2', '6.1.3', '6.1.4', '6.2.1', '6.2.2', '6.2.3', '6.2.4', '6.3.1', '6.3.2', '6.3.3', '7.1.1', '7.1.2', '7.1.3', '7.1.4', '7.2.1', '7.2.2', '7.2.3', '7.2.4', '7.3.1', '7.3.2', '7.3.3', '7.3.4'],
  fases: [
    {
      n: 0, color: '#0891b2', nuevo: true,
      titulo: 'Matemáticas desde Cero',
      descripcion: 'Para empezar en blanco: aritmética, álgebra elemental (los temas del Álgebra de Baldor), ecuaciones y funciones, geometría, trigonometría y una primera introducción al cálculo. Prepara para la Fase 1.',
      modulos: [
        { id: '0.1', titulo: 'Aritmética y Números', submodulos: [
          { id: '0.1.1', titulo: 'Números y operaciones', descripcion: 'Números naturales, enteros y racionales en la recta numérica; operaciones, ley de los signos y jerarquía de operaciones.' },
          { id: '0.1.2', titulo: 'Divisibilidad, fracciones y decimales', descripcion: 'Divisibilidad, números primos, máximo común divisor y mínimo común múltiplo; fracciones y decimales.' },
          { id: '0.1.3', titulo: 'Potencias, raíces y notación científica', descripcion: 'Potencias y raíces con sus propiedades; notación científica y orden de magnitud.' },
          { id: '0.1.4', titulo: 'Proporciones, porcentajes y unidades', descripcion: 'Razones, proporciones, regla de tres, porcentajes; magnitudes, unidades del SI y conversión de unidades.' }
        ]},
        { id: '0.2', titulo: 'Álgebra Elemental', submodulos: [
          { id: '0.2.1', titulo: 'Lenguaje algebraico y polinomios', descripcion: 'Variables, expresiones, términos semejantes; suma, resta, multiplicación y división de polinomios.' },
          { id: '0.2.2', titulo: 'Productos notables y factorización', descripcion: 'Productos notables y factorización: factor común, diferencia de cuadrados y trinomios.' },
          { id: '0.2.3', titulo: 'Fracciones algebraicas y despejes', descripcion: 'Simplificación y operaciones con fracciones algebraicas; despeje de fórmulas.' },
          { id: '0.2.4', titulo: 'Ecuaciones de primer grado', descripcion: 'Ecuaciones de primer grado y problemas con enunciado.' }
        ]},
        { id: '0.3', titulo: 'Ecuaciones, Desigualdades y Funciones', submodulos: [
          { id: '0.3.1', titulo: 'Sistemas de ecuaciones lineales', descripcion: 'Sistemas de dos y tres ecuaciones lineales: sustitución, igualación, reducción e interpretación gráfica.' },
          { id: '0.3.2', titulo: 'Ecuaciones de segundo grado', descripcion: 'Fórmula general, discriminante y problemas.' },
          { id: '0.3.3', titulo: 'Desigualdades y valor absoluto', descripcion: 'Desigualdades, intervalos y valor absoluto.' },
          { id: '0.3.4', titulo: 'El concepto de función', descripcion: 'Dominio, recorrido y gráfica; funciones lineal y cuadrática, función inversa y composición.' }
        ]},
        { id: '0.4', titulo: 'Exponentes, Logaritmos, Geometría y Trigonometría', submodulos: [
          { id: '0.4.1', titulo: 'Exponentes y radicales', descripcion: 'Exponentes enteros y racionales, radicales y racionalización.' },
          { id: '0.4.2', titulo: 'Exponenciales y logaritmos', descripcion: 'Funciones exponenciales y logaritmos: definición, propiedades y ecuaciones sencillas.' },
          { id: '0.4.3', titulo: 'Geometría plana y del espacio', descripcion: 'Ángulos, triángulos, teorema de Pitágoras, semejanza, perímetros, áreas y volúmenes.' },
          { id: '0.4.4', titulo: 'Trigonometría básica', descripcion: 'Razones trigonométricas, radianes, circunferencia unidad, seno y coseno e identidades fundamentales.' }
        ]},
        { id: '0.5', titulo: 'Introducción al Cálculo', submodulos: [
          { id: '0.5.1', titulo: 'Rectas, pendiente y tasa de cambio', descripcion: 'Plano cartesiano, recta y pendiente como tasa de cambio; velocidad media.' },
          { id: '0.5.2', titulo: 'La idea de límite', descripcion: 'Aproximarse a un valor; límites sencillos y continuidad.' },
          { id: '0.5.3', titulo: 'La derivada', descripcion: 'Pendiente de la tangente y velocidad instantánea; reglas básicas de derivación y derivadas de las funciones elementales.' },
          { id: '0.5.4', titulo: 'La integral como área', descripcion: 'Área bajo la curva, antiderivadas elementales y regla de Barrow.' }
        ]}
      ]
    },
    {
      n: 1, color: '#4f46e5',
      titulo: 'Fundamentos Matemáticos Aplicados a la Física',
      descripcion: 'Del cálculo infinitesimal, la trigonometría analítica y el álgebra matricial a todas las herramientas matemáticas necesarias para modelar sistemas físicos continuos y discretos.',
      modulos: [
        { id: '1.1', titulo: 'Fundamentos Analíticos, Trigonométricos y Complejos', submodulos: [
          { id: '1.1.1', titulo: 'Funciones trascendentes y trigonometría', descripcion: 'Funciones trascendentes (exponenciales, logarítmicas, hiperbólicas) y trigonometría analítica aplicada a oscilaciones y ondas.' },
          { id: '1.1.2', titulo: 'Geometría analítica y vectores', descripcion: 'Geometría analítica en ℝ² y ℝ³: cónicas, cuádricas, vectores geométricos, producto escalar y producto vectorial.' },
          { id: '1.1.3', titulo: 'Números complejos y fasores', descripcion: 'Álgebra de números complejos: forma polar y exponencial (fórmula de Euler), fasores y raíces enésimas.' },
          { id: '1.1.4', titulo: 'Series de potencias y Taylor', descripcion: 'Series numéricas y de potencias: desarrollos de Taylor y Maclaurin para aproximaciones físicas en régimen lineal.' }
        ]},
        { id: '1.2', titulo: 'Cálculo Diferencial e Integral en Una y Varias Variables', submodulos: [
          { id: '1.2.1', titulo: 'Límites y derivadas', descripcion: 'Límites, continuidad y derivación en una variable: tasas de cambio instantáneas, optimización y regla de la cadena.' },
          { id: '1.2.2', titulo: 'Integración y aplicaciones', descripcion: 'Integración definida e indefinida: técnicas de integración, integrales impropias (integral gaussiana, función Gamma y aproximación de Stirling) y cálculo de trabajo, centros de masa y momentos.' },
          { id: '1.2.3', titulo: 'Cálculo diferencial multivariable', descripcion: 'Derivadas parciales, diferencial total, regla de la cadena multivariable y multiplicadores de Lagrange.' },
          { id: '1.2.4', titulo: 'Integrales múltiples y jacobianos', descripcion: 'Integrales múltiples (dobles y triples) y cambios de coordenadas mediante determinantes jacobianos.' }
        ]},
        { id: '1.3', titulo: 'Álgebra Lineal y Espacios de Hilbert', submodulos: [
          { id: '1.3.1', titulo: 'Sistemas lineales y espacios vectoriales', descripcion: 'Sistemas lineales, determinantes, espacios vectoriales abstractos, bases, dimensión y producto interno.' },
          { id: '1.3.2', titulo: 'Operadores lineales y matrices especiales', descripcion: 'Operadores lineales, matrices hermíticas, unitarias, ortogonales y normales.' },
          { id: '1.3.3', titulo: 'Autovalores y teorema espectral', descripcion: 'Problema de autovalores y autovectores; diagonalización y teorema espectral.' },
          { id: '1.3.4', titulo: 'Espacios de Hilbert y notación de Dirac', descripcion: 'Espacios de Hilbert de dimensión infinita, completitud y notación bra-ket de Dirac.' }
        ]},
        { id: '1.4', titulo: 'Cálculo Vectorial y Análisis Tensorial', submodulos: [
          { id: '1.4.1', titulo: 'Campos y operadores diferenciales', descripcion: 'Campos escalares y vectoriales; operadores diferenciales (∇, gradiente, divergencia, rotacional, laplaciano).' },
          { id: '1.4.2', titulo: 'Coordenadas curvilíneas', descripcion: 'Sistemas de coordenadas curvilíneas ortogonales (cilíndricas y esféricas) y factores de escala.' },
          { id: '1.4.3', titulo: 'Teoremas de Gauss, Stokes y Green', descripcion: 'Integrales de línea y de superficie; teoremas fundamentales de Gauss (divergencia), Stokes y Green; teorema de descomposición de Helmholtz.' },
          { id: '1.4.4', titulo: 'Introducción a los tensores', descripcion: 'Tensores cartesianos y generales: covarianza, contravarianza y convenio de suma de Einstein.' }
        ]},
        { id: '1.5', titulo: 'Ecuaciones Diferenciales y Funciones Especiales', submodulos: [
          { id: '1.5.1', titulo: 'EDO y teoría de Sturm-Liouville', descripcion: 'Ecuaciones diferenciales ordinarias de primer y segundo orden; sistemas lineales y teoría de Sturm-Liouville.' },
          { id: '1.5.2', titulo: 'Ecuaciones en derivadas parciales', descripcion: 'Ecuaciones en derivadas parciales: ondas, difusión (calor), Laplace y Poisson.' },
          { id: '1.5.3', titulo: 'Separación de variables', descripcion: 'Método de separación de variables y problemas de condiciones de contorno.' },
          { id: '1.5.4', titulo: 'Funciones especiales', descripcion: 'Polinomios ortogonales (Legendre, Hermite, Laguerre), funciones de Bessel y armónicos esféricos.' }
        ]},
        { id: '1.6', titulo: 'Variable Compleja y Análisis de Fourier', submodulos: [
          { id: '1.6.1', titulo: 'Funciones analíticas e integración de contorno', descripcion: 'Funciones analíticas, ecuaciones de Cauchy-Riemann e integración de contorno en el plano complejo.' },
          { id: '1.6.2', titulo: 'Series de Laurent y residuos', descripcion: 'Series de Laurent, singularidades aisladas y cálculo de integrales reales mediante el teorema de los residuos.' },
          { id: '1.6.3', titulo: 'Transformadas de Fourier y Laplace', descripcion: 'Series y transformadas de Fourier y Laplace; convolución y teorema de Parseval.' },
          { id: '1.6.4', titulo: 'Delta de Dirac y funciones de Green', descripcion: 'Teoría de distribuciones: delta de Dirac y método de funciones de Green para ecuaciones diferenciales.' }
        ]},
        { id: '1.7', titulo: 'Probabilidad, Estadística y Métodos Numéricos', nuevo: true, submodulos: [
          { id: '1.7.1', titulo: 'Probabilidad y distribuciones', descripcion: 'Probabilidad y variables aleatorias: distribuciones binomial, de Poisson y gaussiana; valor esperado, varianza, momentos y función característica.' },
          { id: '1.7.2', titulo: 'Teorema central del límite y caminatas aleatorias', descripcion: 'Ley de los grandes números, teorema central del límite y caminatas aleatorias: del movimiento microscópico a la ecuación de difusión.' },
          { id: '1.7.3', titulo: 'Análisis dimensional e incertidumbres', descripcion: 'Análisis dimensional (teorema Π de Buckingham), órdenes de magnitud, incertidumbre experimental, propagación de errores y ajuste por mínimos cuadrados.' },
          { id: '1.7.4', titulo: 'Métodos numéricos para la física', descripcion: 'Diferencias finitas, integradores de EDO (Euler, Runge-Kutta, Verlet simpléctico), estabilidad numérica y método de Monte Carlo.' }
        ]},
        { id: '1.8', titulo: 'Teoría de Grupos y Simetrías', nuevo: true, submodulos: [
          { id: '1.8.1', titulo: 'Grupos y simetrías discretas', descripcion: 'Grupos, subgrupos, clases de conjugación y homomorfismos; grupos finitos y simetrías discretas (paridad, inversión temporal, grupos puntuales).' },
          { id: '1.8.2', titulo: 'Representaciones de grupos', descripcion: 'Teoría de representaciones: representaciones irreducibles, lema de Schur, caracteres y descomposición del producto tensorial.' },
          { id: '1.8.3', titulo: 'Grupos y álgebras de Lie', descripcion: 'Grupos y álgebras de Lie: generadores, constantes de estructura y mapa exponencial; SO(2), SO(3) y SU(2).' },
          { id: '1.8.4', titulo: 'SU(3) y simetrías internas', descripcion: 'SU(3) y simetrías internas: pesos, multipletes, isospín y el modelo de quarks (vía óctuple).' }
        ]}
      ]
    },
    {
      n: 2, color: '#2563eb',
      titulo: 'Mecánica Clásica y Relatividad Especial',
      descripcion: 'Reformulación de la dinámica newtoniana mediante principios variacionales, geometría del espacio fase y leyes de conservación ligadas a simetrías; culmina con la relatividad especial.',
      modulos: [
        { id: '2.1', titulo: 'Dinámica Newtoniana, Fuerzas Centrales y Sistemas No Inerciales', nuevo: true, submodulos: [
          { id: '2.1.1', titulo: 'Leyes de Newton y teoremas de conservación', descripcion: 'Leyes de Newton, sistemas de partículas y teoremas de conservación (momento lineal, momento angular y energía); fuerzas conservativas y energía potencial.' },
          { id: '2.1.2', titulo: 'Fuerzas centrales y problema de Kepler', descripcion: 'Problema de dos cuerpos y fuerzas centrales: masa reducida, potencial efectivo, órbitas keplerianas, leyes de Kepler y vector de Laplace-Runge-Lenz.' },
          { id: '2.1.3', titulo: 'Dispersión clásica', descripcion: 'Dispersión clásica: parámetro de impacto, sección eficaz diferencial y total, y fórmula de Rutherford.' },
          { id: '2.1.4', titulo: 'Sistemas de referencia no inerciales', descripcion: 'Fuerzas ficticias, fuerza centrífuga, efecto Coriolis y péndulo de Foucault.' }
        ]},
        { id: '2.2', titulo: 'Mecánica Lagrangiana y Cálculo Variacional', submodulos: [
          { id: '2.2.1', titulo: 'Ligaduras y principio de d’Alembert', descripcion: 'Ligaduras holónomas y no holónomas, coordenadas generalizadas y principio de d’Alembert.' },
          { id: '2.2.2', titulo: 'Cálculo de variaciones y principio de Hamilton', descripcion: 'Cálculo de variaciones, funcional de acción y principio de Hamilton (mínima acción).' },
          { id: '2.2.3', titulo: 'Ecuaciones de Euler-Lagrange', descripcion: 'Ecuaciones de Euler-Lagrange y multiplicadores de Lagrange para fuerzas de ligadura.' },
          { id: '2.2.4', titulo: 'Teorema de Noether', descripcion: 'Teorema de Noether: relación exacta entre simetrías continuas y leyes de conservación.' }
        ]},
        { id: '2.3', titulo: 'Mecánica Hamiltoniana y Espacio Fase', submodulos: [
          { id: '2.3.1', titulo: 'Transformación de Legendre y hamiltoniano', descripcion: 'Transformación de Legendre, momentos conjugados y construcción del hamiltoniano.' },
          { id: '2.3.2', titulo: 'Ecuaciones de Hamilton y teorema de Liouville', descripcion: 'Ecuaciones canónicas de Hamilton, flujo en el espacio fase y teorema de Liouville.' },
          { id: '2.3.3', titulo: 'Corchetes de Poisson', descripcion: 'Corchetes de Poisson y su estructura algebraica como puente hacia la mecánica cuántica.' },
          { id: '2.3.4', titulo: 'Transformaciones canónicas y Hamilton-Jacobi', descripcion: 'Transformaciones canónicas, funciones generatrices y ecuación de Hamilton-Jacobi.' }
        ]},
        { id: '2.4', titulo: 'Oscilaciones, Cuerpo Rígido y Medios Continuos', submodulos: [
          { id: '2.4.1', titulo: 'Pequeñas oscilaciones y modos normales', descripcion: 'Teoría de pequeñas oscilaciones acopladas, modos normales y frecuencias propias.' },
          { id: '2.4.2', titulo: 'Dinámica del cuerpo rígido', descripcion: 'Cinemática y dinámica del cuerpo rígido: tensor de inercia, ángulos de Euler y ecuaciones de Euler.' },
          { id: '2.4.3', titulo: 'Caos determinista', descripcion: 'Introducción al caos determinista: atractores, exponentes de Lyapunov y mapas de Poincaré.' },
          { id: '2.4.4', titulo: 'Mecánica de fluidos', descripcion: 'Mecánica de fluidos: ecuación de continuidad, ecuaciones de Euler y ecuación de Navier-Stokes.' },
          { id: '2.4.5', titulo: 'Sistemas continuos y campos clásicos', descripcion: 'Del sistema discreto al continuo: densidad lagrangiana, cuerda vibrante, ecuaciones de campo clásicas y tensor energía-momento.', nuevo: true }
        ]},
        { id: '2.5', titulo: 'Relatividad Especial y Espacio de Minkowski', submodulos: [
          { id: '2.5.1', titulo: 'Postulados y transformaciones de Lorentz', descripcion: 'Postulados de Einstein, transformaciones de Lorentz y estructura causal del espacio-tiempo (relatividad de la simultaneidad, dilatación temporal y contracción de longitudes).' },
          { id: '2.5.2', titulo: 'Cuadrivectores y colisiones relativistas', descripcion: 'Álgebra de cuadrivectores: cuadrivelocidad, cuadrimomento, efecto Doppler relativista y cinemática de colisiones relativistas.' },
          { id: '2.5.3', titulo: 'Grupos de Lorentz y de Poincaré', descripcion: 'Grupo de Lorentz y grupo de Poincaré como simetrías fundamentales de la física.' }
        ]}
      ]
    },
    {
      n: 3, color: '#d97706',
      titulo: 'Electrodinámica y Teoría Clásica de Campos',
      descripcion: 'Los fenómenos eléctricos, magnéticos y ópticos como manifestaciones de un campo electromagnético dinámico gobernado por las ecuaciones de Maxwell.',
      modulos: [
        { id: '3.1', titulo: 'Electrostática y Magnetostática', submodulos: [
          { id: '3.1.1', titulo: 'Fundamentos de electrostática y magnetostática', descripcion: 'Ley de Coulomb, ley de Gauss, potencial electrostático y conductores; fuerza de Lorentz, ley de Biot-Savart y ley de Ampère.', nuevo: true },
          { id: '3.1.2', titulo: 'Problemas de contorno y método de imágenes', descripcion: 'Problemas de valor en la frontera para las ecuaciones de Laplace y Poisson; método de imágenes.' },
          { id: '3.1.3', titulo: 'Desarrollo multipolar', descripcion: 'Desarrollo multipolar del potencial electrostático (monopolo, dipolo, cuadrupolo).' },
          { id: '3.1.4', titulo: 'Campos en medios materiales', descripcion: 'Campos en medios dieléctricos y magnéticos: polarización, magnetización y vectores D y H.' },
          { id: '3.1.5', titulo: 'Potencial vector y libertad gauge', descripcion: 'Potencial vector magnético, libertad de gauge (calibre) y energía magnetostática.' }
        ]},
        { id: '3.2', titulo: 'Electrodinámica y Ecuaciones de Maxwell', submodulos: [
          { id: '3.2.1', titulo: 'Ley de Faraday y ecuaciones de Maxwell', descripcion: 'Ley de Faraday, corriente de desplazamiento y síntesis de las cuatro ecuaciones de Maxwell.' },
          { id: '3.2.2', titulo: 'Teorema de Poynting y tensor de Maxwell', descripcion: 'Leyes de conservación: teorema de Poynting, densidad de momento y tensor de tensiones de Maxwell.' },
          { id: '3.2.3', titulo: 'Potenciales retardados y calibres', descripcion: 'Potenciales retardados y calibres de Lorenz y de Coulomb.' },
          { id: '3.2.4', titulo: 'Formulación covariante del electromagnetismo', descripcion: 'Formulación covariante del electromagnetismo: tensor de campo F^{μν} y lagrangiano electromagnético.' }
        ]},
        { id: '3.3', titulo: 'Ondas Electromagnéticas y Radiación', submodulos: [
          { id: '3.3.1', titulo: 'Ondas planas, polarización y dispersión', descripcion: 'Propagación de ondas planas en el vacío, dieléctricos y conductores; polarización y dispersión.' },
          { id: '3.3.2', titulo: 'Fresnel, guías de onda y cavidades', descripcion: 'Reflexión, refracción (ecuaciones de Fresnel), guías de onda y cavidades resonantes.' },
          { id: '3.3.3', titulo: 'Radiación dipolar y fórmula de Larmor', descripcion: 'Radiación dipolar eléctrica y magnética; potencia radiada y fórmula de Larmor.' },
          { id: '3.3.4', titulo: 'Potenciales de Liénard-Wiechert', descripcion: 'Potenciales de Liénard-Wiechert para cargas puntuales en movimiento relativista arbitrario.' },
          { id: '3.3.5', titulo: 'Interferencia y difracción', descripcion: 'Óptica ondulatoria: principio de Huygens-Fresnel, interferencia, coherencia y difracción de Fraunhofer y de Fresnel.', nuevo: true }
        ]}
      ]
    },
    {
      n: 4, color: '#dc2626',
      titulo: 'Termodinámica y Mecánica Estadística',
      descripcion: 'Conexión probabilística entre la dinámica microscópica de sistemas con muchísimos grados de libertad y las leyes macroscópicas del equilibrio térmico, y extensión a los procesos fuera del equilibrio.',
      modulos: [
        { id: '4.1', titulo: 'Formalismo de la Termodinámica Clásica', submodulos: [
          { id: '4.1.1', titulo: 'Leyes de la termodinámica y entropía', descripcion: 'Leyes de la termodinámica, máquinas térmicas y ciclo de Carnot, entropía como función de estado y reversibilidad.' },
          { id: '4.1.2', titulo: 'Potenciales termodinámicos y relaciones de Maxwell', descripcion: 'Potenciales termodinámicos (U, H, F, G), transformaciones de Legendre y relaciones de Maxwell.' },
          { id: '4.1.3', titulo: 'Estabilidad y transiciones de fase', descripcion: 'Condiciones de estabilidad termodinámica, transiciones de fase y ecuación de Clausius-Clapeyron.' },
          { id: '4.1.4', titulo: 'Teoría cinética de los gases', descripcion: 'Distribución de velocidades de Maxwell-Boltzmann, presión cinética, camino libre medio y coeficientes de transporte.', nuevo: true }
        ]},
        { id: '4.2', titulo: 'Teoría de Ensembles Estadísticos', submodulos: [
          { id: '4.2.1', titulo: 'Ensemble microcanónico', descripcion: 'Postulado de equiprobabilidad a priori, entropía de Boltzmann y ensemble microcanónico.' },
          { id: '4.2.2', titulo: 'Ensemble canónico y función de partición', descripcion: 'Ensemble canónico, función de partición Z y conexión con la energía libre de Helmholtz.' },
          { id: '4.2.3', titulo: 'Ensemble gran canónico y fluctuaciones', descripcion: 'Ensemble gran canónico, potencial químico, fugacidad y teoría de fluctuaciones térmicas.' },
          { id: '4.2.4', titulo: 'Equipartición y paradoja de Gibbs', descripcion: 'Teorema de equipartición de la energía y paradoja de Gibbs.' }
        ]},
        { id: '4.3', titulo: 'Mecánica Estadística Cuántica y Fenómenos Críticos', submodulos: [
          { id: '4.3.1', titulo: 'Matriz densidad y estadísticas cuánticas', descripcion: 'Matriz densidad y distribuciones cuánticas: Maxwell-Boltzmann, Fermi-Dirac y Bose-Einstein.' },
          { id: '4.3.2', titulo: 'Gas ideal de Fermi', descripcion: 'Gas ideal de Fermi: energía de Fermi, degeneración electrónica en metales y estrellas enanas blancas.' },
          { id: '4.3.3', titulo: 'Gas de Bose, cuerpo negro y condensación', descripcion: 'Gas ideal de Bose: radiación de cuerpo negro (ley de Planck), fonones y condensación de Bose-Einstein.' },
          { id: '4.3.4', titulo: 'Modelo de Ising y fenómenos críticos', descripcion: 'Sistemas interactuantes: modelo de Ising, teoría de campo medio, exponentes críticos, universalidad e introducción al grupo de renormalización.' }
        ]},
        { id: '4.4', titulo: 'Física Estadística Fuera del Equilibrio', nuevo: true, submodulos: [
          { id: '4.4.1', titulo: 'Ecuación de Boltzmann y teorema H', descripcion: 'Ecuación de transporte de Boltzmann, teorema H y aproximación del tiempo de relajación.' },
          { id: '4.4.2', titulo: 'Movimiento browniano', descripcion: 'Movimiento browniano: ecuación de Langevin, relación de Einstein y ecuación de Fokker-Planck.' },
          { id: '4.4.3', titulo: 'Respuesta lineal y fluctuación-disipación', descripcion: 'Teoría de respuesta lineal: teorema de fluctuación-disipación, fórmulas de Green-Kubo y relaciones recíprocas de Onsager.' }
        ]}
      ]
    },
    {
      n: 5, color: '#7c3aed',
      titulo: 'Mecánica Cuántica',
      descripcion: 'Descripción fundamental de la materia y la radiación a escala atómica y subatómica mediante vectores de estado, operadores hermíticos y evolución unitaria.',
      modulos: [
        { id: '5.1', titulo: 'Postulados y Estructura Matemática', submodulos: [
          { id: '5.1.1', titulo: 'Crisis de la física clásica y postulados', descripcion: 'Crisis de la física clásica y los seis postulados fundamentales de la mecánica cuántica.' },
          { id: '5.1.2', titulo: 'Conmutadores e incertidumbre', descripcion: 'Observables compatibles e incompatibles, relaciones de conmutación y principio de incertidumbre generalizado.' },
          { id: '5.1.3', titulo: 'Evolución temporal y representaciones', descripcion: 'Evolución temporal: representaciones de Schrödinger, Heisenberg e interacción.' },
          { id: '5.1.4', titulo: 'Entrelazamiento, EPR y desigualdades de Bell', descripcion: 'Entrelazamiento cuántico, paradoja EPR y desigualdades de Bell.' }
        ]},
        { id: '5.2', titulo: 'Sistemas Exactamente Solubles en 1D y 3D', submodulos: [
          { id: '5.2.1', titulo: 'Partícula libre y paquetes de onda', descripcion: 'Partícula libre y paquetes de onda: relación de dispersión, velocidad de grupo, ensanchamiento del paquete y corriente de probabilidad.', nuevo: true },
          { id: '5.2.2', titulo: 'Pozos, barreras y efecto túnel', descripcion: 'Ecuación de Schrödinger independiente del tiempo: pozos de potencial, barreras y efecto túnel.' },
          { id: '5.2.3', titulo: 'Oscilador armónico cuántico', descripcion: 'Oscilador armónico cuántico: solución analítica y método algebraico de operadores escalera.' },
          { id: '5.2.4', titulo: 'Potenciales centrales y átomo de hidrógeno', descripcion: 'Potenciales centrales en 3D, ecuación radial y espectro completo del átomo de hidrógeno.' },
          { id: '5.2.5', titulo: 'Partícula cargada en un campo electromagnético', descripcion: 'Acoplamiento mínimo, invariancia gauge, niveles de Landau y efecto Aharonov-Bohm.', nuevo: true }
        ]},
        { id: '5.3', titulo: 'Momento Angular, Espín y Métodos Aproximados', submodulos: [
          { id: '5.3.1', titulo: 'Momento angular y espín', descripcion: 'Álgebra del momento angular, espín 1/2, matrices de Pauli y acoplamiento espín-órbita.' },
          { id: '5.3.2', titulo: 'Suma de momentos angulares y partículas idénticas', descripcion: 'Adición de momentos angulares y coeficientes de Clebsch-Gordan; partículas idénticas y principio de Pauli.' },
          { id: '5.3.3', titulo: 'Perturbaciones, método variacional y WKB', descripcion: 'Teoría de perturbaciones estacionarias (no degeneradas y degeneradas), método variacional y aproximación WKB.' },
          { id: '5.3.4', titulo: 'Perturbaciones dependientes del tiempo y dispersión', descripcion: 'Teoría de perturbaciones dependientes del tiempo, regla de oro de Fermi y teoría cuántica de la dispersión.' }
        ]},
        { id: '5.4', titulo: 'Información Cuántica y Sistemas Abiertos', nuevo: true, submodulos: [
          { id: '5.4.1', titulo: 'Qubits y circuitos cuánticos', descripcion: 'Qubits, esfera de Bloch, puertas y circuitos cuánticos; teorema de no clonación.' },
          { id: '5.4.2', titulo: 'Protocolos y algoritmos cuánticos', descripcion: 'Teleportación, codificación superdensa, criptografía BB84 y algoritmos de Deutsch-Jozsa y Grover.' },
          { id: '5.4.3', titulo: 'Decoherencia y sistemas abiertos', descripcion: 'Sistemas cuánticos abiertos: decoherencia, ecuación maestra de Lindblad y el problema de la medida.' }
        ]}
      ]
    },
    {
      n: 6, color: '#0d9488',
      titulo: 'Relatividad General y Teoría Cuántica de Campos',
      descripcion: 'La geometría dinámica del espacio-tiempo curvo y la descripción cuántica relativista de las partículas elementales y sus interacciones.',
      modulos: [
        { id: '6.1', titulo: 'Relatividad General y Gravitación', submodulos: [
          { id: '6.1.1', titulo: 'Principio de equivalencia y geometría riemanniana', descripcion: 'Principio de equivalencia y fundamentos de geometría riemanniana: variedades, métrica y geodésicas.' },
          { id: '6.1.2', titulo: 'Derivada covariante y curvatura', descripcion: 'Derivada covariante, símbolos de Christoffel, tensor de curvatura de Riemann e identidades de Bianchi.' },
          { id: '6.1.3', titulo: 'Ecuaciones de campo de Einstein', descripcion: 'Ecuaciones de campo de Einstein, tensor energía-momento y acción de Einstein-Hilbert.' },
          { id: '6.1.4', titulo: 'Agujeros negros, ondas gravitacionales y cosmología', descripcion: 'Soluciones exactas y aplicaciones: métrica de Schwarzschild, agujeros negros, ondas gravitacionales y cosmología FLRW.' }
        ]},
        { id: '6.2', titulo: 'Mecánica Cuántica Relativista y Teoría de Campos', submodulos: [
          { id: '6.2.1', titulo: 'Ecuaciones de Klein-Gordon y de Dirac', descripcion: 'Ecuación de Klein-Gordon para partículas escalares y ecuación de Dirac para fermiones con espín 1/2.' },
          { id: '6.2.2', titulo: 'Cuantización canónica de campos', descripcion: 'Cuantización canónica de campos libres (segunda cuantización), operadores de creación y aniquilación.' },
          { id: '6.2.3', titulo: 'Interacciones y diagramas de Feynman', descripcion: 'Campos en interacción, teoría de perturbaciones covariante y diagramas de Feynman.' },
          { id: '6.2.4', titulo: 'Teorías gauge: QED, QCD y Modelo Estándar', descripcion: 'Invariancia gauge abeliana y no abeliana (Yang-Mills): fundamentos de QED, QCD y el Modelo Estándar.' }
        ]},
        { id: '6.3', titulo: 'Ruptura de Simetría, Renormalización y Modelo Estándar', nuevo: true, submodulos: [
          { id: '6.3.1', titulo: 'Ruptura espontánea de simetría y mecanismo de Higgs', descripcion: 'Ruptura espontánea de simetría, teorema de Goldstone y mecanismo de Higgs.' },
          { id: '6.3.2', titulo: 'Teoría electrodébil', descripcion: 'Teoría de Glashow-Weinberg-Salam: SU(2)×U(1), bosones W y Z, ángulo de Weinberg y masas de los fermiones (acoplamientos de Yukawa).' },
          { id: '6.3.3', titulo: 'Renormalización y libertad asintótica', descripcion: 'Renormalización: divergencias, regularización, constantes de acoplamiento móviles, grupo de renormalización y libertad asintótica.' }
        ]}
      ]
    },
    {
      n: 7, color: '#16a34a', nuevo: true,
      titulo: 'Física de la Materia y de las Partículas',
      descripcion: 'Aplicación de la mecánica cuántica y la física estadística a átomos, moléculas, sólidos y núcleos, y conexión con la fenomenología experimental de las partículas elementales.',
      modulos: [
        { id: '7.1', titulo: 'Física Atómica y Molecular', submodulos: [
          { id: '7.1.1', titulo: 'Átomos multielectrónicos', descripcion: 'Aproximación de campo central, método de Hartree-Fock, reglas de Hund y tabla periódica.' },
          { id: '7.1.2', titulo: 'Estructura fina, efecto Zeeman y efecto Stark', descripcion: 'Estructura fina e hiperfina del hidrógeno; efectos Zeeman y Stark.' },
          { id: '7.1.3', titulo: 'Física molecular', descripcion: 'Aproximación de Born-Oppenheimer, enlace químico (ion H₂⁺, método LCAO) y espectros rotacionales y vibracionales.' },
          { id: '7.1.4', titulo: 'Interacción radiación-materia y láser', descripcion: 'Coeficientes de Einstein, reglas de selección, anchura de línea y principio de funcionamiento del láser.' }
        ]},
        { id: '7.2', titulo: 'Física del Estado Sólido', submodulos: [
          { id: '7.2.1', titulo: 'Redes cristalinas y difracción', descripcion: 'Redes cristalinas, red recíproca y difracción (ley de Bragg y condiciones de Laue).' },
          { id: '7.2.2', titulo: 'Teorema de Bloch y bandas de energía', descripcion: 'Teorema de Bloch y bandas de energía: modelos de electrones casi libres y de enlace fuerte; metales, aislantes y semiconductores.' },
          { id: '7.2.3', titulo: 'Fonones y calor específico', descripcion: 'Vibraciones de la red: fonones, relaciones de dispersión y modelos de Einstein y Debye del calor específico.' },
          { id: '7.2.4', titulo: 'Magnetismo y superconductividad', descripcion: 'Dia-, para- y ferromagnetismo; efecto Meissner, ecuaciones de London e introducción a la teoría BCS.' }
        ]},
        { id: '7.3', titulo: 'Física Nuclear y de Partículas', submodulos: [
          { id: '7.3.1', titulo: 'Estructura nuclear', descripcion: 'Propiedades del núcleo, energía de enlace, fórmula semiempírica de masas y modelo de capas.' },
          { id: '7.3.2', titulo: 'Radiactividad, fisión y fusión', descripcion: 'Desintegraciones α, β y γ, ley de decaimiento, fisión y fusión.' },
          { id: '7.3.3', titulo: 'Partículas elementales y simetrías', descripcion: 'Leptones, quarks y hadrones; números cuánticos, leyes de conservación y simetrías discretas C, P y T.' },
          { id: '7.3.4', titulo: 'Fenomenología del Modelo Estándar y más allá', descripcion: 'Experimentos clave, oscilaciones de neutrinos, materia oscura y problemas abiertos.' }
        ]}
      ]
    }
  ]
};
