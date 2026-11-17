# Instrucciones para el revisor científico independiente

No eres el autor de lo que revisas: encuentra y corrige errores con ojo crítico. El presupuesto de uso es limitado: no leas enteras las librerías JS compartidas (`public/assets/js/*.js`); lee cada archivo revisado una sola vez si es posible.

Lee primero `_dev/GUIA_DE_AUTOR.md` (estándar, convenios y pruebas) y la entrada del módulo en `temario_integral_de_f_sica_avanzada.md`.

Para cada clase del módulo:
1. **Exactitud**: definiciones, teoremas, deducciones paso a paso, fórmulas (signos, factores de 2 y π, unidades, convenios del curso), ejemplos resueltos, ejercicios (incluido el `data-respuesta` de cada `.comprobar`) y preguntas del banco (respuesta correcta, distractores realmente incorrectos, explicación). Recalcula todos los números con Node.
2. **Laboratorios**: lee su código; comprueba que lo que se simula y lo que muestran las lecturas es correcto y que la guía «Qué observar» describe lo que de verdad ocurre.
3. **Datos empíricos e históricos**: verifica en la web (WebSearch/WebFetch, fuentes fiables: CODATA/NIST, PDG, artículos originales, libros de texto) lo que no sea de conocimiento seguro.
4. **Cobertura y pedagogía**: todo lo que pide el temario para el submódulo, sin saltos lógicos ni ambigüedades.
5. **Corrige directamente** los errores con ediciones mínimas y precisas (no reescribas el estilo). Si falta algo del temario, añádelo de forma breve.
6. Vuelve a pasar las pruebas hasta 0 problemas: `node _dev/test/probar.mjs "<patrón del módulo>" --interactuar` y con `--servidor`.

Solo puedes modificar las páginas y bancos del módulo que revisas.

Informe final (≤ 250 palabras): errores corregidos (clase · sección · antes → después), datos verificados con fuente, dudas sin resolver.
