# Clase ia-3.3.2 · Quitar ruido, detectar anomalías y pasear por el espacio latente

# %% 1 · Datos y un autocodificador propio
import numpy as np
import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

datos = np.load('mnist.npz')
x_ent = torch.from_numpy(datos['x_entreno'][:10000].reshape(-1, 784).astype(np.float32) / 255)  # forma: (10000, 784)
y_ent = datos['y_entreno'][:10000]                                                              # forma: (10000,)
x_pru = torch.from_numpy(datos['x_prueba'][:2000].reshape(-1, 784).astype(np.float32) / 255)   # forma: (2000, 784)
y_pru = datos['y_prueba'][:2000]                                                                # forma: (2000,)

class Autocodificador(nn.Module):                       # el mismo reloj de arena de ia-3.3.1
    def __init__(self, d_latente=32):
        super().__init__()
        self.codificador = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Linear(256, d_latente))
        self.decodificador = nn.Sequential(nn.Linear(d_latente, 256), nn.ReLU(), nn.Linear(256, 784), nn.Sigmoid())
    def forward(self, x):
        return self.decodificador(self.codificador(x))

def entrenar(modelo, entrada, objetivo, epocas=15, ruido=0.0):
    torch.manual_seed(0)
    cargador = DataLoader(TensorDataset(entrada, objetivo), batch_size=128, shuffle=True)
    opt = torch.optim.Adam(modelo.parameters(), lr=1e-3)
    for epoca in range(epocas):
        for xb, yb in cargador:
            if ruido > 0:                               # ruido nuevo en cada lote
                xb = (xb + ruido * torch.randn_like(xb)).clamp(0, 1)
            opt.zero_grad()
            perdida = nn.functional.mse_loss(modelo(xb), yb)
            perdida.backward()
            opt.step()
    modelo.eval()
    return perdida.item()                               # pérdida del último lote

torch.manual_seed(0)
normal = Autocodificador()
print('pérdida del último lote (autocodificador normal):', round(entrenar(normal, x_ent, x_ent), 4))

# %% 2 · Ensuciar las imágenes
import matplotlib.pyplot as plt

torch.manual_seed(1)
ruidosas = (x_pru + 0.5 * torch.randn_like(x_pru)).clamp(0, 1)   # forma: (2000, 784)
def ecm(a, b):
    return ((a - b) ** 2).mean().item()
print(f'error de la imagen ruidosa frente a la limpia: {ecm(ruidosas, x_pru):.4f}')

fig, ejes = plt.subplots(2, 8, figsize=(8, 2.3))
for j in range(8):
    ejes[0, j].imshow(x_pru[j].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[1, j].imshow(ruidosas[j].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[0, j].axis('off'); ejes[1, j].axis('off')
plt.suptitle('Arriba, limpias; abajo, con ruido normal de desviación 0.5')
plt.show()

# %% 3 · El autocodificador que limpia
torch.manual_seed(0)
limpiador = Autocodificador()
entrenar(limpiador, x_ent, x_ent, ruido=0.5)            # entra ruidosa, se compara con la limpia
with torch.no_grad():
    sal_limpiador = limpiador(ruidosas)                 # forma: (2000, 784)
    sal_normal = normal(ruidosas)
print(f'error frente a la limpia · sin tocar {ecm(ruidosas, x_pru):.4f} · autocodificador normal {ecm(sal_normal, x_pru):.4f} · limpiador {ecm(sal_limpiador, x_pru):.4f}')

fig, ejes = plt.subplots(4, 8, figsize=(8, 4.4))
filas = [(x_pru, 'limpia'), (ruidosas, 'con ruido'), (sal_normal, 'normal'), (sal_limpiador, 'limpiador')]
for i, (img, nombre) in enumerate(filas):
    for j in range(8):
        ejes[i, j].imshow(img[j].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
        ejes[i, j].axis('off')
    ejes[i, 0].text(-4, 14, nombre, ha='right', va='center', fontsize=9)
plt.show()

# %% 4 · Un autocodificador que solo conoce los unos
solo_unos = x_ent[y_ent == 1]                           # forma: (1015, 784)
torch.manual_seed(0)
experto = Autocodificador()
entrenar(experto, solo_unos, solo_unos, epocas=40)
with torch.no_grad():
    err_ent = ((experto(solo_unos) - solo_unos) ** 2).mean(dim=1).numpy()   # un error por imagen
    err_pru = ((experto(x_pru) - x_pru) ** 2).mean(dim=1).numpy()           # forma: (2000,)
umbral = np.percentile(err_ent, 99)                     # el 99 % de los unos de entrenamiento queda por debajo
print(f'imágenes de entrenamiento: {len(solo_unos)} unos · umbral de anomalía: {umbral:.4f}')
for d in range(10):
    marcadas = (err_pru[y_pru == d] > umbral).mean()
    print(f'dígito {d}: error mediano {np.median(err_pru[y_pru == d]):.4f} · marcados como anomalía {marcadas:.1%}')

# %% 5 · El histograma de errores y el umbral
plt.figure(figsize=(7, 3.6))
bordes = np.linspace(0, 0.12, 61)
plt.hist(err_pru[y_pru == 1], bins=bordes, alpha=0.7, label='unos (lo normal)')
plt.hist(err_pru[y_pru != 1], bins=bordes, alpha=0.6, label='los demás dígitos')
plt.axvline(umbral, color='red', linestyle='--', label=f'umbral {umbral:.4f}')
plt.xlabel('error de reconstrucción de cada imagen de prueba')
plt.ylabel('número de imágenes')
plt.legend()
plt.show()

# %% 6 · Lo que más le extraña
orden = np.argsort(err_pru)[::-1]                       # de mayor a menor error
fig, ejes = plt.subplots(2, 8, figsize=(8, 2.6))
with torch.no_grad():
    rec = experto(x_pru)
for j, i in enumerate(orden[:8]):
    ejes[0, j].imshow(x_pru[i].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[1, j].imshow(rec[i].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[0, j].set_title(f'{y_pru[i]} · {err_pru[i]:.3f}', fontsize=8)
    ejes[0, j].axis('off'); ejes[1, j].axis('off')
plt.suptitle('Las 8 imágenes con más error: arriba la original, abajo lo que reconstruye el experto en unos')
plt.show()

# %% 7 · Paseo por el espacio latente: de un 3 a un 8
i3 = np.where(y_pru == 3)[0][0]
i8 = np.where(y_pru == 8)[0][0]
with torch.no_grad():
    z3 = normal.codificador(x_pru[i3])                  # forma: (32,)
    z8 = normal.codificador(x_pru[i8])
    pasos = torch.linspace(0, 1, 8)
    latente = torch.stack([(1 - t) * z3 + t * z8 for t in pasos])          # forma: (8, 32)
    camino_latente = normal.decodificador(latente)                          # forma: (8, 784)
    camino_pixeles = torch.stack([(1 - t) * x_pru[i3] + t * x_pru[i8] for t in pasos])
fig, ejes = plt.subplots(2, 8, figsize=(8, 2.4))
for j in range(8):
    ejes[0, j].imshow(camino_pixeles[j].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[1, j].imshow(camino_latente[j].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[0, j].axis('off'); ejes[1, j].axis('off')
    ejes[0, j].set_title(f't = {pasos[j]:.2f}', fontsize=8)
ejes[0, 0].text(-4, 14, 'píxeles', ha='right', va='center', fontsize=9)
ejes[1, 0].text(-4, 14, 'latente', ha='right', va='center', fontsize=9)
plt.show()

# %% 8 · Los huecos del espacio latente
torch.manual_seed(0)
plano = Autocodificador(2)                              # cuello de 2 para poder dibujarlo
entrenar(plano, x_ent, x_ent)
with torch.no_grad():
    z = plano.codificador(x_ent).numpy()                # forma: (10000, 2)
    rng = np.random.default_rng(0)
    al_azar = rng.uniform(z.min(axis=0), z.max(axis=0), size=(8, 2)).astype(np.float32)   # 8 puntos del rectángulo
    dibujos = plano.decodificador(torch.from_numpy(al_azar)).numpy()
distancia = np.sqrt(((al_azar[:, None, :] - z[None, :, :]) ** 2).sum(axis=2)).min(axis=1)
print('distancia de cada punto al azar al código real más cercano:', distancia.round(2))
fig = plt.figure(figsize=(9, 3.6))
eje = fig.add_axes([0.05, 0.12, 0.42, 0.8])
eje.scatter(z[:, 0], z[:, 1], c=y_ent, cmap='tab10', s=2)
eje.scatter(al_azar[:, 0], al_azar[:, 1], marker='x', s=60, color='black')
for k, (a, b) in enumerate(al_azar):
    eje.text(a, b, f' {k + 1}', fontsize=10, weight='bold')
eje.set_xlabel('$z_1$'); eje.set_ylabel('$z_2$')
for k in range(8):
    ax = fig.add_axes([0.52 + 0.115 * (k % 4), 0.52 - 0.42 * (k // 4), 0.1, 0.38])
    ax.imshow(dibujos[k].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ax.set_title(f'punto {k + 1}', fontsize=8); ax.axis('off')
plt.show()

# %% 9 · Errores típicos
try:
    normal(datos['x_prueba'][:4].reshape(-1, 784) / 255)            # un array de NumPy, no un tensor
except TypeError as error:
    print('TypeError:', error)
fuera = (x_pru[:4] + 0.5 * torch.randn_like(x_pru[:4]))             # ruido sin recortar
print('rango de una imagen ruidosa sin clamp:', round(fuera.min().item(), 2), 'a', round(fuera.max().item(), 2))
