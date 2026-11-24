# Clase ia-3.1.1 · La convolución: un filtro que recorre la imagen

# %% 1 · Cuántos pesos pide un perceptrón para una foto
def pesos_densa(entradas, neuronas):
    return entradas * neuronas + neuronas     # una matriz de pesos y un sesgo por neurona

print('dígito 28×28, 128 neuronas:      ', pesos_densa(28 * 28, 128))
print('foto 224×224×3, 128 neuronas:    ', pesos_densa(224 * 224 * 3, 128))
print('foto 1000×1000×3, 128 neuronas:  ', pesos_densa(1000 * 1000 * 3, 128))
print('un filtro 3×3 (cualquier tamaño):', 3 * 3 + 1)

# %% 2 · Un dígito desplazado dos píxeles
import numpy as np

datos = np.load('mnist.npz')
siete = datos['x_entreno'][datos['y_entreno'] == 7][0].astype(float) / 255   # forma: (28, 28)
movido = np.roll(siete, 2, axis=1)            # el mismo siete, dos píxeles a la derecha
a, b = siete.ravel(), movido.ravel()          # como los ve un perceptrón: vectores de 784
coseno = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print('píxeles encendidos en el original:', int((a > 0.5).sum()))
print('de ellos, siguen encendidos tras moverlo:', int(((a > 0.5) & (b > 0.5)).sum()))
print('similitud coseno entre los dos vectores:', round(coseno, 3))

# %% 3 · La convolución a mano: imagen de 5×5, filtro de 3×3
imagen = np.array([[0, 0, 0, 9, 9],
                   [0, 0, 0, 9, 9],
                   [0, 0, 0, 9, 9],
                   [0, 0, 0, 9, 9],
                   [0, 0, 0, 9, 9]], dtype=float)  # forma: (5, 5): un borde vertical
filtro = np.array([[-1, 0, 1],
                   [-1, 0, 1],
                   [-1, 0, 1]], dtype=float)       # forma: (3, 3): «derecha menos izquierda»
salida = np.zeros((3, 3))                          # 5 - 3 + 1 = 3 posiciones por lado
for i in range(3):                                 # fila de la ventana
    for j in range(3):                             # columna de la ventana
        ventana = imagen[i:i + 3, j:j + 3]         # el trozo de 3×3 que tapa el filtro
        salida[i, j] = (ventana * filtro).sum()    # multiplicar casilla a casilla y sumar
print(salida)

# %% 4 · Una función general, con paso y relleno
def conv2d(img, k, paso=1, relleno=0):
    img = np.pad(img, relleno)                     # marco de ceros de grosor «relleno»
    kh, kw = k.shape
    alto = (img.shape[0] - kh) // paso + 1         # tamaño de la salida
    ancho = (img.shape[1] - kw) // paso + 1
    out = np.zeros((alto, ancho))
    for i in range(alto):
        for j in range(ancho):
            v = img[i * paso:i * paso + kh, j * paso:j * paso + kw]
            out[i, j] = (v * k).sum()
    return out

for paso, relleno in [(1, 0), (1, 1), (2, 0), (2, 1)]:
    print(f'paso={paso} relleno={relleno} -> salida {conv2d(imagen, filtro, paso, relleno).shape}')
print(conv2d(imagen, filtro, 1, 1))

# %% 5 · Desenfoque y bordes en una foto real
import matplotlib.pyplot as plt
from skimage import data

foto = data.camera()[::2, ::2].astype(float) / 255     # forma: (256, 256), en gris
caja = np.ones((3, 3)) / 9                             # desenfoque: media de 9 vecinos
sobel_x = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], dtype=float)
sobel_y = sobel_x.T                                    # el mismo, girado: bordes horizontales
borrosa = conv2d(foto, caja)                           # forma: (254, 254)
gx, gy = conv2d(foto, sobel_x), conv2d(foto, sobel_y)
magnitud = np.sqrt(gx ** 2 + gy ** 2)
print('tamaños:', foto.shape, '->', borrosa.shape)
print('gx entre', round(gx.min(), 2), 'y', round(gx.max(), 2), '· magnitud máxima', round(magnitud.max(), 2))

fig, ejes = plt.subplots(1, 4, figsize=(12, 3.4))
for eje, (img, titulo) in zip(ejes, [(foto, 'original'), (borrosa, 'desenfoque 3×3'),
                                     (np.abs(gx), 'Sobel x (bordes verticales)'), (magnitud, 'magnitud del gradiente')]):
    eje.imshow(img, cmap='gray')
    eje.set_title(titulo, fontsize=9)
    eje.axis('off')
plt.show()

# %% 6 · La misma cuenta con PyTorch
import torch
import torch.nn.functional as F

x = torch.tensor(foto, dtype=torch.float32).reshape(1, 1, 256, 256)   # (lote, canales, alto, ancho)
w = torch.tensor(sobel_x, dtype=torch.float32).reshape(1, 1, 3, 3)    # (salidas, entradas, kh, kw)
gx_torch = F.conv2d(x, w)                                             # forma: (1, 1, 254, 254)
print('forma de la salida:', tuple(gx_torch.shape))
dif = float(np.abs(gx_torch[0, 0].numpy() - gx).max())
print('¿diferencia máxima con la nuestra menor que 1e-5?', dif < 1e-5)
con_relleno = F.conv2d(x, w, stride=2, padding=1)
print('con stride=2 y padding=1:', tuple(con_relleno.shape))

# %% 7 · ¿Correlación o convolución?
volteado = np.flip(sobel_x)                    # girar el filtro 180 grados
conv_matematica = conv2d(foto, volteado)       # la convolución «de libro» voltea el filtro
print('¿iguales sin voltear?', np.allclose(conv_matematica, gx))
print('¿iguales cambiando el signo?', np.allclose(conv_matematica, -gx))

# %% 8 · Pesos compartidos: mover la imagen mueve el mapa
desplazada = np.roll(foto, 5, axis=1)          # la foto, 5 píxeles a la derecha
mapa_a = conv2d(foto, sobel_x)
mapa_b = conv2d(desplazada, sobel_x)
centro = slice(10, -10)                        # lejos de los bordes, donde roll da la vuelta
print('¿mapa de la foto movida = mapa movido?',
      np.allclose(mapa_b[centro, centro], np.roll(mapa_a, 5, axis=1)[centro, centro]))
print('pesos del filtro:', sobel_x.size, '· posiciones donde se aplica:', mapa_a.size)

# %% 9 · El error de formas más común
try:
    F.conv2d(torch.tensor(foto, dtype=torch.float32), w)   # imagen 2D, sin lote ni canal
except RuntimeError as error:
    print('RuntimeError:', error)
