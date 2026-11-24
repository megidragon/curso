# Clase ia-3.2.2 · Retropropagación en el tiempo y el problema de la memoria corta

# %% 1 · El mismo factor, multiplicado una y otra vez
import numpy as np

for u in (0.5, 0.9, 1.0, 1.1):
    fila = [u ** T for T in (1, 10, 50, 100)]          # cuánto llega de h_0 a h_T
    print(f'u = {u}:  ' + '   '.join(f'{v:.3g}' for v in fila))

# %% 2 · Retropropagación en el tiempo, desde cero
def adelante(xs, w, u):
    hs = [0.0]                                         # h_0 = 0
    for x in xs:
        hs.append(np.tanh(w * x + u * hs[-1]))
    return hs                                          # h_0, h_1, ..., h_T

def atras(xs, hs, w, u, objetivo):
    T = len(xs)
    d_h = 2 * (hs[T] - objetivo)                       # derivada de (h_T - y)² respecto a h_T
    d_w, d_u = 0.0, 0.0
    for t in range(T, 0, -1):                          # del último paso al primero
        d_z = d_h * (1 - hs[t] ** 2)                   # a través de la tanh
        d_w += d_z * xs[t - 1]                         # cada copia aporta su parte...
        d_u += d_z * hs[t - 1]                         # ...y se suman
        d_h = d_z * u                                  # lo que pasa al paso anterior
    return d_w, d_u

xs, w, u, y = [1.0, 0.5, -1.0], 0.5, 0.8, 0.3
hs = adelante(xs, w, u)
print('estados:', np.round(hs, 4))
print('gradientes a mano:', np.round(atras(xs, hs, w, u, y), 5))

import torch
w_t = torch.tensor(w, requires_grad=True)
u_t = torch.tensor(u, requires_grad=True)
h = torch.tensor(0.0)
for x in xs:
    h = torch.tanh(w_t * x + u_t * h)
((h - y) ** 2).backward()
print('gradientes de autograd:', round(w_t.grad.item(), 5), round(u_t.grad.item(), 5))

# %% 3 · Cuánto gradiente llega a cada paso
from torch import nn
import matplotlib.pyplot as plt

T = 100
torch.manual_seed(0)
x = torch.randn(1, T, 1)                               # una secuencia: forma (1, 100, 1)
plt.figure(figsize=(8, 3))
for escala in (0.5, 1.0, 2.0):
    torch.manual_seed(1)
    rnn = nn.RNN(1, 32, batch_first=True)
    with torch.no_grad():
        rnn.weight_hh_l0 *= escala                     # agrandamos o encogemos los pesos recurrentes
    entrada = x.clone().requires_grad_(True)
    estados, _ = rnn(entrada)                          # forma: (1, 100, 32)
    estados[0, -1].sum().backward()                    # una «pérdida» que solo mira el último paso
    g = entrada.grad[0, :, 0].abs()                    # forma: (100,): lo que llega a cada x_t
    print(f'escala {escala}: gradiente en t=100: {g[-1]:.2e} · t=90: {g[-11]:.2e} · t=50: {g[49]:.2e} · t=1: {g[0]:.2e}')
    plt.semilogy(range(1, T + 1), g.numpy() + 1e-30, label=f'pesos recurrentes × {escala}')
plt.xlabel('paso de tiempo t')
plt.ylabel('|∂ pérdida / ∂ x_t|')
plt.legend()
plt.show()

# %% 4 · La tarea de memoria: recordar el primer símbolo
def lote_memoria(n, L, generador):
    simbolos = torch.randint(0, 4, (n, L), generator=generador)   # forma: (n, L)
    x = nn.functional.one_hot(simbolos, 4).float()                 # forma: (n, L, 4)
    return x, simbolos[:, 0]                                       # objetivo: el primero

g = torch.Generator().manual_seed(0)
x, y = lote_memoria(3, 6, g)
print('símbolos de 3 secuencias de longitud 6:')
print(x.argmax(-1))
print('lo que hay que responder:', y.tolist())

# %% 5 · Una red recurrente simple frente a secuencias cada vez más largas
class Memoria(nn.Module):
    def __init__(self, celda=nn.RNN, n_h=32):
        super().__init__()
        self.rnn = celda(4, n_h, batch_first=True)
        self.salida = nn.Linear(n_h, 4)
    def forward(self, x):                              # x: forma (lote, L, 4)
        estados, _ = self.rnn(x)
        return self.salida(estados[:, -1])             # logits al final: forma (lote, 4)

def entrenar_memoria(L, celda=nn.RNN, pasos=400, semilla=0):
    torch.manual_seed(semilla)
    g = torch.Generator().manual_seed(semilla)
    modelo = Memoria(celda)
    opt = torch.optim.Adam(modelo.parameters(), lr=0.005)
    for _ in range(pasos):
        x, y = lote_memoria(128, L, g)
        perdida = nn.functional.cross_entropy(modelo(x), y)
        opt.zero_grad()
        perdida.backward()
        nn.utils.clip_grad_norm_(modelo.parameters(), 1.0)
        opt.step()
    x, y = lote_memoria(2000, L, torch.Generator().manual_seed(99))
    with torch.no_grad():
        return (modelo(x).argmax(1) == y).float().mean().item()

longitudes = [5, 10, 20, 40, 80]
aciertos = [entrenar_memoria(L) for L in longitudes]
for L, a in zip(longitudes, aciertos):
    print(f'longitud {L:3d}: acierto {a:.3f}')
print('acierto de quien adivina al azar: 0.250')

# %% 6 · La curva de la memoria
plt.figure(figsize=(6, 3))
plt.plot(longitudes, aciertos, 'o-')
plt.axhline(0.25, color='gray', ls='--', label='azar')
plt.xscale('log')
plt.xticks(longitudes, [str(L) for L in longitudes])
plt.xlabel('longitud de la secuencia')
plt.ylabel('acierto en prueba')
plt.ylim(0, 1.05)
plt.legend()
plt.show()

# %% 7 · Gradientes que explotan y el recorte
torch.manual_seed(1)
rnn = nn.RNN(1, 32, batch_first=True)
with torch.no_grad():
    rnn.weight_hh_l0 *= 3.0                            # pesos recurrentes muy grandes
salida = nn.Linear(32, 1)
x = torch.linspace(-1, 1, 50).reshape(1, 50, 1) * 0.01  # entrada diminuta: tanh casi lineal
estados, _ = rnn(x)
perdida = salida(estados[:, -1]).pow(2).sum()
perdida.backward()
parametros = list(rnn.parameters()) + list(salida.parameters())
norma = nn.utils.clip_grad_norm_(parametros, max_norm=1.0)
print(f'norma del gradiente antes del recorte: {norma.item():.3g}')
total = torch.sqrt(sum((p.grad ** 2).sum() for p in parametros))
print(f'norma después del recorte: {total.item():.3f}')

# %% 8 · Retropropagación truncada con detach()
torch.manual_seed(0)
rnn = nn.RNN(1, 16, batch_first=True)
serie = torch.randn(1, 60, 1)
h = None
for inicio in range(0, 60, 20):                        # tres trozos de 20 pasos
    trozo = serie[:, inicio:inicio + 20]
    estados, h = rnn(trozo, h)
    perdida = estados[:, -1].pow(2).mean()
    rnn.zero_grad()
    perdida.backward()
    print(f'trozo {inicio}-{inicio + 19}: pérdida {perdida.item():.4f} · norma del gradiente {rnn.weight_hh_l0.grad.norm():.4f}')
    h = h.detach()                                     # cortamos: el pasado ya no se retropropaga

# %% 9 · Un error frecuente: olvidar el detach()
h = None
try:
    for inicio in range(0, 60, 20):
        estados, h = rnn(serie[:, inicio:inicio + 20], h)
        estados[:, -1].pow(2).mean().backward()        # sin h.detach()
except RuntimeError as error:
    print('RuntimeError:', str(error).split('.')[0] + '.')
