# Encargos de la Fase 0 — Matemáticas desde Cero

**Público:** una persona que empieza en blanco (sabe contar y poco más) y quiere llegar a entender la clase 1.1.1 (exponenciales, logaritmos, trigonometría, derivadas elementales). El propietario dijo que en 1.1.1 «todavía no entiende la mayoría de las cosas»: esta fase debe cerrar ese hueco.

## Reglas de estilo específicas (además de `_dev/GUIA_DE_AUTOR.md`)
- **Nada se da por sabido.** Cada símbolo, palabra técnica o convenio se explica la primera vez con palabras sencillas y un ejemplo numérico concreto antes de la forma general.
- **De lo concreto a lo abstracto:** primero números, después letras. Muchos pasos intermedios, ninguno «evidente».
- **Errores típicos** en cajas `cuidado` (p. ej. −3² ≠ 9, (a+b)² ≠ a²+b², dividir por cero, signos al despejar).
- Ejemplos cotidianos y de física sencilla (velocidad, dinero, recetas, mapas…), conectando con lo que vendrá en la Fase 1.
- Los temas de álgebra siguen el orden clásico del *Álgebra* de Aurelio Baldor (cítalo como lectura recomendada), pero **con explicaciones y ejemplos propios**: no copies texto ni ejercicios del libro.
- Al final de cada clase, una caja «Para seguir» que diga qué clase viene y para qué servirá lo aprendido.

## Estándar reducido (ahorro de tokens; el propietario revisará la exactitud después)
- Clases de **3 000–4 500 palabras**, estructura normal de la guía (las 6 etapas), **3 laboratorios** sencillos y muy visuales, **3 ejemplos resueltos**, **5 ejercicios** con comprobador, banco de **10 preguntas** (≥ 3 tipos, ≥ 2 aleatorias).
- Sin búsquedas web salvo que sean imprescindibles. Sin capturas de pantalla.
- Pruebas: una sola pasada `node _dev/test/probar.mjs "fase0/0-X-*.html" --interactuar`; corrige solo los ✘. Los avisos de «clase corta» son aceptables.
- Rutas: `public/fase0/0-X-Y.html` y `public/assets/quiz/0-X-Y.js`, con `../assets/...` y `data-root=".."`.

## Módulos
- **0.1 Aritmética y Números:** 0.1.1 números y operaciones (recta numérica, enteros, ley de signos, jerarquía de operaciones); 0.1.2 divisibilidad, primos, MCD/MCM, fracciones y decimales; 0.1.3 potencias, raíces, notación científica; 0.1.4 razones, proporciones, regla de tres, porcentajes, unidades SI y conversiones. Labs: recta numérica con saltos animados; fracciones como porciones de pizza/barra; potencias de 10 y escalas (del átomo al universo); conversor de unidades paso a paso.
- **0.2 Álgebra Elemental:** 0.2.1 lenguaje algebraico y polinomios; 0.2.2 productos notables y factorización (con modelos de áreas); 0.2.3 fracciones algebraicas y despejes; 0.2.4 ecuaciones de primer grado y problemas. Labs: balanza de ecuaciones; cuadrado de un binomio con áreas; evaluador de expresiones; despejes paso a paso.
- **0.3 Ecuaciones, Desigualdades y Funciones:** 0.3.1 sistemas lineales (gráfico y algebraico); 0.3.2 ecuación de segundo grado; 0.3.3 desigualdades, intervalos y valor absoluto; 0.3.4 concepto de función. Labs: dos rectas que se cortan; parábola con a, b, c y sus raíces; máquina de funciones (entrada → salida); composición e inversa.
- **0.4 Exponentes, Logaritmos, Geometría y Trigonometría:** 0.4.1 exponentes y radicales; 0.4.2 exponenciales y logaritmos (crecimiento, «¿a qué potencia?»); 0.4.3 geometría (ángulos, Pitágoras, semejanza, áreas, volúmenes); 0.4.4 trigonometría básica (razones, radianes, circunferencia unidad, seno y coseno). Labs: crecimiento exponencial vs lineal; logaritmo como inversa; Pitágoras con cuadrados; triángulo rectángulo arrastrable; punto girando en la circunferencia unidad.
- **0.5 Introducción al Cálculo:** 0.5.1 recta, pendiente y tasa de cambio; 0.5.2 idea de límite; 0.5.3 la derivada y sus reglas básicas (incluidas sen, cos, eˣ, ln x); 0.5.4 la integral como área y antiderivadas. Labs: pendiente con dos puntos arrastrables; acercarse a un valor (tabla y gráfica); secante → tangente; velocímetro (posición → velocidad); área bajo la curva con rectángulos.
