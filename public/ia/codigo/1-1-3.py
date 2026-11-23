# Clase ia-1.1.3 · Muchas características: regresión múltiple y polinómica

# %% 1 · Tres pisos, tres características, una multiplicación
import numpy as np

X3 = np.array([[80.0, 3, 20],                   # metros, habitaciones, antigüedad (años)
               [60.0, 2, 35],
               [100.0, 4, 5]])                  # forma: (3, 3): 3 pisos × 3 características
w3 = np.array([1.5, 10.0, -0.5])                # un peso por característica; forma: (3,)
b3 = 20.0
print('predicciones:', X3 @ w3 + b3)            # forma: (3,)

# %% 2 · Cien pisos inventados con tres características
rng = np.random.default_rng(1)
n = 100
metros = np.round(rng.uniform(40, 140, n))
habitaciones = np.clip(np.round(metros / 30 + rng.normal(0, 0.7, n)), 1, 6)  # entre 1 y 6
antiguedad = np.round(rng.uniform(0, 60, n))    # años
precio = np.round(1.5 * metros + 8 * habitaciones - 0.6 * antiguedad + 40
                  + rng.normal(0, 12, n), 1)    # miles de euros; forma: (100,)

X = np.column_stack([metros, habitaciones, antiguedad])   # forma: (100, 3)
y = precio
print('forma de X:', X.shape, ' forma de y:', y.shape)
print('mínimos por columna:', X.min(axis=0))
print('máximos por columna:', X.max(axis=0))

# %% 3 · Descenso de gradiente con matrices
def perdida(w, b, X, y):
    return np.mean((X @ w + b - y) ** 2)

def gradiente(w, b, X, y):
    error = X @ w + b - y                       # forma: (n,)
    d_w = 2 * X.T @ error / len(y)              # (d, n) @ (n,) -> (d,): una derivada por peso
    d_b = 2 * np.mean(error)
    return d_w, d_b

def entrenar(X, y, tasa, epocas):
    w = np.zeros(X.shape[1])                    # un peso por columna, todos a 0
    b = 0.0
    historial = [perdida(w, b, X, y)]
    for epoca in range(epocas):
        d_w, d_b = gradiente(w, b, X, y)
        w = w - tasa * d_w                      # los d pesos se mueven a la vez
        b = b - tasa * d_b
        historial.append(perdida(w, b, X, y))
    return w, b, historial

print('gradiente en w = 0, b = 0:', gradiente(np.zeros(3), 0.0, X, y)[0].round(1))

# %% 4 · Sin escalar: lento o explosivo
for tasa in [0.0002, 0.0001]:
    w, b, hist = entrenar(X, y, tasa, 1000)
    print(f'tasa {tasa}: pérdida final = {hist[-1]:.4g},  w = {w.round(3)},  b = {b:.3f}')

# %% 5 · Escalando cada columna
media_X = X.mean(axis=0)                        # forma: (3,)
desv_X = X.std(axis=0)                          # forma: (3,)
Z = (X - media_X) / desv_X                      # cada columna con media 0 y desviación 1
print('desviaciones típicas originales:', desv_X.round(2))

w_z, b_z, hist_z = entrenar(Z, y, 0.1, 1000)
print(f'tasa 0.1 con datos escalados: pérdida final = {hist_z[-1]:.3f}')
print('pérdida tras 10 y 100 épocas:', round(hist_z[10], 1), round(hist_z[100], 3))

# %% 6 · Las dos curvas de pérdida
import matplotlib.pyplot as plt

_, _, hist_sin = entrenar(X, y, 0.0001, 1000)
plt.plot(hist_sin, label='sin escalar (tasa 0.0001)')
plt.plot(hist_z, label='escalado (tasa 0.1)')
plt.yscale('log')
plt.xlabel('época')
plt.ylabel('pérdida (ECM)')
plt.legend()
plt.show()

# %% 7 · Volver a las unidades originales y comprobar con scikit-learn
from sklearn.linear_model import LinearRegression

w_orig = w_z / desv_X                           # deshacer la división de cada columna
b_orig = b_z - np.sum(w_z * media_X / desv_X)   # deshacer la resta de las medias
modelo = LinearRegression().fit(X, y)           # mínimos cuadrados con varias entradas
print('descenso de gradiente:', w_orig.round(4), round(b_orig, 4))
print('LinearRegression:     ', modelo.coef_.round(4), round(modelo.intercept_, 4))
print('¿coinciden?', np.allclose(w_orig, modelo.coef_), np.allclose(b_orig, modelo.intercept_))

# %% 8 · Un conjunto real: la diabetes de 442 pacientes
from sklearn.datasets import load_diabetes

datos = load_diabetes(scaled=False)             # sin el escalado que trae por defecto
Xd, yd = datos.data, datos.target               # formas: (442, 10) y (442,)
print('columnas:', datos.feature_names)
print('forma:', Xd.shape)
print('mínimos:', Xd.min(axis=0).round(1))
print('máximos:', Xd.max(axis=0).round(1))
print('objetivo: de', yd.min(), 'a', yd.max())

# %% 9 · Diez características con el mismo bucle
Zd = (Xd - Xd.mean(axis=0)) / Xd.std(axis=0)    # escalar las diez columnas
for epocas in [1000, 10000]:
    w_d, b_d, hist_d = entrenar(Zd, yd, 0.1, epocas)
    print(f'{epocas} épocas: pérdida = {hist_d[-1]:.2f}')
lr_d = LinearRegression().fit(Zd, yd)
print(f'LinearRegression: pérdida = {np.mean((lr_d.predict(Zd) - yd) ** 2):.2f}')
print('¿mismos pesos?', np.allclose(w_d, lr_d.coef_))
for nombre, peso in zip(datos.feature_names, w_d):
    print(f'{nombre:>4}: {peso:7.2f}')

# %% 10 · Una trayectoria curva y la característica t²
t = np.linspace(0, 2.4, 20)                     # instantes, en segundos; forma: (20,)
altura = np.round(1 + 12 * t - 4.905 * t ** 2 + rng.normal(0, 0.3, 20), 2)  # metros, con ruido

F = np.column_stack([t, t ** 2])                # dos características: t y t²; forma: (20, 2)
F_media, F_desv = F.mean(axis=0), F.std(axis=0)
w_p, b_p, _ = entrenar((F - F_media) / F_desv, altura, 0.1, 5000)
w_p_orig = w_p / F_desv
b_p_orig = b_p - np.sum(w_p * F_media / F_desv)
print('descenso de gradiente: b =', round(b_p_orig, 4), ' pesos de t y t²:', w_p_orig.round(4))
print('np.polyfit grado 2:   ', np.polyfit(t, altura, 2).round(4))

# %% 11 · Grados 2, 5 y 15
t_fino = np.linspace(0, 2.4, 400)
plt.scatter(t, altura, color='black', zorder=3, label='medidas')
for grado in [2, 5, 15]:
    coef = np.polyfit(t, altura, grado)         # mínimos cuadrados con t, t², …, t^grado
    ecm_g = np.mean((np.polyval(coef, t) - altura) ** 2)
    print(f'grado {grado:2}: ECM con estos puntos = {ecm_g:.4f}')
    plt.plot(t_fino, np.polyval(coef, t_fino), label=f'grado {grado}')
plt.ylim(-2, 11)
plt.xlabel('tiempo (s)')
plt.ylabel('altura (m)')
plt.legend()
plt.show()
