# Clase ia-7.3.1 · Transformers para imágenes
# Un Transformer de visión (ViT) pequeño sobre 5000 imágenes de CIFAR-10, con el bloque
# Transformer de ia-6.3.3 copiado y compactado (sin máscara causal), comparado con una red
# convolucional de tamaño parecido, y sus mapas de atención.

# %% 1 · Una imagen de 32×32 convertida en 16 parches
import numpy as np
import torch
import matplotlib.pyplot as plt

torch.set_num_threads(4)                         # dejamos núcleos libres para otros programas
datos = np.load('cifar10.npz')
nombres = ['avión', 'automóvil', 'pájaro', 'gato', 'ciervo', 'perro', 'rana', 'caballo', 'barco', 'camión']
x_ent = torch.from_numpy(datos['x_entreno']).permute(0, 3, 1, 2).float() / 255   # forma: (5000, 3, 32, 32)
x_pru = torch.from_numpy(datos['x_prueba']).permute(0, 3, 1, 2).float() / 255    # forma: (1000, 3, 32, 32)
y_ent = torch.from_numpy(datos['y_entreno']).long()
y_pru = torch.from_numpy(datos['y_prueba']).long()

def en_parches(x, P):                            # x: (B, C, H, W) -> (B, N, P·P·C)
    B, C, H, W = x.shape
    x = x.reshape(B, C, H // P, P, W // P, P)    # (B, C, filas, P, columnas, P)
    x = x.permute(0, 2, 4, 1, 3, 5)              # (B, filas, columnas, C, P, P)
    return x.reshape(B, (H // P) * (W // P), C * P * P)

parches = en_parches(x_ent[:1], P=8)
print('imagen:', tuple(x_ent[:1].shape), '-> parches:', tuple(parches.shape))
print('números por parche: 3 · 8 · 8 =', 3 * 8 * 8)

fig, ejes = plt.subplots(1, 2, figsize=(7, 3.2))
ejes[0].imshow(x_ent[0].permute(1, 2, 0)); ejes[0].set_title(f'la imagen ({nombres[y_ent[0]]})')
trozos = parches[0].reshape(16, 3, 8, 8).permute(0, 2, 3, 1)     # (16, 8, 8, 3): un parche por fila
for n in range(16):                                               # la rejilla, separada y numerada
    f, c = divmod(n, 4)
    ejes[1].imshow(trozos[n], extent=(c * 9, c * 9 + 8, 35 - f * 9 - 8, 35 - f * 9))
    ejes[1].text(c * 9 + 0.3, 35 - f * 9 - 0.6, str(n + 1), color='yellow', fontsize=8, va='top')
ejes[1].set_xlim(-1, 36); ejes[1].set_ylim(-1, 36); ejes[1].set_title('16 parches de 8 × 8')
for eje in ejes:
    eje.axis('off')
plt.show()

plt.figure(figsize=(10, 1.3))                                     # la «frase»: los 16 parches en fila
plt.imshow(torch.cat([torch.cat([trozos[i], torch.ones(8, 2, 3)], 1) for i in range(16)], 1)[:, :-2])
plt.title('la misma imagen como frase de 16 parches (leída fila a fila)'); plt.axis('off')
plt.show()

# %% 2 · De parche a vector: proyección, token de clase y posiciones
import torch.nn as nn

torch.manual_seed(0)
d, P = 64, 8
proyeccion = nn.Linear(3 * P * P, d)             # cada parche de 192 números -> vector de d = 64
conv = nn.Conv2d(3, d, kernel_size=P, stride=P)  # lo mismo, escrito como convolución
conv.weight.data = proyeccion.weight.data.reshape(d, 3, P, P)
conv.bias.data = proyeccion.bias.data
a = proyeccion(en_parches(x_ent[:2], P))                       # (2, 16, 64)
b = conv(x_ent[:2]).flatten(2).transpose(1, 2)                # (2, 64, 4, 4) -> (2, 16, 64)
print('con Linear:', tuple(a.shape), '| con Conv2d:', tuple(b.shape), '| ¿iguales?', torch.allclose(a, b, atol=1e-5))

clase = nn.Parameter(torch.zeros(1, 1, d))       # token de clase, aprendido
posiciones = nn.Parameter(torch.zeros(1, 17, d)) # 16 parches + 1 token de clase
z0 = torch.cat([clase.expand(2, -1, -1), a], dim=1) + posiciones
print('secuencia que entra al Transformer:', tuple(z0.shape))

# %% 3 · El bloque Transformer de ia-6.3.3, sin máscara
import math

class AtencionMulticabeza(nn.Module):            # copiada de 6-3-3.py, sin la máscara causal
    def __init__(self, d, h):
        super().__init__()
        self.h, self.dk = h, d // h
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.pesos = None                        # aquí guardamos la última atención, para dibujarla

    def forward(self, x):                        # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, self.dk).transpose(1, 2) for t in self.qkv(x).split(d, dim=2))
        A = torch.softmax(q @ k.transpose(-2, -1) / math.sqrt(self.dk), dim=-1)   # (B, h, T, T)
        self.pesos = A.detach()
        return self.proy((A @ v).transpose(1, 2).reshape(B, T, d))

class Bloque(nn.Module):                         # igual que en 6-3-3.py
    def __init__(self, d, h):
        super().__init__()
        self.ln1, self.att = nn.LayerNorm(d), AtencionMulticabeza(d, h)
        self.ln2 = nn.LayerNorm(d)
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(self, x):
        x = x + self.att(self.ln1(x))            # los parches se comunican
        return x + self.mlp(self.ln2(x))         # cada parche procesa lo recibido

bloque = Bloque(d, 4)
y = bloque(z0)
print('entra', tuple(z0.shape), '-> sale', tuple(y.shape))
print('pesos de atención (lote, cabezas, 17, 17):', tuple(bloque.att.pesos.shape))
print('fila del token de clase, cabeza 1 (suma 1):', bloque.att.pesos[0, 0, 0, :6].numpy().round(3), '...')

# %% 4 · El Transformer de visión completo
class ViT(nn.Module):
    def __init__(self, d=64, capas=4, h=4, P=8, lado=32, clases=10):
        super().__init__()
        self.P, N = P, (lado // P) ** 2
        self.proyeccion = nn.Linear(3 * P * P, d)
        self.clase = nn.Parameter(torch.zeros(1, 1, d))
        self.posiciones = nn.Parameter(0.02 * torch.randn(1, N + 1, d))
        self.bloques = nn.ModuleList([Bloque(d, h) for _ in range(capas)])
        self.ln = nn.LayerNorm(d)
        self.cabeza = nn.Linear(d, clases)

    def forward(self, x):                         # x: (B, 3, 32, 32)
        z = self.proyeccion(en_parches(x, self.P))                          # (B, 16, d)
        z = torch.cat([self.clase.expand(len(x), -1, -1), z], 1) + self.posiciones   # (B, 17, d)
        for b in self.bloques:
            z = b(z)
        return self.cabeza(self.ln(z[:, 0]))      # solo el token de clase decide: (B, 10)

def contar(m):
    return sum(p.numel() for p in m.parameters())

torch.manual_seed(0)
vit = ViT()
print('salida:', tuple(vit(x_ent[:5]).shape), '| parámetros:', f'{contar(vit):,d}')
for nombre, hijo in vit.named_children():
    print(f'  {nombre:11s} {contar(hijo):>8,d}')
print(f'  {"clase+pos":11s} {vit.clase.numel() + vit.posiciones.numel():>8,d}')

# %% 5 · Entrenar el ViT con 5000 imágenes
import time
import torch.nn.functional as F

media = x_ent.mean(dim=(0, 2, 3), keepdim=True)  # normalizamos cada canal con el entrenamiento
desv = x_ent.std(dim=(0, 2, 3), keepdim=True)
xn_ent, xn_pru = (x_ent - media) / desv, (x_pru - media) / desv

def acierto(modelo, x, y):
    modelo.eval()
    with torch.no_grad():
        pred = torch.cat([modelo(x[i:i + 500]).argmax(1) for i in range(0, len(x), 500)])
    modelo.train()
    return (pred == y).float().mean().item()

def entrenar(modelo, x, y, epocas=15, lote=100, lr=2e-3, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    opt = torch.optim.AdamW(modelo.parameters(), lr=lr, weight_decay=0.05)
    pasos = epocas * (len(x) // lote)
    plan = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=lr, total_steps=pasos)
    historia = []
    for epoca in range(epocas):
        orden = torch.randperm(len(x), generator=g)
        for i in range(0, len(x), lote):
            idx = orden[i:i + lote]
            xb = x[idx]
            volteo = torch.rand(len(idx), generator=g) < 0.5          # aumento: espejo horizontal
            xb = torch.where(volteo.view(-1, 1, 1, 1), xb.flip(3), xb)
            perdida = F.cross_entropy(modelo(xb), y[idx])
            opt.zero_grad(); perdida.backward(); opt.step(); plan.step()
        historia.append((perdida.item(), acierto(modelo, xn_pru, y_pru)))
    return historia

torch.manual_seed(0)
vit = ViT()
t0 = time.time()
hist_vit = entrenar(vit, xn_ent, y_ent)
tiempo_vit = time.time() - t0
for e in [0, 4, 9, 14]:
    print(f'época {e + 1:2d} · pérdida del último lote {hist_vit[e][0]:.3f} · acierto en prueba {hist_vit[e][1]:.3f}')
print(f'ViT: acierto en entrenamiento {acierto(vit, xn_ent, y_ent):.3f} · en prueba {acierto(vit, xn_pru, y_pru):.3f}')

# %% 6 · Una red convolucional de tamaño parecido, con la misma receta
def red_convolucional():
    return nn.Sequential(
        nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),     # (B, 32, 16, 16)
        nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),    # (B, 64, 8, 8)
        nn.Conv2d(64, 128, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),   # (B, 128, 4, 4)
        nn.Flatten(), nn.Linear(128 * 4 * 4, 48), nn.ReLU(), nn.Linear(48, 10))

torch.manual_seed(0)
cnn = red_convolucional()
print(f'parámetros · ViT {contar(vit):,d} · red convolucional {contar(cnn):,d}')
t0 = time.time()
hist_cnn = entrenar(cnn, xn_ent, y_ent)
tiempo_cnn = time.time() - t0
for e in [0, 4, 9, 14]:
    print(f'época {e + 1:2d} · acierto en prueba · ViT {hist_vit[e][1]:.3f} · convolucional {hist_cnn[e][1]:.3f}')
print(f'convolucional: acierto en entrenamiento {acierto(cnn, xn_ent, y_ent):.3f} · en prueba {acierto(cnn, xn_pru, y_pru):.3f}')

# %% 7 · ¿Cuánto ha tardado cada una? [variable]
print(f'ViT: {tiempo_vit:.0f} s · red convolucional: {tiempo_cnn:.0f} s (15 épocas de 5000 imágenes cada una)')

# %% 8 · Las dos curvas de aprendizaje
plt.figure(figsize=(6.5, 3.4))
plt.plot(range(1, 16), [h[1] for h in hist_vit], 'o-', label='ViT')
plt.plot(range(1, 16), [h[1] for h in hist_cnn], 's-', label='red convolucional')
plt.axhline(0.1, color='gray', ls=':', label='al azar (0.1)')
plt.xlabel('época'); plt.ylabel('acierto en las 1000 de prueba'); plt.ylim(0, 1)
plt.legend(); plt.grid(alpha=0.3)
plt.show()

# %% 9 · ¿A qué parches atiende el ViT para decidir?
def rollout(modelo, x):                           # x: (B, 3, 32, 32) -> (B, 16)
    modelo.eval()
    with torch.no_grad():
        modelo(x)
    modelo.train()
    R = torch.eye(17).expand(len(x), 17, 17)
    for b in modelo.bloques:
        A = b.att.pesos.mean(1)                   # media de las cabezas: (B, 17, 17)
        A = 0.5 * A + 0.5 * torch.eye(17)         # la conexión residual (Abnar y Zuidema, 2020)
        R = A @ R                                 # se acumula capa tras capa
    return R[:, 0, 1:]                            # del token de clase a los 16 parches

idx = [0, 1, 2, 3, 4, 5]
mapas = rollout(vit, xn_pru[idx])                 # (6, 16)
cruda = vit.bloques[-1].att.pesos.mean(1)[:, 0, 1:]   # la atención de la última capa, sin acumular
with torch.no_grad():
    pred = vit.eval()(xn_pru[idx]).argmax(1); vit.train()
fig, ejes = plt.subplots(3, 6, figsize=(10, 5.4))
for j, i in enumerate(idx):
    ejes[0, j].imshow(x_pru[i].permute(1, 2, 0))
    ejes[0, j].set_title(f'{nombres[y_pru[i]]}\n(dice: {nombres[pred[j]]})', fontsize=8)
    for fila, m in [(1, cruda[j]), (2, mapas[j])]:
        ejes[fila, j].imshow(x_pru[i].permute(1, 2, 0))
        ejes[fila, j].imshow(m.reshape(4, 4), cmap='inferno', alpha=0.6, extent=(-0.5, 31.5, 31.5, -0.5))
for eje in ejes.flat:
    eje.set_xticks([]); eje.set_yticks([])
ejes[1, 0].set_ylabel('última capa', fontsize=9); ejes[2, 0].set_ylabel('acumulada', fontsize=9)
plt.show()
print('mapa acumulado de la primera imagen (4×4, suma', round(mapas[0].sum().item(), 3), '):')
print(mapas[0].reshape(4, 4).numpy().round(3))

# %% 10 · Con menos datos, ¿quién aguanta mejor?
resultados = {}
for nombre, fabrica in [('ViT', ViT), ('convolucional', red_convolucional)]:
    torch.manual_seed(0)
    m = fabrica()
    entrenar(m, xn_ent[:1000], y_ent[:1000], epocas=15, lote=50)    # solo las 1000 primeras
    resultados[nombre] = acierto(m, xn_pru, y_pru)
print(f'1000 imágenes · acierto en prueba · ViT {resultados["ViT"]:.3f} · convolucional {resultados["convolucional"]:.3f}')
print(f'5000 imágenes · acierto en prueba · ViT {acierto(vit, xn_pru, y_pru):.3f} · convolucional {acierto(cnn, xn_pru, y_pru):.3f}')

# %% 11 · Un error típico: una imagen de otro tamaño
try:
    vit(torch.zeros(1, 3, 40, 40))                # 40 / 8 = 5 -> 25 parches + 1 = 26 tokens
except RuntimeError as error:
    print('RuntimeError:', error)
