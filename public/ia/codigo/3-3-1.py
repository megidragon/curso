# Clase ia-3.3.1 · Autocodificadores: comprimir para entender

# %% 1 · Los dígitos, como vectores de 784 números
import numpy as np
import torch
from torch import nn

datos = np.load('mnist.npz')
x_np = datos['x_entreno'][:10000].reshape(-1, 784).astype(np.float32) / 255   # forma: (10000, 784)
y_np = datos['y_entreno'][:10000]                                             # forma: (10000,)
xp_np = datos['x_prueba'][:2000].reshape(-1, 784).astype(np.float32) / 255    # forma: (2000, 784)
yp_np = datos['y_prueba'][:2000]                                              # forma: (2000,)
x_ent, x_pru = torch.from_numpy(x_np), torch.from_numpy(xp_np)
print('entrenamiento:', tuple(x_ent.shape), '· prueba:', tuple(x_pru.shape))
print('dígitos de cada tipo en entrenamiento:', np.bincount(y_np).tolist())
print('valores entre', x_ent.min().item(), 'y', x_ent.max().item())

# %% 2 · Un autocodificador diminuto, a mano: de 2 números a 1
rng = np.random.default_rng(0)
t = rng.normal(0, 1, 200)                               # posición a lo largo de una recta
P = np.c_[2 * t, t] + rng.normal(0, 0.3, (200, 2))      # puntos inventados, forma: (200, 2)
P = P - P.mean(axis=0)                                  # centrados en el origen
w = np.array([1.0, 0.0])                                # codificador: z = w · p
v = np.array([1.0, 0.0])                                # decodificador: p' = z · v
for paso in range(300):
    z = P @ w                                           # códigos, forma: (200,)
    R = np.outer(z, v)                                  # reconstrucciones, forma: (200, 2)
    E = R - P                                           # errores, forma: (200, 2)
    grad_v = 2 * (E * z[:, None]).mean(axis=0)          # derivada de la pérdida respecto a v
    grad_w = 2 * ((E @ v)[:, None] * P).mean(axis=0)    # derivada respecto a w
    v -= 0.05 * grad_v
    w -= 0.05 * grad_w
    if paso in (0, 10, 299):
        print(f'paso {paso:3d} · pérdida {(E ** 2).mean():.4f}')
direccion = v / np.linalg.norm(v)
pc1 = np.linalg.svd(P, full_matrices=False)[2][0]       # primera componente principal
print('dirección aprendida:', direccion.round(3), '· componente principal:', pc1.round(3))

# %% 3 · El reloj de arena en PyTorch
class Autocodificador(nn.Module):
    def __init__(self, d_latente):
        super().__init__()
        self.codificador = nn.Sequential(               # 784 -> 256 -> d_latente
            nn.Linear(784, 256), nn.ReLU(),
            nn.Linear(256, d_latente))
        self.decodificador = nn.Sequential(             # d_latente -> 256 -> 784
            nn.Linear(d_latente, 256), nn.ReLU(),
            nn.Linear(256, 784), nn.Sigmoid())          # píxeles entre 0 y 1
    def forward(self, x):                               # x: forma (lote, 784)
        z = self.codificador(x)                         # forma: (lote, d_latente)
        return self.decodificador(z)                    # forma: (lote, 784)

torch.manual_seed(0)
ac = Autocodificador(32)
print(ac)
print('parámetros:', sum(p.numel() for p in ac.parameters()))
print('código de una imagen:', tuple(ac.codificador(x_ent[:1]).shape), '· reconstrucción:', tuple(ac(x_ent[:1]).shape))

# %% 4 · Entrenar sin etiquetas
from torch.utils.data import DataLoader, TensorDataset

def entrenar(modelo, x, epocas=15, semilla=0):
    torch.manual_seed(semilla)
    cargador = DataLoader(TensorDataset(x), batch_size=128, shuffle=True)
    opt = torch.optim.Adam(modelo.parameters(), lr=1e-3)
    perdida_fn = nn.MSELoss()                           # error cuadrático medio por píxel
    historia = []
    for epoca in range(epocas):
        total = 0.0
        for (xb,) in cargador:                          # solo imágenes: no hay etiquetas
            opt.zero_grad()
            perdida = perdida_fn(modelo(xb), xb)        # el objetivo es la propia entrada
            perdida.backward()
            opt.step()
            total += perdida.item() * len(xb)
        historia.append(total / len(x))
    return historia

historia = entrenar(ac, x_ent)
for i, p in enumerate(historia):
    print(f'época {i + 1} · pérdida de reconstrucción {p:.4f}')

# %% 5 · Reconstrucciones: autocodificador frente a PCA
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA

pca = PCA(n_components=32).fit(x_np)                    # PCA con el mismo tamaño de resumen
rec_pca = pca.inverse_transform(pca.transform(xp_np))   # forma: (2000, 784)
ac.eval()
with torch.no_grad():
    rec_ac = ac(x_pru).numpy()                          # forma: (2000, 784)
print(f'error en prueba con 32 números · autocodificador {((rec_ac - xp_np) ** 2).mean():.4f} · PCA {((rec_pca - xp_np) ** 2).mean():.4f}')

fig, ejes = plt.subplots(3, 8, figsize=(8, 3.3))
for j in range(8):
    for i, (img, nombre) in enumerate([(xp_np, 'original'), (rec_ac, 'autocod.'), (rec_pca, 'PCA')]):
        ejes[i, j].imshow(img[j].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
        ejes[i, j].axis('off')
        if j == 0:
            ejes[i, j].text(-4, 14, nombre, ha='right', va='center', fontsize=9)
plt.suptitle('784 números comprimidos a 32 y reconstruidos')
plt.show()

# %% 6 · ¿Cuánto se puede estrechar el cuello?
resultados = []
for d in [2, 8, 32]:
    if d == 32:
        modelo = ac                                     # ya entrenado en el bloque 4
    else:
        torch.manual_seed(0)
        modelo = Autocodificador(d)
        entrenar(modelo, x_ent)
    modelo.eval()
    with torch.no_grad():
        e_ac = ((modelo(x_pru).numpy() - xp_np) ** 2).mean()
    p = PCA(n_components=d).fit(x_np)
    e_pca = ((p.inverse_transform(p.transform(xp_np)) - xp_np) ** 2).mean()
    resultados.append((d, e_ac, e_pca))
    if d == 2:
        ac2 = modelo                                    # lo guardamos para dibujar su espacio latente
    print(f'cuello de {d:2d} · autocodificador {e_ac:.4f} · PCA {e_pca:.4f} · compresión {784 / d:.0f} a 1')

# %% 7 · El espacio latente en 2D, coloreado por dígito
with torch.no_grad():
    z_ac = ac2.codificador(x_pru).numpy()               # forma: (2000, 2)
z_pca = PCA(n_components=2).fit(x_np).transform(xp_np)  # forma: (2000, 2)

fig, ejes = plt.subplots(1, 2, figsize=(10, 4.6))
for eje, z, titulo in [(ejes[0], z_pca, 'PCA (lineal)'), (ejes[1], z_ac, 'autocodificador')]:
    puntos = eje.scatter(z[:, 0], z[:, 1], c=yp_np, cmap='tab10', s=5)
    for dig in range(10):                               # el número de cada dígito en su centro
        cx, cy = np.median(z[yp_np == dig], axis=0)
        eje.text(cx, cy, str(dig), fontsize=13, weight='bold', ha='center', va='center')
    eje.set_title(titulo)
    eje.set_xlabel('$z_1$')
    eje.set_ylabel('$z_2$')
plt.colorbar(puntos, ax=ejes, ticks=range(10), label='dígito (no se usó al entrenar)')
plt.show()

# %% 8 · ¿Qué tan separados quedan? Un vecino lo dice
from sklearn.neighbors import KNeighborsClassifier

with torch.no_grad():
    z_ac_ent = ac2.codificador(x_ent).numpy()           # forma: (10000, 2)
pca2 = PCA(n_components=2).fit(x_np)
for nombre, ze, zp in [('PCA', pca2.transform(x_np), z_pca), ('autocodificador', z_ac_ent, z_ac)]:
    knn = KNeighborsClassifier(n_neighbors=5).fit(ze, y_np)
    print(f'acierto de 5 vecinos con solo 2 números ({nombre}): {knn.score(zp, yp_np):.3f}')

# %% 9 · Dos errores típicos
imagenes = torch.from_numpy(datos['x_prueba'][:4].astype(np.float32) / 255)   # forma: (4, 28, 28)
try:
    ac(imagenes)                                        # sin aplanar a 784
except RuntimeError as error:
    print('RuntimeError:', error)
try:
    ac.decodificador(torch.zeros(4, 2))                 # un código de 2 números en un decodificador de 32
except RuntimeError as error:
    print('RuntimeError:', error)
