# Clase ia-3.4.3 · Entrenar un modelo de difusión pequeño

# %% 1 · Datos y calendario
import numpy as np
import torch
from torch import nn
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
s = rng.uniform(1.5, 3 * np.pi, 4000)                        # la espiral de ia-3.4.2
espiral = np.stack([s * np.cos(s), s * np.sin(s)], axis=1) / (1.5 * np.pi) + 0.03 * rng.normal(size=(4000, 2))
x_real = torch.tensor(espiral, dtype=torch.float32)          # forma: (4000, 2)

T = 100                                                      # pocos pasos: basta en 2D
beta = torch.linspace(1e-3, 0.2, T)                          # el calendario lineal de ia-3.4.2, en 100 pasos
alfa = 1 - beta                                              # α_t
alfa_bar = torch.cumprod(alfa, dim=0)                        # ᾱ_t, forma: (100,)
print('puntos reales:', tuple(x_real.shape))
print('ᾱ en t = 1, 50, 100:', [round(alfa_bar[i].item(), 5) for i in (0, 49, 99)])
print('β en t = 1, 50, 100:', [round(beta[i].item(), 4) for i in (0, 49, 99)])

# %% 2 · Decirle a la red en qué paso está
def codificar_paso(t, dim=16):
    # t: forma (lote,) con enteros de 1 a T → forma (lote, dim)
    k = torch.arange(dim // 2)
    frec = torch.exp(-np.log(1000.0) * k / (dim // 2))      # 1, 0.42, 0.18, … hasta casi 1/1000
    ang = t.float()[:, None] * frec[None, :]                 # forma: (lote, dim/2)
    return torch.cat([torch.sin(ang), torch.cos(ang)], dim=1)

cod = codificar_paso(torch.tensor([1, 2, 50, 100]))
print('forma:', tuple(cod.shape))
print('frecuencias:', [round(v, 4) for v in torch.exp(-np.log(1000.0) * torch.arange(8) / 8).tolist()])
for t, fila in zip([1, 2, 50, 100], cod):
    print(f't = {t:3d}:', fila[:4].numpy().round(3), '…')
print('distancia entre t=1 y t=2: %.3f · entre t=1 y t=100: %.3f' % ((cod[0] - cod[1]).norm(), (cod[0] - cod[3]).norm()))

# %% 3 · La red que predice el ruido
class RedRuido(nn.Module):
    def __init__(self, dim_t=16, ancho=128):
        super().__init__()
        self.red = nn.Sequential(nn.Linear(2 + dim_t, ancho), nn.SiLU(),
                                 nn.Linear(ancho, ancho), nn.SiLU(),
                                 nn.Linear(ancho, ancho), nn.SiLU(),
                                 nn.Linear(ancho, 2))        # sale una predicción de ε, forma (lote, 2)
    def forward(self, x, t):
        return self.red(torch.cat([x, codificar_paso(t)], dim=1))

torch.manual_seed(0)
red = RedRuido()
print('parámetros:', sum(p.numel() for p in red.parameters()))
print('salida para 3 puntos:', tuple(red(x_real[:3], torch.tensor([1, 50, 100])).shape))

# %% 4 · Entrenar: predecir el ruido que añadimos
opt = torch.optim.Adam(red.parameters(), lr=2e-3)
calendario = torch.optim.lr_scheduler.CosineAnnealingLR(opt, 8000)   # la tasa baja hasta 0 en coseno
historia = []
for paso in range(1, 8001):
    x0 = x_real[torch.randint(len(x_real), (256,))]          # 1. datos reales, forma: (256, 2)
    t = torch.randint(1, T + 1, (256,))                      # 2. un paso al azar para cada punto
    eps = torch.randn_like(x0)                               # 3. el ruido que vamos a esconder
    ab = alfa_bar[t - 1][:, None]                            # forma: (256, 1)
    xt = ab.sqrt() * x0 + (1 - ab).sqrt() * eps              # 4. salto directo de ia-3.4.2
    perdida = ((red(xt, t) - eps) ** 2).mean()               # 5. error cuadrático medio
    opt.zero_grad(); perdida.backward(); opt.step(); calendario.step()
    historia.append(perdida.item())
    if paso % 2000 == 0:
        print(f'paso {paso} · pérdida media de los últimos 1000: {np.mean(historia[-1000:]):.3f}')

# %% 5 · Generar: del ruido a la espiral
@torch.no_grad()
def muestrear(red, n, semilla=0, guardar=()):
    g = torch.Generator().manual_seed(semilla)
    x = torch.randn(n, 2, generator=g)                       # x_T: ruido puro
    fotos = {T: x.clone()}
    for t in range(T, 0, -1):
        tt = torch.full((n,), t)
        eps = red(x, tt)
        x = (x - beta[t - 1] / (1 - alfa_bar[t - 1]).sqrt() * eps) / alfa[t - 1].sqrt()   # quitar el ruido previsto
        if t > 1:
            x = x + beta[t - 1].sqrt() * torch.randn(n, 2, generator=g)                   # y añadir un poco nuevo
        if t - 1 in guardar:
            fotos[t - 1] = x.clone()
    return x, fotos

def distancia_media(pts):
    d = torch.cdist(pts, x_real)                             # forma: (n, 4000)
    return d.min(dim=1).values.mean().item()                 # distancia al punto real más cercano

red.eval()
gen, fotos = muestrear(red, 1000, guardar=(75, 50, 25, 10, 0))
print('distancia media al punto real más cercano · generados: %.3f' % distancia_media(gen))
s2 = rng.uniform(1.5, 3 * np.pi, 1000)                    # otros 1000 puntos reales, nuevos
otros = np.stack([s2 * np.cos(s2), s2 * np.sin(s2)], 1) / (1.5 * np.pi) + 0.03 * rng.normal(size=(1000, 2))
print('· ruido puro: %.3f · otros 1000 puntos reales: %.3f' % (distancia_media(fotos[T]),
      distancia_media(torch.tensor(otros, dtype=torch.float32))))

# %% 6 · La película de la generación
fig, ejes = plt.subplots(1, 6, figsize=(15, 2.9))
for eje, t in zip(ejes, [T, 75, 50, 25, 10, 0]):
    p = fotos[t].numpy()
    eje.scatter(p[:, 0], p[:, 1], s=2, c='tab:red')
    eje.set_xlim(-3, 3); eje.set_ylim(-3, 3); eje.set_aspect('equal'); eje.set_title(f't = {t}')
plt.show()

# %% 7 · ¿Cuántos pasos hacen falta?
@torch.no_grad()
def muestrear_ddim(red, n, pasos, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    x = torch.randn(n, 2, generator=g)
    ts = torch.linspace(T, 1, pasos).round().long().tolist()          # p. ej. [100, 89, 78, …, 1]
    for i, t in enumerate(ts):
        eps = red(x, torch.full((n,), t))
        ab = alfa_bar[t - 1]
        x0_est = (x - (1 - ab).sqrt() * eps) / ab.sqrt()               # estimación de x_0
        ab_sig = alfa_bar[ts[i + 1] - 1] if i + 1 < len(ts) else torch.tensor(1.0)
        x = ab_sig.sqrt() * x0_est + (1 - ab_sig).sqrt() * eps         # saltar al siguiente paso elegido
    return x

for pasos in [2, 5, 10, 25, 100]:
    print(f'{pasos:3d} pasos (DDIM) · distancia media: {distancia_media(muestrear_ddim(red, 1000, pasos)):.3f}')

# %% 8 · Dígitos: una red en U diminuta
from sklearn.datasets import load_digits

dig = torch.tensor(load_digits().images, dtype=torch.float32) / 16 * 2 - 1   # forma: (1797, 8, 8)
dig = dig.unsqueeze(1)                                                       # forma: (1797, 1, 8, 8)

class Bloque(nn.Module):                                     # dos convoluciones 3×3 que reciben el paso t
    def __init__(self, ent, sal, dim_t=32):
        super().__init__()
        self.c1, self.c2 = nn.Conv2d(ent, sal, 3, padding=1), nn.Conv2d(sal, sal, 3, padding=1)
        self.t = nn.Linear(dim_t, sal)                       # el paso, convertido en un sesgo por canal
        self.n1, self.n2 = nn.GroupNorm(8, sal), nn.GroupNorm(8, sal)
    def forward(self, x, ct):
        h = nn.functional.silu(self.n1(self.c1(x))) + self.t(ct)[:, :, None, None]
        return nn.functional.silu(self.n2(self.c2(h)))

class UNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.baja1, self.baja2 = Bloque(1, 32), Bloque(32, 64)
        self.medio = Bloque(64, 64)
        self.sube = nn.ConvTranspose2d(64, 64, 2, stride=2)  # 4×4 → 8×8
        self.final1 = Bloque(64 + 32, 32)                     # concatenamos el atajo de 8×8
        self.salida = nn.Conv2d(32, 1, 1)
    def forward(self, x, t):
        ct = codificar_paso(t, 32)
        h1 = self.baja1(x, ct)                               # forma: (lote, 32, 8, 8)
        h2 = self.baja2(nn.functional.avg_pool2d(h1, 2), ct) # forma: (lote, 64, 4, 4)
        h = self.medio(h2, ct)                               # forma: (lote, 64, 4, 4)
        h = self.final1(torch.cat([self.sube(h), h1], dim=1), ct)   # forma: (lote, 32, 8, 8)
        return self.salida(h)                                # ε previsto, forma: (lote, 1, 8, 8)

torch.manual_seed(0)
unet = UNet()
print('parámetros de la red en U:', sum(p.numel() for p in unet.parameters()))
print('salida:', tuple(unet(dig[:4], torch.tensor([1, 2, 3, 4])).shape))

# %% 9 · Entrenar y generar dígitos
opt = torch.optim.Adam(unet.parameters(), lr=2e-3)
perdidas = []
for paso in range(1, 2001):
    x0 = dig[torch.randint(len(dig), (128,))]
    t = torch.randint(1, T + 1, (128,))
    eps = torch.randn_like(x0)
    ab = alfa_bar[t - 1][:, None, None, None]                # forma: (128, 1, 1, 1)
    perdida = ((unet(ab.sqrt() * x0 + (1 - ab).sqrt() * eps, t) - eps) ** 2).mean()
    opt.zero_grad(); perdida.backward(); opt.step()
    perdidas.append(perdida.item())
    if paso % 500 == 0:
        print(f'paso {paso} · pérdida media de los últimos 500: {np.mean(perdidas[-500:]):.3f}')

unet.eval()
with torch.no_grad():
    g = torch.Generator().manual_seed(1)
    x = torch.randn(16, 1, 8, 8, generator=g)
    pelicula = {}
    for t in range(T, 0, -1):
        eps = unet(x, torch.full((16,), t))
        x = (x - beta[t - 1] / (1 - alfa_bar[t - 1]).sqrt() * eps) / alfa[t - 1].sqrt()
        if t > 1:
            x = x + beta[t - 1].sqrt() * torch.randn(x.shape, generator=g)
        if t - 1 in (75, 50, 25, 0):
            pelicula[t - 1] = x.clamp(-1, 1).squeeze(1).numpy()
fig, ejes = plt.subplots(4, 16, figsize=(12, 3.4))
for fila, t in enumerate([75, 50, 25, 0]):
    for i in range(16):
        ejes[fila, i].imshow(pelicula[t][i], cmap='gray_r', vmin=-1, vmax=1); ejes[fila, i].axis('off')
    ejes[fila, 0].set_title(f't = {t}', fontsize=8, loc='left')
plt.show()

# %% 10 · Un error típico de la red en U
impar = torch.randn(2, 1, 7, 7)                              # una imagen de 7×7
try:
    unet(impar, torch.tensor([10, 10]))
except RuntimeError as error:
    print('RuntimeError:', error)
