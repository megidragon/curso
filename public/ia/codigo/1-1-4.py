# Clase ia-1.1.4 · Sobreajuste, regularización y validación cruzada

# %% 1 · Setenta medidas y tres grupos
import numpy as np

rng = np.random.default_rng(4)
n = 70
t = np.round(rng.uniform(0, 2.4, n), 3)        # instantes al azar, en segundos; forma: (70,)
altura = np.round(1 + 12 * t - 4.905 * t ** 2 + rng.normal(0, 0.5, n), 3)  # metros (inventado)

orden = rng.permutation(n)                      # barajamos antes de repartir (ia-0.3.2)
ent, val, prueba = orden[:30], orden[30:50], orden[50:]
desarrollo = orden[:50]                         # entrenamiento + validación
print('entrenamiento:', len(ent), ' validación:', len(val), ' prueba:', len(prueba))

def potencias(t, grado):
    """Columnas u, u², …, u^grado, con u = t llevado al intervalo [-1, 1]."""
    u = (t - 1.2) / 1.2
    return np.column_stack([u ** k for k in range(1, grado + 1)])   # forma: (len(t), grado)

print('forma de potencias(t, 15):', potencias(t, 15).shape)

# %% 2 · Error de entrenamiento y de validación según el grado
from sklearn.linear_model import LinearRegression

def ecm(modelo, X, y):
    return np.mean((modelo.predict(X) - y) ** 2)

grados = range(1, 16)
ecm_ent, ecm_val = [], []
for g in grados:
    X_ent, X_val = potencias(t[ent], g), potencias(t[val], g)
    modelo = LinearRegression().fit(X_ent, altura[ent])
    ecm_ent.append(ecm(modelo, X_ent, altura[ent]))
    ecm_val.append(ecm(modelo, X_val, altura[val]))
for g in [1, 2, 3, 5, 10, 15]:
    print(f'grado {g:2}:  entrenamiento {ecm_ent[g - 1]:8.3f}   validación {ecm_val[g - 1]:10.3f}')

# %% 3 · Las dos curvas
import matplotlib.pyplot as plt

plt.plot(grados, ecm_ent, 'o-', label='entrenamiento')
plt.plot(grados, ecm_val, 'o-', label='validación')
plt.yscale('log')
plt.xlabel('grado del polinomio')
plt.ylabel('ECM')
plt.legend()
plt.show()

# %% 4 · Sesgo y varianza con 300 conjuntos de datos
t_malla = np.linspace(0.1, 2.3, 50)             # puntos donde medimos
verdad = 1 + 12 * t_malla - 4.905 * t_malla ** 2
for g in [1, 2, 8]:
    predicciones = []
    for repeticion in range(300):               # 300 conjuntos de 30 medidas distintos
        t_r = rng.uniform(0, 2.4, 30)
        h_r = 1 + 12 * t_r - 4.905 * t_r ** 2 + rng.normal(0, 0.5, 30)
        m = LinearRegression().fit(potencias(t_r, g), h_r)
        predicciones.append(m.predict(potencias(t_malla, g)))
    P = np.array(predicciones)                  # forma: (300, 50)
    sesgo2 = np.mean((P.mean(axis=0) - verdad) ** 2)
    varianza = np.mean(P.var(axis=0))
    print(f'grado {g:2}:  sesgo² = {sesgo2:7.4f}   varianza = {varianza:9.4f}')

# %% 5 · Regularización L2 en el descenso de gradiente
def entrenar_l2(X, y, tasa, epocas, lam):
    w, b = np.zeros(X.shape[1]), 0.0
    for epoca in range(epocas):
        error = X @ w + b - y
        d_w = 2 * X.T @ error / len(y) + 2 * lam * w   # el término nuevo: 2·λ·w
        d_b = 2 * np.mean(error)                       # el sesgo no se penaliza
        w, b = w - tasa * d_w, b - tasa * d_b
    return w, b

X15_ent, X15_val = potencias(t[ent], 15), potencias(t[val], 15)
for lam in [0.001, 0.01, 0.1]:
    w, b = entrenar_l2(X15_ent, altura[ent], 0.3, 20000, lam)
    e_ent = np.mean((X15_ent @ w + b - altura[ent]) ** 2)
    e_val = np.mean((X15_val @ w + b - altura[val]) ** 2)
    print(f'λ = {lam:<6}: entrenamiento {e_ent:.3f}  validación {e_val:.3f}  tamaño de los pesos {np.linalg.norm(w):.2f}')

# %% 6 · Comprobación con Ridge de scikit-learn
from sklearn.linear_model import Ridge

lam = 0.01
w, b = entrenar_l2(X15_ent, altura[ent], 0.3, 20000, lam)
ridge = Ridge(alpha=len(ent) * lam).fit(X15_ent, altura[ent])   # su α equivale a n·λ
print('nuestros pesos (los 4 primeros):', w[:4].round(4))
print('Ridge          (los 4 primeros):', ridge.coef_[:4].round(4))
print('¿coinciden?', np.allclose(w, ridge.coef_, atol=1e-4), np.isclose(b, ridge.intercept_))

# %% 7 · Regularización L1: pesos que se vuelven cero
from sklearn.datasets import load_diabetes
from sklearn.linear_model import Lasso

Xd, yd = load_diabetes(return_X_y=True, scaled=False)
Zd = (Xd - Xd.mean(axis=0)) / Xd.std(axis=0)    # forma: (442, 10)

def entrenar_l1(X, y, tasa, epocas, lam):
    w, b = np.zeros(X.shape[1]), 0.0
    for epoca in range(epocas):
        error = X @ w + b - y
        w = w - tasa * 2 * X.T @ error / len(y)               # paso normal del ECM
        w = np.sign(w) * np.maximum(np.abs(w) - tasa * lam, 0) # acercar a 0; si cruza, se queda en 0
        b = b - tasa * 2 * np.mean(error)
    return w, b

for lam in [1, 10, 40]:
    w1, _ = entrenar_l1(Zd, yd, 0.1, 5000, lam)
    lasso = Lasso(alpha=lam / 2, tol=1e-10, max_iter=100000).fit(Zd, yd)  # α = λ/2; más precisión
    print(f'λ = {lam:2}: pesos en cero = {np.sum(w1 == 0)}  ¿igual que Lasso? {np.allclose(w1, lasso.coef_, atol=1e-3)}')
    print('        ', w1.round(1))

# %% 8 · Validación cruzada de cinco pliegues, a mano
pliegues = np.array_split(desarrollo, 5)        # 5 grupos de 10 índices
X15 = potencias(t, 15)                          # forma: (70, 15)
lambdas = [1e-6, 1e-4, 1e-3, 1e-2, 1e-1, 1.0]
resultados = []
for lam in lambdas:
    errores = []
    for k in range(5):
        i_val = pliegues[k]                                          # el pliegue k valida
        i_ent = np.concatenate([pliegues[j] for j in range(5) if j != k])   # los otros 4 entrenan
        m = Ridge(alpha=len(i_ent) * lam).fit(X15[i_ent], altura[i_ent])
        errores.append(np.mean((m.predict(X15[i_val]) - altura[i_val]) ** 2))
    resultados.append(np.mean(errores))
    print(f'λ = {lam:<7}: ECM en cada pliegue {np.round(errores, 3)}  media {np.mean(errores):.4f}')

# %% 9 · Comprobación con cross_val_score
from sklearn.model_selection import KFold, cross_val_score

for lam, r in zip(lambdas, resultados):
    puntos = cross_val_score(Ridge(alpha=40 * lam), X15[desarrollo], altura[desarrollo],
                             cv=KFold(n_splits=5), scoring='neg_mean_squared_error')
    print(f'λ = {lam:<7}: a mano {r:.4f}   scikit-learn {-puntos.mean():.4f}')

# %% 10 · Elegir λ y medir una sola vez en prueba
mejor = lambdas[int(np.argmin(resultados))]
final = Ridge(alpha=len(desarrollo) * mejor).fit(X15[desarrollo], altura[desarrollo])
sin_reg = LinearRegression().fit(X15[desarrollo], altura[desarrollo])
print('λ elegido:', mejor)
print(f'ECM en prueba con λ elegido: {np.mean((final.predict(X15[prueba]) - altura[prueba]) ** 2):.3f}')
print(f'ECM en prueba sin regularizar: {np.mean((sin_reg.predict(X15[prueba]) - altura[prueba]) ** 2):.3f}')

t_fino = np.linspace(0, 2.4, 400)
plt.scatter(t[desarrollo], altura[desarrollo], color='gray', label='desarrollo')
plt.plot(t_fino, sin_reg.predict(potencias(t_fino, 15)), label='grado 15 sin regularizar')
plt.plot(t_fino, final.predict(potencias(t_fino, 15)), label=f'grado 15 con λ = {mejor}')
plt.ylim(-2, 11)
plt.xlabel('tiempo (s)')
plt.ylabel('altura (m)')
plt.legend()
plt.show()
