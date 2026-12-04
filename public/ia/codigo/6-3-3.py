# Clase ia-6.3.3 · El bloque Transformer
# Tercer archivo del módulo ia-6.3. Copia, compacta, la atención multicabeza de ia-6.3.1
# y la rodea de lo que forma un bloque: perceptrón, conexiones residuales y normalización.

# %% 1 · La atención de ia-6.3.1, compacta
import math
import torch
import torch.nn as nn

class AtencionMulticabeza(nn.Module):          # copiada de 6-3-1.py
    def __init__(self, d, h, T_max):
        super().__init__()
        self.h, self.dk = h, d // h
        self.qkv, self.proy = nn.Linear(d, 3 * d), nn.Linear(d, d)
        self.register_buffer('mascara', torch.tril(torch.ones(T_max, T_max, dtype=torch.bool)))

    def forward(self, x):                                   # x: (B, T, d)
        B, T, d = x.shape
        q, k, v = (t.view(B, T, self.h, self.dk).transpose(1, 2) for t in self.qkv(x).split(d, dim=2))
        S = (q @ k.transpose(-2, -1) / math.sqrt(self.dk)).masked_fill(~self.mascara[:T, :T], float('-inf'))
        y = torch.softmax(S, dim=-1) @ v                    # (B, h, T, dk)
        return self.proy(y.transpose(1, 2).reshape(B, T, d))

print('parámetros con d = 64:', sum(p.numel() for p in AtencionMulticabeza(64, 4, 32).parameters()))

# %% 2 · El perceptrón de cada posición
class MLP(nn.Module):
    def __init__(self, d):
        super().__init__()
        self.red = nn.Sequential(
            nn.Linear(d, 4 * d),       # ensanchar: (B, T, d) -> (B, T, 4d)
            nn.GELU(),                 # la no linealidad
            nn.Linear(4 * d, d),       # volver: (B, T, 4d) -> (B, T, d)
        )

    def forward(self, x):
        return self.red(x)

torch.manual_seed(0)
mlp = MLP(64)
x = torch.randn(2, 5, 64)                       # forma: (2, 5, 64)
print('salida:', tuple(mlp(x).shape))
print('parámetros:', sum(p.numel() for p in mlp.parameters()), '| fórmula 8d² + 5d =', 8 * 64**2 + 5 * 64)
# cada posición se procesa por separado: cambiar el token 3 no cambia la salida del token 0
x2 = x.clone(); x2[:, 3] = 0
print('¿token 0 igual?', torch.allclose(mlp(x)[:, 0], mlp(x2)[:, 0]))

# %% 3 · La clase Bloque
class Bloque(nn.Module):
    def __init__(self, d, h, T_max):
        super().__init__()
        self.ln1 = nn.LayerNorm(d)                  # normalización antes de la atención
        self.att = AtencionMulticabeza(d, h, T_max)
        self.ln2 = nn.LayerNorm(d)                  # normalización antes del perceptrón
        self.mlp = MLP(d)

    def forward(self, x):                           # x: (B, T, d)
        x = x + self.att(self.ln1(x))               # los tokens se comunican (y se suma lo que había)
        x = x + self.mlp(self.ln2(x))               # cada token procesa lo recibido
        return x                                    # (B, T, d): misma forma que la entrada

bloque = Bloque(d=64, h=4, T_max=32)
y = bloque(x)
print('entrada', tuple(x.shape), '-> salida', tuple(y.shape))

# %% 4 · Seguir la forma de los datos paso a paso
def seguir(bloque, x):
    print(f'{"entrada":28s}', tuple(x.shape))
    a = bloque.ln1(x);              print(f'{"ln1":28s}', tuple(a.shape))
    q = bloque.att.qkv(a);          print(f'{"att.qkv (Q, K y V juntas)":28s}', tuple(q.shape))
    a = bloque.att(a);              print(f'{"atención":28s}', tuple(a.shape))
    x = x + a;                      print(f'{"x + atención":28s}', tuple(x.shape))
    m = bloque.mlp.red[0](bloque.ln2(x)); print(f'{"ln2 y primera capa del MLP":28s}', tuple(m.shape))
    x = x + bloque.mlp(bloque.ln2(x)); print(f'{"x + MLP":28s}', tuple(x.shape))

seguir(bloque, torch.randn(8, 32, 64))

# %% 5 · Contar parámetros por componente
def contar(modelo):
    total = 0
    for nombre, hijo in modelo.named_children():
        n = sum(p.numel() for p in hijo.parameters())
        total += n
        print(f'{nombre:6s} {n:>9,d}')
    print(f'{"total":6s} {total:>9,d}')
    return total

total = contar(bloque)
d = 64
print('fórmula 12d² + 13d =', 12 * d**2 + 13 * d)

# %% 6 · La fórmula, con otros tamaños
import matplotlib.pyplot as plt

for d in [128, 384, 768]:
    real = sum(p.numel() for p in Bloque(d, 4, 16).parameters())
    print(f'd = {d:4d}: contado {real:>10,d} | fórmula {12 * d**2 + 13 * d:>10,d}')
d = 384
partes = {'ln1': 2 * d, 'atención': 4 * d**2 + 4 * d, 'ln2': 2 * d, 'MLP': 8 * d**2 + 5 * d}
plt.figure(figsize=(6, 3))
plt.barh(list(partes), list(partes.values()))
plt.xlabel('parámetros (d = 384)')
plt.gca().invert_yaxis()
plt.show()

# %% 7 · Un modelo de seis bloques y los modelos conocidos
def params_gpt(n_bloques, d, V, T):
    return n_bloques * (12 * d**2 + 13 * d) + V * d + T * d + 2 * d   # bloques + tablas + LN final

print(f'6 bloques, d = 384, V = 92, T = 256:    {params_gpt(6, 384, 92, 256):>13,d}')
print(f'12 bloques, d = 768, V = 50257, T = 1024: {params_gpt(12, 768, 50257, 1024):>13,d}')
print(f'48 bloques, d = 1600, V = 50257, T = 1024: {params_gpt(48, 1600, 50257, 1024):>13,d}')

# %% 8 · ¿Por qué hacen falta los residuos y la normalización?
class BloqueVariante(Bloque):
    def __init__(self, d, h, T_max, residuo=True, norma=True):
        super().__init__(d, h, T_max)
        self.residuo, self.norma = residuo, norma

    def forward(self, x):
        n1 = self.ln1 if self.norma else nn.Identity()
        n2 = self.ln2 if self.norma else nn.Identity()
        x = (x if self.residuo else 0) + self.att(n1(x))
        x = (x if self.residuo else 0) + self.mlp(n2(x))
        return x

for residuo, norma in [(True, True), (False, True), (True, False)]:
    torch.manual_seed(0)
    pila = nn.Sequential(*[BloqueVariante(64, 4, 32, residuo, norma) for _ in range(48)])
    x = torch.randn(4, 32, 64, requires_grad=True)
    y = pila(x)
    y.pow(2).mean().backward()                       # una pérdida cualquiera
    g = pila[0].att.qkv.weight.grad.norm().item()    # cuánto gradiente llega al primer bloque
    print(f'residuo={residuo!s:5s} norma={norma!s:5s} | desviación de la salida {y.std().item():9.3f} | gradiente en el bloque 1 {g:.2e}')

# %% 9 · El mismo bloque en PyTorch
capa = nn.TransformerEncoderLayer(d_model=64, nhead=4, dim_feedforward=256, dropout=0.0,
                                  activation='gelu', batch_first=True, norm_first=True)
print('nn.TransformerEncoderLayer:', sum(p.numel() for p in capa.parameters()))
print('nuestro Bloque:            ', sum(p.numel() for p in Bloque(64, 4, 32).parameters()))
mascara = nn.Transformer.generate_square_subsequent_mask(5)    # forma: (5, 5); -inf sobre la diagonal
print(capa(torch.randn(2, 5, 64), src_mask=mascara, is_causal=True).shape)

# %% 10 · Un error típico: la normalización con otro tamaño
ln = nn.LayerNorm(32)
try:
    ln(torch.randn(2, 5, 64))
except RuntimeError as e:
    print('RuntimeError:', e)
