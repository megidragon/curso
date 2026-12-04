# Clase ia-6.3.2 · La posición: cómo sabe el modelo en qué orden van las palabras
# Segundo archivo del módulo ia-6.3. Copia, compacta, la atención multicabeza de ia-6.3.1
# y le añade lo que le falta: saber en qué posición está cada token.

# %% 1 · La atención de ia-6.3.1, compacta
import math
import torch
import torch.nn as nn

class AtencionMulticabeza(nn.Module):          # copiada de 6-3-1.py, con la máscara opcional
    def __init__(self, d, h, T_max, causal=True):
        super().__init__()
        self.h, self.dk, self.causal = h, d // h, causal
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.register_buffer('mascara', torch.tril(torch.ones(T_max, T_max, dtype=torch.bool)))

    def forward(self, x):                                   # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, self.dk).transpose(1, 2) for t in self.qkv(x).split(d, dim=2))
        S = q @ k.transpose(-2, -1) / math.sqrt(self.dk)    # (B, h, T, T)
        if self.causal:
            S = S.masked_fill(~self.mascara[:T, :T], float('-inf'))
        y = torch.softmax(S, dim=-1) @ v                    # (B, h, T, dk)
        return self.proy(y.transpose(1, 2).reshape(B, T, d))

torch.manual_seed(0)
palabras = ['el', 'perro', 'muerde', 'al', 'hombre']
emb = nn.Embedding(len(palabras), 16)          # un vector de 16 números por palabra
att = AtencionMulticabeza(d=16, h=2, T_max=8, causal=False)  # sin máscara: miramos la atención pura
print('vocabulario:', palabras)
print('parámetros de la atención:', sum(p.numel() for p in att.parameters()))

# %% 2 · Sin posiciones, el orden no importa
def ids(frase):
    return torch.tensor([[palabras.index(p) for p in frase.split()]])  # forma: (1, T)

A = ids('el perro muerde al hombre')          # forma: (1, 5)
B = ids('el hombre muerde al perro')
yA, yB = att(emb(A)), att(emb(B))              # cada una (1, 5, 16)
# 'perro' está en la posición 1 de A y en la 4 de B
print('¿misma salida para «perro»?  ', torch.allclose(yA[0, 1], yB[0, 4], atol=1e-6))
print('¿misma salida para «hombre»? ', torch.allclose(yA[0, 4], yB[0, 1], atol=1e-6))
print('¿mismo resumen de la frase?  ', torch.allclose(yA.mean(dim=1), yB.mean(dim=1), atol=1e-6))

# %% 3 · La codificación sinusoidal
def posiciones_seno(T, d):
    pos = torch.arange(T).unsqueeze(1)                       # forma: (T, 1)
    i2 = torch.arange(0, d, 2)                               # 0, 2, 4, ...: forma: (d/2,)
    frec = 1.0 / 10000 ** (i2 / d)                           # una frecuencia por pareja
    PE = torch.zeros(T, d)
    PE[:, 0::2] = torch.sin(pos * frec)                      # columnas pares: seno
    PE[:, 1::2] = torch.cos(pos * frec)                      # columnas impares: coseno
    return PE                                                # forma: (T, d)

PE = posiciones_seno(4, 8)
print(PE.round(decimals=3))

# %% 4 · El código de barras de las posiciones
import matplotlib.pyplot as plt

PE = posiciones_seno(64, 64)                   # 64 posiciones, d = 64
plt.figure(figsize=(8, 4.5))
plt.imshow(PE, cmap='RdBu', aspect='auto', vmin=-1, vmax=1)
plt.xlabel('componente del vector (0 = la más rápida)')
plt.ylabel('posición en la secuencia')
plt.colorbar(label='valor')
plt.title('Codificación sinusoidal: una fila por posición')
plt.show()

# %% 5 · Posiciones cercanas se parecen
sim = PE @ PE[20]                               # producto escalar de cada posición con la 20; forma: (64,)
print('posición 20 consigo misma:', round(sim[20].item(), 2))
print('con la 21 y la 19:        ', round(sim[21].item(), 2), round(sim[19].item(), 2))
print('con la 40:                ', round(sim[40].item(), 2))
for p in [5, 30, 50]:                           # misma distancia (3), distinta posición
    print(f'PE[{p}]·PE[{p + 3}] =', round((PE[p] @ PE[p + 3]).item(), 4))
plt.figure(figsize=(7, 3))
plt.plot(sim, marker='.')
plt.axvline(20, color='gray', ls='--')
plt.xlabel('posición')
plt.ylabel('producto escalar con la 20')
plt.show()

# %% 6 · Posiciones aprendidas: una tabla más
T_max, d = 8, 16
tabla_pos = nn.Embedding(T_max, d)              # una fila entrenable por posición; forma de los pesos: (8, 16)
print('parámetros de la tabla:', tabla_pos.weight.numel())
x = emb(A) + tabla_pos(torch.arange(5))         # (1, 5, 16) + (5, 16) -> (1, 5, 16)
print('forma tras sumar:', tuple(x.shape))
try:
    tabla_pos(torch.arange(10))                 # posiciones 8 y 9 no existen en la tabla
except IndexError as e:
    print('IndexError:', e)

# %% 7 · El barajado, ahora con posiciones
PE = posiciones_seno(8, 16)                     # forma: (8, 16)
yA = att(emb(A) + PE[:5])                       # palabras + posiciones
yB = att(emb(B) + PE[:5])
print('¿misma salida para «perro»?  ', torch.allclose(yA[0, 1], yB[0, 4], atol=1e-6))
print('¿mismo resumen de la frase?  ', torch.allclose(yA.mean(dim=1), yB.mean(dim=1), atol=1e-6))
print('diferencia media de los resúmenes:', round((yA.mean(dim=1) - yB.mean(dim=1)).abs().mean().item(), 3))

# %% 8 · Posiciones rotatorias (RoPE) en pocas líneas
def rotar(x, m):                                # x: (d,), m: posición del token
    d = x.shape[0]
    theta = 1.0 / 10000 ** (torch.arange(0, d, 2) / d)       # un ángulo base por pareja; (d/2,)
    c, s = torch.cos(m * theta), torch.sin(m * theta)
    x1, x2 = x[0::2], x[1::2]                                 # las parejas (x0, x1), (x2, x3)...
    return torch.stack([x1 * c - x2 * s, x1 * s + x2 * c], dim=1).flatten()  # cada pareja, girada

torch.manual_seed(1)
q, k = torch.randn(8), torch.randn(8)
for m, n in [(2, 5), (10, 13), (40, 43), (2, 9)]:
    punt = rotar(q, m) @ rotar(k, n)
    print(f'consulta en {m:2d}, clave en {n:2d} (distancia {n - m}): {punt.item():.4f}')
print('¿la rotación conserva la longitud?', torch.allclose(rotar(q, 7).norm(), q.norm()))
