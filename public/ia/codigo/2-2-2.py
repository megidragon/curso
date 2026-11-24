# Clase ia-2.2.2 · Retropropagación a mano en una red pequeña

# %% 1 · La red 2-2-1 y sus números
import numpy as np
np.set_printoptions(precision=4, suppress=True)

def sigmoide(z):
    return 1 / (1 + np.exp(-z))

x = np.array([0.5, 1.0])             # entrada, forma: (2,)
y = 1.0                              # respuesta correcta
W1 = np.array([[0.2, -0.4],          # pesos de la capa oculta, forma: (2, 2)
               [0.3,  0.1]])         # fila j = pesos que llegan a la neurona oculta j
b1 = np.array([0.1, -0.1])           # sesgos ocultos, forma: (2,)
W2 = np.array([0.5, -0.6])           # pesos de la neurona de salida, forma: (2,)
b2 = 0.2                             # sesgo de salida
print('W1 =', W1[0], W1[1], ' b1 =', b1, ' W2 =', W2, ' b2 =', b2)

# %% 2 · Paso 1 y 2: hacia delante y pérdida
z1 = W1 @ x + b1                     # sumas de la capa oculta, forma: (2,)
h = sigmoide(z1)                     # activaciones ocultas, forma: (2,)
z2 = W2 @ h + b2                     # suma de la salida (un número)
yhat = sigmoide(z2)                  # predicción
L = (yhat - y) ** 2                  # pérdida: error al cuadrado
print('z1 =', z1, '  h =', h)
print(f'z2 = {z2:.4f}   yhat = {yhat:.4f}   L = {L:.4f}')

# %% 3 · Paso 3: hacia atrás, capa de salida
dL_dyhat = 2 * (yhat - y)            # derivada del error al cuadrado
delta2 = dL_dyhat * yhat * (1 - yhat)    # error de la neurona de salida: dL/dz2
gW2 = delta2 * h                     # error de la neurona × entrada que le llegó
gb2 = delta2
print(f'dL/dyhat = {dL_dyhat:.4f}   delta2 = {delta2:.4f}')
print('gW2 =', gW2, f'  gb2 = {gb2:.4f}')

# %% 4 · Paso 3: hacia atrás, capa oculta
dL_dh = delta2 * W2                  # el error viaja hacia atrás por cada peso
delta1 = dL_dh * h * (1 - h)         # errores de las neuronas ocultas, forma: (2,)
gW1 = np.outer(delta1, x)            # gW1[j, i] = delta1[j] · x[i], forma: (2, 2)
gb1 = delta1
print('dL/dh =', dL_dh, '  delta1 =', delta1)
print('gW1 =', gW1[0], gW1[1])
print('gb1 =', gb1)

# %% 5 · Paso 4: actualizar y comprobar que la pérdida baja
tasa = 1.0                           # tasa de aprendizaje
W1n, b1n = W1 - tasa * gW1, b1 - tasa * gb1
W2n, b2n = W2 - tasa * gW2, b2 - tasa * gb2

def perdida(W1, b1, W2, b2):
    yhat = sigmoide(W2 @ sigmoide(W1 @ x + b1) + b2)
    return (yhat - y) ** 2

print(f'pérdida antes:   {perdida(W1, b1, W2, b2):.6f}')
print(f'pérdida después: {perdida(W1n, b1n, W2n, b2n):.6f}')

# %% 6 · Comprobación numérica de gradientes
def comprobar(A, gA, nombre, h=1e-5):
    num = np.zeros_like(A)
    for i in np.ndindex(A.shape):    # recorre cada posición del array
        guardado = A[i]
        A[i] = guardado + h; Lmas = perdida(W1, b1, W2, b2_)
        A[i] = guardado - h; Lmenos = perdida(W1, b1, W2, b2_)
        A[i] = guardado              # deja el peso como estaba
        num[i] = (Lmas - Lmenos) / (2 * h)
    err = np.abs(num - gA).max() / max(np.abs(num).max(), np.abs(gA).max())
    print(f'{nombre}: error relativo = {err:.1e}')

b2_ = np.array(b2)                   # el sesgo como array para poder moverlo
comprobar(W1, gW1, 'W1'); comprobar(b1, gb1, 'b1')
comprobar(W2, gW2, 'W2'); comprobar(b2_, np.array(gb2), 'b2')

# %% 7 · Un gradiente con un error
gW1_mal = np.outer(dL_dh, x)         # olvidamos multiplicar por la derivada de la sigmoide
comprobar(W1, gW1_mal, 'W1 (mal)')

# %% 8 · Repetir los cuatro pasos 50 veces
import matplotlib.pyplot as plt

P = [W1.copy(), b1.copy(), W2.copy(), float(b2)]
historia = []
for paso in range(50):
    W1_, b1_, W2_, b2v = P
    h_ = sigmoide(W1_ @ x + b1_)                  # 1. hacia delante
    yh = sigmoide(W2_ @ h_ + b2v)
    historia.append((yh - y) ** 2)                # 2. pérdida
    d2 = 2 * (yh - y) * yh * (1 - yh)             # 3. hacia atrás
    d1 = d2 * W2_ * h_ * (1 - h_)
    P = [W1_ - tasa * np.outer(d1, x), b1_ - tasa * d1,   # 4. actualizar
         W2_ - tasa * d2 * h_, b2v - tasa * d2]
print(f'pérdida en el paso 1: {historia[0]:.4f}   en el paso 50: {historia[-1]:.4f}')
plt.plot(range(1, 51), historia, marker='.')
plt.xlabel('paso')
plt.ylabel('pérdida')
plt.show()
