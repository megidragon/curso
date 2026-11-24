# Encargos de la Fase 3 del curso de IA

Cada autor escribe un módulo completo siguiendo `_dev/cursos/ia/GUIA_DE_AUTOR_IA.md`. El temario de cada clase está en `_dev/cursos/ia/TEMARIO_FASE_3.md`.

Notas comunes:
- La plantilla (`_dev/cursos/ia/plantilla/`) usa como ejemplo el id `ia-0.1.1`. Cópiala y cambia id, rutas (`public/ia/fase3/…`) y contenido.
- **Las Fases 0, 1 y 2 ya están escritas** (`public/ia/fase0/` a `fase2/`). El lector sabe qué es un perceptrón multicapa, la retropropagación, los optimizadores (SGD, momento, Adam), inicialización, *dropout*, normalización por lotes, y maneja PyTorch: tensores, `autograd`, `nn.Module`, `DataLoader`, el bucle de entrenamiento (ia-2.4.2) y guardar modelos (ia-2.4.3). Recuérdalo en una línea y enlaza (`../fase2/2-4-2.html`). Para saber cómo se explicó algo, busca con Grep en esa página; no la leas entera. Las fórmulas que ya tienen ficha en fases anteriores no se repiten (búscalas con Grep de `ficha-formula` y del nombre en `public/ia/fase*/`).
- **Entorno:** PyTorch 2.11 y torchvision 0.26 (solo CPU, sin GPU), networkx 3.5, scikit-image 0.25. Semillas fijas (`torch.manual_seed`). Si una salida cambia entre dos ejecuciones de `--comprobar`, imprime menos decimales.
- **Tiempo:** cada clase entera se ejecuta en menos de 4 minutos en CPU. Eso obliga a redes y datos pequeños y a pocas épocas. **El resultado real manda:** si una red no llega a lo que sugiere el temario, se muestra lo que da y se explica qué haría falta (más datos, más épocas, una GPU), citando de una fuente las cifras de los modelos grandes. Nada de resultados «esperados» escritos a mano.
- **Datos en `public/ia/datos/`** (carpeta de trabajo de los bloques), todos con claves `x_entreno`, `y_entreno`, `x_prueba`, `y_prueba`, `uint8`:
  - `mnist.npz` y `fashion.npz`: subconjuntos equilibrados de 20 000 + 4 000 imágenes de 28×28.
  - `cifar10.npz`: subconjunto equilibrado de CIFAR-10, 5 000 + 1 000 imágenes de 32×32×3 (500 y 100 por clase). Nombres de las clases, en orden: airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck.
  - `load_digits()` de scikit-learn (8×8) sirve cuando 28×28 no quepa en el tiempo.
  - Di siempre que son subconjuntos y cita la fuente original, autoría y licencia tal como las encuentres.
  - Imágenes sueltas: `skimage.data.astronaut()`, `cat()`, `coffee()`, `camera()` y `sklearn.datasets.load_sample_image`, que vienen incluidas; cita su origen según la documentación.
- **Única descarga permitida:** los pesos preentrenados de `torchvision.models` en las clases que el encargo señala (se guardan en la caché de PyTorch; ResNet-18 ya está en caché). Elige modelos pequeños (decenas de MB). Di en la clase que la primera ejecución descarga los pesos y cuánto ocupan.
- **Código que no se puede ejecutar aquí** (necesita GPU o modelos de varios GB): va fuera de `.bloque-py`, en `<pre class="codigo"><code>…</code></pre>`, precedido de un aviso visible «Este código no se ha ejecutado para esta clase» y tomado de la documentación oficial que se cita. Sin salidas ni galerías inventadas.
- Cinco autores trabajan a la vez, uno por módulo. Toca solo los archivos de tus clases. Para enlazar una clase de otro módulo de esta fase usa su ruta (`3-1-2.html`) aunque aún no exista. No ejecutes `publicar.mjs`.

## Módulo ia-3.1 · Redes convolucionales (ia-3.1.1 a ia-3.1.5)

- **ia-3.1.2.** Dígitos con `mnist.npz`; color con `cifar10.npz`. Compara parámetros y acierto con un perceptrón multicapa entrenado en el mismo bloque, no con cifras de otra clase.
- **ia-3.1.3.** La comparación «plana frente a residual» tiene que caber en CPU: reduce profundidad, anchura o datos y dilo. Las cifras de VGG y ResNet (capas, parámetros, error en ImageNet) salen de sus artículos.
- **ia-3.1.4.** Pesos permitidos: `resnet18`. Las dos categorías son dos clases de `cifar10.npz` (por ejemplo, gatos y perros), con un centenar de imágenes por clase, ampliadas al tamaño que pide la red. Extraer las características una vez y entrenar la última capa es rápido; el ajuste fino de toda la red, solo unos pocos pasos.
- **ia-3.1.5.** Pesos permitidos: un detector y un segmentador pequeños de `torchvision` (por ejemplo `ssdlite320_mobilenet_v3_large` o `fasterrcnn_mobilenet_v3_large_320_fpn`, y `lraspp_mobilenet_v3_large` o `deeplabv3_mobilenet_v3_large`). Imagen: `skimage.data.astronaut()` u otra incluida. Se muestra lo que el modelo detecte de verdad.

## Módulo ia-3.2 · Redes recurrentes (ia-3.2.1 a ia-3.2.4)

- Las series (onda, temperaturas) son datos generados con semilla; dilo. No hay descargas.
- **ia-3.2.4.** Las fechas se generan en la clase. Vocabulario y tamaños pequeños; el porcentaje de aciertos es el real.

## Módulo ia-3.3 · Autocodificadores y representaciones (ia-3.3.1 a ia-3.3.4)

- Dígitos de `mnist.npz` (usa una parte si hace falta).
- **ia-3.3.4.** Pesos permitidos: `resnet18` como extractor de *embeddings*, sobre imágenes de `cifar10.npz`. El entrenamiento contrastivo es pequeño y su resultado, el real.

## Módulo ia-3.4 · Modelos generativos de imágenes (ia-3.4.1 a ia-3.4.4)

- Los artículos originales (GAN, DDPM, difusión latente, guía sin clasificador) se citan desde arXiv.
- **ia-3.4.1 e ia-3.4.3.** La parte en 2D es la central. La parte de dígitos usa una red pequeña y, si hace falta, `load_digits()` de 8×8 o MNIST reducido; las muestras generadas se enseñan tal como salgan. No hay «pesos ya entrenados» que ofrecer: no los menciones.
- **ia-3.4.4.** No se puede ejecutar un modelo de texto a imagen aquí. La parte ejecutable es la **guía sin clasificador en 2D**: un modelo de difusión condicionado por la clase (por ejemplo, dos o tres grupos de puntos) donde se ve el efecto de la fuerza de guía, de la semilla y del número de pasos. El uso de un modelo abierto real va como código no ejecutado (ver nota común), sin galería.

## Módulo ia-3.5 · Otras familias de redes (ia-3.5.1 a ia-3.5.3)

- **ia-3.5.1.** El club de kárate es `networkx.karate_club_graph()`, incluido en networkx; cita el artículo de Zachary y la documentación. La capa de grafos se programa con matrices en PyTorch, sin bibliotecas de grafos neuronales.
- **ia-3.5.2 e ia-3.5.3.** Solo NumPy. La historia (Hopfield, Kohonen, premio Nobel de Física de 2024 si se menciona) con fuentes abiertas.
