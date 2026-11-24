# Clase ia-3.1.2 · Construir una red convolucional

# %% 1 · Una capa con varios canales
import numpy as np
import torch
from torch import nn

torch.manual_seed(0)
capa = nn.Conv2d(in_channels=3, out_channels=8, kernel_size=3, padding=1)
print('pesos:', tuple(capa.weight.shape), '· sesgos:', tuple(capa.bias.shape))
print('parámetros:', sum(p.numel() for p in capa.parameters()), '= 8 · (3·3·3) + 8')
foto = torch.rand(1, 3, 32, 32)                 # un lote con una imagen en color: (lote, canales, alto, ancho)
print('entrada:', tuple(foto.shape), '-> salida:', tuple(capa(foto).shape))

# %% 2 · La reducción por máximo, a mano y con PyTorch
mapa = np.array([[1, 3, 2, 0],
                 [4, 6, 1, 1],
                 [0, 2, 9, 5],
                 [3, 1, 4, 7]], dtype=float)     # forma: (4, 4)
reducido = mapa.reshape(2, 2, 2, 2).max(axis=(1, 3))   # bloques de 2×2 -> su máximo
print(reducido)
pool = nn.MaxPool2d(kernel_size=2)               # el paso, por defecto, es igual a la ventana
print(pool(torch.tensor(mapa).reshape(1, 1, 4, 4))[0, 0])

# %% 3 · Los dígitos, como imágenes
datos = np.load('mnist.npz')
x_ent = torch.from_numpy(datos['x_entreno']).float().unsqueeze(1) / 255   # forma: (20000, 1, 28, 28)
y_ent = torch.from_numpy(datos['y_entreno']).long()                       # forma: (20000,)
x_pru = torch.from_numpy(datos['x_prueba']).float().unsqueeze(1) / 255    # forma: (4000, 1, 28, 28)
y_pru = torch.from_numpy(datos['y_prueba']).long()                        # forma: (4000,)
print('entrenamiento:', tuple(x_ent.shape), '· prueba:', tuple(x_pru.shape))

# %% 4 · Una red al estilo LeNet, capa a capa
def red_conv():
    return nn.Sequential(
        nn.Conv2d(1, 8, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),    # 8 filtros de 3×3
        nn.Conv2d(8, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),   # 16 filtros de 3×3×8
        nn.Flatten(),                                                 # aplanar para las capas densas
        nn.Linear(16 * 7 * 7, 32), nn.ReLU(),
        nn.Linear(32, 10))

torch.manual_seed(0)
cnn = red_conv()
h = x_ent[:1]                                   # una sola imagen, forma: (1, 1, 28, 28)
for capa in cnn:
    h = capa(h)
    print(f'{capa.__class__.__name__:10s} -> {tuple(h.shape)}')

# %% 5 · Cuánto ve cada neurona: el campo receptivo
def campo_receptivo(capas):
    x = torch.rand(1, 1, 28, 28, requires_grad=True)
    salida = capas(x)                           # forma: (1, canales, alto, ancho)
    c = salida.shape[2] // 2                    # la neurona del centro del mapa
    salida[0, 0, c, c].backward()               # ¿de qué píxeles depende?
    usados = (x.grad[0, 0] != 0).nonzero()      # píxeles con gradiente distinto de cero
    return int(usados[:, 0].max() - usados[:, 0].min() + 1)

torch.manual_seed(0)
sonda = red_conv()
sonda[2], sonda[5] = nn.AvgPool2d(2), nn.AvgPool2d(2)   # la media mira la ventana entera
with torch.no_grad():
    for p in sonda.parameters():
        p.fill_(1.0)                            # pesos a 1: ningún gradiente se anula por azar
for n in [1, 3, 4, 6]:                          # tras conv1, pool1, conv2 y pool2
    print(f'tras {n} capas ({sonda[n - 1].__class__.__name__}): campo receptivo de',
          campo_receptivo(sonda[:n]), 'píxeles de lado')

# %% 6 · Entrenar: la red convolucional frente al perceptrón
from torch.utils.data import DataLoader, TensorDataset

def entrenar(modelo, x, y, epocas, tasa=1e-3, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    cargador = DataLoader(TensorDataset(x, y), batch_size=64, shuffle=True, generator=g)
    opt = torch.optim.Adam(modelo.parameters(), lr=tasa)
    perdida_fn = nn.CrossEntropyLoss()
    for _ in range(epocas):
        modelo.train()
        for xb, yb in cargador:
            opt.zero_grad()
            perdida_fn(modelo(xb), yb).backward()
            opt.step()
    return modelo

def acierto(modelo, x, y):
    modelo.eval()
    with torch.no_grad():
        return (modelo(x).argmax(dim=1) == y).float().mean().item()

def contar(modelo):
    return sum(p.numel() for p in modelo.parameters())

torch.manual_seed(0)
mlp = nn.Sequential(nn.Flatten(), nn.Linear(784, 128), nn.ReLU(), nn.Linear(128, 10))
torch.manual_seed(0)
cnn = red_conv()
entrenar(mlp, x_ent, y_ent, epocas=3)
entrenar(cnn, x_ent, y_ent, epocas=3)
print(f'perceptrón 784-128-10: {contar(mlp):6d} parámetros · acierto en prueba {acierto(mlp, x_pru, y_pru):.3f}')
print(f'red convolucional:     {contar(cnn):6d} parámetros · acierto en prueba {acierto(cnn, x_pru, y_pru):.3f}')

# %% 7 · ¿Y si los dígitos se mueven?
movidos = torch.roll(x_pru, shifts=3, dims=3)   # cada dígito, 3 píxeles a la derecha
print(f'perceptrón con dígitos movidos:        {acierto(mlp, movidos, y_pru):.3f}')
print(f'red convolucional con dígitos movidos: {acierto(cnn, movidos, y_pru):.3f}')

# %% 8 · Los filtros que ha aprendido
import matplotlib.pyplot as plt

filtros = cnn[0].weight.detach()[:, 0]          # forma: (8, 3, 3)
mapas = torch.relu(cnn[0](x_pru[:1])).detach()[0]   # forma: (8, 28, 28)
fig, ejes = plt.subplots(2, 9, figsize=(12, 3))
ejes[0, 0].imshow(x_pru[0, 0], cmap='gray'); ejes[0, 0].set_title('entrada', fontsize=8)
ejes[1, 0].axis('off')
for i in range(8):
    m = filtros.abs().max()                     # escala simétrica: blanco = 0
    ejes[0, i + 1].imshow(filtros[i], cmap='coolwarm', vmin=-m, vmax=m)
    ejes[0, i + 1].set_title(f'filtro {i}', fontsize=8)
    ejes[1, i + 1].imshow(mapas[i], cmap='gray')
for eje in ejes.ravel():
    eje.set_xticks([]); eje.set_yticks([])
plt.show()

# %% 9 · Imágenes en color: CIFAR-10
cifar = np.load('cifar10.npz')
xc_ent = torch.from_numpy(cifar['x_entreno']).float().permute(0, 3, 1, 2) / 255   # forma: (5000, 3, 32, 32)
yc_ent = torch.from_numpy(cifar['y_entreno']).long()
xc_pru = torch.from_numpy(cifar['x_prueba']).float().permute(0, 3, 1, 2) / 255    # forma: (1000, 3, 32, 32)
yc_pru = torch.from_numpy(cifar['y_prueba']).long()
print('entrenamiento:', tuple(xc_ent.shape), '· prueba:', tuple(xc_pru.shape))

torch.manual_seed(0)
cnn_color = nn.Sequential(
    nn.Conv2d(3, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),       # 32 -> 16
    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),      # 16 -> 8
    nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),      # 8 -> 4
    nn.Flatten(), nn.Linear(64 * 4 * 4, 10))
torch.manual_seed(0)
mlp_color = nn.Sequential(nn.Flatten(), nn.Linear(3 * 32 * 32, 128), nn.ReLU(), nn.Linear(128, 10))
entrenar(cnn_color, xc_ent, yc_ent, epocas=15)
entrenar(mlp_color, xc_ent, yc_ent, epocas=15)
print(f'perceptrón:        {contar(mlp_color):6d} parámetros · acierto en prueba {acierto(mlp_color, xc_pru, yc_pru):.3f}')
print(f'red convolucional: {contar(cnn_color):6d} parámetros · acierto en prueba {acierto(cnn_color, xc_pru, yc_pru):.3f}')

# %% 10 · El error de olvidar el canal
try:
    cnn(x_pru[:5, 0])                           # forma: (5, 28, 28), sin el eje de canal
except RuntimeError as error:
    print('RuntimeError:', error)
