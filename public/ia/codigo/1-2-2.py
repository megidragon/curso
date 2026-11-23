# Clase ia-1.2.2 · Entropía cruzada: la pérdida de los clasificadores
# Las horas de estudio, las horas de sueño y los aprobados son datos INVENTADOS con semilla
# (los mismos de la clase ia-1.2.1).

# %% 1 · La pérdida de cuatro ejemplos, a mano
import numpy as np

y = np.array([1, 0, 1, 0])                     # forma: (4,)  lo que de verdad pasó
p = np.array([0.9, 0.2, 0.7, 0.6])             # forma: (4,)  probabilidad de «1» que dio el modelo
prob_acierto = np.where(y == 1, p, 1 - p)      # probabilidad que dio a lo que ocurrió
perdidas = -np.log(prob_acierto)               # una pérdida por ejemplo
print('prob. de lo ocurrido:', prob_acierto)
print('pérdidas:', np.round(perdidas, 4))
print('entropía cruzada media:', round(perdidas.mean(), 4))

# %% 2 · La misma cuenta con la fórmula y con scikit-learn
from sklearn.metrics import log_loss

ec = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))   # fórmula de la ficha
print(round(ec, 4), round(log_loss(y, p), 4))
print('verosimilitud:', np.prod(prob_acierto).round(4))
print('-log(verosimilitud)/4:', round(-np.log(np.prod(prob_acierto)) / 4, 4))

# %% 3 · El prudente y el temerario
prudente, temerario = 0.6, 0.99                # probabilidad de lluvia que anuncia cada uno
for llueve in [1, 0]:
    for nombre, q in [('prudente', prudente), ('temerario', temerario)]:
        prob = q if llueve else 1 - q
        print('llueve' if llueve else 'no llueve', nombre, '-> pérdida', round(-np.log(prob), 3))

# %% 4 · Error cuadrático frente a entropía cruzada
import matplotlib.pyplot as plt

q = np.linspace(0.001, 0.999, 300)             # probabilidad que el modelo da a «1»
plt.figure(figsize=(6, 3.4))
plt.plot(q, -np.log(q), label='entropía cruzada  −log(p)')
plt.plot(q, (1 - q) ** 2, label='error cuadrático  (1 − p)²')
plt.xlabel('probabilidad p que el modelo da a la clase verdadera (y = 1)')
plt.ylabel('pérdida'); plt.ylim(0, 5); plt.legend(); plt.show()
for pv in [0.5, 0.1, 0.001]:
    print('p =', pv, ' EC:', round(-np.log(pv), 3), ' cuadrático:', round((1 - pv) ** 2, 3))

# %% 5 · El empujón que da cada pérdida a un modelo muy equivocado
def sigmoide(z):
    return 1 / (1 + np.exp(-z))

z = -7.0                                       # puntuación muy negativa, pero la verdad es y = 1
pz = sigmoide(z)
grad_cuad = 2 * (pz - 1) * pz * (1 - pz)       # derivada de (p − y)² respecto a z
grad_ec = pz - 1                               # derivada de la entropía cruzada respecto a z
print('p =', round(pz, 5))
print('gradiente cuadrático:', round(grad_cuad, 5))
print('gradiente entropía cruzada:', round(grad_ec, 5))

# %% 6 · Comprobar el gradiente deducido con diferencias finitas
rng = np.random.default_rng(2)
estudio = np.round(rng.uniform(0, 10, 60), 1)  # forma: (60,)
sueno = np.round(rng.uniform(4, 9, 60), 1)     # forma: (60,)
yv = (rng.uniform(0, 1, 60) < sigmoide(1.0 * estudio + 1.5 * sueno - 14)).astype(int)
X = np.column_stack([estudio, sueno])          # forma: (60, 2)

def perdida(w, b):
    pr = sigmoide(X @ w + b)                   # forma: (60,)
    return -np.mean(yv * np.log(pr) + (1 - yv) * np.log(1 - pr))

w0, b0 = np.array([0.5, 0.5]), -5.0
pr = sigmoide(X @ w0 + b0)
grad_w = X.T @ (pr - yv) / len(yv)             # forma: (2,)  fórmula deducida
grad_b = np.mean(pr - yv)
h = 1e-6                                       # paso pequeño de las diferencias finitas
num_w = [(perdida(w0 + d, b0) - perdida(w0 - d, b0)) / (2 * h) for d in ([h, 0], [0, h])]
num_b = (perdida(w0, b0 + h) - perdida(w0, b0 - h)) / (2 * h)
print('fórmula: ', np.round(grad_w, 5), round(grad_b, 5))
print('numérico:', np.round(num_w, 5), round(num_b, 5))

# %% 7 · Entrenar la regresión logística con descenso de gradiente
w, b = np.zeros(2), 0.0                        # el modelo empieza sin saber nada
tasa, epocas = 0.2, 20000
historia, fronteras = [], {}
for epoca in range(epocas):
    pr = sigmoide(X @ w + b)                   # 1. predecir
    historia.append(-np.mean(yv * np.log(pr) + (1 - yv) * np.log(1 - pr)))   # 2. medir
    w = w - tasa * X.T @ (pr - yv) / len(yv)   # 3. corregir los pesos
    b = b - tasa * np.mean(pr - yv)
    if epoca in (10, 100, 1000, 19999):
        fronteras[epoca] = (w.copy(), b)
for e in [0, 10, 100, 1000, 19999]:
    print('época', e, ' pérdida', round(historia[e], 4))
print('w =', np.round(w, 3), ' b =', round(b, 3))

# %% 8 · Curva de pérdida y evolución de la frontera
fig, ejes = plt.subplots(1, 2, figsize=(10, 3.8))
ejes[0].plot(historia); ejes[0].set_xscale('log')
ejes[0].set_xlabel('época (escala logarítmica)'); ejes[0].set_ylabel('entropía cruzada')
ejes[1].scatter(estudio, sueno, c=yv, cmap='coolwarm', edgecolors='k')
xs = np.array([0, 10])
for e, (we, be) in fronteras.items():
    ejes[1].plot(xs, -(we[0] * xs + be) / we[1], label='época ' + str(e))
ejes[1].set_ylim(4, 9); ejes[1].set_xlabel('horas de estudio'); ejes[1].set_ylabel('horas de sueño')
ejes[1].legend(fontsize=8); plt.show()
print('acierto:', np.mean((sigmoide(X @ w + b) >= 0.5) == yv))

# %% 9 · Comprobación con scikit-learn
from sklearn.linear_model import LogisticRegression

modelo = LogisticRegression(C=np.inf).fit(X, yv)   # sin regularización
print('scikit-learn: w =', np.round(modelo.coef_[0], 3), ' b =', round(modelo.intercept_[0], 3))
print('pérdida scikit-learn:', round(log_loss(yv, modelo.predict_proba(X)[:, 1]), 5))
print('pérdida nuestra:     ', round(historia[-1], 5))

# %% 10 · Cuando la probabilidad llega a ser exactamente 1
print(sigmoide(40.0) == 1.0)                   # el ordenador redondea a 1
print(-np.log(1 - sigmoide(40.0)))             # pérdida si la verdad era y = 0
p_rec = np.clip(sigmoide(40.0), 1e-15, 1 - 1e-15)   # recortar lejos de 0 y de 1
print(round(-np.log(1 - p_rec), 3))

# %% 11 · Un error frecuente [error]
y_cortas = np.array([1, 0, 1])                 # forma: (3,)  tres etiquetas...
p_cortas = np.array([0.9, 0.2])                # forma: (2,)  ...pero solo dos probabilidades
print(-np.mean(y_cortas * np.log(p_cortas) + (1 - y_cortas) * np.log(1 - p_cortas)))
