# Clase ia-1.2.1 · Regresión logística: de una puntuación a una probabilidad
# Las horas de estudio, las horas de sueño y los aprobados son datos INVENTADOS con semilla.

# %% 1 · Los datos: horas de estudio y aprobado
import numpy as np

rng = np.random.default_rng(1)                 # semilla fija: siempre los mismos datos
horas = np.round(rng.uniform(0, 10, 40), 1)    # forma: (40,)  horas de estudio
prob_real = 1 / (1 + np.exp(-1.2 * (horas - 5)))   # regla oculta que inventamos
aprobado = (rng.uniform(0, 1, 40) < prob_real).astype(int)   # forma: (40,)  1 = aprueba
print('primeras horas:   ', horas[:8])
print('primeros aprobados:', aprobado[:8])
print('aprueban', aprobado.sum(), 'de', len(aprobado))

# %% 2 · Una recta no sirve para responder «sí o no»
w_r, b_r = np.polyfit(horas, aprobado, 1)      # la recta de mínimos cuadrados (clase 1.1.1)
print('recta: y =', round(w_r, 3), '* horas +', round(b_r, 3))
for h in [0, 5, 10, 15]:
    print(h, 'horas ->', round(w_r * h + b_r, 3))

# %% 3 · La sigmoide y su gráfica
import matplotlib.pyplot as plt

def sigmoide(z):
    return 1 / (1 + np.exp(-z))                # aplasta cualquier número entre 0 y 1

print(sigmoide(np.array([-2.0, 0.0, 2.0])))    # forma: (3,)
z = np.linspace(-8, 8, 200)                    # forma: (200,)
plt.figure(figsize=(6, 3.2))
plt.plot(z, sigmoide(z))
plt.axhline(0.5, color='gray', linestyle='--')
plt.xlabel('puntuación z')
plt.ylabel('sigmoide(z)')
plt.show()

# %% 4 · Predecir con pesos elegidos a mano
w, b = 1.2, -6.0                               # pesos fijados a mano (no entrenados)
nuevos = np.array([3.0, 5.0, 7.0])             # forma: (3,)  horas de tres alumnos
z = w * nuevos + b                             # puntuación de cada uno
p = sigmoide(z)                                # probabilidad de aprobar
clase = (p >= 0.5).astype(int)                 # umbral de decisión 0.5
print('puntuación:', z)
print('probabilidad:', np.round(p, 3))
print('clase:', clase)

# %% 5 · El umbral y el acierto sobre los 40 alumnos
p_todos = sigmoide(w * horas + b)              # forma: (40,)
for umbral in [0.3, 0.5, 0.7]:
    pred = (p_todos >= umbral).astype(int)
    print('umbral', umbral, '-> acierto', np.mean(pred == aprobado))
print('frontera: horas =', -b / w)

# %% 6 · Dos características: la frontera es una recta
rng = np.random.default_rng(2)
estudio = np.round(rng.uniform(0, 10, 60), 1)  # forma: (60,)
sueno = np.round(rng.uniform(4, 9, 60), 1)     # forma: (60,)  horas de sueño
p_real = sigmoide(1.0 * estudio + 1.5 * sueno - 14)
apr2 = (rng.uniform(0, 1, 60) < p_real).astype(int)
w1, w2, b2 = 1.0, 1.5, -14.0                   # pesos a mano
pred2 = (sigmoide(w1 * estudio + w2 * sueno + b2) >= 0.5).astype(int)
print('acierto:', np.mean(pred2 == apr2))
xs = np.linspace(0, 10, 2)
plt.figure(figsize=(6, 4))
plt.scatter(estudio, sueno, c=apr2, cmap='coolwarm', edgecolors='k')
plt.plot(xs, -(w1 * xs + b2) / w2, 'k-', label='frontera z = 0')
plt.xlabel('horas de estudio'); plt.ylabel('horas de sueño')
plt.ylim(4, 9); plt.legend(); plt.show()

# %% 7 · Comprobación con scikit-learn
from sklearn.linear_model import LogisticRegression

modelo = LogisticRegression(C=np.inf)          # C=np.inf: sin regularización
modelo.fit(horas.reshape(-1, 1), aprobado)     # X debe tener forma (40, 1)
print('w =', modelo.coef_[0, 0].round(3), ' b =', modelo.intercept_[0].round(3))
print('frontera: horas =', round(-modelo.intercept_[0] / modelo.coef_[0, 0], 2))
print('P(aprobar | 5 h) =', modelo.predict_proba([[5.0]])[0, 1].round(3))

# %% 8 · Un error frecuente [error]
puntuaciones = [-2.0, 0.0, 2.0]                # una lista de Python, no un array
print(1 / (1 + np.exp(-puntuaciones)))
