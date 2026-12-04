# Clase ia-6.2.4 · Autoatención: consultas, claves y valores

# %% 1 · Autoatención a mano: tres tokens de dos dimensiones
import numpy as np
np.set_printoptions(precision=3, suppress=True)

X = np.array([[1.0, 0.0],                                # token 1
              [0.0, 1.0],                                # token 2
              [1.0, 1.0]])                               # token 3 · forma: (3, 2)
Q, K, V = X, X, X                                        # sin proyecciones, para empezar
S = Q @ K.T / np.sqrt(2)                                 # puntuaciones, forma: (3, 3)
A = np.exp(S) / np.exp(S).sum(axis=1, keepdims=True)     # softmax de cada fila
print('puntuaciones:\n', S)
print('pesos (cada fila suma 1):\n', A)
print('salida:\n', A @ V)

# %% 2 · Autoatención en NumPy, en doce líneas
def softmax(S):
    e = np.exp(S - S.max(axis=-1, keepdims=True))        # restar el máximo evita desbordes
    return e / e.sum(axis=-1, keepdims=True)

def autoatencion(X, Wq, Wk, Wv):
    Q, K, V = X @ Wq, X @ Wk, X @ Wv                     # consultas, claves y valores
    d_k = K.shape[-1]
    A = softmax(Q @ K.T / np.sqrt(d_k))                  # pesos, forma: (T, T)
    return A @ V, A                                      # salida, forma: (T, d_v)

rng = np.random.default_rng(0)
X5 = rng.normal(size=(5, 4))                             # 5 tokens de 4 números
Wq, Wk, Wv = rng.normal(size=(4, 3)), rng.normal(size=(4, 3)), rng.normal(size=(4, 3))
salida, A5 = autoatencion(X5, Wq, Wk, Wv)
print('entrada', X5.shape, '-> salida', salida.shape, '· pesos', A5.shape)
print('suma de cada fila de pesos:', A5.sum(axis=1))

# %% 3 · «El banco del parque»: un banco que mira a su alrededor
#            naturaleza  dinero  sustantivo  función   (vectores inventados)
palabras = {'el':       [0.0, 0.0, 0.0, 1.0], 'del':    [0.0, 0.0, 0.0, 1.0],
            'banco':    [0.5, 0.5, 1.0, 0.0], 'parque': [1.0, 0.0, 1.0, 0.0],
            'estaba':   [0.0, 0.0, 0.0, 0.5], 'mojado': [0.3, 0.0, 0.0, 0.0],
            'me':       [0.0, 0.0, 0.0, 1.0], 'dio':    [0.0, 0.2, 0.0, 0.5],
            'un':       [0.0, 0.0, 0.0, 1.0], 'préstamo': [0.0, 1.0, 1.0, 0.0]}
Wq_b = np.zeros((4, 4)); Wq_b[2, 0] = Wq_b[2, 1] = 3.0   # un sustantivo pregunta: ¿naturaleza o dinero?
Wk_b = np.diag([1.0, 1.0, 0.0, 0.0])                     # cada palabra ofrece: mi naturaleza y mi dinero
Wv_b = np.eye(4)                                         # y aporta su propio vector
for frase in ['el banco del parque estaba mojado', 'el banco me dio un préstamo']:
    Xf = np.array([palabras[p] for p in frase.split()])  # forma: (6, 4)
    salida, A = autoatencion(Xf, Wq_b, Wk_b, Wv_b)
    print(frase)
    print('  pesos de «banco»:', ' '.join(f'{p} {a:.2f}' for p, a in zip(frase.split(), A[1])))
    print('  «banco» antes:', Xf[1], '· después:', salida[1])

# %% 4 · Por qué se divide por la raíz de d_k
for d in (4, 64, 512):
    q, k = rng.normal(size=(10000, d)), rng.normal(size=(10000, d))
    productos = (q * k).sum(axis=1)                      # 10 000 productos escalares
    S8 = rng.normal(size=(1000, 8, d)) @ rng.normal(size=(1000, d, 1))   # 8 claves por consulta
    sin = softmax(S8[..., 0]).max(axis=1).mean()
    con = softmax(S8[..., 0] / np.sqrt(d)).max(axis=1).mean()
    print(f'd_k = {d:3d} · varianza del producto {productos.var():7.1f} · peso mayor medio: sin escalar {sin:.3f}, escalado {con:.3f}')

# %% 5 · Lo mismo en PyTorch
import torch
import torch.nn.functional as F

Xt = torch.tensor(np.array([palabras[p] for p in 'el banco del parque estaba mojado'.split()]), dtype=torch.float32)
Qt, Kt, Vt = Xt @ torch.tensor(Wq_b, dtype=torch.float32), Xt @ torch.tensor(Wk_b, dtype=torch.float32), Xt
A_t = torch.softmax(Qt @ Kt.T / Kt.shape[-1] ** 0.5, dim=-1)
a_mano = A_t @ Vt                                        # forma: (6, 4)
de_pytorch = F.scaled_dot_product_attention(Qt, Kt, Vt)  # la función ya hecha
print('«banco» a mano:   ', a_mano[1].numpy())
print('«banco» con SDPA: ', de_pytorch[1].numpy())
print('¿iguales?', torch.allclose(a_mano, de_pytorch, atol=1e-6))

# %% 6 · Una capa de autoatención con pesos que se aprenden
from torch import nn

class AutoAtencion(nn.Module):
    def __init__(self, d, d_k):
        super().__init__()
        self.q = nn.Linear(d, d_k, bias=False)           # W_Q
        self.k = nn.Linear(d, d_k, bias=False)           # W_K
        self.v = nn.Linear(d, d_k, bias=False)           # W_V
    def forward(self, x):                                # x: forma (lote, T, d)
        Q, K, V = self.q(x), self.k(x), self.v(x)        # formas: (lote, T, d_k)
        A = torch.softmax(Q @ K.transpose(-2, -1) / K.shape[-1] ** 0.5, dim=-1)   # (lote, T, T)
        return A @ V, A

torch.manual_seed(0)
capa = AutoAtencion(d=4, d_k=8)
lote = torch.randn(2, 6, 4)                              # 2 frases de 6 tokens de 4 números
salida, A = capa(lote)
print('entrada', tuple(lote.shape), '-> salida', tuple(salida.shape), '· pesos', tuple(A.shape))
print('parámetros:', sum(p.numel() for p in capa.parameters()))

# %% 7 · La matriz de pesos, dibujada
import matplotlib.pyplot as plt

frase = 'el banco del parque estaba mojado'.split()
_, A_b = autoatencion(np.array([palabras[p] for p in frase]), Wq_b, Wk_b, Wv_b)
plt.figure(figsize=(5.5, 4.5))
plt.imshow(A_b, cmap='Blues', vmin=0, vmax=1)
plt.xticks(range(6), frase, rotation=45)
plt.yticks(range(6), frase)
plt.xlabel('clave (a quién mira)')
plt.ylabel('consulta (quién mira)')
plt.colorbar(label='peso')
plt.show()

# %% 8 · La autoatención no sabe en qué orden van los tokens
orden = [5, 3, 1, 0, 4, 2]                               # barajamos las palabras
Xf = np.array([palabras[p] for p in frase])
salida, _ = autoatencion(Xf, Wq_b, Wk_b, Wv_b)
salida_bar, _ = autoatencion(Xf[orden], Wq_b, Wk_b, Wv_b)
print('frase barajada:', ' '.join(frase[i] for i in orden))
print('¿la salida es la misma, barajada igual?', np.allclose(salida[orden], salida_bar))

# %% 9 · Un error frecuente: olvidar trasponer K
Qe, Ke = torch.randn(6, 8), torch.randn(6, 8)
try:
    Qe @ Ke                                              # (6, 8) por (6, 8): no encajan
except RuntimeError as error:
    print('RuntimeError:', error)
print('con K.T:', tuple((Qe @ Ke.T).shape))
