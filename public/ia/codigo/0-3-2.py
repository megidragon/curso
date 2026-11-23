# Clase ia-0.3.2 · Los datos: la materia prima

# %% 1 · Cargar el conjunto Iris
import numpy as np
from sklearn.datasets import load_iris

iris = load_iris()
X = iris.data                       # forma: (150, 4) -> 150 flores, 4 medidas
y = iris.target                     # forma: (150,)   -> la especie de cada flor (0, 1 o 2)
print(X.shape, y.shape)
print(iris.feature_names)
print(iris.target_names)

# %% 2 · Ejemplo, característica y etiqueta
print("ejemplo 0:", X[0], "-> etiqueta", y[0], "=", iris.target_names[y[0]])
print("ejemplo 100:", X[100], "-> etiqueta", y[100], "=", iris.target_names[y[100]])
print("columna 2 (largo del pétalo), primeras 5:", X[:5, 2])
print("flores de cada especie:", np.bincount(y))    # cuántas veces sale 0, 1 y 2

# %% 3 · Barajar y partir a mano en entrenamiento, validación y prueba
rng = np.random.default_rng(0)       # generador de azar con semilla: siempre igual
orden = rng.permutation(150)         # los números 0..149 desordenados
print("primeros 8 del orden:", orden[:8])
i_ent, i_val, i_pru = orden[:90], orden[90:120], orden[120:]   # 90 / 30 / 30
X_ent, y_ent = X[i_ent], y[i_ent]    # forma: (90, 4) y (90,)
X_val, y_val = X[i_val], y[i_val]    # forma: (30, 4) y (30,)
X_pru, y_pru = X[i_pru], y[i_pru]    # forma: (30, 4) y (30,)
print(X_ent.shape, X_val.shape, X_pru.shape)
print("especies en prueba:", np.bincount(y_pru, minlength=3))

# %% 4 · El alumno que memoriza
# Guarda cada flor de entrenamiento con su especie. Si le preguntan por una flor
# idéntica, responde; si no la ha visto nunca, dice siempre la especie 0.
memoria = {tuple(fila): etiqueta for fila, etiqueta in zip(X_ent, y_ent)}

def memorizador(filas):
    return np.array([memoria.get(tuple(f), 0) for f in filas])

acierto_ent = np.mean(memorizador(X_ent) == y_ent)   # fracción de aciertos
acierto_pru = np.mean(memorizador(X_pru) == y_pru)
print("acierto en entrenamiento:", round(acierto_ent, 3))
print("acierto en prueba:       ", round(acierto_pru, 3))

# %% 5 · Hacer trampa sin querer: fuga de datos
# Si las flores de prueba se cuelan en la memoria, la nota de prueba deja de valer.
memoria_con_fuga = {tuple(f): e for f, e in zip(np.vstack([X_ent, X_pru]), np.concatenate([y_ent, y_pru]))}
pred = np.array([memoria_con_fuga.get(tuple(f), 0) for f in X_pru])
print("acierto en prueba con fuga:", np.mean(pred == y_pru))

# %% 6 · Metros contra milímetros
# Las mismas dos flores; cambiamos solo las unidades: sépalo en metros, pétalo en milímetros.
a, b = X[0, [0, 2]], X[100, [0, 2]]           # largo del sépalo y del pétalo, en cm
print("en cm:      ", a, b, "distancia:", round(np.linalg.norm(a - b), 3))
escala = np.array([0.01, 10])                 # cm -> m para el sépalo, cm -> mm para el pétalo
a2, b2 = a * escala, b * escala
print("en m y mm:  ", a2, b2, "distancia:", round(np.linalg.norm(a2 - b2), 3))
print("diferencias:", np.abs(a2 - b2))

# %% 7 · Normalizar a mano con las estadísticas de entrenamiento
media = X_ent.mean(axis=0)            # forma: (4,) -> una media por columna
desv = X_ent.std(axis=0)              # forma: (4,) -> una desviación típica por columna
Z_ent = (X_ent - media) / desv        # forma: (90, 4)
Z_pru = (X_pru - media) / desv        # la prueba se transforma con las MISMAS cifras
print("media de entrenamiento:", media.round(3))
print("desviación típica:      ", desv.round(3))
print("medias tras normalizar: ", Z_ent.mean(axis=0).round(3) + 0.0)   # + 0.0 evita ver «-0.»
print("desviaciones tras normalizar:", Z_ent.std(axis=0).round(3))
print("medias de la prueba normalizada:", Z_pru.mean(axis=0).round(3))

# %% 8 · Lo mismo con scikit-learn
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split

escalador = StandardScaler()
Z_ent_sk = escalador.fit_transform(X_ent)    # aprende media y desviación SOLO del entrenamiento
Z_pru_sk = escalador.transform(X_pru)        # y las aplica a la prueba
print("¿igual que a mano?", np.allclose(Z_ent_sk, Z_ent), np.allclose(Z_pru_sk, Z_pru))

Xa, Xb, ya, yb = train_test_split(X, y, test_size=0.2, stratify=y, random_state=0)
print(Xa.shape, Xb.shape, "especies en prueba:", np.bincount(yb))

# %% 9 · Dibujar antes y después de normalizar
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 2, figsize=(9, 3.6))
for clase, marca in zip(range(3), ["o", "s", "^"]):
    m = y_ent == clase
    ejes[0].scatter(X_ent[m, 0], X_ent[m, 3], marker=marca, label=iris.target_names[clase])
    ejes[1].scatter(Z_ent[m, 0], Z_ent[m, 3], marker=marca)
ejes[0].set(title="original (cm)", xlabel="largo del sépalo", ylabel="ancho del pétalo")
ejes[1].set(title="normalizado", xlabel="largo del sépalo (z)", ylabel="ancho del pétalo (z)")
ejes[0].legend()
plt.tight_layout()
plt.show()

# %% 10 · Datos desequilibrados
# Un ejemplo inventado: 1000 pacientes, de los que solo 10 están enfermos (etiqueta 1).
etiquetas = np.array([1] * 10 + [0] * 990)
for semilla in [1, 2, 3]:
    _, _, _, e_pru = train_test_split(etiquetas, etiquetas, test_size=0.1, random_state=semilla)
    print("semilla", semilla, "-> enfermos en prueba sin estratificar:", e_pru.sum())
_, _, _, e_pru = train_test_split(etiquetas, etiquetas, test_size=0.1, stratify=etiquetas, random_state=1)
print("estratificando -> enfermos en prueba:", e_pru.sum())

# Repetimos 1000 particiones al azar y contamos en cuántas no queda ningún enfermo en prueba
sin_enfermos = 0
for semilla in range(1000):
    _, _, _, e_pru = train_test_split(etiquetas, etiquetas, test_size=0.1, random_state=semilla)
    sin_enfermos += (e_pru.sum() == 0)
print("particiones sin ningún enfermo en prueba:", sin_enfermos, "de 1000")

# %% 11 · Partir con proporciones imposibles [error]
train_test_split(X, y, test_size=1.2)     # ¿una prueba del 120 %?
