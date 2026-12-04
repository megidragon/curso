# Clase ia-6.3.4 · Construir un GPT pequeño desde cero
# Cuarto archivo del módulo ia-6.3. Copia, compactos, la atención (ia-6.3.1), las posiciones
# aprendidas (ia-6.3.2) y el bloque (ia-6.3.3), y monta con ellos el GPT completo.

# %% 1 · El texto y su vocabulario de caracteres
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

with open('quijote.txt', encoding='utf-8') as f:
    texto = f.read()
caracteres = sorted(set(texto))                 # el vocabulario: cada carácter distinto, una vez
V = len(caracteres)
a_id = {c: i for i, c in enumerate(caracteres)}   # carácter -> número
a_car = {i: c for i, c in enumerate(caracteres)}  # número -> carácter

def codificar(s):
    return [a_id[c] for c in s]

def decodificar(ids):
    return ''.join(a_car[i] for i in ids)

print('caracteres del texto:', len(texto))
print('vocabulario V =', V)
print(codificar('En un lugar'))
print(decodificar(codificar('En un lugar')))

# %% 2 · Las piezas de las clases anteriores, compactas
class AtencionMulticabeza(nn.Module):           # de 6-3-1.py
    def __init__(self, d, h, T_max):
        super().__init__()
        self.h, self.dk = h, d // h
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.register_buffer('mascara', torch.tril(torch.ones(T_max, T_max, dtype=torch.bool)))

    def forward(self, x):                                   # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, self.dk).transpose(1, 2) for t in self.qkv(x).split(d, dim=2))
        S = (q @ k.transpose(-2, -1) / math.sqrt(self.dk)).masked_fill(~self.mascara[:T, :T], float('-inf'))
        return self.proy((torch.softmax(S, dim=-1) @ v).transpose(1, 2).reshape(B, T, d))

class Bloque(nn.Module):                        # de 6-3-3.py
    def __init__(self, d, h, T_max):
        super().__init__()
        self.ln1, self.ln2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.att = AtencionMulticabeza(d, h, T_max)
        self.mlp = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d))

    def forward(self, x):
        x = x + self.att(self.ln1(x))
        return x + self.mlp(self.ln2(x))

print('piezas listas')

# %% 3 · Los hiperparámetros de tamaño
config = dict(
    V=V,       # tamaño del vocabulario: cuántos tokens distintos hay
    T=64,      # longitud de contexto: cuántos tokens lee como mucho
    d=128,     # dimensión: cuántos números describen cada token
    h=4,       # cabezas de atención por bloque
    L=4,       # número de bloques apilados
)
for clave, valor in config.items():
    print(f'{clave} = {valor}')

# %% 4 · La clase GPT
class GPT(nn.Module):
    def __init__(self, V, T, d, h, L):
        super().__init__()
        self.T = T
        self.tok = nn.Embedding(V, d)                       # tabla de tokens: (V, d)
        self.pos = nn.Embedding(T, d)                       # tabla de posiciones: (T, d)
        self.bloques = nn.Sequential(*[Bloque(d, h, T) for _ in range(L)])
        self.ln_f = nn.LayerNorm(d)                         # normalización final
        self.cabeza = nn.Linear(d, V)                       # de d números a una puntuación por token
        self.apply(self._iniciar)

    def _iniciar(self, m):                                  # pesos pequeños, como el primer GPT
        if isinstance(m, (nn.Linear, nn.Embedding)):
            nn.init.normal_(m.weight, mean=0.0, std=0.02)
        if isinstance(m, nn.Linear) and m.bias is not None:
            nn.init.zeros_(m.bias)

    def forward(self, ids, objetivos=None):                 # ids: (B, T) números enteros
        B, T = ids.shape
        x = self.tok(ids) + self.pos(torch.arange(T))       # (B, T, d)
        x = self.bloques(x)                                 # (B, T, d)
        logits = self.cabeza(self.ln_f(x))                  # (B, T, V)
        perdida = None
        if objetivos is not None:                           # entropía cruzada sobre las B·T posiciones
            perdida = F.cross_entropy(logits.view(B * T, -1), objetivos.view(B * T))
        return logits, perdida

torch.manual_seed(0)
modelo = GPT(**config)
print(f'parámetros: {sum(p.numel() for p in modelo.parameters()):,d}')

# %% 5 · El camino de una frase y sus formas
frase = 'En un lugar de la Mancha'
ids = torch.tensor([codificar(frase)])          # forma: (1, 24)
print('ids          ', tuple(ids.shape))
x = modelo.tok(ids) + modelo.pos(torch.arange(ids.shape[1]))
print('tok + pos    ', tuple(x.shape))
x = modelo.bloques(x)
print('tras bloques ', tuple(x.shape))
logits, _ = modelo(ids)
print('logits       ', tuple(logits.shape))
print('suma de las probabilidades de la última posición:', round(torch.softmax(logits[0, -1], dim=-1).sum().item(), 4))
for nombre, hijo in modelo.named_children():
    print(f'  {nombre:8s} {sum(p.numel() for p in hijo.parameters()):>8,d}')

# %% 6 · La pérdida inicial frente a ln(V)
datos = torch.tensor(codificar(texto))          # forma: (2110705,)
g = torch.Generator().manual_seed(1)
inicio = torch.randint(len(datos) - config['T'] - 1, (32,), generator=g)   # 32 fragmentos al azar
xb = torch.stack([datos[i:i + 64] for i in inicio])                     # (32, 64): entradas
yb = torch.stack([datos[i + 1:i + 65] for i in inicio])                 # (32, 64): el carácter siguiente
_, perdida = modelo(xb, yb)
print('forma de entradas y objetivos:', tuple(xb.shape), tuple(yb.shape))
print(f'pérdida inicial: {perdida.item():.4f}')
print(f'ln(V) = ln({V}): {math.log(V):.4f}')
print(f'perplejidad e^pérdida: {math.exp(perdida.item()):.1f}')

# %% 7 · Las predicciones del modelo sin entrenar
import matplotlib.pyplot as plt

contexto = torch.tensor([codificar('En un lugar de la Manch')])
logits, _ = modelo(contexto)
p = torch.softmax(logits[0, -1], dim=-1)        # forma: (92,)
valores, indices = torch.topk(p, 5)
for v, i in zip(valores, indices):
    print(f'{a_car[i.item()]!r}: {v.item():.4f}')
print(f'P(«a») = {p[a_id["a"]].item():.4f} | 1/V = {1 / V:.4f}')
plt.figure(figsize=(8, 2.8))
plt.bar(range(V), p.detach())
plt.axhline(1 / V, color='red', ls='--', label='1/V')
plt.xlabel('número de carácter')
plt.ylabel('probabilidad')
plt.legend()
plt.show()

# %% 8 · La función de generación
@torch.no_grad()
def generar(modelo, ids, n_nuevos, generador):
    for _ in range(n_nuevos):
        ventana = ids[:, -modelo.T:]                        # como mucho, los últimos T tokens
        logits, _ = modelo(ventana)                         # (1, t, V)
        p = torch.softmax(logits[:, -1, :], dim=-1)         # solo la última posición: (1, V)
        siguiente = torch.multinomial(p, num_samples=1, generator=generador)  # (1, 1)
        ids = torch.cat([ids, siguiente], dim=1)            # añadirlo y repetir
    return ids

g = torch.Generator().manual_seed(2)
salida = generar(modelo, torch.tensor([codificar('En un lugar')]), 150, g)
print(repr(decodificar(salida[0].tolist())))

# %% 9 · Un error típico: más tokens que el contexto
largo = torch.tensor([codificar(texto[:100])])  # (1, 100): más que T = 64
try:
    modelo(largo)
except IndexError as e:
    print('IndexError:', e)
print('recortado:', tuple(modelo(largo[:, -64:])[0].shape))
