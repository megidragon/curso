/* Banco de preguntas de ia-3.4.4 · De la difusión a los generadores de imágenes a partir de texto */
Quiz.registrar('ia-3.4.4', [
  { tipo: 'opcion', dificultad: 1, enunciado: '¿Qué gana un modelo de difusión latente frente a uno que trabaja sobre píxeles?',
    opciones: ['Cada paso trata muchos menos números, así que entrenar y generar es más barato', 'No necesita ruido', 'No necesita red en U', 'Genera en un solo paso'], correcta: 0,
    explicacion: 'La difusión se hace sobre el latente comprimido de un autocodificador (48 veces menos números en Stable Diffusion v1.5); el decodificador se aplica una sola vez al final.' },
  { tipo: 'numerica', tolerancia: 0.01,
    generar: function (r) {
      const ec = r.pick([0.5, 0.6, 0.8]), eu = r.pick([0.1, 0.2, 0.3]), w = r.pick([1, 2, 3, 4]);
      const v = (1 + w) * ec - w * eu;
      return { enunciado: 'Con $\\varepsilon_c = ' + ec + '$, $\\varepsilon_\\varnothing = ' + eu + '$ y fuerza de guía $w = ' + w + '$, calcula $\\tilde\\varepsilon = (1+w)\\,\\varepsilon_c - w\\,\\varepsilon_\\varnothing$.', respuesta: v,
        explicacion: '$' + (1 + w) + ' \\cdot ' + ec + ' - ' + w + ' \\cdot ' + eu + ' = ' + v.toFixed(2) + '$.' };
    } },
  { tipo: 'numerica', tolerancia: 0.001,
    generar: function (r) {
      const s = r.pick([3, 5, 7.5, 9, 12]);
      return { enunciado: 'Diffusers combina las predicciones como $\\varepsilon_\\varnothing + s\\,(\\varepsilon_c - \\varepsilon_\\varnothing)$, con <code>guidance_scale</code> $s = ' + s + '$. ¿Qué fuerza $w$ de la fórmula $(1+w)\\varepsilon_c - w\\varepsilon_\\varnothing$ es esa?', respuesta: s - 1,
        explicacion: 'Las dos fórmulas coinciden si $s = 1 + w$: $w = ' + s + ' - 1 = ' + (s - 1) + '$.' };
    } },
  { tipo: 'vf', enunciado: 'Para usar la guía sin clasificador hace falta entrenar un clasificador de imágenes aparte.', correcta: false,
    explicacion: 'Justo lo contrario: una sola red se entrena con la condición y, a veces, sin ella. Por eso se llama «sin clasificador».' },
  { tipo: 'opcion', enunciado: '¿Para qué se borra la condición en el 10 % de los ejemplos de entrenamiento?',
    opciones: ['Para que la misma red aprenda también la predicción sin condición que necesita la guía', 'Para evitar el sobreajuste a las imágenes', 'Para que el entrenamiento sea más rápido', 'Para reducir el tamaño del latente'], correcta: 0,
    explicacion: 'La guía necesita $\\varepsilon_\\theta(x_t, \\varnothing)$; si la red nunca vio la condición vacía, esa predicción no tiene sentido.' },
  { tipo: 'opcion', enunciado: 'En el bloque 4, ¿qué ocurrió al pasar de $w = 1$ a $w = 7$ en la clase 0?',
    opciones: ['El porcentaje en la clase siguió cerca del 100 % y la distancia al centro subió de 0.80 a 2.12', 'El porcentaje bajó al 50 %', 'Los puntos se acercaron al centro', 'No cambió nada'], correcta: 0,
    explicacion: 'Más guía da más obediencia pero empuja los puntos lejos de los datos: menos variedad y menos parecido a la distribución real.' },
  { tipo: 'multiple', enunciado: 'Marca lo que controla cada mando de un generador de imágenes.',
    opciones: ['La semilla fija el ruido inicial', 'El número de pasos es cuántas veces se llama a la red', 'La fuerza de la guía decide cuánto se exagera la condición', 'La semilla decide el estilo artístico de la imagen'], correctas: [0, 1, 2],
    explicacion: 'La semilla solo fija el azar; el contenido y el estilo vienen del texto y del modelo.' },
  { tipo: 'vf', enunciado: 'Con un muestreador determinista como DDIM, la misma semilla, la misma condición y los mismos ajustes dan exactamente el mismo resultado.', correcta: true,
    explicacion: 'El bloque 6 lo comprueba: las dos ejecuciones con semilla 0 dan los mismos números.' },
  { tipo: 'numerica', enunciado: '¿Cuántos números tiene el latente de una imagen de 512×512 con factor de reducción $f = 8$ y 4 canales?', respuesta: 16384, tolerancia: 0.001,
    explicacion: '$(512/8)^2 \\cdot 4 = 64 \\cdot 64 \\cdot 4 = 16\\,384$.' },
  { tipo: 'opcion', enunciado: '¿Por dónde entra el texto en la red en U de un modelo de difusión latente como Stable Diffusion?',
    opciones: ['Por capas de atención cruzada que reciben los vectores del codificador de texto', 'Se suma a los píxeles del ruido inicial', 'Sustituye al número de paso $t$', 'Por la salida del decodificador'], correcta: 0,
    explicacion: 'El codificador de texto (CLIP en Stable Diffusion) produce vectores que la red en U consulta mediante atención cruzada.' },
  { tipo: 'numerica', enunciado: 'Una generación con guía y 25 pasos de DDIM. ¿Cuántas veces se evalúa la red?', respuesta: 50, tolerancia: 0.001,
    explicacion: 'Con guía hay dos predicciones por paso: $25 \\cdot 2 = 50$.' },
  { tipo: 'opcion', enunciado: '¿Qué error da <code>nn.Embedding(4, 16)</code> si recibe el índice 4?',
    opciones: ['<code>IndexError: index out of range in self</code>', '<code>ValueError: Target size must be the same as input size</code>', 'Ninguno: devuelve ceros', '<code>RuntimeError: Sizes of tensors must match</code>'], correcta: 0,
    explicacion: 'La tabla solo tiene filas para los índices 0 a 3 (bloque 9).' }
]);
