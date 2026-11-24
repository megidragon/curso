# Clase ia-3.4.4 · De la difusión a los generadores de imágenes a partir de texto

# %% 1 · Tres grupos de puntos con etiqueta
import numpy as np
import torch
from torch import nn
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
centros = np.array([[0.0, 1.2], [-1.04, -0.6], [1.04, -0.6]])     # tres centros en triángulo, forma: (3, 2)
clase = rng.integers(0, 3, 6000)                                   # forma: (6000,)
puntos = centros[clase] + 0.7 * rng.normal(size=(6000, 2))        # forma: (6000, 2)
x_real = torch.tensor(puntos, dtype=torch.float32)
c_real = torch.tensor(clase)
print('puntos por clase:', np.bincount(clase))
cerca = np.linalg.norm(puntos[:, None] - centros[None], axis=2).argmin(axis=1)
print('fracción de puntos más cerca de su propio centro: %.3f' % (cerca == clase).mean())
plt.figure(figsize=(4, 4))
for k, nombre in enumerate(['clase 0', 'clase 1', 'clase 2']):
    plt.scatter(*puntos[clase == k].T, s=2, label=nombre)
plt.axis('equal'); plt.legend(markerscale=4); plt.title('6000 puntos inventados con semilla')
plt.show()

# %% 2 · Una red que recibe el punto, el paso y la clase
T = 100
beta = torch.linspace(1e-3, 0.2, T)                                # el calendario de ia-3.4.3
alfa = 1 - beta
alfa_bar = torch.cumprod(alfa, dim=0)

def codificar_paso(t, dim=16):                                     # la codificación sinusoidal de ia-3.4.3
    frec = torch.exp(-np.log(1000.0) * torch.arange(dim // 2) / (dim // 2))
    ang = t.float()[:, None] * frec[None, :]
    return torch.cat([torch.sin(ang), torch.cos(ang)], dim=1)

NULA = 3                                                           # la «clase vacía»: sin condición
class RedCondicionada(nn.Module):
    def __init__(self, ancho=128):
        super().__init__()
        self.clase = nn.Embedding(4, 16)                           # 0, 1, 2 y la nula → vectores de 16
        self.red = nn.Sequential(nn.Linear(2 + 16 + 16, ancho), nn.SiLU(),
                                 nn.Linear(ancho, ancho), nn.SiLU(),
                                 nn.Linear(ancho, ancho), nn.SiLU(),
                                 nn.Linear(ancho, 2))
    def forward(self, x, t, c):
        return self.red(torch.cat([x, codificar_paso(t), self.clase(c)], dim=1))

torch.manual_seed(0)
red = RedCondicionada()
print('parámetros:', sum(p.numel() for p in red.parameters()))
print('vector de la clase 0:', red.clase(torch.tensor([0]))[0, :4].detach().numpy().round(3), '…')

# %% 3 · Entrenar a la vez con condición y sin ella
opt = torch.optim.Adam(red.parameters(), lr=2e-3)
calendario = torch.optim.lr_scheduler.CosineAnnealingLR(opt, 8000)
p_sin = 0.1                                                        # 10 % de las veces se borra la clase
historia = []
for paso in range(1, 8001):
    i = torch.randint(len(x_real), (256,))
    x0, c = x_real[i], c_real[i].clone()
    c[torch.rand(256) < p_sin] = NULA                              # descartar la condición al azar
    t = torch.randint(1, T + 1, (256,))
    eps = torch.randn_like(x0)
    ab = alfa_bar[t - 1][:, None]
    perdida = ((red(ab.sqrt() * x0 + (1 - ab).sqrt() * eps, t, c) - eps) ** 2).mean()
    opt.zero_grad(); perdida.backward(); opt.step(); calendario.step()
    historia.append(perdida.item())
    if paso % 2000 == 0:
        print(f'paso {paso} · pérdida media de los últimos 1000: {np.mean(historia[-1000:]):.3f}')

# %% 4 · Generar con guía: (1 + w)·ε_c − w·ε_vacío
@torch.no_grad()
def generar(clase, w, n=1000, pasos=50, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    x = torch.randn(n, 2, generator=g)                             # la semilla fija el ruido inicial
    ts = torch.linspace(T, 1, pasos).round().long().tolist()
    c = torch.full((n,), clase)
    vacia = torch.full((n,), NULA)
    for i, t in enumerate(ts):
        tt = torch.full((n,), t)
        eps_c, eps_u = red(x, tt, c), red(x, tt, vacia)            # dos predicciones del ruido
        eps = (1 + w) * eps_c - w * eps_u                          # la guía sin clasificador
        ab = alfa_bar[t - 1]
        x0_est = (x - (1 - ab).sqrt() * eps) / ab.sqrt()
        ab_sig = alfa_bar[ts[i + 1] - 1] if i + 1 < len(ts) else torch.tensor(1.0)
        x = ab_sig.sqrt() * x0_est + (1 - ab_sig).sqrt() * eps     # paso DDIM de ia-3.4.3
    return x.numpy()

def medir(pts, clase):
    d = np.linalg.norm(pts[:, None] - centros[None], axis=2)       # forma: (n, 3)
    return (d.argmin(axis=1) == clase).mean(), d[:, clase].mean()

red.eval()
for w in [0, 1, 3, 7]:
    a, r = medir(generar(0, w), 0)
    print(f'w = {w}: {100 * a:5.1f} % de los puntos en la clase 0 · distancia media a su centro {r:.2f}')
a, r = medir(puntos[clase == 0], 0)
print(f'datos reales de la clase 0: {100 * a:5.1f} % · distancia media {r:.2f}')

# %% 5 · Las muestras, una al lado de otra
fig, ejes = plt.subplots(1, 4, figsize=(13, 3.3))
for eje, w in zip(ejes, [0, 1, 3, 7]):
    eje.scatter(*puntos.T, s=1, c='lightgray')
    for k in range(3):
        p = generar(k, w, n=300)
        eje.scatter(*p.T, s=3)
    eje.set_xlim(-3, 3); eje.set_ylim(-3, 3); eje.set_aspect('equal'); eje.set_title(f'fuerza de guía w = {w}')
plt.show()

# %% 6 · La semilla
for semilla in [0, 0, 1, 2]:
    p = generar(1, 3, n=3, semilla=semilla)
    print(f'semilla {semilla}: primeros tres puntos', p.round(2).reshape(-1))
p = generar(1, 3, n=3, semilla=0, pasos=10)
print('semilla 0 con 10 pasos en vez de 50:', p.round(2).reshape(-1))

# %% 7 · El número de pasos
for pasos in [2, 5, 10, 25, 50, 100]:
    a, r = medir(generar(0, 3, pasos=pasos), 0)
    print(f'{pasos:3d} pasos: {100 * a:5.1f} % en la clase 0 · distancia media a su centro {r:.2f}')

# %% 8 · Las cuentas del espacio latente
lado, f, canales = 512, 8, 4                    # imagen de 512×512, reducción f = 8, latente de 4 canales
pixeles = lado * lado * 3
latente = (lado // f) * (lado // f) * canales
print(f'imagen: {lado}×{lado}×3 = {pixeles} números')
print(f'latente: {lado // f}×{lado // f}×{canales} = {latente} números')
print(f'la red en U trabaja con {pixeles / latente:.0f} veces menos números en cada paso')

# %% 9 · Un error típico: una clase que no existe
try:
    red(torch.zeros(2, 2), torch.tensor([5, 5]), torch.tensor([4, 4]))   # clase 4: la tabla solo tiene 0…3
except IndexError as error:
    print('IndexError:', error)
