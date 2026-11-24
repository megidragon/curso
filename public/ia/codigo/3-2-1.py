# Clase ia-3.2.1 · Secuencias y la red recurrente simple

# %% 1 · Una celda de un solo peso, paso a paso
import numpy as np

w, u = 0.5, 0.8                    # peso de la entrada y peso del estado anterior
xs = [1.0, 0.5, -1.0]              # la secuencia de tres números
h = 0.0                            # el estado empieza vacío
for t, x in enumerate(xs, start=1):
    h = np.tanh(w * x + u * h)     # la misma regla en cada paso
    print(f'paso {t}: x = {x:5.2f}  ->  h = {h:.4f}')

# %% 2 · El orden importa
def ultimo_estado(secuencia, w=0.5, u=0.8):
    h = 0.0
    for x in secuencia:
        h = np.tanh(w * x + u * h)
    return h

for s in ([1.0, 0.5, -1.0], [-1.0, 0.5, 1.0], [0.5, 1.0, -1.0]):
    print(s, '-> estado final', round(float(ultimo_estado(s)), 4))
print('suma de cada secuencia:', sum([1.0, 0.5, -1.0]))

# %% 3 · La celda con vectores, desde cero
rng = np.random.default_rng(0)
n_x, n_h = 1, 3                               # 1 número de entrada, estado de 3 números
W_x = rng.normal(0, 0.5, (n_h, n_x))          # forma: (3, 1)
W_h = rng.normal(0, 0.5, (n_h, n_h))          # forma: (3, 3)
b = np.zeros(n_h)                             # forma: (3,)

def rnn_numpy(X, W_x, W_h, b):
    """X: forma (T, n_x). Devuelve todos los estados, forma (T, n_h)."""
    h = np.zeros(W_h.shape[0])
    estados = []
    for x_t in X:                              # recorremos el tiempo
        h = np.tanh(W_x @ x_t + W_h @ h + b)   # la misma celda, los mismos pesos
        estados.append(h)
    return np.array(estados)

X = np.array([[1.0], [0.5], [-1.0]])          # forma: (3, 1)
H = rnn_numpy(X, W_x, W_h, b)                 # forma: (3, 3)
print('forma de los estados:', H.shape)
print(np.round(H, 4))

# %% 4 · Los datos: una onda con ruido
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
t = np.arange(1200)
onda = np.sin(2 * np.pi * t / 50) + 0.5 * np.sin(2 * np.pi * t / 23) + rng.normal(0, 0.1, t.size)
L = 30                                         # ventana: los 30 valores anteriores
ventanas = np.stack([onda[i:i + L] for i in range(len(onda) - L)])   # forma: (1170, 30)
siguiente = onda[L:]                                                 # forma: (1170,)
print('ventanas:', ventanas.shape, '· objetivos:', siguiente.shape)
print('primera ventana termina en', np.round(ventanas[0, -3:], 3), '-> objetivo', round(siguiente[0], 3))

plt.figure(figsize=(8, 2.8))
plt.plot(t[:300], onda[:300], lw=1)
plt.xlabel('paso de tiempo')
plt.ylabel('valor')
plt.title('Los 300 primeros valores de la onda (datos inventados)')
plt.show()

# %% 5 · nn.RNN hace la misma cuenta
import torch
from torch import nn

torch.manual_seed(0)
capa = nn.RNN(input_size=1, hidden_size=3, batch_first=True)
for nombre, p in capa.named_parameters():
    print(f'{nombre:12s} {tuple(p.shape)}')
with torch.no_grad():                         # le ponemos nuestros pesos
    capa.weight_ih_l0.copy_(torch.tensor(W_x, dtype=torch.float32))
    capa.weight_hh_l0.copy_(torch.tensor(W_h, dtype=torch.float32))
    capa.bias_ih_l0.zero_()
    capa.bias_hh_l0.zero_()
    salida, h_n = capa(torch.tensor(X, dtype=torch.float32).unsqueeze(0))   # entrada (1, 3, 1)
print('salida:', tuple(salida.shape), '· h_n:', tuple(h_n.shape))
print(np.round(salida[0].numpy(), 4))
print('¿igual que NumPy?', np.allclose(salida[0].numpy(), H, atol=1e-6))

# %% 6 · Una red que predice el siguiente valor
class Predictor(nn.Module):
    def __init__(self, n_h=32):
        super().__init__()
        self.rnn = nn.RNN(1, n_h, batch_first=True)
        self.salida = nn.Linear(n_h, 1)
    def forward(self, x):                     # x: forma (lote, T, 1)
        estados, _ = self.rnn(x)              # forma: (lote, T, n_h)
        return self.salida(estados[:, -1])    # solo el último paso: forma (lote, 1)

x_t = torch.tensor(ventanas, dtype=torch.float32).unsqueeze(-1)   # forma: (1170, 30, 1)
y_t = torch.tensor(siguiente, dtype=torch.float32).unsqueeze(-1)  # forma: (1170, 1)
x_ent, y_ent = x_t[:900], y_t[:900]           # el pasado para aprender
x_pru, y_pru = x_t[900:], y_t[900:]           # el futuro para examinar

torch.manual_seed(0)
modelo = Predictor()
opt = torch.optim.Adam(modelo.parameters(), lr=0.005)
ecm = nn.MSELoss()
for paso in range(1, 401):
    opt.zero_grad()
    perdida = ecm(modelo(x_ent), y_ent)
    perdida.backward()
    opt.step()
    if paso % 80 == 0:
        print(f'paso {paso:3d} · ECM de entrenamiento {perdida.item():.4f}')

# %% 7 · El examen: el futuro que no ha visto
with torch.no_grad():
    pred = modelo(x_pru)
ecm_red = ecm(pred, y_pru).item()
ecm_copia = ecm(x_pru[:, -1], y_pru).item()   # «mañana igual que hoy»
print(f'ECM en prueba · red recurrente: {ecm_red:.4f} · repetir el último valor: {ecm_copia:.4f}')
print(f'varianza del ruido que añadimos: {0.1 ** 2:.4f}')

plt.figure(figsize=(8, 2.8))
plt.plot(y_pru[:150, 0], lw=1.5, label='valor real')
plt.plot(pred[:150, 0], '--', lw=1.5, label='predicción de la red')
plt.xlabel('paso (dentro del tramo de prueba)')
plt.legend()
plt.show()

# %% 8 · Predecir muchos pasos: la red se alimenta de sí misma
with torch.no_grad():
    ventana = x_pru[0:1].clone()              # forma: (1, 30, 1)
    futuro = []
    for _ in range(100):
        v = modelo(ventana)                   # forma: (1, 1)
        futuro.append(v.item())
        ventana = torch.cat([ventana[:, 1:], v.unsqueeze(1)], dim=1)   # se desliza la ventana
futuro = np.array(futuro)
real = y_pru[:100, 0].numpy()
print('error medio absoluto en los pasos 1-10:', round(float(np.abs(futuro[:10] - real[:10]).mean()), 3))
print('error medio absoluto en los pasos 91-100:', round(float(np.abs(futuro[90:] - real[90:]).mean()), 3))

plt.figure(figsize=(8, 2.8))
plt.plot(real, lw=1.5, label='valor real')
plt.plot(futuro, '--', lw=1.5, label='la red, encadenando sus predicciones')
plt.xlabel('pasos hacia el futuro')
plt.legend()
plt.show()

# %% 9 · Un error frecuente: la última dimensión
torch.manual_seed(0)
capa = nn.RNN(input_size=1, hidden_size=8, batch_first=True)
serie = torch.randn(4, 30)                    # forma: (4, 30): falta el eje de las características
try:
    capa(serie)
except RuntimeError as error:
    print('RuntimeError:', error)
print('con unsqueeze(-1):', tuple(capa(serie.unsqueeze(-1))[0].shape))
