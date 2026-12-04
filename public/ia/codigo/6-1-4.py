# Clase ia-6.1.4 · Embeddings de palabras: el significado como dirección
# Un word2vec pequeño (skip-gram con muestreo negativo) entrenado en PyTorch
# sobre el Quijote entero (Proyecto Gutenberg, libro 2000).

# %% 1 · El problema del one-hot
import numpy as np

mini = ['rey', 'reina', 'caballo', 'asno']
uno = np.eye(len(mini))                     # forma: (4, 4); una fila por palabra

def coseno(u, v):
    return float(u @ v / (np.linalg.norm(u) * np.linalg.norm(v)))

for a, b in [('rey', 'reina'), ('rey', 'caballo'), ('caballo', 'asno')]:
    u, v = uno[mini.index(a)], uno[mini.index(b)]
    print(f'{a:8s} {b:8s} coseno = {coseno(u, v):.2f}   distancia = {np.linalg.norm(u - v):.3f}')

# %% 2 · Las palabras del Quijote
import re
from collections import Counter

texto = open('quijote.txt', encoding='utf-8').read().lower()
todas = re.findall(r'[a-záéíóúüñ]+', texto)        # forma: lista de 383 637 palabras
frec = Counter(todas)
vocab = [p for p, c in frec.most_common() if c >= 5]   # palabras que salen 5 veces o más
id_de = {p: i for i, p in enumerate(vocab)}
corpus = np.array([id_de[p] for p in todas if p in id_de])   # forma: (n,)
print('palabras:', len(todas), '| distintas:', len(frec), '| vocabulario (≥ 5 veces):', len(vocab))
print('las más frecuentes:', vocab[:12])

# %% 3 · Una palabra se conoce por sus vecinas
def vecinas(palabra, ventana=2, cuantas=8):
    c = Counter()
    for i in np.flatnonzero(corpus == id_de[palabra]):
        for j in range(max(0, i - ventana), min(len(corpus), i + ventana + 1)):
            if j != i:
                c[vocab[corpus[j]]] += 1
    return [p for p, _ in c.most_common(40) if frec[p] < 3000][:cuantas]   # sin las más comunes

for p in ['rocinante', 'rucio', 'dulcinea', 'toboso']:
    print(f'{p:10s}', vecinas(p))

# %% 4 · Los pares (centro, contexto) del skip-gram
import torch

rng = np.random.default_rng(0)
torch.manual_seed(0)
f = np.array([frec[p] for p in vocab]) / len(todas)    # frecuencia relativa de cada palabra
p_quedar = np.minimum(1.0, np.sqrt(1e-4 / f))          # submuestreo de las muy frecuentes
VENTANA = 3

def pares_skipgram():
    quedan = corpus[rng.random(len(corpus)) < p_quedar[corpus]]
    centros, contextos = [], []
    for d in range(1, VENTANA + 1):          # vecinas a distancia 1, 2 y 3, a ambos lados
        centros += [quedan[:-d], quedan[d:]]
        contextos += [quedan[d:], quedan[:-d]]
    return torch.tensor(np.concatenate(centros)), torch.tensor(np.concatenate(contextos))

c, x = pares_skipgram()
print('palabras tras el submuestreo:', len(c) // (2 * VENTANA) + 1, '(aprox.) | pares:', len(c))
print('ejemplo:', [(vocab[a], vocab[b]) for a, b in zip(c[:4].tolist(), x[:4].tolist())])
print('se queda «que» con probabilidad', round(p_quedar[id_de['que']], 3),
      '| «rocinante» con', round(p_quedar[id_de['rocinante']], 3))

# %% 5 · El modelo: dos tablas de vectores
import torch.nn as nn
import torch.nn.functional as F

class SkipGram(nn.Module):
    def __init__(self, V, d):
        super().__init__()
        self.centro = nn.Embedding(V, d)       # el vector de cada palabra como centro
        self.contexto = nn.Embedding(V, d)     # ... y como vecina
        nn.init.uniform_(self.centro.weight, -0.5 / d, 0.5 / d)
        nn.init.zeros_(self.contexto.weight)

    def forward(self, c, x, negativas):        # formas: (B,), (B,), (B, K)
        vc = self.centro(c)                    # (B, d)
        pos = (vc * self.contexto(x)).sum(-1)  # (B,) producto escalar con la vecina real
        neg = torch.bmm(self.contexto(negativas), vc.unsqueeze(2)).squeeze(2)   # (B, K)
        return -(F.logsigmoid(pos) + F.logsigmoid(-neg).sum(-1)).mean()

V, D, K = len(vocab), 64, 5
modelo = SkipGram(V, D)
ruido = torch.tensor(f ** 0.75 / (f ** 0.75).sum(), dtype=torch.float32)   # de dónde salen las negativas
print('parámetros:', sum(p.numel() for p in modelo.parameters()))
neg = torch.multinomial(ruido, 4 * K, replacement=True).view(4, K)
print('pérdida antes de entrenar:', round(modelo(c[:4], x[:4], neg).item(), 4), '| 6·ln 2 =', round(6 * np.log(2), 4))

# %% 6 · Entrenar [variable]
import time

opt = torch.optim.Adam(modelo.parameters(), lr=0.003)
g = torch.Generator().manual_seed(0)
B, EPOCAS = 1024, 8
t0 = time.perf_counter()
for epoca in range(EPOCAS):
    c, x = pares_skipgram()                    # cada época, un submuestreo nuevo
    orden = torch.randperm(len(c), generator=g)
    total = 0.0
    for i in range(0, len(c), B):
        idx = orden[i:i + B]
        neg = torch.multinomial(ruido, len(idx) * K, replacement=True, generator=g).view(-1, K)
        perdida = modelo(c[idx], x[idx], neg)
        opt.zero_grad()
        perdida.backward()
        opt.step()
        total += perdida.item() * len(idx)
    print(f'época {epoca + 1}: pérdida media {total / len(c):.3f}')
print(f'tiempo: {time.perf_counter() - t0:.0f} s')

# %% 7 · Las palabras más cercanas
E = modelo.centro.weight.detach().numpy()     # forma: (V, 64)
En = E / np.linalg.norm(E, axis=1, keepdims=True)   # vectores de longitud 1

def cercanas(v, n=6, excluir=()):
    sims = En @ (v / np.linalg.norm(v))        # coseno con todas las palabras
    orden = np.argsort(-sims)
    return [(vocab[i], round(float(sims[i]), 2)) for i in orden if vocab[i] not in excluir][:n]

for p in ['rocinante', 'dulcinea', 'escudero', 'dijo', 'oro', 'duque']:
    print(f'{p:10s}', cercanas(E[id_de[p]], 5, excluir=[p]))

# %% 8 · Analogías: sumar y restar vectores
def analogia(a, b, c, n=5):
    """a es a b como c es a ...: vector(b) - vector(a) + vector(c)."""
    v = En[id_de[b]] - En[id_de[a]] + En[id_de[c]]
    return cercanas(v, n, excluir=[a, b, c])

for a, b, c in [('hombre', 'rey', 'mujer'), ('hombre', 'duque', 'mujer'),
                ('quijote', 'caballero', 'sancho'), ('hijo', 'hija', 'padre')]:
    print(f'{b} - {a} + {c} =', analogia(a, b, c))
puestos = [p for p, _ in analogia('hombre', 'rey', 'mujer', n=len(vocab))]
print('puesto de «reina» en la primera:', puestos.index('reina') + 1, 'de', len(puestos))

# %% 9 · Un mapa 2D de varias familias de palabras
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA

familias = {'personas': ['padre', 'madre', 'hijo', 'hija', 'hermano', 'mujer', 'marido'],
            'números': ['dos', 'tres', 'cuatro', 'seis', 'diez', 'cien', 'mil'],
            'animales': ['caballo', 'asno', 'rucio', 'rocinante', 'mula', 'cabras', 'perro'],
            'cuerpo': ['ojos', 'cabeza', 'mano', 'boca', 'pies', 'brazo', 'barba']}
lista = [p for ps in familias.values() for p in ps]
xy = PCA(n_components=2).fit_transform(En[[id_de[p] for p in lista]])   # forma: (28, 2)
plt.figure(figsize=(7, 5.5))
k = 0
for fam, ps in familias.items():
    plt.scatter(xy[k:k + len(ps), 0], xy[k:k + len(ps), 1], label=fam)
    for p, (a, b) in zip(ps, xy[k:k + len(ps)]):
        plt.annotate(p, (a, b), fontsize=8, xytext=(3, 3), textcoords='offset points')
    k += len(ps)
plt.legend()
plt.title('Vectores de 64 dimensiones proyectados en 2D con PCA')
plt.show()

# %% 10 · Explorar los vectores: parecidos, intrusos y sesgos
def sim(a, b):
    return round(float(En[id_de[a]] @ En[id_de[b]]), 3)

print('sancho-escudero', sim('sancho', 'escudero'), '| sancho-dulcinea', sim('sancho', 'dulcinea'))
grupo = ['dos', 'tres', 'cuatro', 'caballo']
centro = En[[id_de[p] for p in grupo]].mean(0)
print('intruso en', grupo, '->', min(grupo, key=lambda p: En[id_de[p]] @ centro))
eje = En[id_de['ella']] - En[id_de['él']]            # dirección «él -> ella»
for p in ['hermosa', 'hermoso', 'doncella', 'caballero', 'valiente', 'honesta', 'discreto', 'llorar']:
    print(f'{p:10s} proyección en él→ella: {float(En[id_de[p]] @ eje):+.3f}')

# %% 11 · Un índice fuera del vocabulario
tabla = nn.Embedding(10, 3)                   # 10 palabras, vectores de 3 números
print(tabla(torch.tensor([2, 7])).shape)       # forma: (2, 3)
try:
    tabla(torch.tensor([2, 10]))               # el índice 10 no existe: van de 0 a 9
except IndexError as e:
    print('IndexError:', e)
