# Clase ia-3.4.1 · Redes generativas antagónicas (GAN)

# %% 1 · Los datos reales: puntos sobre un anillo
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
angulo = rng.uniform(0, 2 * np.pi, 2000)              # forma: (2000,)
radio = 2 + 0.1 * rng.normal(size=2000)               # radio 2, con un poco de grosor
anillo = np.stack([radio * np.cos(angulo), radio * np.sin(angulo)], axis=1)   # forma: (2000, 2)
print('forma de los datos:', anillo.shape)
print('distancia media al centro: %.3f' % np.linalg.norm(anillo, axis=1).mean())

plt.figure(figsize=(4, 4))
plt.scatter(anillo[:, 0], anillo[:, 1], s=3)
plt.axis('equal')
plt.title('2000 puntos reales (inventados con semilla)')
plt.show()

# %% 2 · El juego en números: la función de valor V
def valor(d_reales, d_falsos):
    # V = media de log D(x) sobre reales + media de log(1 - D(G(z))) sobre falsos
    return np.mean(np.log(d_reales)) + np.mean(np.log(1 - d_falsos))

print('policía que acierta  (0.9 a reales, 0.1 a falsos): V = %.3f' % valor(np.array([0.9]), np.array([0.1])))
print('policía que duda     (0.5 a todo):                  V = %.3f' % valor(np.array([0.5]), np.array([0.5])))
print('policía engañado     (0.1 a reales, 0.9 a falsos): V = %.3f' % valor(np.array([0.1]), np.array([0.9])))
print('-log 4 = %.3f' % -np.log(4))

# El mejor discriminador posible para un generador fijo: D* = p_datos / (p_datos + p_g)
for p_datos, p_g in [(0.30, 0.10), (0.20, 0.20), (0.05, 0.25)]:
    print(f'p_datos = {p_datos:.2f}, p_g = {p_g:.2f}  ->  D* = {p_datos / (p_datos + p_g):.3f}')

# %% 3 · Por qué el generador usa otra pérdida
import torch

for d in [0.5, 0.1, 0.01]:
    logit = torch.tensor(np.log(d / (1 - d)), requires_grad=True)   # el número antes de la sigmoide
    satura = torch.log(1 - torch.sigmoid(logit))                     # lo que G debería minimizar (original)
    satura.backward()
    g1 = logit.grad.item()
    logit.grad = None
    no_satura = -torch.log(torch.sigmoid(logit))                     # alternativa: minimizar -log D(G(z))
    no_satura.backward()
    g2 = logit.grad.item()
    print(f'D(G(z)) = {d:<5}  gradiente de log(1-D): {g1:+.3f}   gradiente de -log D: {g2:+.3f}')

# %% 4 · Las dos redes
from torch import nn

class Generador(nn.Module):
    def __init__(self, dim_ruido=2):
        super().__init__()
        self.red = nn.Sequential(nn.Linear(dim_ruido, 64), nn.ReLU(),
                                 nn.Linear(64, 64), nn.ReLU(),
                                 nn.Linear(64, 2))               # sale un punto (x, y)
    def forward(self, z):                                        # z: forma (lote, dim_ruido)
        return self.red(z)                                       # forma: (lote, 2)

class Discriminador(nn.Module):
    def __init__(self):
        super().__init__()
        self.red = nn.Sequential(nn.Linear(2, 64), nn.LeakyReLU(0.2),
                                 nn.Linear(64, 64), nn.LeakyReLU(0.2),
                                 nn.Linear(64, 1))               # un logit: «cuánto parece real»
    def forward(self, x):                                        # x: forma (lote, 2)
        return self.red(x)                                       # forma: (lote, 1)

torch.manual_seed(0)
G, D = Generador(), Discriminador()
print('parámetros del generador:', sum(p.numel() for p in G.parameters()))
print('parámetros del discriminador:', sum(p.numel() for p in D.parameters()))
z = torch.randn(5, 2)                                            # cinco ruidos
print('cinco puntos falsos antes de entrenar:\n', G(z).detach().numpy().round(2))
print('probabilidad de «real» que les da D:', torch.sigmoid(D(G(z))).detach().view(-1).numpy().round(2))

# %% 5 · El entrenamiento por turnos
def entrenar_gan(datos, pasos, pasos_g=1, semilla=0, lote=128, dim_ruido=2, guardar=()):
    torch.manual_seed(semilla)
    G, D = Generador(dim_ruido), Discriminador()
    opt_g = torch.optim.Adam(G.parameters(), lr=1e-3, betas=(0.5, 0.999))
    opt_d = torch.optim.Adam(D.parameters(), lr=1e-3, betas=(0.5, 0.999))
    bce = nn.BCEWithLogitsLoss()                                 # sigmoide + entropía cruzada binaria
    reales_t = torch.tensor(datos, dtype=torch.float32)
    unos, ceros = torch.ones(lote, 1), torch.zeros(lote, 1)
    fotos, registro = {}, []
    for paso in range(1, pasos + 1):
        x = reales_t[torch.randint(len(reales_t), (lote,))]      # un lote de puntos reales
        falsos = G(torch.randn(lote, dim_ruido)).detach()        # falsos, sin grafo hacia G
        perdida_d = bce(D(x), unos) + bce(D(falsos), ceros)      # turno del policía
        opt_d.zero_grad(); perdida_d.backward(); opt_d.step()
        for _ in range(pasos_g):                                 # turno del falsificador
            perdida_g = bce(D(G(torch.randn(lote, dim_ruido))), unos)   # quiere que D diga «real»
            opt_g.zero_grad(); perdida_g.backward(); opt_g.step()
        if paso in guardar:
            fotos[paso] = G(torch.randn(1000, dim_ruido)).detach().numpy()
        if paso % 400 == 0:
            registro.append((paso, perdida_d.item(), perdida_g.item()))
    return G, D, fotos, registro

G, D, fotos, registro = entrenar_gan(anillo, 2000, guardar=(1, 300, 1000, 2000))
for paso, pd_, pg_ in registro:
    print(f'paso {paso:4d} · pérdida D {pd_:.2f} · pérdida G {pg_:.2f}')

# %% 6 · El progreso, en cuatro fotos
fig, ejes = plt.subplots(1, 4, figsize=(12, 3.2))
for eje, (paso, pts) in zip(ejes, fotos.items()):
    eje.scatter(anillo[:, 0], anillo[:, 1], s=2, c='lightgray')
    eje.scatter(pts[:, 0], pts[:, 1], s=2, c='tab:red')
    eje.set_xlim(-3.5, 3.5); eje.set_ylim(-3.5, 3.5); eje.set_aspect('equal')
    eje.set_title(f'paso {paso}')
plt.show()
final = fotos[2000]
r = np.linalg.norm(final, axis=1)
print('falsos finales · distancia media al centro: %.2f · desviación: %.2f' % (r.mean(), r.std()))
print('reales         · distancia media al centro: %.2f · desviación: %.2f' % (np.linalg.norm(anillo, axis=1).mean(), np.linalg.norm(anillo, axis=1).std()))
with torch.no_grad():
    print('D media a reales: %.2f · a falsos: %.2f' % (torch.sigmoid(D(torch.tensor(anillo[:1000], dtype=torch.float32))).mean(),
                                                     torch.sigmoid(D(torch.tensor(final, dtype=torch.float32))).mean()))

# %% 7 · Ocho grupos y el colapso de modos
centros = np.array([[2 * np.cos(a), 2 * np.sin(a)] for a in np.arange(8) * np.pi / 4])   # forma: (8, 2)
grupo = rng.integers(0, 8, 4000)
ocho = centros[grupo] + 0.05 * rng.normal(size=(4000, 2))                                # forma: (4000, 2)

def modos_cubiertos(pts):
    dist = np.linalg.norm(pts[:, None, :] - centros[None, :, :], axis=2)   # forma: (n, 8)
    cuenta = np.bincount(dist.argmin(axis=1), minlength=8)                 # a qué grupo cae más cerca cada punto
    return (cuenta >= 0.02 * len(pts)).sum(), (dist.min(axis=1) < 0.3).mean()

fig, ejes = plt.subplots(1, 2, figsize=(7, 3.4))
for eje, pasos_g in zip(ejes, [1, 10]):
    G8, _, fotos8, _ = entrenar_gan(ocho, 1500, pasos_g=pasos_g, semilla=3, guardar=(1500,))
    m, c = modos_cubiertos(fotos8[1500])
    print(f'{pasos_g:2d} paso(s) de G por cada paso de D: {m} de 8 grupos reciben puntos · {100 * c:.0f} % de puntos a menos de 0.3 de un centro')
    eje.scatter(ocho[:, 0], ocho[:, 1], s=2, c='lightgray')
    eje.scatter(fotos8[1500][:, 0], fotos8[1500][:, 1], s=2, c='tab:red')
    eje.set_xlim(-3, 3); eje.set_ylim(-3, 3); eje.set_aspect('equal')
    eje.set_title(f'{pasos_g} paso(s) de G por paso de D')
plt.show()

# %% 8 · Una GAN convolucional para dígitos de 8×8
from sklearn.datasets import load_digits

dig = load_digits().images.astype(np.float32) / 16 * 2 - 1        # de 0..16 a -1..1, forma: (1797, 8, 8)
x_dig = torch.from_numpy(dig).unsqueeze(1)                         # forma: (1797, 1, 8, 8)

class GenConv(nn.Module):
    def __init__(self):
        super().__init__()
        self.lineal = nn.Linear(32, 128 * 2 * 2)                   # ruido de 32 números → mapa 128×2×2
        self.red = nn.Sequential(nn.BatchNorm2d(128), nn.ReLU(),
            nn.ConvTranspose2d(128, 64, 4, stride=2, padding=1),    # 2×2 → 4×4
            nn.BatchNorm2d(64), nn.ReLU(),
            nn.ConvTranspose2d(64, 1, 4, stride=2, padding=1),      # 4×4 → 8×8
            nn.Tanh())                                              # píxeles entre -1 y 1
    def forward(self, z):
        return self.red(self.lineal(z).view(-1, 128, 2, 2))        # forma: (lote, 1, 8, 8)

class DisConv(nn.Module):
    def __init__(self):
        super().__init__()
        self.red = nn.Sequential(
            nn.Conv2d(1, 64, 4, stride=2, padding=1), nn.LeakyReLU(0.2),                       # 8×8 → 4×4
            nn.Conv2d(64, 128, 4, stride=2, padding=1), nn.BatchNorm2d(128), nn.LeakyReLU(0.2), # 4×4 → 2×2
            nn.Flatten(), nn.Linear(128 * 2 * 2, 1))
    def forward(self, x):
        return self.red(x)                                          # forma: (lote, 1)

torch.manual_seed(0)
Gc, Dc = GenConv(), DisConv()
print('salida de G:', tuple(Gc(torch.randn(4, 32)).shape), '· salida de D:', tuple(Dc(x_dig[:4]).shape))
print('parámetros · G:', sum(p.numel() for p in Gc.parameters()), '· D:', sum(p.numel() for p in Dc.parameters()))

# %% 9 · Entrenar la GAN de dígitos
opt_g = torch.optim.Adam(Gc.parameters(), lr=2e-4, betas=(0.5, 0.999))
opt_d = torch.optim.Adam(Dc.parameters(), lr=2e-4, betas=(0.5, 0.999))
bce = nn.BCEWithLogitsLoss()
lote = 64
unos, ceros = torch.ones(lote, 1), torch.zeros(lote, 1)
z_fijo = torch.randn(16, 32)                                        # el mismo ruido para comparar fotos
for paso in range(1, 3001):
    x = x_dig[torch.randint(len(x_dig), (lote,))]
    falsos = Gc(torch.randn(lote, 32))
    perdida_d = bce(Dc(x), unos) + bce(Dc(falsos.detach()), ceros)
    opt_d.zero_grad(); perdida_d.backward(); opt_d.step()
    perdida_g = bce(Dc(falsos), unos)
    opt_g.zero_grad(); perdida_g.backward(); opt_g.step()
    if paso % 1000 == 0:
        print(f'paso {paso} · pérdida D {perdida_d.item():.2f} · pérdida G {perdida_g.item():.2f}')

Gc.eval()                                                           # BatchNorm con sus medias guardadas
with torch.no_grad():
    muestras = Gc(z_fijo).squeeze(1).numpy()                        # forma: (16, 8, 8)
fig, ejes = plt.subplots(2, 16, figsize=(12, 1.8))
for i in range(16):
    ejes[0, i].imshow(dig[i], cmap='gray_r'); ejes[1, i].imshow(muestras[i], cmap='gray_r')
    ejes[0, i].axis('off'); ejes[1, i].axis('off')
ejes[0, 0].set_title('reales', fontsize=8, loc='left'); ejes[1, 0].set_title('generados', fontsize=8, loc='left')
plt.show()

# %% 10 · Dos errores típicos
try:
    bce(Dc(x_dig[:8]), torch.ones(8))                               # etiquetas sin la dimensión final
except ValueError as error:
    print('ValueError:', error)

Gc.train()
falsos = Gc(torch.randn(8, 32))
perdida_d = bce(Dc(falsos), torch.zeros(8, 1))                      # ¡sin .detach()!
Gc.zero_grad(); perdida_d.backward()
fuga = sum(p.grad.abs().sum().item() for p in Gc.parameters())
print('sin detach, el paso de D deja gradientes en G: suman %.0f (deberían ser 0)' % fuga)
