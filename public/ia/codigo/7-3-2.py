# Clase ia-7.3.2 · Unir texto e imagen: modelos multimodales
# Un CLIP en miniatura entrenado en la clase: imágenes de CIFAR-10 emparejadas con frases en
# español generadas a partir de su etiqueta (las frases y los rasgos de cada clase los hemos
# escrito nosotros). Al final, el CLIP de verdad (openai/clip-vit-base-patch32), que se
# descarga y se ejecuta en el ordenador del alumno.

# %% 1 · Pares de imagen y texto, construidos por nosotros
import numpy as np
import torch

torch.set_num_threads(4)
datos = np.load('cifar10.npz')
x_ent = torch.from_numpy(datos['x_entreno']).permute(0, 3, 1, 2).float() / 255   # forma: (5000, 3, 32, 32)
x_pru = torch.from_numpy(datos['x_prueba']).permute(0, 3, 1, 2).float() / 255    # forma: (1000, 3, 32, 32)
y_ent, y_pru = datos['y_entreno'], datos['y_prueba']
media, desv = x_ent.mean((0, 2, 3), keepdim=True), x_ent.std((0, 2, 3), keepdim=True)
xn_ent, xn_pru = (x_ent - media) / desv, (x_pru - media) / desv

# para cada clase: (nombre con artículo, grupo, rasgos). Rasgos inventados por nosotros.
CLASES = [('un avión', 'un vehículo', ['que vuela', 'en el cielo']),
          ('un automóvil', 'un vehículo', ['en la carretera', 'con ruedas']),
          ('un pájaro', 'un animal', ['que vuela', 'con plumas']),
          ('un gato', 'un animal', ['doméstico', 'con bigotes']),
          ('un ciervo', 'un animal', ['salvaje', 'del bosque']),
          ('un perro', 'un animal', ['doméstico', 'que ladra']),
          ('una rana', 'un animal', ['verde', 'que salta']),
          ('un caballo', 'un animal', ['de granja', 'con crines']),
          ('un barco', 'un vehículo', ['en el agua', 'que flota']),
          ('un camión', 'un vehículo', ['en la carretera', 'con ruedas'])]
PLANTILLAS = ['una foto de {n}', '{n}', '{n} {r}', 'una foto de {g} {r}', '{g} {r}', 'una imagen de {n} {r}']

def frase(clase, rng):
    n, g, rasgos = CLASES[clase]
    return rng.choice(PLANTILLAS).format(n=n, g=g, r=rng.choice(rasgos))

rng = np.random.default_rng(0)
for i in range(6):
    print(f'imagen {i} ({CLASES[y_ent[i]][0]:13s}) -> «{frase(y_ent[i], rng)}»')

# %% 2 · El codificador de texto: una bolsa de palabras
import torch.nn as nn
import torch.nn.functional as F

todas = [PLANTILLAS[k].format(n=n, g=g, r=r) for n, g, rs in CLASES for r in rs for k in range(len(PLANTILLAS))]
vocab = ['<relleno>'] + sorted({p for f in todas for p in f.split()})
indice = {p: i for i, p in enumerate(vocab)}
print('vocabulario:', len(vocab), 'palabras ·', vocab[1:13], '...')

def tokenizar(frases, largo=8):                   # lista de frases -> (n, largo) de índices
    filas = [[indice[p] for p in f.split()][:largo] for f in frases]
    return torch.tensor([f + [0] * (largo - len(f)) for f in filas])

class CodificadorTexto(nn.Module):
    def __init__(self, V, d=64, d_comun=32):
        super().__init__()
        self.tabla = nn.Embedding(V, d, padding_idx=0)            # un vector por palabra
        self.proy = nn.Sequential(nn.Linear(d, d), nn.ReLU(), nn.Linear(d, d_comun))

    def forward(self, ids):                                       # ids: (n, largo)
        e = self.tabla(ids)                                       # (n, largo, d)
        hay = (ids > 0).float().unsqueeze(-1)                     # 1 donde hay palabra
        media_palabras = (e * hay).sum(1) / hay.sum(1)            # (n, d): media de las palabras
        return self.proy(media_palabras)                          # (n, d_comun)

ids = tokenizar(['una foto de un gato', 'un barco en el agua'])
print(ids)
print('salida del codificador de texto:', tuple(CodificadorTexto(len(vocab))(ids).shape))

# %% 3 · El codificador de imágenes y el modelo completo
class CodificadorImagen(nn.Module):               # la red convolucional de ia-7.3.1, sin la última capa
    def __init__(self, d_comun=32):
        super().__init__()
        self.red = nn.Sequential(
            nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(64, 128, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Flatten(), nn.Linear(128 * 4 * 4, 64), nn.ReLU(), nn.Linear(64, d_comun))

    def forward(self, x):                         # (n, 3, 32, 32) -> (n, d_comun)
        return self.red(x)

class MiniCLIP(nn.Module):
    def __init__(self, V):
        super().__init__()
        self.imagen, self.texto = CodificadorImagen(), CodificadorTexto(V)
        self.escala = nn.Parameter(torch.tensor(np.log(1 / 0.07), dtype=torch.float32))   # 1/temperatura, en logaritmo

    def forward(self, x, ids):
        I = F.normalize(self.imagen(x), dim=1)    # (n, 32), cada fila de longitud 1
        T = F.normalize(self.texto(ids), dim=1)   # (n, 32)
        return I @ T.T * self.escala.exp()        # (n, n): cosenos multiplicados por 1/temperatura

torch.manual_seed(0)
modelo = MiniCLIP(len(vocab))
print('parámetros · imagen', sum(p.numel() for p in modelo.imagen.parameters()),
      '· texto', sum(p.numel() for p in modelo.texto.parameters()))
print('logits de 3 imágenes contra 3 frases:', tuple(modelo(xn_ent[:3], tokenizar(['un gato', 'un barco', 'un perro'])).shape))

# %% 4 · La pérdida contrastiva simétrica
def perdida_clip(logits):                         # logits: (n, n), la pareja correcta en la diagonal
    correctas = torch.arange(len(logits))
    return (F.cross_entropy(logits, correctas) + F.cross_entropy(logits.T, correctas)) / 2

L = torch.tensor([[5.0, 1.0, 0.0], [0.0, 4.0, 1.0], [1.0, 0.0, 6.0]])
print(f'diagonal clara: {perdida_clip(L):.4f}')
print(f'todo igual:     {perdida_clip(torch.zeros(3, 3)):.4f} · ln 3 = {np.log(3):.4f}')
print(f'parejas cambiadas: {perdida_clip(L[[1, 2, 0]]):.4f}')

# %% 5 · Entrenar el CLIP en miniatura
def entrenar(modelo, epocas=15, lote=100, semilla=0):
    g = torch.Generator().manual_seed(semilla)
    rng = np.random.default_rng(semilla)
    opt = torch.optim.AdamW(modelo.parameters(), lr=2e-3, weight_decay=0.05)
    for epoca in range(epocas):
        orden, total = torch.randperm(5000, generator=g), 0.0
        for i in range(0, 5000, lote):
            idx = orden[i:i + lote]
            xb = xn_ent[idx]
            volteo = torch.rand(len(idx), generator=g) < 0.5
            xb = torch.where(volteo.view(-1, 1, 1, 1), xb.flip(3), xb)
            frases = [frase(c, rng) for c in y_ent[idx.numpy()]]   # una frase nueva cada vez
            perdida = perdida_clip(modelo(xb, tokenizar(frases)))
            opt.zero_grad(); perdida.backward(); opt.step()
            total += perdida.item()
        if epoca in (0, 4, 9, 14):
            print(f'época {epoca + 1:2d} · pérdida media {total / 50:.3f} · 1/temperatura {modelo.escala.exp().item():.1f}')

torch.manual_seed(0)
modelo = MiniCLIP(len(vocab))
entrenar(modelo)
print(f'si no distinguiera nada, la pérdida sería ln 100 = {np.log(100):.3f}')

# %% 6 · La matriz de similitudes
import matplotlib.pyplot as plt

modelo.eval()
elegidas = [int(np.where(y_pru == c)[0][0]) for c in range(8)]    # la primera foto de prueba de 8 clases
textos = [f'una foto de {CLASES[c][0]}' for c in range(8)]
with torch.no_grad():
    I = F.normalize(modelo.imagen(xn_pru[elegidas]), dim=1)
    T = F.normalize(modelo.texto(tokenizar(textos)), dim=1)
    S = I @ T.T                                                    # cosenos, forma: (8, 8)
fig, eje = plt.subplots(figsize=(7.5, 6))
eje.imshow(S, cmap='viridis', vmin=-1, vmax=1)
for i in range(8):
    for j in range(8):
        eje.text(j, i, f'{S[i, j]:.2f}', ha='center', va='center', fontsize=8, color='white' if S[i, j] < 0.5 else 'black')
eje.set_xticks(range(8), textos, rotation=40, ha='right', fontsize=8)
eje.set_yticks(range(8), [CLASES[c][0][3:] if c != 6 else 'rana' for c in range(8)], fontsize=8)
eje.set_ylabel('foto de prueba de…')
plt.show()
print('¿la diagonal es el máximo de cada fila?', (S.argmax(1) == torch.arange(8)).tolist())

# %% 7 · Clasificar sin haber entrenado un clasificador
def clasificar(modelo, x, descripciones):
    with torch.no_grad():
        I = F.normalize(modelo.imagen(x), dim=1)
        T = F.normalize(modelo.texto(tokenizar(descripciones)), dim=1)
    return (I @ T.T).argmax(1).numpy()           # la descripción más parecida a cada imagen

pred = clasificar(modelo, xn_pru, [f'una foto de {n}' for n, g, r in CLASES])
print(f'10 clases, descritas como «una foto de …»: acierto en las 1000 de prueba {(pred == y_pru).mean():.3f}')
for c in [0, 3, 5, 8]:
    print(f'  {CLASES[c][0]:12s} acierto {(pred[y_pru == c] == c).mean():.2f}')

# %% 8 · Categorías inventadas en el momento
es_vehiculo = np.isin(y_pru, [0, 1, 8, 9]).astype(int)
pred = clasificar(modelo, xn_pru, ['un animal', 'un vehículo'])
print(f'«un animal» frente a «un vehículo»: acierto {(pred == es_vehiculo).mean():.3f} (al azar, 0.5; siempre «animal», {1 - es_vehiculo.mean():.1f})')
vuela = np.isin(y_pru, [0, 2])
pred = clasificar(modelo, xn_pru[vuela | (y_pru == 8)], ['que vuela', 'en el agua'])
real = (y_pru[vuela | (y_pru == 8)] == 8).astype(int)
print(f'«que vuela» frente a «en el agua» (aviones, pájaros y barcos): acierto {(pred == real).mean():.3f}')
domesticos = np.isin(y_pru, [3, 5])
sub = np.isin(y_pru, [3, 4, 5, 7])
pred = clasificar(modelo, xn_pru[sub], ['un animal doméstico', 'un animal salvaje', 'un animal de granja'])
real = np.select([domesticos[sub], y_pru[sub] == 4], [0, 1], 2)
print(f'doméstico, salvaje o de granja (gatos, perros, ciervos, caballos): acierto {(pred == real).mean():.3f} (al azar, 0.333)')

# %% 9 · Un buscador de fotos por descripción
def buscar(modelo, texto, k=6):
    with torch.no_grad():
        I = F.normalize(modelo.imagen(xn_pru), dim=1)              # las 1000 fotos, (1000, 32)
        t = F.normalize(modelo.texto(tokenizar([texto])), dim=1)   # (1, 32)
    sim = (I @ t.T).squeeze(1)
    mejores = sim.topk(k)
    return mejores.indices.numpy(), mejores.values.numpy()

consultas = ['un barco en el agua', 'un animal con plumas', 'con ruedas', 'un animal de granja']
fig, ejes = plt.subplots(4, 6, figsize=(9, 6.6))
for fila, q in enumerate(consultas):
    idx, sims = buscar(modelo, q)
    for j in range(6):
        ejes[fila, j].imshow(x_pru[idx[j]].permute(1, 2, 0))
        ejes[fila, j].set_title(f'{CLASES[y_pru[idx[j]]][0][3:] if y_pru[idx[j]] != 6 else "rana"} · {sims[j]:.2f}', fontsize=8)
        ejes[fila, j].axis('off')
    ejes[fila, 0].text(-4, 16, f'«{q}»', rotation=90, va='center', ha='right', fontsize=9)
plt.show()
for q in consultas:
    idx, _ = buscar(modelo, q, k=20)
    print(f'«{q}»: clases de las 20 primeras ->', np.bincount(y_pru[idx], minlength=10).tolist())

# %% 10 · Una frase con palabras que no conoce [error]
tokenizar(['una foto de un tigre'])

# %% 11 · El CLIP de verdad, contado sin descargarlo
from transformers import CLIPConfig, CLIPModel

# valores copiados del config.json de openai/clip-vit-base-patch32 en huggingface.co
config = CLIPConfig(
    projection_dim=512, logit_scale_init_value=2.6592,
    text_config=dict(hidden_size=512, num_hidden_layers=12, num_attention_heads=8, intermediate_size=2048,
                     max_position_embeddings=77, vocab_size=49408),
    vision_config=dict(hidden_size=768, num_hidden_layers=12, num_attention_heads=12, intermediate_size=3072,
                       image_size=224, patch_size=32))
torch.manual_seed(0)
clip_vacio = CLIPModel(config)                    # misma arquitectura, pesos al azar: no se descarga nada
for nombre in ['vision_model', 'text_model', 'visual_projection', 'text_projection']:
    print(f'{nombre:18s} {sum(p.numel() for p in getattr(clip_vacio, nombre).parameters()):>12,d}')
total = sum(p.numel() for p in clip_vacio.parameters())
print(f'{"total":18s} {total:>12,d} · en float32: {total * 4 / 1e6:.0f} MB')
print(f'parches por imagen: (224 / 32)² = {(224 // 32) ** 2} · 1/temperatura inicial: e^2.6592 = {np.exp(2.6592):.2f}')

# %% 12 · Imágenes y textos con CLIP [sin-ejecutar]
import numpy as np
import torch
import skimage.data
from PIL import Image
from transformers import CLIPModel, CLIPProcessor

modelo = CLIPModel.from_pretrained('openai/clip-vit-base-patch32')       # unos 605 MB la primera vez
procesador = CLIPProcessor.from_pretrained('openai/clip-vit-base-patch32')

def foto(nombre):                                 # imágenes que vienen con scikit-image
    a = getattr(skimage.data, nombre)()
    if a.dtype == bool:
        a = a.astype(np.uint8) * 255
    return Image.fromarray(a).convert('RGB')

nombres = ['astronaut', 'chelsea', 'coffee', 'rocket', 'horse', 'camera']
imagenes = [foto(n) for n in nombres]
textos = ['a photo of an astronaut', 'a photo of a cat', 'a photo of a cup of coffee',
          'a photo of a rocket', 'a silhouette of a horse', 'a black and white photo of a camera']
entradas = procesador(text=textos, images=imagenes, return_tensors='pt', padding=True)
with torch.no_grad():
    salida = modelo(**entradas)
S = salida.image_embeds @ salida.text_embeds.T    # cosenos (los embeddings ya vienen normalizados)
print(np.round(S.numpy(), 2))                     # forma: (6, 6)
print(salida.logits_per_image.softmax(dim=1).argmax(1))   # el texto más probable de cada imagen

# %% 13 · Clasificar y buscar con categorías inventadas [sin-ejecutar]
categorias = ['a photo of something you can eat or drink', 'a photo of an animal',
              'a photo of a person', 'a photo of a vehicle or machine']
entradas = procesador(text=categorias, images=imagenes, return_tensors='pt', padding=True)
with torch.no_grad():
    probs = modelo(**entradas).logits_per_image.softmax(dim=1)          # (6 imágenes, 4 categorías)
for n, p in zip(nombres, probs):
    print(f'{n:10s} -> {categorias[p.argmax()]} ({p.max():.2f})')

consulta = procesador(text=['a black and white photograph'], return_tensors='pt', padding=True)
with torch.no_grad():
    t = modelo(**consulta, pixel_values=entradas['pixel_values']).text_embeds   # (1, 512)
    orden = (salida.image_embeds @ t.T).squeeze(1).argsort(descending=True)
print('búsqueda «a black and white photograph»:', [nombres[i] for i in orden])
