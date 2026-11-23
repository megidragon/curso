# Clase ia-1.2.3 · Más de dos clases: la función softmax
# Los dígitos son el conjunto real load_digits() que trae scikit-learn.

# %% 1 · La softmax a mano: [2, 1, 0]
import numpy as np

z = np.array([2.0, 1.0, 0.0])                  # forma: (3,)  una puntuación por clase
exps = np.exp(z)                               # paso 1: exponencial de cada una
print('exponenciales:', np.round(exps, 4))
print('suma:', round(exps.sum(), 4))
p = exps / exps.sum()                          # paso 2: dividir entre la suma
print('probabilidades:', np.round(p, 4), ' suman', p.sum())

# %% 2 · El desbordamiento: la versión ingenua se rompe
def softmax_ingenua(z):
    e = np.exp(z)
    return e / e.sum()

grandes = np.array([1000.0, 999.0, 998.0])     # puntuaciones grandes
print(np.exp(grandes))                         # e^1000 no cabe en un float64
print(softmax_ingenua(grandes))                # inf / inf = nan

# %% 3 · La versión estable: restar el máximo
def softmax(z):
    z = z - np.max(z, axis=-1, keepdims=True)  # el mayor pasa a ser 0
    e = np.exp(z)                              # ninguna exponencial pasa de 1
    return e / e.sum(axis=-1, keepdims=True)

print(np.round(softmax(grandes), 4))           # igual que softmax([2, 1, 0])
print(np.round(softmax(z), 4))
print(np.round(softmax(np.array([[2.0, 1, 0], [0, 0, 5]])), 4))   # forma: (2, 3)

# %% 4 · Codificación one-hot y entropía cruzada con varias clases
etiquetas = np.array([0, 2, 1, 2])             # forma: (4,)  clase verdadera de 4 ejemplos
Y = np.eye(3)[etiquetas]                       # forma: (4, 3)  una fila one-hot por ejemplo
print(Y)
P = softmax(np.array([[2.0, 1, 0], [0, 1, 3], [1, 2, 0], [2, 0, 1]]))   # forma: (4, 3)
perdidas = -np.sum(Y * np.log(P), axis=1)      # solo cuenta la columna de la clase verdadera
print('prob. de la clase verdadera:', np.round(P[np.arange(4), etiquetas], 4))
print('pérdidas:', np.round(perdidas, 4), ' media:', round(perdidas.mean(), 4))

# %% 5 · Los dígitos escritos a mano
import matplotlib.pyplot as plt
from sklearn.datasets import load_digits

digitos = load_digits()
print(digitos.data.shape, digitos.images.shape)   # (1797, 64) y (1797, 8, 8)
print('valores de los píxeles:', digitos.data.min(), 'a', digitos.data.max())
print('ejemplos por clase:', np.bincount(digitos.target))
fig, ejes = plt.subplots(1, 8, figsize=(8, 1.4))
for i, eje in enumerate(ejes):
    eje.imshow(digitos.images[i], cmap='gray_r')
    eje.set_title(digitos.target[i]); eje.axis('off')
plt.show()

# %% 6 · Preparar los datos
from sklearn.model_selection import train_test_split

X = digitos.data / 16.0                        # forma: (1797, 64)  píxeles entre 0 y 1
X_ent, X_pru, y_ent, y_pru = train_test_split(
    X, digitos.target, test_size=0.25, random_state=0, stratify=digitos.target)
Y_ent = np.eye(10)[y_ent]                      # forma: (1347, 10)  one-hot
print(X_ent.shape, X_pru.shape, Y_ent.shape)
print('etiqueta', y_ent[0], '->', Y_ent[0])

# %% 7 · Entrenar el clasificador desde cero
import time

rng = np.random.default_rng(0)
W = rng.normal(0, 0.01, (64, 10))              # forma: (64, 10)  un peso por píxel y clase
b = np.zeros(10)                               # forma: (10,)
tasa, n = 0.5, len(X_ent)
inicio = time.time()
for epoca in range(500):
    P = softmax(X_ent @ W + b)                 # forma: (1347, 10)  probabilidades
    if epoca % 100 == 0:
        perdida = -np.mean(np.sum(Y_ent * np.log(P), axis=1))
        print('época', epoca, ' pérdida', round(perdida, 4))
    W = W - tasa * X_ent.T @ (P - Y_ent) / n   # forma: (64, 10)  gradiente
    b = b - tasa * np.mean(P - Y_ent, axis=0)
print('acierto en entrenamiento:', round(np.mean(np.argmax(X_ent @ W + b, axis=1) == y_ent), 4))

# %% 8 · El tiempo que ha tardado [variable]
print('entrenamiento:', round(time.time() - inicio, 2), 's')

# %% 9 · Acierto en prueba y qué dígitos confunde
from sklearn.metrics import confusion_matrix

pred = np.argmax(softmax(X_pru @ W + b), axis=1)   # la clase con más probabilidad
print('acierto en prueba:', round(np.mean(pred == y_pru), 4))
M = confusion_matrix(y_pru, pred)              # forma: (10, 10)  filas: verdad; columnas: predicción
print(M)
M_fuera = M.copy(); np.fill_diagonal(M_fuera, 0)
i, j = np.unravel_index(np.argmax(M_fuera), M.shape)
print('confusión más frecuente: un', i, 'tomado por', j, '(', M[i, j], 'veces)')

# %% 10 · Los errores, vistos
fallos = np.where(pred != y_pru)[0][:8]        # índices de los 8 primeros fallos
fig, ejes = plt.subplots(1, 8, figsize=(8, 1.6))
for eje, k in zip(ejes, fallos):
    eje.imshow(X_pru[k].reshape(8, 8), cmap='gray_r')
    eje.set_title(str(y_pru[k]) + '→' + str(pred[k])); eje.axis('off')
plt.show()
print('fallos en prueba:', np.sum(pred != y_pru), 'de', len(y_pru))

# %% 11 · Comprobación con scikit-learn
from sklearn.linear_model import LogisticRegression

modelo = LogisticRegression(max_iter=2000).fit(X_ent, y_ent)   # con regularización L2 por defecto
print('acierto en prueba (scikit-learn):', round(modelo.score(X_pru, y_pru), 4))
print('suma de probabilidades de un dígito:', modelo.predict_proba(X_pru[:1]).sum().round(6))

# %% 12 · Un error frecuente [error]
W_mal = W.T                                    # forma: (10, 64)  ¡traspuesta por error!
print((X_pru @ W_mal).shape)
