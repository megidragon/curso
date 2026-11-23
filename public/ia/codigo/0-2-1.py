# Clase ia-0.2.1 · Vectores y matrices: listas de números con significado

# %% 1 · Vectores en NumPy
import numpy as np

cantidades = np.array([2, 1, 3])            # pan, leche, kilos de manzanas; forma: (3,)
precios = np.array([1.20, 0.95, 2.50])      # euros por unidad; forma: (3,)
print('cantidades:', cantidades, 'forma:', cantidades.shape)
print('precios:   ', precios, 'forma:', precios.shape)
print('número de componentes:', len(precios))
print('primera componente:', precios[0])

# %% 2 · El producto escalar: desde cero y con NumPy
total = 0.0
for i in range(len(cantidades)):            # recorremos las posiciones 0, 1, 2
    total = total + cantidades[i] * precios[i]
print('a mano (bucle):', round(total, 2))

print('np.dot:        ', round(np.dot(cantidades, precios), 2))
print('operador @:    ', round(cantidades @ precios, 2))
print('suma de productos:', round(np.sum(cantidades * precios), 2))

# %% 3 · Norma y similitud: ¿a quién se parece Ana?
# Valoraciones inventadas de 4 películas, de -2 (la odio) a +2 (me encanta)
ana = np.array([2, 1, -2, -2])               # forma: (4,)
beto = np.array([1, 2, -1, -2])
carla = np.array([-2, -1, 2, 1])

def norma(v):
    return np.sqrt(np.sum(v * v))           # raíz de la suma de cuadrados

def coseno(u, v):
    return (u @ v) / (norma(u) * norma(v))

print('Ana·Beto =', ana @ beto, '  Ana·Carla =', ana @ carla)
print('norma de Ana a mano:', round(norma(ana), 4), ' con NumPy:', round(np.linalg.norm(ana), 4))
print('coseno Ana-Beto: ', round(coseno(ana, beto), 3))
print('coseno Ana-Carla:', round(coseno(ana, carla), 3))

# %% 4 · Una matriz por un vector, desde cero y con @
M = np.array([[1, 2, 0],
              [0, 1, 3]])                    # forma: (2, 3): 2 filas, 3 columnas
v = np.array([4, 5, 6])                      # forma: (3,)

resultado = np.zeros(M.shape[0])             # una casilla por fila: forma (2,)
for fila in range(M.shape[0]):
    resultado[fila] = np.dot(M[fila], v)    # cada fila «producto escalar» v
print('a mano:', resultado)
print('con @: ', M @ v, ' forma:', (M @ v).shape)
print('M transpuesta, forma', M.T.shape)
print(M.T)

# %% 5 · Girar puntos con una matriz
import matplotlib.pyplot as plt

angulo = np.radians(90)                      # 90 grados, en radianes
R = np.array([[np.cos(angulo), -np.sin(angulo)],
              [np.sin(angulo),  np.cos(angulo)]])   # forma: (2, 2)
print(np.round(R, 3))
p = np.array([2, 1])
print('(2, 1) girado 90°:', np.round(R @ p, 3))

casa = np.array([[0, 0], [2, 0], [2, 1.5], [1, 2.5], [0, 1.5], [0, 0]])   # forma: (6, 2)
girada = casa @ R.T                          # gira las 6 esquinas a la vez; forma: (6, 2)
plt.plot(casa[:, 0], casa[:, 1], 'o-', label='original')
plt.plot(girada[:, 0], girada[:, 1], 's-', label='girada 90°')
plt.axis('equal')
plt.grid(True)
plt.legend()
plt.show()

# %% 6 · Una capa de red neuronal es una matriz por un vector
x = np.array([5.1, 3.5, 1.4])               # tres medidas de una flor (cm); forma: (3,)
W = np.array([[0.2, -0.5, 1.0],
              [-0.3, 0.8, 0.1]])             # pesos inventados de una capa con 2 neuronas; forma: (2, 3)
b = np.array([0.1, -0.2])                    # un sesgo por neurona; forma: (2,)

z = W @ x + b                                # forma: (2,)
print('salida de la capa:', np.round(z, 3))

X = np.array([[5.1, 3.5, 1.4],
              [6.2, 2.9, 4.3],
              [7.7, 3.0, 6.1]])              # tres flores, una por fila; forma: (3, 3)
Z = X @ W.T + b                              # (3, 3) @ (3, 2) -> (3, 2)
print('forma de la salida para 3 flores:', Z.shape)
print(np.round(Z, 3))

# %% 7 · Un error de formas [error]
pesos = np.array([[1, 2, 3],
                  [4, 5, 6]])                # forma: (2, 3)
entrada = np.array([1, 2])                   # forma: (2,): ¡faltan componentes!
print(pesos @ entrada)
