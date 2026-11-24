# Clase ia-2.1.4 · El perceptrón multicapa: propagación hacia delante
# Los pesos de las redes 2-3-1 y de los «bultos» están puestos a mano; las redes grandes usan pesos al azar con semilla.

# %% 1 · Una red 2-3-1 propagada paso a paso
import numpy as np

def relu(z):
    return np.maximum(0, z)

x = np.array([1.0, 2.0])                       # forma: (2,)   la entrada
W1 = np.array([[1.0, 0.0],
               [-1.0, 1.0],
               [0.5, -1.0]])                   # forma: (3, 2) una fila por neurona oculta
b1 = np.array([0.0, -2.0, 1.0])                # forma: (3,)
W2 = np.array([[1.0, 2.0, -1.0]])              # forma: (1, 3) una fila: la neurona de salida
b2 = np.array([0.5])                           # forma: (1,)

z1 = W1 @ x + b1                               # forma: (3,)
h = relu(z1)                                   # forma: (3,)
y = W2 @ h + b2                                # forma: (1,)   salida sin activación
print('z1 =', z1, '| h =', h, '| y =', y)

# %% 2 · Una función «adelante» para cualquier número de capas
def adelante(X, capas, activaciones):
    """X: (n_ejemplos, n_entradas). capas: lista de (W, b) con W de forma (salidas, entradas)."""
    A = X
    for (W, b), g in zip(capas, activaciones):
        A = g(A @ W.T + b)                     # una capa: matriz, sesgo, activación
    return A

identidad = lambda z: z
red = [(W1, b1), (W2, b2)]
print(adelante(x.reshape(1, -1), red, [relu, identidad]))      # el mismo ejemplo: (1, 2)
lote = np.array([[1.0, 2.0], [0.0, 0.0], [3.0, -1.0], [-1.0, 1.0]])   # forma: (4, 2)
print(adelante(lote, red, [relu, identidad]))                  # forma: (4, 1)

# %% 3 · Seguir las formas en una red 784-128-10
rng = np.random.default_rng(0)
tamanos = [784, 128, 10]
capas = [(rng.normal(0, 0.05, (s, e)), np.zeros(s)) for e, s in zip(tamanos[:-1], tamanos[1:])]
def softmax(Z):
    E = np.exp(Z - Z.max(axis=1, keepdims=True))
    return E / E.sum(axis=1, keepdims=True)

X = rng.uniform(0, 1, (5, 784))                # forma: (5, 784)  cinco «imágenes» al azar
A = X
print('entrada      ', A.shape)
for i, ((W, b), g) in enumerate(zip(capas, [relu, softmax]), start=1):
    A = g(A @ W.T + b)
    print(f'tras la capa {i}', A.shape, '  W:', W.shape, ' b:', b.shape)
print('cada fila suma', A.sum(axis=1).round(6))

# %% 4 · Contar los parámetros
def contar_parametros(tamanos):
    return sum(e * s + s for e, s in zip(tamanos[:-1], tamanos[1:]))   # pesos + sesgos

for t in [[2, 3, 1], [784, 128, 10], [784, 256, 128, 10], [784, 32, 32, 32, 10]]:
    print(t, '->', contar_parametros(t), 'parámetros')
print('comprobación:', sum(W.size + b.size for W, b in capas))

# %% 5 · Comparar con una red de scikit-learn
from sklearn.datasets import load_digits
from sklearn.neural_network import MLPClassifier

Xd, yd = load_digits(return_X_y=True)          # forma: (1797, 64)  dígitos de 8x8
Xd = Xd / 16.0                                 # píxeles de 0 a 1
mlp = MLPClassifier(hidden_layer_sizes=(32,), max_iter=1000, random_state=0).fit(Xd, yd)
print('formas de coefs_:', [W.shape for W in mlp.coefs_])
print('activación de salida:', mlp.out_activation_)
capas_sk = [(W.T, b) for W, b in zip(mlp.coefs_, mlp.intercepts_)]   # trasponemos a (salidas, entradas)
P = adelante(Xd[:3], capas_sk, [relu, softmax])
print('nuestra adelante:', P.argmax(axis=1), '| predict:', mlp.predict(Xd[:3]))
print('¿mismas probabilidades?', np.allclose(P, mlp.predict_proba(Xd[:3])))

# %% 6 · Un «bulto» hecho con dos neuronas
import matplotlib.pyplot as plt

def sigmoide(z):
    return 1 / (1 + np.exp(-np.clip(z, -500, 500)))   # recortar evita el aviso de desbordamiento

def bulto(x, a, c, k=50.0, altura=1.0):
    """Dos neuronas ocultas: escalón suave que sube en a y otro que sube en c; la salida los resta."""
    return altura * (sigmoide(k * (x - a)) - sigmoide(k * (x - c)))

xs = np.linspace(0, 1, 500)                    # forma: (500,)
plt.figure(figsize=(7, 3.2))
for k in [10, 50, 200]:
    plt.plot(xs, bulto(xs, 0.4, 0.6, k), label=f'k = {k}')
plt.xlabel('x'); plt.ylabel('salida'); plt.legend(); plt.grid(alpha=0.3)
plt.show()
print('altura en el centro (k = 50):', round(float(bulto(0.5, 0.4, 0.6)), 4))

# %% 7 · Sumar bultos para imitar una curva
f = lambda x: np.sin(2 * np.pi * x) + 0.5 * x  # la curva que queremos imitar
def aproximar(x, n, k):
    bordes = np.linspace(0, 1, n + 1)          # n tramos de igual anchura
    centros = (bordes[:-1] + bordes[1:]) / 2
    return sum(bulto(x, a, c, k, f(m)) for a, c, m in zip(bordes[:-1], bordes[1:], centros))

for n in [5, 10, 20, 40]:
    error = np.max(np.abs(aproximar(xs, n, 20 * n) - f(xs))[25:-25])   # sin los bordes
    print(f'{n:2d} bultos ({2 * n:2d} neuronas ocultas): error máximo {error:.3f}')

plt.figure(figsize=(7, 3.2))
plt.plot(xs, f(xs), 'k', lw=3, label='curva objetivo')
for n in [5, 20]:
    plt.plot(xs, aproximar(xs, n, 20 * n), label=f'{n} bultos')
plt.xlabel('x'); plt.legend(); plt.grid(alpha=0.3)
plt.show()

# %% 8 · Un error frecuente: la matriz sin trasponer [error]
W_mal = W1.T                                   # forma: (2, 3) ¡una fila por entrada!
print(adelante(lote, [(W_mal, b1)], [relu]))
