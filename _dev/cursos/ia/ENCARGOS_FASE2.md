# Encargos de la Fase 2 del curso de IA

Cada autor escribe un módulo completo siguiendo `_dev/cursos/ia/GUIA_DE_AUTOR_IA.md`. El temario de cada clase está en `_dev/cursos/ia/TEMARIO_FASE_2.md`.

Notas comunes:
- La plantilla (`_dev/cursos/ia/plantilla/`: `clase.html`, `banco.js`, `codigo.py`) usa como ejemplo el id `ia-0.1.1`. Cópiala y cambia id, rutas (`public/ia/fase2/…`) y contenido.
- **Las Fases 0 y 1 ya están escritas** (`public/ia/fase0/`, `public/ia/fase1/`). El lector las ha hecho. De la Fase 1 sabe: regresión lineal y error cuadrático medio (ia-1.1.1), descenso de gradiente, tasa de aprendizaje, épocas y minilotes (ia-1.1.2), sobreajuste, regularización L1/L2 y validación cruzada (ia-1.1.4), sigmoide y regresión logística (ia-1.2.1), entropía cruzada (ia-1.2.2), softmax y codificación *one-hot* (ia-1.2.3), PCA (ia-1.3.2). Lo que uses de ahí, recuérdalo en una línea y enlaza la clase (`../fase1/1-1-2.html`). Para saber cómo se explicó algo, busca con Grep en esa página; no la leas entera.
- Las fórmulas con ficha en las Fases 0 y 1 no se repiten (lista de la Fase 0 en `ENCARGOS_FASE1.md`; de la Fase 1: mínimos cuadrados, error cuadrático medio, descenso de gradiente, regularización L2 y L1, sigmoide, entropía cruzada, softmax, entropía, ganancia de información, k-medias, PCA, R²). Si dos clases de esta fase necesitan la misma fórmula, la ficha va en la primera que la usa.
- **Desde cero primero.** Los módulos ia-2.1, ia-2.2 e ia-2.3 se programan con NumPy. PyTorch solo aparece en el módulo ia-2.4 y, para comprobar gradientes, al final de ia-2.2.3.
- **PyTorch** instalado: 2.11 (solo CPU; `torch.cuda.is_available()` da `False` en la máquina donde se ejecutan las clases). Semilla con `torch.manual_seed`. Si una salida de PyTorch cambia entre dos ejecuciones de `--comprobar`, imprime menos decimales.
- **Datos nuevos en `public/ia/datos/`** (los bloques se ejecutan en esa carpeta):
  - `mnist.npz`: subconjunto equilibrado de MNIST, 20 000 imágenes de entrenamiento y 4 000 de prueba (2 000 y 400 por dígito), 28×28, `uint8`. Claves: `x_entreno`, `y_entreno`, `x_prueba`, `y_prueba`. Se carga con `np.load('mnist.npz')`.
  - `fashion.npz`: subconjunto equilibrado de Fashion-MNIST, mismo formato y tamaños.
  - Di siempre en la clase que es un subconjunto (el original tiene 60 000 y 10 000) y cita la fuente original del conjunto, su autoría y su licencia tal como las encuentres. Los nombres de las diez prendas de Fashion-MNIST se toman de su repositorio oficial.
- La clase entera debe ejecutarse en menos de 2 minutos (los dos proyectos, ia-2.2.4 e ia-2.4.4, hasta 3). Si un objetivo de acierto del temario («más del 95 %», «cerca de un 90 %») no se alcanza con el subconjunto y ese tiempo, se escribe el número real y se explica; no se fuerza.
- Cuatro autores trabajan a la vez, uno por módulo. Toca solo los archivos de tus clases. Para enlazar una clase de otro módulo de esta fase usa su ruta (`2-2-4.html`) aunque aún no exista. No ejecutes `publicar.mjs`.

## Módulo ia-2.1 · De la neurona al perceptrón multicapa (ia-2.1.1 a ia-2.1.4)

- **ia-2.1.1.** La historia (McCulloch y Pitts, Rosenblatt) solo con fuentes abiertas. La «animación» de la recta de decisión va en el laboratorio; en Python, una figura con varias rectas sucesivas.
- **ia-2.1.2.** La historia de Minsky y Papert y del «invierno», con fuente o fuera.
- **ia-2.1.3.** Sigmoide ya tiene ficha; aquí tangente hiperbólica, ReLU y variantes. La comparación de entrenamientos usa una red pequeña cuyo entrenamiento puede venir ya escrito en el bloque (la retropropagación se explica en ia-2.2): dilo.
- **ia-2.1.4.** El teorema de aproximación universal se enuncia con su fuente y sin exagerar lo que garantiza.

## Módulo ia-2.2 · Retropropagación (ia-2.2.1 a ia-2.2.4)

- **ia-2.2.2.** Todos los números del ejemplo a mano salen del código.
- **ia-2.2.3.** El motor es propio, inspirado en el conocido *micrograd*: cita su repositorio y su licencia. Las «dos lunas» son `sklearn.datasets.make_moons` (genera datos, no descarga). El motor escalar es lento: red y datos pequeños.
- **ia-2.2.4.** Usa `mnist.npz`. Es el primer resultado «de verdad» del curso: cuida la explicación de la forma de cada matriz.

## Módulo ia-2.3 · Entrenar bien (ia-2.3.1 a ia-2.3.5)

- Las redes de este módulo son de NumPy. Puedes definir en cada `.py` una red compacta propia (no se puede importar código de otra clase); preséntala como «la red de ia-2.2.4, resumida».
- Los artículos originales (Adam, inicialización de Glorot y de He, *dropout*, normalización por lotes) se citan desde su página de arXiv o de la revista, abiertos.
- **ia-2.3.3 e ia-2.3.4.** Usa `mnist.npz` o `load_digits()`, lo que quepa en el tiempo.
- **ia-2.3.5.** Los seis entrenamientos «enfermos» se ejecutan de verdad.

## Módulo ia-2.4 · PyTorch (ia-2.4.1 a ia-2.4.4)

- Cada función de PyTorch que se presenta se cita de su documentación oficial (`docs.pytorch.org`).
- **ia-2.4.3.** No hay GPU en la ejecución: el código se escribe independiente del dispositivo, la salida real dirá `cpu` y la clase lo explica. No se escriben tiempos de GPU. Los archivos que guarde `torch.save` van a una carpeta temporal (`tempfile`), no a `public/ia/datos/`. `torch.load` con `weights_only`: comprueba en la documentación el valor por defecto actual.
- **ia-2.4.4.** Usa `fashion.npz`. Sin `torchvision`: los datos se envuelven con `TensorDataset` y `DataLoader`.
