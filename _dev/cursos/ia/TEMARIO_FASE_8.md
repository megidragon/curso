# Fase 8 · IA en el mundo real

**Objetivo de la fase:** pasar de los ejercicios a los proyectos. Qué hace falta para que un modelo funcione fuera del cuaderno, cómo saber qué hace por dentro, cómo falla, qué riesgos tiene y cómo usarlo con responsabilidad. La fase termina con un proyecto final elegido por el estudiante.

**Al terminar** el estudiante sabe preparar datos reales, organizar experimentos, poner un modelo en servicio, estimar costes, inspeccionar y atacar sus propios modelos, y ha completado y presentado un proyecto propio.

3 módulos · 11 clases. Requiere la Fase 2; el módulo ia-8.2 aprovecha más con las Fases 6 y 7.

---

## Módulo ia-8.1 · Ingeniería de un proyecto de IA

### ia-8.1.1 · Datos de verdad: recoger, limpiar y etiquetar
*En un proyecto real, la mayor parte del trabajo está en los datos.*
- **Se explica:** de dónde salen los datos y qué permisos hacen falta; los problemas habituales: duplicados, huecos, errores de etiquetado y clases desequilibradas; cómo etiquetar con criterios claros y medir el acuerdo entre personas; documentar un conjunto de datos; guardar versiones.
- **Ejemplos prácticos:** auditar un conjunto de datos «sucio» preparado para la clase y encontrar sus seis problemas; ver cómo mejora un modelo al corregir un 5 % de etiquetas erróneas.
- **Python:** limpieza con pandas; detección de duplicados y de posibles etiquetas erróneas usando las predicciones del propio modelo; remuestreo y pesos por clase para el desequilibrio.
- **Fórmulas con ficha:** [coeficiente kappa de Cohen](https://es.wikipedia.org/wiki/Coeficiente_kappa_de_Cohen).

### ia-8.1.2 · Experimentos ordenados y reproducibles
*Poder responder dentro de un mes a «¿cómo conseguí este resultado?».*
- **Se explica:** separar código, configuración y resultados; registrar cada experimento (parámetros, métricas y versión del código); comparar de forma justa: misma partición de datos y varias semillas; la media y la variabilidad de un resultado; no decidir mirando los datos de prueba.
- **Ejemplos prácticos:** dos modelos cuya diferencia desaparece al repetir con cinco semillas; reconstruir un resultado antiguo a partir de su registro.
- **Python:** archivo de configuración; registro de experimentos en una tabla; guion que repite un experimento con varias semillas y resume media y desviación.
- **Fórmulas con ficha:** [intervalo de confianza](https://es.wikipedia.org/wiki/Intervalo_de_confianza), [error estándar](https://es.wikipedia.org/wiki/Error_estándar).

### ia-8.1.3 · Poner un modelo en servicio
*Del cuaderno a algo que otras personas pueden usar.*
- **Se explica:** qué cambia entre entrenar y servir; exportar el modelo a un formato estándar; envolverlo en un servicio web; latencia y capacidad; agrupar peticiones; vigilar el modelo en uso: cuándo los datos reales dejan de parecerse a los de entrenamiento.
- **Ejemplos prácticos:** convertir el clasificador de prendas de la clase ia-2.4.4 en un servicio que recibe una imagen y devuelve la categoría; medir cuántas peticiones por segundo aguanta.
- **Python:** exportación a ONNX y comprobación de que da los mismos resultados; servicio mínimo con FastAPI; prueba de carga sencilla; detector simple de cambio en los datos de entrada.
- **Fórmulas con ficha:** ninguna. Para saber más: [ONNX (en)](https://en.wikipedia.org/wiki/Open_Neural_Network_Exchange), [deriva conceptual (en)](https://en.wikipedia.org/wiki/Concept_drift).

### ia-8.1.4 · Hardware y costes
*Cuánta máquina hace falta y cuánto cuesta.*
- **Se explica:** qué hacen la CPU, la GPU y la memoria en un entrenamiento; cuánta memoria ocupa un modelo y de qué depende; estimar el tiempo de un entrenamiento a partir de una prueba corta; ordenador propio frente a máquinas alquiladas; el coste por petición de un modelo en servicio; el consumo de energía.
- **Ejemplos prácticos:** decidir con números si un proyecto cabe en un portátil; calcular el coste de entrenar y de servir un modelo durante un mes.
- **Python:** medir memoria y tiempo por paso; extrapolar a un entrenamiento completo; hoja de cálculo de costes en un cuaderno.
- **Fórmulas con ficha:** ninguna nueva. Para saber más: [computación en la nube](https://es.wikipedia.org/wiki/Computación_en_la_nube).

---

## Módulo ia-8.2 · Interpretar, proteger y usar con responsabilidad

### ia-8.2.1 · Abrir la caja negra: interpretabilidad
*Intentar saber por qué el modelo ha respondido lo que ha respondido.*
- **Se explica:** por qué importa entender un modelo; la importancia de cada característica en modelos sencillos; los mapas de saliencia: qué píxeles influyeron más en la decisión; las sondas: comprobar si una capa «contiene» cierta información; mirar la atención y sus límites como explicación; la interpretabilidad mecanicista: buscar dentro de la red los circuitos que realizan un cálculo concreto.
- **Ejemplos prácticos:** descubrir que un clasificador de animales acierta mirando el fondo de la foto y no el animal; encontrar en el modelo de lenguaje propio una cabeza de atención con una función reconocible.
- **Python:** importancia por permutación; mapa de saliencia por gradientes; sonda lineal sobre las activaciones de una capa; inspección de las cabezas de atención del GPT propio.
- **Fórmulas con ficha:** [inteligencia artificial explicable](https://es.wikipedia.org/wiki/Inteligencia_artificial_explicable), [mapa de saliencia (en)](https://en.wikipedia.org/wiki/Saliency_map).

### ia-8.2.2 · Robustez y ataques
*Cómo se engaña a un modelo y cómo se defiende.*
- **Se explica:** los ejemplos adversarios: cambios invisibles en una imagen que hacen fallar al modelo; cómo se construyen usando el gradiente; el envenenamiento de los datos de entrenamiento; en los LLM, la inyección de instrucciones escondidas en los datos y los intentos de saltarse las normas del modelo; defensas y sus límites; por qué todo sistema debe suponer que su modelo puede ser engañado.
- **Ejemplos prácticos:** convertir un 7 en un «3» para el modelo sin que una persona note el cambio; un asistente que lee una página web con una instrucción oculta.
- **Python:** ataque por el signo del gradiente contra el clasificador propio y medida de la caída de acierto; entrenamiento con ejemplos adversarios; demostración controlada de inyección de instrucciones sobre el agente de la clase ia-7.2.5 y medidas de contención.
- **Fórmulas con ficha:** [aprendizaje automático adversario (en)](https://en.wikipedia.org/wiki/Adversarial_machine_learning), [inyección de instrucciones (en)](https://en.wikipedia.org/wiki/Prompt_injection).

### ia-8.2.3 · Sesgos, equidad y privacidad
*Un modelo aprende también los defectos de sus datos.*
- **Se explica:** de dónde vienen los sesgos (datos, etiquetas y objetivos); cómo medir si un modelo trata igual a distintos grupos, y por qué las distintas definiciones de equidad no se pueden cumplir todas a la vez; la memorización de datos personales; la idea de la privacidad diferencial; los derechos de autor de los datos de entrenamiento.
- **Ejemplos prácticos:** un modelo de concesión de créditos con la misma exactitud global y errores muy distintos por grupo; los sesgos de los *embeddings* de palabras de la clase ia-6.1.4.
- **Python:** métricas por grupo sobre un conjunto de datos público; efecto de reequilibrar los datos; prueba de memorización en el modelo de lenguaje propio.
- **Fórmulas con ficha:** [sesgo algorítmico](https://es.wikipedia.org/wiki/Sesgo_algorítmico), [privacidad diferencial (en)](https://en.wikipedia.org/wiki/Differential_privacy).

### ia-8.2.4 · Seguridad de la IA, alineamiento y marco legal
*Conseguir que un sistema haga lo que queremos, y no solo lo que le hemos pedido.*
- **Se explica:** el problema de especificar bien un objetivo, visto ya en las recompensas tramposas de las Fases 4 y 5; qué significa «alinear» un modelo con las intenciones humanas; cómo se evalúan los riesgos de un modelo antes de publicarlo; la supervisión humana de los agentes; las líneas generales de la regulación, con la ley europea de inteligencia artificial como ejemplo; una lista de comprobación para proyectos propios.
- **Ejemplos prácticos:** revisar los casos de «trampas» aparecidos en el curso (los coches que giran en círculos, la serpiente que no avanza) como problemas de especificación; clasificar tres aplicaciones según su nivel de riesgo.
- **Python:** conjunto de pruebas de comportamiento para el asistente de la clase ia-7.2.6: qué debe negarse a hacer y qué no, con informe de resultados.
- **Fórmulas con ficha:** ninguna. Para saber más: [alineación de la inteligencia artificial](https://es.wikipedia.org/wiki/Alineación_de_la_inteligencia_artificial), [seguridad de la inteligencia artificial](https://es.wikipedia.org/wiki/Seguridad_de_la_inteligencia_artificial), [Ley de Inteligencia Artificial de la UE](https://es.wikipedia.org/wiki/Ley_de_Inteligencia_Artificial).

---

## Módulo ia-8.3 · Proyecto final

El estudiante elige uno de tres itinerarios, o propone el suyo:

| Itinerario | Proyecto de ejemplo | Fases que aplica |
|---|---|---|
| **Lenguaje** | Un asistente especializado en un tema, con recuperación de documentos, una herramienta y evaluación propia; o un modelo de lenguaje pequeño entrenado para un estilo o un idioma concretos | 2, 6, 7, 8 |
| **Juegos y evolución** | Un agente para un juego elegido por el estudiante, comparando neuroevolución, aprendizaje por refuerzo y búsqueda | 2, 4, 5 |
| **Imagen y generación** | Un clasificador o detector con datos propios puesto en servicio; o un modelo generativo pequeño entrenado con un conjunto de imágenes propio | 2, 3, 8 |

### ia-8.3.1 · Proyecto final (I): elegir y diseñar
*Un buen proyecto empieza por una pregunta concreta y una forma de medir la respuesta.*
- **Se explica:** acotar el problema; definir la medida de éxito y la línea base antes de escribir el modelo; reunir y partir los datos; planificar por versiones, de la más simple a la más ambiciosa; prever los riesgos.
- **Ejemplos prácticos:** tres propuestas de proyecto demasiado ambiciosas, recortadas hasta ser realizables.
- **Python:** esqueleto del proyecto: estructura de carpetas, configuración, carga de datos, línea base y evaluación funcionando de extremo a extremo.
- **Fórmulas con ficha:** ninguna nueva.

### ia-8.3.2 · Proyecto final (II): construir y evaluar
*Mejorar por pasos, midiendo cada cambio.*
- **Se explica:** el ciclo de trabajo: una hipótesis, un cambio, una medida; el análisis de errores para decidir el siguiente paso; cuándo parar; aplicar las comprobaciones de robustez, sesgos y seguridad del módulo ia-8.2.
- **Ejemplos prácticos:** el cuaderno de laboratorio de un proyecto de ejemplo, con sus aciertos y sus callejones sin salida.
- **Python:** desarrollo del proyecto con el registro de experimentos de la clase ia-8.1.2; evaluación final sobre los datos de prueba.
- **Fórmulas con ficha:** ninguna nueva.

### ia-8.3.3 · Proyecto final (III): presentar y documentar
*Un resultado que no se puede explicar ni reproducir no sirve a nadie.*
- **Se explica:** contar el proyecto: problema, método, resultados, limitaciones y siguientes pasos; elegir las gráficas que de verdad sostienen las conclusiones; la ficha del modelo (para qué sirve, para qué no y cómo se evaluó); dejar el proyecto listo para que otra persona lo ejecute.
- **Ejemplos prácticos:** un informe de ejemplo comentado; lista de comprobación de reproducibilidad.
- **Python:** guion único que reproduce los resultados principales; plantilla de informe y de ficha del modelo.
- **Fórmulas con ficha:** ninguna nueva.
