# Clase ia-2.2.4 · Proyecto: una red hecha desde cero que reconoce dígitos

# %% 1 · Cargar el subconjunto de MNIST
import numpy as np

datos = np.load('mnist.npz')
x_ent, y_ent = datos['x_entreno'], datos['y_entreno']   # formas: (20000, 28, 28) y (20000,)
x_pru, y_pru = datos['x_prueba'], datos['y_prueba']     # formas: (4000, 28, 28) y (4000,)
print(x_ent.shape, y_ent.shape, x_pru.shape, y_pru.shape)
print('tipo:', x_ent.dtype, '  mínimo:', x_ent.min(), '  máximo:', x_ent.max())
print('imágenes de cada dígito:', np.bincount(y_ent))

# %% 2 · Mirar unos cuantos dígitos
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(2, 8, figsize=(8, 2.4))
for i, eje in enumerate(ejes.flat):
    eje.imshow(x_ent[i], cmap='gray_r')     # cada imagen, forma: (28, 28)
    eje.set_title(str(y_ent[i]))
    eje.axis('off')
plt.tight_layout()
plt.show()

# %% 3 · Preparar las matrices
X_ent = x_ent.reshape(-1, 784).astype(np.float64) / 255   # forma: (20000, 784), valores de 0 a 1
X_pru = x_pru.reshape(-1, 784).astype(np.float64) / 255   # forma: (4000, 784)
Y_ent = np.eye(10)[y_ent]                                 # one-hot, forma: (20000, 10)
print(X_ent.shape, X_pru.shape, Y_ent.shape)
print('etiqueta', y_ent[0], '->', Y_ent[0])

# %% 4 · Inicializar la red 784-128-10
rng = np.random.default_rng(0)
W1 = rng.normal(0, 1, (784, 128)) * np.sqrt(2 / 784)   # forma: (784, 128)
b1 = np.zeros(128)                                     # forma: (128,)
W2 = rng.normal(0, 1, (128, 10)) * np.sqrt(2 / 128)    # forma: (128, 10)
b2 = np.zeros(10)                                      # forma: (10,)
n_param = W1.size + b1.size + W2.size + b2.size
print('parámetros:', W1.size, '+', b1.size, '+', W2.size, '+', b2.size, '=', n_param)

# %% 5 · Hacia delante con un lote entero
def adelante(X, W1, b1, W2, b2):
    Z1 = X @ W1 + b1                  # forma: (lote, 128)
    H = np.maximum(0, Z1)             # ReLU, forma: (lote, 128)
    Z2 = H @ W2 + b2                  # forma: (lote, 10)
    Z2 = Z2 - Z2.max(axis=1, keepdims=True)   # restar el máximo no cambia el softmax y evita desbordes
    P = np.exp(Z2) / np.exp(Z2).sum(axis=1, keepdims=True)   # softmax, forma: (lote, 10)
    return Z1, H, P

def entropia_cruzada(P, Y):
    return -np.mean(np.sum(Y * np.log(P + 1e-12), axis=1))

Z1, H, P = adelante(X_ent[:64], W1, b1, W2, b2)
print(Z1.shape, H.shape, P.shape, ' suma de una fila de P:', P[0].sum().round(6))
print(f'pérdida inicial: {entropia_cruzada(P, Y_ent[:64]):.4f}   ln(10) = {np.log(10):.4f}')

# %% 6 · Hacia atrás en forma matricial
def atras(X, Y, Z1, H, P, W2):
    m = X.shape[0]                    # tamaño del lote
    D2 = (P - Y) / m                  # error de las salidas, forma: (lote, 10)
    gW2 = H.T @ D2                    # (128, lote) @ (lote, 10) -> (128, 10)
    gb2 = D2.sum(axis=0)              # forma: (10,)
    D1 = (D2 @ W2.T) * (Z1 > 0)       # error de la capa oculta, forma: (lote, 128)
    gW1 = X.T @ D1                    # (784, lote) @ (lote, 128) -> (784, 128)
    gb1 = D1.sum(axis=0)              # forma: (128,)
    return gW1, gb1, gW2, gb2

g = atras(X_ent[:64], Y_ent[:64], Z1, H, P, W2)
print([x.shape for x in g])

# %% 7 · Comprobar los gradientes con números
Xp, Yp = X_ent[:5], Y_ent[:5]
def L_de(W1, b1, W2, b2):
    return entropia_cruzada(adelante(Xp, W1, b1, W2, b2)[2], Yp)

Z1p, Hp, Pp = adelante(Xp, W1, b1, W2, b2)
gW1, gb1, gW2, gb2 = atras(Xp, Yp, Z1p, Hp, Pp, W2)
for (i, j) in [(300, 5), (400, 17), (500, 90)]:      # tres pesos de W1 con entrada distinta de cero
    e = np.zeros_like(W1); e[i, j] = 1e-5
    num = (L_de(W1 + e, b1, W2, b2) - L_de(W1 - e, b1, W2, b2)) / 2e-5
    print(f'W1[{i},{j}]  retro {gW1[i, j]: .8f}   numérico {num: .8f}')
e = np.zeros_like(W2); e[3, 7] = 1e-5
num = (L_de(W1, b1, W2 + e, b2) - L_de(W1, b1, W2 - e, b2)) / 2e-5
print(f'W2[3,7]    retro {gW2[3, 7]: .8f}   numérico {num: .8f}')

# %% 8 · Entrenar por minilotes
def acierto(X, y, W1, b1, W2, b2):
    return np.mean(adelante(X, W1, b1, W2, b2)[2].argmax(axis=1) == y)

tasa, lote, epocas = 0.1, 64, 10
rng = np.random.default_rng(1)
curva_perdida, curva_acierto = [], []
for epoca in range(epocas):
    orden = rng.permutation(len(X_ent))          # barajar en cada época
    for k in range(0, len(X_ent), lote):
        idx = orden[k:k + lote]
        Xb, Yb = X_ent[idx], Y_ent[idx]          # formas: (64, 784) y (64, 10)
        Z1, H, P = adelante(Xb, W1, b1, W2, b2)
        gW1, gb1, gW2, gb2 = atras(Xb, Yb, Z1, H, P, W2)
        W1 -= tasa * gW1; b1 -= tasa * gb1
        W2 -= tasa * gW2; b2 -= tasa * gb2
    perd = entropia_cruzada(adelante(X_ent, W1, b1, W2, b2)[2], Y_ent)
    curva_perdida.append(perd)
    curva_acierto.append(acierto(X_pru, y_pru, W1, b1, W2, b2))
    print(f'época {epoca + 1:2d}   pérdida {perd:.4f}   acierto en prueba {curva_acierto[-1]:.4f}')

# %% 9 · Las curvas del entrenamiento
fig, (e1, e2) = plt.subplots(1, 2, figsize=(9, 3.2))
e1.plot(range(1, epocas + 1), curva_perdida, marker='o')
e1.set_xlabel('época'); e1.set_ylabel('pérdida (entrenamiento)')
e2.plot(range(1, epocas + 1), curva_acierto, marker='o', color='tab:green')
e2.set_xlabel('época'); e2.set_ylabel('acierto (prueba)')
plt.tight_layout()
plt.show()

# %% 10 · ¿En qué se equivoca?
pred = adelante(X_pru, W1, b1, W2, b2)[2].argmax(axis=1)   # forma: (4000,)
fallos = np.flatnonzero(pred != y_pru)
print('fallos:', len(fallos), 'de', len(y_pru))
print('fallos por dígito real:', np.bincount(y_pru[fallos], minlength=10))
fig, ejes = plt.subplots(2, 8, figsize=(8, 2.6))
for eje, i in zip(ejes.flat, fallos[:16]):
    eje.imshow(x_pru[i], cmap='gray_r')
    eje.set_title(f'{y_pru[i]}→{pred[i]}')    # real → predicho
    eje.axis('off')
plt.tight_layout()
plt.show()

# %% 11 · Qué mira cada neurona oculta
fig, ejes = plt.subplots(2, 8, figsize=(8, 2.2))
for k, eje in enumerate(ejes.flat):
    w = W1[:, k].reshape(28, 28)               # los 784 pesos de la neurona k, como imagen
    lim = np.abs(w).max()
    eje.imshow(w, cmap='coolwarm', vmin=-lim, vmax=lim)
    eje.set_title(f'n.º {k}')
    eje.axis('off')
plt.tight_layout()
plt.show()

# %% 12 · Lo mismo con scikit-learn
from sklearn.neural_network import MLPClassifier
import warnings
warnings.filterwarnings('ignore')              # avisa de que 10 épocas «no han convergido»

mlp = MLPClassifier(hidden_layer_sizes=(128,), activation='relu', solver='sgd',
                    learning_rate_init=0.1, batch_size=64, max_iter=10,
                    momentum=0, alpha=0, random_state=0)
mlp.fit(X_ent, y_ent)
print(f'acierto de scikit-learn en prueba: {mlp.score(X_pru, y_pru):.4f}')
print('formas de sus pesos:', [c.shape for c in mlp.coefs_])

# %% 13 · Un error de formas [error]
Xb = X_ent[:64]                     # forma: (64, 784)
Z1 = Xb @ W1.T + b1                 # W1.T tiene forma (128, 784): no encaja
