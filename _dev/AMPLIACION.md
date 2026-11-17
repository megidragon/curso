# Encargo de ampliación de contexto (módulo a módulo)

Objetivo: que alguien que acaba de terminar la Fase 0 entienda cada clase sin lagunas. Aplica `_dev/REGLA_CONTEXTO.md` a las clases ya escritas del módulo que te toque.

**Modelo a imitar:** la sección «Planteamiento e intuición» y el comienzo de «2.1» de `public/fase1/1-1-1.html`. Ya están ampliadas: cajas «En pocas palabras» para el condensador, la resistencia y el muelle, y para el límite, la serie y la ecuación diferencial, con ejemplos numéricos.

Para cada clase del módulo:
1. Recorre el texto en orden y localiza cada **objeto físico** (aparato, partícula, fenómeno) y cada **herramienta matemática** (símbolo, operación, concepto) que se usa sin haberse explicado antes en esa clase o en clases anteriores.
2. Antes de su primer uso, añade una caja «En pocas palabras» o un párrafo con estos elementos:
   - qué es, en lenguaje sencillo;
   - un ejemplo concreto, numérico o cotidiano;
   - por qué importa aquí;
   - el enlace a la clase donde se estudia a fondo, si existe.
3. Desarrolla los pasos de las deducciones que se dan por obvios («es inmediato», «se ve que»…), sobre todo en la sección 2.
4. Explica el significado de cada símbolo nuevo la primera vez que aparece en una fórmula.
5. **No borres** contenido correcto ni reescribas lo que ya se entiende bien: añade y aclara. No toques los laboratorios ni los bancos de preguntas, salvo para corregir algo claramente erróneo.

Ahorro de tokens:
- Lee cada archivo una sola vez.
- Haz las ediciones con la herramienta Edit, sin reescribir el archivo entero.
- Sin búsquedas web ni capturas.
- Al final, una sola pasada de `node _dev/test/probar.mjs "<patrón del módulo>" --interactuar`, corrigiendo solo los ✘.
- Informe final de ≤ 60 palabras.
