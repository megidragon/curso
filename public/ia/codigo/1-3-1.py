# Clase ia-1.3.1 · Agrupar sin etiquetas: k-medias

# %% 1 · El ejemplo a mano, paso a paso
import numpy as np

puntos = np.array([[1, 1], [1, 2], [2, 1],      # A, B, C
                   [6, 5], [7, 5], [6, 6]])     # D, E, F   forma: (6, 2)
centros = np.array([[1.0, 1.0], [1.0, 2.0]])    # empezamos en A y en B   forma: (2, 2)

for vuelta in range(1, 4):
    # distancia de cada punto a cada centro   forma: (6, 2)
    dist = np.sqrt(((puntos[:, None, :] - centros[None, :, :]) ** 2).sum(axis=2))
    grupo = dist.argmin(axis=1)                 # el centro más cercano   forma: (6,)
    centros = np.array([puntos[grupo == j].mean(axis=0) for j in range(2)])
    print('vuelta', vuelta, 'grupos', grupo, 'centros', centros.round(3).tolist())

inercia = ((puntos - centros[grupo]) ** 2).sum()
print('inercia final:', round(inercia, 3))

# %% 2 · Los clientes de la tienda (datos inventados)
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)                  # semilla fija: siempre los mismos clientes
medias = [(40, 2), (120, 8), (300, 4)]          # (gasto en euros, visitas al mes) de cada tipo
desv = [(15, 1), (30, 1.5), (50, 1)]
clientes = np.vstack([rng.normal(m, d, size=(100, 2)) for m, d in zip(medias, desv)])
clientes = np.clip(clientes, 1, None)           # ni gastos ni visitas negativos   forma: (300, 2)
print(clientes.shape)
print(clientes[:3].round(1))

plt.scatter(clientes[:, 0], clientes[:, 1], s=12, color='gray')
plt.xlabel('gasto mensual (euros)')
plt.ylabel('visitas al mes')
plt.title('300 clientes sin etiquetas')
plt.show()

# %% 3 · Normalizar antes de medir distancias
media_c = clientes.mean(axis=0)
desv_c = clientes.std(axis=0)
Z = (clientes - media_c) / desv_c               # cada columna: media 0, desviación 1   forma: (300, 2)
print('medias originales:', media_c.round(2))
print('desviaciones originales:', desv_c.round(2))
print('medias tras normalizar:', Z.mean(axis=0).round(6) + 0.0)
print('desviaciones tras normalizar:', Z.std(axis=0).round(6))

# %% 4 · k-medias desde cero
def kmedias(X, k, semilla=0, max_vueltas=100):
    rng = np.random.default_rng(semilla)
    centros = X[rng.choice(len(X), size=k, replace=False)]   # k puntos al azar   forma: (k, d)
    historia, inercias = [centros], []
    for _ in range(max_vueltas):
        dist2 = ((X[:, None, :] - centros[None, :, :]) ** 2).sum(axis=2)   # forma: (n, k)
        grupo = dist2.argmin(axis=1)                                     # paso 1: asignar
        inercias.append(dist2[np.arange(len(X)), grupo].sum())
        nuevos = np.array([X[grupo == j].mean(axis=0) for j in range(k)])  # paso 2: mover
        historia.append(nuevos)
        if np.allclose(nuevos, centros):                                 # ya no se mueven
            break
        centros = nuevos
    return centros, grupo, inercias, historia

centros_z, grupo_c, inercias, historia = kmedias(Z, k=3, semilla=2)
print('vueltas:', len(inercias))
print('inercia en cada vuelta:', np.round(inercias, 2))
print('clientes por grupo:', np.bincount(grupo_c))

# %% 5 · El camino de los centros
plt.scatter(Z[:, 0], Z[:, 1], c=grupo_c, s=12, cmap='viridis', alpha=0.6)
camino = np.array(historia)                     # forma: (vueltas + 1, 3, 2)
for j in range(3):
    plt.plot(camino[:, j, 0], camino[:, j, 1], 'k.-')       # recorrido del centro j
    plt.plot(camino[-1, j, 0], camino[-1, j, 1], 'r*', markersize=15)
plt.xlabel('gasto (normalizado)')
plt.ylabel('visitas (normalizadas)')
plt.title('Los centros parten de tres clientes y se mueven')
plt.show()

# %% 6 · Lo mismo con scikit-learn
from sklearn.cluster import KMeans

modelo = KMeans(n_clusters=3, n_init=10, random_state=0)
etiquetas = modelo.fit_predict(Z)               # forma: (300,)
print('inercia de scikit-learn:', round(modelo.inertia_, 2))
print('inercia de nuestra versión:', round(inercias[-1], 2))
centros_euros = modelo.cluster_centers_ * desv_c + media_c   # deshacer la normalización
orden = np.argsort(centros_euros[:, 0])
for j in orden:
    g, v = centros_euros[j]
    print(f'grupo {j}: {np.sum(etiquetas == j)} clientes, gasto medio {g:.0f} €, {v:.1f} visitas')

# %% 7 · El método del codo
ks = range(1, 9)
inercias_k = [KMeans(n_clusters=k, n_init=10, random_state=0).fit(Z).inertia_ for k in ks]
print(np.round(inercias_k, 1))

plt.plot(list(ks), inercias_k, 'o-')
plt.xlabel('número de grupos k')
plt.ylabel('inercia')
plt.title('El codo está en k = 3')
plt.show()

# %% 8 · Una foto reducida a ocho colores
from sklearn.datasets import load_sample_image

foto = load_sample_image('china.jpg')           # forma: (427, 640, 3), enteros de 0 a 255
foto = foto[::3, ::3]                           # uno de cada 3 píxeles en cada dirección
alto, ancho, _ = foto.shape
pixeles = foto.reshape(-1, 3) / 255             # una fila por píxel   forma: (alto*ancho, 3)
print(foto.shape, pixeles.shape)
print('colores distintos en la foto:', len(np.unique(pixeles, axis=0)))

paleta = KMeans(n_clusters=8, n_init=4, random_state=0).fit(pixeles)
reducida = paleta.cluster_centers_[paleta.labels_].reshape(alto, ancho, 3)
print('colores distintos tras agrupar:', len(np.unique(reducida.reshape(-1, 3), axis=0)))

fig, ejes = plt.subplots(1, 2, figsize=(10, 3.6))
ejes[0].imshow(foto); ejes[0].set_title('original')
ejes[1].imshow(reducida); ejes[1].set_title('8 colores')
for e in ejes: e.axis('off')
plt.show()

# %% 9 · Pasar la foto sin aplanar [error]
KMeans(n_clusters=8).fit(foto)                  # foto tiene forma (143, 214, 3)

# %% 10 · Donde k-medias falla: dos lunas
from sklearn.datasets import make_moons

lunas, _ = make_moons(n_samples=300, noise=0.06, random_state=0)   # datos inventados   forma: (300, 2)
grupos_lunas = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(lunas)
plt.scatter(lunas[:, 0], lunas[:, 1], c=grupos_lunas, s=12, cmap='viridis')
plt.title('k-medias corta las lunas con una recta')
plt.axis('equal')
plt.show()
print('puntos en cada grupo:', np.bincount(grupos_lunas))

# %% 11 · La semilla importa: mínimos locales
finales = [float(round(kmedias(Z, k=3, semilla=s)[2][-1], 1)) for s in range(15)]
print('inercia final con las semillas 0 a 14:')
print(finales)
