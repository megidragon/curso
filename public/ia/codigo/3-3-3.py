# Clase ia-3.3.3 · El autocodificador variacional (VAE)

# %% 1 · La divergencia KL entre dos normales, a mano
import numpy as np
import torch
from torch import nn

def kl_normal(mu, sigma):                               # KL( N(mu, sigma²) || N(0, 1) )
    return 0.5 * (sigma ** 2 + mu ** 2 - 1 - np.log(sigma ** 2))

for mu, sigma in [(0, 1), (1, 1), (0, 0.5), (2, 0.1)]:
    print(f'mu = {mu:3}, sigma = {sigma:3} · KL = {kl_normal(mu, sigma):.4f}')

rng = np.random.default_rng(0)                          # comprobación por muestreo
mu, sigma = 1.0, 0.5
x = rng.normal(mu, sigma, 200_000)                      # muestras de la nube, forma: (200000,)
log_p = -0.5 * ((x - mu) / sigma) ** 2 - np.log(sigma)  # log densidad de N(mu, sigma²) sin la constante
log_q = -0.5 * x ** 2                                   # log densidad de N(0, 1) sin la misma constante
print(f'fórmula: {kl_normal(mu, sigma):.4f} · media de log p - log q con 200 000 muestras: {(log_p - log_q).mean():.4f}')

# %% 2 · El truco de la reparametrización
mu = torch.tensor([1.0], requires_grad=True)
log_var = torch.tensor([0.0], requires_grad=True)       # log(sigma²) = 0, es decir, sigma = 1
torch.manual_seed(0)
eps = torch.randn(1)                                    # el azar, por fuera
z = mu + torch.exp(0.5 * log_var) * eps                 # z = mu + sigma · eps
(z ** 2).backward()                                     # una pérdida cualquiera que depende de z
print(f'eps = {eps.item():.4f} · z = {z.item():.4f}')
print(f'dL/dmu = {mu.grad.item():.4f} · dL/dlog_var = {log_var.grad.item():.4f}')

mu2 = torch.tensor([1.0], requires_grad=True)
z2 = torch.normal(mu2.detach(), 1.0)                    # muestrear directamente: el azar corta el camino
print('¿z2 recuerda de dónde viene?', z2.requires_grad)

# %% 3 · Datos y el VAE
from torch.utils.data import DataLoader, TensorDataset

datos = np.load('mnist.npz')
x_ent = torch.from_numpy(datos['x_entreno'][:10000].reshape(-1, 784).astype(np.float32) / 255)  # forma: (10000, 784)
y_ent = datos['y_entreno'][:10000]
x_pru = torch.from_numpy(datos['x_prueba'][:2000].reshape(-1, 784).astype(np.float32) / 255)   # forma: (2000, 784)
y_pru = datos['y_prueba'][:2000]

class VAE(nn.Module):
    def __init__(self, d_latente=2):
        super().__init__()
        self.cuerpo = nn.Sequential(nn.Linear(784, 256), nn.ReLU())
        self.media = nn.Linear(256, d_latente)          # mu de la nube
        self.log_var = nn.Linear(256, d_latente)        # log(sigma²) de la nube
        self.decodificador = nn.Sequential(nn.Linear(d_latente, 256), nn.ReLU(), nn.Linear(256, 784), nn.Sigmoid())
    def forward(self, x):                               # x: forma (lote, 784)
        h = self.cuerpo(x)
        mu, log_var = self.media(h), self.log_var(h)    # forma: (lote, d_latente) cada uno
        eps = torch.randn_like(mu)
        z = mu + torch.exp(0.5 * log_var) * eps         # reparametrización
        return self.decodificador(z), mu, log_var

def perdida_vae(x_rec, x, mu, log_var, beta=1.0):
    rec = nn.functional.binary_cross_entropy(x_rec, x, reduction='sum') / len(x)       # por imagen
    kl = 0.5 * (torch.exp(log_var) + mu ** 2 - 1 - log_var).sum() / len(x)             # por imagen
    return rec + beta * kl, rec, kl

torch.manual_seed(0)
vae = VAE()
x_rec, mu, log_var = vae(x_ent[:3])
print('formas:', tuple(x_rec.shape), tuple(mu.shape), tuple(log_var.shape))
print('parámetros:', sum(p.numel() for p in vae.parameters()))

# %% 4 · Entrenar con las dos partes de la pérdida
def entrenar(modelo, beta=1.0, epocas=20):
    torch.manual_seed(0)
    cargador = DataLoader(TensorDataset(x_ent), batch_size=128, shuffle=True)
    opt = torch.optim.Adam(modelo.parameters(), lr=1e-3)
    for epoca in range(epocas):
        suma = np.zeros(2)
        for (xb,) in cargador:
            opt.zero_grad()
            x_rec, mu, log_var = modelo(xb)
            total, rec, kl = perdida_vae(x_rec, xb, mu, log_var, beta)
            total.backward()
            opt.step()
            suma += np.array([rec.item(), kl.item()]) * len(xb)
        if epoca in (0, 4, 9, epocas - 1):
            print(f'época {epoca + 1:2d} · reconstrucción {suma[0] / len(x_ent):6.1f} · KL {suma[1] / len(x_ent):4.2f}')
    modelo.eval()

entrenar(vae)

# %% 5 · El espacio latente: nubes en torno al origen
import matplotlib.pyplot as plt

with torch.no_grad():
    _, mu_pru, lv_pru = vae(x_pru)                      # medias, forma: (2000, 2)
mu_pru, sigma_pru = mu_pru.numpy(), torch.exp(0.5 * lv_pru).numpy()
print('media de los códigos:', mu_pru.mean(axis=0).round(2), '· desviación de los códigos:', mu_pru.std(axis=0).round(2))
print('sigma típica de cada nube:', np.median(sigma_pru, axis=0).round(3))

plt.figure(figsize=(6, 5))
plt.scatter(mu_pru[:, 0], mu_pru[:, 1], c=y_pru, cmap='tab10', s=5)
plt.colorbar(ticks=range(10), label='dígito (no se usó al entrenar)')
for dig in range(10):
    cx, cy = np.median(mu_pru[y_pru == dig], axis=0)
    plt.text(cx, cy, str(dig), fontsize=13, weight='bold', ha='center', va='center')
plt.gca().add_patch(plt.Circle((0, 0), 2, fill=False, linestyle='--'))   # radio 2 de la normal estándar
plt.xlabel('$\\mu_1$'); plt.ylabel('$\\mu_2$'); plt.axis('equal')
plt.show()

# %% 6 · Recorrer una rejilla del espacio latente
n = 15
valores = np.linspace(-2.5, 2.5, n)
lienzo = np.zeros((28 * n, 28 * n))
with torch.no_grad():
    for i, b in enumerate(valores[::-1]):               # z2 de arriba abajo
        for j, a in enumerate(valores):                 # z1 de izquierda a derecha
            img = vae.decodificador(torch.tensor([[a, b]], dtype=torch.float32))
            lienzo[28 * i:28 * (i + 1), 28 * j:28 * (j + 1)] = img.reshape(28, 28).numpy()
plt.figure(figsize=(6.5, 6.5))
plt.imshow(lienzo, cmap='gray_r', extent=[-2.5, 2.5, -2.5, 2.5])
plt.xlabel('$z_1$'); plt.ylabel('$z_2$')
plt.title('Lo que dibuja el decodificador en cada punto de la rejilla')
plt.show()

# %% 7 · Generar dígitos que no existen
torch.manual_seed(3)
z_nuevos = torch.randn(16, 2)                           # 16 puntos de la normal estándar
with torch.no_grad():
    nuevos = vae.decodificador(z_nuevos)                # forma: (16, 784)
distancia = torch.cdist(nuevos, x_ent).min(dim=1).values      # a la imagen de entrenamiento más parecida
print('distancia de cada dígito generado a la imagen de entrenamiento más parecida:')
print(distancia.numpy().round(2))
print(f'para comparar, distancia típica entre una imagen de prueba y su vecina de entrenamiento: {torch.cdist(x_pru[:200], x_ent).min(dim=1).values.median():.2f}')
fig, ejes = plt.subplots(2, 8, figsize=(8, 2.3))
for k in range(16):
    ejes[k // 8, k % 8].imshow(nuevos[k].reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
    ejes[k // 8, k % 8].axis('off')
plt.suptitle('16 dígitos generados a partir de puntos al azar de N(0, I)')
plt.show()

# %% 8 · Más o menos peso para la KL
resultados = {}
for beta in [0.0, 1.0, 5.0]:
    print(f'--- beta = {beta}')
    torch.manual_seed(0)
    modelo = vae if beta == 1.0 else VAE()
    if beta != 1.0:
        entrenar(modelo, beta=beta)
    with torch.no_grad():
        x_rec, m, lv = modelo(x_pru)
        _, rec, kl = perdida_vae(x_rec, x_pru, m, lv)
    resultados[beta] = m.numpy()
    print(f'en prueba · reconstrucción {rec.item():.1f} · KL {kl.item():.2f} · extensión de los códigos {np.abs(m.numpy()).max():.1f}')

fig, ejes = plt.subplots(1, 3, figsize=(11, 3.6))
for eje, (beta, m) in zip(ejes, resultados.items()):
    eje.scatter(m[:, 0], m[:, 1], c=y_pru, cmap='tab10', s=3)
    eje.set_title(f'beta = {beta}')
    eje.set_xlabel('$\\mu_1$'); eje.set_ylabel('$\\mu_2$')
plt.show()

# %% 9 · Errores típicos
try:
    nn.functional.binary_cross_entropy(torch.tensor([1.2]), torch.tensor([1.0]))   # salida fuera de [0, 1]
except RuntimeError as error:
    print('RuntimeError:', error)
sigma_mal = torch.exp(torch.tensor([-3.0]))             # confundir log(sigma²) con log(sigma)
print('si log_var = -3 se toma como log(sigma): sigma =', round(sigma_mal.item(), 4), '· debería ser', round(torch.exp(0.5 * torch.tensor([-3.0])).item(), 4))
