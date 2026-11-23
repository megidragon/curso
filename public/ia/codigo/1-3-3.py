# Clase ia-1.3.3 · Proyecto: un problema real de principio a fin con scikit-learn

# %% 1 · Cargar la tabla
import numpy as np
import pandas as pd
from sklearn.datasets import load_diabetes

datos = load_diabetes(scaled=False, as_frame=True)   # valores en sus unidades originales
tabla = datos.frame                                  # 10 columnas + 'target'
print(tabla.shape)
print(tabla.head(3))

# %% 2 · Apartar la prueba antes de mirar nada más
from sklearn.model_selection import train_test_split

X = tabla.drop(columns='target')                     # forma: (442, 10)
y = tabla['target']                                  # forma: (442,)
X_ent, X_prueba, y_ent, y_prueba = train_test_split(X, y, test_size=0.2, random_state=0)
print('entrenamiento:', X_ent.shape, ' prueba:', X_prueba.shape)

# %% 3 · Explorar (solo el entrenamiento)
resumen = X_ent.describe().loc[['mean', 'std', 'min', 'max']]
print(resumen.round(1).to_string())
print()
print('objetivo: media', round(y_ent.mean(), 1), ' desviación', round(y_ent.std(), 1),
      ' mínimo', y_ent.min(), ' máximo', y_ent.max())
correlaciones = X_ent.corrwith(y_ent).sort_values(ascending=False)
print('correlación de cada columna con el objetivo:')
print(correlaciones.round(2).to_string())

# %% 4 · Dos gráficas de exploración
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 2, figsize=(10, 3.8))
ejes[0].hist(y_ent, bins=20)
ejes[0].set_xlabel('progresión al cabo de un año'); ejes[0].set_ylabel('pacientes')
ejes[1].scatter(X_ent['bmi'], y_ent, s=10)
ejes[1].set_xlabel('índice de masa corporal (bmi)'); ejes[1].set_ylabel('progresión')
plt.show()

# %% 5 · R² a mano y con scikit-learn
from sklearn.metrics import r2_score

real = np.array([3.0, 5.0, 7.0, 9.0])
pred = np.array([4.0, 5.0, 6.0, 10.0])
ss_res = np.sum((real - pred) ** 2)                  # lo que el modelo no explica
ss_tot = np.sum((real - real.mean()) ** 2)           # la variación total
print(ss_res, ss_tot, 1 - ss_res / ss_tot)
print('r2_score:', r2_score(real, pred))
print('prediciendo siempre la media:', r2_score(real, np.full(4, real.mean())))

# %% 6 · La línea base
from sklearn.dummy import DummyRegressor
from sklearn.model_selection import cross_val_score

base = DummyRegressor()                              # predice siempre la media del entrenamiento
notas_base = cross_val_score(base, X_ent, y_ent, cv=5)   # R² en cada uno de los 5 pliegues
print('R² por pliegue:', notas_base.round(3))
print('media:', notas_base.mean().round(3))

# %% 7 · Una tubería: escalar y después ajustar
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression

tuberia = Pipeline([('escalar', StandardScaler()),
                    ('modelo', LinearRegression())])
notas = cross_val_score(tuberia, X_ent, y_ent, cv=5)
print('R² por pliegue:', notas.round(3))
print(f'media {notas.mean():.3f}  ±  {notas.std():.3f}')

# %% 8 · Comparar tres modelos con validación cruzada
from sklearn.linear_model import Ridge
from sklearn.ensemble import RandomForestRegressor

candidatos = {
    'lineal': LinearRegression(),
    'ridge (alfa=1)': Ridge(alpha=1.0),
    'bosque aleatorio': RandomForestRegressor(random_state=0),
}
for nombre, modelo in candidatos.items():
    tub = Pipeline([('escalar', StandardScaler()), ('modelo', modelo)])
    r2 = cross_val_score(tub, X_ent, y_ent, cv=5)
    print(f'{nombre:17s} R² = {r2.mean():.3f} ± {r2.std():.3f}')

# %% 9 · Ajustar hiperparámetros con GridSearchCV
from sklearn.model_selection import GridSearchCV

tub_ridge = Pipeline([('escalar', StandardScaler()), ('modelo', Ridge())])
rejilla_ridge = {'modelo__alpha': [0.01, 0.1, 1, 10, 100, 1000]}
busca_ridge = GridSearchCV(tub_ridge, rejilla_ridge, cv=5).fit(X_ent, y_ent)
print('ridge:  ', busca_ridge.best_params_, round(busca_ridge.best_score_, 3))

tub_bosque = Pipeline([('escalar', StandardScaler()), ('modelo', RandomForestRegressor(random_state=0))])
rejilla_bosque = {'modelo__max_depth': [3, 5, None], 'modelo__min_samples_leaf': [1, 5, 20]}
busca_bosque = GridSearchCV(tub_bosque, rejilla_bosque, cv=5).fit(X_ent, y_ent)
print('bosque: ', busca_bosque.best_params_, round(busca_bosque.best_score_, 3))

# %% 10 · Un nombre de parámetro mal escrito [error]
GridSearchCV(tub_ridge, {'alpha': [0.1, 1, 10]}, cv=5).fit(X_ent, y_ent)

# %% 11 · La evaluación final, una sola vez
final = busca_ridge if busca_ridge.best_score_ >= busca_bosque.best_score_ else busca_bosque
pred_prueba = final.predict(X_prueba)                # el mejor, ya reentrenado con todo el entrenamiento
r2_prueba = r2_score(y_prueba, pred_prueba)
recm = np.sqrt(np.mean((y_prueba - pred_prueba) ** 2))
print('modelo elegido:', final.best_estimator_.named_steps['modelo'])
print(f'R² en prueba: {r2_prueba:.3f}')
print(f'raíz del error cuadrático medio: {recm:.1f}')

# %% 12 · Predicho frente a real
plt.figure(figsize=(5, 5))
plt.scatter(y_prueba, pred_prueba, s=14)
plt.plot([25, 346], [25, 346], 'r--', label='predicción perfecta')
plt.xlabel('progresión real'); plt.ylabel('progresión predicha')
plt.title(f'89 pacientes de prueba, R² = {r2_prueba:.2f}')
plt.legend()
plt.show()

# %% 13 · Qué columnas pesan más
pesos = pd.Series(busca_ridge.best_estimator_.named_steps['modelo'].coef_, index=X.columns)
print(pesos.round(1).sort_values(key=abs, ascending=False).to_string())

# %% 14 · Al límite: elegir mirando la prueba
rng = np.random.default_rng(0)
ruido_ent = rng.normal(size=(len(X_ent), 200))       # 200 columnas de puro azar   forma: (353, 200)
ruido_prueba = rng.normal(size=(len(X_prueba), 200)) # forma: (89, 200)
r2s = []
for j in range(200):                                 # un modelo con cada columna, puntuado en prueba
    m = LinearRegression().fit(ruido_ent[:, [j]], y_ent)
    r2s.append(r2_score(y_prueba, m.predict(ruido_prueba[:, [j]])))
elegidas = np.argsort(r2s)[::-1][:10]                # las 10 que mejor «funcionan» en prueba
trampa = LinearRegression().fit(ruido_ent[:, elegidas], y_ent)
print(f'R² en prueba con 10 columnas de azar: {r2_score(y_prueba, trampa.predict(ruido_prueba[:, elegidas])):.3f}')
cv = cross_val_score(LinearRegression(), ruido_ent[:, elegidas], y_ent, cv=5).mean()
print(f'las mismas columnas con validación cruzada: {cv:.3f}')

# %% 15 · Datos para el laboratorio [oculto]
import json
alfas = np.logspace(-2, 4, 25)
curva = GridSearchCV(tub_ridge, {'modelo__alpha': alfas}, cv=5, return_train_score=True).fit(X_ent, y_ent)
lab = {'real': y_prueba.tolist(), 'pred': np.round(pred_prueba, 2).tolist(), 'media_ent': round(float(y_ent.mean()), 3),
       'alfas': alfas.round(5).tolist(),
       'cv': curva.cv_results_['mean_test_score'].round(4).tolist(),
       'ent': curva.cv_results_['mean_train_score'].round(4).tolist()}
with open('1-3-3-lab.js', 'w', encoding='utf-8') as f:
    f.write('window.DATOS_1_3_3 = ' + json.dumps(lab, separators=(',', ':')) + ';\n')
print('ok')
