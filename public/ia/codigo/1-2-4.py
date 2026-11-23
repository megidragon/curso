# Clase ia-1.2.4 · Otros clasificadores: árboles, bosques y máquinas de vectores de soporte
# La tabla del tenis es el ejemplo clásico del libro de Tom Mitchell (1997).
# Los tumores son el conjunto real load_breast_cancer() que trae scikit-learn.

# %% 1 · La tabla del tenis
import numpy as np
import pandas as pd

tenis = pd.DataFrame({
    'cielo': ['sol', 'sol', 'nubes', 'lluvia', 'lluvia', 'lluvia', 'nubes',
              'sol', 'sol', 'lluvia', 'sol', 'nubes', 'nubes', 'lluvia'],
    'temperatura': ['calor', 'calor', 'calor', 'templado', 'fresco', 'fresco', 'fresco',
                    'templado', 'fresco', 'templado', 'templado', 'templado', 'calor', 'templado'],
    'humedad': ['alta', 'alta', 'alta', 'alta', 'normal', 'normal', 'normal',
                'alta', 'normal', 'normal', 'normal', 'alta', 'normal', 'alta'],
    'viento': ['débil', 'fuerte', 'débil', 'débil', 'débil', 'fuerte', 'fuerte',
               'débil', 'débil', 'débil', 'fuerte', 'fuerte', 'débil', 'fuerte'],
    'juega': ['no', 'no', 'sí', 'sí', 'sí', 'no', 'sí', 'no', 'sí', 'sí', 'sí', 'sí', 'sí', 'no']})
print(tenis.shape)                             # (14, 5): 14 días, 4 preguntas y la respuesta
print(tenis.head(3))
print(tenis['juega'].value_counts())

# %% 2 · La entropía: cuánto desorden hay en un grupo
def entropia(etiquetas):
    p = etiquetas.value_counts(normalize=True).to_numpy()   # proporción de cada clase
    return 0.0 - np.sum(p * np.log2(p))        # en bits

print('raíz (9 sí, 5 no):', round(entropia(tenis['juega']), 4))
print('grupo puro:', entropia(pd.Series(['sí', 'sí', 'sí'])))
print('mitad y mitad:', entropia(pd.Series(['sí', 'no'])))

# %% 3 · La ganancia de información de cada pregunta
def ganancia(tabla, columna, objetivo='juega'):
    total = entropia(tabla[objetivo])
    despues = 0.0
    for valor, grupo in tabla.groupby(columna):
        peso = len(grupo) / len(tabla)         # qué parte de los días cae en esta rama
        despues += peso * entropia(grupo[objetivo])
    return total - despues

for col in ['cielo', 'temperatura', 'humedad', 'viento']:
    print(col.ljust(12), round(ganancia(tenis, col), 4))

# %% 4 · El segundo nivel del árbol
for rama in ['sol', 'nubes', 'lluvia']:
    sub = tenis[tenis['cielo'] == rama]        # solo los días con ese cielo
    print(rama, '-> sí:', (sub['juega'] == 'sí').sum(), ' no:', (sub['juega'] == 'no').sum(),
          ' entropía:', round(entropia(sub['juega']), 3))
    if entropia(sub['juega']) > 0:
        for col in ['temperatura', 'humedad', 'viento']:
            print('   ', col.ljust(12), round(ganancia(sub, col), 3))

# %% 5 · La impureza de Gini, la otra medida del desorden
def gini(etiquetas):
    p = etiquetas.value_counts(normalize=True).to_numpy()
    return 1 - np.sum(p ** 2)

print('Gini de la raíz:', round(gini(tenis['juega']), 4))
for col in ['cielo', 'temperatura', 'humedad', 'viento']:
    despues = sum(len(g) / 14 * gini(g['juega']) for _, g in tenis.groupby(col))
    print(col.ljust(12), 'reduce el Gini en', round(gini(tenis['juega']) - despues, 4))

# %% 6 · El tumor: el conjunto de Wisconsin
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

cancer = load_breast_cancer()
X, y = cancer.data, cancer.target              # X forma: (569, 30)   y forma: (569,)
print(X.shape, cancer.target_names, np.bincount(y))
print(cancer.feature_names[:4])
X_ent, X_pru, y_ent, y_pru = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
print(X_ent.shape, X_pru.shape)

# %% 7 · Un árbol de decisión, sin límite y con límite
from sklearn.tree import DecisionTreeClassifier

for prof in [None, 3]:
    arbol = DecisionTreeClassifier(max_depth=prof, random_state=0).fit(X_ent, y_ent)
    print('profundidad máx.', prof, '-> real', arbol.get_depth(),
          ' acierto ent.', round(arbol.score(X_ent, y_ent), 3),
          ' prueba', round(arbol.score(X_pru, y_pru), 3))

# %% 8 · El árbol aprendido, dibujado
import matplotlib.pyplot as plt
from sklearn.tree import plot_tree

plt.figure(figsize=(13, 6))
plot_tree(arbol, feature_names=list(cancer.feature_names),
          class_names=list(cancer.target_names), filled=True, fontsize=8)
plt.show()
print('pregunta de la raíz:', cancer.feature_names[arbol.tree_.feature[0]],
      '<=', round(arbol.tree_.threshold[0], 2))

# %% 9 · Un bosque aleatorio: muchos árboles votando
from sklearn.ensemble import RandomForestClassifier

for n in [1, 10, 100]:
    bosque = RandomForestClassifier(n_estimators=n, random_state=0).fit(X_ent, y_ent)
    print(n, 'árboles -> acierto en prueba', round(bosque.score(X_pru, y_pru), 3))
print('cada árbol mira', bosque.estimators_[0].max_features, '-> sqrt(30) ≈', round(np.sqrt(30), 2))

# %% 10 · El margen máximo con ocho puntos
from sklearn.svm import SVC

P8 = np.array([[1, 3], [2, 4.5], [1, 5], [2.2, 3.2],      # clase 0
               [4, 1], [5, 2], [4.2, 3], [5.5, 0.8]])     # clase 1;  forma: (8, 2)
c8 = np.array([0, 0, 0, 0, 1, 1, 1, 1])
lineal = SVC(kernel='linear', C=1e6).fit(P8, c8)          # C enorme: margen «duro»
w8, b8 = lineal.coef_[0], lineal.intercept_[0]
print('w =', np.round(w8, 3), ' b =', round(b8, 3))
print('vectores de soporte:', lineal.support_vectors_.tolist())
print('anchura del margen 2/|w| =', round(2 / np.linalg.norm(w8), 3))

# %% 11 · Una máquina de vectores de soporte, sin escalar y escalando
media, desv = X_ent.mean(axis=0), X_ent.std(axis=0)   # solo con el entrenamiento
Xe_n, Xp_n = (X_ent - media) / desv, (X_pru - media) / desv
svm_bruto = SVC().fit(X_ent, y_ent)
svm = SVC().fit(Xe_n, y_ent)
print('SVM sin escalar: acierto en prueba', round(svm_bruto.score(X_pru, y_pru), 3))
print('SVM escalando:   acierto en prueba', round(svm.score(Xp_n, y_pru), 3))
print('vectores de soporte por clase:', svm.n_support_, 'de', len(y_ent), 'ejemplos')

# %% 12 · Los cuatro modelos, lado a lado
from sklearn.linear_model import LogisticRegression

modelos = {'árbol (prof. 3)': (arbol, X_pru), 'bosque (100)': (bosque, X_pru),
           'SVM escalada': (svm, Xp_n),
           'reg. logística': (LogisticRegression(max_iter=5000).fit(Xe_n, y_ent), Xp_n)}
for nombre, (m, Xp) in modelos.items():
    pred = m.predict(Xp)
    print(nombre.ljust(16), 'acierto', round(np.mean(pred == y_pru), 3),
          ' malignos no detectados', np.sum((y_pru == 0) & (pred == 1)))

# %% 13 · Un error frecuente [error]
texto = tenis[['cielo', 'viento']].to_numpy()  # forma: (14, 2)  ¡son palabras!
print(texto.astype(float))                     # lo mismo que intenta hacer fit por dentro
