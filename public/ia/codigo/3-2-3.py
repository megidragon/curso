# Clase ia-3.2.3 · LSTM y GRU: memoria con puertas

# %% 1 · Una celda LSTM de un solo número, paso a paso
import numpy as np

def sigmoide(z):
    return 1 / (1 + np.exp(-z))

# pesos de juguete: (peso de la entrada, peso del estado anterior, sesgo) para cada pieza
P = {'f': (0.0, 0.0, 2.0),     # puerta de olvido: casi siempre abierta
     'i': (1.0, 0.0, 0.0),     # puerta de entrada: se abre con x grande
     'g': (1.0, 0.0, 0.0),     # candidato: lo que se quiere escribir
     'o': (0.0, 0.0, 1.0)}     # puerta de salida: bastante abierta

def paso_lstm(x, h, c):
    z = {k: a * x + b * h + s for k, (a, b, s) in P.items()}
    f, i, o = sigmoide(z['f']), sigmoide(z['i']), sigmoide(z['o'])
    g = np.tanh(z['g'])
    c = f * c + i * g                  # la cinta: se borra un poco y se escribe un poco
    h = o * np.tanh(c)                 # lo que la celda muestra
    return h, c, (f, i, g, o)

h, c = 0.0, 0.0
for t, x in enumerate([2.0, 0.0], start=1):
    h, c, (f, i, g, o) = paso_lstm(x, h, c)
    print(f'paso {t}: x={x}  f={f:.4f} i={i:.4f} g={g:.4f} o={o:.4f}  ->  c={c:.4f}  h={h:.4f}')

# %% 2 · nn.LSTM hace la misma cuenta
import torch
from torch import nn

lstm = nn.LSTM(input_size=1, hidden_size=1, batch_first=True)
print({n: tuple(p.shape) for n, p in lstm.named_parameters()})
with torch.no_grad():                  # PyTorch apila las piezas en el orden i, f, g, o
    orden = ['i', 'f', 'g', 'o']
    lstm.weight_ih_l0.copy_(torch.tensor([[P[k][0]] for k in orden]))
    lstm.weight_hh_l0.copy_(torch.tensor([[P[k][1]] for k in orden]))
    lstm.bias_ih_l0.copy_(torch.tensor([P[k][2] for k in orden]))
    lstm.bias_hh_l0.zero_()
    salida, (h_n, c_n) = lstm(torch.tensor([[[2.0], [0.0]]]))   # forma de la entrada: (1, 2, 1)
print('h en cada paso:', np.round(salida[0, :, 0].numpy(), 4), '· c final:', round(c_n.item(), 4))

# %% 3 · ¿Cuántos parámetros tiene cada celda?
base = sum(p.numel() for p in nn.RNN(4, 32).parameters())
for celda in (nn.RNN, nn.GRU, nn.LSTM):
    capa = celda(input_size=4, hidden_size=32)
    n = sum(p.numel() for p in capa.parameters())
    print(f'{celda.__name__:5s}: {n:5d} parámetros  ({n / base:.0f} × los de la RNN)')

# %% 4 · El gradiente que llega a cada paso, con y sin puertas
import matplotlib.pyplot as plt

T = 100
torch.manual_seed(0)
x = torch.randn(1, T, 1)                                 # forma: (1, 100, 1)

def gradiente_por_paso(capa):
    entrada = x.clone().requires_grad_(True)
    estados, _ = capa(entrada)
    estados[0, -1].sum().backward()
    return entrada.grad[0, :, 0].abs()                   # forma: (100,)

torch.manual_seed(1)
casos = {'RNN simple': nn.RNN(1, 32, batch_first=True),
         'LSTM recién creada': nn.LSTM(1, 32, batch_first=True)}
torch.manual_seed(1)
abierta = nn.LSTM(1, 32, batch_first=True)
with torch.no_grad():
    abierta.bias_ih_l0[32:64] = 3.0                      # sesgo de la puerta de olvido: f ≈ 0.95
casos['LSTM con olvido abierto'] = abierta

plt.figure(figsize=(8, 3))
for nombre, capa in casos.items():
    g = gradiente_por_paso(capa)
    print(f'{nombre:24s} t=100: {g[-1]:.2e} · t=50: {g[49]:.2e} · t=1: {g[0]:.2e}')
    plt.semilogy(range(1, T + 1), g.numpy() + 1e-30, label=nombre)
plt.xlabel('paso de tiempo t')
plt.ylabel('|∂ pérdida / ∂ x_t|')
plt.legend()
plt.show()

# %% 5 · La tarea de memoria otra vez (igual que en ia-3.2.2)
def lote_memoria(n, L, generador):
    simbolos = torch.randint(0, 4, (n, L), generator=generador)
    return nn.functional.one_hot(simbolos, 4).float(), simbolos[:, 0]   # (n, L, 4) y (n,)

class Memoria(nn.Module):
    def __init__(self, celda, n_h=32, abrir=True):
        super().__init__()
        self.rnn = celda(4, n_h, batch_first=True)
        self.salida = nn.Linear(n_h, 4)
        if abrir and celda in (nn.LSTM, nn.GRU):
            with torch.no_grad():                        # segundo bloque de sesgos: olvido (LSTM) o actualización (GRU)
                self.rnn.bias_ih_l0[n_h:2 * n_h] = 3.0   # puerta casi abierta al empezar: «recuerda por defecto»
    def forward(self, x):
        estados, _ = self.rnn(x)                         # vale para RNN, GRU y LSTM
        return self.salida(estados[:, -1])

def entrenar_memoria(L, celda, pasos=400, semilla=0, abrir=True):
    torch.manual_seed(semilla)
    g = torch.Generator().manual_seed(semilla)
    modelo = Memoria(celda, abrir=abrir)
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

print(f'LSTM sin abrir la puerta, longitud 40: {entrenar_memoria(40, nn.LSTM, abrir=False):.3f}')
for L in (40, 80):
    fila = {c.__name__: entrenar_memoria(L, c) for c in (nn.RNN, nn.GRU, nn.LSTM)}
    print(f'longitud {L:2d}: ' + ' · '.join(f'{k} {v:.3f}' for k, v in fila.items()))

# %% 6 · Una serie de temperaturas (inventada)
rng = np.random.default_rng(3)
dias = np.arange(4 * 365)                                # cuatro años, un valor por día
estacion = 15 - 9 * np.cos(2 * np.pi * (dias - 15) / 365)
ruido = np.zeros(dias.size)
for d in range(2, dias.size):                            # frentes que van y vienen: pesan ayer y anteayer
    ruido[d] = 1.6 * ruido[d - 1] - 0.8 * ruido[d - 2] + rng.normal(0, 0.6)
temp = estacion + ruido                                  # forma: (1460,)
media, desv = temp[:1095].mean(), temp[:1095].std()      # con los tres primeros años
z = (temp - media) / desv                                # normalizada
L = 30
X = torch.tensor(np.stack([z[i:i + L] for i in range(len(z) - L)]), dtype=torch.float32).unsqueeze(-1)
Y = torch.tensor(z[L:], dtype=torch.float32).unsqueeze(-1)
corte = 1095 - L
x_ent, y_ent, x_pru, y_pru = X[:corte], Y[:corte], X[corte:], Y[corte:]
print('entreno:', tuple(x_ent.shape), '· prueba:', tuple(x_pru.shape))

plt.figure(figsize=(8, 2.8))
plt.plot(dias, temp, lw=0.7)
plt.axvline(1095, color='gray', ls='--')
plt.xlabel('día')
plt.ylabel('temperatura (°C)')
plt.title('Temperatura diaria inventada: 3 años para aprender, 1 para examinar')
plt.show()

# %% 7 · LSTM y GRU predicen la temperatura de mañana
class Pronostico(nn.Module):
    def __init__(self, celda):
        super().__init__()
        self.rnn = celda(1, 32, batch_first=True)
        self.salida = nn.Linear(32, 1)
    def forward(self, x):
        estados, _ = self.rnn(x)
        return self.salida(estados[:, -1])

def a_grados(e):                                         # error cuadrático medio, en °C
    return float(np.sqrt(e)) * desv

resultados = {}
for celda in (nn.RNN, nn.GRU, nn.LSTM):
    torch.manual_seed(0)
    modelo = Pronostico(celda)
    opt = torch.optim.Adam(modelo.parameters(), lr=0.005)
    for paso in range(300):
        opt.zero_grad()
        perdida = nn.functional.mse_loss(modelo(x_ent), y_ent)
        perdida.backward()
        opt.step()
    with torch.no_grad():
        pred = modelo(x_pru)
    resultados[celda.__name__] = pred
    print(f'{celda.__name__:5s}: error típico en prueba {a_grados(nn.functional.mse_loss(pred, y_pru).item()):.2f} °C')
copia = nn.functional.mse_loss(x_pru[:, -1], y_pru).item()
print(f'«mañana igual que hoy»: {a_grados(copia):.2f} °C')

# %% 8 · Cómo se ven las predicciones
plt.figure(figsize=(8, 2.8))
real = y_pru[:120, 0] * desv + media
plt.plot(real, lw=1.5, label='real')
plt.plot(resultados['LSTM'][:120, 0] * desv + media, '--', label='LSTM')
plt.plot(resultados['GRU'][:120, 0] * desv + media, ':', label='GRU')
plt.xlabel('día del año de prueba')
plt.ylabel('°C')
plt.legend()
plt.show()

# %% 9 · Un error frecuente: el estado de la LSTM son dos tensores
h0 = torch.zeros(1, 4, 32)                               # forma: (capas, lote, n_h)
lstm = nn.LSTM(1, 32, batch_first=True)
try:
    lstm(torch.randn(4, 30, 1), h0)                      # le falta c0
except Exception as error:
    print(type(error).__name__ + ':', error)
salida, (h_n, c_n) = lstm(torch.randn(4, 30, 1), (h0, torch.zeros(1, 4, 32)))
print('con (h0, c0):', tuple(salida.shape), tuple(h_n.shape), tuple(c_n.shape))
