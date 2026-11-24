# Clase ia-2.1.3 · Funciones de activación
# Las «dos lunas» las genera make_moons con semilla fija: son datos inventados, no descargados.

# %% 1 · Dos capas lineales seguidas son una sola
import numpy as np

W1 = np.array([[1.0, 2.0],
               [0.0, -1.0],
               [3.0, 1.0]])                    # forma: (3, 2)  capa 1: 2 entradas -> 3 neuronas
b1 = np.array([1.0, 0.0, -2.0])                # forma: (3,)
W2 = np.array([[2.0, -1.0, 0.5]])              # forma: (1, 3)  capa 2: 3 neuronas -> 1 salida
b2 = np.array([0.5])                           # forma: (1,)
x = np.array([1.0, 2.0])                       # forma: (2,)

dos_capas = W2 @ (W1 @ x + b1) + b2            # sin activación entre medias
W = W2 @ W1                                    # forma: (1, 2)  una sola matriz
b = W2 @ b1 + b2                               # forma: (1,)    un solo sesgo
una_capa = W @ x + b
print('dos capas:', dos_capas, '| una capa:', una_capa)
print('W =', W, ' b =', b)

# %% 2 · Las funciones de activación y sus derivadas
from math import erf

def escalon(z):    return (z >= 0).astype(float)
def sigmoide(z):   return 1 / (1 + np.exp(-z))
def tanh(z):       return np.tanh(z)
def relu(z):       return np.maximum(0, z)
def leaky(z):      return np.where(z > 0, z, 0.01 * z)
Phi = np.vectorize(lambda t: 0.5 * (1 + erf(t / np.sqrt(2))))   # probabilidad acumulada normal
def gelu(z):       return z * Phi(z)

def d_sigmoide(z): s = sigmoide(z); return s * (1 - s)
def d_tanh(z):     return 1 - np.tanh(z) ** 2
def d_relu(z):     return (z > 0).astype(float)
def d_leaky(z):    return np.where(z > 0, 1.0, 0.01)

z = np.array([-3.0, -1.0, 0.0, 1.0, 3.0])      # forma: (5,)
for nombre, f in [('escalón', escalon), ('sigmoide', sigmoide), ('tanh', tanh),
                  ('ReLU', relu), ('Leaky ReLU', leaky), ('GELU', gelu)]:
    print(f'{nombre:11s}', np.round(f(z), 4))
print('derivadas en z = 0: sigmoide', d_sigmoide(0.0), '| tanh', d_tanh(0.0))

# %% 3 · Gráfica de cada activación y de su derivada
import matplotlib.pyplot as plt

zz = np.linspace(-4, 4, 401)                   # forma: (401,)
fig, (a, d) = plt.subplots(1, 2, figsize=(10, 4))
for nombre, f, df in [('sigmoide', sigmoide, d_sigmoide), ('tanh', tanh, d_tanh),
                      ('ReLU', relu, d_relu), ('GELU', gelu, None)]:
    a.plot(zz, f(zz), label=nombre)
    if df is not None:
        d.plot(zz, df(zz), label=nombre)
a.set_title('activaciones'); a.set_xlabel('z'); a.set_ylim(-1.5, 3); a.legend(); a.grid(alpha=0.3)
d.set_title('derivadas'); d.set_xlabel('z'); d.set_ylim(-0.1, 1.2); d.legend(); d.grid(alpha=0.3)
plt.tight_layout()
plt.show()

# %% 4 · La saturación: una neurona que deja de aprender
for zi in [0, 2, 5, 10]:
    print('z =', zi, '-> derivada de la sigmoide:', round(float(d_sigmoide(zi)), 6))

def entrenar_una(w, pasos=100, eta=1.0, x=1.0, y=0.0):
    for _ in range(pasos):
        zn = w * x
        a_ = sigmoide(zn)
        w = w - eta * (a_ - y) * d_sigmoide(zn) * x   # paso de gradiente (se deduce en ia-2.2)
    return sigmoide(w * x)

for w0 in [1.0, 6.0]:
    print('peso inicial', w0, '-> salida al empezar', round(float(sigmoide(w0)), 4),
          '| tras 100 pasos', round(float(entrenar_una(w0)), 4), '(objetivo: 0)')

# %% 5 · La misma red pequeña con cada activación
from sklearn.datasets import make_moons

Xl, yl = make_moons(n_samples=200, noise=0.2, random_state=0)   # forma: (200, 2) y (200,)
yl = yl.reshape(-1, 1)                                          # forma: (200, 1)
ACT = {'identidad': (lambda z: z, lambda z: np.ones_like(z)),
       'sigmoide': (sigmoide, d_sigmoide), 'tanh': (tanh, d_tanh),
       'ReLU': (relu, d_relu), 'Leaky ReLU': (leaky, d_leaky)}

def entrenar_red(act, epocas=2000, eta=0.5, ocultas=8):
    f, df = ACT[act]
    rng = np.random.default_rng(0)                              # mismos pesos iniciales para todas
    W1 = rng.normal(0, 1, (2, ocultas)); b1 = np.zeros(ocultas) # forma: (2, 8)
    W2 = rng.normal(0, 1, (ocultas, 1)); b2 = np.zeros(1)       # forma: (8, 1)
    perdidas = []
    for _ in range(epocas):                    # entrenamiento ya escrito: se explica en ia-2.2
        Z1 = Xl @ W1 + b1; H = f(Z1)           # forma: (200, 8)
        p = sigmoide(H @ W2 + b2)              # forma: (200, 1)  probabilidad de la clase 1
        perdidas.append(-np.mean(yl * np.log(p + 1e-12) + (1 - yl) * np.log(1 - p + 1e-12)))
        dZ2 = (p - yl) / len(Xl)
        dZ1 = (dZ2 @ W2.T) * df(Z1)
        W2 -= eta * H.T @ dZ2;  b2 -= eta * dZ2.sum(0)
        W1 -= eta * Xl.T @ dZ1; b1 -= eta * dZ1.sum(0)
    acierto = np.mean((p >= 0.5) == yl)
    return perdidas, acierto

curvas = {}
for act in ACT:
    curvas[act], acierto = entrenar_red(act)
    print(f'{act:11s} pérdida final {curvas[act][-1]:.3f} | acierto {acierto:.3f}')

# %% 6 · Las curvas de aprendizaje, juntas
plt.figure(figsize=(7, 4))
for act, c in curvas.items():
    plt.plot(c, label=act)
plt.xlabel('época'); plt.ylabel('entropía cruzada'); plt.ylim(0, 0.8)
plt.legend(); plt.grid(alpha=0.3)
plt.show()

# %% 7 · Lo mismo con scikit-learn
from sklearn.neural_network import MLPClassifier

for act in ['identity', 'logistic', 'tanh', 'relu']:
    red = MLPClassifier(hidden_layer_sizes=(8,), activation=act, solver='lbfgs',
                        max_iter=2000, random_state=0)
    red.fit(Xl, yl.ravel())
    print(f'{act:9s} acierto {red.score(Xl, yl.ravel()):.3f}')

# %% 8 · Un error frecuente: la sigmoide con math.exp [error]
import math
print(1 / (1 + math.exp(-(-1000))))           # z = -1000: exp(1000) no cabe en un float
