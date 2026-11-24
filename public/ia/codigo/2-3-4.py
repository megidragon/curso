# Clase ia-2.3.4 · Normalización y calendario de la tasa de aprendizaje

# %% 1 · Normalizar a mano un lote de cuatro activaciones
import numpy as np
import matplotlib.pyplot as plt

x = np.array([2.0, 4.0, 6.0, 8.0])        # una neurona, cuatro ejemplos del lote
mu = x.mean()
var = x.var()                              # varianza dividiendo entre m (no m - 1)
x_hat = (x - mu) / np.sqrt(var + 1e-5)
gamma, beta = 2.0, 1.0                     # escala y desplazamiento que aprende la red
print('media:', mu, ' varianza:', var)
print('normalizadas:', np.round(x_hat, 4))
print('salida gamma*x_hat + beta:', np.round(gamma * x_hat + beta, 4))

# %% 2 · Normalización por lotes desde cero: entrenamiento y evaluación
class NormLotes:
    def __init__(self, n, momento=0.1):
        self.gamma, self.beta = np.ones(n), np.zeros(n)
        self.media_run, self.var_run = np.zeros(n), np.ones(n)   # medias móviles
        self.momento = momento
    def adelante(self, x, entrenando):     # x, forma: (lote, n)
        if entrenando:
            mu, var = x.mean(axis=0), x.var(axis=0)              # por columna (neurona)
            self.media_run = (1 - self.momento) * self.media_run + self.momento * mu
            self.var_run = (1 - self.momento) * self.var_run + self.momento * var
        else:
            mu, var = self.media_run, self.var_run               # estadísticas guardadas
        self.x_hat = (x - mu) / np.sqrt(var + 1e-5)
        self.inv = 1 / np.sqrt(var + 1e-5)
        return self.gamma * self.x_hat + self.beta
    def atras(self, g):                    # g: gradiente respecto a la salida
        self.g_gamma = (g * self.x_hat).sum(axis=0)
        self.g_beta = g.sum(axis=0)
        gx = g * self.gamma
        m = len(g)
        return self.inv / m * (m * gx - gx.sum(axis=0) - self.x_hat * (gx * self.x_hat).sum(axis=0))

r = np.random.default_rng(0)
bn = NormLotes(3)
for _ in range(200):                        # 200 lotes de entrenamiento
    lote = r.normal([5, -2, 100], [2, 0.5, 30], (32, 3))       # forma: (32, 3)
    y_ = bn.adelante(lote, entrenando=True)
print('salida de un lote: media', np.round(y_.mean(axis=0), 3), ' desviación', np.round(y_.std(axis=0), 3))
print('medias guardadas:', np.round(bn.media_run, 2), ' desviaciones:', np.round(np.sqrt(bn.var_run), 2))
uno = np.array([[5.0, -2.0, 100.0]])        # un solo ejemplo
print('un ejemplo, modo evaluación:', np.round(bn.adelante(uno, entrenando=False), 3))
print('un ejemplo, modo entrenamiento:', bn.adelante(uno, entrenando=True))

# %% 3 · Comprobar el gradiente de la normalización por lotes
xg = r.normal(0, 1, (5, 3)); G = r.normal(0, 1, (5, 3))       # pérdida inventada: sum(G * salida)
bn2 = NormLotes(3); bn2.gamma = np.array([1.5, 0.5, 2.0])
bn2.adelante(xg, True); analitico = bn2.atras(G)
numerico = np.zeros_like(xg); h = 1e-5
for i in range(5):
    for j in range(3):
        xp, xm = xg.copy(), xg.copy(); xp[i, j] += h; xm[i, j] -= h
        numerico[i, j] = (np.sum(G * bn2.adelante(xp, True)) - np.sum(G * bn2.adelante(xm, True))) / (2 * h)
print('diferencia máxima:', f'{np.abs(analitico - numerico).max():.1e}')

# %% 4 · Normalización por capas: por fila en lugar de por columna
A = np.array([[1.0, 2.0, 3.0],
              [10.0, 20.0, 30.0],
              [0.0, 5.0, 10.0],
              [4.0, 4.0, 7.0]])              # 4 ejemplos, 3 neuronas
por_lotes = (A - A.mean(axis=0)) / np.sqrt(A.var(axis=0) + 1e-5)
por_capas = (A - A.mean(axis=1, keepdims=True)) / np.sqrt(A.var(axis=1, keepdims=True) + 1e-5)
print('por lotes (cada columna con media 0):\n', np.round(por_lotes, 3))
print('por capas (cada fila con media 0):\n', np.round(por_capas, 3))

# %% 5 · Una red con y sin normalización por lotes
d = np.load('mnist.npz')
Xe = d['x_entreno'][:5000].reshape(-1, 784) / 255; ye = d['y_entreno'][:5000]
Xv = d['x_prueba'][:2000].reshape(-1, 784) / 255;  yv = d['y_prueba'][:2000]

def red(usar_bn, tasa, epocas=4, semilla=0):
    rr = np.random.default_rng(semilla)
    tam = [784, 128, 128, 128, 10]
    W = [rr.normal(0, np.sqrt(2 / tam[i]), (tam[i], tam[i + 1])) for i in range(4)]
    b = [np.zeros(t) for t in tam[1:]]
    bns = [NormLotes(128) for _ in range(3)]
    def adelante(x, ent):
        acts, zs = [x], []
        for i in range(3):
            z = acts[-1] @ W[i] + b[i]
            if usar_bn: z = bns[i].adelante(z, ent)
            zs.append(z); acts.append(np.maximum(0, z))
        o = acts[-1] @ W[3] + b[3]
        e = np.exp(o - o.max(axis=1, keepdims=True))
        return acts, zs, e / e.sum(axis=1, keepdims=True)
    pasos = 0
    for ep in range(epocas):
        orden = rr.permutation(5000)
        for k in range(0, 5000, 64):
            idx = orden[k:k + 64]
            lr = tasa(pasos) if callable(tasa) else tasa      # tasa fija o calendario
            acts, zs, p = adelante(Xe[idx], True)
            g = p.copy(); g[np.arange(len(idx)), ye[idx]] -= 1; g /= len(idx)
            for i in range(3, -1, -1):
                gW, gb = acts[i].T @ g, g.sum(axis=0)
                if i > 0:
                    g = (g @ W[i].T) * (zs[i - 1] > 0)
                    if usar_bn:
                        g = bns[i - 1].atras(g)
                        bns[i - 1].gamma -= lr * bns[i - 1].g_gamma; bns[i - 1].beta -= lr * bns[i - 1].g_beta
                W[i] -= lr * gW; b[i] -= lr * gb
            pasos += 1
    _, _, pv = adelante(Xv, False)
    perdida = -np.mean(np.log(pv[np.arange(2000), yv] + 1e-12))
    return np.mean(pv.argmax(1) == yv), perdida

with np.errstate(all='ignore'):                # sin BN, la tasa alta produce desbordes
    for tasa in [0.05, 0.5, 2.0]:
        a0, l0 = red(False, tasa); a1, l1 = red(True, tasa)
        print(f'tasa {tasa:4}: sin BN acierto {a0:.3f} (pérdida {l0:.3f})   con BN acierto {a1:.3f} (pérdida {l1:.3f})')

# %% 6 · Calendarios de la tasa de aprendizaje
def coseno_con_calentamiento(paso, total, calent, tasa_max, tasa_min=0.0):
    if paso < calent:
        return tasa_max * (paso + 1) / calent                   # rampa lineal
    t = (paso - calent) / (total - calent)                     # de 0 a 1
    return tasa_min + 0.5 * (tasa_max - tasa_min) * (1 + np.cos(np.pi * t))

total = 316                                                    # 4 épocas de 79 pasos
pasos = np.arange(total)
fija = np.full(total, 0.1)
escalones = 0.1 * 0.5 ** (pasos // 79)                         # mitad en cada época
coseno = np.array([coseno_con_calentamiento(s, total, 30, 0.1) for s in pasos])
for curva, nombre in [(fija, 'fija'), (escalones, 'escalones'), (coseno, 'calentamiento + coseno')]:
    plt.plot(pasos, curva, label=nombre)
plt.xlabel('paso'); plt.ylabel('tasa de aprendizaje'); plt.legend()
plt.show()
print('coseno en los pasos 0, 29, 30, 173 y 315:', np.round(coseno[[0, 29, 30, 173, 315]], 4))

# %% 7 · Tasa fija frente a calentamiento + coseno
for nombre, tasa in [('fija 0.1', 0.1), ('fija 0.5', 0.5),
                     ('calentamiento + coseno, máx 0.5', lambda s: coseno_con_calentamiento(s, total, 30, 0.5))]:
    a, l = red(False, tasa)
    print(f'{nombre:32s} acierto {a:.3f}  pérdida {l:.3f}')

# %% 8 · Barrido de tasas: el test del rango
rr = np.random.default_rng(1)
W1 = rr.normal(0, np.sqrt(2 / 784), (784, 128)); W2 = rr.normal(0, np.sqrt(2 / 128), (128, 10))
tasas = np.logspace(-4, 1, 150)                                # de 0.0001 a 10, cada vez mayor
perdidas = []
for lr in tasas:
    idx = rr.integers(0, 5000, 64)
    h = np.maximum(0, Xe[idx] @ W1)
    o = h @ W2; e = np.exp(o - o.max(axis=1, keepdims=True)); p = e / e.sum(axis=1, keepdims=True)
    perdidas.append(-np.mean(np.log(p[np.arange(64), ye[idx]] + 1e-12)))
    g = p.copy(); g[np.arange(64), ye[idx]] -= 1; g /= 64
    gh = (g @ W2.T) * (h > 0)
    W2 -= lr * h.T @ g; W1 -= lr * Xe[idx].T @ gh
suave = np.convolve(perdidas, np.ones(5) / 5, mode='valid')    # media de 5 en 5
plt.semilogx(tasas[2:-2], suave)
plt.xlabel('tasa de aprendizaje (escala log)'); plt.ylabel('pérdida del minilote (suavizada)')
plt.ylim(0, 4); plt.show()
print(f'pérdida mínima con la tasa {tasas[2:-2][np.argmin(suave)]:.3f}')
print(f'primera tasa en que la pérdida supera 3: {tasas[2:-2][np.argmax(suave > 3)]:.3f}')

# %% 9 · Lo mismo con scikit-learn: calendarios de MLPClassifier
from sklearn.neural_network import MLPClassifier
import warnings
warnings.filterwarnings('ignore')
for cal in ['constant', 'invscaling', 'adaptive']:
    m_ = MLPClassifier(hidden_layer_sizes=(128,), solver='sgd', learning_rate=cal, learning_rate_init=0.1,
                       max_iter=10, random_state=0).fit(Xe, ye)
    print(f'{cal:10s} acierto validación {m_.score(Xv, yv):.3f}')
