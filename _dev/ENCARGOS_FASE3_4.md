# Encargos de las Fases 3 y 4 (para los agentes autores)

Cada encargo = un módulo completo (página `public/faseN/X-Y-Z.html` + banco). Ideas de laboratorio orientativas. Electromagnetismo en **SI**; signatura (+,−,−,−) en lo covariante.

## Fase 3 — Electrodinámica y teoría clásica de campos

### Módulo 3.1 — Electrostática y Magnetostática (5 clases)
- **3.1.1** Coulomb, Gauss, potencial, conductores; fuerza de Lorentz, Biot-Savart, Ampère. Labs: cargas arrastrables con líneas de campo y equipotenciales; superficies gaussianas y flujo; campo de un hilo/espira/solenoide por Biot-Savart numérico; movimiento de una carga en E y B (ciclotrón, deriva E×B).
- **3.1.2** Problemas de contorno de Laplace/Poisson; método de imágenes. Labs: carga frente a plano conductor y esfera (imágenes) con carga inducida; relajación numérica en geometrías arbitrarias; unicidad; caja con tapa a potencial (series).
- **3.1.3** Desarrollo multipolar. Labs: distribución de cargas arrastrables y sus momentos (monopolo, dipolo, cuadrupolo) con el error de truncar; campo lejano de un dipolo; patrones de potencial por orden l.
- **3.1.4** Medios dieléctricos y magnéticos: P, M, D, H. Labs: condensador con dieléctrico (cargas ligadas); esfera dieléctrica en campo uniforme; condiciones de frontera (refracción de líneas de campo); histéresis de un ferromagneto (modelo simple).
- **3.1.5** Potencial vector, libertad gauge, energía magnetostática. Labs: A de un solenoide y de un hilo; transformaciones gauge que no cambian B; energía e inductancia de configuraciones; fuerza entre espiras.

### Módulo 3.2 — Electrodinámica y Ecuaciones de Maxwell
- **3.2.1** Faraday, corriente de desplazamiento, ecuaciones de Maxwell. Labs: imán que atraviesa una espira (fem); generador; condensador que se carga (desplazamiento); ecuaciones de Maxwell en forma integral sobre superficies interactivas.
- **3.2.2** Poynting, momento del campo, tensor de tensiones de Maxwell. Labs: flujo de energía en un hilo con corriente y en un condensador; presión de radiación (vela solar); tensor de Maxwell entre cargas.
- **3.2.3** Potenciales retardados, calibres de Lorenz y Coulomb. Labs: potencial retardado de una carga que oscila (cono de luz); comparación de calibres; propagación con velocidad finita.
- **3.2.4** Formulación covariante: F^{μν}, lagrangiano EM. Labs: transformación de E y B bajo boosts (invariantes E²−c²B², E·B); campo de una carga en movimiento; fuerza de Lorentz covariante.

### Módulo 3.3 — Ondas Electromagnéticas y Radiación (5 clases)
- **3.3.1** Ondas planas en vacío, dieléctricos y conductores; polarización y dispersión. Labs: onda EM 3D (E y B); elipse de polarización; profundidad de penetración; modelo de Lorentz de la dispersión (índice complejo).
- **3.3.2** Fresnel, guías de onda, cavidades. Labs: coeficientes de Fresnel y ángulo de Brewster, reflexión total; modos de una guía rectangular y frecuencia de corte; modos de una cavidad.
- **3.3.3** Radiación dipolar, Larmor. Labs: patrón de radiación del dipolo animado; potencia de Larmor; antena de media onda.
- **3.3.4** Potenciales de Liénard-Wiechert. Labs: campo de una carga que acelera/frena (bremsstrahlung, ondulación del campo); radiación sincrotrón (haz hacia delante); carga en movimiento uniforme (campo comprimido).
- **3.3.5** Óptica ondulatoria: Huygens-Fresnel, interferencia, coherencia, Fraunhofer y Fresnel. Labs: doble rendija y red de difracción; Fraunhofer de rendija y abertura circular (disco de Airy, criterio de Rayleigh); difracción de Fresnel y espiral de Cornu; coherencia (visibilidad de franjas).

## Fase 4 — Termodinámica y Mecánica Estadística (k_B explícito, β = 1/k_B T)

### Módulo 4.1 — Formalismo de la Termodinámica Clásica
- **4.1.1** Leyes, máquinas térmicas, Carnot, entropía, reversibilidad. Labs: ciclos en el diagrama PV (Carnot, Otto, Diesel, Stirling) con trabajo y rendimiento; diagrama TS; mezcla irreversible y producción de entropía.
- **4.1.2** Potenciales U, H, F, G; Legendre; relaciones de Maxwell. Labs: transformadas de Legendre gráficas; verificación numérica de relaciones de Maxwell (gas de van der Waals); coeficientes termodinámicos.
- **4.1.3** Estabilidad, transiciones de fase, Clausius-Clapeyron. Labs: isotermas de van der Waals y construcción de Maxwell; diagrama de fases del agua; curva de presión de vapor de Clausius-Clapeyron.
- **4.1.4** Teoría cinética: Maxwell-Boltzmann, presión, recorrido libre medio, transporte. Labs: gas de esferas duras en una caja (histograma de velocidades → MB); presión como impactos; recorrido libre medio; difusión/viscosidad.

### Módulo 4.2 — Teoría de Ensembles Estadísticos
- **4.2.1** Microcanónico, entropía de Boltzmann. Labs: sólido de Einstein (contar microestados, equilibrio térmico entre dos sólidos); entropía y temperatura de un sistema de dos niveles (temperaturas negativas).
- **4.2.2** Canónico, función de partición, F. Labs: sistema de niveles con Z(T), energía media y calor específico (anomalía de Schottky); muestreo de Boltzmann; paramagneto ideal (Brillouin).
- **4.2.3** Gran canónico, potencial químico, fluctuaciones. Labs: adsorción de Langmuir; fluctuaciones del número de partículas ∝ √N; potencial químico.
- **4.2.4** Equipartición, paradoja de Gibbs. Labs: calor específico de gases (congelación de grados de libertad); mezcla de gases idénticos vs distintos.

### Módulo 4.3 — Estadística Cuántica y Fenómenos Críticos
- **4.3.1** Matriz densidad; MB, FD, BE. Labs: comparación de las tres distribuciones; matriz densidad de un qubit (estados puros/mezcla); ocupaciones frente a T.
- **4.3.2** Gas de Fermi: energía de Fermi, metales, enanas blancas. Labs: esfera de Fermi y ocupación a T > 0; calor específico electrónico; relación masa-radio de enanas blancas y límite de Chandrasekhar.
- **4.3.3** Gas de Bose: Planck, fonones, condensación. Labs: espectro de cuerpo negro (Wien, Stefan-Boltzmann); calor específico de Debye; fracción condensada frente a T/T_c.
- **4.3.4** Ising, campo medio, exponentes críticos, universalidad, grupo de renormalización. Labs: Ising 2D con Metropolis (magnetización, susceptibilidad, T_c de Onsager); campo medio gráfico (autoconsistencia); bloques de espines (renormalización).

### Módulo 4.4 — Física Estadística Fuera del Equilibrio (3 clases)
- **4.4.1** Ecuación de Boltzmann, teorema H, tiempo de relajación. Labs: relajación de una distribución de velocidades por colisiones con H(t) decreciente; aproximación BGK.
- **4.4.2** Browniano: Langevin, Einstein, Fokker-Planck. Labs: trayectorias de Langevin; ⟨x²⟩ = 2Dt y relación de Einstein; evolución de la densidad de Fokker-Planck; partícula en un pozo (Kramers).
- **4.4.3** Respuesta lineal: fluctuación-disipación, Green-Kubo, Onsager. Labs: autocorrelación de velocidades y D por Green-Kubo; ruido de Johnson-Nyquist; respuesta de un oscilador browniano.
