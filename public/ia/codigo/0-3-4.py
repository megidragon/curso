# Clase ia-0.3.4 · ¿Funciona? Cómo se mide un modelo

# %% 1 · El modelo de la clase anterior
import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split

def predecir_knn(X_ent, y_ent, X_nuevos, k):
    predicciones = []
    for x in X_nuevos:
        dist = np.sqrt(np.sum((X_ent - x) ** 2, axis=1))
        vecinos = np.argsort(dist, kind="stable")[:k]
        predicciones.append(np.argmax(np.bincount(y_ent[vecinos], minlength=3)))
    return np.array(predicciones)

iris = load_iris()
y = iris.target
# Esta vez usamos las medidas del SÉPALO (columnas 0 y 1): el problema es más difícil.
X = iris.data[:, 0:2]                 # forma: (150, 2)
X_ent, X_pru, y_ent, y_pru = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)
pred = predecir_knn(X_ent, y_ent, X_pru, k=5)    # forma: (38,)
print("reales:      ", y_pru[:12])
print("predicciones:", pred[:12])

# %% 2 · Exactitud a mano
aciertos = np.sum(pred == y_pru)      # cuántas predicciones coinciden
total = len(y_pru)
print(aciertos, "de", total, "-> exactitud", round(aciertos / total, 3))

# %% 3 · Una línea base tonta
# Predecir siempre la especie más frecuente del entrenamiento, sin mirar la flor.
mas_frecuente = np.argmax(np.bincount(y_ent))
base = np.full(total, mas_frecuente)          # forma: (38,) todo el mismo número
print("especie más frecuente:", mas_frecuente, "-> exactitud de la línea base:", round(np.mean(base == y_pru), 3))

from sklearn.dummy import DummyClassifier
tonto = DummyClassifier(strategy="most_frequent").fit(X_ent, y_ent)
print("DummyClassifier:", round(tonto.score(X_pru, y_pru), 3))

# %% 4 · El detector que siempre dice «sano»
# Ejemplo inventado: 1000 pacientes, 10 enfermos (1) y 990 sanos (0).
real = np.array([1] * 10 + [0] * 990)
siempre_sano = np.zeros(1000, dtype=int)
print("exactitud:", np.mean(siempre_sano == real))
print("enfermos detectados:", np.sum((siempre_sano == 1) & (real == 1)), "de", np.sum(real == 1))

# %% 5 · La matriz de confusión a mano (¿es virginica?)
# Convertimos el problema en uno de sí/no: positivo = virginica (especie 2).
real_pos = (y_pru == 2)               # forma: (38,) True si de verdad es virginica
pred_pos = (pred == 2)                # True si el modelo dice virginica
VP = np.sum(pred_pos & real_pos)      # verdaderos positivos
FP = np.sum(pred_pos & ~real_pos)     # falsos positivos
FN = np.sum(~pred_pos & real_pos)     # falsos negativos
VN = np.sum(~pred_pos & ~real_pos)    # verdaderos negativos
print("VP =", VP, " FP =", FP, " FN =", FN, " VN =", VN, " total =", VP + FP + FN + VN)

# %% 6 · Precisión, exhaustividad y F1 a mano
precision = VP / (VP + FP)
exhaustividad = VP / (VP + FN)
f1 = 2 * precision * exhaustividad / (precision + exhaustividad)
print("precisión:     ", round(precision, 3))
print("exhaustividad: ", round(exhaustividad, 3))
print("F1:            ", round(f1, 3))

# %% 7 · Lo mismo con sklearn.metrics
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score, accuracy_score

print(confusion_matrix(real_pos, pred_pos))          # filas: real (no, sí); columnas: predicho (no, sí)
print("precisión:", round(precision_score(real_pos, pred_pos), 3),
      " exhaustividad:", round(recall_score(real_pos, pred_pos), 3),
      " F1:", round(f1_score(real_pos, pred_pos), 3))
print("exactitud de las 3 especies:", round(accuracy_score(y_pru, pred), 3))

# %% 8 · La matriz de confusión de las tres especies
M = np.zeros((3, 3), dtype=int)       # filas: especie real; columnas: especie predicha
for r, p in zip(y_pru, pred):
    M[r, p] += 1
print(M)
print("¿igual que scikit-learn?", np.array_equal(M, confusion_matrix(y_pru, pred)))

# %% 9 · Curvas de entrenamiento y validación al barrer k
import matplotlib.pyplot as plt

# Apartamos una validación DENTRO del entrenamiento; la prueba no se toca.
X_e, X_val, y_e, y_val = train_test_split(X_ent, y_ent, test_size=0.25, stratify=y_ent, random_state=0)
ks = np.arange(1, 85)                 # de 1 a 84: todas las flores de entrenamiento
acc_e = [np.mean(predecir_knn(X_e, y_e, X_e, k) == y_e) for k in ks]
acc_v = [np.mean(predecir_knn(X_e, y_e, X_val, k) == y_val) for k in ks]
print(X_e.shape, X_val.shape)
print("k = 1: entrenamiento", round(acc_e[0], 3), " validación", round(acc_v[0], 3))
mejor = ks[np.argmax(acc_v)]
print("mejor k en validación:", mejor, "con", round(max(acc_v), 3))
plt.plot(ks, acc_e, label="entrenamiento")
plt.plot(ks, acc_v, label="validación")
plt.axvline(mejor, color="gray", linestyle="--")
plt.xlabel("k (número de vecinos)")
plt.ylabel("exactitud")
plt.legend()
plt.show()

# %% 10 · La nota final, una sola vez
pred_final = predecir_knn(X_ent, y_ent, X_pru, mejor)
print("k elegido:", mejor, "-> exactitud en prueba:", round(np.mean(pred_final == y_pru), 3))

# %% 11 · Etiquetas de distinta longitud [error]
print(accuracy_score(y_pru, pred[:10]))     # 38 etiquetas reales, solo 10 predicciones
