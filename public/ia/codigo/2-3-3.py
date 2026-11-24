# Clase ia-2.3.3 · Regularización en redes neuronales

# %% 1 · Pocos datos: mil imágenes para entrenar
import numpy as np
import matplotlib.pyplot as plt

d = np.load('mnist.npz')
Xe = d['x_entreno'][:1000].reshape(-1, 784) / 255   # forma: (1000, 784)
ye = d['y_entreno'][:1000]                          # forma: (1000,)
Xv = d['x_prueba'][:2000].reshape(-1, 784) / 255    # validación, forma: (2000, 784)
yv = d['y_prueba'][:2000]
print('entrenamiento:', Xe.shape, ' validación:', Xv.shape)
print('imágenes por dígito en entrenamiento:', np.bincount(ye))

# %% 2 · La red de ia-2.2.4, resumida (con huecos para regularizar)
def entrenar(epocas=60, l2=0.0, p_drop=0.0, aumentar=None, lr=1e-3, semilla=0):
    r = np.random.default_rng(semilla)
    tam = [784, 256, 256, 10]                        # una red «grande» para 1000 imágenes
    W = [r.normal(0, np.sqrt(2 / tam[i]), (tam[i], tam[i + 1])) for i in range(3)]
    b = [np.zeros(t) for t in tam[1:]]
    m = [np.zeros_like(p) for p in W + b]; v = [np.zeros_like(p) for p in W + b]; t = 0
    hist = {'ent': [], 'val': [], 'perd_val': []}
    def adelante(x, entrenando):
        acts, mascaras = [x], []
        for i in range(2):
            h = np.maximum(0, acts[-1] @ W[i] + b[i])
            if entrenando and p_drop > 0:            # dropout invertido (bloque 4)
                mk = (r.random(h.shape) >= p_drop) / (1 - p_drop)
                h = h * mk; mascaras.append(mk)
            else:
                mascaras.append(1.0)
            acts.append(h)
        z = acts[-1] @ W[2] + b[2]
        e = np.exp(z - z.max(axis=1, keepdims=True))
        return acts, mascaras, e / e.sum(axis=1, keepdims=True)
    for ep in range(epocas):
        Xep = aumentar(Xe, r) if aumentar else Xe    # aumento de datos (bloque 7)
        orden = r.permutation(len(Xep))
        for k in range(0, len(Xep), 64):
            idx = orden[k:k + 64]
            acts, mks, p = adelante(Xep[idx], True)
            delta = p.copy(); delta[np.arange(len(idx)), ye[idx]] -= 1; delta /= len(idx)
            gW, gb = [None] * 3, [None] * 3
            for i in range(2, -1, -1):
                gW[i] = acts[i].T @ delta + l2 * W[i]   # + decaimiento de pesos
                gb[i] = delta.sum(axis=0)
                if i > 0: delta = (delta @ W[i].T) * (acts[i] > 0) * mks[i - 1]
            t += 1                                        # Adam (ia-2.3.1)
            for j, (p_, g) in enumerate(zip(W + b, gW + gb)):
                m[j] = 0.9 * m[j] + 0.1 * g; v[j] = 0.999 * v[j] + 0.001 * g**2
                p_ -= lr * (m[j] / (1 - 0.9**t)) / (np.sqrt(v[j] / (1 - 0.999**t)) + 1e-8)
        _, _, pe = adelante(Xe, False); _, _, pv = adelante(Xv, False)
        hist['ent'].append(np.mean(pe.argmax(1) == ye))
        hist['val'].append(np.mean(pv.argmax(1) == yv))
        hist['perd_val'].append(-np.mean(np.log(pv[np.arange(len(yv)), yv] + 1e-12)))
    return hist

base = entrenar()
print(f"sin regularizar: entrenamiento {base['ent'][-1]:.3f}  validación {base['val'][-1]:.3f}")

# %% 3 · La brecha, dibujada
ep = np.arange(1, 61)
plt.plot(ep, base['ent'], label='entrenamiento')
plt.plot(ep, base['val'], label='validación')
plt.xlabel('época'); plt.ylabel('acierto'); plt.ylim(0.7, 1.01); plt.legend()
plt.title('Red 784-256-256-10 con 1000 imágenes')
plt.show()

# %% 4 · Dropout desde cero, con su reescalado
def dropout(h, p, r):
    mascara = r.random(h.shape) >= p          # True = la neurona sigue encendida
    return h * mascara / (1 - p)              # reescalar para conservar la media

r = np.random.default_rng(3)
h = np.ones((1, 10))                           # diez neuronas que valen 1
print('una pasada:', dropout(h, 0.5, r))
muchas = dropout(np.ones((10000, 10)), 0.5, r)
print('media tras dropout (10 000 pasadas):', round(muchas.mean(), 4))
print('fracción apagada:', round(np.mean(muchas == 0), 4))

# %% 5 · Decaimiento de pesos y dropout en la red
for nombre, op in [('decaimiento l2=3e-3', dict(l2=3e-3)), ('dropout p=0.5', dict(p_drop=0.5))]:
    h_ = entrenar(**op)
    print(f"{nombre:20s}: entrenamiento {h_['ent'][-1]:.3f}  validación {h_['val'][-1]:.3f}")

# %% 6 · Parada temprana con paciencia
def parada_temprana(perdidas, paciencia=5):
    mejor, mejor_ep, sin_mejora = np.inf, 0, 0
    for e, pv in enumerate(perdidas):
        if pv < mejor:
            mejor, mejor_ep, sin_mejora = pv, e, 0      # nueva mejor época: guardar
        else:
            sin_mejora += 1
            if sin_mejora == paciencia:
                return mejor_ep, e                      # época elegida y época de parada
    return mejor_ep, len(perdidas) - 1

elegida, parada = parada_temprana(base['perd_val'])
print('pérdida de validación por época:', np.round(base['perd_val'], 3).tolist())
print(f'mejor época: {elegida + 1}, se para en la {parada + 1}')
print(f"acierto de validación en la mejor época: {base['val'][elegida]:.3f}  (al final: {base['val'][-1]:.3f})")

# %% 7 · Aumento de datos: desplazar y girar dígitos
from skimage.transform import rotate

def aumentar(X, r):
    salida = np.empty_like(X)
    for i, img in enumerate(X.reshape(-1, 28, 28)):
        dx, dy = r.integers(-2, 3, size=2)              # desplazamiento de -2 a 2 píxeles
        img = np.roll(img, (dy, dx), axis=(0, 1))
        img = rotate(img, r.uniform(-12, 12))           # giro de -12 a 12 grados
        salida[i] = img.ravel()
    return salida

ejemplo = aumentar(np.repeat(Xe[:1], 6, axis=0), np.random.default_rng(1))
fig, ejes = plt.subplots(1, 7, figsize=(9, 1.6))
for ax, img in zip(ejes, [Xe[0]] + list(ejemplo)):
    ax.imshow(img.reshape(28, 28), cmap='gray_r'); ax.axis('off')
ejes[0].set_title('original')
plt.show()

aum = entrenar(aumentar=aumentar)
print(f"con aumento de datos: entrenamiento {aum['ent'][-1]:.3f}  validación {aum['val'][-1]:.3f}")

# %% 8 · Lo mismo con scikit-learn: alpha y early_stopping
from sklearn.neural_network import MLPClassifier
import warnings
warnings.filterwarnings('ignore')
for nombre, op in [('sin regularizar', dict(alpha=0.0)), ('alpha=1.0', dict(alpha=1.0)),
                   ('early_stopping', dict(alpha=0.0, early_stopping=True))]:
    red = MLPClassifier(hidden_layer_sizes=(256, 256), max_iter=60, random_state=0, **op).fit(Xe, ye)
    print(f'{nombre:16s} épocas {red.n_iter_:3d}  entrenamiento {red.score(Xe, ye):.3f}  validación {red.score(Xv, yv):.3f}')
