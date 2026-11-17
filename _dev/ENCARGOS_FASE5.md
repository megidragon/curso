# Encargos de la Fase 5 — Mecánica Cuántica

Convenios: ħ explícito; estados normalizados; polinomios de Hermite físicos; armónicos esféricos con fase de Condon-Shortley; transformada de Fourier según la guía (ψ̃(p) con factor 1/√(2πħ) si se usa la representación de momentos: dilo explícitamente). Simulaciones de la ecuación de Schrödinger con métodos unitarios (Crank-Nicolson o split-step con FFT) y comprobación de la norma en las lecturas.

## Módulo 5.1 — Postulados y Estructura Matemática
- **5.1.1** Crisis de la física clásica y los seis postulados. Labs: cuerpo negro (Rayleigh-Jeans vs Planck); efecto fotoeléctrico (V_frenado vs ν); doble rendija con partículas una a una (acumulación del patrón); medición proyectiva en un sistema de dos o tres niveles (probabilidades de Born y colapso).
- **5.1.2** Observables compatibles e incompatibles, conmutadores, incertidumbre generalizada. Labs: paquete gaussiano y su transformada (Δx·Δp ≥ ħ/2); medidas sucesivas de espín Sx, Sz (incompatibilidad); producto de incertidumbres para varios estados (Robertson-Schrödinger).
- **5.1.3** Evolución temporal: Schrödinger, Heisenberg, interacción. Labs: precesión de espín en campo magnético (imágenes de Schrödinger vs Heisenberg); oscilaciones de Rabi; teorema de Ehrenfest en un pozo anarmónico.
- **5.1.4** Entrelazamiento, EPR, Bell. Labs: correlaciones de pares singlete vs modelo de variables ocultas local (CHSH, 2√2); Monte Carlo de un experimento de Bell con ángulos ajustables; entropía de entrelazamiento de estados de dos qubits.

## Módulo 5.2 — Sistemas Exactamente Solubles (5 clases)
- **5.2.1** Partícula libre y paquetes de onda. Labs: evolución de un paquete gaussiano (ensanchamiento, velocidad de grupo vs fase); corriente de probabilidad; superposición de dos paquetes.
- **5.2.2** Pozos, barreras, efecto túnel. Labs: estados ligados del pozo finito (método gráfico y numérico); transmisión por una barrera vs energía (resonancias); paquete que atraviesa una barrera (split-step); doble pozo y desdoblamiento.
- **5.2.3** Oscilador armónico (analítico y algebraico). Labs: autofunciones y densidades vs límite clásico; estados coherentes; operadores escalera actuando sobre estados; estado comprimido.
- **5.2.4** Potenciales centrales e hidrógeno. Labs: funciones radiales y orbitales 3D (densidad); espectro y series (Lyman, Balmer…); potencial efectivo con barrera centrífuga; ⟨r⟩ y degeneración n².
- **5.2.5** Partícula cargada en campo EM: acoplamiento mínimo, gauge, Landau, Aharonov-Bohm. Labs: niveles de Landau y órbitas ciclotrón; degeneración por unidad de área; interferencia Aharonov-Bohm con flujo variable.

## Módulo 5.3 — Momento Angular, Espín y Métodos Aproximados
- **5.3.1** Álgebra del momento angular, espín ½, Pauli, espín-órbita. Labs: esfera de Bloch y rotaciones; Stern-Gerlach (aparatos en serie); multiplete de estructura fina por L·S.
- **5.3.2** Suma de momentos angulares, Clebsch-Gordan, partículas idénticas, Pauli. Labs: calculadora de coeficientes CG; singlete/triplete de dos espines; bosones vs fermiones en un pozo (densidad simétrica/antisimétrica, intercambio).
- **5.3.3** Perturbaciones estacionarias, variacional, WKB. Labs: oscilador anarmónico a 1.º y 2.º orden vs diagonalización exacta; método variacional con gaussiana para varios potenciales; WKB y cuantización de Bohr-Sommerfeld vs exacto; efecto Stark lineal (degenerado) en n=2.
- **5.3.4** Perturbaciones dependientes del tiempo, regla de oro, dispersión. Labs: transición en un sistema de dos niveles (sinc², regla de oro); dispersión por un pozo esférico (desfases, sección eficaz parcial, resonancias); aproximación de Born (Yukawa → Rutherford).

## Módulo 5.4 — Información Cuántica y Sistemas Abiertos (3 clases)
- **5.4.1** Qubits, esfera de Bloch, puertas y circuitos, no clonación. Labs: simulador de circuitos de 1–3 qubits (H, X, Z, S, T, CNOT) con amplitudes y probabilidades; esfera de Bloch con puertas; intento de clonación (por qué falla).
- **5.4.2** Teleportación, codificación superdensa, BB84, Deutsch-Jozsa, Grover. Labs: teleportación paso a paso; BB84 con espía (tasa de error); Grover con amplificación de amplitud animada.
- **5.4.3** Decoherencia, Lindblad, medida. Labs: decaimiento de coherencias en la esfera de Bloch (T1, T2); ecuación maestra de Lindblad integrada; gato de Schrödinger que se decohere con un entorno de N espines.
