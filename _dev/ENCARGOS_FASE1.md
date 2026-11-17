# Encargos de la Fase 1 (para los agentes autores)

Cada encargo = un módulo completo (todas sus clases: página + banco). Ideas de laboratorio orientativas; el autor puede mejorarlas.

## Módulo 1.3 — Álgebra Lineal y Espacios de Hilbert (esfuerzo alto)
- **1.3.1** Sistemas lineales, determinantes, espacios vectoriales abstractos, bases, dimensión y producto interno. Física: leyes de Kirchhoff como sistema lineal, equilibrio estático, funciones como vectores. Labs: sistemas 2×2/3×3 como rectas/planos que se cortan (solución única, infinitas, ninguna); determinante como factor de área/volumen con vectores arrastrables; Gram-Schmidt paso a paso; cambio de base y coordenadas.
- **1.3.2** Operadores lineales; matrices hermíticas, unitarias, ortogonales y normales. Física: rotaciones, observables cuánticos, evolución unitaria, cálculo de Jones (polarizadores y láminas). Labs: aplicaciones lineales 2×2 sobre figuras (rotación, reflexión, cizalla, proyección); conservación de norma por matrices unitarias en ℂ²; cálculo de Jones.
- **1.3.3** Autovalores y autovectores; diagonalización y teorema espectral. Física: ejes principales del tensor de inercia, modos normales (anticipa 2.4.1), estados estacionarios, medida cuántica. Labs: direcciones invariantes (vector que gira y su imagen), método de la potencia, dos masas acopladas con modos normales animados, formas cuadráticas y ejes principales.
- **1.3.4** Espacios de Hilbert de dimensión infinita, completitud y notación bra-ket. Física: base de Fourier, autofunciones del pozo infinito, desarrollo en bases ortonormales, Parseval, operadores como matrices, bases de posición y momento. Labs: aproximación de funciones en bases ortonormales (senos, Legendre) con barras de coeficientes y error L²; producto interno de funciones; proyecciones bra-ket.

## Módulo 1.4 — Cálculo Vectorial y Análisis Tensorial (esfuerzo alto)
- **1.4.1** Campos escalares y vectoriales; gradiente, divergencia, rotacional, laplaciano. Labs: mapa de calor + gradiente; campo con mapas de divergencia/rotacional, «rueda de paletas» y «caja de flujo»; laplaciano como diferencia con la media local.
- **1.4.2** Coordenadas curvilíneas ortogonales (cilíndricas y esféricas), factores de escala. Labs: superficies coordenadas y vectores unitarios locales en 3D; elemento de volumen; gradiente/laplaciano en esféricas comprobado numéricamente.
- **1.4.3** Integrales de línea y de superficie; teoremas de Gauss, Stokes y Green; descomposición de Helmholtz. Labs: trabajo a lo largo de caminos (conservativo o no); flujo por una curva cerrada vs integral de la divergencia; circulación vs integral del rotacional; flujo por una esfera en 3D.
- **1.4.4** Tensores cartesianos y generales; covarianza y contravarianza; convenio de Einstein. Física: tensor de inercia, de tensiones, métrico, Levi-Civita. Labs: transformación de un tensor simétrico al rotar ejes (elipse); coordenadas oblicuas con componentes covariantes y contravariantes; vector de tracción del tensor de tensiones sobre un plano.

## Módulo 1.5 — Ecuaciones Diferenciales y Funciones Especiales (esfuerzo alto)
- **1.5.1** EDO de primer y segundo orden; sistemas lineales; Sturm-Liouville. Labs: campo de pendientes con curvas solución; oscilador amortiguado y forzado con curva de resonancia; retratos de fase de sistemas lineales 2D clasificados por autovalores; método de disparo para autovalores de Sturm-Liouville.
- **1.5.2** EDP: ondas, difusión, Laplace y Poisson. Labs: ecuación de ondas 1D por diferencias finitas (cuerda pulsada, d'Alembert); difusión del calor en una barra (estabilidad del esquema explícito); relajación de Laplace 2D; Poisson con cargas.
- **1.5.3** Separación de variables y problemas de contorno. Labs: modos de la cuerda y serie de senos de la forma inicial; barra caliente con solución en serie vs tiempo; placa rectangular (Laplace) con serie.
- **1.5.4** Legendre, Hermite, Laguerre, Bessel y armónicos esféricos. Labs: familias de polinomios con verificación numérica de ortogonalidad; modos de un tambor circular (Bessel) animados; armónicos esféricos en 3D; desarrollo en serie de Legendre.

## Módulo 1.6 — Variable Compleja y Análisis de Fourier (esfuerzo alto)
- **1.6.1** Funciones analíticas, Cauchy-Riemann, integración de contorno. Labs: coloreado de dominio; deformación conforme de una cuadrícula; integral de contorno numérica alrededor de polos (contorno arrastrable).
- **1.6.2** Laurent, singularidades, residuos, integrales reales. Labs: teorema de los residuos con polos dentro/fuera; aproximaciones de Laurent en una corona; integrales reales con contorno semicircular.
- **1.6.3** Series y transformadas de Fourier y Laplace; convolución; Parseval. Labs: transformada de pulsos e incertidumbre Δx·Δk; convolución animada; respuesta de un circuito con Laplace (polos y ceros).
- **1.6.4** Delta de Dirac y funciones de Green. Labs: sucesiones que tienden a la delta (gaussiana, lorentziana, sinc); función de Green del oscilador forzado (respuesta al impulso y convolución); Green de Poisson.

## Módulo 1.7 — Probabilidad, Estadística y Métodos Numéricos (esfuerzo alto)
- **1.7.1** Variables aleatorias; binomial, Poisson, gaussiana; momentos; función característica. Labs: tablero de Galton; proceso de Poisson (cuentas radiactivas) vs distribución de Poisson; explorador de distribuciones con momentos.
- **1.7.2** Ley de los grandes números, TCL, caminatas aleatorias → difusión. Labs: convergencia de la media; TCL con sumas de variables uniformes/exponenciales; caminata 1D/2D con ⟨x²⟩ ∝ t; muchos caminantes → ecuación de difusión.
- **1.7.3** Análisis dimensional (Π de Buckingham), órdenes de magnitud, incertidumbres, propagación, mínimos cuadrados. Labs: análisis Π del péndulo; propagación lineal vs Monte Carlo; ajuste por mínimos cuadrados con puntos arrastrables, barras de error y χ²; estimación de Fermi.
- **1.7.4** Diferencias finitas, integradores (Euler, RK, Verlet), estabilidad, Monte Carlo. Labs: comparación de integradores en oscilador y órbita de Kepler (deriva de energía); error de la derivada numérica frente a h (log-log, redondeo); Monte Carlo para π con error ∝ 1/√N; región de estabilidad de Euler.

## Módulo 1.8 — Teoría de Grupos y Simetrías (esfuerzo extra alto)
- **1.8.1** Grupos, subgrupos, clases, homomorfismos; simetrías discretas (paridad, inversión temporal, grupos puntuales). Labs: grupo de simetría del triángulo/cuadrado (D3, D4) aplicando operaciones a una figura y tabla de Cayley; grupos puntuales de moléculas (H₂O C₂ᵥ, NH₃ C₃ᵥ) en 3D; paridad sobre vectores y pseudovectores.
- **1.8.2** Representaciones irreducibles, lema de Schur, caracteres, producto tensorial. Labs: tabla de caracteres de C₃ᵥ/D₃ con calculadora de descomposición; matrices de una representación actuando; clasificación de modos de vibración de una molécula triangular.
- **1.8.3** Grupos y álgebras de Lie; SO(2), SO(3), SU(2). Labs: rotación por el mapa exponencial; no conmutatividad de rotaciones; doble recubrimiento SU(2)→SO(3) (2π vs 4π); conmutador de rotaciones pequeñas.
- **1.8.4** SU(3): pesos, multipletes, isospín, modelo de quarks. Labs: diagramas de pesos (3, 3̄, 8, 10) con contenido de quarks; operadores escalera entre pesos; 3⊗3̄ = 8⊕1; verificación de conmutadores de las matrices de Gell-Mann.
