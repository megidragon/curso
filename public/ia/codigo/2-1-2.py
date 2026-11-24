# Clase ia-2.1.2 · El muro del XOR: por qué hace falta más de una neurona
# Las puertas lógicas son tablas exactas; no hay datos inventados ni azar salvo la semilla de scikit-learn.

# %% 1 · El perceptrón de la clase anterior, frente al XOR
import numpy as np

def escalon(z):
    return (np.asarray(z) >= 0).astype(int)      # 1 si z >= 0, 0 si no

def entrenar_perceptron(X, y, eta=1.0, epocas=20):
    w = np.zeros(X.shape[1]); b = 0.0            # forma de w: (n_entradas,)
    errores_por_epoca = []
    for epoca in range(epocas):
        errores = 0
        for xi, yi in zip(X, y):                 # mismo orden siempre
            pred = escalon(xi @ w + b)
            if pred != yi:                       # corrige solo si falla
                w = w + eta * (yi - pred) * xi
                b = b + eta * (yi - pred)
                errores += 1
        errores_por_epoca.append(errores)
        if errores == 0:
            break
    return w, b, errores_por_epoca

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])   # forma: (4, 2)
y_xor = np.array([0, 1, 1, 0])                   # O exclusivo: 1 si las entradas son distintas
w, b, errores = entrenar_perceptron(X, y_xor, epocas=20)
print('errores en cada época:', errores)
print('pesos finales', w, 'sesgo', b)
print('predicciones:', escalon(X @ w + b), ' objetivo:', y_xor)

# %% 2 · Ninguna recta acierta los cuatro casos: búsqueda por fuerza bruta
valores = np.arange(-3, 3.01, 0.25)              # forma: (25,)  candidatos para w1, w2 y b
mejor = 0
for w1 in valores:
    for w2 in valores:
        for b0 in valores:
            aciertos = (escalon(X @ np.array([w1, w2]) + b0) == y_xor).sum()
            mejor = max(mejor, aciertos)
print('rectas probadas:', len(valores) ** 3)
print('máximo de aciertos con una sola recta:', mejor, 'de 4')

# %% 3 · scikit-learn tampoco puede
from sklearn.linear_model import Perceptron

modelo = Perceptron(random_state=0).fit(X, y_xor)
print('predice', modelo.predict(X), '| acierto', modelo.score(X, y_xor))

# %% 4 · Tres neuronas con pesos puestos a mano
def neurona(x, w, b):
    return escalon(x @ np.array(w) + b)

h1 = neurona(X, [1, 1], -0.5)                    # neurona oculta 1: puerta O
h2 = neurona(X, [1, 1], -1.5)                    # neurona oculta 2: puerta Y
H = np.column_stack([h1, h2])                    # forma: (4, 2)  el nuevo «espacio»
salida = neurona(H, [1, -1], -0.5)               # «O, pero no Y»
for xi, hi, si in zip(X, H, salida):
    print('x =', xi, '-> h =', hi, '-> salida', si)
print('¿coincide con el XOR?', np.array_equal(salida, y_xor))

# %% 5 · La misma red escrita con matrices
W1 = np.array([[1, 1],                           # fila = pesos de una neurona oculta
               [1, 1]])                          # forma: (2, 2)
b1 = np.array([-0.5, -1.5])                      # forma: (2,)
w2 = np.array([1, -1])                           # forma: (2,)
b2 = -0.5
H = escalon(X @ W1.T + b1)                       # forma: (4, 2)  capa oculta
salida = escalon(H @ w2 + b2)                    # forma: (4,)   capa de salida
print('H =\n', H)
print('salida =', salida)

# %% 6 · Dibujo: el espacio original y el espacio transformado
import matplotlib.pyplot as plt

fig, (a, c) = plt.subplots(1, 2, figsize=(9, 4))
t = np.linspace(-0.5, 1.5, 2)
a.plot(t, 0.5 - t, 'g--', label='h1: x1 + x2 = 0.5')
a.plot(t, 1.5 - t, 'm--', label='h2: x1 + x2 = 1.5')
a.scatter(X[:, 0], X[:, 1], c=y_xor, cmap='bwr', s=150, edgecolors='k', zorder=3)
a.set_title('entradas (x1, x2)'); a.set_xlabel('x1'); a.set_ylabel('x2'); a.legend(fontsize=8)
c.plot(t, t - 0.5, 'k-', label='salida: h1 - h2 = 0.5')
c.scatter(H[:, 0], H[:, 1], c=y_xor, cmap='bwr', s=150, edgecolors='k', zorder=3)
c.annotate('(0,1) y (1,0)', (1, 0), textcoords='offset points', xytext=(-30, 15))
c.set_title('capa oculta (h1, h2)'); c.set_xlabel('h1 (O)'); c.set_ylabel('h2 (Y)'); c.legend(fontsize=8)
for e in (a, c):
    e.set_xlim(-0.5, 1.5); e.set_ylim(-0.5, 1.5)
plt.tight_layout()
plt.show()

# %% 7 · Una red pequeña de scikit-learn aprende el XOR sola
from sklearn.neural_network import MLPClassifier

red = MLPClassifier(hidden_layer_sizes=(4,), activation='tanh', solver='lbfgs',
                    random_state=0, max_iter=1000)
red.fit(X, y_xor)
print('predice', red.predict(X), '| acierto', red.score(X, y_xor))
print('formas de los pesos:', [W.shape for W in red.coefs_])

# %% 8 · Un error frecuente: comparar una lista con un número [error]
z = [0.5, -0.5, -0.5, 0.5]                       # una lista de Python, no un array
print(z >= 0)
