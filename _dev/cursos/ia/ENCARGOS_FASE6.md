# Encargos de la Fase 6 del curso de IA

Cada autor escribe un módulo completo siguiendo `_dev/cursos/ia/GUIA_DE_AUTOR_IA.md`. El temario de cada clase está en `_dev/cursos/ia/TEMARIO_FASE_6.md`.

Notas comunes:
- La plantilla (`_dev/cursos/ia/plantilla/`) usa como ejemplo el id `ia-0.1.1`. Cópiala y cambia id, rutas (`public/ia/fase6/…`) y contenido.
- **Qué sabe el lector:** las Fases 0 a 3 (`public/ia/fase0/` a `fase3/`): Python y NumPy, probabilidad, entropía cruzada y softmax (ia-1.2.2, ia-1.2.3), perceptrón multicapa, retropropagación, optimizadores, normalización y calendarios de tasa (ia-2.3), PyTorch (ia-2.4), conexiones residuales (ia-3.1.3), redes recurrentes y LSTM (ia-3.2), el traductor de fechas codificador-decodificador (ia-3.2.4) y los *embeddings* y la similitud del coseno (ia-3.3.4, ia-0.2.1). Lo que uses de ahí, recuérdalo en una línea y enlaza la clase. Para saber cómo se explicó algo, busca con Grep en esa página; no la leas entera. Las fórmulas que ya tienen ficha en fases anteriores no se repiten (Grep de `ficha-formula` y del nombre en `public/ia/fase*/`).
- **Datos nuevos en `public/ia/datos/`** (carpeta de trabajo de los bloques):
  - `quijote.txt`: *El ingenioso hidalgo don Quijote de la Mancha*, texto del Proyecto Gutenberg (libro n.º 2000), sin la cabecera ni la licencia de Gutenberg; UTF-8, unos 2,1 millones de caracteres. Cita la página del libro en gutenberg.org y di que es de dominio público según la fuente.
  - `municipios.txt`: los 8 132 nombres de municipios de la «Relación de municipios y códigos por comunidades autónomas y provincias a 1 de enero de 2025» del INE, uno por línea, tal como los escribe el INE (incluye nombres dobles como `Agurain/Salvatierra` y artículos pospuestos como `Coruña, A`). Cita la página del INE y sus condiciones de reutilización. Cómo limpiarlos (minúsculas, partir los nombres dobles…) lo decides tú y lo explicas en la clase.
  - Usa una parte del *Quijote* cuando el texto entero no quepa en el tiempo, y dilo.
- **Única descarga permitida:** la codificación de `tiktoken` (`cl100k_base` ya está en caché; puedes usar también `o200k_base`) en ia-6.1.3, diciendo de qué modelos es según la documentación de tiktoken. No hay *embeddings* ni modelos ya entrenados que descargar: la «exploración de *embeddings* ya entrenados» de ia-6.1.4 se hace con los que entrena la propia clase. La biblioteca `tokenizers` (instalada) se usa entrenando un BPE propio sobre el texto, no descargando uno.
- **Entorno:** PyTorch 2.11 solo CPU, `tokenizers` 0.22, `tiktoken` 0.12. Semillas fijas (`torch.manual_seed`, `np.random.default_rng`, y el generador de PyTorch también al muestrear texto). Si una salida cambia entre dos ejecuciones de `--comprobar`, fija lo que falte o imprime menos decimales.
- **Tiempo:** cada clase entera se ejecuta en menos de 4 minutos en CPU. **El resultado real manda:** el texto que genere cada modelo se muestra tal como salga, y si el modelo de ia-6.2.2 o el GPT de ia-6.3.5 no llegan a escribir frases en ese tiempo, se enseña hasta dónde llegan y se explica qué haría falta. No hay pesos ya entrenados que ofrecer: no los menciones.
- Las cifras de modelos conocidos (parámetros de GPT-2, GPT-3…, tamaños de vocabulario, longitudes de contexto) solo de sus artículos o de su documentación oficial, abiertos. La historia (Shannon, Bengio 2003, word2vec, Bahdanau, «Attention Is All You Need») con fuentes abiertas, preferiblemente arXiv.
- Cada `.py` es independiente: no puede importar código de otra clase. Si una clase reutiliza el modelo de otra (el traductor de fechas de ia-3.2.4, el GPT que se construye a lo largo del módulo ia-6.3), copia en tu `.py` la versión compacta y dilo.
- Tres autores trabajan a la vez, uno por módulo. Toca solo los archivos de tus clases. Para enlazar una clase de otro módulo o de la Fase 7 usa su ruta (`6-3-4.html`, `../fase7/7-1-1.html`) aunque aún no exista. No ejecutes `publicar.mjs`.

## Módulo ia-6.1 · El texto como números (ia-6.1.1 a ia-6.1.4)

- **ia-6.1.1 e ia-6.1.2.** Nombres de `municipios.txt`. Los pueblos inventados que genere el modelo, tal como salgan; puedes comprobar en el código cuáles existen de verdad en la lista.
- **ia-6.1.3.** BPE desde cero sobre un fragmento del *Quijote*; comparación con un BPE entrenado con `tokenizers` sobre el mismo texto y con `tiktoken`. Lo de que a los LLM les cuesta contar letras o hacer aritmética, con fuente.
- **ia-6.1.4.** word2vec pequeño entrenado sobre el *Quijote* en el tiempo de la clase. Las analogías y vecinos que salgan son los reales: si «rey − hombre + mujer» no da «reina» con este texto, se enseña lo que da y se explica por qué (y la analogía famosa se cita de su artículo).

## Módulo ia-6.2 · Modelos de lenguaje neuronales y atención (ia-6.2.1 a ia-6.2.4)

- **ia-6.2.1.** Mismos nombres de municipios que ia-6.1.2; la comparación de perplejidad con el bigrama se calcula en tu propio `.py`.
- **ia-6.2.2.** LSTM de caracteres sobre el *Quijote* (o una parte), con las pasadas que quepan en el tiempo; textos a distintas temperaturas.
- **ia-6.2.3.** Copia el generador de fechas y el modelo de `public/ia/codigo/3-2-4.py` (compacto) y añade la atención. Los aciertos con y sin atención y los mapas son los reales.

## Módulo ia-6.3 · El Transformer y tu propio LM (ia-6.3.1 a ia-6.3.5)

- Los cinco `.py` construyen el mismo GPT: cada uno copia lo necesario de los anteriores, compacto, y lo dice.
- **ia-6.3.3.** Los parámetros de modelos conocidos, de sus artículos (por ejemplo, la tabla de tamaños de GPT-2 o GPT-3).
- **ia-6.3.4.** La pérdida inicial se compara con $\ln(\text{tamaño del vocabulario})$ calculado en el código.
- **ia-6.3.5.** Un modelo del tamaño que quepa en el tiempo (el temario sugiere un millón de parámetros: usa el que entrene en menos de 4 minutos y di cuántos tiene), sobre el *Quijote*. Muestras al principio, a mitad y al final, y con temperatura 0.2, 0.8 y 1.5, tal como salgan.
