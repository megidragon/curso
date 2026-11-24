# Clase ia-2.3.2 · Inicialización y gradientes que se desvanecen o explotan

# %% 1 · Multiplicar cincuenta veces
import numpy as np
import matplotlib.pyplot as plt

print('0.9 ** 50 =', 0.9**50)
print('1.1 ** 50 =', 1.1**50)
print('1.0 ** 50 =', 1.0**50)

# %% 2 · Todos los pesos iguales: neuronas clonadas
rng = np.random.default_rng(0)
X = rng.uniform(-1, 1, (200, 2))                # 200 puntos inventados, forma: (200, 2)
y = (X[:, 0] * X[:, 1] > 0).astype(float)       # clase 1 si los dos signos coinciden

def entrenar_pequena(W1, W2, pasos=3000, lr=1.0):
    b1, b2 = np.zeros(W1.shape[1]), 0.0
    for _ in range(pasos):
        h = np.tanh(X @ W1 + b1)                # forma: (200, 4)
        p = 1 / (1 + np.exp(-(h @ W2 + b2)))    # forma: (200,)
        d2 = (p - y) / len(y)                   # gradiente en la salida
        dh = np.outer(d2, W2) * (1 - h**2)      # hacia atrás por tanh
        W2 = W2 - lr * h.T @ d2;  b2 = b2 - lr * d2.sum()
        W1 = W1 - lr * X.T @ dh;  b1 = b1 - lr * dh.sum(axis=0)
    return W1, np.mean((p > 0.5) == y)

W1c, acierto_c = entrenar_pequena(np.full((2, 4), 0.5), np.full(4, 0.5))
W1a, acierto_a = entrenar_pequena(rng.normal(0, 1, (2, 4)), rng.normal(0, 1, 4))
print('pesos de la capa oculta, inicio constante:\n', np.round(W1c, 3))
print('acierto con inicio constante:', acierto_c)
print('acierto con inicio aleatorio:', acierto_a)

# %% 3 · La señal atraviesa diez capas con tanh
def propagar(desv, activacion, capas=10, ancho=256, semilla=1):
    r = np.random.default_rng(semilla)
    a = r.normal(0, 1, (1000, ancho))           # 1000 entradas, forma: (1000, 256)
    salidas = []
    for _ in range(capas):
        W = r.normal(0, desv, (ancho, ancho))   # pesos con desviación «desv»
        a = activacion(a @ W)
        salidas.append(a)
    return salidas

relu = lambda z: np.maximum(0, z)
ancho = 256
inits = {'pequeña (0.01)': 0.01, 'Xavier': np.sqrt(2 / (ancho + ancho)), 'grande (1.0)': 1.0}
for nombre, desv in inits.items():
    s = propagar(desv, np.tanh)
    print(f'{nombre:15s}', ' '.join(f'{a.std():.3f}' for a in s))

# %% 4 · Histogramas de las activaciones, capa a capa
fig, ejes = plt.subplots(3, 5, figsize=(11, 6), sharey='row')
for fila, (nombre, desv) in enumerate(inits.items()):
    s = propagar(desv, np.tanh)
    for col, capa in enumerate([0, 2, 4, 6, 9]):
        ejes[fila, col].hist(s[capa].ravel(), bins=40, range=(-1, 1))
        ejes[fila, col].set_yticks([])
        if fila == 0: ejes[fila, col].set_title(f'capa {capa + 1}')
    ejes[fila, 0].set_ylabel(nombre)
plt.tight_layout()
plt.show()

# %% 5 · Con ReLU: Xavier frente a He
for nombre, desv in [('Xavier', np.sqrt(2 / (ancho + ancho))), ('He', np.sqrt(2 / ancho))]:
    s = propagar(desv, relu)
    print(f'{nombre:7s}', ' '.join(f'{a.std():.3f}' for a in s))

# %% 6 · Los gradientes, capa a capa, hacia atrás
def normas_gradiente(desv, capas=10, ancho=256, semilla=1):
    r = np.random.default_rng(semilla)
    a = r.normal(0, 1, (1000, ancho))
    Ws, entradas, zs = [], [], []
    for _ in range(capas):                      # hacia delante, guardando lo necesario
        W = r.normal(0, desv, (ancho, ancho))
        z = a @ W
        Ws.append(W); entradas.append(a); zs.append(z)
        a = relu(z)
    delta = r.normal(0, 1, a.shape) / len(a)    # gradiente inventado que llega a la salida
    normas = []
    for W, a_ant, z in zip(Ws[::-1], entradas[::-1], zs[::-1]):
        delta = delta * (z > 0)                 # derivada de ReLU
        normas.append(np.linalg.norm(delta))   # tamaño del gradiente que llega a esta capa
        delta = delta @ W.T                     # pasa a la capa anterior
    return normas[::-1]                         # de la capa 1 a la 10

for nombre, desv in [('pequeña', 0.01), ('Xavier', np.sqrt(2 / (ancho + ancho))), ('He', np.sqrt(2 / ancho))]:
    print(f'{nombre:8s}', ' '.join(f'{n:.1e}' for n in normas_gradiente(desv)))

# %% 7 · Entrenar una red de 10 capas con cada inicialización
d = np.load('mnist.npz')
Xm = d['x_entreno'][:5000].reshape(-1, 784) / 255     # forma: (5000, 784)
ym = d['y_entreno'][:5000]
Xp = d['x_prueba'][:1000].reshape(-1, 784) / 255
yp = d['y_prueba'][:1000]

def red_profunda(desv_fn, capas=10, ancho=64, epocas=8, lr=0.003, semilla=0):
    r = np.random.default_rng(semilla)
    tam = [784] + [ancho] * (capas - 1) + [10]
    Ws = [r.normal(0, desv_fn(tam[i], tam[i + 1]), (tam[i], tam[i + 1])) for i in range(capas)]
    bs = [np.zeros(t) for t in tam[1:]]
    def adelante(x):
        acts = [x]
        for i in range(capas - 1):
            acts.append(relu(acts[-1] @ Ws[i] + bs[i]))
        z = acts[-1] @ Ws[-1] + bs[-1]
        e = np.exp(z - z.max(axis=1, keepdims=True))
        return acts, e / e.sum(axis=1, keepdims=True)  # softmax
    perdidas = []
    for _ in range(epocas):
        orden = r.permutation(len(Xm))
        for k in range(0, len(Xm), 64):
            idx = orden[k:k + 64]
            acts, p = adelante(Xm[idx])
            delta = p.copy(); delta[np.arange(len(idx)), ym[idx]] -= 1; delta /= len(idx)
            for i in range(capas - 1, -1, -1):          # retropropagación
                gW, gb = acts[i].T @ delta, delta.sum(axis=0)
                if i > 0: delta = (delta @ Ws[i].T) * (acts[i] > 0)
                Ws[i] -= lr * gW; bs[i] -= lr * gb
        _, p = adelante(Xm)
        perdidas.append(-np.mean(np.log(p[np.arange(len(ym)), ym] + 1e-12)))
    _, pp = adelante(Xp)
    return perdidas, np.mean(pp.argmax(axis=1) == yp)

curvas = {}
for nombre, fn in [('pequeña (0.01)', lambda e, s: 0.01),
                  ('Xavier', lambda e, s: np.sqrt(2 / (e + s))),   # e: entradas, s: salidas
                  ('He', lambda e, s: np.sqrt(2 / e))]:
    curvas[nombre], acierto = red_profunda(fn)
    print(f'{nombre:15s} pérdida por época:', np.round(curvas[nombre], 3), ' acierto prueba:', acierto)

# %% 8 · Las curvas de pérdida
for nombre, c in curvas.items():
    plt.plot(range(1, 9), c, 'o-', label=nombre)
plt.axhline(np.log(10), color='gray', ls='--', label='ln 10 (adivinar al azar)')
plt.xlabel('época'); plt.ylabel('pérdida de entrenamiento'); plt.legend()
plt.show()

# %% 9 · Recorte del gradiente por su norma
def recortar(g, umbral):
    norma = np.linalg.norm(g)
    if norma > umbral:
        g = g * (umbral / norma)               # misma dirección, longitud = umbral
    return g

g = np.array([30.0, -40.0])                     # un gradiente «explotado», norma 50
print('recortado:', recortar(g, 5.0), ' norma:', np.linalg.norm(recortar(g, 5.0)))
print('pequeño, sin tocar:', recortar(np.array([0.3, 0.4]), 5.0))

# %% 10 · Detectar la explosión antes de que sea tarde [error]
z = np.array([10.0, 500.0, 1000.0])             # puntuaciones que han «explotado»
with np.errstate(over='raise'):                 # convierte el aviso en un error
    print(np.exp(z))
