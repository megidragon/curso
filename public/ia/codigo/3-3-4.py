# Clase ia-3.3.4 · Representaciones (embeddings) y aprendizaje contrastivo

# %% 1 · La similitud del coseno, a mano y con PyTorch
import numpy as np
import torch
from torch import nn
import torch.nn.functional as F

def coseno(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

gato = np.array([0.9, 0.8, 0.1])                        # vectores inventados de 3 números
tigre = np.array([0.7, 0.9, 0.3])
coche = np.array([0.1, 0.2, 0.9])
print(f'gato-tigre {coseno(gato, tigre):.4f} · gato-coche {coseno(gato, coche):.4f} · tigre-coche {coseno(tigre, coche):.4f}')
print(f'gato frente a 10 × gato: {coseno(gato, 10 * gato):.4f}')     # la longitud no importa
t = torch.tensor(np.stack([gato, tigre, coche]), dtype=torch.float32)  # forma: (3, 3)
print('con PyTorch:', F.cosine_similarity(t[0:1], t, dim=1).numpy().round(4))

# %% 2 · Imágenes de CIFAR-10 convertidas en embeddings
from torchvision.models import resnet18, ResNet18_Weights

datos = np.load('cifar10.npz')
nombres = ['avión', 'automóvil', 'pájaro', 'gato', 'ciervo', 'perro', 'rana', 'caballo', 'barco', 'camión']
def primeras(x, y, n):                                  # las n primeras imágenes de cada clase
    idx = np.concatenate([np.where(y == c)[0][:n] for c in range(10)])
    return x[idx], y[idx]
gal_x, gal_y = primeras(datos['x_entreno'], datos['y_entreno'], 100)   # galería: (1000, 32, 32, 3)
con_x, con_y = primeras(datos['x_prueba'], datos['y_prueba'], 20)      # consultas: (200, 32, 32, 3)

red = resnet18(weights=ResNet18_Weights.IMAGENET1K_V1)
red.fc = nn.Identity()                                  # quitamos la última capa: queda el embedding
red.eval()
media = torch.tensor([0.485, 0.456, 0.406]).view(1, 3, 1, 1)
desv = torch.tensor([0.229, 0.224, 0.225]).view(1, 3, 1, 1)
def embeddings(x):
    x = torch.from_numpy(x).permute(0, 3, 1, 2).float() / 255          # forma: (n, 3, 32, 32)
    x = F.interpolate(x, size=112, mode='bilinear', align_corners=False)  # ampliamos a 112×112
    with torch.no_grad():
        return torch.cat([red((x[i:i + 100] - media) / desv) for i in range(0, len(x), 100)])
e_gal, e_con = embeddings(gal_x), embeddings(con_x)
print('galería:', tuple(e_gal.shape), '· consultas:', tuple(e_con.shape))
print('primeros 5 números del embedding de la primera consulta:', e_con[0, :5].numpy().round(3))

# %% 3 · El buscador de imágenes parecidas
import matplotlib.pyplot as plt

def buscar(e_consultas, e_galeria, k=5):
    a = F.normalize(e_consultas, dim=1)                 # cada fila con longitud 1
    b = F.normalize(e_galeria, dim=1)
    similitud = a @ b.T                                 # cosenos, forma: (consultas, galería)
    return similitud.topk(k, dim=1)                     # los k más parecidos de cada consulta

sim, idx = buscar(e_con, e_gal)
fig, ejes = plt.subplots(4, 6, figsize=(8, 5.6))
for fila, q in enumerate([3, 47, 101, 165]):            # cuatro consultas de clases distintas
    ejes[fila, 0].imshow(con_x[q]); ejes[fila, 0].set_title('consulta: ' + nombres[con_y[q]], fontsize=8)
    for j in range(5):
        g = idx[q, j].item()
        ejes[fila, j + 1].imshow(gal_x[g])
        ejes[fila, j + 1].set_title(f'{nombres[gal_y[g]]} · {sim[q, j]:.2f}', fontsize=8)
for eje in ejes.flat:
    eje.axis('off')
plt.show()

# %% 4 · ¿Cuántos vecinos son de la misma clase?
def acierto_vecinos(e_consultas, y_consultas, e_galeria, y_galeria, k=5):
    _, idx = buscar(e_consultas, e_galeria, k)
    return (y_galeria[idx.numpy()] == y_consultas[:, None]).mean()

pix_gal = torch.from_numpy(gal_x.reshape(1000, -1).astype(np.float32))   # píxeles en bruto, forma: (1000, 3072)
pix_con = torch.from_numpy(con_x.reshape(200, -1).astype(np.float32))
print(f'vecinos de la misma clase (de 5) · con píxeles: {acierto_vecinos(pix_con, con_y, pix_gal, gal_y):.3f} · con ResNet-18: {acierto_vecinos(e_con, con_y, e_gal, gal_y):.3f}')
print('al azar se esperaría 0.100')

# %% 5 · La pérdida contrastiva, a mano
def nt_xent(z1, z2, tau=0.5):                           # z1, z2: forma (n, d), fila i = dos vistas del dato i
    z = F.normalize(torch.cat([z1, z2]), dim=1)         # forma: (2n, d)
    sim = z @ z.T / tau                                 # cosenos divididos por la temperatura
    sim.fill_diagonal_(-1e9)                            # nadie se compara consigo mismo
    n = len(z1)
    pareja = torch.cat([torch.arange(n, 2 * n), torch.arange(0, n)])   # el índice de la otra vista
    return F.cross_entropy(sim, pareja)                 # softmax: la pareja debe ganar a las demás

a = torch.tensor([[1.0, 0.0], [0.0, 1.0]])
print(f'parejas iguales y datos distintos: {nt_xent(a, a):.4f}')
print(f'parejas cruzadas (cada vista se parece a la del otro dato): {nt_xent(a, a.flip(0)):.4f}')
print(f'todo igual: {nt_xent(torch.ones(2, 2), torch.ones(2, 2)):.4f} · log(3) = {np.log(3):.4f}')

# %% 6 · Dos vistas de cada dígito
mn = np.load('mnist.npz')
x_ent = torch.from_numpy(mn['x_entreno'][:10000].astype(np.float32) / 255)   # forma: (10000, 28, 28)
x_pru = torch.from_numpy(mn['x_prueba'][:1000].astype(np.float32) / 255)     # forma: (1000, 28, 28)
y_ent, y_pru = mn['y_entreno'][:10000], mn['y_prueba'][:1000]

def aumentar(x):                                        # una versión distinta de cada imagen
    n = len(x)
    giro = (torch.rand(n) * 2 - 1) * 15 * np.pi / 180   # hasta 15 grados
    escala = 0.9 + 0.2 * torch.rand(n)                  # del 90 % al 110 %
    dx, dy = (torch.rand(n) * 2 - 1) * 0.2, (torch.rand(n) * 2 - 1) * 0.2   # hasta 3 píxeles
    c, s = escala * torch.cos(giro), escala * torch.sin(giro)
    theta = torch.stack([torch.stack([c, -s, dx], 1), torch.stack([s, c, dy], 1)], 1)   # forma: (n, 2, 3)
    rejilla = F.affine_grid(theta, (n, 1, 28, 28), align_corners=False)
    x = F.grid_sample(x[:, None], rejilla, align_corners=False)[:, 0]               # forma: (n, 28, 28)
    return (x + 0.1 * torch.randn_like(x)).clamp(0, 1).reshape(n, 784)

torch.manual_seed(0)
v1, v2 = aumentar(x_ent[:6]), aumentar(x_ent[:6])       # dos vistas de las mismas 6 imágenes
fig, ejes = plt.subplots(3, 6, figsize=(7, 3.6))
for j in range(6):
    for i, img in enumerate([x_ent[j].reshape(784), v1[j], v2[j]]):
        ejes[i, j].imshow(img.reshape(28, 28), cmap='gray_r', vmin=0, vmax=1)
        ejes[i, j].axis('off')
plt.suptitle('Arriba, el original; debajo, dos vistas aumentadas al azar')
plt.show()

# %% 7 · Aprender embeddings de dígitos sin etiquetas
codificador = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Linear(256, 64))   # el embedding
proyeccion = nn.Sequential(nn.ReLU(), nn.Linear(64, 32))                           # solo para la pérdida
azar = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Linear(256, 64))           # sin entrenar, para comparar
azar.load_state_dict(codificador.state_dict())          # mismo punto de partida
opt = torch.optim.Adam(list(codificador.parameters()) + list(proyeccion.parameters()), lr=1e-3)
for epoca in range(20):
    orden, total = torch.randperm(10000), 0.0
    for i in range(0, 10000, 250):
        xb = x_ent[orden[i:i + 250]]                    # 250 imágenes, sin etiquetas
        z1 = proyeccion(codificador(aumentar(xb)))      # primera vista
        z2 = proyeccion(codificador(aumentar(xb)))      # segunda vista
        perdida = nt_xent(z1, z2, tau=0.1)
        opt.zero_grad(); perdida.backward(); opt.step()
        total += perdida.item()
    if epoca in (0, 4, 9, 19):
        print(f'época {epoca + 1:2d} · pérdida contrastiva {total / 40:.3f}')
print(f'si no distinguiera nada, la pérdida sería log(499) = {np.log(499):.3f}')

# %% 8 · ¿Ha aprendido algo? Vecinos del mismo dígito
torch.manual_seed(1)
x_pru_aum = aumentar(x_pru)                             # consultas giradas y desplazadas, forma: (1000, 784)
planas_ent, planas_pru = x_ent.reshape(-1, 784), x_pru.reshape(-1, 784)
with torch.no_grad():
    e = {'píxeles': lambda x: x, 'red sin entrenar': azar, 'red contrastiva': codificador}
    for nombre, f in e.items():
        limpio = acierto_vecinos(f(planas_pru), y_pru, f(planas_ent), y_ent)
        movido = acierto_vecinos(f(x_pru_aum), y_pru, f(planas_ent), y_ent)
        print(f'{nombre:17s} · vecinos del mismo dígito (de 5) · consultas tal cual {limpio:.3f} · giradas y movidas {movido:.3f}')

# %% 9 · El mapa de los embeddings antes y después
from sklearn.decomposition import PCA

fig, ejes = plt.subplots(1, 2, figsize=(10, 4.2))
with torch.no_grad():
    for eje, nombre in zip(ejes, ['red sin entrenar', 'red contrastiva']):
        emb = F.normalize(e[nombre](planas_pru), dim=1).numpy()          # forma: (1000, 64)
        p2 = PCA(n_components=2).fit_transform(emb)                      # forma: (1000, 2)
        eje.scatter(p2[:, 0], p2[:, 1], c=y_pru, cmap='tab10', s=6)
        for d in range(10):
            cx, cy = np.median(p2[y_pru == d], axis=0)
            eje.text(cx, cy, str(d), fontsize=13, weight='bold', ha='center', va='center')
        eje.set_title(nombre + ' (PCA a 2D)')
plt.show()

# %% 10 · Dos errores típicos
try:
    F.cosine_similarity(torch.tensor([1.0, 2.0]), torch.tensor([2.0, 4.0]))   # vectores sueltos, dim=1 por defecto
except IndexError as error:
    print('IndexError:', error)
with torch.no_grad():
    try:
        F.cosine_similarity(e_con[:1], codificador(planas_pru[:1]))          # embeddings de dos modelos distintos
    except RuntimeError as error:
        print('RuntimeError:', error)
