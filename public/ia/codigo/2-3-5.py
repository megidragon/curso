# Clase ia-2.3.5 · Diagnóstico: leer las curvas y ajustar hiperparámetros

# %% 1 · Datos y una red mínima
import numpy as np
import matplotlib.pyplot as plt

d = np.load('mnist.npz')
Xe = d['x_entreno'][:2000].reshape(-1, 784) / 255   # forma: (2000, 784)
ye = d['y_entreno'][:2000]
Xv = d['x_prueba'][:1000].reshape(-1, 784) / 255    # forma: (1000, 784)
yv = d['y_prueba'][:1000]

def softmax(z, eje=1):
    e = np.exp(z - z.max(axis=eje, keepdims=True))
    return e / e.sum(axis=eje, keepdims=True)

def perdida(W1, b1, W2, b2, X, y, eje=1):
    p = softmax(np.maximum(0, X @ W1 + b1) @ W2 + b2, eje)
    return -np.mean(np.log(p[np.arange(len(y)), y] + 1e-12)), np.mean(p.argmax(1) == y)

def entrenar(X, y, lr=0.1, epocas=15, oculta=64, l2=0.0, eje=1, semilla=0):
    r = np.random.default_rng(semilla)               # la red de ia-2.2.4, resumida
    W1 = r.normal(0, np.sqrt(2 / 784), (784, oculta)); b1 = np.zeros(oculta)
    W2 = r.normal(0, np.sqrt(2 / oculta), (oculta, 10)); b2 = np.zeros(10)
    hist = {'ent': [], 'val': []}
    for _ in range(epocas):
        orden = r.permutation(len(X))
        for k in range(0, len(X), 64):
            i = orden[k:k + 64]
            h = np.maximum(0, X[i] @ W1 + b1)
            g = softmax(h @ W2 + b2, eje); g[np.arange(len(i)), y[i]] -= 1; g /= len(i)
            gh = (g @ W2.T) * (h > 0)
            W2 -= lr * (h.T @ g + l2 * W2); b2 -= lr * g.sum(0)
            W1 -= lr * (X[i].T @ gh + l2 * W1); b1 -= lr * gh.sum(0)
        hist['ent'].append(perdida(W1, b1, W2, b2, X, y, eje)[0])
        hist['val'].append(perdida(W1, b1, W2, b2, Xv if X.max() <= 1 else Xv * 255, yv, eje)[0])
    return hist, perdida(W1, b1, W2, b2, Xv if X.max() <= 1 else Xv * 255, yv, eje)[1]

r = np.random.default_rng(0)
W1 = r.normal(0, np.sqrt(2 / 784), (784, 64)); W2 = r.normal(0, np.sqrt(2 / 64), (64, 10))
p0, _ = perdida(W1, np.zeros(64), W2, np.zeros(10), Xe, ye)
print(f'pérdida antes de entrenar: {p0:.3f}   ln(10) = {np.log(10):.3f}')

# %% 2 · Comprobación 1: ¿es capaz de memorizar un solo lote?
lote_X, lote_y = Xe[:32], ye[:32]
h_lote, _ = entrenar(lote_X, lote_y, lr=0.1, epocas=200)
print('pérdida en el lote, épocas 1, 50, 100 y 200:', np.round([h_lote['ent'][i] for i in [0, 49, 99, 199]], 4))

# %% 3 · Comprobación 2: mirar los datos tal como llegan a la red
print('forma:', Xe.shape, ' mínimo:', Xe.min(), ' máximo:', Xe.max(), ' media:', round(Xe.mean(), 3))
print('etiquetas de las 8 primeras:', ye[:8])
fig, ejes = plt.subplots(1, 8, figsize=(9, 1.5))
for ax, img, et in zip(ejes, Xe[:8], ye[:8]):
    ax.imshow(img.reshape(28, 28), cmap='gray_r'); ax.set_title(str(et)); ax.axis('off')
plt.show()

# %% 4 · Seis entrenamientos «enfermos»
desordenadas = np.random.default_rng(5).permutation(ye)        # etiquetas barajadas
casos = {
    'A · tasa demasiado alta':  dict(X=Xe, y=ye, lr=1.0),
    'B · tasa demasiado baja':  dict(X=Xe, y=ye, lr=0.0005),
    'C · etiquetas desordenadas': dict(X=Xe, y=desordenadas),
    'D · datos sin normalizar': dict(X=Xe * 255, y=ye),
    'E · sobreajuste':          dict(X=Xe[:200], y=ye[:200], epocas=150, oculta=512),
    'F · error en el código':   dict(X=Xe, y=ye, eje=0),       # softmax por el eje equivocado
}
resultados = {}
with np.errstate(all='ignore'):
    for nombre, op in casos.items():
        resultados[nombre] = entrenar(**op)
fig, ejes = plt.subplots(2, 3, figsize=(11, 6))
for ax, (nombre, (h, ac)) in zip(ejes.ravel(), resultados.items()):
    ax.plot(h['ent'], label='entrenamiento'); ax.plot(h['val'], label='validación')
    ax.set_title(nombre, fontsize=10); ax.set_ylim(0, 4)
ejes[0, 0].legend(); plt.tight_layout(); plt.show()
for nombre, (h, ac) in resultados.items():
    print(f"{nombre:27s} ent. inicio {h['ent'][0]:7.3f} final {h['ent'][-1]:7.3f}  val. final {h['val'][-1]:7.3f}  acierto {ac:.3f}")
for nombre, (h, ac) in resultados.items():          # las curvas, para el laboratorio
    paso = len(h['ent']) // 15                       # 15 puntos por curva (E: una época de cada 10)
    print(nombre[0], 'ent', np.round(h['ent'][::paso], 2).tolist())
    print(nombre[0], 'val', np.round(h['val'][::paso], 2).tolist())

# %% 5 · El arreglo de cada caso, cambiando una sola cosa
arreglos = {
    'A · tasa 1.0 -> 0.1':          dict(X=Xe, y=ye, lr=0.1),
    'B · tasa 0.0005 -> 0.1':       dict(X=Xe, y=ye, lr=0.1),
    'C · etiquetas correctas':      dict(X=Xe, y=ye),
    'D · dividir entre 255':        dict(X=Xe, y=ye),
    'E · 2000 imágenes en vez de 200': dict(X=Xe, y=ye, epocas=150, oculta=512),
    'F · softmax por filas (eje=1)': dict(X=Xe, y=ye, eje=1),
}
for nombre, op in arreglos.items():
    h, ac = entrenar(**op)
    print(f"{nombre:33s} ent. final {h['ent'][-1]:.3f}  val. final {h['val'][-1]:.3f}  acierto {ac:.3f}")

# %% 6 · Búsqueda en rejilla frente a búsqueda aleatoria
import pandas as pd
from sklearn.model_selection import ParameterGrid, ParameterSampler

class LogUniforme:                                   # tasas repartidas por igual en escala log
    def __init__(self, a, b): self.a, self.b = np.log(a), np.log(b)
    def rvs(self, random_state=None):                # el método que pide ParameterSampler
        return float(np.exp(random_state.uniform(self.a, self.b)))

rejilla = ParameterGrid({'lr': [0.001, 0.03, 1.0], 'oculta': [16, 64, 256]})
azar = ParameterSampler({'lr': LogUniforme(1e-3, 1.0), 'oculta': [16, 32, 64, 128, 256]},
                        n_iter=9, random_state=0)
filas = []
with np.errstate(all='ignore'):
    for metodo, configs in [('rejilla', rejilla), ('aleatoria', azar)]:
        for c in configs:
            _, ac = entrenar(Xe, ye, lr=c['lr'], oculta=c['oculta'], epocas=8)
            filas.append({'método': metodo, 'lr': round(c['lr'], 4), 'oculta': c['oculta'], 'acierto': ac})
tabla = pd.DataFrame(filas)
print(tabla.sort_values('acierto', ascending=False).head(6).to_string(index=False))
print(tabla.groupby('método')['acierto'].max())
print('valores distintos de lr probados:', tabla.groupby('método')['lr'].nunique().to_dict())

# %% 7 · Dónde ha mirado cada búsqueda
for metodo, marca in [('rejilla', 's'), ('aleatoria', 'o')]:
    t = tabla[tabla['método'] == metodo]
    plt.scatter(t['lr'], t['oculta'], c=t['acierto'], marker=marca, s=80, vmin=0, vmax=1, cmap='viridis', label=metodo)
plt.xscale('log'); plt.yscale('log', base=2)
plt.xlabel('tasa de aprendizaje'); plt.ylabel('neuronas ocultas'); plt.colorbar(label='acierto')
plt.legend(); plt.show()
