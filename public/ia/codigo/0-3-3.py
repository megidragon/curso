# Clase ia-0.3.3 · Tu primer modelo: los k vecinos más cercanos, desde cero

# %% 1 · Los datos: dos medidas de las flores
import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split

iris = load_iris()
X = iris.data[:, 2:4]                 # forma: (150, 2) -> largo y ancho del pétalo, en cm
y = iris.target                       # forma: (150,)
X_ent, X_pru, y_ent, y_pru = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)
print(X_ent.shape, X_pru.shape)       # 112 para entrenar, 38 para probar
print("especies en entrenamiento:", np.bincount(y_ent))

# %% 2 · La distancia entre dos flores
a = np.array([1.4, 0.2])              # una setosa: pétalo de 1.4 x 0.2 cm
b = np.array([4.5, 1.5])              # una versicolor: pétalo de 4.5 x 1.5 cm
dif = a - b                           # [-3.1, -1.3]
d = np.sqrt(np.sum(dif ** 2))         # Pitágoras: raíz de la suma de cuadrados
print(dif, d)
print(np.linalg.norm(a - b))          # lo mismo con NumPy

# %% 3 · Distancias de una flor nueva a todas las de entrenamiento
nueva = np.array([4.8, 1.6])                          # una flor que no conocemos
dist = np.sqrt(np.sum((X_ent - nueva) ** 2, axis=1))  # forma: (112,) una distancia por flor
orden = np.argsort(dist, kind="stable")               # índices de la más cercana a la más lejana
k = 5
vecinos = orden[:k]
print("distancias de los 5 vecinos:", dist[vecinos].round(3))
print("sus especies:", y_ent[vecinos])

# %% 4 · Votar
votos = np.bincount(y_ent[vecinos], minlength=3)   # cuántos vecinos de cada especie
print("votos (setosa, versicolor, virginica):", votos)
ganadora = np.argmax(votos)                         # la especie con más votos
print("predicción:", ganadora, iris.target_names[ganadora])

# %% 5 · El clasificador completo
def predecir_knn(X_ent, y_ent, X_nuevos, k):
    """Clasifica cada fila de X_nuevos por votación de sus k vecinos más cercanos."""
    predicciones = []
    for x in X_nuevos:
        dist = np.sqrt(np.sum((X_ent - x) ** 2, axis=1))   # distancia a cada flor conocida
        vecinos = np.argsort(dist, kind="stable")[:k]       # los k más cercanos
        votos = np.bincount(y_ent[vecinos], minlength=3)    # recuento de especies
        predicciones.append(np.argmax(votos))               # gana la más votada
    return np.array(predicciones)

pred = predecir_knn(X_ent, y_ent, X_pru, k=5)      # forma: (38,)
print("primeras 10 predicciones:", pred[:10])
print("primeras 10 reales:      ", y_pru[:10])
print("acierto en prueba:", round(np.mean(pred == y_pru), 3))

# %% 6 · Comprobar con scikit-learn
from sklearn.neighbors import KNeighborsClassifier

modelo = KNeighborsClassifier(n_neighbors=5)   # por defecto usa la distancia euclídea
modelo.fit(X_ent, y_ent)                       # «entrenar» = guardar las flores
pred_sk = modelo.predict(X_pru)
print("¿mismas predicciones?", np.array_equal(pred, pred_sk))
print("acierto de scikit-learn:", round(modelo.score(X_pru, y_pru), 3))
print("flor nueva [4.8, 1.6] ->", iris.target_names[modelo.predict([[4.8, 1.6]])[0]])

# %% 7 · La frontera de decisión para varios k
import matplotlib.pyplot as plt

xs = np.linspace(0.5, 7.5, 141)                     # 141 valores de largo
ys = np.linspace(0, 2.8, 57)                        # 57 valores de ancho
GX, GY = np.meshgrid(xs, ys)                        # rejilla, forma: (57, 141)
rejilla = np.column_stack([GX.ravel(), GY.ravel()]) # forma: (8037, 2)
fig, ejes = plt.subplots(1, 3, figsize=(12, 3.6), sharey=True)
for eje, kk in zip(ejes, [1, 15, 60]):
    zona = predecir_knn(X_ent, y_ent, rejilla, kk).reshape(GX.shape)
    eje.contourf(GX, GY, zona, levels=[-0.5, 0.5, 1.5, 2.5], alpha=0.25, colors=["C0", "C1", "C2"])
    for c, marca in zip(range(3), ["o", "s", "^"]):
        eje.scatter(X_ent[y_ent == c, 0], X_ent[y_ent == c, 1], marker=marca, s=18, color=f"C{c}")
    eje.set(title=f"k = {kk}", xlabel="largo del pétalo (cm)")
ejes[0].set_ylabel("ancho del pétalo (cm)")
plt.tight_layout()
plt.show()

# %% 8 · ¿Qué k elegir?
for kk in [1, 3, 5, 15, 40, 60, 112]:
    p_ent = predecir_knn(X_ent, y_ent, X_ent, kk)
    p_pru = predecir_knn(X_ent, y_ent, X_pru, kk)
    print(f"k = {kk:3}   acierto entrenamiento: {np.mean(p_ent == y_ent):.3f}   prueba: {np.mean(p_pru == y_pru):.3f}")

# %% 9 · Restar arrays de formas incompatibles [error]
rara = np.array([4.8, 1.6, 0.3])      # forma: (3,) -> ¡una medida de más!
print(X_ent - rara)                   # X_ent tiene forma (112, 2)
