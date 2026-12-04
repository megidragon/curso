# Clase ia-6.3.1 · Atención con varias cabezas y máscara causal
# Este archivo es el primero de los cinco del módulo ia-6.3, que construyen el mismo GPT pieza a pieza.
# Aquí nace la pieza central: la atención multicabeza con máscara causal.

# %% 1 · Recordatorio: autoatención con una sola cabeza
import math
import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
T, d = 4, 8                              # 4 tokens, cada uno con un vector de 8 números
x = torch.randn(T, d)                    # forma: (4, 8)
Wq, Wk, Wv = (torch.randn(d, d) / math.sqrt(d) for _ in range(3))
Q, K, V = x @ Wq, x @ Wk, x @ Wv         # consultas, claves y valores; cada una (4, 8)
S = Q @ K.T / math.sqrt(d)               # puntuaciones, forma: (4, 4)
P = torch.softmax(S, dim=-1)             # pesos; cada fila suma 1
Y = P @ V                                # salida, forma: (4, 8)
print(P.round(decimals=2))
print('suma de cada fila:', P.sum(dim=-1).round(decimals=4))
print('forma de la salida:', tuple(Y.shape))

# %% 2 · La máscara causal
mascara = torch.tril(torch.ones(T, T, dtype=torch.bool))  # forma: (4, 4); True = se puede mirar
print(mascara.int())
S_m = S.masked_fill(~mascara, float('-inf'))  # el futuro recibe -infinito
print(S_m.round(decimals=2))
P_m = torch.softmax(S_m, dim=-1)              # exp(-inf) = 0: peso nulo
print(P_m.round(decimals=2))

# %% 3 · Repartir las dimensiones entre las cabezas
B, T, d, h = 2, 5, 12, 3                 # lote de 2 frases, 5 tokens, d = 12, 3 cabezas
dk = d // h                              # 4 números por cabeza
x = torch.randn(B, T, d)                 # forma: (2, 5, 12)
q = nn.Linear(d, d)(x)                   # forma: (2, 5, 12)
q4 = q.view(B, T, h, dk)                 # forma: (2, 5, 3, 4): cortamos los 12 en 3 trozos de 4
qh = q4.transpose(1, 2)                  # forma: (2, 3, 5, 4): cada cabeza, su propia secuencia
print('q   ', tuple(q.shape))
print('q4  ', tuple(q4.shape))
print('qh  ', tuple(qh.shape))
juntas = qh.transpose(1, 2).reshape(B, T, d)  # deshacer: volver a pegar las cabezas
print('¿se recupera q exactamente?', torch.equal(juntas, q))

# %% 4 · El módulo de atención multicabeza con máscara
class AtencionMulticabeza(nn.Module):
    def __init__(self, d, h, T_max):
        super().__init__()
        assert d % h == 0, 'd debe ser múltiplo del número de cabezas'
        self.h, self.dk = h, d // h
        self.qkv = nn.Linear(d, 3 * d)       # Q, K y V de todas las cabezas a la vez
        self.proy = nn.Linear(d, d)          # la matriz W^O que mezcla las cabezas
        self.register_buffer('mascara', torch.tril(torch.ones(T_max, T_max, dtype=torch.bool)))

    def forward(self, x):                                  # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = self.qkv(x).split(d, dim=2)              # cada una (B, T, d)
        q, k, v = (t.view(B, T, self.h, self.dk).transpose(1, 2) for t in (q, k, v))  # (B, h, T, dk)
        S = q @ k.transpose(-2, -1) / math.sqrt(self.dk)   # (B, h, T, T)
        S = S.masked_fill(~self.mascara[:T, :T], float('-inf'))
        self.pesos = torch.softmax(S, dim=-1)              # (B, h, T, T), lo guardamos para dibujarlo
        y = self.pesos @ v                                 # (B, h, T, dk)
        y = y.transpose(1, 2).reshape(B, T, d)             # (B, T, d): cabezas pegadas de nuevo
        return self.proy(y)                                # (B, T, d)

print('clase definida')

# %% 5 · Una pasada por el módulo
torch.manual_seed(1)
att = AtencionMulticabeza(d=32, h=4, T_max=16)
x = torch.randn(2, 6, 32)                # forma: (2, 6, 32)
y = att(x)
print('entrada', tuple(x.shape), '-> salida', tuple(y.shape))
print('pesos  ', tuple(att.pesos.shape))
n_par = sum(p.numel() for p in att.parameters())
print('parámetros:', n_par, '| fórmula 4d² + 4d =', 4 * 32**2 + 4 * 32)

# %% 6 · Prueba de causalidad: cambiar el futuro no cambia el pasado
x2 = x.clone()
x2[:, 4] = torch.randn(2, 32)            # cambiamos solo el token de la posición 4
y2 = att(x2)
for t in range(6):
    igual = torch.allclose(y[:, t], y2[:, t])
    print(f'posición {t}: ¿salida igual? {igual}')

# %% 7 · Lo mismo con la función de PyTorch
q, k, v = att.qkv(x).split(32, dim=2)
q, k, v = (t.view(2, 6, 4, 8).transpose(1, 2) for t in (q, k, v))  # (2, 4, 6, 8)
y_pt = F.scaled_dot_product_attention(q, k, v, is_causal=True)    # (2, 4, 6, 8)
y_pt = att.proy(y_pt.transpose(1, 2).reshape(2, 6, 32))
print('forma:', tuple(y_pt.shape))
print('¿coincide con nuestra versión (hasta 1e-6)?', torch.allclose(y_pt, y, atol=1e-6))

# %% 8 · Los pesos de cada cabeza
import matplotlib.pyplot as plt

fichas = ['en', 'un', 'lugar', 'de', 'la', 'Mancha']
fig, ejes = plt.subplots(1, 4, figsize=(12, 3.2))
for i, eje in enumerate(ejes):
    eje.imshow(att.pesos[0, i].detach(), cmap='Blues', vmin=0, vmax=1)
    eje.set_title(f'cabeza {i}')
    eje.set_xticks(range(6), fichas, rotation=90)
    eje.set_yticks(range(6), fichas if i == 0 else [])
plt.tight_layout()
plt.show()

# %% 9 · Un error típico: d no es múltiplo de h
x = torch.randn(1, 5, 10)                # d = 10
try:
    x.view(1, 5, 4, 10 // 4)             # 4 cabezas de 10 // 4 = 2 números: faltan 2
except RuntimeError as e:
    print('RuntimeError:', e)
try:
    AtencionMulticabeza(d=10, h=4, T_max=8)
except AssertionError as e:
    print('AssertionError:', e)
