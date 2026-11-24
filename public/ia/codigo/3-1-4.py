# Clase ia-3.1.4 · Aprendizaje por transferencia: reutilizar una red ya entrenada

# %% 1 · Una ResNet-18 entrenada en ImageNet
import numpy as np
import torch
from torch import nn
import torch.nn.functional as F
from torchvision import models

pesos = models.ResNet18_Weights.IMAGENET1K_V1
red = models.resnet18(weights=pesos)                  # la primera vez descarga los pesos (44.7 MB)
red.eval()
print('parámetros:', sum(p.numel() for p in red.parameters()))
print('última capa:', red.fc)
categorias = pesos.meta['categories']
print('categorías:', len(categorias), '· por ejemplo:', categorias[281:286])

# %% 2 · Cien gatos y cien perros
cifar = np.load('cifar10.npz')
GATO, PERRO = 3, 5                                    # posiciones en la lista de clases de CIFAR-10

def elegir(x, y, por_clase):
    idx = np.concatenate([np.where(y == c)[0][:por_clase] for c in (GATO, PERRO)])
    return x[idx], (y[idx] == PERRO).astype(np.int64)  # 0 = gato, 1 = perro

xg_ent, yg_ent = elegir(cifar['x_entreno'], cifar['y_entreno'], 100)   # forma: (200, 32, 32, 3)
xg_pru, yg_pru = elegir(cifar['x_prueba'], cifar['y_prueba'], 100)     # forma: (200, 32, 32, 3)

MEDIA = torch.tensor([0.485, 0.456, 0.406]).reshape(1, 3, 1, 1)   # la normalización de ImageNet
DESV = torch.tensor([0.229, 0.224, 0.225]).reshape(1, 3, 1, 1)

def preparar(x):                                      # uint8 (n, 32, 32, 3) -> (n, 3, 224, 224)
    t = torch.from_numpy(x).float().permute(0, 3, 1, 2) / 255
    t = F.interpolate(t, size=224, mode='bilinear', align_corners=False)
    return (t - MEDIA) / DESV

x_ent, x_pru = preparar(xg_ent), preparar(xg_pru)
y_ent, y_pru = torch.from_numpy(yg_ent), torch.from_numpy(yg_pru)
print('entrenamiento:', tuple(x_ent.shape), '· gatos y perros:', np.bincount(yg_ent))
print('prueba:       ', tuple(x_pru.shape), '· gatos y perros:', np.bincount(yg_pru))

# %% 3 · ¿Qué ve la red tal como viene?
with torch.no_grad():
    probs = F.softmax(red(x_pru[[0, 1, 2, 100, 101, 102]]), dim=1)   # 3 gatos y 3 perros
for p, real in zip(probs, ['gato'] * 3 + ['perro'] * 3):
    k = p.argmax().item()
    print(f'{real:5s} -> {categorias[k]:22s} ({p[k].item():.2f})')

# %% 4 · La red como extractor de características
red.fc = nn.Identity()                                # quitamos la última capa: salen 512 números
for p in red.parameters():
    p.requires_grad = False                           # congelada: ningún peso de la red se moverá
print('parámetros entrenables de la red congelada:', sum(p.numel() for p in red.parameters() if p.requires_grad))

def caracteristicas(x):
    with torch.no_grad():                             # nada se aprende aquí
        return torch.cat([red(x[i:i + 50]) for i in range(0, len(x), 50)])

c_ent, c_pru = caracteristicas(x_ent), caracteristicas(x_pru)   # forma: (200, 512) cada una
print('características:', tuple(c_ent.shape), tuple(c_pru.shape))

def entrenar_cabeza(c, y, pasos=300, semilla=0):
    torch.manual_seed(semilla)
    cabeza = nn.Linear(512, 2)                        # la única capa que se entrena
    opt = torch.optim.Adam(cabeza.parameters(), lr=1e-3)
    for _ in range(pasos):
        opt.zero_grad()
        F.cross_entropy(cabeza(c), y).backward()
        opt.step()
    return cabeza

cabeza = entrenar_cabeza(c_ent, y_ent)
print('parámetros de la cabeza:', sum(p.numel() for p in cabeza.parameters()))
acierto_cabeza = (cabeza(c_pru).argmax(1) == y_pru).float().mean().item()
print(f'solo la última capa: acierto en prueba {acierto_cabeza:.3f}')

# %% 5 · ¿Cuántas fotos hacen falta?
for n in [5, 10, 25, 50, 100]:
    idx = torch.cat([torch.arange(n), 100 + torch.arange(n)])   # n gatos y n perros
    c = entrenar_cabeza(c_ent[idx], y_ent[idx])
    print(f'{n:3d} fotos por clase -> acierto en prueba {(c(c_pru).argmax(1) == y_pru).float().mean().item():.3f}')

# %% 6 · Aumento de datos: la misma foto, varias versiones
import matplotlib.pyplot as plt

def aumentar(x, g):                                   # x: (n, 3, 224, 224)
    volteo = torch.rand(len(x), generator=g) < 0.5    # la mitad, en espejo
    x = torch.where(volteo.reshape(-1, 1, 1, 1), x.flip(3), x)
    dx, dy = torch.randint(-16, 17, (2,), generator=g).tolist()
    return torch.roll(x, shifts=(dy, dx), dims=(2, 3))   # y un pequeño desplazamiento

g = torch.Generator().manual_seed(0)
fig, ejes = plt.subplots(1, 5, figsize=(11, 2.5))
for i, eje in enumerate(ejes):
    v = x_ent[:1] if i == 0 else aumentar(x_ent[:1], g)
    eje.imshow((v[0] * DESV[0] + MEDIA[0]).permute(1, 2, 0).clamp(0, 1))
    eje.set_title('original' if i == 0 else f'versión {i}', fontsize=9)
    eje.axis('off')
plt.show()

# %% 7 · Ajuste fino de toda la red
red.fc = nn.Linear(512, 2)
red.fc.load_state_dict(cabeza.state_dict())           # empezamos con la cabeza ya entrenada
for p in red.parameters():
    p.requires_grad = True                            # descongelamos todo
opt = torch.optim.SGD(red.parameters(), lr=1e-3, momentum=0.9)   # tasa pequeña: solo retocar
g = torch.Generator().manual_seed(0)
red.train()
for paso in range(10):                                # una época: 10 lotes de 20 fotos
    idx = torch.randperm(200, generator=g)[:20]
    opt.zero_grad()
    perdida = F.cross_entropy(red(aumentar(x_ent[idx], g)), y_ent[idx])
    perdida.backward()
    opt.step()
    if paso % 3 == 0:
        print(f'paso {paso + 1:2d} · pérdida del lote {perdida.item():.3f}')
red.eval()
with torch.no_grad():
    pred = torch.cat([red(x_pru[i:i + 50]).argmax(1) for i in range(0, 200, 50)])
acierto_fino = (pred == y_pru).float().mean().item()
print(f'tras el ajuste fino: acierto en prueba {acierto_fino:.3f}')

# %% 8 · Comparación: una red pequeña entrenada desde cero
def pequena():
    return nn.Sequential(
        nn.Conv2d(3, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(32 * 8 * 8, 2))

x32_ent = torch.from_numpy(xg_ent).float().permute(0, 3, 1, 2) / 255   # forma: (200, 3, 32, 32)
x32_pru = torch.from_numpy(xg_pru).float().permute(0, 3, 1, 2) / 255
torch.manual_seed(0)
desde_cero = pequena()
opt = torch.optim.Adam(desde_cero.parameters(), lr=1e-3)
for epoca in range(60):                               # 60 pasadas por las 200 fotos
    opt.zero_grad()
    F.cross_entropy(desde_cero(x32_ent), y_ent).backward()
    opt.step()
with torch.no_grad():
    a_ent = (desde_cero(x32_ent).argmax(1) == y_ent).float().mean().item()
    a_pru = (desde_cero(x32_pru).argmax(1) == y_pru).float().mean().item()
print(f'desde cero: acierto en entrenamiento {a_ent:.3f} · en prueba {a_pru:.3f}')
print(f'transferencia: solo la cabeza {acierto_cabeza:.3f} · ajuste fino {acierto_fino:.3f}')

# %% 9 · El error de la cabeza mal medida
otra = models.resnet18(weights=None)
otra.fc = nn.Linear(1000, 2)                          # ¡la capa anterior da 512, no 1000!
try:
    otra(torch.zeros(1, 3, 224, 224))
except RuntimeError as error:
    print('RuntimeError:', error)
print('lo que entra en fc:', models.resnet18(weights=None).fc.in_features)
