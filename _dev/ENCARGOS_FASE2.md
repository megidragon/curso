# Encargos de la Fase 2 (para los agentes autores)

Cada encargo = un módulo completo (todas sus clases: página `public/fase2/X-Y-Z.html` + banco). Ideas de laboratorio orientativas; el autor puede mejorarlas. Simulaciones mecánicas con integradores adecuados (Verlet/simplécticos para sistemas conservativos, RK45 con control de error) y comprobación de la energía u otras cantidades conservadas en las lecturas.

## Módulo 2.1 — Dinámica Newtoniana, Fuerzas Centrales y Sistemas No Inerciales (esfuerzo alto)
- **2.1.1** Leyes de Newton, sistemas de partículas y teoremas de conservación; fuerzas conservativas y energía potencial. Labs: choques 1D/2D elásticos e inelásticos con vista en el sistema CM; diagrama de energía potencial con puntos de retorno; centro de masas de un proyectil que explota; trabajo dependiente del camino (fuerza no conservativa).
- **2.1.2** Problema de dos cuerpos y fuerzas centrales: masa reducida, potencial efectivo, órbitas keplerianas, leyes de Kepler, vector de Laplace-Runge-Lenz. Labs: simulador de órbitas (elipse/parábola/hipérbola según la energía); ley de las áreas animada; potencial efectivo con línea de energía; fuerzas 1/rⁿ y precesión (teorema de Bertrand); vector LRL conservado y su precesión con una perturbación; estrella binaria.
- **2.1.3** Dispersión clásica: parámetro de impacto, sección eficaz diferencial y total, fórmula de Rutherford. Labs: haz de trayectorias hiperbólicas; histograma de ángulos (Monte Carlo) frente a dσ/dΩ de Rutherford; esfera dura (dispersión isótropa); análogo del experimento de Geiger-Marsden.
- **2.1.4** Sistemas no inerciales: fuerzas ficticias, centrífuga, Coriolis, péndulo de Foucault. Labs: partícula libre vista desde un disco giratorio; péndulo de Foucault según la latitud; desviación de proyectiles y ciclones; superficie paraboloidal del agua en un cubo giratorio.

## Módulo 2.2 — Mecánica Lagrangiana y Cálculo Variacional (esfuerzo alto)
- **2.2.1** Ligaduras holónomas y no holónomas, coordenadas generalizadas, principio de d'Alembert. Labs: cuenta en un aro giratorio; desplazamientos virtuales en un péndulo; disco que rueda (ligadura no holónoma); máquina de Atwood.
- **2.2.2** Cálculo de variaciones, acción, principio de Hamilton. Labs: braquistócrona (carrera cicloide vs recta vs arco); acción de trayectorias de prueba en caída libre (mínimo en la real); geodésicas; película de jabón entre dos anillos (catenoide). La clase 1.1.1 promete que aquí se deduce la catenaria: cúmplelo.
- **2.2.3** Ecuaciones de Euler-Lagrange y multiplicadores para fuerzas de ligadura. Labs: péndulo doble (con control de energía); péndulo esférico; normal de una partícula que desliza sobre una esfera (cuándo se despega); péndulo elástico.
- **2.2.4** Teorema de Noether. Labs: detección de cantidades conservadas al romper simetrías (traslación, rotación, tiempo); momento canónico de una carga en campo magnético; simetría oculta del problema de Kepler (vector LRL).

## Módulo 2.3 — Mecánica Hamiltoniana y Espacio Fase (esfuerzo alto)
- **2.3.1** Transformación de Legendre, momentos conjugados, hamiltoniano. Labs: Legendre geométrica (rectas tangentes de una función convexa); H frente a L en varios sistemas; espacio fase del péndulo.
- **2.3.2** Ecuaciones de Hamilton, flujo en el espacio fase, teorema de Liouville. Labs: retrato de fase del péndulo con separatriz; área de una «mancha» de condiciones iniciales conservada (filamentación) frente a sistema amortiguado; integradores simplécticos vs no simplécticos.
- **2.3.3** Corchetes de Poisson; puente hacia la cuántica. Labs: corchetes calculados numéricamente; álgebra {Lx, Ly} = Lz; evolución temporal mediante corchetes.
- **2.3.4** Transformaciones canónicas, funciones generatrices, Hamilton-Jacobi. Labs: variables acción-ángulo del oscilador; transformación canónica que conserva el área; frentes de onda y rayos (analogía óptica); invariante adiabático (péndulo de longitud lentamente variable).

## Módulo 2.4 — Oscilaciones, Cuerpo Rígido y Medios Continuos (esfuerzo alto; 5 clases)
- **2.4.1** Pequeñas oscilaciones acopladas, modos normales. Labs: dos péndulos acoplados (transferencia de energía); cadena de N masas; modos de la molécula de CO₂; péndulo doble en pequeñas oscilaciones.
- **2.4.2** Cuerpo rígido: tensor de inercia, ángulos de Euler, ecuaciones de Euler. Labs: teorema de la raqueta (inestabilidad del eje intermedio); trompo libre simétrico (conos del cuerpo y del espacio); tensor de inercia y ejes principales de figuras; trompo pesado con nutación.
- **2.4.3** Caos determinista: atractores, exponentes de Lyapunov, mapas de Poincaré. Labs: mapa logístico y diagrama de bifurcación (constante de Feigenbaum); atractor de Lorenz en 3D con divergencia de trayectorias; sección de Poincaré del péndulo forzado amortiguado; sensibilidad del péndulo doble.
- **2.4.4** Fluidos: continuidad, Euler, Navier-Stokes. Labs: tubo de Venturi y Bernoulli; flujo potencial alrededor de un cilindro; perfil de Poiseuille y número de Reynolds; dinámica de vórtices puntuales.
- **2.4.5** Del discreto al continuo: densidad lagrangiana, cuerda vibrante, ecuaciones de campo, tensor energía-momento. Labs: límite continuo de una cadena (relación de dispersión); densidad y flujo de energía de una onda; reflexión y transmisión en una unión de cuerdas; cuerda sobre base elástica (dispersión tipo Klein-Gordon).

## Módulo 2.5 — Relatividad Especial y Espacio de Minkowski (esfuerzo extra alto)
- **2.5.1** Postulados, transformaciones de Lorentz, estructura causal; simultaneidad, dilatación y contracción. Labs: diagrama de Minkowski con deslizador de velocidad (ejes inclinados, líneas de simultaneidad, cono de luz); reloj de luz; paradoja de la pértiga y el granero; paradoja de los gemelos con tiempos propios.
- **2.5.2** Cuadrivectores, cuadrivelocidad, cuadrimomento, Doppler relativista, colisiones. Labs: composición de velocidades; Doppler en función del ángulo; energía umbral de producción de partículas (p. ej. antiprotón); dispersión Compton; calculadora de masa invariante.
- **2.5.3** Grupos de Lorentz y Poincaré. Labs: boosts como rotaciones hiperbólicas (suma de rapideces); rotación de Thomas-Wigner con boosts no colineales; conmutadores de los generadores; invariantes (masa y espín).

Convenio obligatorio: signatura (+,−,−,−), x^μ = (ct, x).
