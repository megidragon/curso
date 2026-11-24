# Clase ia-2.1.1 · La neurona artificial y el perceptrón
# Los datos de «salir a pasear» son un ejemplo INVENTADO. Las puertas Y y O son tablas lógicas exactas.

# %% 1 · Una neurona que decide si salir a pasear
import numpy as np

w = np.array([2.0, 1.0, -1.5])     # forma: (3,)  pesos: buen tiempo, compañía, cansancio
b = -1.0                           # sesgo: las ganas de salir «de partida»
x = np.array([1.0, 0.0, 1.0])      # forma: (3,)  hace buen tiempo, sin compañía, cansado
z = np.dot(w, x) + b               # suma ponderada más sesgo
salgo = 1 if z >= 0 else 0         # decisión: escalón en 0
print('suma z =', z, '-> salgo =', salgo)

# %% 2 · Muchos casos a la vez con NumPy
casos = np.array([[1, 1, 0],       # buen tiempo, con compañía, descansado
                  [1, 0, 1],       # buen tiempo, solo, cansado
                  [0, 1, 0],       # mal tiempo, con compañía, descansado
                  [0, 1, 1]])      # forma: (4, 3)  mal tiempo, con compañía, cansado
z = casos @ w + b                  # forma: (4,)  una suma por caso
decision = (z >= 0).astype(int)    # True/False -> 1/0
print('sumas:    ', z)
print('decisiones:', decision)

# %% 3 · El perceptrón completo
def escalon(z):
    return (np.asarray(z) >= 0).astype(int)      # 1 si z >= 0, 0 si no

def entrenar_perceptron(X, y, eta=1.0, epocas=20):
    w = np.zeros(X.shape[1])                     # forma: (n_entradas,)  pesos a cero
    b = 0.0
    historial = [(w.copy(), b)]                  # pesos tras cada corrección
    for epoca in range(epocas):
        errores = 0
        for xi, yi in zip(X, y):                 # un ejemplo cada vez, siempre en el mismo orden
            pred = escalon(xi @ w + b)
            if pred != yi:                       # solo corrige cuando se equivoca
                w = w + eta * (yi - pred) * xi
                b = b + eta * (yi - pred)
                errores += 1
                historial.append((w.copy(), b))
        if errores == 0:                         # una época entera sin fallos: hemos terminado
            return w, b, epoca + 1, historial
    return w, b, epocas, historial

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])   # forma: (4, 2)  los cuatro casos
y_Y = np.array([0, 0, 0, 1])                     # puerta Y (AND)
w_Y, b_Y, ep_Y, hist_Y = entrenar_perceptron(X, y_Y)
print('Y: pesos', w_Y, 'sesgo', b_Y, '| épocas:', ep_Y, '| correcciones:', len(hist_Y) - 1)
print('predicciones:', escalon(X @ w_Y + b_Y), ' objetivo:', y_Y)

# %% 4 · La puerta O con el mismo código
y_O = np.array([0, 1, 1, 1])                     # puerta O (OR)
w_O, b_O, ep_O, hist_O = entrenar_perceptron(X, y_O)
print('O: pesos', w_O, 'sesgo', b_O, '| épocas:', ep_O, '| correcciones:', len(hist_O) - 1)
print('predicciones:', escalon(X @ w_O + b_O), ' objetivo:', y_O)
for i, (wi, bi) in enumerate(hist_O):
    print('corrección', i, '-> w =', wi, ' b =', bi)

# %% 5 · Las rectas de decisión, corrección a corrección
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 2, figsize=(9, 4))
for eje, hist, yy, nombre in [(ejes[0], hist_Y, y_Y, 'Y'), (ejes[1], hist_O, y_O, 'O')]:
    xs = np.linspace(-0.5, 1.5, 2)              # dos puntos bastan para una recta
    pasos = hist[1:]                              # la primera (todo ceros) no es una recta
    for k, (wk, bk) in enumerate(pasos):
        final = (k == len(pasos) - 1)              # la última recta, gruesa y naranja
        estilo = dict(color='darkorange', lw=3) if final else dict(color='blue', alpha=0.15 + 0.5 * k / len(pasos))
        if wk[1] != 0:
            eje.plot(xs, -(wk[0] * xs + bk) / wk[1], **estilo)
        elif wk[0] != 0:
            eje.axvline(-bk / wk[0], **estilo)
    eje.scatter(X[:, 0], X[:, 1], c=yy, cmap='bwr', s=120, edgecolors='k', zorder=3)
    eje.set_xlim(-0.5, 1.5); eje.set_ylim(-0.5, 1.5)
    eje.set_title('puerta ' + nombre + ': ' + str(len(pasos)) + ' correcciones')
    eje.set_xlabel('x1'); eje.set_ylabel('x2')
plt.tight_layout()
plt.show()

# %% 6 · Lo mismo con scikit-learn
from sklearn.linear_model import Perceptron

for nombre, yy in [('Y', y_Y), ('O', y_O)]:
    modelo = Perceptron(random_state=0)           # misma regla, con barajado y parada propios
    modelo.fit(X, yy)
    print(nombre, '| pesos', modelo.coef_[0], 'sesgo', modelo.intercept_[0],
          '| predice', modelo.predict(X), '| acierto', modelo.score(X, yy))

# %% 7 · Escalón frente a sigmoide: el perceptrón y la regresión logística
def sigmoide(z):
    return 1 / (1 + np.exp(-z))

z = X @ w_Y + b_Y                                 # puntuaciones de la puerta Y aprendida
print('puntuación z :', z)
print('escalón      :', escalon(z))
print('sigmoide     :', np.round(sigmoide(z), 3))

# %% 8 · Un error frecuente: pesos de la longitud equivocada [error]
w_mal = np.array([1.0, 1.0, 1.0])                 # forma: (3,)  ¡tres pesos para dos entradas!
print(X @ w_mal)
